import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { ModelSelectionChat } from '../../features/model-selection/model-selection-chat';

@Component({
  selector: 'app-model-selection-demo',
  imports: [DemoFrame, ModelSelectionChat],
  template: `<app-demo-frame backTo="/model-selection"><app-model-selection-chat /></app-demo-frame>`,
})
export default class Demo {}
