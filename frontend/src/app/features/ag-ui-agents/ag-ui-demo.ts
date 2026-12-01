/**
 * Harness glue, not from the docs: mounts the two snippets from "Connect
 * AG-UI agents" (https://docs.copilotkit.ai/angular/claude-sdk-python/backend/ag-ui)
 * next to a `<copilot-chat>` on the same agent key, so the store's signals
 * and the event subscription have a run to observe.
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

import { AgentEventsComponent } from './agent-events.component';
import { AgentStatusComponent } from './agent-status.component';

@Component({
  selector: 'app-ag-ui-demo',
  imports: [CopilotChat, AgentStatusComponent, AgentEventsComponent],
  template: `
    <div class="flex h-full flex-col">
      <div class="flex shrink-0 flex-wrap items-center gap-6 border-b border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700">
        <div class="flex items-center gap-2">
          <span class="font-semibold">app-agent-status:</span>
          <app-agent-status class="flex gap-3" />
        </div>
        <div class="flex items-center gap-2">
          <span class="font-semibold">app-agent-events:</span>
          <app-agent-events />
        </div>
      </div>
      <div class="min-h-0 flex-1">
        <copilot-chat agentId="backend_my_agent" />
      </div>
    </div>
  `,
})
export class AgUiDemo {}
