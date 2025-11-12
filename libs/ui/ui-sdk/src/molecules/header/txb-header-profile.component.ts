import { CommonModule } from '@angular/common';
import {
  Component,
  ChangeDetectionStrategy,
  ViewEncapsulation,
  Input
} from '@angular/core';

/**
 * Usage:
 *
 * <txb-header-profile
 *   [title]="'MY PROFILE'"
 *   [profileIndex]="1"
 *   [profileTotal]="2"
 *   [name]="'Tony Stark'"
 *   [username]="'iamironman'"
 *   [lastLogin]="'May 01, 2025 at 10:30am'"
 *   [avatarUrl]="'/assets/trexis/icons/profile-avatar.svg'">
 *   <button txb-profile-action class="text-xs font-medium text-brand-600 hover:underline">
 *     Edit
 *   </button>
 * </txb-header-profile>
 */
@Component({
  selector: 'txb-header-profile',
  standalone: true,
  imports: [CommonModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <section
      class="flex flex-col gap-4 px-4 py-5 w-full bg-gray-50 min-h-[160px]"
      role="region"
      [attr.aria-label]="ariaLabel"
    >
      <!-- Top line -->
      <header class="flex items-start gap-1.5 w-full">
        <h2 class="flex-1 text-xs font-medium tracking-wide text-text-secondary">
          {{ title }}
        </h2>

        <p class="text-xs text-text-secondary whitespace-nowrap">
          {{ profilesText || (profileIndex + ' of ' + profileTotal + ' Profiles') }}
        </p>
      </header>

      <!-- Profile row -->
      <div class="flex items-center w-full">
        <article class="flex items-center gap-3.5 w-full rounded">
          <img
            class="w-11 h-11 sm:w-12 sm:h-12"
            [src]="avatarUrl"
            [alt]="avatarAlt"
            aria-hidden="false"
          />

          <div class="flex flex-col gap-1.5 flex-1 min-w-0">
            <div class="flex items-start gap-3 w-full">
              <h3
                class="flex-1 text-2xl sm:text-[28px] md:text-[32px] leading-tight font-semibold text-text-primary truncate"
              >
                {{ name }}
              </h3>
            </div>

            <div class="flex items-start gap-3 w-full" *ngIf="username && username.length > 0">
              <p class="flex-1 text-xs sm:text-sm text-text-primary truncate">
                {{ username }}
              </p>
            </div>

            <div class="flex items-start justify-between w-full">
              <p class="flex-1 text-xs text-text-secondary" *ngIf="lastLogin && lastLogin.length > 0">
                Last Login: {{ lastLogin }}
              </p>

              <!-- Optional right-side slot (actions, button, etc.) -->
              <ng-content select="[txb-profile-action]"></ng-content>
            </div>
          </div>
        </article>
      </div>
    </section>
  `
})
export class TxbHeaderProfileComponent {
  /** A11y */
  @Input() ariaLabel = 'User profile header';

  /** Left title text */
  @Input() title = 'MY PROFILE';

  /** Right small text – if omitted, it uses "index of total Profiles" */
  @Input() profilesText?: string;
  @Input() profileIndex = 1;
  @Input() profileTotal = 2;

  /** Profile data */
  @Input() name = 'Tony Stark';
  @Input() username? = 'iamironman';
  @Input() lastLogin? = 'May 01, 2025 at 10:30am';

  /** Avatar */
  @Input() avatarUrl = this.getThemedAvatarUrl() || '/assets/trexis/icons/profile-avatar.svg';
  @Input() avatarAlt = 'User profile icon';

  private getThemedAvatarUrl(): string | null {
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-profile-avatar-url').trim();
      return v || null;
    } catch {
      return null;
    }
  }
}


