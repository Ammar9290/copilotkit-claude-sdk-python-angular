/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  ADAPT THIS FILE — 1 of 3
 * ═══════════════════════════════════════════════════════════════════════════
 *
 * Who this project is: which CopilotKit integration it tests, where its docs
 * live, and how its two services are reached and started.
 *
 * Everything else derives from this. Doc and demo URLs are built from
 * `docBaseUrl` and `frontendUrl`, so a page never repeats them and no page can
 * point at a different framework's docs by accident.
 *
 * `npm run doctor` rejects any field still set to REPLACE_ME, so a half-done
 * adaptation cannot pass as finished.
 */

// CHANGED: clips are H.264 .mp4 (1080p, crf 20), ~3x smaller than VP8 .webm. Unset = .webm.
process.env.AUTORECORD_CODEC ??= 'h264';

/** Sentinel for values an adaptation must supply. Doctor fails while any remain. */
export const REPLACE_ME = 'REPLACE_ME' as const;

export interface ProjectConfig {
  /**
   * Doc slug, exactly as it appears in the URL:
   * `https://docs.copilotkit.ai/<framework>/...`
   * e.g. 'ms-agent-python', 'ms-agent-dotnet', 'agno', 'langgraph'.
   */
  framework: string;

  /** Human name for logs and the README, e.g. 'Microsoft Agent Framework (Python)'. */
  frameworkLabel: string;

  /**
   * Filename prefix for exported videos. Files are named
   * `<videoPrefix>-<NN>-<videoName>.webm`, the index coming from page order.
   * e.g. 'MSPY-react', 'MSNET-react', 'AGNO-angular'.
   */
  videoPrefix: string;

  /** Doc root this repo tracks. Every page's docPath is appended to it. */
  docBaseUrl: string;

  /** Where the app runs. Every page's route is appended to it. */
  frontendUrl: string;

  /** Where the agent runs. Used only for the pre-flight health check. */
  backendUrl: string;

  /** Health path on the backend. The check falls back to `/docs` then `/`. */
  backendHealthPath: string;

  /** Printed verbatim when the pre-flight check fails, so the fix is copy-pasteable. */
  frontendStartCmd: string;
  backendStartCmd: string;

  /**
   * Appended to each page's route to reach the chrome-free demo.
   * Set to '' if this project's demos live directly on the route.
   */
  demoSuffix: string;

  /**
   * Frontend path the browser calls to reach the agent, relative to
   * `frontendUrl` — e.g. '/api/copilotkit'.
   *
   * Hit once before the first prompt of every recording. A dev server compiles
   * API routes lazily and only on first request, so without this the *page* is
   * ready while the endpoint behind it is not: the first POST then spends its
   * time compiling instead of answering, and the recorder reports that the agent
   * never replied. Measured here at 59s of compile inside a 74s request.
   *
   * The request is expected to fail (a GET against a POST-only route answers
   * 405); compiling it is the whole point. Set to '' to skip.
   */
  runtimeWarmPath: string;

  /** Project-wide overrides of the recorder's fixed waits (core/timeouts.ts). Optional. */
  timeouts?: Partial<import('../core/types').RecorderTimeouts>;
}

/**
 * CopilotKit Angular (`@copilotkit/angular`) + the Claude Agent SDK Python
 * agent, against a standalone Copilot Runtime.
 *
 * Three processes (see the repo README):
 *   Angular dev server  :4370 (doc 4200)   `npm start`        — what the recorder drives
 *   Copilot Runtime     :8570 (doc 8200)   `npm run runtime`  — frontend/server.ts
 *   Claude agent        :8571 (doc 8000)   FastAPI, backend/main.py
 *
 * `backendUrl` is the runtime, not the Python agent: it is the process the
 * browser actually talks to, and its `/info` only answers when the runtime has
 * loaded every agent. The Python agent's own health is
 * http://localhost:8571/health; if it is down, /info still answers and the
 * first recording fails as "agent never responded", which names the problem.
 *
 * ── Why `framework` is `angular`, not `angular/claude-sdk-python` ─────────
 * The docs sidebar for this integration links four Built-in Agent pages that
 * live at `/angular/<page>` with no integration segment (server-tools,
 * mcp-servers, model-selection, advanced-configuration). `docBaseUrl` is the
 * Angular root so those stay inside it — the doctor's "docUrl escaped
 * docBaseUrl" guard still rejects anything outside the Angular docs — and the
 * integration pages carry `claude-sdk-python/` in their `docPath`.
 *
 * `runtimeWarmPath` is '' for the same reason as the Vue reference: the
 * runtime is a separate origin, fully loaded by `tsx` before it listens.
 */
export const PROJECT: ProjectConfig = {
  framework: 'claude-sdk-python',
  frameworkLabel: 'CopilotKit Angular (@copilotkit/angular) + Claude Agent SDK (Python)',
  videoPrefix: 'CLS-angular',

  docBaseUrl: 'https://docs.copilotkit.ai/angular',

  frontendUrl: process.env.FRONTEND_URL || 'http://localhost:4370' /* CHANGED: harness port (doc: 4200), QA-RULES §4 */,
  backendUrl: process.env.BACKEND_URL || 'http://localhost:8570' /* CHANGED: harness port (doc: 8200), QA-RULES §4 */,
  backendHealthPath: '/api/copilotkit/info',

  frontendStartCmd: './start-all.sh   (ng serve 4370)',
  backendStartCmd:
    './start-all.sh   (Copilot Runtime frontend/server.ts 8570; Python agent backend/main.py 8571)',

  demoSuffix: '/demo',

  runtimeWarmPath: '',

  // Claude Agent SDK runs spawn a Claude Code process, so the first reply is slow.
  timeouts: { demoNavMs: 60_000 },
};

/** Absolute doc URL for a page's `docPath`. */
export function docUrlFor(docPath: string): string {
  // HARNESS: a page outside docBaseUrl (the framework-neutral pages the sidebar links) gives a full URL.
  if (/^https?:\/\//.test(docPath)) return docPath;
  const path = docPath.replace(/^\//, '').replace(/\/$/, '');
  return path ? `${PROJECT.docBaseUrl.replace(/\/$/, '')}/${path}` : PROJECT.docBaseUrl;
}

/**
 * Absolute demo URL for a page's `route`.
 *
 * Angular port: the Quickstart is the app's landing route (`/`), and its demo
 * is `/demo` — joining naively would give `//demo`, which the Angular router
 * does not resolve. Empty segments are dropped instead.
 */
export function demoUrlFor(route: string): string {
  const path = [route.replace(/^\/|\/$/g, ''), PROJECT.demoSuffix.replace(/^\//, '')]
    .filter(Boolean)
    .join('/');
  return `${PROJECT.frontendUrl.replace(/\/$/, '')}/${path}`;
}
