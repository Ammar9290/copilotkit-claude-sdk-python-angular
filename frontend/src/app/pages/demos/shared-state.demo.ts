import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { SharedStateDemo } from '../../features/shared-state/shared-state-demo';

@Component({
  selector: 'app-shared-state-demo-page',
  imports: [DemoFrame, SharedStateDemo],
  template: `<app-demo-frame backTo="/shared-state"><app-shared-state-demo /></app-demo-frame>`,
})
export default class Demo {}
