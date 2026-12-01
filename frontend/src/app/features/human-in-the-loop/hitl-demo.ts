/**
 * Glue, not from the doc. The doc says to register the tool "from the
 * component or service that owns the decision UI", but it does not show the
 * owner. Here the owner is this component: it provides ApprovalToolsService
 * and injects it, which constructs it, which runs `registerHumanInTheLoop`.
 * The card renders in the `default` chat's tool-call flow ("Place the
 * decision UI").
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop#place-the-decision-ui
 */
import { Component, inject } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

import { ApprovalToolsService } from "./approval-tools.service";

@Component({
  selector: "app-hitl-demo",
  imports: [CopilotChat],
  providers: [ApprovalToolsService],
  template: `
    <div style="height: 100%">
      <copilot-chat />
    </div>
  `,
})
export class HitlDemo {
  private readonly approvalTools = inject(ApprovalToolsService);
}
