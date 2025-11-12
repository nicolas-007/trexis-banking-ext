import { CommonModule } from '@angular/common';
import { Component, Input, Output, EventEmitter, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'txb-workspace-option-card',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="flex items-start w-full shadow-[0_6px_10px_rgba(0,0,0,0.08)] cursor-pointer hover:opacity-80 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:ring-offset-2 transition"
      role="menuitem"
      [attr.aria-current]="active ? 'true' : null"
      [attr.aria-label]="'Switch to ' + title + ' account with ' + accountCount + ' accounts totaling ' + totalAmount"
      (click)="select.emit(id)"
      (keydown.enter)="select.emit(id)"
      (keydown.space)="select.emit(id)"
      tabindex="0"
    >
      <div class="self-stretch w-[3px] bg-card-rail rounded-l-lg" aria-hidden="true"></div>
      <div class="flex flex-col items-start justify-center gap-0.5 px-4 py-[11px] flex-1 bg-white rounded border border-l-0 border-gray-200">
        <div class="text-sm font-medium text-text-primary">{{ title }}</div>
        <p class="text-xs text-text-secondary">{{ accountCount }} Accounts - {{ totalAmount }}</p>
      </div>
    </div>
  `
})
export class TxbWorkspaceOptionCardComponent {
  @Input() id!: string;
  @Input() title!: string;
  @Input() accountCount!: number;
  @Input() totalAmount!: string;
  @Input() active = false;

  @Output() select = new EventEmitter<string>();
}


