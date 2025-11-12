import { Directive, TemplateRef } from '@angular/core';

@Directive({ selector: '[txbDialogHeader]', standalone: true })
export class TxbDialogHeaderDirective {
  constructor(public readonly tpl: TemplateRef<any>) {}
}

@Directive({ selector: '[txbDialogFooter]', standalone: true })
export class TxbDialogFooterDirective {
  constructor(public readonly tpl: TemplateRef<any>) {}
}


