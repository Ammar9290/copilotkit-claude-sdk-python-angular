/**
 * MCP Servers · "Combining with server tools", verbatim.
 * https://docs.copilotkit.ai/angular/mcp-servers#combining-with-server-tools
 *
 * This is the one MCP snippet on the page that is complete as published: a
 * local `getUser` tool plus an agent-managed SSE server. The SSE URL is the
 * doc's placeholder host, which this repo does not run, so every run tests
 * the doc's claim that an unreachable server is skipped and the run
 * continues with the other tools.
 *
 * The only addition is the `export` on the last line, so
 * runtime/agents/built-in-agent.ts can register it as `builtin-mcp`.
 */
import { BuiltInAgent, defineTool } from "@copilotkit/runtime/v2";
import { z } from "zod";

const customTool = defineTool({
  name: "getUser",
  description: "Get the current user",
  parameters: z.object({}),
  execute: async () => {
    return { name: "Jane", role: "Admin" };
  },
});

const builtInAgent = new BuiltInAgent({
  model: "openai:gpt-6-luna",
  tools: [customTool], // Your custom tools
  mcpServers: [        // Plus tools from MCP servers
    { type: "sse", url: "https://search-mcp.example.com/sse" },
  ],
});

// Harness glue: export the agent for the runtime.
export { builtInAgent };
