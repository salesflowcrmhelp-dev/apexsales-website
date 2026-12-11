import { createOpenAI } from "@ai-sdk/openai";
import { streamText, type ModelMessage } from "ai";

export type AiEnv = Record<string, string | undefined>;

export interface ResolvedAiProviderConfig {
  provider: string;
  apiKey: string;
  baseURL: string;
  modelId: string;
  modelCandidates: readonly string[];
  useResponsesApi: boolean;
  headers?: Record<string, string>;
}

interface ProviderPreset {
  envKey: string;
  provider: string;
  defaultBaseURL: string;
  defaultModels: readonly string[];
  useResponsesApi: boolean;
  buildHeaders?: (apiKey: string) => Record<string, string>;
}

const PROVIDER_PRESETS: readonly ProviderPreset[] = [
  {
    envKey: "AI_API_KEY",
    provider: "custom",
    defaultBaseURL: "https://api.openai.com/v1",
    defaultModels: ["gpt-4o-mini"],
    useResponsesApi: false,
  },
  {
    envKey: "OPENAI_API_KEY",
    provider: "openai",
    defaultBaseURL: "https://api.openai.com/v1",
    defaultModels: ["gpt-4o-mini", "gpt-4.1-mini"],
    useResponsesApi: false,
  },
  {
    envKey: "GEMINI_API_KEY",
    provider: "gemini",
    defaultBaseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
    defaultModels: [
      "gemini-3.5-flash-lite",
      "gemini-3.8-flash",
      "gemini-3.5-flash",
      "gemini-2.5-flash-lite",
      "gemini-2.5-flash",
    ],
    useResponsesApi: false,
  },
  {
    envKey: "GOOGLE_GENERATIVE_AI_API_KEY",
    provider: "gemini",
    defaultBaseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
    defaultModels: [
      "gemini-3.5-flash-lite",
      "gemini-3.8-flash",
      "gemini-3.5-flash",
      "gemini-2.5-flash-lite",
      "gemini-2.5-flash",
    ],
    useResponsesApi: false,
  },
  {
    envKey: "GROQ_API_KEY",
    provider: "groq",
    defaultBaseURL: "https://api.groq.com/openai/v1",
    defaultModels: ["llama-3.3-70b-versatile"],
    useResponsesApi: false,
  },
  {
    envKey: "OPENROUTER_API_KEY",
    provider: "openrouter",
    defaultBaseURL: "https://openrouter.ai/api/v1",
    defaultModels: ["openai/gpt-4o-mini"],
    useResponsesApi: false,
  },
  {
    envKey: "LOVABLE_API_KEY",
    provider: "lovable",
    defaultBaseURL: "https://ai.gateway.lovable.dev/v1",
    defaultModels: ["openai/gpt-6-astra"],
    useResponsesApi: true,
    buildHeaders: (apiKey) => ({
      "Lovable-API-Key": apiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    }),
  },
];

const STREAM_RESPONSE_HEADERS: Record<string, string> = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-cache, no-transform",
  "X-Content-Type-Options": "nosniff",
};

type EmptyToolPart = { readonly type: string };

function getRuntimeEnv(): AiEnv {
  return typeof process !== "undefined" && typeof process.env === "object" ? process.env : {};
}

function readTrimmedEnv(env: AiEnv, key: string): string | undefined {
  const value = env[key]?.trim();
  return value ? value : undefined;
}

/**
 * Resolves the active OpenAI-compatible AI provider configuration from environment
 * variables, supporting BYO keys (OpenAI, Gemini, Groq, OpenRouter, or custom gateway)
 * as well as the legacy Lovable AI gateway key.
 */
export function resolveAiProviderConfig(env: AiEnv = getRuntimeEnv()): ResolvedAiProviderConfig | null {
  const baseUrlOverride = readTrimmedEnv(env, "AI_BASE_URL");
  const modelOverride = readTrimmedEnv(env, "AI_MODEL");

  for (const preset of PROVIDER_PRESETS) {
    const apiKey = readTrimmedEnv(env, preset.envKey);
    if (!apiKey) continue;

    const modelCandidates = modelOverride ? [modelOverride] : preset.defaultModels;
    const primaryModel = modelCandidates[0];
    if (!primaryModel) continue;

    const resolved: ResolvedAiProviderConfig = {
      provider: preset.provider,
      apiKey,
      baseURL: baseUrlOverride ?? preset.defaultBaseURL,
      modelId: primaryModel,
      modelCandidates,
      useResponsesApi: preset.useResponsesApi && !baseUrlOverride,
    };
    if (preset.buildHeaders && !baseUrlOverride) {
      resolved.headers = preset.buildHeaders(apiKey);
    }
    return resolved;
  }

  return null;
}

export type AiStreamInput =
  | {
      system: string;
      messages: ModelMessage[];
      abortSignal: AbortSignal;
      logLabel: string;
    }
  | {
      system: string;
      prompt: string;
      abortSignal: AbortSignal;
      logLabel: string;
    };

export type AiStreamResult =
  | { ok: true; response: Response }
  | { ok: false; status: 429 | 502 | 503; message: string };

function extractErrorInfo(error: unknown): { status: number | null; message: string | null } {
  if (typeof error !== "object" || error === null) {
    return { status: null, message: error instanceof Error ? error.message.slice(0, 180) : null };
  }
  const rec = error as { statusCode?: unknown; message?: unknown; responseBody?: unknown };
  const status = typeof rec.statusCode === "number" ? rec.statusCode : null;
  const rawMsg =
    typeof rec.message === "string"
      ? rec.message
      : typeof rec.responseBody === "string"
        ? rec.responseBody
        : null;
  return {
    status,
    message: rawMsg ? rawMsg.replace(/Bearer\s+\S+/gi, "Bearer [redacted]").slice(0, 180) : null,
  };
}

function logStreamError(logLabel: string, provider: string, modelId: string, error: unknown): number | null {
  const { status, message } = extractErrorInfo(error);
  console.error(`${logLabel} stream error`, { provider, modelId, status, message });
  return status;
}

function buildPlainTextStream(
  firstChunk: string,
  iterator: AsyncIterator<EmptyToolPart>,
  logLabel: string,
  provider: string,
  modelId: string,
): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(encoder.encode(firstChunk));
    },
    async pull(controller) {
      try {
        while (true) {
          const { done, value } = await iterator.next();
          if (done) {
            controller.close();
            return;
          }
          if (value.type === "text-delta" && "text" in value && typeof value.text === "string" && value.text.length > 0) {
            controller.enqueue(encoder.encode(value.text));
            return;
          }
          if (value.type === "error") {
            logStreamError(logLabel, provider, modelId, "error" in value ? value.error : undefined);
            await iterator.return?.().catch(() => {});
            controller.close();
            return;
          }
        }
      } catch (err) {
        logStreamError(logLabel, provider, modelId, err);
        controller.close();
      }
    },
    async cancel() {
      await iterator.return?.().catch(() => {});
    },
  });
}

async function startModelTextStream(
  providerClient: ReturnType<typeof createOpenAI>,
  config: ResolvedAiProviderConfig,
  modelId: string,
  input: AiStreamInput,
): Promise<{ ok: true; response: Response } | { ok: false; status: number | null }> {
  const model = config.useResponsesApi ? providerClient.responses(modelId) : providerClient.chat(modelId);
  const common = {
    model,
    system: input.system,
    abortSignal: input.abortSignal,
    maxRetries: 0,
    onError: () => {},
    ...(config.useResponsesApi
      ? {
          providerOptions: {
            openai: {
              forceReasoning: true,
              reasoningEffort: "low",
              reasoningSummary: "auto",
              store: false,
              include: ["reasoning.encrypted_content"],
            },
          },
        }
      : {}),
  };

  const result =
    "messages" in input
      ? streamText({ ...common, messages: input.messages })
      : streamText({ ...common, prompt: input.prompt });

  const iterator = result.fullStream[Symbol.asyncIterator]();
  try {
    while (true) {
      const { done, value } = await iterator.next();
      if (done) {
        return { ok: false, status: null };
      }
      if (value.type === "text-delta" && "text" in value && typeof value.text === "string" && value.text.length > 0) {
        const stream = buildPlainTextStream(value.text, iterator, input.logLabel, config.provider, modelId);
        return {
          ok: true,
          response: new Response(stream, {
            status: 200,
            headers: STREAM_RESPONSE_HEADERS,
          }),
        };
      }
      if (value.type === "error") {
        const status = logStreamError(
          input.logLabel,
          config.provider,
          modelId,
          "error" in value ? value.error : undefined,
        );
        await iterator.return?.().catch(() => {});
        return { ok: false, status };
      }
    }
  } catch (err) {
    const status = logStreamError(input.logLabel, config.provider, modelId, err);
    await iterator.return?.().catch(() => {});
    return { ok: false, status };
  }
}

/**
 * Streams a plain-text AI response for chat and coaching API routes, validating
 * the upstream response before committing HTTP 200 and falling back across default
 * model aliases when an upstream model returns 404/400.
 */
export async function streamAiTextResponse(
  input: AiStreamInput,
  env: AiEnv = getRuntimeEnv(),
): Promise<AiStreamResult> {
  const config = resolveAiProviderConfig(env);
  if (!config) {
    return { ok: false, status: 503, message: "AI assistant is temporarily unavailable." };
  }

  const providerClient = createOpenAI({
    baseURL: config.baseURL,
    apiKey: config.apiKey,
    ...(config.headers ? { headers: config.headers } : {}),
  });

  let lastStatus: number | null = null;
  for (const modelId of config.modelCandidates) {
    if (input.abortSignal.aborted) break;
    const attempt = await startModelTextStream(providerClient, config, modelId, input);
    if (attempt.ok) return attempt;

    lastStatus = attempt.status;
    if (attempt.status !== 404 && attempt.status !== 400) break;
  }

  if (lastStatus === 429) {
    return { ok: false, status: 429, message: "AI assistant is temporarily busy. Please try again in a moment." };
  }
  return { ok: false, status: 502, message: "AI assistant is temporarily unavailable." };
}
