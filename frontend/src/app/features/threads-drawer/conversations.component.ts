/**
 * Threads Drawer, verbatim.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/prebuilt-components/copilot-threads-drawer
 * Section: the page's only snippet (no heading).
 *
 * Unchanged from the doc. `agentId: "support"` is registered in
 * runtime/agents/chat.ts. The demo route only sizes the host element.
 */
import { Component } from "@angular/core";
import {
  CopilotChat,
  CopilotThreadsDrawer,
  provideCopilotChatConfiguration,
} from "@copilotkit/angular";

@Component({
  selector: "app-conversations",
  imports: [CopilotChat, CopilotThreadsDrawer],
  providers: [provideCopilotChatConfiguration({ agentId: "support" })],
  template: `
    <copilot-threads-drawer agentId="support" [limit]="20" />
    <copilot-chat />
  `,
})
export class ConversationsComponent {}
