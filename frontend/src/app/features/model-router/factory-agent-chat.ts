/**
 * Harness glue: the live demo for "Use your own LLM backend (factory mode)"
 * (https://docs.copilotkit.ai/angular/claude-sdk-python/backend/custom-agent).
 * A chat over the three factory-mode `BuiltInAgent`s registered in
 * runtime/agents/backend.ts.
 */
import { Component } from '@angular/core';

import { AgentPickerChat, type PickableAgent } from '../custom-ag-ui-agent/agent-picker-chat';

@Component({
  selector: 'app-factory-agent-chat',
  imports: [AgentPickerChat],
  template: `<app-agent-picker-chat [agents]="agents" />`,
})
export class FactoryAgentChat {
  protected readonly agents: PickableAgent[] = [
    {
      id: 'backend-factory-custom-tools',
      label: 'type "custom", With Tools',
      hint: 'send anything; a getWeather tool call (San Francisco, 72) is followed by "The weather in San Francisco is 72°F." No API key.',
    },
    {
      id: 'backend-factory-aisdk',
      label: 'type "aisdk", Quick Start',
      hint: 'needs OPENAI_API_KEY in the runtime environment and access to gpt-6-luna.',
    },
    {
      id: 'backend-factory-reasoning',
      label: 'type "aisdk", With Reasoning',
      hint: 'needs ANTHROPIC_API_KEY in the runtime environment; reasoning streams before the answer.',
    },
  ];
}
