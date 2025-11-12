import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  ViewEncapsulation
} from '@angular/core';

@Component({
  selector: 'txb-tile-button',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block' },
  template: `
    <button
      type="button"
      [attr.aria-label]="ariaLabel || labelPlain"
      [disabled]="disabled"
      (click)="clicked.emit($event)"
      class="relative w-[108px] h-24 bg-surface-0 rounded shadow-sm transition
             hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500
             disabled:opacity-50 disabled:cursor-not-allowed"
      [ngClass]="selected ? 'ring-2 ring-brand-500' : ''"
    >
      <div class="inline-flex flex-col items-center gap-2 px-2 py-[18px] w-full h-full rounded">
        <img
          class="w-[25px] h-[25px]"
          [src]="iconSrc"
          alt=""
          aria-hidden="true"
        />

        <div class="w-[92px] text-center text-xs text-text-primary leading-normal">
          <ng-container *ngFor="let line of labelLines; let i = index">
            {{ line }}<br *ngIf="i < labelLines.length - 1">
          </ng-container>
        </div>
      </div>
    </button>
  `
})
export class TxbTileButtonComponent {
  /**
   * The label; supports newline "\n" to force a line break (default replicates the React sample).
   * Example: "Personal\nAccount"
   */
  @Input() label = 'Personal\nAccount';

  /** Icon URL. */
  @Input() iconSrc = '/assets/trexis/icons/tile-icon-person.svg';

  /** Optional explicit aria-label for the button. Defaults to the label without line breaks. */
  @Input() ariaLabel: string | null = 'Personal Account';

  /** Selected state (adds a focus ring style to indicate selection). */
  @Input() selected = false;

  /** Disable interactions. */
  @Input() disabled = false;

  /** Button click output. */
  @Output() clicked = new EventEmitter<MouseEvent>();

  get labelLines(): string[] {
    return String(this.label).split(/\r?\n/).filter((l) => l.length > 0);
  }

  get labelPlain(): string {
    return this.labelLines.join(' ');
  }
}


