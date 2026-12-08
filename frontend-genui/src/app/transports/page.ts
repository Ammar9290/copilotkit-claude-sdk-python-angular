import { Component } from "@angular/core";
import { DemoShell } from "../_shared/demo-shell";

/**
 * ADDED (harness root for /transports), as in the React harness: two chats on one provider.
 * `gen-ui-transports` is in `agentIds` and gets the catalog + render_ui; `gen-ui-transports-plain`
 * is not, so the same prompt gets text only. The runtime is the page's
 * `new CopilotRuntime({ ..., generativeUI: true })` (frontend/runtime/agents/generative-ui-components.ts).
 */
@Component({
  selector: "app-root",
  imports: [DemoShell],
  template: `
    <app-demo-shell title="Transports · tool transport, agentIds" [agentIds]="['gen-ui-transports', 'gen-ui-transports-plain']">
      <p style="font-size: 13px; color: #475569">Left chat: in <code>agentIds</code>. Right chat: not in it.</p>
    </app-demo-shell>
  `,
})
export class Root {}
