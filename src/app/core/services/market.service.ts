import { Injectable, inject } from '@angular/core';
import { MARKET_CONFIG } from '../config/markets/market.tokens';
import { MarketConfig, MarketId } from '../config/markets/market.model';

@Injectable({ providedIn: 'root' })
export class MarketService {
  private readonly config = inject(MARKET_CONFIG);

  readonly id: MarketId = this.config.id;
  readonly brand = this.config.brand;
  readonly location = this.config.location;
  readonly copy = this.config.copy;
  readonly landing = this.config.landing;
  readonly views = this.config.views;
  readonly sampleData = this.config.sampleData;

  logoForTheme(theme: 'light' | 'dark'): string {
    return theme === 'dark' ? this.brand.logoDark : this.brand.logoLight;
  }
}
