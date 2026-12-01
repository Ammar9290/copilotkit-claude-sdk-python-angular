/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/custom-agent
 * Section: "Examples" > "With Reasoning (Thinking Models)", tab "AI SDK" (`src/copilotkit.ts`).
 *
 * Verbatim; `agent` is renamed `aiSdkReasoningFactoryAgent` and exported.
 * Registered as `backend-factory-reasoning`.
 *
 * Needs ANTHROPIC_API_KEY in the runtime's environment at request time.
 * `anthropic` reads the key per call, so constructing the agent without one is
 * safe.
 */
import { BuiltInAgent, convertMessagesToVercelAISDKMessages } from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { anthropic } from "@ai-sdk/anthropic";

export const aiSdkReasoningFactoryAgent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) =>
    streamText({
      model: anthropic("claude-sonnet-4-6"),
      providerOptions: {
        anthropic: {
          thinking: { type: "adaptive" },
          // `effort` replaces the fixed token budget used by the older
          // `{ type: "enabled", budgetTokens }` form.
          effort: "high",
        },
      },
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      abortSignal,
    }),
});
