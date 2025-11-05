import {Component, input, Input} from '@angular/core';
import { FormControl } from '@angular/forms';
import {Field, FieldTree} from '@angular/forms/signals';

@Component({
  selector: 'app-dynamic-field',
  standalone: true,
  template: `
    <div>
      <label>'label'</label>
      <input [field]="field()"/>
    </div>
  `,
  imports: [
    Field
  ]
})
export class DynamicFieldComponent {
  field =  input.required<FieldTree<any>>();
}
