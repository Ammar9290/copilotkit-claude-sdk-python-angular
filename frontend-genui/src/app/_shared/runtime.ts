/**
 * ADDED: where the Components and surfaces SUB-pages reach the Copilot Runtime.
 *
 * The doc's `provideCopilotKit({ runtimeUrl: "/api/copilotkit" })` is relative; an Angular CLI app
 * has no server route, so every sub-page's app.config.ts uses this absolute URL instead (CHANGED).
 * As in the React harness (/api/copilotkit-components), the sub-pages run on this repo's own
 * runtime (frontend/server.ts, :8570) and Claude agents, not the main page's TanStack sample server.
 */
export const COMPONENTS_RUNTIME_URL = "http://localhost:8570/api/copilotkit-components";
