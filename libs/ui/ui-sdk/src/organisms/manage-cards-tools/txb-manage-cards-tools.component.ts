import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TxbToggleSwitchComponent } from '../../atoms/toggle-switch/txb-toggle-switch.component';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input,
  Output,
  EventEmitter
} from '@angular/core';

export interface CardData {
  name: string;
  cardNumber: string;     // e.g. "••••••••-4444"
  brandIconUrl?: string;  // small brand mark (optional)
  lockIconUrl?: string;   // small lock icon (optional)
}

export interface ToggleOption {
  label: string;          // e.g. "Card Lock"
  statusLocked?: string;  // e.g. "Locked"
  statusUnlocked?: string;// e.g. "Unlocked"
}

export interface MenuItem {
  label: string;
  badge?: string | number;
  showChevron?: boolean;  // defaults true
}

/**
 * Usage (Manage Accounts):
 *
 * <txb-manage-cards-tools
 *   [card]="{ name: 'Tony Stark', cardNumber: '••••••••-4444', brandIconUrl: '/assets/visa.svg' }"
 *   [cardMenuItems]="[
 *     { label: 'Add to Digital Wallet' },
 *     { label: 'Reset Card PIN' }
 *   ]"
 *   (cardMenuClick)="onCardMenuClick($event)">
 * </txb-manage-cards-tools>
 */
@Component({
  selector: 'txb-manage-cards-tools',
  standalone: true,
  imports: [CommonModule, FormsModule, TxbToggleSwitchComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <!-- ===== Section: Manage Cards & Digital Wallet (only) ===== -->
    <section class="relative w-full mb-3">
      <header class="w-full mb-2" *ngIf="showHeader">
        <h2 class="text-sm text-text-primary font-medium">
          Manage Cards
        </h2>
      </header>

      <div class="w-full rounded shadow-[0px_2px_9px_0px_rgba(0,0,0,0.15)] overflow-hidden bg-surface-0">
        <!-- Card header row -->
        <div class="flex items-center justify-between px-3 py-3">
          <div class="flex items-center gap-2.5 min-w-0">
            <img
              class="w-[25px] h-[25px] shrink-0"
              [src]="card.lockIconUrl || defaultLockIconUrl"
              alt=""
              aria-hidden="true"
            />
            <div class="truncate text-text-primary font-medium">
              {{ card.name }}
            </div>
          </div>

          <div class="flex items-center gap-2.5 shrink-0">
            <div class="text-right text-text-primary tracking-widest">
              {{ displayCardNumber() }}
            </div>
            <!-- <img
              *ngIf="card.brandIconUrl"
              class="w-[25px] h-[25px]"
              [src]="card.brandIconUrl"
              alt="Card brand logo"
            /> -->
            <!-- <button
              type="button"
              class="w-6 h-6 rounded hover:bg-gray-100 flex items-center justify-center"
              (click)="toggleShowNumber()"
              [attr.aria-pressed]="showNumber"
              aria-label="Toggle card number visibility"
            >
              <img class="w-5 h-5" [src]="eyeIconUrl" alt="" aria-hidden="true" />
            </button> -->
          </div>
        </div>

        <!-- Divider -->
        <div class="h-px bg-gray-200 mx-3.5"></div>

        <!-- Toggle: Card Lock -->
        <div class="flex items-center px-4 py-3">
          <div class="flex-1 text-text-secondary">{{ cardLock.label }}</div>

          <div class="flex items-center gap-2">
            <span class="text-base text-text-primary">
              {{ cardLockState ? (cardLock.statusLocked || 'Locked') : (cardLock.statusUnlocked || 'Unlocked') }}
            </span>

            <txb-toggle-switch
              [(checked)]="cardLockState"
              [ariaLabel]="'Toggle card lock, currently ' + (cardLockState ? 'locked' : 'unlocked')"
              (checkedChange)="cardLockChange.emit($event)"
            ></txb-toggle-switch>
          </div>
        </div>

        <!-- Divider -->
        <div class="h-px bg-gray-200 mx-3.5"></div>

        <!-- Toggle: International Transactions (hidden by default) -->
        <div class="flex items-center px-4 py-3" *ngIf="showInternational">
          <div class="flex-1 text-text-secondary">{{ intlToggle.label }}</div>

          <div class="flex items-center gap-2">
            <span class="text-base text-text-primary">
              {{ intlState ? (intlToggle.statusLocked || 'Locked') : (intlToggle.statusUnlocked || 'Unlocked') }}
            </span>

            <txb-toggle-switch
              [(checked)]="intlState"
              [ariaLabel]="'Toggle international transactions, currently ' + (intlState ? 'locked' : 'unlocked')"
              (checkedChange)="intlChange.emit($event)"
            ></txb-toggle-switch>
          </div>
        </div>

        <!-- Card actions -->
        <ng-container *ngFor="let item of cardMenuItems; let last = last; let i = index">
          <!-- top divider before first item -->
          <div class="h-px bg-gray-200 mx-3.5" *ngIf="i === 0"></div>

          <div
            class="flex items-center gap-2.5 px-4 py-2.5 bg-surface-0 hover:bg-gray-50 transition-colors cursor-pointer"
            role="button"
            tabindex="0"
            [attr.aria-label]="item.label"
            (click)="onCardMenuClick(i, item)"
            (keydown)="onCardRowKey($event, i, item)"
            [ngClass]="{ 'rounded-b-lg' : last }"
          >
            <div class="flex-1 text-text-primary">{{ item.label }}</div>
            <img
              *ngIf="(item.showChevron ?? true)"
              class="w-[25px] h-[25px]"
              [src]="chevronRightUrl"
              alt=""
              aria-hidden="true"
            />
          </div>

          <!-- inline divider between card items -->
          <div class="h-px bg-gray-200 mx-3.5" *ngIf="!last"></div>
        </ng-container>
      </div>
    </section>
  `
})
export class TxbManageCardsToolsComponent {
  /* ---------- Inputs (configurable) ---------- */
  @Input() chevronRightUrl = '/assets/trexis/icons/ui-chevron-right.svg';
  @Input() eyeIconUrl = '/assets/trexis/icons/ui-eye.svg';
  defaultLockIconUrl = '/assets/trexis/icons/ui-lock.svg';
  @Input() showHeader = true;
  @Input() showInternational = false;

  @Input() card: CardData = {
    name: 'Tony Stark',
    cardNumber: '••••••••-4444'
  };

  @Input() cardLock: ToggleOption = {
    label: 'Card Lock',
    statusLocked: 'Locked',
    statusUnlocked: 'Unlocked'
  };

  @Input() intlToggle: ToggleOption = {
    label: 'International Transactions',
    statusLocked: 'Locked',
    statusUnlocked: 'Unlocked'
  };

  @Input() cardLockState = true;
  @Input() intlState = true;

  @Input() cardMenuItems: MenuItem[] = [
    { label: 'Add to Digital Wallet', showChevron: true },
    { label: 'Reset Card PIN', showChevron: true }
  ];

  /* ---------- Outputs ---------- */
  @Output() cardLockChange = new EventEmitter<boolean>();
  @Output() intlChange = new EventEmitter<boolean>();
  @Output() cardMenuClick = new EventEmitter<{ index: number; item: MenuItem }>();

  /* ---------- Handlers ---------- */
  onCardMenuClick(index: number, item: MenuItem) {
    this.cardMenuClick.emit({ index, item });
  }

  onCardRowKey(e: KeyboardEvent, index: number, item: MenuItem) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      this.onCardMenuClick(index, item);
    }
  }

  // Mask/unmask helpers
  showNumber = false;
  toggleShowNumber() { this.showNumber = !this.showNumber; }

  displayCardNumber(): string {
    if (this.showNumber) return this.card.cardNumber;
    const str = this.card.cardNumber || '';
    const last4 = str.replace(/[^0-9]/g, '').slice(-4) || str.slice(-4);
    return `••••••••-${last4}`;
  }
}
