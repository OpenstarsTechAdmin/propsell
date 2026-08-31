import { MarketId } from '../app/core/config/markets/market.model';

export const environment = {
  production: false,
  market: 'dubai' as MarketId,
  googleMapsApiKey: 'AIzaSyBbL9HSm8pytKDWl6nroC158V3IFtnCQrc',
  /** Proxied in dev via proxy.conf.json */
  googleLoginUrl: '/api/auth/google/login',
};
