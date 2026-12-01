import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { AgUiDemo } from '../../features/ag-ui-agents/ag-ui-demo';

@Component({
  selector: 'app-ag-ui-agents-demo',
  imports: [DemoFrame, AgUiDemo],
  template: `<app-demo-frame backTo="/ag-ui-agents"><app-ag-ui-demo /></app-demo-frame>`,
})
export default class Demo {}
