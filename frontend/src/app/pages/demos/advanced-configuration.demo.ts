import { Component } from '@angular/core';

import { DemoFrame } from '../../components/demo-frame';
import { AdvancedConfigurationChat } from '../../features/advanced-configuration/advanced-configuration-chat';

@Component({
  selector: 'app-advanced-configuration-demo',
  imports: [DemoFrame, AdvancedConfigurationChat],
  template: `<app-demo-frame backTo="/advanced-configuration"><app-advanced-configuration-chat /></app-demo-frame>`,
})
export default class Demo {}
