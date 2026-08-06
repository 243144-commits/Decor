import { EventProject, Vendor, AIThemeRecommendation, VendorInquiryRFP, ChecklistItem, BudgetItem, UserProfile } from '../types';

export const DEFAULT_USER: UserProfile = {
  id: 'usr-1',
  name: 'Eleanor Vance',
  email: 'eleanor@auraluxestudios.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'Principal Event Designer',
  agency: 'Aura Luxe Design Studio',
  currency: '$',
  isLoggedIn: true,
  accountTier: 'Pro Director'
};

export const PRESET_USERS: UserProfile[] = [
  DEFAULT_USER,
  {
    id: 'usr-2',
    name: 'Julian Mercer',
    email: 'julian@chicagogaladesign.com',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    role: 'Lead Gala Architect',
    agency: 'Metropolitan Gala Group',
    currency: '$',
    isLoggedIn: true,
    accountTier: 'Enterprise Luxe'
  },
  {
    id: 'usr-3',
    name: 'Sophia Chen',
    email: 'sophia.chen@botanicalevents.io',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    role: 'Creative Stylist',
    agency: 'Botanical & Co.',
    currency: '$',
    isLoggedIn: true,
    accountTier: 'Studio Standard'
  }
];

export const INITIAL_VENDORS: Vendor[] = [
  {
    id: 'v-1',
    name: 'Verdant Floral Atelier',
    category: 'Floral & Botany',
    contactName: 'Isabella Vance',
    email: 'isabella@verdantfloral.com',
    phone: '+1 (312) 555-0192',
    website: 'https://verdantfloral.com',
    city: 'Chicago, IL',
    rating: 4.9,
    priceTier: '$$$',
    specialty: 'Suspended botanical ceilings, organic garden arches, rare garden roses',
    status: 'Proposal Received',
    quotedPrice: 9400,
    notes: 'Includes set-up, teardown, and 12 centerpiece glass pedestals.'
  },
  {
    id: 'v-2',
    name: 'Lumina FX & Architectural Lighting',
    category: 'Lighting & FX',
    contactName: 'Julian Mercer',
    email: 'julian@luminafx.io',
    phone: '+1 (312) 555-0144',
    website: 'https://luminafx.io',
    city: 'Chicago, IL',
    rating: 4.8,
    priceTier: '$$',
    specialty: '2700K warm pin-spotting, gobo projections, dimmable Edison string canopies',
    status: 'Inquiry Sent',
    notes: 'Awaiting RFP response for 14 table pin-spots and stage glow.'
  },
  {
    id: 'v-3',
    name: 'Aura Stage & Canopy Fabrication',
    category: 'Stage & Backdrops',
    contactName: 'Derrick Thorne',
    email: 'derrick@aurastages.com',
    phone: '+1 (312) 555-0188',
    website: 'https://aurastages.com',
    city: 'Chicago, IL',
    rating: 4.9,
    priceTier: '$$$$',
    specialty: 'Custom 14ft geometric backdrops, mirrored dance floors, acrylic pillars',
    status: 'Contract Signed',
    quotedPrice: 7800,
    notes: 'Deposit paid ($3,900). 3D CAD drawing approved.'
  },
  {
    id: 'v-4',
    name: 'Velvet & Timber Event Rentals',
    category: 'Furniture & Rentals',
    contactName: 'Elena Rostova',
    email: 'events@velvetandtimber.com',
    phone: '+1 (312) 555-0177',
    website: 'https://velvetandtimber.com',
    city: 'Chicago, IL',
    rating: 4.7,
    priceTier: '$$',
    specialty: 'Chesterfield couches, linen napkins, gold cutlery, ghost chairs',
    status: 'Recommended',
    notes: 'Top match for modern glasshouse lounge seating.'
  },
  {
    id: 'v-5',
    name: 'Prism Horizon Media',
    category: 'Photography & Video',
    contactName: 'Marcus Lin',
    email: 'marcus@prismhorizon.com',
    phone: '+1 (312) 555-0123',
    city: 'Chicago, IL',
    rating: 4.9,
    priceTier: '$$$',
    specialty: 'Editorial lighting, drone coverage, 4K documentary film',
    status: 'Inquiry Sent',
    notes: 'Sent inquiry for 10-hour wedding package + highlight reel.'
  },
  {
    id: 'v-6',
    name: 'Epicurean Feast Catering',
    category: 'Catering & Dining',
    contactName: 'Chef Antoine Laurent',
    email: 'antoine@epicureanfeast.com',
    phone: '+1 (312) 555-0199',
    city: 'Chicago, IL',
    rating: 4.9,
    priceTier: '$$$$',
    specialty: 'Farm-to-table plated dinners, interactive cocktail stations, custom dessert bars',
    status: 'Recommended'
  }
];

export const INITIAL_EVENTS: EventProject[] = [
  {
    id: 'evt-1',
    title: "Sophia & Marcus's Sunset Glasshouse Wedding",
    eventType: 'Wedding',
    date: '2027-05-18',
    guestCount: 140,
    budget: 38000,
    location: 'Garfield Conservatory Glasshouse, Chicago IL',
    venueStyle: 'Modern Glasshouse & Garden',
    vibeDescription: 'Sun-drenched botanical elegance with warm champagne gold accents, trailing white garden roses, and intimate candlelight.',
    createdAt: '2026-08-01',
    savedTheme: {
      id: 'thm-1',
      eventId: 'evt-1',
      themeTitle: 'Sun-Drenched Botanical Romance',
      tagline: 'Warm golden light paired with cascading organic flora and champagne textures.',
      aestheticCategory: 'Organic Botanical Luxe',
      colorPalette: [
        { name: 'Warm Alabaster', hex: '#F9F6F0', usage: 'Linens & Wall Drapery' },
        { name: 'Sage Leaf', hex: '#7A8B7B', usage: 'Foliage & Menu Cards' },
        { name: 'Champagne Gold', hex: '#D4AF37', usage: 'Cutlery & Candelabras' },
        { name: 'Terracotta Blush', hex: '#C86D51', usage: 'Floral Accents' },
        { name: 'Deep Cypress', hex: '#2C3E35', usage: 'Stage Structure' }
      ],
      decorConcepts: {
        stageBackdrop: 'Custom 12ft arch with multi-panel curved wood, warm embedded LED strips, and cascading white delphinium and lush eucalyptus foliage.',
        tableCenterpieces: 'Alternating high brass pedestals with overflowing greenery and low crystal dish candle clusters.',
        lightingStrategy: 'Layered warm ambient dimmable uplighting (2700K), table pin-spotting, and delicate hanging string canopies.',
        floralArrangements: 'Garden roses, ranunculus, trailing jasmine, and silver dollar eucalyptus.',
        furnitureLounge: 'Curved velvet couch in champagne blush, marble top cocktail tables, and brushed gold accent chairs.',
        entranceInstallation: 'Architectural welcome arch with personalized metallic vinyl calligraphy signage and glass lantern pathway.'
      },
      spatialLayoutNotes: 'Central dance floor flanked by two king banquet tables and round guest tables. Lounge zone near the glasshouse garden courtyard.',
      dayToNightLightingNotes: 'Commences with soft natural glasshouse daylight, shifting into warm pin-spots and glowing candlelight as twilight sets.',
      budgetAllocation: [
        { category: 'Floral & Botany', percentage: 32, estimatedAmount: 12160, recommendations: 'Focus budget on ceremony arch and head banquet table.' },
        { category: 'Lighting & FX', percentage: 18, estimatedAmount: 6840, recommendations: 'Prioritize pin-spotting centerpieces for night photography.' },
        { category: 'Stage & Backdrops', percentage: 22, estimatedAmount: 8360, recommendations: 'Modular wood framing with reusable brass accent trim.' },
        { category: 'Furniture & Rentals', percentage: 18, estimatedAmount: 6840, recommendations: 'Upgrade linen napkins and specialty chargers.' },
        { category: 'Entrance & Signage', percentage: 10, estimatedAmount: 3800, recommendations: 'Welcome board, seating chart, and gold foil menus.' }
      ],
      requiredVendorCategories: ['Floral & Botany', 'Lighting & FX', 'Stage & Backdrops', 'Furniture & Rentals'],
      moodboardKeywords: ['Organic Botanicals', 'Warm Candlelight', 'Champagne Linens', 'Glasshouse Arch', 'Luxe Ambience'],
      visualPromptSpec: 'Photorealistic render of a glasshouse wedding reception with champagne drape curtains, gold cutlery, lush green centerpieces, and glowing candlelight.',
      createdAt: '2026-08-01'
    }
  },
  {
    id: 'evt-2',
    title: 'Apex Innovations 2027 Tech Gala',
    eventType: 'Corporate Gala',
    date: '2027-09-22',
    guestCount: 260,
    budget: 65000,
    location: 'Morgan Manufacturing Loft, Chicago IL',
    venueStyle: 'Industrial Loft',
    vibeDescription: 'Cyber-industrial luxury featuring sleek neon light beams, brushed obsidian staging, and dramatic interactive LED installations.',
    createdAt: '2026-08-03'
  }
];

export const INITIAL_CHECKLIST: ChecklistItem[] = [
  {
    id: 'chk-1',
    eventId: 'evt-1',
    title: 'Finalize Stage Backdrop Arch dimensions with Aura Stage',
    category: 'Stage & Backdrops',
    dueDate: '2027-02-15',
    completed: true,
    assignedVendorCategory: 'Stage & Backdrops'
  },
  {
    id: 'chk-2',
    eventId: 'evt-1',
    title: 'Review floral centerpiece mock-up at Verdant Atelier',
    category: 'Floral & Botany',
    dueDate: '2027-03-01',
    completed: true,
    assignedVendorCategory: 'Floral & Botany'
  },
  {
    id: 'chk-3',
    eventId: 'evt-1',
    title: 'Confirm lighting pin-spot layout with Lumina FX',
    category: 'Lighting & FX',
    dueDate: '2027-03-15',
    completed: false,
    assignedVendorCategory: 'Lighting & FX'
  },
  {
    id: 'chk-4',
    eventId: 'evt-1',
    title: 'Select velvet lounge couch fabric & cocktail tables',
    category: 'Furniture & Rentals',
    dueDate: '2027-04-02',
    completed: false,
    assignedVendorCategory: 'Furniture & Rentals'
  },
  {
    id: 'chk-5',
    eventId: 'evt-1',
    title: 'Approve entrance signage proof & seating board font',
    category: 'Entrance & Signage',
    dueDate: '2027-04-20',
    completed: false
  }
];

export const INITIAL_BUDGET: BudgetItem[] = [
  {
    id: 'bg-1',
    eventId: 'evt-1',
    category: 'Floral & Botany',
    itemName: 'Ceremony Arch & Head Table Botanical Garland',
    estimatedCost: 6500,
    actualCost: 6200,
    status: 'Booked',
    vendorId: 'v-1'
  },
  {
    id: 'bg-2',
    eventId: 'evt-1',
    category: 'Floral & Botany',
    itemName: '12 Glass Pedestal Table Centerpieces',
    estimatedCost: 3500,
    actualCost: 3200,
    status: 'Booked',
    vendorId: 'v-1'
  },
  {
    id: 'bg-3',
    eventId: 'evt-1',
    category: 'Stage & Backdrops',
    itemName: '14ft Curved Modular Stage Backdrop Arch',
    estimatedCost: 8000,
    actualCost: 7800,
    status: 'Paid',
    vendorId: 'v-3'
  },
  {
    id: 'bg-4',
    eventId: 'evt-1',
    category: 'Lighting & FX',
    itemName: 'Warm Pin-spotting (14 tables) + Overhead Canopy',
    estimatedCost: 6800,
    actualCost: 6400,
    status: 'Quoted',
    vendorId: 'v-2'
  },
  {
    id: 'bg-5',
    eventId: 'evt-1',
    category: 'Furniture & Rentals',
    itemName: 'Champagne Linen Napkins, Gold Cutlery, Velvet Sofa',
    estimatedCost: 6500,
    actualCost: 6500,
    status: 'Estimated',
    vendorId: 'v-4'
  }
];

export const INITIAL_RFPS: VendorInquiryRFP[] = [
  {
    id: 'rfp-1',
    vendorId: 'v-1',
    eventId: 'evt-1',
    vendorName: 'Verdant Floral Atelier',
    vendorCategory: 'Floral & Botany',
    subject: 'RFP Inquiry: Sun-Drenched Botanical Wedding Decor - May 18, 2027',
    emailBody: `Dear Isabella & Verdant Floral Atelier Team,

We are thrilled to reach out regarding Sophia & Marcus's Wedding on May 18, 2027 at Garfield Conservatory.

We have generated an overall theme concept: "Sun-Drenched Botanical Romance" featuring warm alabaster drapery, sage foliage, champagne gold hardware, and terracotta blush floral accents.

We would like to request a formal quote for:
- 12 Glass Pedestal Centerpieces with cascading roses & eucalyptus.
- Lush botanical framing for the 14ft ceremony backdrop arch.
- Head banquet table runner with romantic candlelight clusters.

Attached is our theme blueprint. We look forward to receiving your initial proposal!

Best regards,
Decor Platform Event Planning Team`,
    tone: 'Professional & Elegant',
    sentStatus: 'sent',
    sentAt: '2026-08-02',
    quoteAmount: 9400,
    vendorResponse: 'Thank you! Proposal prepared with 12 pedestal arrangements and custom arch greenery. Total: $9,400 including setup.',
    createdAt: '2026-08-02'
  }
];
