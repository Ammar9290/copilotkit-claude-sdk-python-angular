import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { FactoryAgentChat } from '../../features/model-router/factory-agent-chat';

@Component({
  selector: 'app-model-router-demo',
  imports: [DemoFrame, FactoryAgentChat],
  template: `<app-demo-frame backTo="/model-router"><app-factory-agent-chat /></app-demo-frame>`,
})
export default class Demo {}
