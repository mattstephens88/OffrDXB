export type ProgramId =
  | 'entertainer' | 'privilee' | 'careem-plus' | 'adcb-touchpoints'
  | 'enbd-beyond' | 'fab-rewards' | 'mastercard-world' | 'visa-infinite'
  | 'marriott-bonvoy' | 'accor-all' | 'hilton-honors' | 'smiles';

export type Category = 'dining' | 'bars' | 'beach-clubs' | 'spas' | 'fitness' | 'family' | 'lifestyle';

export interface Program {
  id: ProgramId;
  name: string;
  shortName: string;
  description: string;
  color: string;
  type: 'app' | 'bank' | 'card' | 'hotel' | 'telecom' | 'loyalty';
  icon: string;
}

export interface Offer {
  programId: ProgramId;
  description: string;
  detail?: string;
}

export interface Venue {
  id: string;
  name: string;
  area: string;
  category: Category;
  subcategory?: string;
  description: string;
  priceRange: 1 | 2 | 3 | 4;
  rating: number;
  reviewCount: number;
  tags: string[];
  offers: Offer[];
  imageGradient: string;
  featured?: boolean;
  openNow?: boolean;
}

export const PROGRAMS: Program[] = [
  { id: 'entertainer', name: 'Entertainer', shortName: 'Entertainer', description: 'Buy one get one free dining, leisure & more', color: '#E63946', type: 'app', icon: '🎟' },
  { id: 'privilee', name: 'Privilee', shortName: 'Privilee', description: 'Unlimited beach & pool access across UAE', color: '#2D6A4F', type: 'app', icon: '🏖' },
  { id: 'careem-plus', name: 'Careem Plus', shortName: 'Careem+', description: 'Monthly subscription perks & dining offers', color: '#5B2D8E', type: 'telecom', icon: '🚗' },
  { id: 'adcb-touchpoints', name: 'ADCB Touchpoints', shortName: 'ADCB', description: 'ADCB credit card dining & lifestyle rewards', color: '#005B99', type: 'bank', icon: '💳' },
  { id: 'enbd-beyond', name: 'Emirates NBD Beyond', shortName: 'ENBD Beyond', description: 'Premium banking lifestyle program', color: '#C8A951', type: 'bank', icon: '💳' },
  { id: 'fab-rewards', name: 'FAB Rewards', shortName: 'FAB', description: 'First Abu Dhabi Bank card rewards', color: '#00426A', type: 'bank', icon: '💳' },
  { id: 'mastercard-world', name: 'Mastercard World Elite', shortName: 'MC World', description: 'World Elite Mastercard privileges', color: '#EB001B', type: 'card', icon: '🔴' },
  { id: 'visa-infinite', name: 'Visa Infinite', shortName: 'Visa ∞', description: 'Visa Infinite card benefits', color: '#1A1F71', type: 'card', icon: '🔵' },
  { id: 'marriott-bonvoy', name: 'Marriott Bonvoy', shortName: 'Bonvoy', description: 'Marriott hotel dining & spa benefits', color: '#C41E3A', type: 'hotel', icon: '🏨' },
  { id: 'accor-all', name: 'Accor ALL', shortName: 'Accor ALL', description: 'Accor hotel group rewards & discounts', color: '#C4952A', type: 'hotel', icon: '🏨' },
  { id: 'hilton-honors', name: 'Hilton Honors', shortName: 'Hilton', description: 'Hilton hotel dining & leisure discounts', color: '#003580', type: 'hotel', icon: '🏨' },
  { id: 'smiles', name: 'Smiles (du)', shortName: 'Smiles', description: 'du telecom rewards & dining offers', color: '#FF6900', type: 'telecom', icon: '😊' },
];

export const VENUES: Venue[] = [
  {
    id: 'nobu-atlantis', name: 'Nobu', area: 'Palm Jumeirah', category: 'dining', subcategory: 'Japanese',
    description: "Robert De Niro's legendary Japanese-Peruvian restaurant at Atlantis. Iconic black cod, signature cocktails, and a view to match.",
    priceRange: 4, rating: 4.6, reviewCount: 2341, tags: ['Japanese', 'Peruvian', 'Celebrity Chef', 'Waterfront'],
    imageGradient: 'from-slate-900 via-slate-800 to-stone-900', featured: true, openNow: true,
    offers: [
      { programId: 'entertainer', description: 'Buy 1 Get 1 Free', detail: 'Valid on main courses, Sun–Thu' },
      { programId: 'visa-infinite', description: '20% off food & beverage', detail: 'All week, min. spend AED 300' },
      { programId: 'enbd-beyond', description: '15% off total bill' },
    ],
  },
  {
    id: 'zuma-difc', name: 'Zuma', area: 'DIFC', category: 'dining', subcategory: 'Japanese',
    description: 'Contemporary izakaya dining in the heart of DIFC. Signature robata grill, sushi bar, and one of Dubai\'s most iconic bars.',
    priceRange: 4, rating: 4.7, reviewCount: 3102, tags: ['Japanese', 'Izakaya', 'Robata', 'Bar'],
    imageGradient: 'from-zinc-900 via-neutral-800 to-zinc-900', featured: true, openNow: true,
    offers: [
      { programId: 'entertainer', description: 'Buy 1 Get 1 Free', detail: 'Lunch only, Mon–Fri' },
      { programId: 'adcb-touchpoints', description: '10% off & earn 5x points' },
      { programId: 'mastercard-world', description: '15% off food bill' },
    ],
  },
  {
    id: 'ossiano', name: 'Ossiano', area: 'Palm Jumeirah', category: 'dining', subcategory: 'Seafood',
    description: "An underwater dining experience at Atlantis. Chef Grégoire Berger's tasting menus are legendary.",
    priceRange: 4, rating: 4.8, reviewCount: 1456, tags: ['Seafood', 'Fine Dining', 'Underwater', 'Tasting Menu'],
    imageGradient: 'from-blue-950 via-cyan-950 to-teal-950', featured: true, openNow: false,
    offers: [
      { programId: 'marriott-bonvoy', description: '20% off tasting menus', detail: 'Gold status and above' },
      { programId: 'visa-infinite', description: 'Complimentary welcome drink' },
    ],
  },
  {
    id: 'amazonico-dubai', name: 'Amazonico', area: 'DIFC', category: 'dining', subcategory: 'Latin American',
    description: 'A lush Amazonian dining experience. Vibrant cocktails, fresh ceviche, and show-stopping interiors.',
    priceRange: 3, rating: 4.5, reviewCount: 1892, tags: ['Latin American', 'Ceviche', 'Cocktails', 'Tropical'],
    imageGradient: 'from-green-950 via-emerald-900 to-green-950', openNow: true,
    offers: [
      { programId: 'entertainer', description: 'Buy 1 Get 1 Free', detail: 'Main courses, dinner Mon–Thu' },
      { programId: 'careem-plus', description: '25% off food', detail: 'Valid all week' },
      { programId: 'fab-rewards', description: 'Earn 3x points on dining' },
    ],
  },
  {
    id: 'cipriani-difc', name: 'Cipriani', area: 'DIFC', category: 'dining', subcategory: 'Italian',
    description: 'The legendary Venetian institution in DIFC. Classic Italian recipes, bellinis, and old-money elegance.',
    priceRange: 4, rating: 4.5, reviewCount: 987, tags: ['Italian', 'Classic', 'Venetian', 'Iconic'],
    imageGradient: 'from-amber-950 via-yellow-950 to-stone-900', openNow: true,
    offers: [
      { programId: 'enbd-beyond', description: '20% off food & beverage' },
      { programId: 'hilton-honors', description: '15% off for members', detail: 'Diamond & Gold only' },
      { programId: 'mastercard-world', description: 'Complimentary dessert' },
    ],
  },
  {
    id: 'nammos-dubai', name: 'Nammos', area: 'Palm Jumeirah', category: 'beach-clubs', subcategory: 'Mediterranean',
    description: 'The iconic Mykonos beach club in Dubai. Sun-drenched Mediterranean dining and crystal waters.',
    priceRange: 4, rating: 4.6, reviewCount: 2210, tags: ['Beach Club', 'Greek', 'Mediterranean', 'Pool'],
    imageGradient: 'from-sky-900 via-blue-900 to-cyan-950', featured: true, openNow: true,
    offers: [
      { programId: 'privilee', description: 'Unlimited beach & pool access', detail: 'Including sunbed, valid daily' },
      { programId: 'visa-infinite', description: '20% off food & beverage' },
      { programId: 'enbd-beyond', description: 'Complimentary entry + AED 200 F&B credit' },
    ],
  },
  {
    id: 'white-beach', name: 'White Beach', area: 'Palm Jumeirah', category: 'beach-clubs', subcategory: 'Beach Club',
    description: "Atlantis's all-day beach club with pristine sands, multiple pools, and a lively social atmosphere.",
    priceRange: 3, rating: 4.4, reviewCount: 3456, tags: ['Beach Club', 'Pool', 'Daytime', 'Social'],
    imageGradient: 'from-cyan-900 via-sky-800 to-blue-950', openNow: true,
    offers: [
      { programId: 'privilee', description: 'Complimentary access + AED 150 credit', detail: 'Valid Mon–Thu' },
      { programId: 'entertainer', description: 'Buy 1 Get 1 Beach Entry' },
      { programId: 'adcb-touchpoints', description: '20% off food & drink orders' },
    ],
  },
  {
    id: 'five-beach', name: 'FIVE Beach', area: 'JBR', category: 'beach-clubs', subcategory: 'Beach Club',
    description: "FIVE Palm's legendary beach party venue. Electric energy, cocktails, and a sunset that never disappoints.",
    priceRange: 3, rating: 4.3, reviewCount: 2890, tags: ['Beach Club', 'Party', 'Sunset', 'DJ'],
    imageGradient: 'from-purple-950 via-fuchsia-950 to-slate-900', openNow: true,
    offers: [
      { programId: 'privilee', description: 'Access + AED 100 F&B credit', detail: 'Weekdays only' },
      { programId: 'careem-plus', description: '30% off day entry' },
      { programId: 'smiles', description: '15% off food & beverage' },
    ],
  },
  {
    id: 'akira-back', name: 'Akira Back', area: 'Downtown Dubai', category: 'bars', subcategory: 'Rooftop',
    description: "Celebrity chef Akira Back's rooftop restaurant and bar at W Dubai. Korean-Japanese fusion with panoramic views.",
    priceRange: 3, rating: 4.5, reviewCount: 1678, tags: ['Rooftop', 'Bar', 'Korean', 'Views'],
    imageGradient: 'from-violet-950 via-purple-900 to-slate-900', openNow: true,
    offers: [
      { programId: 'marriott-bonvoy', description: '25% off F&B for members' },
      { programId: 'mastercard-world', description: 'Buy 1 Get 1 cocktails', detail: 'Fri & Sat, 6–9pm' },
      { programId: 'visa-infinite', description: '15% off food bill' },
    ],
  },
  {
    id: 'q43-difc', name: 'Q43', area: 'DIFC', category: 'bars', subcategory: 'Rooftop Bar',
    description: 'Perched on level 43 of H Hotel, Q43 offers 360° views of the Dubai skyline with intimate atmosphere.',
    priceRange: 3, rating: 4.4, reviewCount: 1230, tags: ['Rooftop', 'Cocktail Bar', 'Skyline Views', '360°'],
    imageGradient: 'from-indigo-950 via-blue-950 to-slate-900', openNow: true,
    offers: [
      { programId: 'entertainer', description: 'Buy 1 Get 1 cocktails', detail: 'All week, while stocks last' },
      { programId: 'fab-rewards', description: '10% off + earn points' },
    ],
  },
  {
    id: 'talise-spa', name: 'Talise Spa', area: 'Madinat Jumeirah', category: 'spas', subcategory: 'Luxury Spa',
    description: 'A sanctuary of calm within Madinat Jumeirah. Over 4,000 sqm of treatments inspired by Arabian heritage.',
    priceRange: 4, rating: 4.8, reviewCount: 876, tags: ['Luxury Spa', 'Arabian', 'Hammam', 'Couples'],
    imageGradient: 'from-stone-900 via-amber-950 to-stone-800', featured: true, openNow: true,
    offers: [
      { programId: 'entertainer', description: 'Buy 1 Get 1 60-min treatment' },
      { programId: 'visa-infinite', description: '20% off all spa treatments' },
      { programId: 'adcb-touchpoints', description: '15% off + 3x reward points' },
    ],
  },
  {
    id: 'armani-spa', name: 'Armani Spa', area: 'Downtown Dubai', category: 'spas', subcategory: 'Luxury Spa',
    description: 'Inside the iconic Burj Khalifa, the Armani Spa offers a minimalist haven of wellness.',
    priceRange: 4, rating: 4.7, reviewCount: 654, tags: ['Luxury Spa', 'Burj Khalifa', 'Minimalist', 'Iconic'],
    imageGradient: 'from-zinc-900 via-stone-900 to-zinc-950', openNow: true,
    offers: [
      { programId: 'marriott-bonvoy', description: '20% off treatments', detail: 'Platinum & above' },
      { programId: 'mastercard-world', description: 'Complimentary upgrades on 90-min bookings' },
    ],
  },
  {
    id: 'warehouse-gym', name: 'The Warehouse Gym', area: 'Multiple Locations', category: 'fitness', subcategory: 'Gym',
    description: "Dubai's premium independent gym with world-class trainers and a relentlessly motivated community.",
    priceRange: 2, rating: 4.6, reviewCount: 4521, tags: ['Gym', 'CrossFit', 'Personal Training', 'Community'],
    imageGradient: 'from-gray-900 via-zinc-800 to-gray-900', openNow: true,
    offers: [
      { programId: 'entertainer', description: '20 complimentary day passes', detail: 'Use across the year' },
      { programId: 'adcb-touchpoints', description: '15% off membership fee' },
      { programId: 'smiles', description: '20% off day pass' },
    ],
  },
  {
    id: 'bodylab-dubai', name: 'BodyLab', area: 'Business Bay', category: 'fitness', subcategory: 'Boutique Studio',
    description: "Dubai's most talked-about boutique fitness studio. High-intensity classes and expert instructors.",
    priceRange: 2, rating: 4.7, reviewCount: 1890, tags: ['Boutique', 'HIIT', 'Yoga', 'Pilates'],
    imageGradient: 'from-teal-950 via-emerald-950 to-green-950', openNow: true,
    offers: [
      { programId: 'careem-plus', description: '3 free classes per month' },
      { programId: 'entertainer', description: '10 complimentary classes' },
    ],
  },
  {
    id: 'kidzania-dubai', name: 'KidZania Dubai', area: 'Dubai Mall', category: 'family', subcategory: 'Entertainment',
    description: 'The miniature city where children role-play adult professions. Educational and utterly absorbing.',
    priceRange: 2, rating: 4.5, reviewCount: 8920, tags: ['Kids', 'Educational', 'Role Play', 'Indoor'],
    imageGradient: 'from-yellow-900 via-orange-950 to-red-950', openNow: true,
    offers: [
      { programId: 'entertainer', description: 'Buy 1 Get 1 entry ticket' },
      { programId: 'careem-plus', description: '25% off adult & child entry' },
      { programId: 'smiles', description: '20% off entry' },
    ],
  },
  {
    id: 'ski-dubai', name: 'Ski Dubai', area: 'Mall of the Emirates', category: 'family', subcategory: 'Adventure',
    description: "The Middle East's first indoor ski resort. Real snow, penguins, and slopes for all levels.",
    priceRange: 3, rating: 4.4, reviewCount: 12340, tags: ['Snow', 'Skiing', 'Penguins', 'Indoor'],
    imageGradient: 'from-blue-950 via-sky-900 to-slate-900', openNow: true,
    offers: [
      { programId: 'entertainer', description: 'Buy 1 Get 1 slope pass' },
      { programId: 'visa-infinite', description: '20% off Snow Classic entry' },
      { programId: 'adcb-touchpoints', description: '15% off + earn points' },
    ],
  },
  {
    id: 'cafe-blanc', name: 'Café Blanc', area: 'DIFC', category: 'lifestyle', subcategory: 'Café',
    description: "A sophisticated all-day café beloved by Dubai's creative class. Specialty coffee and seasonal menus.",
    priceRange: 2, rating: 4.5, reviewCount: 2340, tags: ['Café', 'Specialty Coffee', 'All-Day Dining', 'Work Friendly'],
    imageGradient: 'from-stone-800 via-stone-700 to-stone-900', openNow: true,
    offers: [
      { programId: 'careem-plus', description: '20% off all-day' },
      { programId: 'smiles', description: '15% off food & drinks' },
      { programId: 'fab-rewards', description: 'Earn 2x points on every visit' },
    ],
  },
  {
    id: 'sushi-counter', name: 'Sushi Counter', area: 'Jumeirah', category: 'dining', subcategory: 'Japanese',
    description: 'An intimate omakase experience. 12 seats, a supremely skilled chef, fish flown from Toyosu Market.',
    priceRange: 4, rating: 4.9, reviewCount: 312, tags: ['Omakase', 'Japanese', 'Intimate', "Chef's Table"],
    imageGradient: 'from-neutral-900 via-stone-800 to-neutral-950', featured: true, openNow: false,
    offers: [
      { programId: 'accor-all', description: '15% off for ALL members' },
      { programId: 'visa-infinite', description: 'Complimentary sake pairing', detail: 'On full omakase booking' },
    ],
  },
];

export const CATEGORIES = [
  { id: 'all' as const, label: 'All', emoji: '✦' },
  { id: 'dining' as const, label: 'Dining', emoji: '🍽' },
  { id: 'bars' as const, label: 'Bars', emoji: '🍸' },
  { id: 'beach-clubs' as const, label: 'Beach & Pool', emoji: '🏖' },
  { id: 'spas' as const, label: 'Spas', emoji: '🧖' },
  { id: 'fitness' as const, label: 'Fitness', emoji: '💪' },
  { id: 'family' as const, label: 'Family', emoji: '👨‍👩‍👧' },
  { id: 'lifestyle' as const, label: 'Lifestyle', emoji: '☕' },
];

export const PROGRAM_TYPES = [
  { type: 'app', label: 'Apps & Subscriptions' },
  { type: 'bank', label: 'Bank Cards' },
  { type: 'card', label: 'Card Networks' },
  { type: 'hotel', label: 'Hotel Programs' },
  { type: 'telecom', label: 'Telecom Rewards' },
];
