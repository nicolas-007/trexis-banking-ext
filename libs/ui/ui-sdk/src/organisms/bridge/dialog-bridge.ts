import { InjectionToken, Type, inject, importProvidersFrom, EnvironmentProviders, makeEnvironmentProviders } from '@angular/core';
import { DialogModule, Dialog, DialogRef, DialogConfig, DIALOG_DATA } from '@angular/cdk/dialog';
import { Observable } from 'rxjs';

export interface TxbDialogOpenOptions {
  data?: unknown;
  width?: string;
  height?: string;
  ariaLabel?: string;
  /** Optional Tailwind/CSS classes for the panel element */
  panelClass?: string | string[];
  /** Optional Tailwind/CSS classes for the backdrop */
  backdropClass?: string | string[];
  /** Whether clicking the backdrop closes the dialog (default true) */
  closeOnBackdrop?: boolean;
}

export interface TxbDialogRefLike<T = unknown> {
  close(result?: T): void;
  closed: Observable<T | undefined>;
}

export type TxbDialogOpenFn = <C>(
  component: Type<C>,
  opts?: TxbDialogOpenOptions
) => TxbDialogRefLike;

export const TXB_DIALOG_OPEN = new InjectionToken<TxbDialogOpenFn>('TXB_DIALOG_OPEN');

/** Provide once at app bootstrap (host & MFEs can share). */
export function provideTxbDialogBridge(): EnvironmentProviders {
  return makeEnvironmentProviders([
    importProvidersFrom(DialogModule),
    {
      provide: TXB_DIALOG_OPEN,
      useFactory: () => {
        const dialog = inject(Dialog);
        return (component: Type<unknown>, opts?: TxbDialogOpenOptions) => {
          const cfg: DialogConfig<unknown, DialogRef<unknown>> = {
            data: opts?.data,
            width: opts?.width,
            height: opts?.height,
            ariaLabel: opts?.ariaLabel,
            panelClass: opts?.panelClass,
            backdropClass: opts?.backdropClass,
            disableClose: opts?.closeOnBackdrop === false, // invert
          } as any;
          const ref = dialog.open(component as any, cfg as any) as DialogRef<unknown>;
          return {
            close: (r?: unknown) => ref.close(r),
            closed: ref.closed,
          } satisfies TxbDialogRefLike;
        };
      },
    },
  ]);
}


