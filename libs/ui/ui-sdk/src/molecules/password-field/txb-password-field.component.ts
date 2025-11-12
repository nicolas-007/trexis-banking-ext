import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'txb-password-field',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block w-full' },
  template: `
    <div class="flex items-center justify-between px-3.5 py-[9px] bg-white rounded border border-surface-300">
      <input
        [type]="show ? 'text' : 'password'"
        [placeholder]="placeholder"
        [formControl]="control"
        [disabled]="disabled"
        [attr.aria-label]="ariaLabel || 'Password'"
        [attr.autocomplete]="autocomplete"
        class="w-full outline-none text-base text-text-primary placeholder:text-text-secondary"
        (keydown.enter)="emitEnter()"
      />
      <button
        type="button"
        class="relative w-[25px] h-[25px] shrink-0"
        [attr.aria-label]="show ? 'Hide password' : 'Show password'"
        (click)="toggle()"
      >
        <img class="w-full h-full" [alt]="show ? 'Hide password' : 'Show password'" [src]="iconShowHide()" />
      </button>
    </div>
  `
})
export class TxbPasswordFieldComponent {
  @Input() control: FormControl<string | null> = new FormControl<string>('');
  @Input() placeholder = 'Enter Password';
  @Input() disabled = false;
  @Input() ariaLabel: string | null = null;
  @Input() autocomplete = 'current-password';

  // Optional custom icons
  @Input() showIconSrc = '/assets/trexis/icons/ui-visibility.svg';
  @Input() hideIconSrc = '/assets/trexis/icons/ui-eye.svg';

  @Output() enter = new EventEmitter<string>();
  show = false;

  toggle() { this.show = !this.show; }
  iconShowHide() { return this.show ? this.hideIconSrc : this.showIconSrc; }
  emitEnter() { this.enter.emit((this.control?.value ?? '') as string); }
}


