import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, OnChanges, Output, SimpleChanges, ViewEncapsulation } from '@angular/core';

// Use internal-only interfaces to avoid export name conflicts in barrel
interface TxbPureStep {
  id: number;
  label: string;
  sublabel?: string;
  isActive?: boolean;
  isCompleted?: boolean;
}

interface TxbPureSubSegment {
  start: number; // 1-based start step
  count: number; // number of dots inside the segment
  active: number; // number of filled dots (0..count)
}

@Component({
  selector: 'txb-horizontal-stepper-w-pure',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="relative flex flex-col items-center gap-5 px-4 py-3 bg-brand-600 text-text-inverse" role="main">
      <button
        *ngIf="showClose"
        type="button"
        class="absolute right-3 top-3 text-white/80 hover:opacity-90"
        (click)="closeClick.emit()"
        aria-label="Close">
        <svg class="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
        </svg>
      </button>

      <h1 class="w-full text-[22px] leading-[24.2px] text-center font-normal whitespace-nowrap overflow-hidden text-ellipsis">
        <span>{{ titlePre }}</span>
        <span class="font-bold">{{ titleStrong }}</span>
        <span>{{ titlePost }}</span>
      </h1>

      <nav class="relative w-full" aria-label="Progress stepper">
        <!-- Track & dots container with horizontal inset so rail aligns to circle centers -->
        <div class="absolute" [style.left.px]="trackInset" [style.right.px]="trackInset">
          <!-- connectors -->
          <div *ngFor="let seg of segmentPercents"
               class="absolute h-[2px] bg-white/60"
               [style.top.px]="railTopAligned"
               [style.left.%]="seg.left"
               [style.width.%]="seg.width"
               aria-hidden="true"></div>

          <!-- sub-step dots overlay (clickable) -->
          <ng-container *ngFor="let s of subSegments">
            <ng-container *ngFor="let p of dotLeftPercentsFor(s); let j = index">
              <button type="button"
                      class="absolute -translate-x-1/2 rounded-full border border-white focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/80"
                      [ngClass]="(j + 1) <= s.active ? 'bg-white' : 'bg-brand-600'"
                      [style.left.%]="p"
                      [style.top.px]="dotTopAligned"
                      [style.width.px]="dotSize"
                      [style.height.px]="dotSize"
                      (click)="onDotClick(s, j)"
                      [attr.aria-label]="'Go to sub-step ' + (j + 1) + ' between ' + s.start + ' and ' + (s.start + 1)"></button>
            </ng-container>
          </ng-container>
        </div>

        <!-- steps -->
        <ol class="relative flex w-full items-start justify-between">
          <li *ngFor="let step of steps; let i = index" class="relative w-[63px] h-[74px] select-none">
            <div class="absolute w-full text-center text-xs" [class.font-bold]="step.isActive" [style.top.px]="labelTop">
              {{ step.label }}
            </div>
            <div *ngIf="step.sublabel" class="absolute w-full text-center text-[10px] text-white/70" [style.top.px]="sublabelTop">
              <ng-container *ngFor="let line of splitSublabel(step.sublabel); let k = index">
                {{ line }}<br *ngIf="k === 0">
              </ng-container>
            </div>
            <button type="button"
                    class="absolute left-1/2 -translate-x-1/2 grid place-items-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-white/80"
                    [ngClass]="step.isCompleted ? 'bg-white text-brand-900' : 'bg-accent-500 text-white'"
                    [style.top.px]="circleTop"
                    [style.width.px]="circle"
                    [style.height.px]="circle"
                    (click)="onStepClick(i)"
                    [attr.aria-current]="step.isActive ? 'step' : null"
                    [attr.aria-label]="'Go to step ' + step.id + ': ' + step.label">
              <span class="text-sm font-semibold leading-none">{{ step.id }}</span>
            </button>
          </li>
        </ol>
      </nav>
    </div>
  `
})
export class TxbHorizontalStepperWPureComponent implements OnChanges {
  @Input() steps: TxbPureStep[] = [];
  @Input() subSegments: TxbPureSubSegment[] = [];

  @Input() titlePre = '';
  @Input() titleStrong = '';
  @Input() titlePost = '';

  @Input() showClose = false;
  @Output() closeClick = new EventEmitter<void>();
  @Output() stepClick = new EventEmitter<TxbPureStep>();
  @Output() subStepClick = new EventEmitter<{ start: number; index: number }>();

  // Layout knobs
  @Input() circle = 48;
  @Input() circleTop = -6;
  @Input() railTop = 44; // kept for backwards-compat; actual position centers to circle
  @Input() labelTop = 48;
  @Input() sublabelTop = 65;
  @Input() dotSize = 10;
  @Input() dotTop = 40;
  /** Horizontal inset so connector starts/ends at circle center */
  @Input() stepItemWidth = 63;

  segmentPercents: Array<{ left: number; width: number }> = [];
  get railTopAligned(): number { return this.circleTop + this.circle / 2; }
  get dotTopAligned(): number { return this.railTopAligned - this.dotSize / 2; }
  get trackInset(): number { return this.stepItemWidth / 2; }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['steps']) this.computeSegments();
  }

  private computeSegments() {
    const n = this.steps?.length ?? 0;
    const widthPer = n > 1 ? 100 / (n - 1) : 0;
    this.segmentPercents = Array.from({ length: Math.max(0, n - 1) }, (_, i) => ({ left: i * widthPer, width: widthPer }));
  }

  dotLeftPercentsFor(s: TxbPureSubSegment): number[] {
    const n = this.steps?.length ?? 0;
    if (n < 2) return [];
    const startIdx = Math.max(1, Math.min(s.start, n - 1)) - 1;
    const seg = 100 / (n - 1);
    const count = Math.max(1, s.count);
    const fractions: number[] = [];
    for (let i = 1; i <= count; i++) fractions.push(i / (count + 1));
    return fractions.map(f => startIdx * seg + f * seg);
  }

  splitSublabel(s?: string): string[] {
    return (s ?? '').split('\n');
  }

  onStepClick(index: number) {
    const step = this.steps[index];
    if (step) this.stepClick.emit(step);
  }

  onDotClick(s: TxbPureSubSegment, j: number) {
    this.subStepClick.emit({ start: s.start, index: j + 1 });
  }
}


