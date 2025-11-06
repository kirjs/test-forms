import {Component, computed, input, Input} from '@angular/core';

import {Field, FieldTree} from '@angular/forms/signals';
import {CHILDREN, LABEL, TYPE} from './app';
import {JsonPipe} from '@angular/common';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  template: `
    <form>


      @if (type() === 'object') {
        @for (prop of children(); track prop) {
          <app-dynamic-form [form]="$any(form())[prop]"></app-dynamic-form>
        }
      }

      @if (type() === 'string' || type() === 'number') {
        <div class="field">
          <label for="">{{ label() }}</label>
          @if (type() === 'string') {
            <input type="text" [field]="form()">
          }
          @if (type() === 'number') {
            <input type="text" [field]="form()">
          }

          {{ form()().errors() | json }}!
        </div>
      }


    </form>
  `,
  imports: [
    Field,
    JsonPipe
  ]
})
export class DynamicFormComponent {
  readonly form = input.required<FieldTree<any>>();
  readonly label = computed(() => this.form()().metadata(LABEL));
  readonly type = computed(() => this.form()().metadata(TYPE));
  readonly children = computed(() => {
    return this.form()().metadata(CHILDREN) || [];
  });
}
