import { Component, input, output } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Evenement } from '../../modeles/evenement';
import { EtatPlacesPipe } from '../../pipes/etat-places';
@Component({
  selector: 'app-carte-evenement',
  standalone: true,
  imports: [DatePipe, RouterLink, EtatPlacesPipe],
  templateUrl: './carte-evenement.html',
  styleUrl: './carte-evenement.css'
})
export class CarteEvenement {
  evenement = input.required<Evenement>();
  favori = output<number>();
  estPasse(): boolean {
    return this.evenement().date.getTime() < Date.now();
  }
}