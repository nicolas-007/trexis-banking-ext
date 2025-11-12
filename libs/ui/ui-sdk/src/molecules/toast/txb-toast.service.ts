import { Inject, Injectable, inject } from '@angular/core';
import { TXB_TOAST_CONFIG, TxbToastConfig } from '@trexis/ui-toast-sdk';
import { UI_TOAST } from '@trexis/ui-toast-sdk';

type ToastLink = { label?: string; action?: (msg: any) => void };

@Injectable({ providedIn: 'root' })
export class TxbToastService {
  private key: string;
  private uiToast = inject(UI_TOAST);

  constructor(
    @Inject(TXB_TOAST_CONFIG) cfg: TxbToastConfig
  ) {
    this.key = cfg.key ?? 'txb';
  }

  error(detail: string, opts?: { link?: ToastLink; life?: number; sticky?: boolean }) {
    this.uiToast.add({
      key: this.key,
      severity: 'error',
      summary: 'Error',
      detail,
      life: opts?.sticky ? undefined : (opts?.life ?? 40000),
      sticky: !!opts?.sticky,
      data: opts?.link ? { link: opts.link } : undefined
    });
  }

  success(detail: string, opts?: { link?: ToastLink; life?: number; sticky?: boolean }) {
    this.uiToast.add({
      key: this.key,
      severity: 'success',
      summary: 'Success',
      detail,
      life: opts?.sticky ? undefined : (opts?.life ?? 4500),
      sticky: !!opts?.sticky,
      data: opts?.link ? { link: opts.link } : undefined
    });
  }

  info(detail: string, opts?: { link?: ToastLink; life?: number; sticky?: boolean }) {
    this.uiToast.add({
      key: this.key,
      severity: 'info',
      summary: 'Info',
      detail,
      life: opts?.sticky ? undefined : (opts?.life ?? 5000),
      sticky: !!opts?.sticky,
      data: opts?.link ? { link: opts.link } : undefined
    });
  }

  clearAll() {
    this.uiToast.clear(this.key);
  }
}


