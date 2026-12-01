import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { ResumeThreadComponent } from '../../features/headless-threads/resume-thread.component';
import { ThreadListComponent } from '../../features/headless-threads/thread-list.component';

/**
 * Headless Threads demo: the doc's thread list beside the doc's
 * `[threadId]`-bound chat.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/headless-threads
 * The layout classes are the only additions.
 */
@Component({
  selector: 'app-headless-threads-demo',
  imports: [DemoFrame, ThreadListComponent, ResumeThreadComponent],
  template: `
    <app-demo-frame backTo="/headless-threads">
      <div class="flex h-full">
        <app-thread-list
          class="flex w-64 shrink-0 flex-col items-start gap-2 overflow-auto border-r border-slate-200 p-4 text-sm [&>button]:rounded-md [&>button]:border [&>button]:border-slate-300 [&>button]:px-2.5 [&>button]:py-1"
        />
        <app-resume-thread class="block h-full min-w-0 flex-1" />
      </div>
    </app-demo-frame>
  `,
})
export default class Demo {}
