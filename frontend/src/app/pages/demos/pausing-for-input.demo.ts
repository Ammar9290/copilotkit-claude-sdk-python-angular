import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { PausingDemo } from '../../features/pausing-for-input/pausing-demo';

@Component({
  selector: 'app-pausing-for-input-demo-page',
  imports: [DemoFrame, PausingDemo],
  template: `<app-demo-frame backTo="/pausing-for-input"><app-pausing-demo /></app-demo-frame>`,
})
export default class Demo {}
