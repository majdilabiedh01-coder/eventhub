import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
export function placesDisponibles(restantes: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valeur = Number(control.value);
    if (!control.value) return null;
    return valeur <= restantes ? null : { placesInsuffisantes: true };
  };
}