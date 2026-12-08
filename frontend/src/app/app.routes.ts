import { Routes } from '@angular/router';

import { AppChrome } from './components/app-chrome';

/**
 * Doc routes render inside the sidebar chrome; demo routes render outside it,
 * so a demo can be screen-recorded with no page furniture. Paths mirror
 * `src/app/lib/nav-config.ts`.
 *
 * Convention: the doc route `/<slug>` is the default export of
 * `pages/<slug>.ts`, and its demo `/<slug>/demo` is the default export of
 * `pages/demos/<slug>.demo.ts`.
 */
export const routes: Routes = [
  // Chrome-free demos.
  { path: 'demo', loadComponent: () => import('./pages/demos/quickstart.demo') },
  { path: 'prebuilt-components/demo', loadComponent: () => import('./pages/demos/prebuilt-components.demo') },
  { path: 'custom-look-and-feel/demo', loadComponent: () => import('./pages/demos/custom-look-and-feel.demo') },
  { path: 'slots/demo', loadComponent: () => import('./pages/demos/slots.demo') },
  { path: 'headless-ui/demo', loadComponent: () => import('./pages/demos/headless-ui.demo') },
  { path: 'threads-drawer/demo', loadComponent: () => import('./pages/demos/threads-drawer.demo') },
  { path: 'headless-threads/demo', loadComponent: () => import('./pages/demos/headless-threads.demo') },
  { path: 'frontend-tools/demo', loadComponent: () => import('./pages/demos/frontend-tools.demo') },
  { path: 'components-as-tools/demo', loadComponent: () => import('./pages/demos/components-as-tools.demo') },
  { path: 'tool-call-rendering/demo', loadComponent: () => import('./pages/demos/tool-call-rendering.demo') },
  { path: 'generative-ui-components/demo', loadComponent: () => import('./pages/demos/generative-ui-components.demo') },
  { path: 'generative-ui-components-surfaces/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'surfaces' } }, // ADDED
  { path: 'generative-ui-components-catalogs/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'catalogs' } }, // ADDED
  { path: 'generative-ui-components-standard-catalog/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'standard-catalog' } }, // ADDED
  { path: 'generative-ui-components-state-and-actions/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'state-and-actions' } }, // ADDED
  { path: 'generative-ui-components-theming/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'theming' } }, // ADDED
  { path: 'generative-ui-components-transports/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'transports' } }, // ADDED
  { path: 'generative-ui-components-markdown-mode/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'markdown-mode' } }, // ADDED
  { path: 'generative-ui-components-from-a2ui/demo', loadComponent: () => import('./pages/demos/generative-ui-components-sub.demo'), data: { sub: 'from-a2ui' } }, // ADDED
  { path: 'shared-state/demo', loadComponent: () => import('./pages/demos/shared-state.demo') },
  { path: 'agent-readonly-context/demo', loadComponent: () => import('./pages/demos/agent-readonly-context.demo') },
  { path: 'human-in-the-loop/demo', loadComponent: () => import('./pages/demos/human-in-the-loop.demo') },
  { path: 'pausing-for-input/demo', loadComponent: () => import('./pages/demos/pausing-for-input.demo') },
  { path: 'headless-interrupts/demo', loadComponent: () => import('./pages/demos/headless-interrupts.demo') },
  { path: 'server-tools/demo', loadComponent: () => import('./pages/demos/server-tools.demo') },
  { path: 'mcp-servers/demo', loadComponent: () => import('./pages/demos/mcp-servers.demo') },
  { path: 'model-selection/demo', loadComponent: () => import('./pages/demos/model-selection.demo') },
  { path: 'advanced-configuration/demo', loadComponent: () => import('./pages/demos/advanced-configuration.demo') },
  { path: 'sub-agents/demo', loadComponent: () => import('./pages/demos/sub-agents.demo') },
  { path: 'copilot-runtime/demo', loadComponent: () => import('./pages/demos/copilot-runtime.demo') },
  { path: 'model-router/demo', loadComponent: () => import('./pages/demos/model-router.demo') },
  { path: 'custom-ag-ui-agent/demo', loadComponent: () => import('./pages/demos/custom-ag-ui-agent.demo') },
  { path: 'ag-ui-agents/demo', loadComponent: () => import('./pages/demos/ag-ui-agents.demo') },

  // Doc routes, inside the sidebar chrome.
  {
    path: '',
    component: AppChrome,
    children: [
      { path: '', loadComponent: () => import('./pages/quickstart') },
      { path: 'prebuilt-components', loadComponent: () => import('./pages/prebuilt-components') },
      { path: 'custom-look-and-feel', loadComponent: () => import('./pages/custom-look-and-feel') },
      { path: 'slots', loadComponent: () => import('./pages/slots') },
      { path: 'headless-ui', loadComponent: () => import('./pages/headless-ui') },
      { path: 'threads-drawer', loadComponent: () => import('./pages/threads-drawer') },
      { path: 'headless-threads', loadComponent: () => import('./pages/headless-threads') },
      { path: 'frontend-tools', loadComponent: () => import('./pages/frontend-tools') },
      { path: 'components-as-tools', loadComponent: () => import('./pages/components-as-tools') },
      { path: 'tool-call-rendering', loadComponent: () => import('./pages/tool-call-rendering') },
      { path: 'generative-ui-components', loadComponent: () => import('./pages/generative-ui-components') },
      { path: 'generative-ui-components-surfaces', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'surfaces', files: ['featured-products.component.ts', 'product-page.component.ts', 'app.config.ts', 'page.ts', 'product-row.component.ts', 'my-fallback.component.ts'] } }, // ADDED
      { path: 'generative-ui-components-catalogs', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'catalogs', files: ['shop-ui.ts', 'app.config.ts', 'reference.ts', 'page.ts'] } }, // ADDED
      { path: 'generative-ui-components-standard-catalog', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'standard-catalog', files: ['app-ui.ts', 'omit-ui.ts', 'app.config.ts', 'page.ts'] } }, // ADDED
      { path: 'generative-ui-components-state-and-actions', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'state-and-actions', files: ['shop-ui.ts', 'product-card.component.ts', 'cart-state.component.ts', 'cart-actions.component.ts', 'checkout-form.component.ts', 'plan-button.component.ts', 'cart.store.ts', 'app.config.ts', 'page.ts'] } }, // ADDED
      { path: 'generative-ui-components-theming', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'theming', files: ['app.config.ts', 'theme.ts', 'dark-mode.ts', 'page.ts'] } }, // ADDED
      { path: 'generative-ui-components-transports', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'transports', files: ['app.config.ts', 'page.ts'] } }, // ADDED
      { path: 'generative-ui-components-markdown-mode', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'markdown-mode', files: ['app.config.ts', 'page.ts'] } }, // ADDED
      { path: 'generative-ui-components-from-a2ui', loadComponent: () => import('./pages/generative-ui-components-sub'), data: { sub: 'from-a2ui', files: ['app-ui.ts', 'renderers.ts', 'app.config.ts', 'page.ts'] } }, // ADDED
      { path: 'shared-state', loadComponent: () => import('./pages/shared-state') },
      { path: 'render-agent-state', loadComponent: () => import('./pages/render-agent-state') },
      { path: 'agent-readonly-context', loadComponent: () => import('./pages/agent-readonly-context') },
      { path: 'human-in-the-loop', loadComponent: () => import('./pages/human-in-the-loop') },
      { path: 'pausing-for-input', loadComponent: () => import('./pages/pausing-for-input') },
      { path: 'headless-interrupts', loadComponent: () => import('./pages/headless-interrupts') },
      { path: 'governed-actions', loadComponent: () => import('./pages/governed-actions') },
      { path: 'server-tools', loadComponent: () => import('./pages/server-tools') },
      { path: 'mcp-servers', loadComponent: () => import('./pages/mcp-servers') },
      { path: 'model-selection', loadComponent: () => import('./pages/model-selection') },
      { path: 'advanced-configuration', loadComponent: () => import('./pages/advanced-configuration') },
      { path: 'sub-agents', loadComponent: () => import('./pages/sub-agents') },
      { path: 'copilot-runtime', loadComponent: () => import('./pages/copilot-runtime') },
      { path: 'runtime-endpoints', loadComponent: () => import('./pages/runtime-endpoints') },
      { path: 'model-router', loadComponent: () => import('./pages/model-router') },
      { path: 'custom-ag-ui-agent', loadComponent: () => import('./pages/custom-ag-ui-agent') },
      { path: 'agent-runner', loadComponent: () => import('./pages/agent-runner') },
      { path: 'ag-ui-agents', loadComponent: () => import('./pages/ag-ui-agents') },
      { path: 'status', loadComponent: () => import('./pages/status') },
      { path: 'doc-sync', loadComponent: () => import('./pages/doc-sync') },
      { path: '**', redirectTo: '' },
    ],
  },
];
