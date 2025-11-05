import {Component, input} from '@angular/core';

import {DynamicFormComponent} from './dynamic-form.component';
import {FormGroup} from "@angular/forms";
import {FieldTree} from '@angular/forms/signals';

@Component({
  selector: 'app-dynamic-array',
  standalone: true,
  imports: [],
  template: `
    <div>
<!--      <label>{{ label() }}</label>-->
<!--&lt;!&ndash;      @for (control of array() track control) {&ndash;&gt;-->
<!--&lt;!&ndash;        <app-dynamic-form [form]="control"/>&ndash;&gt;-->
<!--&lt;!&ndash;      }&ndash;&gt;-->
<!--      <button (click)="addItem()">Add</button>-->
    </div>
  `,
})
export class DynamicArrayComponent {
  array = input.required<FieldTree<any[]>>();


//   addItem() {
//     this.array().control.push(new FormGroup({}));
//   }
}
