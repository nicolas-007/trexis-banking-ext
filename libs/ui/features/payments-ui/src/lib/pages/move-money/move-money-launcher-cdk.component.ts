import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TxbAccountCardComponent, TxbCdkDialogComponent, TXB_DIALOG_OPEN } from '@trexis/ui-sdk';
import { MoveMoneyFlowComponent } from './move-money-flow.component';
import { MoveMoneyStepperHeaderComponent } from './move-money-stepper-header.component';
import { MoveMoneyFlowService } from './move-money-flow.service';

@Component({
  selector: 'txb-move-money-launcher-cdk',
  standalone: true,
  imports: [CommonModule, TxbAccountCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <txb-account-card
      [variant]="'cta'"
      [railClass]="railBgClass"
      [ctaTitle]="'Make a New Payment'"
      [ctaIconClass]="'/assets/trexis/icons/move-money-bold.svg'"
      (selected)="open()"
    ></txb-account-card>
  `
})
export class MoveMoneyLauncherCdkComponent {
  railBgClass = 'bg-card-rail';
  private openDialog = inject(TXB_DIALOG_OPEN);

  open() {
    const isDesktop = typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches;
    const width = isDesktop ? '1024px' : '100vw';
    const height = isDesktop ? '90vh' : '100dvh';
    const panelClass = [
      isDesktop ? 'w-[1024px]' : 'w-screen',
      isDesktop ? 'h-[90vh]' : 'h-[100dvh]',
      'max-w-screen', 'max-h-[100dvh]',
      'm-0', 'rounded-none', 'border-none', 'shadow-none', 'bg-transparent',
      'flex', 'flex-col'
    ];

    this.openDialog(TxbCdkDialogComponent, {
      data: {
        component: MoveMoneyFlowComponent,
        headerComponent: MoveMoneyStepperHeaderComponent,
        providers: [MoveMoneyFlowService],
        props: {}
      },
      width,
      height,
      ariaLabel: 'Move money',
      panelClass,
      backdropClass: ['cdk-overlay-dark-backdrop', 'bg-black/50'],
      closeOnBackdrop: false
    });
  }
}


