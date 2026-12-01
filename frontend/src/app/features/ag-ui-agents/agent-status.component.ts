/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/ag-ui
 * Section: "Accessing your agent with `injectAgentStore`" (`src/app/agent-status.component.ts`).
 *
 * Verbatim except the agent id: the doc's "research-agent" is
 * "backend_my_agent", the key runtime/agents/backend.ts registers.
 */
import { Component, computed } from "@angular/core";
import { injectAgentStore } from "@copilotkit/angular";

@Component({
  selector: "app-agent-status",
  template: `
    <p>{{ messageCount() }} messages</p>
    @if (store().isRunning()) {
      <p>Agent is running…</p>
    }
  `,
})
export class AgentStatusComponent {
  readonly store = injectAgentStore("backend_my_agent");
  readonly messageCount = computed(() => this.store().messages().length);
}
