import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { ServerToolsChat } from '../../features/server-tools/server-tools-chat';

@Component({
  selector: 'app-server-tools-demo',
  imports: [DemoFrame, ServerToolsChat],
  template: `<app-demo-frame backTo="/server-tools"><app-server-tools-chat /></app-demo-frame>`,
})
export default class Demo {}
