const rateBuckets = new Map<string, number[]>();

const ALLOWED_ORIGIN_PATTERNS = [
  /^(?:www\.)?salesflowhub\.cloud$/i,
  /^app\.salesflowhub\.cloud$/i,
  /^superadmin\.salesflowhub\.cloud$/i,
  /^[a-z0-9-]+\.workers\.dev$/i,
  /^[a-z0-9-]+\.lovable\.app$/i,
  /^[a-z0-9-]+\.lovableproject\.com$/i,
  /^localhost$/i,
  /^127\.0\.0\.1$/,
];

export function safeJsonError(error: string, status: number, extraHeaders?: Record<string, string>): Response {
  return Response.json(
    { error },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
        ...extraHeaders,
      },
    },
  );
}

function isAllowedHost(hostname: string, requestHost: string): boolean {
  if (!hostname) return false;
  if (requestHost && hostname.toLowerCase() === requestHost.toLowerCase()) return true;
  return ALLOWED_ORIGIN_PATTERNS.some((re) => re.test(hostname));
}

function resolveClientIp(request: Request): string {
  const cfIp = request.headers.get("cf-connecting-ip")?.trim();
  if (cfIp) return cfIp;
  const xff = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (xff) return xff;
  return "anonymous";
}

export function enforceApiGuard(
  request: Request,
  options: { maxRequests?: number; windowMs?: number; maxBodyBytes?: number; bucketKey?: string } = {},
): Response | null {
  const maxRequests = options.maxRequests ?? 20;
  const windowMs = options.windowMs ?? 60_000;
  const maxBodyBytes = options.maxBodyBytes ?? 32_768;

  let reqHost = "";
  try {
    reqHost = new URL(request.url).hostname;
  } catch {
    return safeJsonError("Invalid request URL.", 400);
  }

  const origin = request.headers.get("origin")?.trim() || request.headers.get("referer")?.trim();
  if (origin) {
    try {
      const parsedOrigin = new URL(origin);
      if (!isAllowedHost(parsedOrigin.hostname, reqHost)) {
        return safeJsonError("Origin not allowed.", 403);
      }
    } catch {
      return safeJsonError("Invalid request origin.", 403);
    }
  }

  const contentLength = Number(request.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > maxBodyBytes) {
    return safeJsonError("Request body is too large.", 413);
  }

  const now = Date.now();
  const cutoff = now - windowMs;
  if (rateBuckets.size > 2000) {
    for (const [k, hits] of rateBuckets.entries()) {
      const fresh = hits.filter((ts) => ts > cutoff);
      if (fresh.length) rateBuckets.set(k, fresh);
      else rateBuckets.delete(k);
    }
  }

  const key = `${options.bucketKey || "api"}:${resolveClientIp(request)}`;
  const recent = (rateBuckets.get(key) || []).filter((ts) => ts > cutoff);
  if (recent.length >= maxRequests) {
    rateBuckets.set(key, recent);
    const retryAfter = Math.max(1, Math.ceil((recent[0] + windowMs - now) / 1000));
    return safeJsonError("Too many requests — please wait a moment and try again.", 429, {
      "Retry-After": String(retryAfter),
    });
  }

  recent.push(now);
  rateBuckets.set(key, recent);
  return null;
}

export async function readJsonBodyBounded(
  request: Request,
  maxBytes = 32_768,
): Promise<{ ok: true; data: unknown } | { ok: false; response: Response }> {
  try {
    const raw = await request.text();
    if (new TextEncoder().encode(raw).byteLength > maxBytes) {
      return { ok: false, response: safeJsonError("Request body is too large.", 413) };
    }
    return { ok: true, data: JSON.parse(raw) };
  } catch {
    return { ok: false, response: safeJsonError("Invalid JSON request.", 400) };
  }
}
