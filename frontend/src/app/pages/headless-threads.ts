import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Headless Threads.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/headless-threads
 */
@Component({
  selector: 'app-headless-threads-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/headless-threads" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. On the left is the doc's <code>ThreadListComponent</code>. On the right is
          the doc's <code>&lt;copilot-chat agentId="support" [threadId]="selectedThreadId()" /&gt;</code>.
        </p>
        <p class="mt-2">
          <strong>Pass (this unlicensed runtime):</strong> the list shows only the
          <em>New conversation</em> button. No thread rows appear, "Loading conversations…" is not
          stuck on screen, and there is no <em>Retry</em> button. The chat on the right sends
          and streams a reply. Clicking <em>New conversation</em> throws no error.
          <strong>Fail:</strong> the page throws, "Loading conversations…" never goes away, or the
          chat cannot reply. If thread rows appear, the runtime serves thread listing, so update
          this route's status.
        </p>
      </ui-try-it>

      <ui-panel heading="Resume a specific thread">
        <p class="mb-3 text-sm">
          Pass <code>threadId</code> to <code>&lt;copilot-chat&gt;</code> to connect it to an existing
          conversation. The doc gives this as a one-line HTML snippet. The component around it is
          glue that declares the <code>selectedThreadId</code> signal it binds.
        </p>
        <ui-source path="src/app/features/headless-threads/resume-thread.component.ts" />
        <p class="mt-4 mb-3 text-sm">
          For a custom thread list, use <code>injectThreads</code>. Its inputs take plain values or
          signals. The snippet below is verbatim. Its <code>select()</code> only logs the id
          ("Store this id and bind it to CopilotChat's threadId input"), so clicking a row does
          not switch the chat. The doc leaves that wiring to you.
        </p>
        <ui-source path="src/app/features/headless-threads/thread-list.component.ts" />
      </ui-panel>

      <ui-callout title="Premium: thread listing comes from CopilotKit Intelligence" tone="warn">
        <p>
          The list is server-authoritative. It uses realtime updates when the platform supplies a
          WebSocket URL. This runtime has no Intelligence: its <code>/info</code> reports
          <code>threadEndpoints: &#123; list: false, mutations: false &#125;</code>.
          <code>injectThreads</code> then sets <code>error</code> to "Thread endpoints are not
          available on this CopilotKit runtime". It sets <code>isLoading</code> to false and leaves
          <code>listError</code> as null, because developer/config errors are deliberately kept out
          of it. That is why the doc's template shows no Retry button here.
        </p>
      </ui-callout>

      <ui-callout title="Doc gotchas">
        <ul class="list-disc space-y-1 pl-5">
          <li>Rename, archive, unarchive, and delete return promises.</li>
          <li>Deletion is permanent. Ask the user before calling <code>deleteThread</code>.</li>
        </ul>
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          The ready-made list is the
          <a routerLink="/threads-drawer" class="underline">Threads Drawer</a>.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
