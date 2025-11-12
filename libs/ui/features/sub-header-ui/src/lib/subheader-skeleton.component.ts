import { CommonModule } from '@angular/common';
import { Component, ChangeDetectionStrategy, ViewEncapsulation } from '@angular/core';
import { Skeleton } from 'primeng/skeleton';

@Component({
  standalone: true,
  selector: 'txb-subheader-skeleton',
  imports: [CommonModule, Skeleton],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Hero-sized skeleton using PrimeNG p-skeleton elements -->
    <section class="w-full border-b border-transparent">
      <div class="mx-auto max-w-[1280px] px-3 sm:px-4 md:px-6 lg:px-8 py-8 md:py-10">
        <div class="flex items-center justify-between gap-6" aria-busy="true">
          <!-- Left: headline + subline skeletons -->
          <div class="flex-1 min-w-0">
            <div class="flex flex-col gap-3">
              <p-skeleton width="35rem" height="3rem" />
              <p-skeleton width="24rem" height="2rem" />
              <div class="mt-2">
                <p-skeleton width="26rem" height="1.25rem" />
              </div>
            </div>
          </div>
          <!-- Right: logo/brand block skeleton -->
          <div class="shrink-0 hidden sm:block">
            <p-skeleton width="16rem" height="4.5rem" />
          </div>
        </div>
      </div>
    </section>
  `
})
export class TxbSubheaderSkeletonComponent {}


