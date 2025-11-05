import {Component,  signal} from '@angular/core';
import {email, FieldPath, form, required, metadata} from '@angular/forms/signals';
import {DynamicFormComponent} from './dynamic-form.component';


type JsonSchema = {
  type: 'object' | 'string' | 'number' | 'array';
  title?: string;
  required?: boolean,
  validators: string[],
  properties?: {
    [key: string]: JsonSchema;
  };
  items?: JsonSchema;
};

function makeSchema(schema: JsonSchema, p: FieldPath<any>) {
  if (schema.required) {
    required(p);
  }

  if (schema.validators?.includes('email')) {
    email(p);
  }

  if(schema.title){
    metadata()
  }
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [DynamicFormComponent],
  template: `
    <h1>My App</h1>

    <app-dynamic-form [form]="form"></app-dynamic-form>

  `,
})
export class App {
  readonly catSchema = {
    type: 'object',
    properties: {
      name: {
        type: 'string',
        title: 'Cat Name',
        required: true,
      },
      age: {
        type: 'number',
        title: 'Cat Age',
        required: true,
      },
      friends: {
        type: 'array',
        title: 'Friends',
        items: {
          type: 'object',
          properties: {
            name: {
              type: 'string',
              title: "Friend's Name",
              required: true,
            },
            age: {
              type: 'number',
              title: "Friend's Age",
              required: true,
            }
          },

        }
      }
    },

  };

  readonly cat = signal({
    name: 'pirojok-the-cat',
    age: 4,
    friends: [
      {name: 'shashlyk', age: 44}
    ]
  });

  readonly form = form(this.cat)


}
