/**
 * Advanced Configuration: https://docs.copilotkit.ai/angular/advanced-configuration
 *
 * Harness glue, not doc code. Each server snippet on the page is its own
 * runtime agent (runtime/built-in-agent/advanced-configuration/*.ts), and the
 * picker switches which one `<copilot-chat>` talks to.
 *
 * "Overridable properties": the doc's frontend half is React only
 * (`<CopilotKitProvider properties={{ model: "anthropic:claude-sonnet-4-6" }}>`).
 * The checkbox below is the Angular counterpart the doc does not show: it
 * calls `CopilotKit.updateRuntime({ properties })` on the root CopilotKit
 * service with the doc's value, so the runtime receives it as
 * `forwardedProps`. Properties are global to the provider, so they are
 * cleared again when the box is unticked or this component is destroyed.
 */
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { CopilotKit } from '@copilotkit/angular';

import { AgentPickerChat, type AgentOption } from '../model-selection/agent-picker-chat';

@Component({
  selector: 'app-advanced-configuration-chat',
  imports: [AgentPickerChat],
  template: `
    <app-agent-picker-chat [options]="options">
      <label class="ml-auto flex items-center gap-2 text-slate-700">
        <input
          type="checkbox"
          [checked]="sendingProperties()"
          (change)="toggleProperties($any($event.target).checked)"
        />
        send <code class="text-xs">properties: &#123; model: "anthropic:claude-sonnet-4-6" &#125;</code>
      </label>
    </app-agent-picker-chat>
  `,
})
export class AdvancedConfigurationChat {
  private readonly copilotKit = inject(CopilotKit);

  protected readonly sendingProperties = signal(false);

  protected readonly options: AgentOption[] = [
    { agentId: 'builtin-advanced-prompt', label: 'System prompt (Acme Corp support)' },
    { agentId: 'builtin-advanced-tool-choice', label: 'Tool choice: "auto"' },
    { agentId: 'builtin-advanced-generation', label: 'Generation parameters' },
    { agentId: 'builtin-advanced-openai-reasoning', label: 'providerOptions: OpenAI reasoningEffort' },
    { agentId: 'builtin-advanced-anthropic-thinking', label: 'providerOptions: Anthropic adaptive thinking' },
    { agentId: 'builtin-advanced-overridable', label: 'Overridable properties' },
    { agentId: 'builtin-advanced-forwarding', label: 'Message forwarding' },
    { agentId: 'builtin-advanced-url-download', label: 'URL attachments (urlDownload)' },
  ];

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.sendingProperties()) this.copilotKit.updateRuntime({ properties: {} });
    });
  }

  protected toggleProperties(on: boolean): void {
    this.sendingProperties.set(on);
    this.copilotKit.updateRuntime({
      properties: on ? { model: 'anthropic:claude-sonnet-4-6' } : {},
    });
  }
}
