/**
 * Glue, not from the doc. It mounts the page's two context components
 * (accessor form and directive form) beside a `default` chat, so you can ask
 * the agent what it was told.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/shared-state/agent-readonly
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

import { AccountContextComponent } from "./account-context.component";
import { SelectionContextComponent } from "./selection-context.component";

@Component({
  selector: "app-readonly-context-demo",
  imports: [CopilotChat, AccountContextComponent, SelectionContextComponent],
  template: `
    <div style="display: flex; height: 100%">
      <aside style="width: 18rem; padding: 1rem; border-right: 1px solid #e2e8f0">
        <app-account-context />
        <app-selection-context />
      </aside>
      <div style="flex: 1; min-width: 0">
        <copilot-chat />
      </div>
    </div>
  `,
})
export class ReadonlyContextDemo {}
