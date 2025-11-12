import { CommonModule, DOCUMENT } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation, inject } from '@angular/core';

@Component({
  selector: 'txb-fdic-logo',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <aside
      class="flex flex-col items-center justify-center px-5 py-3"
      role="complementary"
      [attr.aria-label]="ariaLabel"
    >
      <div class="flex items-center justify-center gap-1.5 w-full">
        <img
          class="shrink-0"
          [src]="resolvedLogoUrl"
          [style.width]="resolvedW"
          [style.height]="resolvedH"
          [style.filter]="resolvedFilter || null"
          alt="FDIC Logo - Federal Deposit Insurance Corporation"
        />
        <p class="italic text-xs text-text-primary whitespace-nowrap">
          {{ text }}
        </p>
      </div>
    </aside>
  `
})
export class TxbFdicLogoComponent {
  /** Caption text under/next to the logo */
  @Input() text = 'FDIC-Insured - Backed by the full faith and credit of the U.S. Government';

  /** Accessible label for the aside container */
  @Input() ariaLabel = 'FDIC Insurance Information';

  /** Optional overrides; if not provided, values are pulled from CSS variables */
  @Input() logoUrl: string | null = null;
  @Input() width: string | null = null;   // e.g. '40px'
  @Input() height: string | null = null;  // e.g. 'auto' or '16px'
  @Input() filter: string | null = null;  // e.g. 'invert(1)'

  private document = inject(DOCUMENT);

  get resolvedLogoUrl(): string {
    return this.logoUrl ?? this.cssVar('--ds-fdic-logo-url') ?? '/assets/trexis/icons/fdic.svg';
  }
  get resolvedW(): string {
    return this.width ?? this.cssVar('--ds-fdic-logo-w') ?? '40px';
  }
  get resolvedH(): string {
    return this.height ?? this.cssVar('--ds-fdic-logo-h') ?? 'auto';
  }
  get resolvedFilter(): string {
    const v = this.filter ?? this.cssVar('--ds-fdic-logo-filter');
    return v ?? '';
  }

  private cssVar(name: string): string | null {
    try {
      const v = getComputedStyle(this.document.documentElement).getPropertyValue(name).trim();
      return v || null;
    } catch {
      return null;
    }
  }
}


