import { CommonModule } from '@angular/common';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import {
  Component,
  ViewEncapsulation,
  ChangeDetectionStrategy,
  ElementRef,
  HostListener,
  Input,
  Output,
  EventEmitter,
  signal
} from '@angular/core';
import { SelectModule } from 'primeng/select';

export interface TxbDropdownOption {
  id: string | number;
  label: string;
  value: string;
}

@Component({
  selector: 'txb-dropdown-default',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, SelectModule],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <p-select
      class="w-full px-3.5 py-1 rounded border border-gray-300 outline-none text-base text-text-primary"
      role="listbox"
      [style.width]="fixedWidth ?? null"
      [options]="options"
      optionLabel="label"
      optionValue="value"
      [placeholder]="placeholder"
      [formControl]="control"
    ></p-select>
  `
})
export class TxbDropdownDefaultComponent {
  constructor(private host: ElementRef<HTMLElement>) {}

  @Input() placeholder = 'Select';
  @Input() fixedWidth: string | null = '100%';

  @Input() options: TxbDropdownOption[] = [
    { id: 1, label: 'Option 1', value: 'option1' },
    { id: 2, label: 'Option 2', value: 'option2' },
    { id: 3, label: 'Option 3', value: 'option3' }
  ];

  @Input() control: FormControl<string | null> = new FormControl<string>('');
  @Output() valueChange = new EventEmitter<string>();
  @Output() optionSelected = new EventEmitter<TxbDropdownOption>();

  open = signal(false);
  selectedValue = signal<string | null>(null);
  selectedLabel = signal<string | null>(null);

  ngOnInit() {
    this.control.valueChanges.subscribe((val) => {
      const v = val ?? null;
      this.selectedValue.set(v);
      const opt = this.options.find(o => o.value === v);
      if (opt) {
        this.selectedLabel.set(opt.label);
        this.optionSelected.emit(opt);
        if (v !== null) this.valueChange.emit(v);
      } else {
        this.selectedLabel.set(null);
      }
    });
  }

  private updateSelectedLabelFromValue() {
    const v = this.selectedValue();
    if (!v) {
      this.selectedLabel.set(null);
      return;
    }
    const match = this.options.find(o => o.value === v);
    this.selectedLabel.set(match?.label ?? null);
  }

  @HostListener('document:mousedown', ['$event'])
  onDocClick(_e: MouseEvent) { /* p-select manages its own overlay */ }
}


