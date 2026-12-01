import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { ConversationsComponent } from '../../features/threads-drawer/conversations.component';

/**
 * Threads Drawer demo: the doc's ConversationsComponent mounted unchanged.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/prebuilt-components/copilot-threads-drawer
 * The host classes only give the drawer and chat a full-height row.
 */
@Component({
  selector: 'app-threads-drawer-demo',
  imports: [DemoFrame, ConversationsComponent],
  template: `
    <app-demo-frame backTo="/threads-drawer">
      <app-conversations class="flex h-full [&>copilot-chat]:min-w-0 [&>copilot-chat]:flex-1" />
    </app-demo-frame>
  `,
})
export default class Demo {}
