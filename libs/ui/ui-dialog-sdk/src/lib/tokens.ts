import { InjectionToken, Provider, TemplateRef, Type } from '@angular/core';
import { Observable } from 'rxjs';

export interface UiDialogOpenOptions {
  content: Type<any>;
  headerComponent?: Type<any>;
  headerTemplate?: TemplateRef<any>;
  providers?: Provider[];
  modal?: boolean;
  dismissableMask?: boolean;
  closable?: boolean;
  showHeader?: boolean;
  appendTo?: 'body' | string | HTMLElement;
  baseZIndex?: number;
  styleClass?: string | string[];
  contentStyle?: Record<string, string | number>;
  data?: Record<string, any>;
}

export interface UiDialogRef<T = any> {
  close(result?: T): void;
  onClose: Observable<T | undefined>;
}

export interface UiDialogService {
  open<T = any>(opts: UiDialogOpenOptions): UiDialogRef<T>;
}

export const UI_DIALOG = new InjectionToken<UiDialogService>('UI_DIALOG');
export const UI_DIALOG_REF = new InjectionToken<UiDialogRef>('UI_DIALOG_REF');
export const UI_DIALOG_CONFIG = new InjectionToken<any>('UI_DIALOG_CONFIG');


