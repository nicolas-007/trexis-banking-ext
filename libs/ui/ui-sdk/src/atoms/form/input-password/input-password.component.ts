import { Component, ViewEncapsulation, input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PasswordModule } from 'primeng/password';

@Component({
  selector: 'txb-input-password',
  imports: [CommonModule, PasswordModule],
  encapsulation: ViewEncapsulation.None,
  template: `<p-password [toggleMask]="toggleMask()" fluid></p-password>`
})
export class InputPasswordComponent {
  toggleMask = input<boolean>(true);
}
