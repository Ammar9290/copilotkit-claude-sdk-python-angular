import { Component } from "@angular/core";
import { CopilotGenerativeUISurface } from "@copilotkit/angular/generative-ui";
import { DemoShell } from "../_shared/demo-shell";

/** ADDED (harness root for /markdown-mode): the chat, plus a `featured` target for ```a2ui target=featured. */
@Component({
  selector: "app-root",
  imports: [DemoShell, CopilotGenerativeUISurface],
  template: `
    <app-demo-shell title="Markdown mode · transport: markdown" [agentIds]="['gen-ui-markdown']">
      <section class="demo-section">
        <h2>Surface <code>featured</code></h2>
        <copilot-generative-ui-surface
          id="featured"
          description="A panel beside the chat. Pin a fence here with target=featured when the user asks for something on the side."
        >
          <p style="font-size: 12px; color: #94a3b8">Empty until a fence targets it.</p>
        </copilot-generative-ui-surface>
      </section>
    </app-demo-shell>
  `,
})
export class Root {}
