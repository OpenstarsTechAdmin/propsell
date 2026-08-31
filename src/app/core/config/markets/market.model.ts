import {
  LandingNavLink,
  LandingProjectCard,
  LandingServiceCard,
} from '../../data/home.data';
import { MarketStat } from '../../models/market.model';

export type MarketId = 'pune' | 'dubai';

export interface MarketBrand {
  name: string;
  logoLight: string;
  logoDark: string;
  railLogo: string;
  favicon: string;
}

export interface MarketLocation {
  city: string;
  country: string;
  mapCenter: { lat: number; lng: number };
  defaultLocality: string;
  currencySymbol: string;
  preferredLocalities: string;
}

export interface MarketCopy {
  pageTitle: string;
  heroHeadline: string;
  heroImage: string;
  searchPlaceholder: string;
  searchFooterLine: string;
  landingAssistantLine: string;
  landingFooterText: string;
  landingFooterCopyright: string;
  budgetChatQuery: string;
  welcomeSignedOut: string;
  welcomeSignedIn: string;
  complianceLabel: string;
  marketSectionTitle: string;
  siteVisitPrompt: string;
}

export interface MarketViewMeta {
  title: string;
  subtitle: string;
}

export interface MarketViews {
  search: MarketViewMeta;
  market: MarketViewMeta;
  negotiate: MarketViewMeta;
  rera: MarketViewMeta;
  history: MarketViewMeta;
}

export interface MarketLanding {
  footerLinks: LandingNavLink[];
  recommendedProjects: LandingProjectCard[];
  affordableProjects: LandingProjectCard[];
  serviceCards: LandingServiceCard[];
}

export interface MarketDistrictRow {
  emoji: string;
  name: string;
  avgRent: string;
  meta: string;
  barWidth: number;
}

export interface MarketTrendRow {
  district: string;
  avgRent: string;
  yoyChange: string;
  yoyType: 'up' | 'down' | 'neutral';
  occupancy: string;
  yield: string;
}

export interface MarketSampleData {
  stats: MarketStat[];
  districts: MarketDistrictRow[];
  trendRows: MarketTrendRow[];
}

export interface MarketConfig {
  id: MarketId;
  brand: MarketBrand;
  location: MarketLocation;
  copy: MarketCopy;
  landing: MarketLanding;
  views: MarketViews;
  sampleData: MarketSampleData;
}
