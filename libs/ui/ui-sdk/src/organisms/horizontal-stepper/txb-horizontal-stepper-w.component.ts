import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation, OnChanges, SimpleChanges } from '@angular/core';
import { StepperModule } from 'primeng/stepper';

export interface TxbStep {
  id: number;
  label: string;
  sublabel?: string;
  isActive?: boolean;
  isCompleted?: boolean;
}

@Component({
  selector: 'txb-horizontal-stepper-w',
  standalone: true,
  imports: [CommonModule, StepperModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.None,
  host: { class: 'block' },
  styles: [
    `
      .p-step-header {
        flex-direction: column;
      }

      /* Number chips — base */
      txb-horizontal-stepper-w .p-step-number {
        width: 40px !important;
        height: 40px !important;
        border-radius: 9999px !important;
        display: flex !important;
        align-items: center !important;
        justify-content: center !important;
        border: none !important;
        background: var(--ds-gray-300) !important; /* inactive */
        color: var(--ds-brand-600) !important;
        font-weight: 600 !important;
        font-size: 14px !important;
      }

      /* Active step */
      txb-horizontal-stepper-w .p-step-active .p-step-number {
        background: var(--ds-accent-500) !important;
        color: var(--ds-text-inverse) !important;
      }

      /* Completed step */
      txb-horizontal-stepper-w .p-step[data-p-completed="true"] .p-step-number {
        background: var(--ds-accent-500) !important;
        color: var(--ds-text-inverse) !important;
      }

      /* Connector line */
      txb-horizontal-stepper-w .p-stepper-separator,
      txb-horizontal-stepper-w .p-step-separator {
        background-color: var(--ds-gray-300) !important;
        height: 2px !important;
        opacity: 1 !important;
      }
    `,
  ],
  template: `
    <div class="bg-brand-600 relative flex flex-col items-center gap-5 px-4 py-3 text-text-inverse" role="main">
      <button *ngIf="showClose" class="absolute right-3 top-3 text-white/80 hover:opacity-90" (click)="closeClick.emit()">
        <i class="pi pi-times text-xl"></i>
      </button>
      <!-- Title -->
      <h1 class="w-[270px] text-[22px] leading-[24.2px] text-center font-normal">
        <span>{{ titlePre }}</span>
        <span class="font-bold">{{ titleStrong }}</span>
        <span>{{ titlePost }}</span>
      </h1>

      <!-- Stepper + overlay for dots -->
      <div class="relative w-full">
        <!-- Dotted overlay between steps (pointer-events none, purely decorative) -->
        <div *ngIf="dotLeftPercents.length"
             class="pointer-events-none absolute left-0 right-0"
             [style.top.px]="dotTopOffset"
             aria-hidden="true">
          <div class="relative h-0">
            <ng-container *ngFor="let left of dotLeftPercents">
              <span class="absolute -translate-x-1/2 rounded-full bg-white"
                    [style.left.%]="left"
                    [style.width.px]="dotSize"
                    [style.height.px]="dotSize"></span>
            </ng-container>
          </div>
        </div>

        <!-- PrimeNG Stepper -->
        <p-stepper [(value)]="selected" (valueChange)="onStepperChange($event)" class="w-full">
          <p-step-list>
            <p-step *ngFor="let step of steps; let i = index" [value]="i + 1" [attr.data-p-completed]="step.isCompleted">
              <span class="flex flex-col items-center text-center cursor-pointer select-none">
                <span class="text-xs text-text-inverse" [class.font-bold]="step.isActive">{{ step.label }}</span>
                <span *ngIf="step.sublabel" class="text-[10px] text-white/70 leading-tight">
                  <ng-container *ngFor="let line of splitSublabel(step.sublabel); let j = index">
                    {{ line }}<br *ngIf="j === 0">
                  </ng-container>
                </span>
              </span>
            </p-step>
          </p-step-list>

          <!-- Panels are placeholders; content lives outside this organism -->
          <p-step-panels>
            <p-step-panel *ngFor="let step of steps; let i = index" [value]="i + 1">
              <ng-template #content>
                <div class="h-0"></div>
              </ng-template>
            </p-step-panel>
          </p-step-panels>
        </p-stepper>
      </div>
    </div>
  `
})
export class TxbHorizontalStepperWComponent implements OnChanges {
  @Input() showClose = false;
  @Output() closeClick = new EventEmitter<void>();

  @Input() steps: TxbStep[] = [
    { id: 1, label: 'To',     sublabel: 'Joint Checking\n...9534', isActive: false, isCompleted: true  },
    { id: 2, label: 'From',   sublabel: "Luna's Saving\nAccount",  isActive: true,  isCompleted: false },
    { id: 3, label: 'Amount', sublabel: "Luna's Saving\nAccount",  isActive: false, isCompleted: false },
    { id: 4, label: 'Date',   sublabel: "Luna's Saving\nAccount",  isActive: false, isCompleted: false }
  ];

  @Input() titlePre = 'Which account is the money coming ';
  @Input() titleStrong = 'from';
  @Input() titlePost = '?';

  /** Emits when a step "chip" is clicked, so host can navigate the wizard */
  @Output() stepClick = new EventEmitter<TxbStep>();

  /** ------- NEW: dotted connector API ------- */
  /** 1-based start step for the dotted segment (e.g., 1 = between 1→2). Null to disable. */
  @Input() dotSegmentStart: number | null = 1;
  /** How many dots to render inside that segment (default 2 like in your mock). */
  @Input() dotCount = 2;
  /** Size of each dot (px). */
  @Input() dotSize = 8;
  /**
   * Vertical offset (px) of the dot row relative to the component container.
   * Tweak if you slightly change step circle sizes or spacing.
   */
  @Input() dotTopOffset = 56;

  /** ---------------------------------------- */

  // Local selected value to keep Stepper UI in sync immediately
  selected = 1;

  ngOnChanges(changes: SimpleChanges): void {
    if ('steps' in changes) {
      this.selected = this.deriveActiveValue();
    }
  }

  private deriveActiveValue(): number {
    const explicit = this.steps.findIndex((s) => s.isActive);
    if (explicit >= 0) return explicit + 1;
    const firstIncomplete = this.steps.findIndex((s) => !s.isCompleted);
    return (firstIncomplete >= 0 ? firstIncomplete : 0) + 1;
  }

  onStepperChange(v: number | undefined) {
    if (v == null) return;
    const idx = v - 1;
    const step = this.steps[idx];
    if (step) this.stepClick.emit(step);
  }

  splitSublabel(s?: string): string[] {
    return (s ?? '').split('\n');
  }

  /** Compute left percentages for each dot inside the target connector segment */
  get dotLeftPercents(): number[] {
    const n = this.steps?.length ?? 0;
    if (!n || n < 2 || !this.dotSegmentStart) return [];
    const startIdx = this.dotSegmentStart - 1;
    if (startIdx < 0 || startIdx >= n - 1) return [];

    // Evenly spaced fractions between 0 and 1 (exclude the two ends)
    const count = Math.max(1, this.dotCount);
    const fractions: number[] = [];
    for (let i = 1; i <= count; i++) fractions.push(i / (count + 1));

    // Each connector segment spans 100/(n-1)%
    const seg = 100 / (n - 1);
    return fractions.map((f) => startIdx * seg + f * seg);
  }
}


