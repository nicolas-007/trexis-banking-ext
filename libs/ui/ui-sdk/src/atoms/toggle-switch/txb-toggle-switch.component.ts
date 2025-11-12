import { CommonModule } from '@angular/common';
import { Component, ViewEncapsulation, ChangeDetectionStrategy, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ToggleSwitchModule } from 'primeng/toggleswitch';

@Component({
  selector: 'txb-toggle-switch',
  standalone: true,
  imports: [CommonModule, FormsModule, ToggleSwitchModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block' },
  template: `
    <p-toggleswitch
      [(ngModel)]="checked"
      [disabled]="disabled"
      [ariaLabel]="ariaLabel"
      (onChange)="onInternalChange($event.checked)"
    ></p-toggleswitch>
  `
})
export class TxbToggleSwitchComponent {
  @Input() checked = false;
  @Output() checkedChange = new EventEmitter<boolean>();
  @Input() disabled = false;
  @Input() ariaLabel: string | undefined;

  onInternalChange(val: boolean) {
    this.checked = !!val;
    this.checkedChange.emit(this.checked);
  }
}


