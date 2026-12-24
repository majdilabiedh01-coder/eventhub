import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SessionService } from '../../services/session';
import { ReservationsService } from '../../services/reservations';
import { ThemeService } from '../../services/theme';
@Component({
  selector: 'app-en-tete',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './en-tete.html',
  styleUrl: './en-tete.css'
})
export class EnTete {
  session = inject(SessionService);
  reservations = inject(ReservationsService);
  theme = inject(ThemeService);
  deconnecter(): void {
    this.session.deconnecter();
  }
}