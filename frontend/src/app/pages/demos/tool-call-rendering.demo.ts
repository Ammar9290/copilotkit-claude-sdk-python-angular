import { Component, signal } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { WeatherFrontendToolComponent } from '../../features/tool-call-rendering/weather-frontend-tool.component';
import { WeatherRenderToolCallComponent } from '../../features/tool-call-rendering/weather-render-tool-call.component';

/**
 * Tool Call Rendering demo.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/generative-ui/tool-rendering#render-a-tool-result
 *
 * Both doc registrations use the name `getWeather` and register for every
 * agent, so only one is mounted at a time. Switching tabs destroys the other
 * host, and its registration is removed with its injector.
 */
@Component({
  selector: 'app-tool-call-rendering-demo',
  imports: [DemoFrame, WeatherFrontendToolComponent, WeatherRenderToolCallComponent],
  template: `
    <app-demo-frame backTo="/tool-call-rendering">
      <div class="flex h-full flex-col">
        <div role="tablist" aria-label="Registration" class="flex shrink-0 gap-2 border-b border-slate-200 px-4 py-2 text-sm">
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="mode() === 'server'"
            class="rounded-md border px-2.5 py-1"
            [class]="mode() === 'server' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 text-slate-700'"
            (click)="mode.set('server')"
          >
            Server tool (registerRenderToolCall)
          </button>
          <button
            type="button"
            role="tab"
            [attr.aria-selected]="mode() === 'browser'"
            class="rounded-md border px-2.5 py-1"
            [class]="mode() === 'browser' ? 'border-slate-900 bg-slate-900 text-white' : 'border-slate-300 text-slate-700'"
            (click)="mode.set('browser')"
          >
            Browser tool (registerFrontendTool)
          </button>
        </div>
        <div class="min-h-0 flex-1">
          @if (mode() === 'server') {
            <app-weather-render-tool-call class="block h-full" />
          } @else {
            <app-weather-frontend-tool class="block h-full" />
          }
        </div>
      </div>
    </app-demo-frame>
  `,
})
export default class Demo {
  protected readonly mode = signal<'server' | 'browser'>('server');
}
