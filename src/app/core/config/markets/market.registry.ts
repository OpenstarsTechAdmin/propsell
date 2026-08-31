import { MarketConfig, MarketId } from './market.model';
import { DUBAI_MARKET } from './dubai.market';
import { PUNE_MARKET } from './pune.market';

const MARKETS: Record<MarketId, MarketConfig> = {
  pune: PUNE_MARKET,
  dubai: DUBAI_MARKET,
};

export function getMarketConfig(id: MarketId): MarketConfig {
  return MARKETS[id] ?? PUNE_MARKET;
}
