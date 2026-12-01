import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { AppComponent } from '../../features/prebuilt-components/popup-sidebar.component';
import { SupportChatComponent } from '../../features/prebuilt-components/support-chat.component';

/**
 * Prebuilt Components demo: both doc snippets mounted unchanged.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/prebuilt-components
 * The inline chat sits in the page; the popup and sidebar launchers are fixed
 * to the bottom-right corner by the package's own CSS.
 */
@Component({
  selector: 'app-prebuilt-components-demo',
  imports: [DemoFrame, SupportChatComponent, AppComponent],
  template: `
    <app-demo-frame backTo="/prebuilt-components">
      <div class="h-full overflow-auto p-4">
        <app-support-chat />
      </div>
      <app-popup-sidebar />
    </app-demo-frame>
  `,
})
export default class Demo {}
