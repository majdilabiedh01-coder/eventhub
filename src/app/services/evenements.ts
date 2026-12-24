import { Injectable, signal } from '@angular/core';
import { Evenement } from '../modeles/evenement';
import { EVENEMENTS_INITIAUX } from '../donnees/evenements';
@Injectable({ providedIn: 'root' })
export class EvenementsService {
  private liste = signal<Evenement[]>(EVENEMENTS_INITIAUX);
  evenements = this.liste.asReadonly();
  trouver(id: number): Evenement | undefined {
    return this.liste().find(e => e.id === id);
  }
  ajouter(evenement: Evenement): void {
    this.liste.update(liste => [...liste, evenement]);
  }
  modifierPlaces(id: number, variation: number): void {
    this.liste.update(liste => liste.map(e =>
      e.id === id
        ? { ...e, placesReservees: Math.max(0, Math.min(e.capacite, e.placesReservees + variation)) }
        : e
    ));
  }
}