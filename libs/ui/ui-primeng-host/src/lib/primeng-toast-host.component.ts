import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Inject, ViewEncapsulation } from '@angular/core';
import { ToastModule } from 'primeng/toast';
import { TXB_TOAST_CONFIG, TxbToastConfig } from '@trexis/ui-toast-sdk';

@Component({
  selector: 'txb-primeng-toast-host',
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
        <div class="pointer-events-auto flex items-center gap-2.5 p-3 w-full" role="alert" aria-live="assertive">
          <div class="w-5 h-5 grid place-items-center flex-none" aria-hidden="true">
            <i [ngClass]="iconClass(msg)" class="text-base"></i>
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
export class PrimengToastHostComponent {
  constructor(@Inject(TXB_TOAST_CONFIG) public cfg: TxbToastConfig) {}

  iconClass(msg: any) {
    switch (msg.severity) {
      case 'error':   return 'pi pi-times-circle';
      case 'success': return 'pi pi-check-circle';
      case 'info':    return 'pi pi-info-circle';
      case 'warn':    return 'pi pi-exclamation-triangle';
      default:        return 'pi pi-bell';
    }
  }

  onLink(ev: Event, msg: any) {
    ev.preventDefault();
    msg.data?.link?.action?.(msg);
  }
}


