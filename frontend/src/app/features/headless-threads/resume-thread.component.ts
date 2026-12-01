/**
 * Headless Threads, "Resume a specific thread".
 * https://docs.copilotkit.ai/angular/claude-sdk-python/headless-threads#resume-a-specific-thread
 *
 * The template is the doc's HTML snippet, verbatim. The doc shows it without
 * a component, so the class around it is glue: `selectedThreadId` is the
 * signal the snippet binds. Nothing in the doc sets it (the doc's
 * ThreadListComponent only logs the selected id), so it stays `undefined`.
 */
import { Component, signal } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";

@Component({
  selector: "app-resume-thread",
  imports: [CopilotChat],
  template: `<copilot-chat agentId="support" [threadId]="selectedThreadId()" />`,
})
export class ResumeThreadComponent {
  readonly selectedThreadId = signal<string | undefined>(undefined);
}
