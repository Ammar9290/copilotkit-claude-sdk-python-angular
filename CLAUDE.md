# Claude Agent SDK (Python) + angular harness

<!-- GENERATED from registry.json by 2-shared/qa-kit/registry.py. Do not edit: change the registry entry. -->

Docs QA harness for CopilotKit + Claude Agent SDK (Python) (angular): https://docs.copilotkit.ai/angular/claude-sdk-python. One route per doc page, doc code verbatim, one clip per working page. The goal is to find doc defects; fixes that hide one are banned.

## Rules

`.qa/` is the vendored copy of the shared tooling and rules (written by the sync script; never edit it here). Only the core is always loaded; open the pack for the job at hand.

@.qa/rules/CORE.md

- Building or changing a page, probing, findings: [.qa/rules/packs/build.md](.qa/rules/packs/build.md)
- Recorder actions and clips: [.qa/rules/packs/clip.md](.qa/rules/packs/clip.md)
- Doc drift and versions: [.qa/rules/packs/drift.md](.qa/rules/packs/drift.md)

Every clip is watched by a person before it is uploaded. Never review, score or summarise a recorded clip, and never build anything that does.

## This harness

- Ports (never 3000 / 8000):
  - **4370**: frontend (ng serve)
  - **4371**: ng serve for frontend-genui/ (Components and surfaces page only (React-sidebar page, Angular tab, own app); provideGenerativeUI is root-only)
  - **8570**: Copilot Runtime (frontend/server.ts): /api/copilotkit, default Claude agent plus every section's agents (frontend/runtime/agents/*.ts)
  - **8571**: Claude Agent SDK Python agent (backend/main.py, FastAPI/uvicorn, AG-UI over SSE; backend/agents/*.py auto-mounted)
  - **8572**: SQLite AgentRunner runtime (frontend/runtime/agents/backend.ts, BACKEND_SQLITE_PORT; Backend pages only)
  - **8573**: Components and surfaces: the doc's own server.ts (frontend-genui/server.ts; doc: 8200), BuiltInAgent + TanStack AI
- Keys: `ANTHROPIC_API_KEY`, `OPENAI_API_KEY`, `CPK_INTELLIGENCE_API_KEY`. Names in `.env.example`; values in gitignored env files locally and GitHub secrets in CI. Never print or commit them.
- Angular has no server route, so the Copilot Runtime is its own Node process (`frontend/server.ts`, 8570); it binds the Python agent (8571) with `HttpAgent`.
- Doc ports 8000/8200/8201/4200 are overridden with `--port`, `PORT`, `CLAUDE_AGENT_URL`, `CLAUDE_SUBAGENTS_URL`, `BACKEND_SQLITE_PORT`; hardcoded URLs in the app are `CHANGED:` to 8570/8571/8572.
- Each doc page is a route in `frontend/` with a chrome-free `/<route>/demo` (quickstart: `/demo`).
- Env files: `backend/.env` (`ANTHROPIC_API_KEY`) and `frontend/.env` (`OPENAI_API_KEY`, `ANTHROPIC_API_KEY`, `CPK_INTELLIGENCE_API_KEY`, read by the runtime via --env-file-if-exists).
- Page statuses are taken from the team QA doc, not probed.
- Start everything: `bash start-all.sh`. Recorder: `autorecorder/` (`npm run record -- --pages=<id>`, `doctor`); `autorecorder/core/` is generated, never edited here.
- `assignment.json` is the single record per page: status, findings, and for a working page its clip.

## Working from this repo alone

The rules mention files of the pipeline workspace (`registry.json`, `2-shared/qa-kit/sync.sh`, `registry.py`, `3-output/`). Without that workspace:
- Shared tools are in `.qa/`: `python .qa/pages/deliver.py`, `node .qa/tools/drift.mjs`, `npx tsx ../.qa/tools/probe.mts` (from `autorecorder/`).
- Put downloaded CI runs and approved clips in `out/<YYYY-MM-DD>/runs/` and `out/<YYYY-MM-DD>/deliver/` (gitignored), in place of `3-output/<date>/`.
- Ports, CI settings, the rules and `autorecorder/core/` are set in the pipeline workspace: never edit them here; ask the owner.
