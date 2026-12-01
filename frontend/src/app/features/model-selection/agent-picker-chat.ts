/**
 * Model Selection: https://docs.copilotkit.ai/angular/model-selection
 * (also used by Advanced Configuration).
 *
 * Harness glue, not doc code. The doc sets the model on the agent, on the
 * server ("The model is set on the agent"), and gives no frontend snippet.
 * Each documented configuration is therefore its own runtime agent
 * (runtime/agents/built-in-agent.ts), and this picker only switches which
 * agent ID the prebuilt `<copilot-chat>` talks to. Changing the selection
 * remounts the chat, so each agent starts on a fresh thread.
 */
import { Component, input, linkedSignal } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

export interface AgentOption {
  agentId: string;
  label: string;
}

@Component({
  selector: 'app-agent-picker-chat',
  imports: [CopilotChat],
  template: `
    <div class="flex h-full flex-col">
      <div
        class="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2 text-sm"
      >
        <label for="agent-picker" class="font-medium text-slate-700">Agent</label>
        <select
          id="agent-picker"
          class="rounded-md border border-slate-300 bg-white px-2 py-1"
          (change)="selected.set($any($event.target).value)"
        >
          @for (option of options(); track option.agentId) {
            <option [value]="option.agentId" [selected]="option.agentId === selected()">
              {{ option.label }}
            </option>
          }
        </select>
        <code class="text-xs text-slate-500">agentId = {{ selected() }}</code>
        <ng-content />
      </div>
      <div class="min-h-0 flex-1">
        @for (agentId of [selected()]; track agentId) {
          <copilot-chat [agentId]="agentId" />
        }
      </div>
    </div>
  `,
})
export class AgentPickerChat {
  readonly options = input.required<AgentOption[]>();
  readonly selected = linkedSignal(() => this.options()[0]?.agentId ?? '');
}
