/**
 * Every code block on https://docs.copilotkit.ai/angular/mcp-servers, in page order, copied verbatim from the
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
    heading: "SSE transport",
    caption: "src/copilotkit.ts",
    language: "typescript",
    code: "import { BuiltInAgent } from \"@copilotkit/runtime/v2\";\n\nconst builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpServers: [\n    {\n      type: \"sse\",\n      url: \"https://my-mcp-server.example.com/sse\",\n    },\n  ],\n});",
  },
  s1: {
    heading: "Authentication headers",
    caption: "Authentication headers",
    language: "typescript",
    code: "const builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpServers: [\n    {\n      type: \"sse\",\n      url: \"https://my-mcp-server.example.com/sse\",\n      headers: {\n        Authorization: `Bearer ${process.env.MCP_API_KEY}`,\n      },\n    },\n  ],\n});",
  },
  s2: {
    heading: "HTTP transport",
    caption: "HTTP transport",
    language: "typescript",
    code: "const builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpServers: [\n    {\n      type: \"http\",\n      url: \"https://my-mcp-server.example.com/mcp\",\n    },\n  ],\n});",
  },
  s3: {
    heading: "Multiple servers",
    caption: "Multiple servers",
    language: "typescript",
    code: "const builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpServers: [\n    {\n      type: \"sse\",\n      url: \"https://search-mcp.example.com/sse\",\n    },\n    {\n      type: \"sse\",\n      url: \"https://db-mcp.example.com/sse\",\n      headers: { Authorization: `Bearer ${process.env.DB_MCP_KEY}` },\n    },\n    {\n      type: \"http\",\n      url: \"https://analytics-mcp.example.com/mcp\",\n    },\n  ],\n});",
  },
  s4: {
    heading: "Tool name collisions",
    caption: "Tool name collisions",
    language: "typescript",
    code: "const builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpServers: [\n    { type: \"http\", url: \"https://staging.example.com/mcp\", name: \"staging\" },\n    { type: \"http\", url: \"https://prod.example.com/mcp\", name: \"production\" },\n  ],\n});\n// Both servers expose `search`, so the model sees `staging_search` and `production_search`.",
  },
  s5: {
    heading: "Combining with server tools",
    caption: "Combining with server tools",
    language: "typescript",
    code: "import { BuiltInAgent, defineTool } from \"@copilotkit/runtime/v2\";\nimport { z } from \"zod\";\n\nconst customTool = defineTool({\n  name: \"getUser\",\n  description: \"Get the current user\",\n  parameters: z.object({}),\n  execute: async () => {\n    return { name: \"Jane\", role: \"Admin\" };\n  },\n});\n\nconst builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  tools: [customTool], // Your custom tools\n  mcpServers: [        // Plus tools from MCP servers\n    { type: \"sse\", url: \"https://search-mcp.example.com/sse\" },\n  ],\n});",
  },
  s6: {
    heading: "User-managed MCP clients",
    caption: "User-managed MCP clients",
    language: "typescript",
    code: "import { BuiltInAgent } from \"@copilotkit/runtime/v2\";\nimport { createMCPClient } from \"@ai-sdk/mcp\";\nimport { StreamableHTTPClientTransport } from \"@modelcontextprotocol/sdk/client/streamableHttp.js\";\n\n// Create a persistent client at startup\nconst transport = new StreamableHTTPClientTransport(\n  new URL(\"https://my-mcp-server.example.com/mcp\"),\n);\nconst client = await createMCPClient({ transport });\n\nconst builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpClients: [client],\n});",
  },
  s7: {
    heading: "Tool caching",
    caption: "Tool caching",
    language: "typescript",
    code: "const client = await createMCPClient({ transport });\n\nlet cachedTools: Awaited<ReturnType<typeof client.tools>> | null = null;\nconst warmupPromise = client.tools().then(tools => { cachedTools = tools; });\n\nconst provider = {\n  async tools() {\n    if (cachedTools) return cachedTools;\n    await warmupPromise;\n    return cachedTools!;\n  },\n};\n\nconst builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpClients: [provider],\n});",
  },
  s8: {
    heading: "Dynamic authentication",
    caption: "Dynamic authentication",
    language: "typescript",
    code: "const provider = {\n  async tools() {\n    if (isTokenExpired()) {\n      await currentClient.close();\n      currentClient = await createMCPClient({\n        transport: makeTransport(getFreshToken()),\n      });\n    }\n    return currentClient.tools();\n  },\n};\n\nconst builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpClients: [provider],\n});",
  },
  s9: {
    heading: "Combining with mcpServers",
    caption: "Combining with mcpServers",
    language: "typescript",
    code: "const builtInAgent = new BuiltInAgent({\n  model: \"openai:gpt-6-luna\",\n  mcpClients: [persistentClient],  // User-managed, persistent\n  mcpServers: [                     // Agent-managed, per-request\n    { type: \"sse\", url: \"https://other-mcp.example.com/sse\" },\n  ],\n});",
  },
} satisfies Record<string, DocSampleEntry>;
