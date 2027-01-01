import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

type ExecutionContextLike = {
  waitUntil?: (promise: Promise<unknown>) => void;
};

type CacheStorageWithDefault = CacheStorage & {
  default?: Cache;
};

const SECURITY_HEADERS: ReadonlyArray<readonly [string, string]> = [
  ["X-Content-Type-Options", "nosniff"],
  ["X-Frame-Options", "DENY"],
  ["Referrer-Policy", "strict-origin-when-cross-origin"],
  ["Permissions-Policy", "camera=(), microphone=(), geolocation=()"],
  ["Content-Security-Policy", "frame-ancestors 'none'"],
];

const PUBLIC_HTML_CACHE_CONTROL =
  "public, max-age=60, s-maxage=3600, stale-while-revalidate=86400";

function getEdgeCache(): Cache | undefined {
  const storage = (globalThis as { caches?: CacheStorageWithDefault }).caches;
  return storage?.default;
}

function withSecurityHeaders(response: Response, extraCacheControl?: string): Response {
  const headers = new Headers(response.headers);
  for (const [name, value] of SECURITY_HEADERS) {
    if (!headers.has(name)) {
      headers.set(name, value);
    }
  }
  if (extraCacheControl) {
    headers.set("Cache-Control", extraCacheControl);
  }
  const body = response.status === 204 || response.status === 304 ? null : response.body;
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(response: Response): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as { unhandled?: unknown; message?: unknown };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const url = new URL(request.url);
    if (url.hostname === "www.salesflowhub.cloud" && ["GET", "HEAD"].includes(request.method) && !url.pathname.startsWith("/api/")) {
      url.hostname = "salesflowhub.cloud";
      return Response.redirect(url.href, 301);
    }
    const isPublicHtmlGet =
      request.method === "GET" &&
      !url.pathname.startsWith("/api/") &&
      !request.headers.has("authorization") &&
      !request.headers.has("cookie");
    const cache = isPublicHtmlGet ? getEdgeCache() : undefined;
    const cacheKey = isPublicHtmlGet
      ? new Request(url.origin + "/__cache/resources-v3" + url.pathname + url.search, { method: "GET" })
      : undefined;

    if (cache && cacheKey) {
      try {
        const hit = await cache.match(cacheKey);
        if (hit) {
          return withSecurityHeaders(hit);
        }
      } catch {
        // Ignore cache lookup failure and render cleanly
      }
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response);
      const isCacheableHtml =
        isPublicHtmlGet &&
        normalized.status === 200 &&
        (normalized.headers.get("content-type") ?? "").includes("text/html");
      const finalResponse = withSecurityHeaders(
        normalized,
        isCacheableHtml ? PUBLIC_HTML_CACHE_CONTROL : undefined,
      );

      if (cache && cacheKey && isCacheableHtml) {
        const execCtx = ctx as ExecutionContextLike | undefined;
        const putPromise = cache.put(cacheKey, finalResponse.clone()).catch(() => undefined);
        if (typeof execCtx?.waitUntil === "function") {
          execCtx.waitUntil(putPromise);
        }
      }
      return finalResponse;
    } catch (error) {
      console.error(error);
      return withSecurityHeaders(
        new Response(renderErrorPage(), {
          status: 500,
          headers: { "content-type": "text/html; charset=utf-8" },
        }),
      );
    }
  },
};
