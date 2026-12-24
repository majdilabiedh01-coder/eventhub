import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';
@Pipe({ name: 'triEvenements', standalone: true })
export class TriEvenementsPipe implements PipeTransform {
  transform(liste: Evenement[], ordre: string): Evenement[] {
    const copie = [...liste];
    if (ordre === 'date-desc') {
      return copie.sort((a, b) => b.date.getTime() - a.date.getTime());
    }
    if (ordre === 'places') {
      return copie.sort((a, b) =>
        (a.capacite - a.placesReservees) - (b.capacite - b.placesReservees)
      );
    }
    return copie.sort((a, b) => a.date.getTime() - b.date.getTime());
  }
}