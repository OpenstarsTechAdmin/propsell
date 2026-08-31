import { Injectable, signal, effect, computed, inject } from '@angular/core';
import { MarketService } from './market.service';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly market = inject(MarketService);
  private readonly STORAGE_KEY = 'aqari-theme';

  theme = signal<Theme>(this.getInitialTheme());

  readonly logoSrc = computed(() => this.market.logoForTheme(this.theme()));

  constructor() {
    effect(() => {
      const t = this.theme();
      document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : '');
      localStorage.setItem(this.STORAGE_KEY, t);
    });
  }

  toggle(): void {
    this.theme.update(t => (t === 'dark' ? 'light' : 'dark'));
  }

  private getInitialTheme(): Theme {
    const stored = localStorage.getItem(this.STORAGE_KEY) as Theme | null;
    return stored ?? 'light';
  }
}
