import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function nomComplet(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const mots = String(control.value ?? '').trim().split(/\\s+/);
    return mots.length >= 2 && mots[0] ? null : { nomComplet: true };
  };
}