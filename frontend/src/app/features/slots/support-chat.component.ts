/**
 * Slots (Subcomponents), "Replace an assistant message", verbatim.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/custom-look-and-feel/slots#replace-an-assistant-message
 *
 * Doc file: src/app/support-chat.component.ts. Unchanged. The doc gives this
 * host no height; the demo route wraps it in a full-height container.
 */
import { Component } from "@angular/core";
import { CopilotChat } from "@copilotkit/angular";
import { CustomAssistantMessageComponent } from "./custom-assistant-message.component";

@Component({
  selector: "app-support-chat",
  imports: [CopilotChat],
  template: `
    <copilot-chat
      [assistantMessageComponent]="assistantMessageComponent"
      assistantMessageClass="support-answer"
    />
  `,
})
export class SupportChatComponent {
  protected readonly assistantMessageComponent =
    CustomAssistantMessageComponent;
}
