import { Injectable, signal ,  PLATFORM_ID, inject} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
type Theme = 'light' | 'dark';
@Injectable({ providedIn: 'root' })
export class ThemeService {
    private plateformId = inject(PLATFORM_ID);
  private mode = signal<Theme>(
     'light'
  );
  theme = this.mode.asReadonly();
  constructor() {
    if (isPlatformBrowser(this.plateformId)){
        const savedTheme = localStorage.getItem('eventhub-theme');
    
    this.mode.set(savedTheme === 'dark' ? 'dark' : 'light');
    this.appliquer();
  }}
  basculer(): void {
    if(
        !isPlatformBrowser(this.plateformId)
    ) return;
      this.mode.update(value => value === 'light' ? 'dark' : 'light');
    localStorage.setItem('eventhub-theme', this.mode());
    this.appliquer();
  }
  private appliquer(): void {
    if (!
        isPlatformBrowser(this.plateformId)
    )return;
    document.documentElement.setAttribute('data-theme', this.mode());
  }
}