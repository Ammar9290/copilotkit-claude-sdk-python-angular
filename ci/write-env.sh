#!/usr/bin/env bash
# CI only: writes backend/.env and frontend/.env from the job's secrets (never logged). Called by the
# generated .github/workflows/daily.yml; this file is the repo-specific part of that workflow.
# The Claude Agent SDK Python agent runs on Claude (ANTHROPIC_API_KEY, backend/.env); the runtime's
# BuiltInAgent snippets run on gpt-6-luna (OPENAI_API_KEY) and anthropic thinking (ANTHROPIC_API_KEY);
# threads need CPK_INTELLIGENCE_API_KEY (frontend/.env).
set -eu
: > backend/.env
: > frontend/.env
if [ -n "${ANTHROPIC_API_KEY:-}" ]; then
  printf 'ANTHROPIC_API_KEY=%s\n' "$ANTHROPIC_API_KEY" >> backend/.env
  printf 'ANTHROPIC_API_KEY=%s\n' "$ANTHROPIC_API_KEY" >> frontend/.env
else
  echo "::warning::secret ANTHROPIC_API_KEY is not set; the servers start, but every Claude agent call fails"
fi
if [ -n "${OPENAI_API_KEY:-}" ]; then
  printf 'OPENAI_API_KEY=%s\n' "$OPENAI_API_KEY" >> frontend/.env
else
  echo "::warning::secret OPENAI_API_KEY is not set; the Built-in Agent pages' OpenAI snippets fail"
fi
if [ -n "${CPK_INTELLIGENCE_API_KEY:-}" ]; then
  printf 'CPK_INTELLIGENCE_API_KEY=%s\n' "$CPK_INTELLIGENCE_API_KEY" >> frontend/.env
else
  echo "::warning::secret CPK_INTELLIGENCE_API_KEY is not set; the Threads pages fail"
fi
