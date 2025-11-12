import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Provider } from '@angular/core';
import { TxbAccountCardComponent, TxbDialogPrimeComponent, TxbPrimeDialogRef } from '@trexis/ui-sdk';
import { MoveMoneyFlowComponent } from './move-money-flow.component';
import { MoveMoneyFlowService } from './move-money-flow.service';
import { DynamicDialogRef } from 'primeng/dynamicdialog';

@Component({
  selector: 'txb-move-money-launcher-prime',
  standalone: true,
  imports: [CommonModule, TxbAccountCardComponent, TxbDialogPrimeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <txb-account-card
      [variant]="'cta'"
      [railClass]="railBgClass"
      [ctaTitle]="'Make a New Payment'"
      [ctaIconClass]="'/assets/trexis/icons/move-money-bold.svg'"
      (selected)="open()"
    ></txb-account-card>

    <txb-dialog-prime
      [(visible)]="show"
      [component]="FlowComponent"
      [providers]="providers"
      [modal]="true"
      [dismissableMask]="false"
      [showHeader]="false"
      [closable]="false"
      [appendTo]="'body'"
      [baseZIndex]="10000"
      [styleClass]="dialogClass"
      [contentStyle]="{ padding: 0, height: '100%' }"
      (closed)="onClosed($event)"
    >
    </txb-dialog-prime>
  `
})
export class MoveMoneyLauncherPrimeComponent {
  railBgClass = 'bg-card-rail';
  show = false;

  readonly FlowComponent = MoveMoneyFlowComponent;

  // Bridge primeng DynamicDialogRef to our lightweight TxbPrimeDialogRef so
  // existing flow components that inject DynamicDialogRef can still call close().
  readonly providers: Provider[] = [
    MoveMoneyFlowService,
    { provide: DynamicDialogRef, useExisting: TxbPrimeDialogRef }
  ];

  get dialogClass(): string {
    return [
      'w-screen', 'h-[100dvh]', 'max-w-screen', 'max-h-[100dvh]',
      'md:w-3/4', 'w-[1024px]', 'h-[940px]', 'h-[90vh]',
      'sm:w-[90vw]', 'lg:w-[420px]',
      'm-0', 'rounded-none', 'border-none', 'shadow-none', 'bg-transparent',
      'flex', 'flex-col'
    ].join(' ');
  }

  open() {
    this.show = true;
  }

  onClosed(_: unknown) {
    // no-op, placeholder for payload handling if needed
  }
}


