/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/copilot-runtime
 * Section: "Which name identifies an agent" (`src/app/app.component.html`).
 *
 * The template line is the doc's `<copilot-chat agentId="my_agent" />` with
 * the key renamed `backend_my_agent` (the key registered in
 * runtime/agents/backend.ts). The component wrapper and the full-height div
 * are mounting glue.
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-named-agent-chat',
  imports: [CopilotChat],
  template: `
    <div class="h-full">
      <copilot-chat agentId="backend_my_agent" />
    </div>
  `,
})
export class NamedAgentChat {}
