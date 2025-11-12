import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation
} from '@angular/core';
import { TxbTileButtonComponent } from '../../atoms/tile-button/txb-tile-button.component';

export type AccountKind = 'personal' | 'business';
export type AccountTypeKind = 'checking' | 'savings' | 'loan';

export interface TxbAccountOption {
  id: string;
  icon: string;
  label: string;        // supports "\n" for line breaks
  type: AccountKind;
}

export interface TxbAccountTypeOption {
  id: string;
  icon: string;
  label: string;
  type: AccountTypeKind;
}

@Component({
  selector: 'txb-account-destination-picker',
  standalone: true,
  imports: [CommonModule, TxbTileButtonComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
  <div class="inline-flex flex-col items-center px-4 py-0 w-full">
  <div class="flex flex-col items-center gap-3.5 p-4 w-full max-w-[390px]">
      <!-- Intro copy -->
      <div class="w-[358px] flex flex-col gap-2.5">
        <p class="text-xs text-text-primary">
          {{ introText }}
        </p>

        <div class="text-xs text-text-secondary tracking-wide">
          {{ section1Title }}
        </div>
      </div>

      <!-- First row: Account (personal/business) -->
      <div class="inline-flex items-start gap-4" role="group" [attr.aria-label]="section1AriaLabel">
        <txb-tile-button
          *ngFor="let opt of accountOptions; trackBy: trackById"
          [label]="opt.label"
          [iconSrc]="opt.icon"
          [selected]="selectedAccount === opt.id"
          [ariaLabel]="normalizeLabelForAria(opt.label)"
          (clicked)="onAccountSelect(opt.id)"
        />
      </div>

      <!-- Spacer + subheading -->
      <div class="w-[358px] flex flex-col gap-2.5">
        <div class="text-xs text-text-secondary tracking-wide">
          {{ section2Title }}
        </div>
      </div>

      <!-- Second row: Account Type (checking/savings/loan) -->
      <div class="inline-flex items-start gap-4" role="group" [attr.aria-label]="section2AriaLabel">
        <button
          *ngFor="let opt of accountTypeOptions; trackBy: trackById"
          type="button"
          class="relative"
          (click)="onAccountTypeSelect(opt.id)"
          [attr.aria-pressed]="selectedAccountType === opt.id"
        >
          <!-- Reuse tile atom for unified look/behavior -->
          <txb-tile-button
            [label]="opt.label"
            [iconSrc]="opt.icon"
            [selected]="selectedAccountType === opt.id"
            [ariaLabel]="opt.label"
          />
        </button>
      </div>
    </div>
  </div>
    
  `
})
export class TxbAccountDestinationPickerComponent {
  /** Copy (customizable) */
  @Input() introText = `Tell us a little bit more about where you're sending money to.`;
  @Input() section1Title = 'THIS IS A...';
  @Input() section2Title = 'WHAT TYPE OF ACCOUNT IS THIS?';
  @Input() section1AriaLabel = 'Account type selection';
  @Input() section2AriaLabel = 'Account category selection';

  /** Options (customizable) */
  @Input() accountOptions: TxbAccountOption[] = [
    {
      id: 'personal',
      icon: '/assets/trexis/icons/tile-icon-person.svg',
      label: 'Personal\nAccount',
      type: 'personal'
    },
    {
      id: 'business',
      icon: '/assets/trexis/icons/tile-icon-business.svg',
      label: 'Business Account',
      type: 'business'
    }
  ];

  @Input() accountTypeOptions: TxbAccountTypeOption[] = [
    {
      id: 'checking',
      icon: '/assets/trexis/icons/tile-icon-checking.svg',
      label: 'Checking',
      type: 'checking'
    },
    {
      id: 'savings',
      icon: '/assets/trexis/icons/tile-icon-savings.svg',
      label: 'Savings',
      type: 'savings'
    },
    {
      id: 'loan',
      icon: '/assets/trexis/icons/tile-icon-loan.svg',
      label: 'Loan',
      type: 'loan'
    }
  ];

  /** Selection (supports Angular two-way binding: [(selectedAccount)], [(selectedAccountType)]) */
  @Input() selectedAccount: string | null = null;
  @Output() selectedAccountChange = new EventEmitter<string | null>();

  @Input() selectedAccountType: string | null = null;
  @Output() selectedAccountTypeChange = new EventEmitter<string | null>();

  /** Fine-grained events if you prefer explicit emits */
  @Output() accountSelected = new EventEmitter<{ id: string; option: TxbAccountOption }>();
  @Output() accountTypeSelected = new EventEmitter<{ id: string; option: TxbAccountTypeOption }>();

  trackById = (_: number, x: { id: string }) => x.id;

  onAccountSelect(id: string) {
    this.selectedAccount = id;
    this.selectedAccountChange.emit(this.selectedAccount);
    const opt = this.accountOptions.find(o => o.id === id)!;
    this.accountSelected.emit({ id, option: opt });
  }

  onAccountTypeSelect(id: string) {
    this.selectedAccountType = id;
    this.selectedAccountTypeChange.emit(this.selectedAccountType);
    const opt = this.accountTypeOptions.find(o => o.id === id)!;
    this.accountTypeSelected.emit({ id, option: opt });
  }

  normalizeLabelForAria(label: string): string {
    return String(label).replace(/\r?\n/g, ' ');
  }
}


