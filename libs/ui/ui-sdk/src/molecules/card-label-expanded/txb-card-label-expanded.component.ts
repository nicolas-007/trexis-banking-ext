import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Usage:
 *
 * Basic (two-way expanded binding):
 * <txb-card-label-expanded
 *   title="People & Organizations"
 *   [(expanded)]="isExpanded"
 *   (addNewClick)="onAddNew()"
 * ></txb-card-label-expanded>
 *
 * Without "Add New" button and custom widths/colors:
 * <txb-card-label-expanded
 *   title="Vendors"
 *   [showAddNew]="false"
 *   [containerClass]="'w-[358px]'"
 * ></txb-card-label-expanded>
 */
@Component({
  selector: 'txb-card-label-expanded',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="flex items-center justify-between relative py-4 cursor-pointer"
      [ngClass]="containerClass"
      role="banner"
      (click)="selected.emit()"
    >
      <h2 class="inline-flex items-center gap-1.5 relative flex-[0_0_auto]">
        <span class="relative w-fit text-typeprimary text-sm leading-normal">
          {{ title }}
        </span>
      </h2>

      <div class="flex items-center justify-end gap-2.5 relative" [ngClass]="controlsClass">
        <button
          *ngIf="showAddNew"
          class="inline-flex items-center gap-1.5 cursor-pointer hover:opacity-80 transition-opacity select-none"
          type="button"
          aria-label="Add new item"
          (click)="addNewClick.emit()"
        >
          <!-- Pencil icon -->
          <svg class="w-[14px] h-[14px] text-accent-600" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z"/>
            <path d="M20.71 7.04a1 1 0 0 0 0-1.41L18.37 3.29a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/>
          </svg>
          <span class="font-semibold text-accent-600 text-xs">{{ addNewLabel }}</span>
        </button>

        <button
          class="relative w-[22px] h-[22px] cursor-pointer hover:opacity-80 transition-opacity rounded-full flex items-center justify-center bg-accent-50"
          type="button"
          [attr.aria-label]="expanded ? 'Collapse section' : 'Expand section'"
          [attr.aria-expanded]="expanded"
          (click)="toggle()"
        >
          <!-- Chevron (down), rotates 180deg when expanded -->
          <svg class="w-[14px] h-[14px] transition-transform duration-300 text-accent-600" [ngClass]="expanded ? 'rotate-180' : ''" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </header>
  `
})
export class TxbCardLabelExpandedComponent {
  @Input() title = 'People & Organizations';
  @Input() expanded = true;
  @Output() expandedChange = new EventEmitter<boolean>();

  @Input() showAddNew = true;
  @Input() addNewLabel = 'Add New';
  @Output() addNewClick = new EventEmitter<void>();

  // Layout overrides
  @Input() containerClass = 'w-full';
  @Input() controlsClass = '';
  @Output() selected = new EventEmitter<void>();

  toggle(): void {
    this.expanded = !this.expanded;
    this.expandedChange.emit(this.expanded);
  }
}


