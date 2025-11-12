import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';
import { DynamicDialogConfig, DynamicDialogRef } from 'primeng/dynamicdialog';

export type TxbErrorContent = string | string[];

export interface TxbErrorDetail {
  label: string;
  content: TxbErrorContent;
}

@Component({
  selector: 'txb-error-details',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full h-full' },
  template: `
    <!-- Full-bleed panel sized by the dialog container -->
    <div class="w-full h-full flex flex-col justify-between bg-surface-50" role="dialog" aria-modal="true">
      <!-- Header / alert band -->
      <div class="w-full flex flex-col">
        <div class="h-11 bg-error-600" aria-hidden="true"></div>

        <div class="flex items-center justify-center gap-5 pt-3 pb-6 px-4 bg-error-600 shadow-[0px_4px_10px_#00000026]"
             role="alert" aria-live="assertive">
          <img class="w-9 h-[34px]" [src]="statusErrorSrc() || undefined" alt="" aria-hidden="true" />
          <p class="text-[22px] leading-[24.2px] text-text-inverse text-center">
            {{ title }}
          </p>
        </div>
      </div>

      <!-- Body -->
      <section class="flex flex-col gap-3.5 p-4 w-full" aria-label="Error information">
        <div *ngFor="let detail of details; let i = index" class="flex flex-col gap-2 w-full">
          <div class="flex items-center w-full">
            <h2 class="text-base text-text-primary font-medium">{{ detail.label }}</h2>
          </div>

          <!-- First block as paragraph, others as simple div matching original intent -->
          <ng-container *ngIf="i === 0; else otherBlock">
            <p class="text-base text-text-secondary">
              <ng-container *ngIf="isArray(detail.content); else plainText">
                <ng-container *ngFor="let line of detail.content; let li = index">
                  {{ line }}<br *ngIf="li < detail.content.length - 1">
                </ng-container>
              </ng-container>
              <ng-template #plainText>{{ detail.content }}</ng-template>
            </p>
          </ng-container>

          <ng-template #otherBlock>
            <div class="text-base text-text-secondary">
              <ng-container *ngIf="isArray(detail.content); else plain2">
                <ng-container *ngFor="let line of detail.content; let li = index">
                  {{ line }}<br *ngIf="li < detail.content.length - 1">
                </ng-container>
              </ng-container>
              <ng-template #plain2>{{ detail.content }}</ng-template>
            </div>
          </ng-template>
        </div>
      </section>

      <!-- Footer -->
      <div class="w-full grid place-items-center my-8">
        <button type="button"
                class="h-[47px] w-[358px] max-w-[92%] flex items-center justify-center gap-2.5 px-5 py-3.5 bg-accent-500 hover:bg-accent-600 text-text-inverse rounded"
                (click)="close()"
                aria-label="Close error dialog">
          Close
        </button>
      </div>
    </div>
  `
})
export class TxbErrorDetailsComponent {
  /** Title shown in the red header band */
  @Input() title = 'The system has submitted an invalid request';

  /** List of labeled detail blocks */
  @Input() details: TxbErrorDetail[] = [
    {
      label: 'Error Details',
      content: [
        'Bacon ipsum dolor amet pancetta bresaola cow tongue porchetta doner ribeye fatback kielbasa chislic meatloaf shoulder ball tip.',
        'Pork loin turkey ribeye alcatra chuck jerky.',
        'Tail bresaola shank, pork shankle cow corned beef beef ribs prosciutto salami chislic pancetta meatball pastrami.',
        'Landjaeger beef ribs capicola, pastrami ribeye burgdoggen chuck ball tip hamburger.'
      ]
    },
    { label: 'Correlation ID', content: 'GZ6X2X2E3WRBXTI5C57MPFZUHVAU6IIQ' },
    { label: 'Error ID',        content: '5001' }
  ];

  constructor(
    public ref: DynamicDialogRef,
    public config: DynamicDialogConfig
  ) {
    // Allow overriding via DynamicDialogConfig.data
    const data: any = this.config?.data || {};
    if (typeof data.title === 'string' && data.title.length) this.title = data.title;
    if (Array.isArray(data.details)) this.details = data.details;
  }

  isArray(v: unknown): v is string[] {
    return Array.isArray(v);
  }

  close() {
    this.ref?.close();
  }

  statusErrorSrc(): string | null {
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-icon-status-error').trim();
      if (!v) return null;
      if (v.startsWith('url(')) {
        let s = v.slice(4, -1).trim();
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


