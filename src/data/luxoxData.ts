export const LUXOX_ASSETS = {
  logo: '/assets/aistudio/luxox-Logo-for-shop___a87684ec.png',
  heroLiving: '/src/assets/images/hero_walnut_interior_1798521779371.jpg',
  brandChair: '/src/assets/images/brand_editorial_chair_1798521778225.jpg',
  materialSamples: '/src/assets/images/showroom_material_gallery_1798521779067.jpg',
  luxurySofa: '/src/assets/images/collection_luxury_sofa_1798523158334.jpg',
  diningTable: '/src/assets/images/showroom_dining_pavilion_1798521780201.jpg',
  modernBedroom: '/src/assets/images/collection_modern_bedroom_1798523158804.jpg',
  contemporaryInterior: '/src/assets/images/showroom_flagship_wide_1798521779026.jpg',
  ctaDarkLounge: '/src/assets/images/cta_dark_cinema_lounge_1798521780162.jpg',
  outdoorPavilion: '/src/assets/images/architects_pavilion_terrace_1798517974948.jpg',
  oemCraftsmanship: '/src/assets/images/oem_wicker_craftsmanship_1798517974976.jpg',
} as const;

export const OFFICIAL_PAGE_URL =
  'https://www.luxuryoutdoor.furniture/pages/franchisee-investment-freelancer-o-e-m-solution';
export const PARTNER_EMAIL = 'partner@luxox.com';

export interface CollectionItem {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
}

export const FURNITURE_COLLECTION: CollectionItem[] = [
  {
    id: 'luxury-sofa',
    category: 'Living Room',
    title: 'Modular Ivory Bouclé Sofa',
    subtitle: 'Low architectural seating grounded on solid dark walnut plinths.',
    image: LUXOX_ASSETS.luxurySofa,
    alt: 'Luxury modular low-profile ivory boucle sofa in a warm limewash living room with walnut plinth base',
    layoutSpan: 'wide',
  },
  {
    id: 'designer-dining',
    category: 'Dining Room',
    title: 'Sculptural Walnut Dining Table',
    subtitle: 'Monolithic solid timber paired with curved upholstered chairs.',
    image: LUXOX_ASSETS.diningTable,
    alt: 'Designer solid walnut dining table surrounded by curved ivory upholstered chairs',
    layoutSpan: 'tall',
  },
  {
    id: 'modern-bedroom',
    category: 'Bedroom Suite',
    title: 'Calm Linen Platform Bed',
    subtitle: 'Softly tailored upholstery framed by floating walnut nightstands.',
    image: LUXOX_ASSETS.modernBedroom,
    alt: 'Serene modern luxury bedroom featuring warm beige upholstered bed and dark walnut nightstands',
    layoutSpan: 'standard',
  },
  {
    id: 'contemporary-interiors',
    category: 'Architectural Spaces',
    title: 'Contemporary Showroom Interiors',
    subtitle: 'Cohesive indoor and outdoor collections curated for full residences.',
    image: LUXOX_ASSETS.contemporaryInterior,
    alt: 'Contemporary minimalist flagship interior with double-height walnut slats and curved sofas',
    layoutSpan: 'wide',
  },
];

export interface FranchiseBenefit {
  number: string;
  title: string;
  description: string;
  detail: string;
}

export const FRANCHISE_BENEFITS: FranchiseBenefit[] = [
  {
    number: '01',
    title: 'Brand Partnership',
    description:
      'Represent a refined luxury furniture house with cohesive identity, product storytelling, and direct expansion support.',
    detail: 'Access authorized partner guidelines and regional territory discussions across India.',
  },
  {
    number: '02',
    title: 'Store Development',
    description:
      'Design a gallery-grade showroom with spatial zoning plans, lighting recommendations, and warm material curation.',
    detail: 'Guided showroom layout, display fixture rhythm, and opening floor vignette planning.',
  },
  {
    number: '03',
    title: 'Marketing Support',
    description:
      'Launch confidently with high-resolution interior photography, print lookbooks, digital campaigns, and trade materials.',
    detail: 'Editorial assets tailored to connect with homeowners, architects, and hospitality clients.',
  },
  {
    number: '04',
    title: 'Business Guidance',
    description:
      'Receive practical onboarding on client consultation flow, custom project coordination, and showroom operations.',
    detail: 'Dedicated partner desk assistance for custom sizes, finishes, and quote preparation.',
  },
  {
    number: '05',
    title: 'Product Portfolio',
    description:
      'Offer a versatile collection spanning living room sofas, dining tables, bedrooms, and weather-ready outdoor wicker.',
    detail: 'Seasonal updates and made-to-order options suited for residential and commercial spaces.',
  },
];

export interface ProcessTimelineStep {
  number: string;
  title: string;
  summary: string;
}

export const FRANCHISE_PROCESS_STEPS: ProcessTimelineStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Explore our collections, brand philosophy, and submit your franchise enquiry.',
  },
  {
    number: '02',
    title: 'Connect',
    summary: 'Meet our partnership team to discuss your city, goals, and investment range.',
  },
  {
    number: '03',
    title: 'Plan',
    summary: 'Align on showroom location, floorplate sizing, and curated opening displays.',
  },
  {
    number: '04',
    title: 'Build',
    summary: 'Execute store interiors, lighting, finish libraries, and staff product training.',
  },
  {
    number: '05',
    title: 'Launch',
    summary: 'Open your flagship showroom with coordinated marketing and architect previews.',
  },
];

export const INVESTMENT_BUDGET_OPTIONS = [
  'Exploring / To Be Discussed',
  '₹25L – ₹50L',
  '₹50L – ₹1 Cr',
  '₹1 Cr – ₹2 Cr',
  '₹2 Cr+',
] as const;
