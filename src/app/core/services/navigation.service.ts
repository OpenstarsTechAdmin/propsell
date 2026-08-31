import { Injectable, inject, signal, computed } from '@angular/core';
import { MarketService } from './market.service';

export type ViewKey = 'search' | 'market' | 'negotiate' | 'rera' | 'history';

export interface ViewMeta {
  title: string;
  subtitle: string;
}

@Injectable({ providedIn: 'root' })
export class NavigationService {
  private readonly market = inject(MarketService);

  activeView = signal<ViewKey>('search');

  meta = computed<ViewMeta>(() => this.market.views[this.activeView()]);

  navigate(view: ViewKey): void {
    this.activeView.set(view);
  }
}
