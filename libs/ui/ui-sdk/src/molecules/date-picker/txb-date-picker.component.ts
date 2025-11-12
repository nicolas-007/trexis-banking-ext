import { CommonModule } from '@angular/common';
import {Component, ViewEncapsulation} from '@angular/core';
import { DatePicker } from "primeng/datepicker";

@Component({
    selector: 'txb-date-picker',
    standalone: true,
    imports: [CommonModule, DatePicker],
    encapsulation: ViewEncapsulation.None,
    template: `<p-datePicker [styleClass]="'w-full'" size="small" [inline]="true"></p-datePicker>`
})
export class TxbDatePickerComponent {}
