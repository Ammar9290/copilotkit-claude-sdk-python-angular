/**
 * Harness glue: the live demo for "Write your own AG-UI agent"
 * (https://docs.copilotkit.ai/angular/claude-sdk-python/backend/custom-ag-ui-agent).
 * A chat over the two `AbstractAgent` subclasses registered in
 * runtime/agents/backend.ts.
 */
import { Component } from '@angular/core';

import { AgentPickerChat, type PickableAgent } from './agent-picker-chat';

@Component({
  selector: 'app-custom-agent-chat',
  imports: [AgentPickerChat],
  template: `<app-agent-picker-chat [agents]="agents" />`,
})
export class CustomAgentChat {
  protected readonly agents: PickableAgent[] = [
    {
      id: 'backend-echo',
      label: 'EchoAgent ("A minimal agent")',
      hint: 'send "hello"; it must reply exactly "You said: hello".',
    },
    {
      id: 'backend-support',
      label: 'SupportAgent ("Override clone")',
      hint: 'ask about a refund; the reply comes from the constructor-injected client, prefixed [support client].',
    },
  ];
}
