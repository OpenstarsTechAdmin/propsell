import { MarketId } from '../app/core/config/markets/market.model';

export const environment = {
  production: true,
  market: 'dubai' as MarketId,
  googleMapsApiKey: 'AIzaSyBbL9HSm8pytKDWl6nroC158V3IFtnCQrc',
  /** Direct API host when no same-origin /api proxy is present */
  googleLoginUrl: 'https://api.agentsuite.co/auth/google/login',
};
