import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { McpServersChat } from '../../features/mcp-servers/mcp-servers-chat';

@Component({
  selector: 'app-mcp-servers-demo',
  imports: [DemoFrame, McpServersChat],
  template: `<app-demo-frame backTo="/mcp-servers"><app-mcp-servers-chat /></app-demo-frame>`,
})
export default class Demo {}
