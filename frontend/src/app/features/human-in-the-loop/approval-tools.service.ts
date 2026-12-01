/**
 * HITL Overview, "Register a decision tool" (the registration), verbatim.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/human-in-the-loop#register-a-decision-tool
 *
 * Nothing differs from the doc's src/app/approval-tools.service.ts except
 * this comment.
 */
import { Injectable } from "@angular/core";
import { registerHumanInTheLoop } from "@copilotkit/angular";
import { z } from "zod";
import { ApprovalCardComponent } from "./approval-card.component";

@Injectable()
export class ApprovalToolsService {
  constructor() {
    registerHumanInTheLoop({
      name: "requestApproval",
      description: "Ask the user before a consequential action",
      parameters: z.object({
        action: z.string(),
        reason: z.string(),
      }),
      component: ApprovalCardComponent,
    });
  }
}
