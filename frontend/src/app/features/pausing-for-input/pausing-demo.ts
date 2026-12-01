/**
 * Glue, not from the doc. The interrupt controller is headless, so the doc's
 * panel sits above a chat bound to the same agent, "interactivity-review".
 * The chat starts the run that pauses, and the panel resumes it.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/useInterrupt
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

import { InterruptPanelComponent } from "./interrupt-panel.component";

@Component({
  selector: "app-pausing-demo",
  imports: [CopilotChat, InterruptPanelComponent],
  template: `
    <div style="display: flex; flex-direction: column; height: 100%">
      <div style="padding: 0.75rem 1rem; border-bottom: 1px solid #e2e8f0">
        <app-interrupt-panel />
      </div>
      <div style="flex: 1; min-height: 0">
        <copilot-chat agentId="interactivity-review" />
      </div>
    </div>
  `,
})
export class PausingDemo {}
