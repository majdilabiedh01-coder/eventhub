import { Component, inject, input } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { EvenementsService } from '../../services/evenements';
import { SessionService } from '../../services/session';
import { ReservationsService } from '../../services/reservations';
import { EtatPlacesPipe } from '../../pipes/etat-places';
@Component({
  selector: 'app-detail',
  standalone: true,
  imports: [DatePipe, RouterLink, EtatPlacesPipe],
  templateUrl: './detail.html',
  styleUrl: './detail.css'
})
export class Detail {
  readonly Date = Date;
  id = input.required<string>();
  evenements = inject(EvenementsService);
  session = inject(SessionService);
  reservations = inject(ReservationsService);
  get evenement() {
    return this.evenements.trouver(Number(this.id()));
  }
  get dejaInscrit(): boolean {
    const email = this.session.utilisateur()?.email;
    return !!email && this.reservations.dejaInscrit(email, Number(this.id()));
  }
}