import { EnvironmentProviders, Injector, importProvidersFrom, makeEnvironmentProviders } from '@angular/core';
import { providePrimeNG } from 'primeng/config';
import { MessageService } from 'primeng/api';
import { DialogService, DynamicDialogModule } from 'primeng/dynamicdialog';
import { Observable, Subject } from 'rxjs';
import { UI_DIALOG, UiDialogOpenOptions, UiDialogService } from '@trexis/ui-dialog-sdk';
import { UI_TOAST, UiToastService } from '@trexis/ui-toast-sdk';
import { PrimengDialogContainerComponent } from './primeng-dialog-container.component';

export function provideUiPrimengHost(): EnvironmentProviders {
  return makeEnvironmentProviders([
    providePrimeNG(),
    importProvidersFrom(DynamicDialogModule),
    MessageService,
    DialogService,
    {
      provide: UI_TOAST,
      deps: [MessageService],
      useFactory: (messages: MessageService): UiToastService => ({
        add: (m) => {
          const pMsg: any = { ...m };
          if ((m as any).link) {
            pMsg.data = { link: (m as any).link };
          }
          messages.add(pMsg);
        },
        clear: (key?) => messages.clear(key)
      })
    },
    {
      provide: UI_DIALOG,
      deps: [DialogService, Injector],
      useFactory: (dialogs: DialogService, _root: Injector): UiDialogService => ({
        open<T>(opts: UiDialogOpenOptions) {
          const styleClass = Array.isArray(opts.styleClass) ? opts.styleClass.join(' ') : (opts.styleClass || '');
          const ref = dialogs.open(PrimengDialogContainerComponent, {
            data: { opts },
            modal: opts.modal,
            dismissableMask: opts.dismissableMask,
            closable: opts.closable,
            showHeader: opts.showHeader,
            appendTo: opts.appendTo,
            baseZIndex: opts.baseZIndex,
            styleClass,
            contentStyle: opts.contentStyle
          });
          const hasOnClose = !!(ref as any)?.onClose;
          if (!ref || !hasOnClose) {
            const done$ = new Subject<T | undefined>();
            done$.complete();
            return {
              close: (_?: T) => {},
              onClose: done$.asObservable()
            };
          }
          return {
            close: (r?: T) => ref.close(r),
            onClose: ref.onClose as unknown as Observable<T | undefined>
          };
        }
      })
    }
  ]);
}


