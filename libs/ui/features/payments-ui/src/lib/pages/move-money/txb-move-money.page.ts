import { Component, ViewEncapsulation } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TxbButtonComponent, TxbErrorDetailsComponent, TxbErrorDetail, TxbToastService } from '@trexis/ui-sdk';
import { inject } from '@angular/core';
import { UI_DIALOG } from '@trexis/ui-dialog-sdk';
import { MoveMoneyLauncherComponent } from './move-money-launcher.component';
import { MoveMoneyLauncherCdkComponent } from './move-money-launcher-cdk.component';

@Component({
  standalone: true,
  selector: 'txb-move-money-landing-page',
  imports: [
    CommonModule,
    MoveMoneyLauncherCdkComponent
  ],
  encapsulation: ViewEncapsulation.None,
  template: `
    <div class="flex flex-col items-center min-h-screen">
      <div class="h-full py-5 grid grid-cols-1 justify-items-center content-center">
        <txb-move-money-launcher-cdk></txb-move-money-launcher-cdk>
        <!-- <txb-button
            (clicked)="info()"
            [useTailwindSkin]="true"
            [size]="'large'"
            [label]="'Toast'"
          ></txb-button>
          <txb-button
            (clicked)="save()"
            [useTailwindSkin]="true"
            [size]="'large'"
            [label]="'Toast'"
          ></txb-button>

        <txb-button
            class="mt-4"
            (clicked)="simulateApiError()"
            [useTailwindSkin]="true"
            [size]="'large'"
            [label]="'Simulate API Error'"
          ></txb-button> -->
      </div>
    </div>
  `,
})
export class TxbMoveMoneyPageComponent {
  private dialog = inject(UI_DIALOG);
  private toast = inject(TxbToastService);


  save() {
    this.toast.success('Transfer submitted.');
  }
  
  error() {
    this.toast.error('The system has submitted an invalid request.');
  }
  
  info() {
    this.toast.info('We saved your draft.');
  }

  private openErrorDialog() {
    const title = 'The system has submitted an invalid request';
    const details: TxbErrorDetail[] = [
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

    this.dialog.open({
      content: TxbErrorDetailsComponent,
      data: { title, details },
      modal: true,
      dismissableMask: true,
      showHeader: false,
      closable: false,
      appendTo: 'body',
      baseZIndex: 11000,
      styleClass: [
        'w-screen','h-[100dvh]','max-w-screen','max-h-[100dvh]',
        'sm:w-[640px]','sm:h-auto',
        'm-0','rounded-none','border-none','shadow-none','bg-transparent',
        'flex','flex-col'
      ],
      contentStyle: { padding: 0, height: '100%' }
    });
  }

  // Example of passing a real-ish error structure through the toast service
  simulateApiError() {
    const apiError = {
      message: 'Payment failed: ACH limit exceeded',
      correlationId: 'CORR-' + Math.random().toString(36).slice(2, 10).toUpperCase(),
      code: 'ACH_LIMIT_EXCEEDED',
      detail: 'Daily ACH limit exceeded for account …9534.',
      hints: [
        'Try a smaller amount or schedule for a later date.',
        'Contact support if the issue persists.'
      ]
    };

    this.handleServiceError(apiError);
  }

  private handleServiceError(err: { message: string; correlationId?: string; code?: string; detail?: string; hints?: string[] }) {
    const title = err.message || 'An unexpected error occurred';
    const details: TxbErrorDetail[] = [];

    const lines: string[] = [];
    if (err.detail) lines.push(err.detail);
    if (err.hints && err.hints.length) lines.push(...err.hints);
    if (lines.length) {
      details.push({ label: 'Error Details', content: lines });
    }
    if (err.correlationId) {
      details.push({ label: 'Correlation ID', content: err.correlationId });
    }
    if (err.code) {
      details.push({ label: 'Error ID', content: err.code });
    }

    this.toast.error(title);
  }

  private openErrorDialogPayload(payload: { title: string; details: TxbErrorDetail[] }) {
    this.dialog.open({
      content: TxbErrorDetailsComponent,
      data: { title: payload.title, details: payload.details },
      modal: true,
      dismissableMask: true,
      showHeader: false,
      closable: false,
      appendTo: 'body',
      baseZIndex: 11000,
      styleClass: [
        'w-screen','h-[100dvh]','max-w-screen','max-h-[100dvh]',
        'sm:w-[640px]','sm:h-auto',
        'm-0','rounded-none','border-none','shadow-none','bg-transparent',
        'flex','flex-col'
      ],
      contentStyle: { padding: 0, height: '100%' }
    });
  }
}
