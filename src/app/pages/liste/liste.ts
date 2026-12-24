import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { EvenementsService } from '../../services/evenements';
import { CarteEvenement } from '../../composants/carte-evenement/carte-evenement';
import { FiltreEvenementsPipe } from '../../pipes/filtre-evenements';
import { TriEvenementsPipe } from '../../pipes/tri-evenements';
@Component({
  selector: 'app-liste',
  standalone: true,
  imports: [FormsModule, CarteEvenement, FiltreEvenementsPipe, TriEvenementsPipe],
  templateUrl: './liste.html',
  styleUrl: './liste.css'
})
export class Liste {
  service = inject(EvenementsService);
  recherche = signal('');
  categorie = signal('toutes');
  ordre = signal('date-asc');
  favoris = signal<number[]>([]);
  resultat = computed(() =>
    new TriEvenementsPipe().transform(
      new FiltreEvenementsPipe().transform(
        this.service.evenements(), this.recherche(), this.categorie()
      ), this.ordre()
    )
  );
  ajouterFavori(id: number): void {
    if (!this.favoris().includes(id)) {
      this.favoris.update(liste => [...liste, id]);
    }
  }
}