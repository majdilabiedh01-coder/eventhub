import { Injectable, computed, signal } from '@angular/core';
import { Utilisateur } from '../modeles/utilisateur';
@Injectable({ providedIn: 'root' })
export class SessionService {
  private utilisateurSignal = signal<Utilisateur | null>(null);
  utilisateur = this.utilisateurSignal.asReadonly();
  connecte = computed(() => this.utilisateurSignal() !== null);
  role = computed(() => this.utilisateurSignal()?.role ?? null);
  connecter(email: string, motDePasse: string): boolean {
    if (email === 'etudiant@iset.tn' && motDePasse === 'etudiant123') {
      this.utilisateurSignal.set({
        email, nom: 'Étudiant Démo', role: 'etudiant'
      });
      return true;
    }
    if (email === 'club@iset.tn' && motDePasse === 'club123') {
      this.utilisateurSignal.set({
        email, nom: 'Club Démo', role: 'organisateur'
      });
      return true;
    }
    return false;
  }
  deconnecter(): void {
    this.utilisateurSignal.set(null);
  }
}