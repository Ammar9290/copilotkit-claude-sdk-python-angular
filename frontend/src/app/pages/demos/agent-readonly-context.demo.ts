import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { ReadonlyContextDemo } from '../../features/agent-readonly-context/readonly-context-demo';

@Component({
  selector: 'app-agent-readonly-context-demo-page',
  imports: [DemoFrame, ReadonlyContextDemo],
  template: `<app-demo-frame backTo="/agent-readonly-context"><app-readonly-context-demo /></app-demo-frame>`,
})
export default class Demo {}
