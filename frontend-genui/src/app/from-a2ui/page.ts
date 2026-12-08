import { Component } from "@angular/core";
import { DemoShell } from "../_shared/demo-shell";

/** ADDED (harness root for /from-a2ui): the chat on the converted acme/flights@1 catalog. */
@Component({
  selector: "app-root",
  imports: [DemoShell],
  template: `<app-demo-shell title="Adopt from A2UI · acme/flights@1" [agentIds]="['gen-ui-from-a2ui']" />`,
})
export class Root {}
