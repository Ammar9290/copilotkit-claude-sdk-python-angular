import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { HitlDemo } from '../../features/human-in-the-loop/hitl-demo';

@Component({
  selector: 'app-human-in-the-loop-demo-page',
  imports: [DemoFrame, HitlDemo],
  template: `<app-demo-frame backTo="/human-in-the-loop"><app-hitl-demo /></app-demo-frame>`,
})
export default class Demo {}
