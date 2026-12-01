/**
 * Components as Tools, "Let the agent display one of your components".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-based#let-the-agent-display-one-of-your-components
 *
 * The `registerComponent({...})` call is the doc's second snippet, verbatim.
 * Glue: the imports, and a component whose constructor is the injection
 * context the call needs, around a plain `<copilot-chat />` on the `default`
 * agent ("nothing changes in your agent").
 */
import { Component } from "@angular/core";
import { CopilotChat, registerComponent } from "@copilotkit/angular";
import { z } from "zod";

import { IncidentCardComponent } from "./incident-card.component";

@Component({
  selector: "app-incident-chat",
  imports: [CopilotChat],
  template: `<copilot-chat />`,
})
export class IncidentChatComponent {
  constructor() {
    registerComponent({
      name: "show_incident",
      description: "Show one incident from the incident table.",
      parameters: z.object({
        id: z.string().describe("The incident id, such as INC-4711"),
        severity: z.string().describe("One of sev1, sev2, sev3"),
      }),
      component: IncidentCardComponent,
    });
  }
}
