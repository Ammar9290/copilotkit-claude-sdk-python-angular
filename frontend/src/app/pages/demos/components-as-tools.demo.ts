import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { IncidentChatComponent } from '../../features/components-as-tools/incident-chat.component';

/**
 * Components as Tools demo: a chat with the doc's `show_incident` component.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-based
 */
@Component({
  selector: 'app-components-as-tools-demo',
  imports: [DemoFrame, IncidentChatComponent],
  template: `
    <app-demo-frame backTo="/components-as-tools">
      <app-incident-chat class="block h-full" />
    </app-demo-frame>
  `,
})
export default class Demo {}
