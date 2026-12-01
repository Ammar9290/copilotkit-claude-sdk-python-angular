import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { CustomAgentChat } from '../../features/custom-ag-ui-agent/custom-agent-chat';

@Component({
  selector: 'app-custom-ag-ui-agent-demo',
  imports: [DemoFrame, CustomAgentChat],
  template: `<app-demo-frame backTo="/custom-ag-ui-agent"><app-custom-agent-chat /></app-demo-frame>`,
})
export default class Demo {}
