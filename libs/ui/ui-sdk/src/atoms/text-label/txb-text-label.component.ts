import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';

type LabelSize = 'xs' | 'sm' | 'base' | 'lg';
type LabelWeight = 'normal' | 'medium' | 'semibold' | 'bold';

@Component({
  selector: 'txb-text-label',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block' },
  template: `
    <span [ngClass]="classes">
      <ng-container *ngIf="text; else projected">{{ text }}</ng-container>
      <ng-template #projected><ng-content /></ng-template>
    </span>
  `
})
export class TxbTextLabelComponent {
  /** Optional direct text; otherwise uses projected content. */
  @Input() text?: string;

  /** Tailwind size token. */
  @Input() size: LabelSize = 'sm';

  /** Tailwind weight token. */
  @Input() weight: LabelWeight = 'normal';

  /** Tailwind color class; default aligns with app tokens. */
  @Input() colorClass = 'text-text-primary';

  get classes(): string {
    const sizeMap: Record<LabelSize, string> = { xs:'text-xs', sm:'text-sm', base:'text-base', lg:'text-lg' };
    const weightMap: Record<LabelWeight, string> = { normal:'font-normal', medium:'font-medium', semibold:'font-semibold', bold:'font-bold' };
    return [sizeMap[this.size], weightMap[this.weight], this.colorClass].join(' ');
  }
}


