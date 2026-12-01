import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { NamedAgentChat } from '../../features/copilot-runtime/named-agent-chat';

@Component({
  selector: 'app-copilot-runtime-demo',
  imports: [DemoFrame, NamedAgentChat],
  template: `<app-demo-frame backTo="/copilot-runtime"><app-named-agent-chat /></app-demo-frame>`,
})
export default class Demo {}
