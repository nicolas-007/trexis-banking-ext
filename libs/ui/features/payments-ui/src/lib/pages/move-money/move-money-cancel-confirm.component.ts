import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, Optional } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TxbConfirmationMessageComponent } from '@trexis/ui-sdk';

interface MoveMoneyCancelConfirmData {
  accountLabel?: string;
  iconUrl?: string;
}

@Component({
  selector: 'txb-move-money-cancel-confirm',
  standalone: true,
  imports: [CommonModule, TxbConfirmationMessageComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="w-full h-full grid place-items-center bg-brand-600 text-text-inverse">
      <div class="w-full px-6 py-10 grid place-items-center">
        <txb-confirmation-message
          [title]="'Are you sure you want to cancel this transfer?'"
          [description]="accountLabel"
          [okLabel]="'No, do not cancel'"
          [successIconUrl]="iconUrl"
          (ok)="close(false)"
        ></txb-confirmation-message>

        <div class="mt-4 text-center">
          <button type="button"
                  class="text-white/90 hover:text-white  text-sm"
                  (click)="close(true)">
            Yes, cancel this transfer
          </button>
        </div>
      </div>
    </section>
  `
})
export class MoveMoneyCancelConfirmComponent {
  accountLabel = '';
  iconUrl = '/assets/trexis/icons/bank.svg';

  constructor(
    @Inject(DIALOG_DATA) public data: MoveMoneyCancelConfirmData,
    @Optional() private ref?: DialogRef<boolean>
  ) {
    this.accountLabel = data?.accountLabel ?? '';
    this.iconUrl = data?.iconUrl ?? '/assets/trexis/icons/bank.svg';
  }

  close(confirmed: boolean) {
    this.ref?.close(confirmed);
  }
}
