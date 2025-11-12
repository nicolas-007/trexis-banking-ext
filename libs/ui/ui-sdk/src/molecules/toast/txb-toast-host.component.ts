import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, ViewEncapsulation } from '@angular/core';
import { ToastModule } from 'primeng/toast';
import { TXB_TOAST_CONFIG, TxbToastConfig } from './toast.providers';

/**
 * Usage (example):
 *
 * 1) Place the host once near the root template (e.g., AppComponent):
 *    <txb-toast-host />
 *
 * 2) Use the toast service anywhere to show messages. To attach a Details link
 *    that opens the error-details dialog, wire an action like below.
 *
 *    import { inject } from '@angular/core';
 *    import { DialogService } from 'primeng/dynamicdialog';
 *    import { TxbToastService, TxbDynamicDialogComponent, TxbErrorDetailsComponent, TxbErrorDetail } from '@trexis/ui-sdk';
 *
 *    export class ExampleComponent {
 *      private toast = inject(TxbToastService);
 *      private dialogs = inject(DialogService);
 *
 *      showApiError(err: any) {
 *        const title = err?.message || 'An unexpected error occurred';
 *        const details: TxbErrorDetail[] = [
 *          { label: 'Error Details', content: [err?.detail ?? '—'] },
 *          ...(err?.correlationId ? [{ label: 'Correlation ID', content: err.correlationId }] : []),
 *          ...(err?.code ? [{ label: 'Error ID', content: err.code }] : [])
 *        ];
 *
 *        this.toast.error(title, {
 *          link: {
 *            label: 'Details',
 *            action: () => this.dialogs.open(TxbDynamicDialogComponent, {
 *              data: { component: TxbErrorDetailsComponent, title, details },
 *              modal: true, dismissableMask: true, showHeader: false, closable: false,
 *              appendTo: 'body', baseZIndex: 11000,
 *              styleClass: ['w-screen','h-[100dvh]','max-w-screen','max-h-[100dvh]','sm:w-[640px]','sm:h-auto','m-0','rounded-none','border-none','shadow-none','bg-transparent','flex','flex-col'].join(' '),
 *              contentStyle: { padding: 0, height: '100%' }
 *            })
 *          }
 *        });
 *      }
 *
 *      showSuccess(message: string) {
 *        this.toast.success(message || 'Operation completed.');
 *      }
 *
 *      showInfo(message: string) {
 *        this.toast.info(message || 'Heads up: something you should know.');
 *      }
 *    }
 */

@Component({
  selector: 'txb-toast-host',
  standalone: true,
  imports: [CommonModule, ToastModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `

   <p-toast
      [key]="cfg.key ?? 'txb'"
      [position]="cfg.position ?? 'top-center'"
      [baseZIndex]="cfg.baseZIndex ?? 10000"
      [styleClass]="'w-[800px] p-3'"
      [breakpoints]="{ '960px': { width: '92vw' }, '640px': { width: '96vw' }, '480px': { width: '98vw' } }"
    >
      <ng-template pTemplate="message" let-msg>
        <div
          class="pointer-events-auto flex items-center gap-2.5 p-3 w-full"
          role="alert"
          aria-live="assertive"
        >
          <div class="w-5 h-5 grid place-items-center flex-none" aria-hidden="true">
            <ng-container [ngSwitch]="msg.severity">
              <img *ngSwitchCase="'error'" class="w-5 h-5" [src]="statusErrorSrc() || undefined" alt="" aria-hidden="true" />
              <img *ngSwitchCase="'success'" class="w-5 h-5" [src]="statusSuccessSrc() || undefined" alt="" aria-hidden="true" />
              <img *ngSwitchCase="'info'" class="w-5 h-5" [src]="statusInfoSrc() || undefined" alt="" aria-hidden="true" />
              <i *ngSwitchDefault [ngClass]="iconClass(msg)" class="text-base"></i>
            </ng-container>
          </div>

          <div class="flex-1">
            <p class="text-sm">
              <span [innerHTML]="msg.detail"></span>
              <a *ngIf="msg.data?.link"
                 href=""
                 class="ml-1 underline hover:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                 (click)="onLink($event, msg)">{{ msg.data.link.label || 'Details' }}</a>
            </p>
          </div>
        </div>
      </ng-template>
    </p-toast> 
  `
})
export class TxbToastHostComponent {
  constructor(@Inject(TXB_TOAST_CONFIG) public cfg: TxbToastConfig) {}

  iconClass(msg: any) {
    switch (msg.severity) {
      case 'error':   return 'pi pi-times-circle';
      case 'success': return 'pi pi-check-circle';
      case 'info':    return 'pi pi-info-circle';
      default:        return 'pi pi-bell';
    }
  }

  onLink(ev: Event, msg: any) {
    ev.preventDefault();
    msg.data?.link?.action?.(msg);
  }

  close(_msg: any) {
    // PrimeNG handles close internally; button kept for a11y.
  }

  // Convert CSS var url("data:image...") to plain src string
  statusErrorSrc(): string | null {
    return this.getVarSrc('--ds-icon-status-error');
  }

  statusInfoSrc(): string | null {
    return this.getVarSrc('--ds-icon-status-info');
  }

  statusSuccessSrc(): string | null {
    return this.getVarSrc('--ds-icon-status-success');
  }

  private getVarSrc(varName: string): string | null {
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
      if (!v) return null;
      if (v.startsWith('url(')) {
        let s = v.slice(4, -1).trim(); // remove url( ... )
        if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith('\'') && s.endsWith('\''))) {
          s = s.slice(1, -1);
        }
        return s;
      }
      return v;
    } catch {
      return null;
    }
  }
}


