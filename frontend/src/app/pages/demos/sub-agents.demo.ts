import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { SubAgentsChat } from '../../features/sub-agents/sub-agents-chat';

@Component({
  selector: 'app-sub-agents-demo',
  imports: [DemoFrame, SubAgentsChat],
  template: `<app-demo-frame backTo="/sub-agents"><app-sub-agents-chat /></app-demo-frame>`,
})
export default class Demo {}
