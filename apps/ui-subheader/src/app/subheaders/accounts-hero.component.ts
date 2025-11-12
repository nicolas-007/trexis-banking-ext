import { CommonModule } from '@angular/common';
import { Component, Input, ViewEncapsulation, ChangeDetectionStrategy } from '@angular/core';

@Component({
  standalone: true,
  selector: 'txb-accounts-hero',
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="w-full border-b border-transparent">
      <div class="mx-auto max-w-[1280px] px-3 sm:px-4 md:px-6 lg:px-8 py-8 md:py-10">
        <div class="flex items-center justify-between gap-6">
          <div class="flex-1 min-w-0">
            <h1 class="text-2xl md:text-3xl font-medium">{{ headline }} <strong>{{ primary }}</strong></h1>
            <p class="mt-1 text-sm opacity-80">{{ subline }}</p>
          </div>
          <div class="shrink-0 hidden sm:block">
            <div class="w-64 h-12" [style.backgroundImage]="'var(' + rightImageVar + ')'"
              style="background-size:contain;background-repeat:no-repeat;"></div>
          </div>
        </div>
      </div>
    </section>
  `
})
export class AccountsHeroComponent {
  @Input() variant!: string;
  @Input() bgClass!: string;
  @Input() headline!: string;
  @Input() primary!: string;
  @Input() subline!: string;
  @Input() rightImageVar!: string;
}


