import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

/**
 * Usage:
 *
 * Basic:
 * <txb-transaction-section-label label="Pending" [count]="1"></txb-transaction-section-label>
 *
 * Without count:
 * <txb-transaction-section-label label="Completed" [showCount]="false"></txb-transaction-section-label>
 *
 * Right-aligned:
 * <txb-transaction-section-label label="Archived" [count]="12" align="right"></txb-transaction-section-label>
 */
@Component({
  selector: 'txb-transaction-section-label',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="flex items-start gap-2.5 px-4 py-2.5 relative">
      <div
        class="text-xs text-text-primary"
        [ngClass]="alignClass"
      >
        {{ computedText }}
      </div>
    </div>
  `
})
export class TxbTransactionSectionLabelComponent {
  /** Section name (e.g., 'Pending', 'Completed'). */
  @Input() label = 'Pending';

  /** Optional count to render as '(N)'. */
  @Input() count: number | null = null;
  @Input() showCount = true;

  /** Alignment within the row. */
  @Input() align: 'left' | 'center' | 'right' = 'left';

  get computedText(): string {
    if (this.showCount && this.count != null) {
      return `${this.label} (${this.count})`;
    }
    return this.label;
  }

  get alignClass(): string {
    switch (this.align) {
      case 'center': return 'text-center w-full';
      case 'right':  return 'text-right w-full';
      default:       return 'text-left';
    }
  }
}


