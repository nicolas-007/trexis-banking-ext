import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';

/**
 * Usage:
 *
 * Basic:
 * <txb-nav-action-back
 *   title="Joint Checking ....9532"
 *   (backClick)="onBack()"
 *   (menuClick)="onOpenMenu()"
 * ></txb-nav-action-back>
 *
 * Custom icons and container width:
 * <txb-nav-action-back
 *   title="My Title"
 *   [containerClass]="'w-full max-w-[390px] bg-uiprimary'"
 *   leftIconSrc="/assets/trexis/icons/ui-chevron-left.svg"
 *   rightIconSrc="/assets/trexis/icons/ui-overflow-menu.svg"
 * ></txb-nav-action-back>
 *
 * Centered or right-aligned title:
 * <txb-nav-action-back title="My Title" titleAlign="center"></txb-nav-action-back>
 * <txb-nav-action-back title="My Title" titleAlign="right"></txb-nav-action-back>
 */
@Component({
  selector: 'txb-nav-action-back',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header
      class="relative h-11 bg-uiprimary"
      [ngClass]="containerClass"
      role="banner"
    >
      <button
        *ngIf="showBackButton"
        class="absolute inset-y-0 left-2 w-[25px] flex items-center justify-center cursor-pointer"
        aria-label="Go back"
        type="button"
        (click)="backClick.emit()"
      >
        <img class="w-full h-full" [src]="leftIconSrc" alt="Back" />
      </button>

      <button
        *ngIf="showMenu"
        class="absolute inset-y-0 right-2 w-[25px] flex items-center justify-center cursor-pointer"
        aria-label="Open menu"
        type="button"
        (click)="menuClick.emit()"
      >
        <img class="w-full h-full" [src]="rightIconSrc" alt="Menu" />
      </button>

      <h1
        class="absolute top-1/2 -translate-y-1/2 font-semibold text-lg leading-[18px] whitespace-nowrap text-typereverse"
        [ngClass]="[titlePositionClass, titleClass]"
      >
        {{ title }}
      </h1>
    </header>
  `
})
export class TxbNavActionBackComponent {
  @Input() title = '';
  @Input() leftIconSrc = '/assets/trexis/icons/ui-chevron-left.svg';
  @Input() rightIconSrc = '/assets/trexis/icons/ui-overflow-menu.svg';
  @Input() showMenu = true;
  @Input() titleAlign: 'left' | 'center' | 'right' = 'left';
  @Input() showBackButton = false;

  // Allow layout/theming overrides
  @Input() containerClass = 'w-full';
  @Input() titleClass = '';

  @Output() backClick = new EventEmitter<void>();
  @Output() menuClick = new EventEmitter<void>();

  get titlePositionClass(): string {
    switch (this.titleAlign) {
      case 'center':
        return 'left-1/2 -translate-x-1/2 text-center';
      case 'right':
        return 'right-[35px] text-right';
      default:
        return 'left-[35px] text-left';
    }
  }
}