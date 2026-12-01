/**
 * Model Selection: https://docs.copilotkit.ai/angular/model-selection
 *
 * Harness glue: the agents below are the doc's snippets, registered in
 * runtime/agents/built-in-agent.ts. Labels quote the doc's model specifiers.
 */
import { Component } from '@angular/core';

import { AgentPickerChat, type AgentOption } from './agent-picker-chat';

@Component({
  selector: 'app-model-selection-chat',
  imports: [AgentPickerChat],
  template: `<app-agent-picker-chat [options]="options" />`,
})
export class ModelSelectionChat {
  protected readonly options: AgentOption[] = [
    { agentId: 'builtin-model', label: 'OpenAI · openai:gpt-6-luna' },
    { agentId: 'builtin-model-anthropic', label: 'Anthropic · anthropic:claude-sonnet-4-6' },
    { agentId: 'builtin-model-google', label: 'Google · google:gemini-3.8-flash' },
    { agentId: 'builtin-model-minimax', label: 'MiniMax · minimax:MiniMax-M3' },
    {
      agentId: 'builtin-model-openrouter',
      label: 'OpenRouter · openrouter.chat("anthropic/claude-sonnet-4-6")',
    },
  ];
}
