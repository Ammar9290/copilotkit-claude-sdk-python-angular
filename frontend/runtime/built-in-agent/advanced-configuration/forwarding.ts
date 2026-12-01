/**
 * Advanced Configuration · "Message forwarding", verbatim.
 * https://docs.copilotkit.ai/angular/advanced-configuration#message-forwarding
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is
 * added; the export at the end is also glue. The docs-site
 * `// [!code highlight]` markers are dropped (rendering hints, not code).
 * Registered by runtime/agents/built-in-agent.ts as `builtin-advanced-forwarding`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  forwardSystemMessages: true,    // Forward system-role messages
  forwardDeveloperMessages: true, // Forward developer-role messages (as system messages)
});

// Harness glue: export the agent for the runtime.
export { agent };
