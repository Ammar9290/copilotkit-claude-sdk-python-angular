/**
 * Sub-Agents: https://docs.copilotkit.ai/angular/claude-sdk-python/multi-agent/subagents
 *
 * Harness glue, not doc code. The doc's Angular delegation log ("Rendering a
 * live delegation log") is a class fragment that calls `readDelegations`,
 * `subAgentRendererConfig` and `SubAgentName`, none of which the doc defines,
 * so it does not compile and is shown on the page as a doc sample instead.
 *
 * What is mounted is only the prebuilt `<copilot-chat>` bound to the
 * `subagents` agent (backend/agents/subagents_agent.py at POST /subagents),
 * so the backend's behaviour as published can be observed.
 */
import { Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-sub-agents-chat',
  imports: [CopilotChat],
  template: `
    <div class="h-full">
      <copilot-chat agentId="subagents" />
    </div>
  `,
})
export class SubAgentsChat {}
