/**
 * Model Selection · "Supported Models › OpenAI", verbatim.
 * https://docs.copilotkit.ai/angular/model-selection#openai
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is added; the export at the end is also glue.
 * Registered by runtime/agents/built-in-agent.ts as `builtin-model`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
});

// Harness glue: export the agent for the runtime.
export { agent };
