import { Pipe, PipeTransform } from '@angular/core';
import { Evenement } from '../modeles/evenement';
@Pipe({ name: 'filtreEvenements', standalone: true })
export class FiltreEvenementsPipe implements PipeTransform {
  transform(liste: Evenement[], recherche: string, categorie: string): Evenement[] {
    const mot = recherche.trim().toLowerCase();
    return liste.filter(e => {
      const texteOk = !mot ||
        e.titre.toLowerCase().includes(mot) ||
        e.club.toLowerCase().includes(mot);
      const categorieOk = categorie === 'toutes' || e.categorie === categorie;
      return texteOk && categorieOk;
    });
  }
}