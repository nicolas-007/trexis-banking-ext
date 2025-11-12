import { InjectionToken } from '@angular/core';

export interface UiToastMessage {
  key?: string;
  severity: 'success' | 'info' | 'warn' | 'error';
  summary?: string;
  detail?: string;
  life?: number;
  sticky?: boolean;
  data?: any;
}

export interface UiToastService {
  add(msg: UiToastMessage): void;
  clear(key?: string): void;
}

export const UI_TOAST = new InjectionToken<UiToastService>('UI_TOAST');


