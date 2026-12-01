/**
 * Model Selection · "Supported Models › Google", verbatim.
 * https://docs.copilotkit.ai/angular/model-selection#google
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is added; the export at the end is also glue.
 * Registered by runtime/agents/built-in-agent.ts as `builtin-model-google`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "google:gemini-3.8-flash",
});

// Harness glue: export the agent for the runtime.
export { agent };
