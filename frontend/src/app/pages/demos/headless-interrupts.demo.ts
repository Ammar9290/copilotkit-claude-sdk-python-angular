import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { HeadlessInterruptsDemo } from '../../features/headless-interrupts/headless-interrupts-demo';

@Component({
  selector: 'app-headless-interrupts-demo-page',
  imports: [DemoFrame, HeadlessInterruptsDemo],
  template: `<app-demo-frame backTo="/headless-interrupts"><app-headless-interrupts-demo /></app-demo-frame>`,
})
export default class Demo {}
