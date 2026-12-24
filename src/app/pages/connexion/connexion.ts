import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { SessionService } from '../../services/session';
@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './connexion.html',
  styleUrl: './connexion.css'
})
export class Connexion {
  fb = inject(FormBuilder);
  session = inject(SessionService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  erreur = '';
  formulaire = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required]
  });
  connecter(): void {
    if (this.formulaire.invalid) {
      this.formulaire.markAllAsTouched();
      return;
    }
    const { email, motDePasse } = this.formulaire.getRawValue();
    if (this.session.connecter(email, motDePasse)) {
      const retour = this.route.snapshot.queryParamMap.get('retour') || '/evenements';
      this.router.navigateByUrl(retour);
    } else {
      this.erreur = 'Adresse e-mail ou mot de passe incorrect.';
    }
  }
}