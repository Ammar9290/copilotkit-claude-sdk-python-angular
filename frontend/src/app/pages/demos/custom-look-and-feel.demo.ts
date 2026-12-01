import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { ScopedChatComponent } from '../../features/custom-look-and-feel/scoped-chat.component';

@Component({
  selector: 'app-custom-look-and-feel-demo',
  imports: [DemoFrame, ScopedChatComponent],
  template: `
    <app-demo-frame backTo="/custom-look-and-feel">
      <app-scoped-chat class="block h-full" />
    </app-demo-frame>
  `,
})
export default class Demo {}
