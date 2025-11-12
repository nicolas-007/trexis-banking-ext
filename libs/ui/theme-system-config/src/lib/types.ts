export type FontFormat = 'woff2' | 'woff2-variations';

export interface BrandFontFace {
  family: string;                // 'Montserrat'
  src: Array<{ url: string; format: FontFormat }>;
  weight?: string;               // '100 900' for variable, or '400'
  style?: 'normal' | 'italic';
  display?: 'swap' | 'optional' | 'fallback' | 'block';
  unicodeRange?: string;         // optional subset ranges
  preload?: boolean;             // add <link rel="preload" as="font">
  crossOrigin?: '' | 'anonymous' | 'use-credentials';
}

export interface BrandThemeConfig {
  preset: any;                   // Prime preset
  cssVars: Record<string, string>;
  options?: { darkModeSelector?: string; cssLayer?: { name: string; order: string } };
  ripple?: boolean;
  inputStyle?: 'outlined' | 'filled';
  fontFaces?: BrandFontFace[];   // @font-face definitions
  utilitiesCss?: string;         // Brand utility CSS (.txb-* classes)
}
