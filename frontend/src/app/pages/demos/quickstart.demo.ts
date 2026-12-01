import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { QuickstartChat } from '../../features/quickstart/quickstart-chat';

@Component({
  selector: 'app-quickstart-demo',
  imports: [DemoFrame, QuickstartChat],
  template: `<app-demo-frame backTo="/"><app-quickstart-chat /></app-demo-frame>`,
})
export default class QuickstartDemo {}
