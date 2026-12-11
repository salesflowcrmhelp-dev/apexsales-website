import { createOpenAI } from "@ai-sdk/openai";
import { streamText, type ModelMessage } from "ai";

export type AiEnv = Record<string, string | undefined>;

export interface ResolvedAiProviderConfig {
  provider: string;
  apiKey: string;
  baseURL: string;
  modelId: string;
  useResponsesApi: boolean;
  headers?: Record<string, string>;
}

interface ProviderPreset {
  envKey: string;
  provider: string;
  defaultBaseURL: string;
  defaultModel: string;
  useResponsesApi: boolean;
  buildHeaders?: (apiKey: string) => Record<string, string>;
}

const PROVIDER_PRESETS: readonly ProviderPreset[] = [
  {
    envKey: "AI_API_KEY",
    provider: "custom",
    defaultBaseURL: "https://api.openai.com/v1",
    defaultModel: "gpt-4o-mini",
    useResponsesApi: false,
  },
  {
    envKey: "OPENAI_API_KEY",
    provider: "openai",
    defaultBaseURL: "https://api.openai.com/v1",
    defaultModel: "gpt-4o-mini",
    useResponsesApi: false,
  },
  {
    envKey: "GEMINI_API_KEY",
    provider: "gemini",
    defaultBaseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
    defaultModel: "gemini-2.5-flash",
    useResponsesApi: false,
  },
  {
    envKey: "GOOGLE_GENERATIVE_AI_API_KEY",
    provider: "gemini",
    defaultBaseURL: "https://generativelanguage.googleapis.com/v1beta/openai",
    defaultModel: "gemini-2.5-flash",
    useResponsesApi: false,
  },
  {
    envKey: "GROQ_API_KEY",
    provider: "groq",
    defaultBaseURL: "https://api.groq.com/openai/v1",
    defaultModel: "llama-3.3-70b-versatile",
    useResponsesApi: false,
  },
  {
    envKey: "OPENROUTER_API_KEY",
    provider: "openrouter",
    defaultBaseURL: "https://openrouter.ai/api/v1",
    defaultModel: "openai/gpt-4o-mini",
    useResponsesApi: false,
  },
  {
    envKey: "LOVABLE_API_KEY",
    provider: "lovable",
    defaultBaseURL: "https://ai.gateway.lovable.dev/v1",
    defaultModel: "openai/gpt-6-astra",
    useResponsesApi: true,
    buildHeaders: (apiKey) => ({
      "Lovable-API-Key": apiKey,
      "X-Lovable-AIG-SDK": "vercel-ai-sdk",
    }),
  },
];

const STREAM_RESPONSE_HEADERS: Record<string, string> = {
  "Cache-Control": "no-cache, no-transform",
  "X-Content-Type-Options": "nosniff",
};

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

    const resolved: ResolvedAiProviderConfig = {
      provider: preset.provider,
      apiKey,
      baseURL: baseUrlOverride ?? preset.defaultBaseURL,
      modelId: modelOverride ?? preset.defaultModel,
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

/**
 * Streams a plain-text AI response for chat and coaching API routes.
 * Returns null when no AI provider key is configured in the environment.
 */
export function streamAiTextResponse(
  input: AiStreamInput,
  env: AiEnv = getRuntimeEnv(),
): Response | null {
  const config = resolveAiProviderConfig(env);
  if (!config) return null;

  const provider = createOpenAI({
    baseURL: config.baseURL,
    apiKey: config.apiKey,
    ...(config.headers ? { headers: config.headers } : {}),
  });
  const model = config.useResponsesApi
    ? provider.responses(config.modelId)
    : provider.chat(config.modelId);

  const common = {
    model,
    system: input.system,
    abortSignal: input.abortSignal,
    maxRetries: 0,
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
    onError: ({ error }: { error: unknown }) => {
      const status =
        typeof error === "object" &&
        error !== null &&
        "statusCode" in error &&
        typeof (error as { statusCode?: unknown }).statusCode === "number"
          ? (error as { statusCode: number }).statusCode
          : null;
      console.error(`${input.logLabel} stream error`, { provider: config.provider, status });
    },
  };

  const result =
    "messages" in input
      ? streamText({ ...common, messages: input.messages })
      : streamText({ ...common, prompt: input.prompt });

  return result.toTextStreamResponse({
    headers: STREAM_RESPONSE_HEADERS,
  });
}
