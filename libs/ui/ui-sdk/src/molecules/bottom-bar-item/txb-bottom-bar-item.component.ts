import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'txb-bottom-bar-item',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="flex flex-col items-center gap-[5px] px-[25.5px] py-4 relative cursor-pointer transition-opacity hover:opacity-80"
      [ngClass]="[bgClass, buttonClass]"
      [attr.data-model-id]="dataModelId"
      [attr.aria-label]="ariaLabel || label"
      [attr.aria-current]="selected ? ariaCurrent : null"
      (click)="buttonClick.emit($event)"
    >
      <ng-container *ngIf="useProjectedIcon; else defaultIcon">
        <ng-content select="[icon]"></ng-content>
      </ng-container>
      <ng-template #defaultIcon>
        <img
          class="relative w-[25px] h-[25px]"
          [src]="iconSrc"
          alt=""
          aria-hidden="true"
        />
      </ng-template>

      <span
        class="relative w-fit font-sans font-bold text-[9px] text-center tracking-[0.18px] leading-normal uppercase"
        [ngClass]="[labelColorClass, labelClass]"
      >
        {{ label }}
      </span>
    </button>
  `
})
export class TxbBottomBarItemComponent {
  /** Visible label under the icon */
  @Input() label = 'ACCOUNTS';

  /** Icon URL; ignored when useProjectedIcon=true */
  @Input() iconSrc = '';

  /** Use projected icon content in place of <img> */
  @Input() useProjectedIcon = false;

  /** Background utility; default to tokenized surface */
  @Input() bgClass = 'bg-surface-50';

  /** Extra classes for the <button> */
  @Input() buttonClass = '';

  /** Label color utility */
  @Input() labelColorClass = 'text-text-primary';

  /** Label margin/extra classes */
  @Input() labelClass = '-mx-[10px]';

  /** ARIA label (falls back to label if not set) */
  @Input() ariaLabel: string | null = null;

  /** Selected state; when true, we expose aria-current */
  @Input() selected = false;

  /** aria-current value when selected */
  @Input() ariaCurrent: 'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' = 'page';

  /** Optional design-system metadata passthrough */
  @Input() dataModelId: string | number | null = null;

  @Output() buttonClick = new EventEmitter<MouseEvent>();
}


