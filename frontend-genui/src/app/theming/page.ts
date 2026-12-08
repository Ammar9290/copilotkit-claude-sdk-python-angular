import { Component, ViewEncapsulation } from "@angular/core";
import { DemoShell } from "../_shared/demo-shell";
import { theme } from "./theme";

/** ADDED (harness root for /theming): the chat on the themed standard catalog. */
@Component({
  selector: "app-root",
  imports: [DemoShell],
  encapsulation: ViewEncapsulation.None,
  template: `
    <app-demo-shell title="Theming · accent #d97706, Inter, radius 10px" [agentIds]="['gen-ui-theming']">
      <p style="font-size: 13px; color: #475569">
        Standard components drawn in the chat use the page's theme. The typed <code>GenerativeUITheme</code>
        sample (<code>theme.ts</code>) sets accent <code>{{ theme['--a2ui-color-accent'] }}</code>.
      </p>
    </app-demo-shell>
  `,
  // "Set variables in CSS", verbatim (shared code block); `theme` wins over it, so it is a no-op here.
  styles: `
    .a2ui-surface {
      --a2ui-color-accent: #d97706;
    }
  `,
})
export class Root {
  protected readonly theme = theme;
}
