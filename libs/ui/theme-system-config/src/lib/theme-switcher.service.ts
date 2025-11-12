import { Injectable, signal } from '@angular/core';
import type { BrandThemeConfig, BrandFontFace } from './types'; // same types you already export

type ThemeKey = 'trexis' | 'zifi';

function injectFontFaces(fonts?: BrandFontFace[], styleId = 'txb-fontfaces') {
  if (!fonts?.length) return;
  let tag = document.getElementById(styleId) as HTMLStyleElement | null;
  if (!tag) {
    tag = document.createElement('style');
    tag.id = styleId;
    document.head.appendChild(tag);
  }
  tag.textContent = fonts
    .map(f => {
      const src = (f.src || [])
        .map(s => `url('${s.url}') format('${s.format}')`)
        .join(', ');
      return `@font-face{
        font-family:'${f.family}';
        font-style:${f.style || 'normal'};
        font-weight:${f.weight || '400'};
        font-display:${f.display || 'swap'};
        src:${src};
      }`;
    })
    .join('\n');
}

async function loadBrandConfig(key: ThemeKey): Promise<BrandThemeConfig> {
  if (key === 'zifi') {
    // For now, return a basic Zifi theme config
    // In production, this would load from the actual Zifi theme package
    return {
      preset: {}, // Would be zifiPreset
      cssVars: {
        '--ds-brand-500': '#6366F1', // Indigo for Zifi
        '--ds-brand-600': '#4F46E5',
        '--ds-text-inverse': '#FFFFFF',
        '--ds-text-primary': '#111827',
        '--ds-logo-header': 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'28\' viewBox=\'0 0 120 28\'><text x=\'10\' y=\'20\' fill=\'white\' font-family=\'sans-serif\' font-size=\'16\' font-weight=\'bold\'>ZIFI</text></svg>")',
        '--ds-logo-header-w': '120px',
        '--ds-logo-header-h': '28px'
      },
      options: {
        darkModeSelector: '.app-dark',
        cssLayer: { name: 'primeng', order: 'tailwind-base, primeng, tailwind-utilities' }
      }
    };
  }
  // default: trexis - return basic config to avoid circular dependency
  return {
    preset: {}, // Would be trexisPreset
    cssVars: {
      '--ds-brand-500': '#0A2E3C', // Trexis brand
      '--ds-brand-600': '#082733',
      '--ds-text-inverse': '#FFFFFF',
      '--ds-text-primary': '#111827',
      '--ds-logo-header': 'url("data:image/svg+xml;utf8,<svg xmlns=\'http://www.w3.org/2000/svg\' width=\'120\' height=\'28\' viewBox=\'0 0 120 28\'><text x=\'10\' y=\'20\' fill=\'white\' font-family=\'sans-serif\' font-size=\'16\' font-weight=\'bold\'>TREXIS</text></svg>")',
      '--ds-logo-header-w': '120px',
      '--ds-logo-header-h': '28px'
    },
    options: {
      darkModeSelector: '.app-dark',
      cssLayer: { name: 'primeng', order: 'tailwind-base, primeng, tailwind-utilities' }
    }
  };
}

@Injectable({ providedIn: 'root' })
export class ThemeSwitcherService {
  readonly active = signal<ThemeKey>('trexis');

  /** Apply the theme bundle: CSS vars, font-faces, and a data-theme marker. */
  async setTheme(key: ThemeKey): Promise<void> {
    const cfg = await loadBrandConfig(key);

    // 1) CSS variables (logo, brand colors, typography tokens, etc.)
    const root = document.documentElement;
    Object.entries(cfg.cssVars || {}).forEach(([k, v]) => root.style.setProperty(k, v));

    // 2) Data attribute (handy for Tailwind theme-specific selectors if needed)
    root.setAttribute('data-theme', key);

    // 3) Fonts
    injectFontFaces(cfg.fontFaces);

    // 4) Persist + broadcast
    this.active.set(key);
    try { localStorage.setItem('txb.theme', key); } catch {}

    // Optional: smooth transition
    root.classList.add('txb-theme-transition');
    window.setTimeout(() => root.classList.remove('txb-theme-transition'), 150);

    console.log(`Theme switched to: ${key}`);
  }

  /** Call once on app start (or header init) */
  async initFromStorage() {
    const stored = (localStorage.getItem('txb.theme') as ThemeKey) || 'trexis';
    await this.setTheme(stored);
  }
}
