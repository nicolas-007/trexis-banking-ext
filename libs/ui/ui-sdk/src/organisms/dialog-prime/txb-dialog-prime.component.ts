import { CommonModule, NgComponentOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ContentChild,
  EventEmitter,
  Injector,
  Input,
  Output,
  Provider,
  TemplateRef,
  Type,
  ViewEncapsulation
} from '@angular/core';
import { DialogModule } from 'primeng/dialog';
import { TxbDialogHeaderDirective, TxbDialogFooterDirective } from './header-footer.directives';
import { TXB_PRIME_DIALOG_DATA, TxbPrimeDialogRef } from './tokens';

type DialogPosition =
  | 'center' | 'top' | 'bottom' | 'left' | 'right'
  | 'topleft' | 'topright' | 'bottomleft' | 'bottomright';

@Component({
  selector: 'txb-dialog-prime',
  standalone: true,
  imports: [CommonModule, DialogModule, NgComponentOutlet],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  styles: [
    `
      :host ::ng-deep .p-dialog .p-dialog-content {
        /* Let consumers control padding via projected content */
        padding: 0;
      }
    `
  ],
  template: `
    <p-dialog
      [(visible)]="_visible"
      (visibleChange)="onVisibleChange($event)"
      [modal]="modal"
      [dismissableMask]="dismissableMask"
      [showHeader]="showHeader"
      [closable]="closable"
      [position]="position"
      [style]="style"
      [styleClass]="styleClass"
      [contentStyle]="contentStyle"
      [contentStyleClass]="contentStyleClass"
      [maskStyleClass]="maskStyleClass"
      [breakpoints]="breakpoints"
      [appendTo]="appendTo"
      [baseZIndex]="baseZIndex"
      [autoZIndex]="autoZIndex"
      [closeOnEscape]="closeOnEscape"
      [blockScroll]="blockScroll"
      [maximizable]="maximizable"
      (onShow)="show.emit()"
      (onHide)="handleHide()"
      [ariaLabel]="ariaLabel || null"
    >
      <!-- Header -->
      <ng-container *ngIf="headerTpl">
        <ng-template pTemplate="header">
          <ng-container *ngTemplateOutlet="headerTpl"></ng-container>
        </ng-template>
      </ng-container>

      <!-- Body -->
      <ng-container *ngIf="component; else projected">
        <ng-container *ngComponentOutlet="component; injector: childInjector"></ng-container>
      </ng-container>
      <ng-template #projected>
        <ng-content></ng-content>
      </ng-template>

      <!-- Footer -->
      <ng-container *ngIf="footerTpl">
        <ng-template pTemplate="footer">
          <ng-container *ngTemplateOutlet="footerTpl"></ng-container>
        </ng-template>
      </ng-container>
    </p-dialog>
  `
})
export class TxbDialogPrimeComponent {
  constructor(private injector: Injector) {}
  // ---------- Visibility (two-way) ----------
  @Input() set visible(v: boolean) { this._visible = !!v; }
  @Output() visibleChange = new EventEmitter<boolean>();
  _visible = false;

  // ---------- PrimeNG Dialog Inputs (most-used) ----------
  @Input() modal = true;
  @Input() dismissableMask = false;
  @Input() showHeader = true;
  @Input() closable = true;
  @Input() position: DialogPosition = 'center';

  @Input() style: Record<string, any> | null = { width: '25rem' };
  @Input() styleClass: any = '';
  @Input() contentStyle: Record<string, any> | null = null;
  @Input() contentStyleClass = '';
  @Input() maskStyleClass = '';

  /** Example: { '1199px': '75vw', '575px': '95vw' } */
  @Input() breakpoints: Record<string, string> | null = { '960px': '92vw', '640px': '96vw', '480px': '98vw' };

  @Input() appendTo: any = 'body';
  @Input() baseZIndex = 1000;
  @Input() autoZIndex = true;
  @Input() closeOnEscape = true;
  @Input() blockScroll = true;
  @Input() maximizable = false;
  @Input() ariaLabel: string | null = null;

  // ---------- Content-projection templates ----------
  @ContentChild(TxbDialogHeaderDirective, { read: TemplateRef }) headerTpl?: TemplateRef<any>;
  @ContentChild(TxbDialogFooterDirective, { read: TemplateRef }) footerTpl?: TemplateRef<any>;

  // ---------- Component mode (optional) ----------
  @Input() component?: Type<unknown> | null;
  @Input() data?: unknown;
  @Input() providers: Provider[] = [];

  // ---------- Outputs ----------
  @Output() show = new EventEmitter<void>();
  @Output() hide = new EventEmitter<void>();
  @Output() closed = new EventEmitter<any>(); // emits payload from ref.close(payload)

  // Child injector to pass DATA + REF into the component-mode child
  get childInjector(): Injector | undefined {
    if (!this.component) return undefined;
    const ref = new TxbPrimeDialogRef<any>((result?: any) => this.close(result));
    return Injector.create({
      providers: [
        { provide: TXB_PRIME_DIALOG_DATA, useValue: this.data },
        { provide: TxbPrimeDialogRef, useValue: ref },
        ...this.providers
      ],
      parent: this.injector
    });
  }

  // ---------- API ----------
  onVisibleChange(v: boolean) {
    this._visible = v;
    this.visibleChange.emit(v);
  }

  close(result?: any) {
    // emit once with the payload and hide the dialog
    this._pendingResult = result;
    this._visible = false;
    this.visibleChange.emit(false);
  }

  handleHide() {
    // dialog finished closing
    const result = this._pendingResult;
    this._pendingResult = undefined;
    this.hide.emit();
    this.closed.emit(result);
  }

  private _pendingResult: any;
}


