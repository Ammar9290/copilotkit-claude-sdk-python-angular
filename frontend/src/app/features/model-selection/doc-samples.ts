/**
 * Every code block on https://docs.copilotkit.ai/angular/model-selection, in page order, copied verbatim from the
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
    heading: "OpenAI",
    caption: "OpenAI",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n});",
  },
  s1: {
    heading: "Anthropic",
    caption: "Anthropic",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"anthropic:claude-sonnet-4-6\",\n});",
  },
  s2: {
    heading: "Google",
    caption: "Google",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"google:gemini-3.8-flash\",\n});",
  },
  s3: {
    heading: "MiniMax",
    caption: "MiniMax",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"minimax:MiniMax-M3\",\n});",
  },
  s4: {
    heading: "Environment Variables",
    caption: "Environment Variables",
    language: "bash",
    code: "# OpenAI\nOPENAI_API_KEY=sk-...\n\n# Anthropic\nANTHROPIC_API_KEY=sk-ant-...\n\n# Google\nGOOGLE_API_KEY=...\n\n# MiniMax\nMINIMAX_API_KEY=...\n\n# Optional: use the China endpoint\nMINIMAX_BASE_URL=https://api.minimaxi.com/v1",
  },
  s5: {
    heading: "OpenAI-compatible endpoints",
    caption: "OpenAI-compatible endpoints",
    language: "bash",
    code: "OPENAI_BASE_URL=https://api.groq.com/openai/v1\nOPENAI_API_KEY=gsk_...",
  },
  s6: {
    heading: "OpenAI-compatible endpoints",
    caption: "OpenAI-compatible endpoints",
    language: "bash",
    code: "OPENAI_BASE_URL=https://my-gateway.example.com/v1\nCOPILOTKIT_OPENAI_API=responses",
  },
  s7: {
    heading: "OpenAI-compatible endpoints",
    caption: "OpenAI-compatible endpoints",
    language: "typescript",
    code: "const agent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  apiKey: process.env.MY_OPENAI_KEY,\n});",
  },
  s8: {
    heading: "Custom Models (AI SDK)",
    caption: "Custom Models (AI SDK)",
    language: "bash",
    code: "npm install @ai-sdk/openai@ai-v6",
  },
  s9: {
    heading: "Custom Models (AI SDK)",
    caption: "Custom Models (AI SDK)",
    language: "typescript",
    code: "import { BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createOpenAI } from \"@ai-sdk/openai\";\n\nconst openai = createOpenAI({\n  apiKey: process.env.OPENAI_API_KEY,\n});\n\nconst agent = new BuiltInAgent({\n  model: openai(\"my-fine-tuned-model\"),\n});",
  },
  s10: {
    heading: "Custom Models (AI SDK)",
    caption: "Custom Models (AI SDK)",
    language: "typescript",
    code: "import { createAzure } from \"@ai-sdk/azure\";\n\nconst azure = createAzure({\n  resourceName: \"my-resource\",\n  apiKey: process.env.AZURE_API_KEY,\n});\n\nconst agent = new BuiltInAgent({\n  model: azure(\"my-deployment\"),\n});",
  },
  s11: {
    heading: "OpenAI-compatible providers: use `provider.chat(model)`",
    caption: "OpenAI-compatible providers: use `provider.chat(model)`",
    language: "typescript",
    code: "import { BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createOpenAI } from \"@ai-sdk/openai\";\n\nconst provider = createOpenAI({\n  apiKey: process.env.PROVIDER_API_KEY,\n  baseURL: \"https://api.example-provider.com/v1\",\n});\n\nconst agent = new BuiltInAgent({\n  model: provider.chat(\"provider-model-id\"),\n});",
  },
  s12: {
    heading: "OpenRouter, proxies, and bring-your-own LLM",
    caption: "OpenRouter, proxies, and bring-your-own LLM",
    language: "typescript",
    code: "import { BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createOpenAI } from \"@ai-sdk/openai\";\n\n// OpenRouter: one key, hundreds of models behind an OpenAI-compatible API\nconst openrouter = createOpenAI({\n  apiKey: process.env.OPENROUTER_API_KEY,\n  baseURL: \"https://openrouter.ai/api/v1\",\n});\n\nconst agent = new BuiltInAgent({\n  model: openrouter.chat(\"anthropic/claude-sonnet-4-6\"),\n});",
  },
  s13: {
    heading: "OpenRouter, proxies, and bring-your-own LLM",
    caption: "OpenRouter, proxies, and bring-your-own LLM",
    language: "typescript",
    code: "new BuiltInAgent({ model: \"openai:gpt-6-luna\" }); // built-in string\nnew BuiltInAgent({ model: openrouter.chat(\"...\") }); // any LanguageModel",
  },
} satisfies Record<string, DocSampleEntry>;
