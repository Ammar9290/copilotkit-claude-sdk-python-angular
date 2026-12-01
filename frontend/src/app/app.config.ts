import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideClientHydration } from '@angular/platform-browser';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideCopilotKit } from '@copilotkit/angular';

import { routes } from './app.routes';

/**
 * Quickstart step "Connect to Copilot Runtime":
 * https://docs.copilotkit.ai/angular/claude-sdk-python#connect-to-copilot-runtime
 *
 * One provider at the application root, so a conversation started on any demo
 * route continues on every other route. `runtimeUrl` is the Node runtime in
 * server.ts; the browser never talks to the Python agent directly.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    provideClientHydration(),
    provideCopilotKit({
      runtimeUrl: 'http://localhost:8570/api/copilotkit', // CHANGED: harness port (doc: 8200), QA-RULES §4
    }),
  ],
};
