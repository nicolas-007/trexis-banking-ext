import { Provider, Type, inject } from '@angular/core';
import { TXB_MFA_STEP_UP_DIALOG_OPTIONS, TXB_MFA_STEP_UP_DIALOG_COMPONENT, TxbMfaDialogOverrides, TXB_OPEN_DIALOG, TxbOpenDialogFn } from '@trexis/platform-foundation-mfa-sdk';
import { TXB_DIALOG_OPEN, TxbCdkDialogComponent } from '@trexis/ui-sdk';
import { TxbMfaStepUpDialogComponent } from '../pages/mfa-step-up-dialog/mfa-step-up-dialog.component';

/**
 * Provides the MFA Step-Up dialog component to the foundation MFA SDK.
 * Call this from your app config alongside provideTxbMfaStepUp().
 */
export function provideMfaStepUpDialog(): Provider[] {
  return [
    { provide: TXB_MFA_STEP_UP_DIALOG_COMPONENT, useValue: TxbMfaStepUpDialogComponent as Type<unknown> },
    {
      provide: TXB_OPEN_DIALOG,
      useFactory: (): TxbOpenDialogFn => {
        const open = inject(TXB_DIALOG_OPEN);
        return (component, opts) => open(TxbCdkDialogComponent, {
          data: { component, props: opts?.data ?? {} },
          width: opts?.width,
          height: opts?.height,
          ariaLabel: opts?.ariaLabel,
          panelClass: opts?.panelClass,
          backdropClass: opts?.backdropClass,
          closeOnBackdrop: opts?.closeOnBackdrop
        });
      }
    }
  ];
}

/**
 * Same as provideMfaStepUpDialog, with additional dialog UI overrides.
 */
export function provideMfaStepUpDialogWithOptions(overrides: TxbMfaDialogOverrides): Provider[] {
  return [
    ...provideMfaStepUpDialog(),
    { provide: TXB_MFA_STEP_UP_DIALOG_OPTIONS, useValue: overrides }
  ];
}


