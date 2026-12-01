/**
 * Headless Interrupts, "Handle an interrupt from the store", verbatim.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop/headless#handle-an-interrupt-from-the-store
 *
 * Nothing differs from the doc's src/app/ticket-approval.component.ts except
 * this comment. The doc's agent id "ticketing" is registered in
 * runtime/agents/interactivity.ts, and the Claude agent behind it
 * (backend/agents/interactivity.py) emits a standard AG-UI interrupt.
 */
import { Component } from "@angular/core";
import { injectAgentStore } from "@copilotkit/angular";

@Component({
  selector: "app-ticket-approval",
  template: `
    @let interrupts = store().interruptController;

    @if (interrupts.hasInterrupt()) {
      <section>
        <p>{{ interrupts.interrupt()?.message }}</p>
        <button type="button" (click)="interrupts.resolve({ approved: true })">
          Approve
        </button>
        <button type="button" (click)="interrupts.cancel()">Reject</button>
      </section>
    }
  `,
})
export class TicketApprovalComponent {
  protected readonly store = injectAgentStore("ticketing");
}
