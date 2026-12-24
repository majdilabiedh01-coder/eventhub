import { Injectable, signal } from '@angular/core';
import { Reservation } from '../modeles/reservation';
@Injectable({ providedIn: 'root' })
export class ReservationsService {
  private liste = signal<Reservation[]>([]);
  reservations = this.liste.asReadonly();
  pourUtilisateur(email: string): Reservation[] {
    return this.liste().filter(r => r.email === email);
  }
  ajouter(reservation: Reservation): void {
    this.liste.update(liste => [...liste, reservation]);
      }
  supprimer(id: number): Reservation | undefined {
    const reservation = this.liste().find(r => r.id === id);
    this.liste.update(liste => liste.filter(r => r.id !== id));
    return reservation;
  }
  nombrePourUtilisateur(email: string): number {
    return this.pourUtilisateur(email).length;
  }
  dejaInscrit(email: string, evenementId: number): boolean {
    return this.liste().some(r =>
      r.email === email && r.evenementId === evenementId
    );
  }
}