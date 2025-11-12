import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from '@angular/core';

export interface TxbToastConfig {
  key?: string;
  position?: 'top-left' | 'top-right' | 'top-center' | 'bottom-left' | 'bottom-right' | 'bottom-center';
  baseZIndex?: number;
  colors?: {
    error?: string;
    success?: string;
    info?: string;
    default?: string;
  };
}

export const TXB_TOAST_CONFIG = new InjectionToken<TxbToastConfig>('TXB_TOAST_CONFIG');

export function provideTxbToast(config?: TxbToastConfig): EnvironmentProviders {
  return makeEnvironmentProviders([
    { provide: TXB_TOAST_CONFIG, useValue: config ?? {} }
  ]);
}


