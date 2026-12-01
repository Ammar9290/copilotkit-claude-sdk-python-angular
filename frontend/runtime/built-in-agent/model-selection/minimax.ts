/**
 * Model Selection · "Supported Models › MiniMax", verbatim.
 * https://docs.copilotkit.ai/angular/model-selection#minimax
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is added; the export at the end is also glue.
 * Registered by runtime/agents/built-in-agent.ts as `builtin-model-minimax`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "minimax:MiniMax-M3",
});

// Harness glue: export the agent for the runtime.
export { agent };
