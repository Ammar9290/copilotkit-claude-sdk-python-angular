/**
 * Server Tools: https://docs.copilotkit.ai/angular/server-tools
 *
 * Harness glue, not doc code. The page documents only the server side
 * (runtime/built-in-agent/server-tools.ts). It gives no frontend snippet, so
 * this is the smallest mount that reaches that agent: the prebuilt
 * `<copilot-chat>` bound to the agent ID the runtime registers it under.
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-server-tools-chat',
  imports: [CopilotChat],
  template: `
    <div class="h-full">
      <copilot-chat agentId="builtin-server-tools" />
    </div>
  `,
})
export class ServerToolsChat {}
