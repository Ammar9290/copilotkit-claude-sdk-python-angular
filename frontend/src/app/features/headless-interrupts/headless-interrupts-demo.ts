/**
 * Glue, not from the doc. The doc's TicketApprovalComponent sits above a chat
 * bound to the same agent id, "ticketing". The chat starts the run that
 * pauses, and the component resumes it from outside the chat.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/headless
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

import { TicketApprovalComponent } from "./ticket-approval.component";

@Component({
  selector: "app-headless-interrupts-demo",
  imports: [CopilotChat, TicketApprovalComponent],
  template: `
    <div style="display: flex; flex-direction: column; height: 100%">
      <div style="padding: 0.75rem 1rem; border-bottom: 1px solid #e2e8f0">
        <app-ticket-approval />
      </div>
      <div style="flex: 1; min-height: 0">
        <copilot-chat agentId="ticketing" />
      </div>
    </div>
  `,
})
export class HeadlessInterruptsDemo {}
