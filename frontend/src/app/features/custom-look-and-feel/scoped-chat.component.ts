/**
 * CSS Customization, "Scope CSS changes": the feature host.
 * https://docs.copilotkit.ai/angular/claude-sdk-python/custom-look-and-feel/css#scope-css-changes
 *
 * The doc gives only the CSS (copied verbatim into src/styles.css, under the
 * "Guide CSS" marker) and says to "put a scope class on your feature host".
 * It shows no host component, so this is the minimum glue: the prebuilt
 * `<copilot-chat />` (default agent) inside an element carrying the doc's
 * scope class, `support-chat`, with a real height as Prebuilt Components
 * requires.
 */
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CopilotChat } from '@copilotkit/angular';

@Component({
  selector: 'app-scoped-chat',
  imports: [CopilotChat],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="support-chat" style="height: 100%">
      <copilot-chat />
    </div>
  `,
})
export class ScopedChatComponent {}
