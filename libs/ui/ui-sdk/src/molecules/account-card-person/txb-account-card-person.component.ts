import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'txb-account-card-person',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <article
      class="flex w-full items-start relative cursor-pointer"
      role="button"
      tabindex="0"
      (click)="selected.emit()"
    >
      <!-- rail -->
      <div class="relative self-stretch w-1 bg-card-rail rounded-l" aria-hidden="true"></div>

      <!-- card -->
      <div class="flex flex-col items-end gap-0.5 px-3 py-2.5 relative flex-1 bg-surface-0 rounded-r shadow-md">
        <div class="w-full">
          <div class="flex w-full items-start justify-between gap-3">
            <!-- left: person + name + acct -->
            <div class="flex flex-col items-start gap-0.5 min-w-0 flex-1">
              <div class="inline-flex items-center gap-1.5">
                <img
                  *ngIf="personIcon"
                  class="w-3 h-3"
                  [src]="personIcon"
                  alt=""
                  aria-hidden="true"
                />
                <h2 class="text-sm text-text-primary truncate">{{ name }}</h2>
              </div>

              <p class="text-xs text-text-secondary truncate">
                {{ accountNumber }}
              </p>
            </div>

            <!-- right: bank logo + bank name -->
            <div class="inline-flex flex-col items-end justify-end gap-2 shrink-0">
              <div class="relative w-[37px] h-5">
                <div class="absolute top-0 left-3 w-[25px] h-[25px] bg-white rounded" aria-hidden="true"></div>
                <img
                  *ngIf="bankLogo"
                  class="absolute top-[3px] left-0 w-[37px] h-5 object-contain"
                  [alt]="bankName + ' logo'"
                  [src]="bankLogo"
                />
              </div>

              <div class="text-right">
                <p class="text-xs text-text-secondary">{{ bankName }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  `
})
export class TxbAccountCardPersonComponent {
  @Input() name = 'Pepper Potts';
  @Input() accountNumber = '987654 - ...0234';
  @Input() bankName = 'Bank of America';
  @Input() bankLogo = '';
  @Input() personIcon = '';
  @Output() selected = new EventEmitter<void>();
}


