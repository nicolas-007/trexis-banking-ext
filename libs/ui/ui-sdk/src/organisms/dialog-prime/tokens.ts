import { InjectionToken } from '@angular/core';

/** Inject this in a child rendered inside <txb-dialog-prime> to access the data object. */
export const TXB_PRIME_DIALOG_DATA = new InjectionToken<unknown>('TXB_PRIME_DIALOG_DATA');

/** Minimal ref passed to children so they can close the dialog programmatically. */
export class TxbPrimeDialogRef<T = unknown> {
  constructor(private _requestClose: (result?: T) => void) {}
  close(result?: T) { this._requestClose(result); }
}


