import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
// ADDED (harness, 2026-12-08): the Components and surfaces sub-pages, each its own root, picked by
// URL path (see app/sub-pages.ts). Any other path, "/" included, boots the main page as before.
import { SUB_PAGES, showLoadError } from './app/sub-pages';

const subPage = SUB_PAGES[location.pathname.replace(/\/+$/, '')]; // ADDED (harness)

(subPage // ADDED (harness)
  ? subPage().then((page) => {
      page.before?.();
      return bootstrapApplication(page.Root, page.appConfig);
    })
  : bootstrapApplication(App, appConfig))
  .catch((err) => {
    console.error(err);
    showLoadError(err); // ADDED (harness)
  });
