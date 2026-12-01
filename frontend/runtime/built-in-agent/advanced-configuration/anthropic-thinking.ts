/**
 * Advanced Configuration · "Provider-specific options (Anthropic)", verbatim.
 * https://docs.copilotkit.ai/angular/advanced-configuration#provider-specific-options
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is
 * added; the export at the end is also glue. The docs-site
 * `// [!code highlight]` markers are dropped (rendering hints, not code).
 * Registered by runtime/agents/built-in-agent.ts as `builtin-advanced-anthropic-thinking`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

// Anthropic with adaptive thinking
const agent = new BuiltInAgent({
  model: "anthropic:claude-sonnet-4-6",
  providerOptions: {
    anthropic: { thinking: { type: "adaptive" }, effort: "high" },
  },
});

// Harness glue: export the agent for the runtime.
export { agent };
