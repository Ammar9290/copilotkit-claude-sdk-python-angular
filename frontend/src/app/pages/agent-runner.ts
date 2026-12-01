import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';
import {
  PERSISTENT_THREAD_ID,
  inMemoryProbes,
  sqliteReadProbes,
  sqliteWriteProbes,
} from '../features/agent-runner/runner-probes';
import { EndpointProbeList } from '../features/runtime-endpoints/endpoint-probe';

/**
 * Doc: https://docs.copilotkit.ai/angular/claude-sdk-python/backend/agent-runner
 * ("AgentRunner and persistence"). Panels follow the doc's headings in order.
 *
 * `runner` is runtime-wide, so the harness runtime (server.ts) keeps the
 * default InMemoryAgentRunner. The doc's SqliteAgentRunner snippet runs live
 * as a second runtime on :8201 (runtime/backend/sqlite-runtime.ts), writing
 * frontend/.data/threads.db. The page probes both.
 */
@Component({
  selector: 'app-agent-runner-page',
  imports: [RouterLink, RouteHeader, Panel, Callout, TryIt, SourceCode, DocSample, EndpointProbeList],
  template: `
    <app-route-header path="/agent-runner" />

    <div class="space-y-6">
      <ui-try-it>
        <p class="mt-1">
          In the SqliteAgentRunner panel below, press <strong>Run probes</strong> on the write probe
          (it stores one echo run on the thread <code>{{ threadId }}</code>). Stop and restart the
          runtime (<code>npm run runtime</code>), then reload this page.
        </p>
        <p class="mt-2">
          <strong>Pass:</strong> after the restart, the auto-run connect probe on :8201 replays your
          "remember me (…)" run, read back from <code>frontend/.data/threads.db</code>. Its
          <code>/threads</code> read routes answer 422, while the in-memory runtime on :8200 serves
          the same route with 200 (and lists with 403).
          <strong>Fail:</strong> the connect replay is empty after a restart, or :8201 is a network
          error (the runtime log says why the SQLite runtime did not start).
        </p>
      </ui-try-it>

      <ui-callout title="TypeScript runner APIs">
        The runner classes on this page belong to the TypeScript runtime. Other runtime languages use
        Intelligence for persistence.
      </ui-callout>

      <ui-panel heading="The abstraction">
        <ui-doc-sample caption="AgentRunner" [code]="abstraction" />
        <p class="mt-3 text-sm">
          The doc's declaration uses the four request types without importing them; they are exported
          by <code>&#64;copilotkit/runtime/v2</code> (<code>AgentRunnerRunRequest</code> and the rest).
        </p>
      </ui-panel>

      <ui-panel heading="The built-in runners">
        <ul class="list-disc space-y-1 pl-5 text-sm">
          <li><code>InMemoryAgentRunner</code> (<code>&#64;copilotkit/runtime/v2</code>): the default; live on :8200, because server.ts passes no <code>runner</code>.</li>
          <li><code>SqliteAgentRunner</code> (<code>&#64;copilotkit/sqlite-runner</code>): live on :8201. <code>better-sqlite3</code> loads its prebuilt Windows binary.</li>
          <li><code>IntelligenceAgentRunner</code>: Intelligence only, not run here.</li>
        </ul>
        <p class="mt-3 mb-2 text-sm font-semibold">The default in-memory runner, probed:</p>
        <app-endpoint-probe [probes]="inMemory" />
      </ui-panel>

      <ui-callout title="Without identifyUser, a thread id works as a key" tone="warn">
        <p>
          The probes show it: the in-memory runner serves <code>/threads/:id/messages</code> to anyone
          with the id, and <code>GET /threads</code> returns 403. <code>SqliteAgentRunner</code> opts
          out of local thread routes, so its read routes answer 422.
        </p>
      </ui-callout>

      <ui-panel heading="Choosing a runner">
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts" [code]="choosing" />
        <p class="mt-3 text-sm">Equivalent to server.ts, which omits <code>runner</code> and gets this default.</p>
      </ui-panel>

      <ui-callout title="One runner per runtime">
        The <code>runner</code> applies to every agent the runtime serves. That is why the SQLite runner
        here is a separate runtime and not an option on server.ts.
      </ui-callout>

      <ui-callout title="Don't pass a runner on an Intelligence runtime" tone="warn">
        <p>It is a type error, and the constructor throws:</p>
        <pre class="mt-2 overflow-x-auto rounded bg-amber-100/70 p-2 text-xs">{{ intelligenceError }}</pre>
      </ui-callout>

      <ui-panel heading="Bounding in-memory history">
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts" [code]="bounded" />
        <ul class="mt-3 list-disc space-y-1 pl-5 text-sm">
          <li><code>maxThreads</code> (1000): least-recently-used thread dropped whole.</li>
          <li><code>maxRunsPerThread</code> (100): oldest runs first; do not set <code>0</code>/<code>Infinity</code>.</li>
          <li><code>maxBytes</code> (512 MiB): the primary limit; never trims the thread that just finished.</li>
        </ul>
        <p class="mt-3 text-sm">
          Not mounted: the limits are process-global, and server.ts's default runner shares them.
        </p>
        <details class="mt-3 text-sm">
          <summary class="cursor-pointer font-semibold">How eviction works</summary>
          <p class="mt-2">
            Whole-thread eviction (<code>maxThreads</code>, <code>maxBytes</code>) removes the thread from
            <code>GET /threads</code> and leaves <code>connect()</code> nothing to replay. Run-cap trimming
            keeps the thread and its newest run. Both log one warning per store, once. Trimming can let
            an evicted message be re-sent and briefly shown again: a display artifact.
          </p>
        </details>
      </ui-panel>

      <ui-callout title="Limits are process-global" tone="warn">
        The last runner constructed with limits sets them for every in-memory thread in the process,
        and the clobber warning fires only for a second, different override.
      </ui-callout>

      <ui-panel heading="SqliteAgentRunner (durable, single instance)">
        <ui-doc-sample caption="npm (already installed)" [code]="sqliteInstall" language="bash" />
        <ui-doc-sample caption="app/api/copilotkit/[[...slug]]/route.ts (doc)" [code]="sqlite" />
        <p class="mt-3 mb-3 text-sm">
          Running here as its own runtime, with the doc's <code>default</code> agent kept (it needs
          <code>OPENAI_API_KEY</code>) and an <code>echo</code> agent added so the test needs no key.
          <code>dbPath</code> is <code>frontend/.data/threads.db</code>:
        </p>
        <ui-source path="runtime/backend/sqlite-runtime.ts" />
        <p class="mt-3 mb-2 text-sm font-semibold">Read back (runs on page load):</p>
        <app-endpoint-probe [probes]="sqliteRead" [threadId]="threadId" />
        <p class="mt-4 mb-2 text-sm font-semibold">Write a run (press the button, then restart the runtime and reload):</p>
        <app-endpoint-probe [probes]="sqliteWrite" [threadId]="threadId" [autoRun]="false" />
        <ui-source path="src/app/features/agent-runner/runner-probes.ts" />
      </ui-panel>

      <ui-panel heading="Handling a second run on a busy thread">
        <ui-doc-sample caption="supersede" [code]="supersede" />
        <p class="mt-3 text-sm">
          Default <code>"throw"</code>: a concurrent run throws <code>Thread already running</code>.
          <code>"supersede"</code> aborts the in-flight run and discards its partial output. Per-runner,
          but still a runtime-wide <code>runner</code>, so not mounted.
        </p>
      </ui-panel>

      <ui-panel heading="Extending a runner for a custom backend">
        <ui-doc-sample caption="MyRunner" [code]="myRunner" />
        <p class="mt-3 text-sm">
          Type-checks against the installed runtime. Not mounted: it would have to replace the
          runner for every page. The doc points to the AgentCore integration for a full example.
        </p>
      </ui-panel>

      <ui-callout title="connect() for a thread the runner has never seen" tone="warn">
        Handle it explicitly, or <code>POST /agent/:id/connect</code> can 404 before the first message.
        Both built-in runners here return an empty 200 stream (the SQLite connect probe on a first visit;
        see also <a routerLink="/runtime-endpoints" class="underline">Runtime endpoints</a>).
      </ui-callout>
    </div>
  `,
})
export default class AgentRunnerPage {
  protected readonly threadId = PERSISTENT_THREAD_ID;
  protected readonly inMemory = inMemoryProbes;
  protected readonly sqliteRead = sqliteReadProbes;
  protected readonly sqliteWrite = sqliteWriteProbes;

  protected readonly intelligenceError = `Intelligence Runtime auto-wires its own \`runner\`; passing \`runner\` alongside
\`intelligence\` is not supported.`;

  protected readonly abstraction = `import type { Observable } from "rxjs";
import type { BaseEvent } from "@ag-ui/client";

abstract class AgentRunner {
  // Start a run; returns the stream of AG-UI events.
  abstract run(request: AgentRunnerRunRequest): Observable<BaseEvent>;
  // Re-attach to an existing thread's stream (reconnect / refresh).
  abstract connect(request: AgentRunnerConnectRequest): Observable<BaseEvent>;
  // Is a run currently active on this thread?
  abstract isRunning(request: AgentRunnerIsRunningRequest): Promise<boolean>;
  // Stop the active run on this thread.
  abstract stop(request: AgentRunnerStopRequest): Promise<boolean | undefined>;
}`;

  protected readonly choosing = `import { CopilotRuntime, BuiltInAgent, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  // Explicit, but this is also the default if omitted:
  runner: new InMemoryAgentRunner(),
});`;

  protected readonly bounded = `import { CopilotRuntime, BuiltInAgent, InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  runner: new InMemoryAgentRunner({
    maxThreads: 200,
    maxRunsPerThread: 50,
    maxBytes: 128 * 1024 ** 2, // 128 MiB
  }),
});`;

  protected readonly sqliteInstall = `npm install @copilotkit/sqlite-runner better-sqlite3`;

  protected readonly sqlite = `import { CopilotRuntime, BuiltInAgent } from "@copilotkit/runtime/v2";
import { SqliteAgentRunner } from "@copilotkit/sqlite-runner";

const runtime = new CopilotRuntime({
  agents: { default: new BuiltInAgent({ model: "openai/gpt-6-luna" }) },
  runner: new SqliteAgentRunner({ dbPath: "./data/threads.db" }),
});`;

  protected readonly supersede = `import { InMemoryAgentRunner } from "@copilotkit/runtime/v2";

const runner = new InMemoryAgentRunner({ onConcurrentRun: "supersede" });`;

  protected readonly myRunner = `import { InMemoryAgentRunner } from "@copilotkit/runtime/v2";

export class MyRunner extends InMemoryAgentRunner {
  override run(request: Parameters<InMemoryAgentRunner["run"]>[0]) {
    // persist request.threadId / input here, then delegate
    return super.run(request);
  }

  override connect(request: Parameters<InMemoryAgentRunner["connect"]>[0]) {
    // re-hydrate the thread from your store before re-attaching
    return super.connect(request);
  }
}`;
}
