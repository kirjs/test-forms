import {Component, input, Input} from '@angular/core';

import {FieldTree} from '@angular/forms/signals';

@Component({
  selector: 'app-dynamic-form',
  standalone: true,
  template: `
    <form>

      TODO: Check if form().value() is of a type string or number, use the dynamic field component.
      iterate and recursively use 'app-dynamic-form' for each child
      only change this file


    </form>
  `,
})
export class DynamicFormComponent {
  readonly form = input.required<FieldTree<any>>();
}
