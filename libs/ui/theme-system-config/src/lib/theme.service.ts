import { Injectable, inject } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { BrandThemeConfig, BrandFontFace } from './types';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private doc = inject(DOCUMENT);
  private utilitiesEl?: HTMLStyleElement;
  private fontEl?: HTMLStyleElement;

  apply(config: BrandThemeConfig) {
    // 1) CSS variables → :root
    const root = this.doc.documentElement;
    Object.entries(config.cssVars).forEach(([k, v]) => root.style.setProperty(k, v));

    // 2) Utilities CSS (.txb-*) – replace if exists
    this.utilitiesEl?.remove();
    if (config.utilitiesCss) {
      this.utilitiesEl = this.doc.createElement('style');
      this.utilitiesEl.setAttribute('data-brand-utilities', 'trexis');
      this.utilitiesEl.textContent = config.utilitiesCss;
      this.doc.head.appendChild(this.utilitiesEl);
    }

    // 3) Fonts via @font-face
    this.injectFontFaces(config.fontFaces ?? []);
  }

  applyCssVars(vars: Record<string, string>) {
    const root = this.doc.documentElement;
    Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
  }

  setPrimePreset(preset: any) {
    // Note: PrimeNG preset configuration will be handled at bootstrap via providePrimeNG
    console.log('Theme preset applied:', preset);
  }

  private injectFontFaces(faces: BrandFontFace[]) {
    // Remove previous font elements
    this.fontEl?.remove();
    this.doc.querySelectorAll('link[data-ds-font-preload]').forEach(e => e.remove());

    if (!faces.length) return;

    // Optional: preload
    faces.forEach(face => {
      if (!face.preload) return;
      const firstSrc = face.src[0];
      if (!firstSrc) return;
      const link = this.doc.createElement('link');
      link.rel = 'preload';
      link.as = 'font';
      link.href = firstSrc.url;
      link.type = 'font/woff2';
      if (face.crossOrigin !== undefined) link.crossOrigin = face.crossOrigin;
      link.setAttribute('data-ds-font-preload', '1');
      this.doc.head.appendChild(link);
    });

    // Build @font-face CSS
    const rules: string[] = [];
    for (const face of faces) {
      const src = face.src
        .map(s => `url("${s.url}")${s.format ? ` format("${s.format}")` : ''}`)
        .join(', ');
      rules.push(`
@font-face {
  font-family: "${face.family}";
  font-style: ${face.style || 'normal'};
  font-weight: ${face.weight || '400'};
  font-display: ${face.display ?? 'swap'};
  src: ${src};
}`);
    }

    this.fontEl = this.doc.createElement('style');
    this.fontEl.setAttribute('data-ds-font', '1');
    this.fontEl.textContent = rules.join('\n');
    this.doc.head.appendChild(this.fontEl);
  }
}
