/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/ag-ui
 * Section: "Subscribing to AG-UI events".
 *
 * The class body is the doc's snippet verbatim, with "research-agent" renamed
 * "backend_my_agent". The doc shows only class members, so the imports, the
 * `@Component` decorator and the class line are mounting glue. The callbacks
 * log to the browser console, as in the doc: open devtools to see them.
 */
import { Component, DestroyRef, inject } from "@angular/core";
import { injectAgentStore } from "@copilotkit/angular";

@Component({
  selector: "app-agent-events",
  template: `<p>AG-UI events are logged to the browser console.</p>`,
})
export class AgentEventsComponent {
private readonly destroyRef = inject(DestroyRef);
readonly store = injectAgentStore("backend_my_agent");

constructor() {
  const subscription = this.store().agent.subscribe({
    onTextMessageContentEvent({ textMessageBuffer }) {
      console.log("Streaming text:", textMessageBuffer);
    },
    onToolCallEndEvent({ toolCallName, toolCallArgs }) {
      console.log("Tool called:", toolCallName, toolCallArgs);
    },
    onStateChanged({ agent }) {
      console.log("State changed:", agent.state);
    },
  });
  this.destroyRef.onDestroy(() => subscription.unsubscribe());
}
}
