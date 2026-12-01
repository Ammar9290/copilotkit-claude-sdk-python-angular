/**
 * Advanced Configuration · "Overridable properties", verbatim.
 * https://docs.copilotkit.ai/angular/advanced-configuration#overridable-properties
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is
 * added; the export at the end is also glue. The docs-site
 * `// [!code highlight]` markers are dropped (rendering hints, not code).
 * Registered by runtime/agents/built-in-agent.ts as `builtin-advanced-overridable`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  temperature: 0.5,
  overridableProperties: ["model", "temperature", "prompt"],
});

// Harness glue: export the agent for the runtime.
export { agent };
