/**
 * Advanced Configuration · "Generation parameters", verbatim.
 * https://docs.copilotkit.ai/angular/advanced-configuration#generation-parameters
 *
 * Glue: the doc's snippet has no import line, so the BuiltInAgent import is
 * added; the export at the end is also glue. The docs-site
 * `// [!code highlight]` markers are dropped (rendering hints, not code).
 * Registered by runtime/agents/built-in-agent.ts as `builtin-advanced-generation`.
 */
import { BuiltInAgent } from "@copilotkit/runtime/v2";

const agent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  temperature: 0.7,        // Creativity (0 = deterministic, 1+ = creative)
  topP: 0.9,               // Nucleus sampling
  topK: 40,                // Top-K sampling (provider-dependent)
  maxOutputTokens: 4096,   // Maximum tokens in the response
  presencePenalty: 0.1,    // Penalize repeated topics
  frequencyPenalty: 0.1,   // Penalize repeated tokens
  stopSequences: ["END"],  // Stop generation at these sequences
  seed: 42,                // Deterministic output (provider-dependent)
  maxRetries: 3,           // Retry on transient failures
});

// Harness glue: export the agent for the runtime.
export { agent };
