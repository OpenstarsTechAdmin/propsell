import { MarketConfig } from './market.model';

export const PUNE_MARKET: MarketConfig = {
  id: 'pune',
  brand: {
    name: 'Propnut',
    logoLight: '/images/PropnutlogoBlue.png',
    logoDark: '/images/propnutlogoDark.png',
    railLogo: '/images/Light_Logo.png',
    favicon: '/favicon.ico',
  },
  location: {
    city: 'Pune',
    country: 'India',
    mapCenter: { lat: 18.5204, lng: 73.8567 },
    defaultLocality: 'Pune',
    currencySymbol: '₹',
    preferredLocalities: 'Baner, Wakad…',
  },
  copy: {
    pageTitle: 'Propnut — Pune Real Estate',
    heroHeadline: 'Projects. Pricing. RERA. Search.',
    heroImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1600&q=80',
    searchPlaceholder: 'Try: 2 BHK in Baner under 1 Cr',
    searchFooterLine: 'Rahaa · Live property data · RERA listings · Pune market insights',
    landingAssistantLine: 'Sign in for a more personalized experience with Rahaa, your Pune real estate assistant.',
    landingFooterText:
      'Propnut helps buyers explore RERA-registered projects across Pune. Sample listings shown for illustration — chat with Rahaa for live project data.',
    landingFooterCopyright: 'Propnut · Pune Real Estate',
    budgetChatQuery: 'Show me 2 BHK projects in Pune under 1 Cr that I can afford',
    welcomeSignedOut:
      "Welcome — I'm Rahaa, your real estate assistant for Pune.<br><br>Sign in to search projects by locality, BHK, budget, and builder.",
    welcomeSignedIn:
      'Welcome — I\'m Rahaa, your real estate assistant.<br><br>Ask about projects, pricing, amenities, possession timelines, and RERA details. Try: "2 BHK in Baner under 1 Cr".',
    complianceLabel: 'RERA',
    marketSectionTitle: 'Pune Market Now',
    siteVisitPrompt: 'Schedule a site visit for a 2 BHK in Baner',
  },
  landing: {
    footerLinks: [
      { label: 'Market', route: '/market' },
      { label: 'Negotiate', route: '/negotiate' },
      { label: 'RERA', route: '/rera' },
    ],
    recommendedProjects: [
      {
        id: 1,
        name: 'Luxton By Saheel',
        price: '₹95 L onwards',
        specs: '2–4 BHK · Wakad · Under Construction',
        image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
        badge: 'Recommended for your budget',
        badgeTone: 'green',
      },
      {
        id: 2,
        name: 'Rajveer Garima',
        price: '₹85 L – 2.8 Cr',
        specs: '2–4 BHK · Baner · Under Construction',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
        badge: 'Recommended for Baner',
        badgeTone: 'orange',
      },
    ],
    affordableProjects: [
      {
        id: 3,
        name: 'Skyline Heights',
        price: '₹72 L onwards',
        specs: '2 BHK · Kharadi',
        image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
        badge: 'Within budget',
        badgeTone: 'orange',
      },
      {
        id: 4,
        name: 'Green Valley',
        price: '₹68 L onwards',
        specs: '2 BHK · Hinjewadi',
        image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdfa?w=600&q=80',
        badge: 'Within budget',
        badgeTone: 'orange',
      },
      {
        id: 5,
        name: 'Urban Crest',
        price: '₹81 L onwards',
        specs: '3 BHK · Wakad',
        image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=600&q=80',
        badge: 'Within budget',
        badgeTone: 'orange',
      },
    ],
    serviceCards: [
      {
        title: 'Property Search',
        description:
          'Ask Rahaa in natural language — locality, BHK, budget, builder, and RERA details in one conversation.',
        cta: 'Start searching',
        route: '/search',
        emoji: '🤖',
      },
      {
        title: 'Market Insights',
        description:
          'Explore Pune price trends, absorption rates, and neighborhood comparisons before you decide.',
        cta: 'View market data',
        route: '/market',
        emoji: '📊',
      },
      {
        title: 'RERA Compliance',
        description:
          'Understand MahaRERA rules, buyer rights, and compliance for Maharashtra projects.',
        cta: 'Browse guides',
        route: '/rera',
        emoji: '📋',
      },
    ],
  },
  views: {
    search: { title: 'Property Search', subtitle: 'Project search across Pune real estate' },
    market: { title: 'Market Insights', subtitle: 'Pune property market overview · Sample data' },
    negotiate: { title: 'Negotiation Guide', subtitle: 'Strategies backed by RERA transaction data' },
    rera: { title: 'RERA Compliance', subtitle: 'Know your rights as a buyer' },
    history: { title: 'Past Sessions', subtitle: 'Your previous conversations with Rahaa' },
  },
  sampleData: {
    stats: [
      { value: '₹85 L', label: 'Baner 2BHK avg', change: '↑ 6.8% YoY', changeType: 'up' },
      { value: '91%', label: 'West Pune absorption', change: '↑ 3.4% YoY', changeType: 'up' },
      { value: '₹5,200', label: 'Avg price / sq ft', change: '↑ Stable', changeType: 'up' },
      { value: '38 days', label: 'Avg listing duration', change: 'Good leverage', changeType: 'neutral' },
    ],
    districts: [
      { emoji: '🏙️', name: 'Baner', avgRent: '₹85 L', meta: 'avg 2BHK · ready to move', barWidth: 100 },
      { emoji: '🌆', name: 'Wakad', avgRent: '₹78 L', meta: 'avg 2BHK · high demand', barWidth: 92 },
      { emoji: '🏗️', name: 'Kharadi', avgRent: '₹72 L', meta: 'avg 2BHK · IT corridor', barWidth: 85 },
      { emoji: '🌳', name: 'Hinjewadi', avgRent: '₹68 L', meta: 'avg 2BHK · value picks', barWidth: 80 },
    ],
    trendRows: [
      { district: 'Baner', avgRent: '₹85 L', yoyChange: '↑ 6.8%', yoyType: 'up', occupancy: '93%', yield: '4.1%' },
      { district: 'Wakad', avgRent: '₹78 L', yoyChange: '↑ 5.2%', yoyType: 'up', occupancy: '91%', yield: '3.9%' },
      { district: 'Kharadi', avgRent: '₹72 L', yoyChange: '↑ 4.1%', yoyType: 'up', occupancy: '88%', yield: '3.7%' },
    ],
  },
};
