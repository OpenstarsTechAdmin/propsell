import { InjectionToken } from '@angular/core';
import { MarketConfig } from './market.model';

export const MARKET_CONFIG = new InjectionToken<MarketConfig>('MARKET_CONFIG');
