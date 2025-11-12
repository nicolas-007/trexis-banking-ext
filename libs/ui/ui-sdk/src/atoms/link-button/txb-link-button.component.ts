import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output, ViewEncapsulation } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'txb-link-button',
  standalone: true,
  imports: [CommonModule, RouterModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-block' },
  template: `
    <!-- Choose A: button (action) -->
    <button
      *ngIf="!href && !routerLink"
      type="button"
      (click)="clicked.emit($event)"
      class="inline-flex items-center gap-1.5 p-0 bg-transparent border-0 cursor-pointer
             text-accent-600 text-xs font-bold hover:opacity-90 focus:outline-none
             focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-500"
      [attr.aria-label]="ariaLabel || label"
    >
      <img *ngIf="iconSrc" [src]="iconSrc" alt="" aria-hidden="true" class="w-[25px] h-[25px]" />
      <span>{{ label }}</span>
    </button>

    <!-- Choose B: anchor (external link) -->
    <a
      *ngIf="href"
      [href]="href"
      [attr.target]="target"
      class="inline-flex items-center gap-1.5 p-0 text-accent-600 text-xs font-bold hover:opacity-90
             focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-500"
      [attr.aria-label]="ariaLabel || label"
    >
      <img *ngIf="iconSrc" [src]="iconSrc" alt="" aria-hidden="true" class="w-[25px] h-[25px]" />
      <span>{{ label }}</span>
    </a>

    <!-- Choose C: routerLink (internal nav) -->
    <a
      *ngIf="routerLink && !href"
      [routerLink]="routerLink"
      [queryParams]="queryParams"
      class="inline-flex items-center gap-1.5 p-0 text-accent-600 text-xs font-bold hover:opacity-90
             focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-500"
      [attr.aria-label]="ariaLabel || label"
    >
      <img *ngIf="iconSrc" [src]="iconSrc" alt="" aria-hidden="true" class="w-[25px] h-[25px]" />
      <span>{{ label }}</span>
    </a>
  `
})
export class TxbLinkButtonComponent {
  @Input() label = 'Back';
  @Input() ariaLabel?: string;
  @Input() iconSrc?: string;

  // Optional navigation
  @Input() href?: string;
  @Input() target: '_self' | '_blank' | '_parent' | '_top' | string = '_self';

  @Input() routerLink?: any[] | string;
  @Input() queryParams?: Record<string, any>;

  @Output() clicked = new EventEmitter<MouseEvent>();
}


