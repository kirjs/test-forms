import {Component, signal} from '@angular/core';
import {email, FieldPath, form, required, metadata, MetadataKey, createMetadataKey} from '@angular/forms/signals';
import {DynamicFormComponent} from './dynamic-form.component';

export const LABEL = createMetadataKey<string>();
export const TYPE = createMetadataKey<string>();
export const CHILDREN = createMetadataKey<string[]>();

type JsonSchema = {
  type: string,
  title?: string;
  required?: boolean,
  validators?: string[],
  properties?: Record<string, JsonSchema>,
  items?: JsonSchema;
};


function applyJsonSchema(schema: JsonSchema, p: FieldPath<any>) {
  metadata(p, TYPE, () => schema.type);

  if (schema.required) {
    required(p);
  }

  if (schema.validators?.includes('email')) {
    email(p);
  }

  if (schema.title) {
    metadata(p, LABEL, () => schema.title);
  }

  if (schema.type === 'object') {
    metadata(p, CHILDREN, () => Object.keys(schema.properties!));
    for (const [prop, subschema] of Object.entries(schema.properties!)) {
      applyJsonSchema(subschema, (p as any)[prop] as FieldPath<any>);
    }
  }

  // if (schema.type === 'array') {
  //   applyJsonSchema(schema.items!, (p));
  // }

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
    title: 'Mega form',
    type: 'object' as 'object',
    properties: {
      age: {
        type: 'number' as 'number',
        title: 'Cat Age',
        required: true,
      },

      name: {
        type: 'string' as 'string',
        title: 'Cat Name',
        required: true,
      },
      email: {
        type: 'string',
        title: 'email',
        validators: ['email']
      },
      friends: {
        type: 'array' as 'array',
        title: 'Friends',
        items: {
          type: 'object',
          properties: {
            name: {
              type: 'string' as 'string',
              title: "Friend's Name",
              required: true,
            },
            age: {
              type: 'number' as 'number',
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
    email: 'lol',
    friends: [
      {name: 'shashlyk', age: 44}
    ]
  });

  readonly form = form(this.cat, p => {
    applyJsonSchema(this.catSchema, p);
  })


}
