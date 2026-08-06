export type EventType = 
  | 'Wedding' 
  | 'Corporate Gala' 
  | 'Birthday Celebration' 
  | 'Anniversary' 
  | 'Product Launch' 
  | 'Baby Shower' 
  | 'Cocktail Soirée' 
  | 'Private Dinner';

export type VenueStyle = 
  | 'Industrial Loft' 
  | 'Rustic Barn' 
  | 'Modern Glasshouse & Garden' 
  | 'Luxury Ballroom' 
  | 'Beachfront Resort' 
  | 'Minimalist Art Gallery' 
  | 'Historic Estate';

export interface ColorSwatch {
  name: string;
  hex: string;
  usage: string; // e.g. "Primary Backdrop", "Floral Accent", "Linens"
}

export interface DecorConcepts {
  stageBackdrop: string;
  tableCenterpieces: string;
  lightingStrategy: string;
  floralArrangements: string;
  furnitureLounge: string;
  entranceInstallation: string;
}

export interface BudgetCategoryBreakdown {
  category: string;
  percentage: number;
  estimatedAmount: number;
  recommendations: string;
}

export interface AIThemeRecommendation {
  id: string;
  eventId: string;
  themeTitle: string;
  tagline: string;
  aestheticCategory: string; // e.g., "Modern Celestial", "Tuscan Botanical", "Cyber Luxe"
  colorPalette: ColorSwatch[];
  decorConcepts: DecorConcepts;
  spatialLayoutNotes: string;
  dayToNightLightingNotes: string;
  budgetAllocation: BudgetCategoryBreakdown[];
  requiredVendorCategories: string[];
  moodboardKeywords: string[];
  visualPromptSpec: string;
  createdAt: string;
}

export type VendorCategory = 
  | 'Floral & Botany' 
  | 'Lighting & FX' 
  | 'Stage & Backdrops' 
  | 'Catering & Dining' 
  | 'Furniture & Rentals' 
  | 'Photography & Video' 
  | 'Sound & AV' 
  | 'Venue & Space';

export type VendorStatus = 
  | 'Recommended' 
  | 'Inquiry Drafted' 
  | 'Inquiry Sent' 
  | 'Proposal Received' 
  | 'Contract Signed' 
  | 'Declined';

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  contactName: string;
  email: string;
  phone: string;
  website?: string;
  city: string;
  rating: number; // 1 to 5
  priceTier: '$' | '$$' | '$$$' | '$$$$';
  specialty: string;
  status: VendorStatus;
  quotedPrice?: number;
  notes?: string;
}

export type RFPMessageTone = 
  | 'Professional & Elegant' 
  | 'Warm & Friendly' 
  | 'Concise & Direct' 
  | 'High-End Luxury';

export interface VendorInquiryRFP {
  id: string;
  vendorId: string;
  eventId: string;
  vendorName: string;
  vendorCategory: VendorCategory;
  subject: string;
  emailBody: string;
  tone: RFPMessageTone;
  sentStatus: 'draft' | 'sent';
  sentAt?: string;
  quoteAmount?: number;
  vendorResponse?: string;
  createdAt: string;
}

export interface ChecklistItem {
  id: string;
  eventId: string;
  title: string;
  category: string;
  dueDate: string;
  completed: boolean;
  assignedVendorCategory?: VendorCategory;
  notes?: string;
}

export interface BudgetItem {
  id: string;
  eventId: string;
  category: VendorCategory | 'Miscellaneous';
  itemName: string;
  estimatedCost: number;
  actualCost: number;
  status: 'Estimated' | 'Quoted' | 'Booked' | 'Paid';
  vendorId?: string;
}

export interface EventProject {
  id: string;
  title: string;
  eventType: EventType;
  date: string;
  guestCount: number;
  budget: number;
  location: string;
  venueStyle: VenueStyle;
  vibeDescription: string;
  savedTheme?: AIThemeRecommendation;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  agency: string;
  currency: string;
  isLoggedIn: boolean;
  accountTier: 'Pro Director' | 'Studio Standard' | 'Enterprise Luxe';
}
