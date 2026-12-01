import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, TryIt } from '../components/ui';

/**
 * Frontend Tools.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/frontend-tools
 *
 * Broken as published: the "Register a browser tool" snippet is an excerpt
 * that uses names it never defines, so it is shown, not mounted.
 */
@Component({
  selector: 'app-frontend-tools-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, DocSample],
  template: `
    <app-route-header path="/frontend-tools" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Nothing is mounted. The doc's only snippet does not compile, so the demo route shows a
          notice and no chat.
        </p>
        <p class="mt-2">
          <strong>Pass (re-check after a doc update):</strong> paste the snippet below into a
          <code>.ts</code> file under <code>src/</code> and run <code>ng build</code>. It compiles
          with no edits beyond imports, and calling
          <code>registerFrontendTool(createBackgroundTool(background))</code> from a component
          lets the agent change the background when asked.
          <strong>Fail (current):</strong> the build reports
          <code>TS2304: Cannot find name 'BackgroundToolArgs'</code> and
          <code>TS2304: Cannot find name 'resolveGradient'</code>.
        </p>
        <p class="mt-2">
          A working <code>registerFrontendTool</code> runs on
          <a routerLink="/tool-call-rendering" class="underline">Tool Call Rendering</a>, in its
          browser-tool tab.
        </p>
      </ui-try-it>

      <ui-panel heading="Register a browser tool">
        <p class="mb-3 text-sm">
          Call <code>registerFrontendTool</code> from an Angular injection context. The doc quotes
          a typed tool config from "the live Showcase example", built around a writable signal.
          The registration is removed when that injector is destroyed.
        </p>
        <ui-doc-sample caption="features/tools/tool-feature-model.ts (doc)" [code]="toolModel" />
        <ui-doc-sample caption="registration (doc prose)" [code]="registration" />
        <ui-callout title="Broken: the snippet is an excerpt" tone="warn">
          <p>
            Compiled as published, with <code>tsc</code> against the installed packages:
          </p>
          <pre class="mt-2 overflow-x-auto text-xs">{{ verbatimErrors }}</pre>
          <p class="mt-2">
            The snippet has no imports. Even after adding the obvious ones
            (<code>WritableSignal</code> from <code>&#64;angular/core</code>,
            <code>FrontendToolConfig</code> from <code>&#64;copilotkit/angular</code>,
            <code>z</code> from <code>zod</code>), two names are still undefined. The doc never
            shows them:
          </p>
          <pre class="mt-2 overflow-x-auto text-xs">{{ importedErrors }}</pre>
          <p class="mt-2">
            Following the ground rules, the snippet is not completed into working code. Nothing is
            mounted.
          </p>
        </ui-callout>
      </ui-panel>

      <ui-callout title="Doc gotchas">
        <ul class="list-disc space-y-1 pl-5">
          <li>
            The schema advertises the input shape and drives TypeScript inference. It does not
            validate at runtime: arguments arrive as parsed JSON. Validate inside the handler when
            the action needs a hard trust boundary.
          </li>
          <li>
            The handler's second argument carries the calling agent, the raw tool call, and an
            optional abort signal.
          </li>
          <li>
            Add a <code>component</code> renderer to the same registration to show progress or a
            result in chat.
          </li>
        </ul>
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          <a routerLink="/tool-call-rendering" class="underline">Tool Call Rendering</a> shows a
          tool's progress and result in chat.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {
  protected readonly toolModel = `/** Create the frontend tool that applies a requested CSS gradient. */
export function createBackgroundTool(
  background: WritableSignal<string>,
): FrontendToolConfig<BackgroundToolArgs> {
  return {
    name: "change_background",
    description: "Change the application background to a CSS gradient.",
    parameters: z.object({
      background: z.string().optional(),
      color: z.string().optional(),
    }),
    handler: async (args) => {
      const next = resolveGradient(args.background ?? args.color);
      background.set(next);
      return { background: next };
    },
  };
}`;

  protected readonly registration = `registerFrontendTool(createBackgroundTool(background))`;

  protected readonly verbatimErrors = `tool-feature-model.ts(3,15): error TS2304: Cannot find name 'WritableSignal'.
tool-feature-model.ts(4,4): error TS2304: Cannot find name 'FrontendToolConfig'.
tool-feature-model.ts(4,23): error TS2304: Cannot find name 'BackgroundToolArgs'.
tool-feature-model.ts(8,17): error TS2304: Cannot find name 'z'.
tool-feature-model.ts(9,19): error TS2304: Cannot find name 'z'.
tool-feature-model.ts(10,14): error TS2304: Cannot find name 'z'.
tool-feature-model.ts(12,21): error TS7006: Parameter 'args' implicitly has an 'any' type.
tool-feature-model.ts(13,20): error TS2304: Cannot find name 'resolveGradient'.`;

  protected readonly importedErrors = `tool-feature-model.ts(7,23): error TS2304: Cannot find name 'BackgroundToolArgs'.
tool-feature-model.ts(16,20): error TS2304: Cannot find name 'resolveGradient'.`;
}
