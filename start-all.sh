#!/usr/bin/env bash
# HARNESS: starts every Claude Agent SDK (Python) + Angular server on its harness ports (QA-RULES §4: never 3000/8000).
#   8571 Claude Agent SDK Python agent (backend/main.py, uvicorn; doc: 8000, --port)
#   8570 Copilot Runtime (frontend/server.ts; doc: 8200, via its own PORT, CLAUDE_AGENT_URL, CLAUDE_SUBAGENTS_URL)
#   8572 SQLite AgentRunner runtime (started by frontend/runtime/agents/backend.ts; doc: 8201, via BACKEND_SQLITE_PORT)
#   4370 ng serve (doc: 4200, --port)
#   8573 "Components and surfaces" (React-sidebar page, Angular tab): the page's own server.ts
#        (frontend-genui/server.ts; doc: 8200, CHANGED in the file); OPENAI_API_KEY from frontend/.env
#   4371 ng serve for frontend-genui/ (that page's own app: provideGenerativeUI must be in the ROOT providers)
# Keys: backend/.env (ANTHROPIC_API_KEY, read by main.py's load_dotenv) and frontend/.env (OPENAI_API_KEY,
# ANTHROPIC_API_KEY, CPK_INTELLIGENCE_API_KEY; the runtime reads it via --env-file-if-exists). A missing .env
# starts the servers without keys.
cd "$(dirname "$0")"
mkdir -p logs

(cd backend && uv run python -m uvicorn main:app --port 8571 > ../logs/agent-8571.log 2>&1) &
(cd frontend && PORT=8570 BACKEND_SQLITE_PORT=8572 CLAUDE_AGENT_URL=http://localhost:8571/ \
  CLAUDE_SUBAGENTS_URL=http://localhost:8571/subagents \
  npx tsx --env-file-if-exists=.env server.ts > ../logs/runtime-8570.log 2>&1) &
(cd frontend && npm start -- --port 4370 > ../logs/angular-4370.log 2>&1) &
(cd frontend-genui && npx tsx --env-file-if-exists=../frontend/.env server.ts > ../logs/genui-runtime-8573.log 2>&1) &  # ADDED
(cd frontend-genui && npm start > ../logs/angular-genui-4371.log 2>&1) &  # ADDED: isolated app
wait
