import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, Inject, Optional, inject, signal, OnInit } from '@angular/core';
import { DIALOG_DATA, DialogRef } from '@angular/cdk/dialog';
import { TxbSelectMfaMethodFormComponent, TxbSelectMfaMethodPayload } from '@trexis/ui-sdk';
import { TxbEnterMfaCodeFormComponent, TxbEnterMfaCodePayload } from '@trexis/ui-sdk';
import { TxbMfaActionType, TXB_STEP_UP_TRANSPORT } from '@trexis/platform-foundation-mfa-sdk';

interface StepUpDialogData {
  actionType?: TxbMfaActionType;
  actionToken?: string;
}

@Component({
  standalone: true,
  selector: 'txb-mfa-step-up-dialog',
  imports: [CommonModule, TxbSelectMfaMethodFormComponent, TxbEnterMfaCodeFormComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="w-full h-full flex flex-col bg-brand-600 text-text-inverse">
      <div class="flex-1 flex items-center justify-center px-4 py-6">
        <ng-container [ngSwitch]="mode()">
          <!-- Step 1: choose method -->
          <txb-select-mfa-method-form
            *ngSwitchCase="'select'"
            [disabled]="busy()"
            [loading]="busy()"
            [mfaOptions]="options()"
            (submitMfaMethod)="onSelect($event)">
          </txb-select-mfa-method-form>

          <!-- Step 2: enter code -->
          <txb-enter-mfa-code-form
            *ngSwitchCase="'code'"
            [disabled]="busy()"
            [loading]="busy()"
            [instructionText]="instr()"
            (submitMfaCode)="onCode($event)">
          </txb-enter-mfa-code-form>
        </ng-container>
      </div>
    </div>
  `
})
export class TxbMfaStepUpDialogComponent implements OnInit {
  constructor(@Optional() @Inject(DIALOG_DATA) public data: StepUpDialogData | null, @Optional() private ref?: DialogRef<unknown>) {}
  private transport = inject(TXB_STEP_UP_TRANSPORT);

  // inputs via dialog data
  actionType: TxbMfaActionType = 'transaction';
  actionToken = '';

  // state
  mode = signal<'select' | 'code'>('select');
  busy = signal(false);
  selectedMethod = signal<string | null>(null);
  options = signal<{ label: string; value: string }[]>([]);
  instr = signal('Please enter the verification code');

  async ngOnInit() {
    this.actionType = (this.data?.actionType as TxbMfaActionType) ?? 'transaction';
    this.actionToken = this.data?.actionToken ?? '';
    try {
      const opaqueSid = sessionStorage.getItem('opaque_sid') || undefined;
      await this.transport.initialize(this.actionToken, opaqueSid);

      const methods = (await (this.transport as any).listMethods?.()) ?? [
        { label: 'Text to ***-***-1234', value: 'SMS' },
        { label: 'Voice to ***-***-1234', value: 'VOICE' }
      ];
      this.options.set(methods);
    } catch (e) {
      this.ref?.close({ success: false, reason: 'init-failed', error: e });
    }
  }

  async onSelect(ev: TxbSelectMfaMethodPayload) {
    if (!ev?.method) return;
    this.busy.set(true);
    try {
      this.selectedMethod.set(ev.method);
      await this.transport.sendCode(ev.method);
      this.instr.set(
        ev.method === 'SMS' ? 'Enter the 6-digit code sent via text' :
        ev.method === 'VOICE' ? 'Enter the 6-digit code you received by phone' :
        'Enter the verification code'
      );
      this.mode.set('code');
    } catch (e) {
      this.ref?.close({ success: false, reason: 'send-failed', error: e });
    } finally {
      this.busy.set(false);
    }
  }

  async onCode(ev: TxbEnterMfaCodePayload) {
    if (!ev?.code) return;
    this.busy.set(true);
    try {
      const ok = await this.transport.verifyCode(ev.code);
      if (!ok) {
        this.busy.set(false);
        return;
      }
      const freshActionToken = sessionStorage.getItem('mfa_verified_action_token');
      if (!freshActionToken) {
        const token = await this.transport.generateActionToken(this.actionType);
        this.ref?.close({ success: true, actionToken: token });
      } else {
        this.ref?.close({ success: true, actionToken: freshActionToken });
      }
    } catch (e) {
      this.ref?.close({ success: false, reason: 'verify-failed', error: e });
    }
  }
}


