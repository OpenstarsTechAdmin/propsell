import { MarketConfig } from './market.model';

export const DUBAI_MARKET: MarketConfig = {
  id: 'dubai',
  brand: {
    name: 'Danube Properties',
    logoLight: '/images/DanubeLogo.png',
    logoDark: '/images/DanubeLogo.png',
    railLogo: '/images/DanubeMobileLogo.png',
    favicon: '/Danube.ico',
  },
  location: {
    city: 'Dubai',
    country: 'UAE',
    mapCenter: { lat: 25.2048, lng: 55.2708 },
    defaultLocality: 'Dubai',
    currencySymbol: 'AED',
    preferredLocalities: 'Marina, JVC, Business Bay…',
  },
  copy: {
    pageTitle: 'Danube Properties — Dubai Real Estate',
    heroHeadline: 'Projects. Pricing. DLD. Search.',
    heroImage: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=1600&q=80',
    searchPlaceholder: 'Try: 2 bedroom in Dubai Marina under 2M AED',
    searchFooterLine: 'Rahaa · Live property data · DLD listings · Dubai market insights',
    landingAssistantLine:
      'Sign in for a more personalized experience with Rahaa, your Dubai real estate assistant.',
    landingFooterText:
      'Danube Properties helps buyers explore DLD-registered projects across Dubai. Sample listings shown for illustration — chat with Rahaa for live project data.',
    landingFooterCopyright: 'Danube Properties · Dubai Real Estate',
    budgetChatQuery: 'Show me 2 bedroom apartments in Dubai under 2M AED that I can afford',
    welcomeSignedOut:
      "Welcome — I'm Rahaa, your real estate assistant for Dubai.<br><br>Sign in to search projects by community, bedrooms, budget, and developer.",
    welcomeSignedIn:
      'Welcome — I\'m Rahaa, your real estate assistant.<br><br>Ask about projects, pricing, amenities, handover timelines, and DLD details. Try: "2 bedroom in Dubai Marina under 2M AED".',
    complianceLabel: 'DLD',
    marketSectionTitle: 'Dubai Market Now',
    siteVisitPrompt: 'Schedule a viewing for a 2 bedroom in Dubai Marina',
  },
  landing: {
    footerLinks: [
      { label: 'Market', route: '/market' },
      { label: 'Negotiate', route: '/negotiate' },
      { label: 'DLD', route: '/rera' },
    ],
    recommendedProjects: [
      {
        id: 1,
        name: 'Bayz by Danube',
        price: 'AED 1.2M onwards',
        specs: 'Studio–3 BR · Business Bay · Under Construction',
        image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=600&q=80',
        badge: 'Recommended for your budget',
        badgeTone: 'green',
      },
      {
        id: 2,
        name: 'Eleganz by Danube',
        price: 'AED 980K – 2.4M',
        specs: '1–3 BR · JVC · Ready Soon',
        image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80',
        badge: 'Recommended for JVC',
        badgeTone: 'orange',
      },
    ],
    affordableProjects: [
      {
        id: 3,
        name: 'Sparklz by Danube',
        price: 'AED 750K onwards',
        specs: 'Studio · Al Furjan',
        image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=600&q=80',
        badge: 'Within budget',
        badgeTone: 'orange',
      },
      {
        id: 4,
        name: 'Gemz by Danube',
        price: 'AED 890K onwards',
        specs: '1 BR · Al Furjan',
        image: 'https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=600&q=80',
        badge: 'Within budget',
        badgeTone: 'orange',
      },
      {
        id: 5,
        name: 'Opalz by Danube',
        price: 'AED 1.1M onwards',
        specs: '2 BR · Dubai Silicon Oasis',
        image: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80',
        badge: 'Within budget',
        badgeTone: 'orange',
      },
    ],
    serviceCards: [
      {
        title: 'Property Search',
        description:
          'Ask Rahaa in natural language — community, bedrooms, budget, developer, and DLD details in one conversation.',
        cta: 'Start searching',
        route: '/search',
        emoji: '🤖',
      },
      {
        title: 'Market Insights',
        description:
          'Explore Dubai price trends, absorption rates, and community comparisons before you decide.',
        cta: 'View market data',
        route: '/market',
        emoji: '📊',
      },
      {
        title: 'DLD Compliance',
        description:
          'Understand Dubai Land Department rules, buyer rights, and compliance for UAE projects.',
        cta: 'Browse guides',
        route: '/rera',
        emoji: '📋',
      },
    ],
  },
  views: {
    search: { title: 'Property Search', subtitle: 'Project search across Dubai real estate' },
    market: { title: 'Market Insights', subtitle: 'Dubai property market overview · Sample data' },
    negotiate: { title: 'Negotiation Guide', subtitle: 'Strategies backed by DLD transaction data' },
    rera: { title: 'DLD Compliance', subtitle: 'Know your rights as a buyer in Dubai' },
    history: { title: 'Past Sessions', subtitle: 'Your previous conversations with Rahaa' },
  },
  sampleData: {
    stats: [
      { value: 'AED 2.1M', label: 'Marina 2BR avg', change: '↑ 4.2% YoY', changeType: 'up' },
      { value: '87%', label: 'Dubai absorption', change: '↑ 2.8% YoY', changeType: 'up' },
      { value: 'AED 1,450', label: 'Avg price / sq ft', change: '↑ Stable', changeType: 'up' },
      { value: '42 days', label: 'Avg listing duration', change: 'Good leverage', changeType: 'neutral' },
    ],
    districts: [
      { emoji: '🏙️', name: 'Dubai Marina', avgRent: 'AED 2.1M', meta: 'avg 2BR · waterfront', barWidth: 100 },
      { emoji: '🌆', name: 'JVC', avgRent: 'AED 980K', meta: 'avg 2BR · family friendly', barWidth: 88 },
      { emoji: '🏗️', name: 'Business Bay', avgRent: 'AED 1.4M', meta: 'avg 2BR · central', barWidth: 82 },
      { emoji: '🌳', name: 'Downtown', avgRent: 'AED 2.8M', meta: 'avg 2BR · premium', barWidth: 95 },
    ],
    trendRows: [
      { district: 'Dubai Marina', avgRent: 'AED 2.1M', yoyChange: '↑ 4.2%', yoyType: 'up', occupancy: '90%', yield: '5.8%' },
      { district: 'JVC', avgRent: 'AED 980K', yoyChange: '↑ 3.6%', yoyType: 'up', occupancy: '88%', yield: '6.2%' },
      { district: 'Business Bay', avgRent: 'AED 1.4M', yoyChange: '↑ 3.1%', yoyType: 'up', occupancy: '86%', yield: '5.5%' },
    ],
  },
};
