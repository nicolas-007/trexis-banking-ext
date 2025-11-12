import { CommonModule } from '@angular/common';
import { FormControl } from '@angular/forms';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter
} from '@angular/core';
import { TxbButtonComponent } from '../../atoms/button/txb-button.component';
import { TxbFormFieldHintComponent } from '../../atoms/form-field-hint/txb-form-field-hint.component';
import { TxbDropdownDefaultComponent } from '../../molecules/dropdown-default/txb-dropdown-default.component';

export interface TxbFilterState {
  transactionType: string;
  category: string;
  dates: string;
  amountFrom: string;
  amountTo: string;
  checkNumberFrom: string;
  checkNumberTo: string;
}

@Component({
  selector: 'txb-transactions-filters-panel',
  standalone: true,
  imports: [CommonModule, TxbButtonComponent, TxbFormFieldHintComponent, TxbDropdownDefaultComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *ngIf="open">
      <!-- DESKTOP (>= md): anchored below the trigger. Parent wrapper MUST be relative. -->
      <div class="hidden md:block absolute left-0 right-0 top-full mt-2 z-30">
        <div class="bg-surface-0 border border-gray-200 rounded-lg shadow-md p-4">
          <div class="flex items-center justify-between mb-3">
            <h2 class="text-base font-medium text-text-primary">Filters</h2>

            <button
              type="button"
              class="w-6 h-6 rounded hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset flex items-center justify-center"
              (click)="close.emit()"
              aria-label="Close filters"
            >
              <img class="w-4 h-4" [src]="closeIconUrl" alt="" aria-hidden="true" />
            </button>
          </div>

          <!-- Top selects -->
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <!-- Transaction Type -->
            <div class="flex flex-col gap-2">
              <label class="text-sm text-text-primary">Transaction Type</label>
              <txb-dropdown-default
                [control]="transactionTypeControl"
                [options]="transactionTypeOptions"
                [placeholder]="'Select'"
                [fixedWidth]="'100%'"
              ></txb-dropdown-default>
            </div>

            <!-- Category -->
            <div class="flex flex-col gap-2">
              <label class="text-sm text-text-primary">Category</label>
              <txb-dropdown-default
                [control]="categoryControl"
                [options]="categoryOptions"
                [placeholder]="'Select'"
                [fixedWidth]="'100%'"
              ></txb-dropdown-default>
            </div>

            <!-- Dates -->
            <div class="flex flex-col gap-2">
              <label class="text-sm text-text-primary">Dates</label>
              <txb-dropdown-default
                [control]="datesControl"
                [options]="dateOptions"
                [placeholder]="'Select'"
                [fixedWidth]="'100%'"
              ></txb-dropdown-default>
            </div>
          </div>

          <hr class="my-4 border-gray-200" aria-hidden="true" />

          <!-- Amount -->
          <div class="flex flex-col gap-2 mb-2">
            <span class="text-sm text-text-primary">Amount</span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="flex flex-col gap-2">
                <label class="text-sm text-text-primary">From</label>
                <txb-form-field-hint [control]="amountFromControl" [fixedWidth]="'100%'" type="text" placeholder="From"></txb-form-field-hint>
              </div>
              <div class="flex flex-col gap-2">
                <label class="text-sm text-text-primary">To</label>
                <txb-form-field-hint [control]="amountToControl" [fixedWidth]="'100%'" type="text" placeholder="To"></txb-form-field-hint>
              </div>
            </div>
          </div>

          <!-- Check Number -->
          <div class="flex flex-col gap-2">
            <span class="text-sm text-text-primary">Check Number</span>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="flex flex-col gap-2">
                <label class="text-sm text-text-primary">From</label>
                <txb-form-field-hint [control]="checkNumberFromControl" [fixedWidth]="'100%'" type="text" placeholder="From"></txb-form-field-hint>
              </div>
              <div class="flex flex-col gap-2">
                <label class="text-sm text-text-primary">To</label>
                <txb-form-field-hint [control]="checkNumberToControl" [fixedWidth]="'100%'" type="text" placeholder="To"></txb-form-field-hint>
              </div>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex justify-end gap-2 mt-4">
            <txb-button label="Reset" [outlined]="true" [useTailwindSkin]="true" (clicked)="onReset()"></txb-button>
            <txb-button label="Apply" [useTailwindSkin]="true" (clicked)="onApply()"></txb-button>
          </div>
        </div>
      </div>

      <!-- MOBILE (< md): full-screen overlay; tap outside or X to close -->
      <div class="md:hidden fixed inset-0 z-40">
        <div class="absolute inset-0 bg-black/30" (click)="close.emit()" aria-hidden="true"></div>

        <div class="absolute inset-x-0 top-0 h-full overflow-auto bg-surface-0 p-4">
          <div class="flex items-center justify-between mb-3 sticky top-0 bg-surface-0 py-2">
            <h2 class="text-base font-medium text-text-primary">Filters</h2>
            <button
              type="button"
              class="w-6 h-6 rounded hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-inset flex items-center justify-center"
              (click)="close.emit()"
              aria-label="Close filters"
            >
              <img class="w-4 h-4" [src]="closeIconUrl" alt="" aria-hidden="true" />
            </button>
          </div>

          <!-- Reuse the same form sections (mobile) -->
          <div class="flex flex-col gap-3">
            <!-- Transaction Type -->
            <div class="flex flex-col gap-2">
              <label class="text-sm text-text-primary">Transaction Type</label>
              <txb-dropdown-default
                [control]="transactionTypeControl"
                [options]="transactionTypeOptions"
                [placeholder]="'Select'"
                [fixedWidth]="'100%'"
              ></txb-dropdown-default>
            </div>

            <!-- Category -->
            <div class="flex flex-col gap-2">
              <label class="text-sm text-text-primary">Category</label>
              <txb-dropdown-default
                [control]="categoryControl"
                [options]="categoryOptions"
                [placeholder]="'Select'"
                [fixedWidth]="'100%'"
              ></txb-dropdown-default>
            </div>

            <!-- Dates -->
            <div class="flex flex-col gap-2">
              <label class="text-sm text-text-primary">Dates</label>
              <txb-dropdown-default
                [control]="datesControl"
                [options]="dateOptions"
                [placeholder]="'Select'"
                [fixedWidth]="'100%'"
              ></txb-dropdown-default>
            </div>

            <hr class="my-2 border-gray-200" aria-hidden="true" />

            <!-- Amount -->
            <div class="flex flex-col gap-2">
              <span class="text-sm text-text-primary">Amount</span>
              <div class="grid grid-cols-1 gap-3">
                <div class="flex flex-col gap-2">
                  <label class="text-sm text-text-primary">From</label>
                  <txb-form-field-hint [control]="amountFromControl" [fixedWidth]="'100%'" type="text" placeholder="From"></txb-form-field-hint>
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-sm text-text-primary">To</label>
                  <txb-form-field-hint [control]="amountToControl" [fixedWidth]="'100%'" type="text" placeholder="To"></txb-form-field-hint>
                </div>
              </div>
            </div>

            <!-- Check Number -->
            <div class="flex flex-col gap-2">
              <span class="text-sm text-text-primary">Check Number</span>
              <div class="grid grid-cols-1 gap-3">
                <div class="flex flex-col gap-2">
                  <label class="text-sm text-text-primary">From</label>
                  <txb-form-field-hint [control]="checkNumberFromControl" [fixedWidth]="'100%'" type="text" placeholder="From"></txb-form-field-hint>
                </div>
                <div class="flex flex-col gap-2">
                  <label class="text-sm text-text-primary">To</label>
                  <txb-form-field-hint [control]="checkNumberToControl" [fixedWidth]="'100%'" type="text" placeholder="To"></txb-form-field-hint>
                </div>
              </div>
            </div>

            <!-- Actions (sticky bottom on mobile) -->
            <div class="sticky bottom-0 bg-surface-0 pt-3">
              <div class="flex justify-end gap-2">
                <txb-button label="Reset" [outlined]="true" [useTailwindSkin]="true" (clicked)="onReset()"></txb-button>
                <txb-button label="Apply" [useTailwindSkin]="true" (clicked)="onApply()"></txb-button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </ng-container>
  `
})
export class TxbTransactionsFiltersPanelComponent {
  /** Show/Hide the panel; parent toggles this (e.g., openFilters()). */
  @Input() open = false;

  /** Filter model; bind from parent and update via (modelChange). */
  @Input() model: TxbFilterState = {
    transactionType: 'All Transactions',
    category: 'All Categories',
    dates: 'Past 90 Days',
    amountFrom: '$0.00',
    amountTo: '$500.00',
    checkNumberFrom: '0000',
    checkNumberTo: '1234'
  };
  @Output() modelChange = new EventEmitter<TxbFilterState>();

  /** Actions */
  @Output() apply = new EventEmitter<TxbFilterState>();
  @Output() reset = new EventEmitter<void>();
  @Output() close = new EventEmitter<void>();

  /** Icons (theme can override by binding) */
  @Input() closeIconUrl = '/assets/trexis/icons/ui-close.svg';
  @Input() chevronIconUrl = '/assets/trexis/icons/ui-chevron-down.svg';

  // Reactive controls for new inputs
  transactionTypeControl = new FormControl<string | null>(this.model.transactionType);
  categoryControl = new FormControl<string | null>(this.model.category);
  datesControl = new FormControl<string | null>(this.model.dates);

  amountFromControl = new FormControl<string | null>(this.model.amountFrom);
  amountToControl = new FormControl<string | null>(this.model.amountTo);
  checkNumberFromControl = new FormControl<string | null>(this.model.checkNumberFrom);
  checkNumberToControl = new FormControl<string | null>(this.model.checkNumberTo);

  // Options for dropdowns
  transactionTypeOptions = [
    { id: 1, label: 'All Transactions', value: 'All Transactions' },
    { id: 2, label: 'Deposits', value: 'Deposits' },
    { id: 3, label: 'Withdrawals', value: 'Withdrawals' }
  ];
  categoryOptions = [
    { id: 1, label: 'All Categories', value: 'All Categories' },
    { id: 2, label: 'Utilities', value: 'Utilities' },
    { id: 3, label: 'Food', value: 'Food' }
  ];
  dateOptions = [
    { id: 1, label: 'Past 30 Days', value: 'Past 30 Days' },
    { id: 2, label: 'Past 60 Days', value: 'Past 60 Days' },
    { id: 3, label: 'Past 90 Days', value: 'Past 90 Days' }
  ];

  update<K extends keyof TxbFilterState>(field: K, value: TxbFilterState[K]) {
    this.model = { ...this.model, [field]: value };
    this.modelChange.emit(this.model);
  }

  updateFromEvent<K extends keyof TxbFilterState>(field: K, evt: Event) {
    const value = (evt.target as HTMLInputElement)?.value ?? '';
    this.update(field, value as TxbFilterState[K]);
  }

  onReset() {
    this.model = {
      transactionType: 'All Transactions',
      category: 'All Categories',
      dates: 'Past 90 Days',
      amountFrom: '$0.00',
      amountTo: '$500.00',
      checkNumberFrom: '0000',
      checkNumberTo: '1234'
    };
    this.modelChange.emit(this.model);
    this.reset.emit();
  }

  onApply() {
    this.apply.emit(this.model);
  }
}


