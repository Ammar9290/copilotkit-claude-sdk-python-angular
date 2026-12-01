import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { SupportChatComponent } from '../../features/slots/support-chat.component';

/** The doc's host has no height, so the demo gives it the full frame. */
@Component({
  selector: 'app-slots-demo',
  imports: [DemoFrame, SupportChatComponent],
  template: `
    <app-demo-frame backTo="/slots">
      <app-support-chat class="block h-full" />
    </app-demo-frame>
  `,
})
export default class Demo {}
