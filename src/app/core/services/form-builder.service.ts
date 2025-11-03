import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class FormBuilderService {
  constructor(private readonly fb: FormBuilder) {}

  createFormFromModel(
    model: Record<string, any>,
    validators: any = {}
  ): FormGroup {
    const formGroup = this.fb.group(model);

    for (const key in validators) {
      if (formGroup.get(key)) {
        formGroup.get(key)?.setValidators(validators[key]);
      }
    }

    formGroup.updateValueAndValidity();
    return formGroup;
  }
}
