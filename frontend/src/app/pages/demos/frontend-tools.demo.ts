import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { DemoFrame } from '../../components/demo-frame';

/**
 * Frontend Tools demo: intentionally empty.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/frontend-tools#register-a-browser-tool
 * The doc's snippet does not compile as published (BackgroundToolArgs and
 * resolveGradient are never defined), so nothing is mounted.
 */
@Component({
  selector: 'app-frontend-tools-demo',
  imports: [DemoFrame, RouterLink],
  template: `
    <app-demo-frame backTo="/frontend-tools">
      <div class="mx-auto max-w-xl p-8 text-sm text-slate-700">
        <p class="font-semibold text-slate-900">Nothing is mounted.</p>
        <p class="mt-2">
          The doc's "Register a browser tool" snippet does not compile: it uses
          <code>BackgroundToolArgs</code> and <code>resolveGradient</code>, and never defines either.
          See <a routerLink="/frontend-tools" class="underline">the notes</a> for the exact errors.
        </p>
      </div>
    </app-demo-frame>
  `,
})
export default class Demo {}
