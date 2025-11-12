import { APP_INITIALIZER, Provider } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import { ThemeService } from './theme.service';
import { BrandThemeConfig } from './types';

export interface ThemeOptions {
  darkModeSelector?: string;
  cssLayer?: { name?: string; order?: string };
}

export function provideBrandTheme(config: BrandThemeConfig): (Provider | any)[] {
  const {
    preset,
    cssVars,
    fontFaces,
    options = {
      darkModeSelector: '.app-dark',
      cssLayer: { name: 'primeng', order: 'tailwind-base, primeng, tailwind-utilities' }
    },
    ripple = true,
    inputStyle = 'outlined'
  } = config;

  return [
    {
      provide: APP_INITIALIZER,
      multi: true,
      deps: [ThemeService],
      useFactory: (svc: ThemeService) => () => {
        // Apply complete theme config including fonts
        svc.apply({
          preset,
          cssVars,
          fontFaces,
          options,
          ripple,
          inputStyle
        });
      }
    },
    providePrimeNG({
      theme: { preset, options },
      ripple,
      inputStyle
    })
  ];
}
