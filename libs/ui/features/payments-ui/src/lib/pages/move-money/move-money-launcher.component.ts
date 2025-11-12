import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DynamicDialogModule } from 'primeng/dynamicdialog';
import { TxbAccountCardComponent } from '@trexis/ui-sdk';
import { inject } from '@angular/core';
import { UI_DIALOG } from '@trexis/ui-dialog-sdk';
import { MoveMoneyFlowComponent } from './move-money-flow.component';
import { MoveMoneyStepperHeaderComponent } from './move-money-stepper-header.component';
import { MoveMoneyFlowService } from './move-money-flow.service';

@Component({
  selector: 'txb-move-money-launcher',
  standalone: true,
  imports: [CommonModule, DynamicDialogModule, TxbAccountCardComponent],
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
export class MoveMoneyLauncherComponent {
  railBgClass = 'bg-card-rail';
  private dialog = inject(UI_DIALOG);

  open() {
    this.dialog.open({
      content: MoveMoneyFlowComponent,
        headerComponent: MoveMoneyStepperHeaderComponent,
        providers: [MoveMoneyFlowService],
      modal: true,
      dismissableMask: false,
      closable: false,
      showHeader: false,
      appendTo: 'body',
      baseZIndex: 10000,
      styleClass: [
        'w-screen', 'h-[100dvh]', 'max-w-screen', 'max-h-[100dvh]',
        'md:w-3/4', 'w-[1024px]', 'h-[940px]', 'h-[90vh]',
        'sm:w-[90vw]', 'lg:w-[420px]',
        'm-0', 'rounded-none', 'border-none', 'shadow-none', 'bg-transparent',
        'flex', 'flex-col'
      ],
      contentStyle: { padding: 0, height: '100%' }
    });
  }
}
