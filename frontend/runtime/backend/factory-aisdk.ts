/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/custom-agent
 * Section: "Quick Start", tab "AI SDK" (`src/copilotkit.ts`).
 *
 * The agent is verbatim; `agent` is renamed `aiSdkFactoryAgent` and exported.
 * The snippet's `CopilotRuntime` / `createCopilotRuntimeHandler` half is not
 * repeated: this harness's runtime is server.ts, and the agent is registered
 * there through runtime/agents/backend.ts as `backend-factory-aisdk`.
 *
 * Needs OPENAI_API_KEY in the runtime's environment at request time. `openai`
 * reads the key per call, so constructing the agent without one is safe.
 */
import { BuiltInAgent, convertMessagesToVercelAISDKMessages } from "@copilotkit/runtime/v2";
import { streamText } from "ai";
import { openai } from "@ai-sdk/openai";

export const aiSdkFactoryAgent = new BuiltInAgent({
  type: "aisdk",
  factory: ({ input, abortSignal }) =>
    streamText({
      model: openai("gpt-6-luna"),
      messages: convertMessagesToVercelAISDKMessages(input.messages),
      abortSignal,
    }),
});
