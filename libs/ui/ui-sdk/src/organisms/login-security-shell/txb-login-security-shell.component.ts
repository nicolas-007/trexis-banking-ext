import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input } from '@angular/core';

@Component({
  selector: 'txb-login-security-shell',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full min-h-screen relative overflow-hidden bg-surface-50' },
  template: `
    <!-- Background image (left) -->
    <ng-container>
      <img
        *ngIf="(backgroundImageSrc || themeLoginBackgroundUrl); else gradientBg"
        class="absolute top-0 left-1/2 -translate-x-1/2 w-[1050px] h-full object-cover object-center"
        [src]="backgroundImageSrc || themeLoginBackgroundUrl"
        alt="Decorative background"
        aria-hidden="true"
      />
      <ng-template #gradientBg>
        <div
          class="absolute inset-0"
          [style.background]="themeLoginBackgroundGradient || ''"
          aria-hidden="true"></div>
      </ng-template>
    </ng-container>

    <!-- Dark overlay -->
    <div *ngIf="darkOverlay" class="absolute inset-0 bg-black" [style.opacity]="overlayOpacity" aria-hidden="true"></div>

    <!-- Header / FDIC -->
    <header class="absolute top-[30px] left-1/2 -translate-x-1/2 w-[399px] h-4 flex gap-[7px] items-start">
      <ng-container *ngIf="!headerTemplate; else customHeader">
        <img
          *ngIf="fdicLogoSrc || themeFdicLogoUrl"
          class="h-[15.83px]"
          [style.width]="themeFdicLogoW || '40px'"
          [style.height]="themeFdicLogoH || 'auto'"
          [style.filter]="themeFdicLogoFilter || ''"
          [src]="fdicLogoSrc || themeFdicLogoUrl"
          alt="US FDIC logo"
        />
        <p class="mt-1 w-[352px] text-text-inverse text-xs italic">
          {{ fdicText }}
        </p>
      </ng-container>
      <ng-template #customHeader>
        <ng-content select="[shell-header]"></ng-content>
      </ng-template>
    </header>

    <!-- Main card area -->
    <main class="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[330px]">
      <div class="inline-flex flex-col items-start gap-6">
        <!-- Logo -->
        <ng-container *ngIf="showLogo && (logoSrc || themeLogoUrl || hasProjectedLogo); else noLogo">
          <ng-container *ngIf="(logoSrc || themeLogoUrl) && !hasProjectedLogo">
            <img
              class="block"
              [style.width]="themeLogoWidth || '126px'"
              [style.height]="themeLogoHeight || '37px'"
              [src]="logoSrc || themeLogoUrl!"
              alt="Company logo" />
          </ng-container>
          <ng-content *ngIf="hasProjectedLogo" select="[shell-logo]"></ng-content>
        </ng-container>
        <ng-template #noLogo></ng-template>

        <!-- Title -->
        <ng-container *ngIf="!hasProjectedTitle; else projectedTitle">
          <h1 class="w-full text-[40px] leading-[3rem] text-text-inverse text-left font-normal">{{ title }}</h1>
        </ng-container>
        <ng-template #projectedTitle>
          <ng-content select="[shell-title]"></ng-content>
        </ng-template>

        <!-- Projected content (form, MFA, forgot-password, etc.) -->
        <ng-content></ng-content>
      </div>

      <!-- Optional footer slot (e.g., “Forgot password?” link) -->
      <div class="mt-6">
        <ng-content select="[shell-footer]"></ng-content>
      </div>
    </main>
  `
})
export class TxbLoginSecurityShellComponent {

  /** Visual config */
  @Input() backgroundImageSrc: string | null = null;
  @Input() darkOverlay = true;
  @Input() overlayOpacity = 0.4;

  /** Header / FDIC */
  @Input() fdicLogoSrc: string | null = null;
  @Input() fdicText = 'FDIC-Insured - Backed by the full faith and credit of the U.S. Government';
  /** Provide a custom header via <ng-content select="[shell-header]"> */
  @Input() headerTemplate = false;

  /** Branding / title */
  @Input() showLogo = true;
  @Input() logoSrc: string | null = null;
  @Input() title = '';

  // Flags to detect projected slots (simplified for now)
  get hasProjectedLogo() { return false; }
  get hasProjectedTitle() { return false; }

  // Read theme-provided URLs from CSS variables as fallback
  get themeLoginBackgroundUrl(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-login-background-url').trim();
    const n = this.normalizeCssUrl(v);
    return n || null;
  }
  get themeFdicLogoUrl(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-fdic-logo-url').trim();
    const n = this.normalizeCssUrl(v);
    return n || null;
  }
  get themeLogoUrl(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-logo-header').trim();
    const n = this.normalizeCssUrl(v);
    return n || null;
  }
  get themeLogoWidth(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-logo-header-w').trim();
    return v || null;
  }
  get themeLogoHeight(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-logo-header-h').trim();
    return v || null;
  }

  private normalizeCssUrl(value: string): string {
    if (!value) return value;
    const match = value.match(/^url\((['"]?)(.*)\1\)$/);
    return match ? match[2] : value;
  }

  get themeLoginBackgroundGradient(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-login-background-gradient').trim();
    return v || null;
  }

  get themeFdicLogoFilter(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-fdic-logo-filter').trim();
    return v || null;
  }
  get themeFdicLogoW(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-fdic-logo-w').trim();
    return v || null;
  }
  get themeFdicLogoH(): string | null {
    const v = getComputedStyle(document.documentElement).getPropertyValue('--ds-fdic-logo-h').trim();
    return v || null;
  }
}


