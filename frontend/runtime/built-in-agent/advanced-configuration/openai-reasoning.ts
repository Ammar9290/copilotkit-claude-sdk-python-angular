/**
 * Advanced Configuration · "Provider-specific options (OpenAI)", verbatim.
 * https://docs.copilotkit.ai/angular/advanced-configuration#provider-specific-options
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is
 * added; the export at the end is also glue. The docs-site
 * `// [!code highlight]` markers are dropped (rendering hints, not code).
 * Registered by runtime/agents/built-in-agent.ts as `builtin-advanced-openai-reasoning`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

// OpenAI reasoning models (`gpt-6-luna`) with reasoning effort
const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  providerOptions: {
    openai: { reasoningEffort: "high" },
  },
});

// Harness glue: export the agent for the runtime.
export { agent };
