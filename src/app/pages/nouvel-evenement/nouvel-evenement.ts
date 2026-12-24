import { Component, inject } from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  AbstractControl,
  ValidationErrors
} from '@angular/forms';

import { Router } from '@angular/router';
import { EvenementsService } from '../../services/evenements';
import { Evenement, Categorie } from '../../modeles/evenement';

// Validateur personnalisé : dateFuture
function dateFuture(control: AbstractControl): ValidationErrors | null {
  if (!control.value) {
    return null;
  }

  const date = new Date(control.value);

  if (isNaN(date.getTime()) || date.getTime() <= Date.now()) {
    return { dateFuture: true };
  }

  return null;
}

@Component({
  selector: 'app-nouvel-evenement',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './nouvel-evenement.html',
  styleUrl: './nouvel-evenement.css'
})
export class NouvelEvenement {

  private fb = inject(FormBuilder);
  private router = inject(Router);
  private service = inject(EvenementsService);

  form = this.fb.group({
    titre: ['', [
      Validators.required,
      Validators.minLength(5),
      Validators.maxLength(60)
    ]],

    description: ['', [
      Validators.required,
      Validators.minLength(20)
    ]],

    categorie: ['atelier', Validators.required],

    club: [''],
    lieu: [''],

    date: ['', [
      Validators.required,
      dateFuture
    ]],

    capacite: [5, [
      Validators.required,
      Validators.min(5),
      Validators.pattern(/^[0-9]+$/)
    ]],

    gratuit: [false]
  });

  publier(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const valeur = this.form.value;

    const liste = this.service.evenements();

    const nouvelId = Math.max(
      0,
      ...liste.map(e => e.id)
    ) + 1;

    const evenement: Evenement = {
      id: nouvelId,
      titre: valeur.titre!,
      description: valeur.description!,
      categorie: valeur.categorie as Categorie,
      club: valeur.club || '',
      lieu: valeur.lieu || '',
      date: new Date(valeur.date!),
      capacite: Number(valeur.capacite),
      placesReservees: 0,
      gratuit: valeur.gratuit ?? false
    };

    this.service.ajouter(evenement);

    this.router.navigate(['/evenements', nouvelId]);
  }
}