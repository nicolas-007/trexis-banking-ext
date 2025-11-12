import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, Input, ViewEncapsulation } from '@angular/core';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { TxbCalendarComponent } from '../../molecules/calendar/txb-calendar.component';
import { TxbMemoInputComponent } from '../../molecules/memo-input/txb-memo-input.component';

@Component({
  selector: 'txb-date-memo-frame',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, TxbCalendarComponent, TxbMemoInputComponent],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
  template: `
    <div class="flex flex-col items-start gap-2.5 p-4 w-full max-w-[390px]">
      <txb-calendar
        [formControl]="dateControl"
        [firstDayOfWeek]="firstDayOfWeek"
        [minDate]="minDate"
        [disabledDates]="disabledDates"
        [disabledDays]="disabledDays"
      ></txb-calendar>

      <div class="w-6 h-6 opacity-0"></div>

      <txb-memo-input
        [formControl]="memoControl"
        [maxCharacters]="maxCharacters"
        [label]="memoLabel"
        [placeholder]="memoPlaceholder"
      ></txb-memo-input>
    </div>
  `
})
export class TxbDateMemoFrameComponent {
  @Input({ required: true }) dateControl!: FormControl<Date | null>;
  @Input({ required: true }) memoControl!: FormControl<string | null>;

  @Input() firstDayOfWeek: 0 | 1 = 0;
  @Input() minDate: Date | null = null;
  @Input() disabledDates: Date[] = [];
  @Input() disabledDays: number[] = [];

  @Input() maxCharacters = 80;
  @Input() memoLabel = 'Memo (optional)';
  @Input() memoPlaceholder = 'What is this for?';
}


