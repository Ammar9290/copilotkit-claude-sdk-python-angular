import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { HeadlessChatComponent } from '../../features/headless-ui/headless-chat.component';

/** The doc's component is unstyled; the demo adds only padding and scroll. */
@Component({
  selector: 'app-headless-ui-demo',
  imports: [DemoFrame, HeadlessChatComponent],
  template: `
    <app-demo-frame backTo="/headless-ui">
      <div class="h-full overflow-auto p-4">
        <app-headless-chat />
      </div>
    </app-demo-frame>
  `,
})
export default class Demo {}
