import { Component, computed, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { SessionService } from '../../services/session';
import { ReservationsService } from '../../services/reservations';
import { EvenementsService } from '../../services/evenements';
@Component({
  selector: 'app-mes-reservations',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './mes-reservations.html',
  styleUrl: './mes-reservations.css'
})
export class MesReservations {
  session = inject(SessionService);
  reservations = inject(ReservationsService);
  evenements = inject(EvenementsService);
  liste = computed(() => {
    const email = this.session.utilisateur()?.email;
    return email ? this.reservations.reservations().filter(r => r.email === email) : [];
  });
  titreEvenement(id: number): string {
    return this.evenements.trouver(id)?.titre ?? 'Événement supprimé';
  }
  annuler(id: number): void {
    const reservation = this.reservations.supprimer(id);
    if (reservation) {
      this.evenements.modifierPlaces(reservation.evenementId, -reservation.nbPlaces);
    }
  }
}