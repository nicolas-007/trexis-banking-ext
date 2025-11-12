import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy
} from '@angular/core';
import { InputTextModule } from 'primeng/inputtext';
import { Subscription } from 'rxjs';

@Component({
  selector: 'txb-search-filter-row',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, InputTextModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      class="flex items-center gap-3.5 px-4 py-3 bg-surface-0 max-w-full shadow-[0px_2px_5px_0px_rgba(0,0,0,0.15)]"
      role="search"
    >
      <input
        pInputText
        type="search"
        class="flex-1 px-3.5 py-3 rounded border border-gray-300 outline-none text-sm text-text-primary placeholder:text-text-secondary"
        [attr.aria-label]="ariaLabel"
        [placeholder]="placeholder"
        [disabled]="disabled"
        [formControl]="control"
        autocomplete="off"
        (keydown.enter)="onEnter()"
      />

      <!-- Filter button -->
      <button
        *ngIf="showFilterButton"
        type="button"
        class="relative w-[25px] h-[25px] hover:opacity-80 transition-opacity focus:outline-none
               focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset rounded"
        aria-label="Filter"
        (click)="filterClick.emit()"
        [disabled]="disabled"
      >
        <div class="w-full h-full bg-no-repeat bg-center bg-contain" [style.backgroundImage]="getFilterIconBg()" aria-hidden="true"></div>
      </button>

      <!-- Divider -->
      <div *ngIf="showFilterButton && showExportButton" class="w-px h-7 bg-gray-200" role="separator" aria-orientation="vertical"></div>

      <!-- Export button -->
      <button
        *ngIf="showExportButton"
        type="button"
        class="relative w-[25px] h-[25px] hover:opacity-80 transition-opacity focus:outline-none
               focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset rounded"
        aria-label="Export"
        (click)="exportClick.emit()"
        [disabled]="disabled"
      >
        <div class="w-full h-full bg-no-repeat bg-center bg-contain" [style.backgroundImage]="getExportIconBg()" aria-hidden="true"></div>
      </button>
    </div>
  `
})
export class TxbSearchFilterRowComponent implements OnInit, OnDestroy {
  /** Reactive form control for the search input */
  @Input() control: FormControl<string | null> = new FormControl<string>('');
  @Output() valueChange = new EventEmitter<string>();

  /** Backwards compatibility with [(value)] two-way binding */
  @Input() set value(v: string) {
    if (v === undefined || v === null) {
      this.control.setValue('', { emitEvent: true });
    } else {
      this.control.setValue(v, { emitEvent: true });
    }
  }
  get value(): string {
    return (this.control?.value ?? '').toString();
  }

  /** UX & A11y */
  @Input() placeholder = '';
  @Input() ariaLabel = 'Search';
  @Input() disabled = false;

  /** Icon assets (theme may override by binding) */
  @Input() filterIconUrl = '';
  @Input() exportIconUrl = '';

  /** Visibility toggles */
  @Input() showFilterButton = true;
  @Input() showExportButton = true;

  /** Events */
  @Output() search = new EventEmitter<string>();
  @Output() filterClick = new EventEmitter<void>();
  @Output() exportClick = new EventEmitter<void>();

  private sub?: Subscription;

  ngOnInit(): void {
    this.sub = this.control.valueChanges.subscribe((val) => {
      const v = (val ?? '').toString();
      this.valueChange.emit(v);
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onEnter() {
    const v = (this.control?.value ?? '').toString();
    this.search.emit(v);
  }

  getFilterIconBg(): string {
    const explicit = this.filterIconUrl?.trim();
    if (explicit) return `url(${explicit})`;
    const themed = getComputedStyle(document.documentElement).getPropertyValue('--ds-ui-filter-icon-url').trim();
    return themed ? `url(${themed})` : 'url(/assets/trexis/icons/ui-filter.svg)';
  }

  getExportIconBg(): string {
    const explicit = this.exportIconUrl?.trim();
    if (explicit) return `url(${explicit})`;
    const themed = getComputedStyle(document.documentElement).getPropertyValue('--ds-ui-export-icon-url').trim();
    return themed ? `url(${themed})` : 'url(/assets/trexis/icons/ui-export.svg)';
  }
}


