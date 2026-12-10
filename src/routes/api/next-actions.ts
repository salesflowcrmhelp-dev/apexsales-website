import { createFileRoute } from "@tanstack/react-router";
import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { z } from "zod";
import { enforceApiGuard, readJsonBodyBounded, safeJsonError } from "@/lib/api-security";

const Body = z.object({
  notes: z.string().trim().min(1).max(8000),
  pipeline: z.string().trim().max(8000).optional().default(""),
});

const SYSTEM = `You are SalesFlow Hub's revenue coach for sales managers.
Given deal notes and pipeline updates, suggest the next best actions ranked by priority.
Format in plain text:
For each action (max 7), one block:
[HIGH|MEDIUM|LOW] Action title
Deal: <deal name or "Pipeline">
Why: <one sentence tied to the notes>
Do by: <today / this week / next week>
Put HIGH first. Be specific and concise. No preamble, no markdown symbols.`;

export const Route = createFileRoute("/api/next-actions")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const guard = enforceApiGuard(request, { maxRequests: 15, windowMs: 60_000, bucketKey: "next-actions" });
        if (guard) return guard;

        const bodyRes = await readJsonBodyBounded(request, 32_768);
        if (!bodyRes.ok) return bodyRes.response;

        const parsed = Body.safeParse(bodyRes.data);
        if (!parsed.success) {
          return safeJsonError("Please add some deal notes first.", 400);
        }

        const apiKey = process.env["LOVABLE_API_KEY"];
        if (!apiKey) return safeJsonError("AI assistant is temporarily unavailable.", 503);

        try {
          const provider = createOpenAI({
            baseURL: "https://ai.gateway.lovable.dev/v1",
            apiKey,
            headers: { "Lovable-API-Key": apiKey, "X-Lovable-AIG-SDK": "vercel-ai-sdk" },
          });
          const { notes, pipeline } = parsed.data;
          const result = streamText({
            model: provider.responses("openai/gpt-6-astra"),
            system: SYSTEM,
            prompt: `DEAL NOTES:\n${notes}\n\nPIPELINE UPDATES:\n${pipeline || "(none)"}`,
            abortSignal: request.signal,
            maxRetries: 0,
            providerOptions: {
              openai: {
                forceReasoning: true,
                reasoningEffort: "low",
                reasoningSummary: "auto",
                store: false,
                include: ["reasoning.encrypted_content"],
              },
            },
            onError: () => console.error("next-actions stream error"),
          });
          return result.toTextStreamResponse({
            headers: {
              "Cache-Control": "no-cache, no-transform",
              "X-Content-Type-Options": "nosniff",
            },
          });
        } catch {
          return safeJsonError("AI assistant is temporarily unavailable.", 502);
        }
      },
    },
  },
});
