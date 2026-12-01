import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { BackendHealth } from '../components/backend-health';
import { DocDriftPanel } from '../components/doc-drift-panel';
import { RouteHeader } from '../components/route-header';
import { Callout, DocSample, Panel, SourceCode, TryIt } from '../components/ui';

/**
 * The landing route. It is the docs' landing page too: the Angular +
 * Claude Agent SDK Python root, https://docs.copilotkit.ai/angular/claude-sdk-python,
 * is the quickstart (`/quickstart` serves the same page).
 */
@Component({
  selector: 'app-quickstart-page',
  imports: [
    RouterLink,
    RouteHeader,
    BackendHealth,
    DocDriftPanel,
    Panel,
    Callout,
    TryIt,
    SourceCode,
    DocSample,
  ],
  template: `
    <app-route-header path="/" />

    <div class="space-y-6">
      <app-backend-health />

      <doc-drift-panel />

      <ui-try-it>
        <p class="mt-1">Open the demo and send <em>What's the weather in Paris?</em></p>
        <p class="mt-2">
          <strong>Pass:</strong> the reply streams in token by token and quotes the
          <code>getWeather</code> result (68°, sunny).
          <strong>Fail:</strong> nothing streams. Check the connection panel above, or
          <code>http://localhost:8200/api/copilotkit/info</code>, which the doc's run step says must
          report the <code>default</code> agent.
        </p>
      </ui-try-it>

      <ui-panel heading="Architecture">
        <pre
          class="overflow-x-auto rounded-lg bg-slate-900 p-4 text-xs leading-relaxed text-slate-100"
        ><code>Browser (Angular 22, zoneless)  ·  localhost:4200
  &#124;  provideCopilotKit(&#123; runtimeUrl &#125;) · &lt;copilot-chat /&gt;
  v
Copilot Runtime (Node, server.ts)  ·  localhost:8200/api/copilotkit
  &#124;  default → new HttpAgent(&#123; url: "http://localhost:8000/" &#125;)
  &#124;  + the Built-in Agent / backend agents from runtime/agents/*
  v
Claude Agent SDK Python (FastAPI, backend/main.py)  ·  localhost:8000
  &#124;  ClaudeAgentAdapter(...).run(input)
  v
Claude  (ANTHROPIC_MODEL, default claude-sonnet-4-6)</code></pre>
        <p class="mt-3 text-sm">
          The doc puts Copilot Runtime between the browser and the agent so model credentials never
          reach the browser. Angular has no server route, so the runtime is its own Node process.
        </p>
      </ui-panel>

      <ui-panel heading="Prerequisites">
        <p class="text-sm">
          The doc lists an <strong>OpenAI</strong> API key (or another provider from Model
          Selection), Angular 22, and Node.js 22. That key is for the standalone
          <code>BuiltInAgent</code> path. The Claude Agent SDK Python backend this route runs reads
          <code>ANTHROPIC_API_KEY</code> instead, from <code>backend/.env</code>. The Built-in Agent
          routes are the ones that need <code>OPENAI_API_KEY</code>.
        </p>
      </ui-panel>

      <ui-panel heading="Install CopilotKit">
        <ui-doc-sample caption="npm" [code]="installSample" language="bash" />
      </ui-panel>

      <ui-panel heading="Connect the selected agent backend · Install the Claude Agent SDK packages">
        <ui-doc-sample caption="backend/" [code]="uvSample" language="bash" />
        <p class="mt-3 text-sm">
          All seven are in <code>backend/pyproject.toml</code>.
        </p>
      </ui-panel>

      <ui-panel heading="Connect the selected agent backend · Bridge Claude Agent SDK to AG-UI">
        <p class="mb-3 text-sm">
          The doc's snippet, copied byte-for-byte. It is the doc's only Python, and it cannot run
          as published:
        </p>
        <ui-source
          path="../backend/claude_agent_sdk_adapter.py"
          note="verbatim from the doc, not imported"
        />
        <ui-callout title="Broken: the snippet is incomplete" tone="warn">
          <p>
            It has no imports, and it calls names that appear nowhere on the page:
            <code>_build_sdk_tools</code>, <code>_set_state</code>,
            <code>_normalize_claude_agent_sdk_model</code>, <code>_with_initial_state</code>,
            <code>COPILOTKIT_MCP_SERVER_NAME</code>, <code>COPILOTKIT_TOOL_PREFIX</code>,
            <code>ExecuteTool</code>. The doc also never shows the FastAPI endpoint that would call
            <code>run_with_claude_agent_sdk</code>, or where its <code>tools</code>,
            <code>state</code> and <code>execute_tool</code> arguments come from. Importing the file
            fails at the first annotation:
          </p>
          <pre class="mt-2 overflow-x-auto rounded bg-amber-100/70 p-2 text-xs">NameError: name 'RunAgentInput' is not defined</pre>
        </ui-callout>
        <p class="mt-4 mb-3 text-sm">
          What actually serves <code>default</code> is the step's prose, done directly: "Use
          <code>ClaudeAgentAdapter</code> from <code>ag_ui_claude_sdk</code>. The adapter receives
          the AG-UI run input, emits AG-UI events back to CopilotKit, and can expose backend tools
          through an in-process Claude SDK MCP server."
        </p>
        <ui-source path="../backend/main.py" />
      </ui-panel>

      <ui-panel heading="Expose the selected backend through Copilot Runtime">
        <p class="mb-3 text-sm">
          The doc's callout: register this backend as the <code>default</code> agent at
          <code>/api/copilotkit</code>, following the
          <a routerLink="/copilot-runtime" class="underline">Copilot Runtime</a> guide, and do not
          replace it with the standalone <code>BuiltInAgent</code> server. That guide names
          <code>createCopilotNodeListener</code> for a plain Node.js server and
          <code>HttpAgent</code> for an external agent, so that is what this runtime uses.
        </p>
        <ui-source path="server.ts" />
      </ui-panel>

      <ui-panel heading="Import the styles">
        <ui-source path="src/styles.css" note="the second import is the doc step" />
      </ui-panel>

      <ui-panel heading="Connect to Copilot Runtime">
        <ui-source path="src/app/app.config.ts" />
      </ui-panel>

      <ui-panel heading="Add the chat UI">
        <ui-source path="src/app/features/quickstart/quickstart-chat.ts" />
      </ui-panel>

      <ui-panel heading="Run the backend, runtime, and Angular app">
        <ui-doc-sample caption="three terminals" [code]="runSample" language="bash" />
      </ui-panel>

      <ui-callout title="Open Inspector and confirm setup">
        On localhost the Inspector button sits in the corner of the app. <strong>Inspect → Agent</strong>
        lists the agents, and <strong>Inspect → AG-UI Events</strong> moves while a message
        streams. <strong>Rich Threads</strong> is locked with <em>Copy setup prompt</em>, because
        Intelligence is off in this repo.
      </ui-callout>
    </div>
  `,
})
export default class QuickstartPage {
  protected readonly installSample = `npm install @copilotkit/angular @angular/cdk @copilotkit/runtime
npm install -D tsx typescript @types/node`;

  protected readonly uvSample = `uv add claude-agent-sdk ag-ui-claude-sdk ag-ui-protocol anthropic fastapi uvicorn python-dotenv`;

  protected readonly runSample = `# 1 · Claude Agent SDK Python agent, port 8000
cd backend && uv sync && uv run uvicorn main:app --port 8000

# 2 · Copilot Runtime, port 8200 — then check /api/copilotkit/info lists "default"
cd frontend && npm run runtime

# 3 · Angular, port 4200
cd frontend && npm start`;
}
