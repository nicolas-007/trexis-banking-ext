import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Optional, computed, inject } from '@angular/core';
import { DialogRef } from '@angular/cdk/dialog';
import { MoveMoneyCancelConfirmComponent } from './move-money-cancel-confirm.component';
import { TxbHorizontalStepperWPureComponent, TxbCdkDialogComponent, TXB_DIALOG_OPEN } from '@trexis/ui-sdk';
import { MoveMoneyFlowService } from './move-money-flow.service';

@Component({
  selector: 'txb-move-money-stepper-header',
  standalone: true,
  imports: [CommonModule, TxbHorizontalStepperWPureComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-container *ngIf="flow.showStepper()">
      <div class="bg-brand-600 text-text-inverse pt-4 pb-8 px-4 p-6">
        <txb-horizontal-stepper-w-pure
          [steps]="steps()"
          [titlePre]="flow.titleParts().pre"
          [titleStrong]="flow.titleParts().strong"
          [titlePost]="flow.titleParts().post"
          [subSegments]="subSegments()"
          [showClose]="true"
          (closeClick)="onCloseClick()"
          (stepClick)="onStepClick($event.id)"
          (subStepClick)="onSubStepClick($event)"
        />
      </div>
    </ng-container>
  `,
})
export class MoveMoneyStepperHeaderComponent {
  constructor(public flow: MoveMoneyFlowService, @Optional() private parentRef?: DialogRef<any>) {}
  private openDialog = inject(TXB_DIALOG_OPEN);

  // Use a computed signal so template tracks dependencies (amountPreview, to/from, current/mode)
  steps = computed(() => {
    const i = this.flow.mode() === 'confirm' ? 3 : this.flow.current();
    return [
      { id: 1, label: 'To',     isCompleted: i > 0, isActive: i === 0, sublabel: this.toTypeSubLabel() },
      { id: 2, label: 'From',   isCompleted: i > 1, isActive: i === 1, sublabel: this.flow.fromPreview() },
      { id: 3, label: 'Amount', isCompleted: i > 2, isActive: i === 2, sublabel: this.flow.amountPreview() },
      { id: 4, label: 'Date',   isCompleted: i > 3, isActive: i === 3, sublabel: this.flow.datePreview() }
    ];
  });

  // Conditionally show dots for external or manual flows
  subSegments = computed(() => {
    const mode = this.flow.manualMode?.();
    const step = Number(this.flow.manualStep?.() || 0);
    const to = this.flow.selectedToAccount?.();
    const from = this.flow.selectedFromAccount?.();

    const toLocation = String(to?.location || '').toLowerCase();
    const fromLocation = String(from?.location || '').toLowerCase();

    // Manual "Send to Person/Org": 3 dots (type/category, name, routing) between 1→2
    // Show if currently in manual flow OR if a manual account was selected
    const isManualTo = toLocation === 'manual' || mode === 'to-manual';
    if (isManualTo) {
      // If flow completed (mode back to none but manual account selected), show all 3 filled
      const active = mode === 'to-manual' ? Math.max(0, Math.min(3, step)) : 3;
      return [{ start: 1, count: 3, active }];
    }

    // External TO account: 1 dot between 1→2 (for type/category gate)
    const toIsExternal = toLocation === 'external';
    if (toIsExternal || mode === 'to-type') {
      // Show 1 dot, filled if gate completed or metadata exists
      const active = (mode === 'to-type') ? 0 : 1;
      return [{ start: 1, count: 1, active }];
    }

    // Inbound ACH Transfer from Linked External Account: 1 dot between 2→3
    const fromIsExternal = fromLocation === 'external';
    if (fromIsExternal || mode === 'from-type') {
      // Show 1 dot, filled if gate completed or metadata exists
      const active = (mode === 'from-type') ? 0 : 1;
      return [{ start: 2, count: 1, active }];
    }

    // Default: no dots
    return [];
  });

  private toTypeSubLabel(): string {
    const acc: any = this.flow.selectedToAccount();
    if (!acc) return '';
    const typeRaw = acc?.externalAccountType || acc?.accountType || acc?.productType || '';
    const type = String(typeRaw || '').toUpperCase();
    if (type) return type[0] + type.slice(1).toLowerCase();
    // fallback to preview if no type available
    return this.flow.toPreview();
  }

  onStepClick(stepId: number) {
    const idx = stepId - 1;
    // Allow step clicks from both wizard and confirm modes
    if (this.flow.mode() === 'wizard') {
      this.flow.jump(idx);
    } else if (this.flow.mode() === 'confirm') {
      // Navigate back from confirm to the clicked step
      this.flow.resetAfterEdit(idx);
    }
  }

  onCloseClick() {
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

    const ref = this.openDialog(TxbCdkDialogComponent, {
      data: {
        component: MoveMoneyCancelConfirmComponent,
        props: { accountLabel: this.flow.toPreview?.() || '', iconUrl: '/assets/trexis/icons/bank.svg' }
      },
      width,
      height,
      ariaLabel: 'Cancel transfer',
      panelClass,
      backdropClass: ['cdk-overlay-dark-backdrop', 'bg-black/50'],
      closeOnBackdrop: false
    });
    ref.closed.subscribe((confirmed) => {
      if (confirmed && this.parentRef) {
        this.parentRef.close({ cancelled: true });
      }
    });
  }

  onSubStepClick(e: { start: number; index: number }) {
    const mode = this.flow.manualMode?.();
    
    // Handle manual TO flow (3 dots between 1→2)
    if (e?.start === 1 && mode === 'to-manual') {
      this.flow.manualMode.set('to-manual');
      this.flow.manualStep.set(Math.max(1, Math.min(3, e.index)) as any);
    }
    
    // Handle type/category gates (1 dot, either 1→2 for TO or 2→3 for FROM)
    if (e?.start === 1 && mode === 'to-type') {
      // Already in gate, clicking dot does nothing (or could re-open picker)
    }
    if (e?.start === 2 && mode === 'from-type') {
      // Already in gate, clicking dot does nothing (or could re-open picker)
    }
  }
}


