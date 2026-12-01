/**
 * Agent Read-Only Context, "Send read-only application context", verbatim.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/shared-state/agent-readonly#send-read-only-application-context
 *
 * Nothing differs from the doc's src/app/account-context.component.ts except
 * this comment.
 */
import { Component, signal } from "@angular/core";
import { connectAgentContext } from "@copilotkit/angular";

@Component({
  selector: "app-account-context",
  template: `
    <button type="button" (click)="timezone.set('Europe/London')">
      Use London time
    </button>
  `,
})
export class AccountContextComponent {
  readonly userName = signal("Ada");
  readonly timezone = signal("America/Los_Angeles");

  constructor() {
    connectAgentContext(() => ({
      description: "Current account and timezone",
      value: JSON.stringify({
        userName: this.userName(),
        timezone: this.timezone(),
      }),
    }));
  }
}
