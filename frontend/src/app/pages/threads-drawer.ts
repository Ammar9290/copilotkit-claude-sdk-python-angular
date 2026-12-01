import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * Threads Drawer.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/prebuilt-components/copilot-threads-drawer
 */
@Component({
  selector: 'app-threads-drawer-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode],
  template: `
    <app-route-header path="/threads-drawer" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          Open the demo. It mounts the doc's <code>ConversationsComponent</code> unchanged: a
          <code>&lt;copilot-threads-drawer&gt;</code> and a <code>&lt;copilot-chat&gt;</code> under one
          <code>provideCopilotChatConfiguration(&#123; agentId: "support" &#125;)</code>.
        </p>
        <p class="mt-2">
          <strong>Pass (this unlicensed runtime):</strong> the drawer renders beside the chat but
          lists no threads. It shows its locked state or a loading state that never resolves (see
          the callout below). The chat next to it still works: send
          <em>What's the weather in Paris?</em> and a reply streams in. In DevTools → Network, no
          <code>/threads</code> list request is sent.
          <strong>Fail:</strong> the page throws, the drawer is missing, or the chat cannot reply.
          If a real thread list appears, the runtime has a CopilotKit Intelligence license, so
          update this route's status.
        </p>
      </ui-try-it>

      <ui-panel heading="Threads Drawer">
        <p class="mb-3 text-sm">
          The drawer comes with its own list, selection, filtering, pagination, and mutation
          controls. The drawer and the chat share one <code>provideCopilotChatConfiguration</code>
          provider, so picking a thread or starting a new one updates the chat. The snippet is
          verbatim. The demo only gives the host element a height and a flex row.
        </p>
        <ui-source path="src/app/features/threads-drawer/conversations.component.ts" />
        <p class="mt-4 mb-3 text-sm">
          <code>agentId: "support"</code> is registered in the Chat section's runtime file, as the
          same Claude Agent SDK Python backend as <code>default</code>:
        </p>
        <ui-source path="runtime/agents/chat.ts" />
      </ui-panel>

      <ui-callout title="Premium: needs the threads license feature" tone="warn">
        <p>
          The doc says the drawer "reads the platform's <code>threads</code> license feature and
          shows its locked state when that feature is unavailable". This runtime has no CopilotKit
          Intelligence license. Its <code>/info</code> response has no <code>licenseStatus</code>
          and reports <code>threadEndpoints.list: false</code>.
        </p>
        <p class="mt-2">
          The installed <code>CopilotThreadsDrawer</code> treats a <code>null</code> license
          status as "pending". It pushes <code>loading = isLoading() || licensePending()</code>
          and <code>licensed = licensed() || licensePending()</code> onto the element. With no
          status ever reported, the drawer may stay in its loading state rather than show the
          locked view the doc describes. Either way, it lists no threads.
        </p>
      </ui-callout>

      <ui-panel heading="Next steps">
        <p class="text-sm">
          <a routerLink="/headless-threads" class="underline">Headless Threads</a> builds your
          own thread list with <code>injectThreads</code>.
        </p>
      </ui-panel>
    </div>
  `,
})
export default class Page {}
