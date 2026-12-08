import { Component } from "@angular/core";
import { DemoShell } from "../_shared/demo-shell";

/** ADDED (harness root for /standard-catalog): the chat, on the standard catalog with MyCard as Card. */
@Component({
  selector: "app-root",
  imports: [DemoShell],
  template: `
    <app-demo-shell title="Standard catalog · Card replaced by MyCard" [agentIds]="['gen-ui-standard-catalog']">
      <p style="font-size: 13px; color: #475569">
        A Card the agent renders is drawn by the page's <code>MyCard</code> (<code>app-card</code>, a rounded,
        bordered box); every other component is the standard one.
      </p>
    </app-demo-shell>
  `,
})
export class Root {}
