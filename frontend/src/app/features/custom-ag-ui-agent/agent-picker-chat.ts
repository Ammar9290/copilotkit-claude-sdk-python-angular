/**
 * Harness glue, not from the docs: a `<copilot-chat>` with a row of buttons
 * that picks which runtime agent key it talks to. Used by the demos of
 * /custom-ag-ui-agent and /model-router, whose docs register several agents.
 *
 * The chat itself is the quickstart's `<copilot-chat />`; the only addition is
 * the `agentId` input, which "Which name identifies an agent"
 * (https://docs.copilotkit.ai/angular/claude-sdk-python/backend/copilot-runtime)
 * says must equal a key of the runtime's `agents` map. Switching re-creates the
 * chat so each agent starts on its own thread.
 */
import { Component, input, linkedSignal } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

export interface PickableAgent {
  /** The runtime agents-map key. */
  id: string;
  label: string;
  /** One line shown under the buttons: what to send, what needs a key. */
  hint: string;
}

@Component({
  selector: 'app-agent-picker-chat',
  imports: [CopilotChat],
  template: `
    <div class="flex h-full flex-col">
      <div class="flex shrink-0 flex-wrap items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-2 text-sm">
        <span class="text-slate-600">agentId:</span>
        @for (agent of agents(); track agent.id) {
          <button
            type="button"
            class="rounded-md border px-2.5 py-1 font-mono text-xs"
            [class]="agent.id === selected().id ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100'"
            [attr.aria-pressed]="agent.id === selected().id"
            (click)="selected.set(agent)"
          >
            {{ agent.id }}
          </button>
        }
        <span class="w-full text-xs text-slate-600">{{ selected().label }}: {{ selected().hint }}</span>
      </div>
      <div class="min-h-0 flex-1">
        @for (agent of [selected()]; track agent.id) {
          <copilot-chat [agentId]="agent.id" />
        }
      </div>
    </div>
  `,
})
export class AgentPickerChat {
  readonly agents = input.required<PickableAgent[]>();
  protected readonly selected = linkedSignal<PickableAgent>(() => this.agents()[0]);
}
