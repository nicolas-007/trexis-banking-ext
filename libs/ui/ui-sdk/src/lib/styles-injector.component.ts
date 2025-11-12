import { Component, ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'trexis-ui-sdk-styles',
  standalone: true,
  // No DOM, just inject global CSS into <head>
  template: '',
  encapsulation: ViewEncapsulation.None,
  // Path is relative to THIS file
  styleUrls: ['../styles.generated.css']
})
export class StylesInjectorComponent {}
