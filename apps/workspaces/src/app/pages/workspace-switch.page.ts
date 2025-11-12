import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

// UI
import { StylesInjectorComponent } from '@trexis/ui-sdk';
import { TxbWorkspacesUiComponent } from '@trexis/ui-features-workspaces-ui';


@Component({
  selector: 'txb-workspaces-switch-page',
  standalone: true,
  imports: [CommonModule, StylesInjectorComponent, TxbWorkspacesUiComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <trexis-ui-sdk-styles />
    <div class="min-h-[calc(100vh-56px)] w-full flex items-start sm:items-center justify-center p-4">
      <txb-workspaces-ui></txb-workspaces-ui>
    </div>
  `
})
export class WorkspaceSwitchPageComponent {

}


