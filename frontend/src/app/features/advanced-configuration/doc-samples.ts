/**
 * Every code block on https://docs.copilotkit.ai/angular/advanced-configuration, in page order, copied verbatim from the
 * published page by a script (one entry per fence, `s0` first). The only
 * change is that docs-site `// [!code highlight]` markers are dropped: they
 * are rendering hints, not code. The route page binds these to
 * `<ui-doc-sample [code]>` for snippets that are not mounted.
 */
import type { CodeLanguage } from '../../lib/highlight';

export interface DocSampleEntry {
  heading: string;
  caption: string;
  language: CodeLanguage;
  code: string;
}

export const DOC_SAMPLES = {
  s0: {
    heading: "Multi-step tool calling",
    caption: "src/copilotkit.ts",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  maxSteps: 5,\n  tools: [searchDocs, createTicket],\n});",
  },
  s1: {
    heading: "Tool choice",
    caption: "Tool choice",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  toolChoice: \"auto\",       // Let the model decide (default)\n  // toolChoice: \"required\", // Force the model to call a tool\n  // toolChoice: \"none\",     // Disable tool calling\n  // toolChoice: { type: \"tool\", toolName: \"searchDocs\" }, // Force a specific tool\n});",
  },
  s2: {
    heading: "System prompt",
    caption: "System prompt",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  prompt: \"You are a customer support agent for Acme Corp. Be concise and helpful. Always check the knowledge base before answering.\",\n});",
  },
  s3: {
    heading: "Generation parameters",
    caption: "Generation parameters",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  temperature: 0.7,        // Creativity (0 = deterministic, 1+ = creative)\n  topP: 0.9,               // Nucleus sampling\n  topK: 40,                // Top-K sampling (provider-dependent)\n  maxOutputTokens: 4096,   // Maximum tokens in the response\n  presencePenalty: 0.1,    // Penalize repeated topics\n  frequencyPenalty: 0.1,   // Penalize repeated tokens\n  stopSequences: [\"END\"],  // Stop generation at these sequences\n  seed: 42,                // Deterministic output (provider-dependent)\n  maxRetries: 3,           // Retry on transient failures\n});",
  },
  s4: {
    heading: "Provider-specific options",
    caption: "Provider-specific options",
    language: "typescript",
    code: "// OpenAI reasoning models (`gpt-6-luna`) with reasoning effort\nconst agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  providerOptions: {\n    openai: { reasoningEffort: \"high\" },\n  },\n});",
  },
  s5: {
    heading: "Provider-specific options",
    caption: "Provider-specific options",
    language: "typescript",
    code: "// Anthropic with adaptive thinking\nconst agent = new BuiltInAgent({\n  model: \"anthropic:claude-sonnet-4-6\",\n  providerOptions: {\n    anthropic: { thinking: { type: \"adaptive\" }, effort: \"high\" },\n  },\n});",
  },
  s6: {
    heading: "Overridable properties",
    caption: "Overridable properties",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  temperature: 0.5,\n  overridableProperties: [\"model\", \"temperature\", \"prompt\"],\n});",
  },
  s7: {
    heading: "Overridable properties",
    caption: "Overridable properties",
    language: "typescript",
    code: "<CopilotKitProvider\n  runtimeUrl=\"/api/copilotkit\"\n  properties={{ model: \"anthropic:claude-sonnet-4-6\" }}\n>\n  {children}\n</CopilotKitProvider>",
  },
  s8: {
    heading: "Message forwarding",
    caption: "Message forwarding",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  forwardSystemMessages: true,    // Forward system-role messages\n  forwardDeveloperMessages: true, // Forward developer-role messages (as system messages)\n});",
  },
  s9: {
    heading: "URL attachments",
    caption: "URL attachments",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  urlDownload: {\n    allowedHosts: [\"cdn.example.com\", \"*.example-uploads.com\"],\n    maxBytes: 10 * 1024 * 1024,\n  },\n});",
  },
  s10: {
    heading: "URL attachments",
    caption: "URL attachments",
    language: "typescript",
    code: "import { createSafeUrlDownload } from \"@copilotkit/runtime/v2\";\n\nfactory: (ctx) =>\n  streamText({\n    // ...\n    abortSignal: ctx.abortSignal,\n    experimental_download: createSafeUrlDownload({ signal: ctx.abortSignal }),\n  }),",
  },
} satisfies Record<string, DocSampleEntry>;
