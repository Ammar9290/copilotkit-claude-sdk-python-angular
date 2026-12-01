/**
 * Model Selection · "OpenRouter, proxies, and bring-your-own LLM", verbatim.
 * https://docs.copilotkit.ai/angular/model-selection#openrouter-proxies-and-bring-your-own-llm
 *
 * The doc's imports are kept as published; only the export at the end is glue.
 * The docs-site `// [!code highlight]` markers are dropped (rendering hints, not code).
 * Registered by runtime/agents/built-in-agent.ts as `builtin-model-openrouter`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { createOpenAI } from "@ai-sdk/openai";

// OpenRouter: one key, hundreds of models behind an OpenAI-compatible API
const openrouter = createOpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: "https://openrouter.ai/api/v1",
});

const agent = new BuiltInAgent({
  model: openrouter.chat("anthropic/claude-sonnet-4-6"),
});

// Harness glue: export the agent for the runtime.
export { agent };
