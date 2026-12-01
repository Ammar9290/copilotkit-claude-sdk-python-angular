/**
 * Advanced Configuration · "URL attachments", verbatim.
 * https://docs.copilotkit.ai/angular/advanced-configuration#url-attachments
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is
 * added; the export at the end is also glue. The docs-site
 * `// [!code highlight]` markers are dropped (rendering hints, not code).
 * Registered by runtime/agents/built-in-agent.ts as `builtin-advanced-url-download`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  urlDownload: {
    allowedHosts: ["cdn.example.com", "*.example-uploads.com"],
    maxBytes: 10 * 1024 * 1024,
  },
});

// Harness glue: export the agent for the runtime.
export { agent };
