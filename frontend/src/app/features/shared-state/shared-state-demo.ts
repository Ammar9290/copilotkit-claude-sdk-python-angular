/**
 * Glue, not from the doc. The Shared State page shows WorkspaceComponent on
 * its own. To ask the agent about the state you also need a chat on the same
 * agent ("Scope injectAgentStore to the same agent id as the chat"), so this
 * puts the doc's component beside a `default` chat.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/shared-state
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

import { WorkspaceComponent } from "./workspace.component";

@Component({
  selector: "app-shared-state-demo",
  imports: [CopilotChat, WorkspaceComponent],
  template: `
    <div style="display: flex; height: 100%">
      <aside style="width: 18rem; padding: 1rem; border-right: 1px solid #e2e8f0">
        <app-workspace />
      </aside>
      <div style="flex: 1; min-width: 0">
        <copilot-chat />
      </div>
    </div>
  `,
})
export class SharedStateDemo {}
