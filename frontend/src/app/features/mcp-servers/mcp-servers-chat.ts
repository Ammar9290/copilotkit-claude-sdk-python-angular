/**
 * MCP Servers: https://docs.copilotkit.ai/angular/mcp-servers
 *
 * Harness glue, not doc code. The page documents only the server side
 * (runtime/built-in-agent/mcp-servers.ts, "Combining with server tools"). It
 * gives no frontend snippet, so this is the smallest mount that reaches that
 * agent: the prebuilt `<copilot-chat>` bound to its agent ID.
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-mcp-servers-chat',
  imports: [CopilotChat],
  template: `
    <div class="h-full">
      <copilot-chat agentId="builtin-mcp" />
    </div>
  `,
})
export class McpServersChat {}
