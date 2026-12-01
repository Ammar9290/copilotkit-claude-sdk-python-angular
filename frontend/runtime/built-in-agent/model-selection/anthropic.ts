/**
 * Model Selection · "Supported Models › Anthropic", verbatim.
 * https://docs.copilotkit.ai/angular/model-selection#anthropic
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is added; the export at the end is also glue.
 * Registered by runtime/agents/built-in-agent.ts as `builtin-model-anthropic`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "anthropic:claude-sonnet-4-6",
});

// Harness glue: export the agent for the runtime.
export { agent };
