import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EvenementsService } from '../../services/evenements';
import { ReservationsService } from '../../services/reservations';
import { SessionService } from '../../services/session';
import { nomComplet } from '../../validateurs/nom_complet';
import { placesDisponibles } from '../../validateurs/places-disponibles';
@Component({
  selector: 'app-reservation',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './reservation.html',
  styleUrl: './reservation.css'
  })
export class ReservationPage {
  fb = inject(FormBuilder);
  route = inject(ActivatedRoute);
  evenements = inject(EvenementsService);
  reservations = inject(ReservationsService);
  session = inject(SessionService);
  confirmation = false;
  id = Number(this.route.snapshot.paramMap.get('id'));
  evenement = this.evenements.trouver(this.id);
  restantes = this.evenement
    ? this.evenement.capacite - this.evenement.placesReservees : 0;
  formulaire = this.fb.nonNullable.group({
    nom: [this.session.utilisateur()?.nom ?? '', [Validators.required, nomComplet()]],
    telephone: ['', [Validators.required, Validators.pattern(/^[0-9]{8}$/)]],
    nbPlaces: [1, [Validators.required, Validators.min(1), Validators.max(4), placesDisponibles(this.restantes)]],
    reglement: [false, Validators.requiredTrue]
  });
  reserver(): void {
    if (this.formulaire.invalid || !this.evenement) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const utilisateur = this.session.utilisateur();
    if (!utilisateur) return;
    const valeurs = this.formulaire.getRawValue();
    this.reservations.ajouter({
      id: Date.now(),
      evenementId: this.id,
      email: utilisateur.email,
      nbPlaces: valeurs.nbPlaces,
      telephone: valeurs.telephone,
      dateReservation: new Date()
    });
    this.evenements.modifierPlaces(this.id, valeurs.nbPlaces);
    this.confirmation = true;
  }
}