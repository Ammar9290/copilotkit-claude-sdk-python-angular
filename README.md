# CopilotKit + Claude Agent SDK Python — Angular frontend

A navigable test harness for the Angular + Claude Agent SDK Python section of the CopilotKit docs.
Every page in the docs sidebar is a route, and each route runs the code its doc page teaches.
Routes with a live feature also expose a chrome-free demo at `<route>/demo`.

Docs: https://docs.copilotkit.ai/angular/claude-sdk-python

**Ground rule: the docs are implemented as published, not fixed.** Where a doc snippet does not
compile, is incomplete, or misbehaves, the route says so and is marked **Broken** or **Partial**,
with the exact error. `/status` lists every route with its status and note.

## Architecture

There are three processes. Angular has no server route, so the Copilot Runtime is its own Node
process. The Anthropic key only ever reaches the Python process.

```
Browser (Angular 22, zoneless)  ·  localhost:4200
  |  @copilotkit/angular — provideCopilotKit, copilot-chat, signal APIs
  |  POST http://localhost:8200/api/copilotkit
  v
Copilot Runtime  ·  localhost:8200                    <- Node, frontend/server.ts
  |  default  -> new HttpAgent({ url: "http://localhost:8000/" })
  |  + per-section agents from frontend/runtime/agents/*.ts
  |    (Claude agents over HTTP, BuiltInAgent, factory mode, custom AbstractAgents)
  v
Claude Agent SDK Python agent  ·  localhost:8000       <- Python / FastAPI, backend/main.py
  |  POST /  ClaudeAgentAdapter(...).run(input)
  |  + backend/agents/*.py, auto-mounted (/threads-genui/*, /interactivity/*, /subagents)
  v
Claude  (ANTHROPIC_MODEL, default claude-sonnet-4-6)
```

The Built-in Agent and Use any model router routes run CopilotKit's TypeScript `BuiltInAgent`
inside the Node runtime, as those doc pages describe. They need model keys in the **runtime's**
shell (see Configuration).

## Prerequisites

- Node.js 22+ and npm
- [uv](https://docs.astral.sh/uv/) and Python 3.13 for the backend
- `ANTHROPIC_API_KEY` for the Python agent (or an already-authenticated Claude Code CLI)
- Optional: `OPENAI_API_KEY` and other provider keys for the Built-in Agent routes

## Running the project

Run these in three terminals, in this order. The chat will not stream unless all three are up.

### 1 · The Claude Agent SDK Python agent — port 8000

```bash
cd backend
uv sync
uv run python -m uvicorn main:app --port 8000
```

`uv run uvicorn …` works too, except where Application Control blocks the `uvicorn.exe` shim.
`python -m uvicorn` avoids that.

Put the key in the shell or in `backend/.env` (`main.py` calls `load_dotenv()`):

```bash
ANTHROPIC_API_KEY=sk-ant-...
ANTHROPIC_MODEL=claude-sonnet-4-6   # optional, this is the default
```

Check it: `curl http://localhost:8000/health` → `{"status":"ok"}`.

### 2 · Copilot Runtime — port 8200

```bash
cd frontend
npm install --legacy-peer-deps
npm run runtime
```

Check it: `curl http://localhost:8200/api/copilotkit/info` should list `default` and the 27 other
agents. Importing `runtime/agents/backend.ts` also starts the SQLite AgentRunner runtime on port
8201 (`PORT + 1`).

### 3 · The Angular app — port 4200

```bash
cd frontend
npm start
```

Open http://localhost:4200. The Quickstart route (`/`) runs a live connection check against both
backends.

### Shortcut

`npm run dev` (from `frontend/`) starts the runtime and the Angular dev server together, so only
the Python agent needs its own terminal.

## Configuration

| What                                | Where                                       | Default                                |
| ----------------------------------- | ------------------------------------------- | -------------------------------------- |
| Claude agent URL the runtime uses   | `CLAUDE_AGENT_URL` (runtime shell)          | `http://localhost:8000/`               |
| Sub-agents endpoint                 | `CLAUDE_SUBAGENTS_URL` (runtime shell)      | `http://localhost:8000/subagents`      |
| Runtime port                        | `PORT` (runtime shell)                      | `8200`                                 |
| SQLite AgentRunner runtime port     | `BACKEND_SQLITE_PORT` (runtime shell)       | `PORT + 1`                             |
| Runtime URL the app uses            | `runtimeUrl` in `src/app/app.config.ts`     | `http://localhost:8200/api/copilotkit` |
| Claude model                        | `ANTHROPIC_MODEL` in `backend/`             | `claude-sonnet-4-6`                    |
| Built-in Agent / factory-mode keys  | `OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `GOOGLE_API_KEY`, `MINIMAX_API_KEY`, `OPENROUTER_API_KEY` (runtime shell) | unset: those agents' runs fail with `RUN_ERROR`; the runtime still boots |

The runtime does not read a `.env` file, so export its keys in the shell that runs
`npm run runtime`.

## Routes

| Section | Routes |
| --- | --- |
| Getting Started | Quickstart (`/`) |
| Chat | Prebuilt Components, Custom Look and Feel, Slots (Subcomponents), Fully Headless UI |
| Chat · Threads | Threads Drawer, Headless Threads |
| Chat · Tools | Frontend Tools |
| Generative UI · Controlled | Components as Tools, Tool Call Rendering |
| Interactivity · Shared state | Shared State, Render agent state in your app, Agent Read-Only Context |
| Interactivity · Human-in-the-loop | HITL Overview, Pausing the Agent for Input, Headless Interrupts, Governed Action Approval UI |
| Agent capabilities · Built-in Agent | Server Tools, MCP Servers, Model Selection, Advanced Configuration |
| Agent capabilities | Sub-agents |
| Backend · Runtime | Copilot Runtime, Runtime HTTP endpoints, Use any model router, Write your own AG-UI agent, AgentRunner and persistence, Connect AG-UI agents |

Status and the reason for it live in one place, `frontend/src/app/lib/nav-config.ts`. The sidebar,
every route header, and `/status` all read from that file.

Three Built-in Agent / shared pages have no Angular + Claude Agent SDK Python variant, so they are
tracked at the address the docs sidebar links:
- `/angular/server-tools`, `/angular/mcp-servers`, `/angular/model-selection`,
  `/angular/advanced-configuration`
- `/shared-state/rendering-in-app` and `/human-in-the-loop/governed-actions`. These ship only React
  code, so their routes are reference pages with no Angular port.

## Other scripts

| Command                      | What it does                                                             |
| ---------------------------- | ------------------------------------------------------------------------ |
| `npm run build`              | Production build into `dist/`                                            |
| `npm test`                   | Unit tests with Vitest                                                   |
| `npm run gen:sources`        | Re-embed implementation files so routes display the exact code that runs |
| `npm run serve:ssr:frontend` | Serve the SSR build from `dist/`                                         |

`gen:sources` runs automatically before `start` and `build`. It embeds `server.ts`, `runtime/`,
`src/styles.css`, `src/app/app.config.ts`, `src/app/features/`, and every `.py` file under
`backend/`.

## Where things live

| Path                                | What it is                                                                      |
| ----------------------------------- | ------------------------------------------------------------------------------- |
| `frontend/server.ts`                | Copilot Runtime. Registers `default` and merges every `runtime/agents/*.ts`     |
| `frontend/runtime/agents/<section>.ts` | One file per sidebar section: its runtime agents and `CopilotRuntime` options |
| `frontend/src/app/app.config.ts`    | `provideCopilotKit` at the application root                                     |
| `frontend/src/app/lib/nav-config.ts`| Every route, its doc page, and its status                                       |
| `frontend/src/app/pages/<slug>.ts`  | One page per doc route: notes, pass/fail criteria, source                       |
| `frontend/src/app/pages/demos/<slug>.demo.ts` | The chrome-free `/<slug>/demo` route                                  |
| `frontend/src/app/features/<slug>/` | The live implementation each demo mounts                                        |
| `backend/main.py`                   | The `default` Claude agent (`POST /`), plus auto-mounting of `backend/agents/`  |
| `backend/agents/*.py`               | Extra Claude Agent SDK endpoints for specific doc pages                          |
| `backend/claude_agent_sdk_adapter.py` | The quickstart's Python snippet, verbatim. Not imported (see below)           |

## Doc drift detection

`/doc-sync` keeps this repo honest about the docs it mirrors. Press **Sync docs now** (on the Quickstart route or on `/doc-sync`) and it fetches the markdown source behind all 28 tracked doc pages, diffs each against the copy stored in `doc-snapshot/`, replaces that copy, and reports what moved — ranked by whether the change can actually break an implementation.

Doc pages are fetched by appending `.md` to their URL, which returns the authored MDX rather than the rendered HTML. Every response is checked for `text/markdown` before it is allowed near the snapshot: a URL that misses the markdown handler still answers `200` with the HTML app shell, and writing that in would destroy the baseline. A run commits all pages or none.

**Severity is decided by where the edit landed**, not how big it was:

| Level | Trigger |
|---|---|
| **High** | a changed line inside a fenced code block, a changed fence count, or a page that now 404s and is gone from the sitemap |
| **Medium** | a changed heading, changed frontmatter `title`/`description`, or prose in the same section as changed code |
| **Low** | other prose |

**Sections checked** lists every tracked page in nav order with a mark — `✓` unchanged, `!` changed, `+` stored, `✗` 404, `~` unstable, `·` not checked. Expanding a row shows the comparison: for a changed page the diff (`−` existing snapshot, `+` newly fetched), and for an unchanged one the two matching hashes, which is the evidence the check ran.

**`doc-snapshot/CHANGELOG.md`** is the record that survives a re-sync. Because syncing replaces the copy it just compared against, the run *after* a change reports nothing — so the changelog is written at the moment of discovery and never rewritten later. Only changed pages are recorded; a clean run does not touch the file. It keeps the three most recent dated entries, counted rather than aged.

**One sync date.** `syncedAt` in `doc-snapshot/manifest.json`, rewritten on every run. There is no hand-maintained date to keep in step with it.

### How it is wired on Angular

Angular has no server-action equivalent, so the boundary is plain HTTP. Everything that fetches docs or touches the snapshot lives in `frontend/src/app/lib/doc-sync/` and is imported **only** from `frontend/src/server.ts`, which exposes two endpoints:

| Endpoint | Purpose |
|---|---|
| `GET /api/doc-sync` | current manifest summary + the latest report |
| `POST /api/doc-sync/run` | runs the sync, returns the result |

They sit on the SSR server rather than the Copilot Runtime because that is the Angular app's own server: `ng serve` routes through it in development (`ssr.entry` in `angular.json`) and it ships in `dist/`, so the button works in both without a second process. The browser half is `DocSyncClient`, a root-provided service holding signals — nothing in the browser bundle imports `node:fs`, which the build verifies by never resolving those modules into `dist/browser`.

**To test it**, edit any `doc-snapshot/pages/*.md` file and press the button — a line inside a code fence for High, a `##` heading for Medium, a sentence for Low. The comparison reads the stored file itself, so nothing else needs changing. Both `/doc-sync` and the changelog label the result as a local snapshot edit rather than upstream drift.

Commit `doc-snapshot/` — `pages/`, `manifest.json` and `CHANGELOG.md` are the baseline every diff is taken against. `reports/` is gitignored.

---

---

## Troubleshooting

**Nothing streams.** Check the connection panel on the Quickstart route, or hit
`http://localhost:8200/api/copilotkit/info` directly. That is the check the quickstart's run step
prescribes. One of the backends is down.

**Port 8200 or 8201 already in use.** A runtime is already running. Stop it, or start another with
`PORT=8299 npm run runtime` and point `runtimeUrl` at it.

**A Built-in Agent / model router chat errors immediately.** Its provider key is not in the
runtime's shell. The missing-key message is misleading for MiniMax and OpenRouter (it says
"OpenAI API key is missing", because they use an OpenAI-compatible client) and for Google (it names
`GOOGLE_GENERATIVE_AI_API_KEY`, but the runtime reads `GOOGLE_API_KEY` first).

**The agent answers but tools never fire.** `allowed_tools` in `backend/main.py` names each MCP
tool by its exact string (`mcp__agent_tools__getWeather`). A name mismatch silently disables the
tool.

## Where the docs are broken or incomplete

Each of these is reproduced as published, not fixed. The full error is on the route itself.

- **Quickstart:** the Python bridge snippet has no imports and calls `_build_sdk_tools`,
  `_set_state`, `_with_initial_state`, `_normalize_claude_agent_sdk_model`,
  `COPILOTKIT_MCP_SERVER_NAME` and others it never defines. Importing it fails with
  `NameError: name 'RunAgentInput' is not defined`. The `default` agent therefore uses
  `ClaudeAgentAdapter` directly, as the step's prose describes.
- **Prebuilt Components:** the popup and sidebar launchers sit at the same fixed corner, and the
  sidebar's covers the popup's.
- **Frontend Tools:** the snippet uses `BackgroundToolArgs` and `resolveGradient`, which the doc
  never defines (TS2304).
- **Tool Call Rendering:** the browser-tool handler fetches `/api/weather`, which the doc never
  defines.
- **Sub-agents:** `run_subagents_agent`, `normalize_claude_model` and `DEFAULT_ANTHROPIC_MODEL` are
  never shown, so every run ends in `RUN_ERROR`. The Angular delegation log calls undefined
  helpers.
- **Pausing the Agent for Input:** the snippet targets `"default"`, which never interrupts. The
  demo changes that one literal so the panel can appear.
- **Built-in Agent pages:** several snippets call tools the doc never defines (`search`, `db`,
  `searchFlights`, `searchDocs`, `createTicket`). The `mcpClients` examples use top-level await,
  which the CommonJS runtime cannot load.
- **Use any model router:** every TanStack AI snippet fails to type-check against `@tanstack/ai`
  1.7 (`threadId` missing).

## Known limitations

These are properties of what this repo runs, not doc bugs.

- **Threads** (Threads Drawer, Headless Threads) need CopilotKit Intelligence. Unlicensed, the
  runtime reports `threadEndpoints.list: false`, and the drawer and thread list render their
  unavailable states.
- **ClaudeAgentAdapter** writes AG-UI state and context into the system prompt once per thread.
  Shared State and Agent Read-Only Context changes made after a thread's first run never reach
  Claude.
- **ClaudeAgentAdapter** answers a frontend tool call with "Tool call forwarded to client" right
  away, so on HITL Overview Claude does not wait for the approval card's decision.
- **ClaudeAgentAdapter** has no interrupt support. The interrupt routes run against Claude-side glue
  agents in `backend/agents/interactivity.py`.
