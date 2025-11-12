import { CommonModule, DOCUMENT } from '@angular/common';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  Input,
  inject,
  HostBinding,
} from '@angular/core';

/**
 * TxbHeroHeaderComponent
 * - Generic "subheader/hero" used for greeting AND promo banners.
 * - Same layout/visual language as prior TxbGreetingComponent.
 *
 * Usage examples:
 *  <txb-hero-header
 *    variant="greeting"
 *    headline="Good morning,"
 *    primary="Nicolas"
 *    subline="Last login: Aug, 21, 2025 11:02 A.M EST"
 *  />
 *
 *  <txb-hero-header
 *    variant="promo"
 *    headline="Move & manage payments…easy."
 *    subline="Secondary tag line bacon lorem ipsum."
 *  />
 */
@Component({
  standalone: true,
  selector: 'txb-hero-header',
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section
      class="relative w-[390px] h-[126px] sm:w-full sm:h-auto sm:max-w-none
             text-text-inverse shadow-sm
             p-3 sm:p-4 md:p-5 lg:p-6
             block mx-auto sm:mx-0 rounded"
      [class.bg-brand-600]="bgClass === 'brand'"
      [class.bg-gray-700]="bgClass === 'gray'"
      [class.bg-surface-0]="bgClass === 'surface'"
      [class]="containerClass"
      role="banner"
      [attr.aria-label]="ariaLabel || 'Section header'"
    >
      <!-- Mobile stacked -->
      <div class="sm:hidden relative h-full">
        <div class="flex flex-col justify-start">
          <header class="text-xl tracking-[-0.03em] leading-tight">
            <span class="font-medium">{{ headline }}</span>
          </header>

          <h1 *ngIf="primary"
              class="mt-1 text-xl font-extralight tracking-[-0.03em] leading-tight">
            {{ primary }}
          </h1>

          <p *ngIf="subline" class="mt-2 text-xs text-white/70 leading-tight">
            {{ subline }}
          </p>
        </div>

        <div class="absolute bottom-3 right-3" aria-hidden="true">
          <img
            class="w-24 h-auto object-contain"
            [alt]="rightImageAlt"
            [src]="resolvedRightImageSrc"
            role="img"
          />
        </div>
      </div>

      <!-- Desktop side-by-side -->
      <div class="hidden sm:flex sm:items-start sm:justify-between gap-4 md:gap-6">
        <div class="flex-1 min-w-0">
          <header class="text-xl md:text-2xl lg:text-3xl tracking-[-0.03em] leading-[1.2]">
            <span class="font-medium">{{ headline }}</span>
          </header>

          <h1 *ngIf="primary"
              class="mt-1 text-xl md:text-2xl lg:text-3xl font-extralight tracking-[-0.03em] leading-[1.2] truncate">
            {{ primary }}
          </h1>

          <p *ngIf="subline" class="mt-2 text-xs md:text-sm text-white/70 leading-relaxed">
            {{ subline }}
          </p>
        </div>

        <div class="flex-shrink-0 self-start" aria-hidden="true">
          <img
            class="w-16 md:w-20 lg:w-32 xl:w-40 2xl:w-48 h-auto object-contain max-h-16 md:max-h-20 lg:max-h-24 xl:max-h-28"
            [alt]="rightImageAlt"
            [src]="resolvedRightImageSrc"
            role="img"
          />
        </div>
      </div>
    </section>
  `,
})
export class TxbHeroHeaderComponent {
  private document = inject(DOCUMENT);
  @HostBinding('class') hostClass = 'block w-full';

  @Input() variant: 'greeting' | 'promo' | 'neutral' = 'greeting';
  @Input() headline = '';
  @Input() primary = '';
  @Input() subline = '';
  @Input() bgClass: 'brand' | 'gray' | 'surface' = 'brand';
  @Input() rightImageSrc?: string;
  @Input() rightImageVar?: string;
  @Input() rightImageAlt = 'Brand graphic';
  @Input() containerClass = '';
  @Input() ariaLabel?: string;

  get resolvedRightImageSrc(): string {
    if (this.rightImageSrc) return this.rightImageSrc;

    const varName = this.rightImageVar || '--ds-hero-chart-url';
    const v = getComputedStyle(this.document.documentElement).getPropertyValue(varName).trim();
    if (v?.startsWith('url(')) {
      let s = v.slice(4, -1).trim();
      if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
        s = s.slice(1, -1);
      }
      return s;
    }
    return v || '/assets/trexis/icons/trexis_small.png';
  }
}

