/**
 * Complete TypeScript Types and Interfaces
 * for Generic Real Estate Property Listing Platform
 */

// ============================================================================
// PROPERTY TYPE ENUMS
// ============================================================================

export enum PropertyType {
  VILLA = 'villa',
  APARTMENT = 'apartment',
  PLOT = 'plot',
  COMMERCIAL = 'commercial',
  SECONDARY_HOME = 'secondary_home',
  GATED_COMMUNITY = 'gated_community',
  PENTHOUSE = 'penthouse',
  STUDIO = 'studio',
  TOWNHOUSE = 'townhouse',
  FARMHOUSE = 'farmhouse',
}

export enum PropertyConfiguration {
  STUDIO = 'studio',
  ONE_BHK = '1BHK',
  TWO_BHK = '2BHK',
  THREE_BHK = '3BHK',
  FOUR_BHK = '4BHK',
  FIVE_BHK = '5BHK',
  SIX_PLUS_BHK = '6+BHK',
  COMMERCIAL_SMALL = 'commercial_small', // < 1000 sq.ft
  COMMERCIAL_MEDIUM = 'commercial_medium', // 1000-5000 sq.ft
  COMMERCIAL_LARGE = 'commercial_large', // > 5000 sq.ft
  PLOT_SMALL = 'plot_small', // < 1200 sq.ft
  PLOT_MEDIUM = 'plot_medium', // 1200-2400 sq.ft
  PLOT_LARGE = 'plot_large', // > 2400 sq.ft
}

export enum PropertyStatus {
  UNDER_CONSTRUCTION = 'under_construction',
  READY_TO_MOVE = 'ready_to_move',
  PRE_LAUNCH = 'pre_launch',
  SOLD_OUT = 'sold_out',
  COMING_SOON = 'coming_soon',
}

export enum PriceType {
  ON_REQUEST = 'on_request',
  FIXED = 'fixed',
  RANGE = 'range',
  PER_SQFT = 'per_sqft',
}

// ============================================================================
// LOCATION TYPES
// ============================================================================

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface ConnectivityData {
  distanceToMetro?: number; // in km
  distanceToAirport?: number; // in km
  distanceToRailway?: number; // in km
  distanceToHighway?: number; // in km
  nearbyTechParks?: string[];
  nearbySchools?: string[];
  nearbyHospitals?: string[];
  nearbyShoppingMalls?: string[];
  nearbyITCorridors?: string[];
}

export interface Location {
  id: string;
  city: string;
  state: string;
  locality: string;
  area?: string; // e.g., "Whitefield", "Koramangala"
  pincode?: string;
  address: string;
  coordinates: Coordinates;
  connectivity?: ConnectivityData;
  // SEO fields
  seoTitle?: string;
  seoDescription?: string;
  localityKeywords?: string[];
}

// ============================================================================
// AMENITIES TYPES
// ============================================================================

export interface Amenities {
  // Basic Amenities
  swimmingPool?: boolean;
  gym?: boolean;
  clubhouse?: boolean;
  park?: boolean;
  joggingTrack?: boolean;
  childrensPlayArea?: boolean;
  security?: boolean;
  cctv?: boolean;
  powerBackup?: boolean;
  waterSupply?: boolean;
  parking?: boolean | number; // true/false or number of parking spaces
  
  // Premium Amenities
  spa?: boolean;
  sauna?: boolean;
  steamRoom?: boolean;
  squashCourt?: boolean;
  tennisCourt?: boolean;
  basketballCourt?: boolean;
  cricketPitch?: boolean;
  badmintonCourt?: boolean;
  library?: boolean;
  businessCenter?: boolean;
  partyHall?: boolean;
  banquetHall?: boolean;
  rooftopGarden?: boolean;
  meditationArea?: boolean;
  yogaStudio?: boolean;
  
  // Smart Home Features
  smartHome?: boolean;
  homeAutomation?: boolean;
  highSpeedInternet?: boolean;
  fiberOptic?: boolean;
  
  // Eco-Friendly
  rainwaterHarvesting?: boolean;
  solarPower?: boolean;
  wasteManagement?: boolean;
  greenBuilding?: boolean;
  
  // Additional
  lift?: boolean | number; // true/false or number of lifts
  concierge?: boolean;
  housekeeping?: boolean;
  petFriendly?: boolean;
  vaastuCompliant?: boolean;
  
  // Custom amenities (for any project-specific amenities)
  custom?: string[];
}

// ============================================================================
// PRICING TYPES
// ============================================================================

export interface PriceDetails {
  type: PriceType;
  amount?: number; // For fixed price
  minAmount?: number; // For range
  maxAmount?: number; // For range
  perSqft?: number; // For per sq.ft pricing
  currency: string; // Default: 'INR'
  priceRange?: string; // Display string like "₹2 Cr - ₹3 Cr"
  bookingAmount?: number;
  emiStartsFrom?: number;
  homeLoanAvailable?: boolean;
  approvedBanks?: string[];
  paymentPlan?: PaymentPlan[];
}

export interface PaymentPlan {
  name: string;
  description: string;
  stages: PaymentStage[];
}

export interface PaymentStage {
  name: string;
  percentage: number;
  description?: string;
  dueDate?: string; // ISO date string
}

// ============================================================================
// CONFIGURATION TYPES
// ============================================================================

export interface PropertyConfigurationDetails {
  type: PropertyConfiguration;
  carpetArea: number; // in sq.ft
  builtUpArea?: number; // in sq.ft
  superBuiltUpArea?: number; // in sq.ft
  plotArea?: number; // in sq.ft (for villas/plots)
  bedrooms: number;
  bathrooms: number;
  balconies?: number;
  parking?: number;
  price?: PriceDetails;
  floorPlanImage?: string;
  floorPlan3D?: string;
  availability?: 'available' | 'sold' | 'on_hold' | 'reserved';
  totalUnits?: number;
  availableUnits?: number;
}

// ============================================================================
// DEVELOPER TYPES
// ============================================================================

export interface RERAInfo {
  registrationNumber: string;
  registrationDate?: string;
  validityDate?: string;
  website?: string;
}

export interface PreviousProject {
  name: string;
  location: string;
  propertyType: PropertyType;
  yearCompleted?: number;
  totalUnits?: number;
  status: 'completed' | 'ongoing' | 'planned';
}

export interface DeveloperProfile {
  id: string;
  name: string;
  legalName?: string;
  logo?: string;
  description?: string;
  establishedYear?: number;
  totalProjects?: number;
  totalUnitsDelivered?: number;
  reraInfo?: RERAInfo;
  previousProjects?: PreviousProject[];
  awards?: string[];
  certifications?: string[];
  website?: string;
  email?: string;
  phone?: string;
  address?: string;
  socialMedia?: {
    facebook?: string;
    instagram?: string;
    linkedin?: string;
    twitter?: string;
    youtube?: string;
  };
  rating?: number; // 1-5
  reviewsCount?: number;
}

// ============================================================================
// PROPERTY PROJECT TYPES
// ============================================================================

export interface ProjectImages {
  hero?: string[];
  gallery?: string[];
  floorPlans?: string[];
  amenities?: string[];
  location?: string[];
  masterPlan?: string[];
  virtualTour?: string; // URL to 360° tour
  droneVideo?: string; // URL to drone footage
  walkthroughVideo?: string; // URL to walkthrough video
}

export interface ProjectSpecifications {
  totalArea?: number; // in acres
  totalUnits?: number;
  openSpace?: number; // percentage
  fsi?: number; // Floor Space Index
  buildingHeight?: number; // in meters
  numberOfFloors?: number;
  numberOfBlocks?: number;
  constructionStatus?: string;
  possessionDate?: string; // ISO date string
  reraApproved?: boolean;
  reraNumber?: string;
}

export interface PropertyProject {
  // Basic Information
  id: string;
  name: string;
  slug: string; // URL-friendly identifier
  tagline?: string;
  description: string;
  shortDescription?: string;
  
  // Property Details
  propertyType: PropertyType;
  propertyStatus: PropertyStatus;
  configurations: PropertyConfigurationDetails[];
  
  // Location
  location: Location;
  
  // Developer
  developer: DeveloperProfile;
  
  // Pricing
  price: PriceDetails;
  
  // Amenities
  amenities: Amenities;
  
  // Specifications
  specifications: ProjectSpecifications;
  
  // Media
  images: ProjectImages;
  
  // SEO & Marketing
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  featured?: boolean; // For homepage featuring
  featuredOrder?: number; // For sorting featured projects
  
  // Additional Information
  highlights?: string[]; // Key selling points
  nearbyPlaces?: {
    name: string;
    distance: number;
    category: 'school' | 'hospital' | 'mall' | 'metro' | 'airport' | 'other';
  }[];
  
  // Legal & Compliance
  legalStatus?: 'approved' | 'pending' | 'under_review';
  approvals?: string[]; // e.g., ["BBMP", "BDA", "RERA"]
  
  // Timestamps
  createdAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
  publishedAt?: string; // ISO date string
  
  // Metadata
  views?: number;
  inquiries?: number;
  favorites?: number;
}

// ============================================================================
// LEAD & FORM TYPES
// ============================================================================

export interface LeadFormData {
  // Contact Information
  name: string;
  email: string;
  phone: string;
  alternatePhone?: string;
  
  // Location
  city?: string;
  currentLocation?: string;
  
  // Property Interest
  projectId?: string;
  projectName?: string;
  propertyType?: PropertyType;
  configuration?: PropertyConfiguration;
  budget?: {
    min?: number;
    max?: number;
  };
  
  // Inquiry Details
  inquiryType: 'general' | 'site_visit' | 'price' | 'brochure' | 'virtual_tour' | 'home_loan';
  message?: string;
  preferredContactTime?: string;
  preferredContactMethod?: 'phone' | 'email' | 'whatsapp';
  
  // Additional
  source?: string; // Where did they come from (google, facebook, etc.)
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  isNRI?: boolean;
  isHNI?: boolean;
  profession?: string;
  
  // Timestamp
  submittedAt?: string; // ISO date string
}

// ============================================================================
// BLOG TYPES
// ============================================================================

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt?: string;
  content: string;
  author?: {
    name: string;
    email?: string;
    avatar?: string;
  };
  featuredImage?: string;
  images?: string[];
  category: BlogCategory;
  tags?: string[];
  
  // SEO
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  
  // Related Content
  relatedProjects?: string[]; // Project IDs
  relatedPosts?: string[]; // Post IDs
  
  // Status
  status: 'draft' | 'published' | 'archived';
  
  // Timestamps
  publishedAt?: string; // ISO date string
  updatedAt?: string; // ISO date string
  createdAt?: string; // ISO date string
  
  // Metadata
  views?: number;
  readingTime?: number; // in minutes
}

export enum BlogCategory {
  MARKET_INSIGHTS = 'market_insights',
  INVESTMENT_GUIDE = 'investment_guide',
  HOME_DECOR = 'home_decor',
  LOCATION_GUIDE = 'location_guide',
  LEGAL_GUIDES = 'legal_guides',
  LIFESTYLE = 'lifestyle',
  TIPS_AND_TRICKS = 'tips_and_tricks',
  NEWS = 'news',
  PROJECT_UPDATES = 'project_updates',
  NRI_GUIDES = 'nri_guides',
}

// ============================================================================
// FILTER & SEARCH TYPES
// ============================================================================

export interface ProjectFilters {
  propertyType?: PropertyType[];
  propertyStatus?: PropertyStatus[];
  city?: string[];
  locality?: string[];
  configuration?: PropertyConfiguration[];
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  amenities?: string[];
  developer?: string[];
  reraApproved?: boolean;
  readyToMove?: boolean;
  featured?: boolean;
}

export interface SearchQuery {
  query?: string;
  filters?: ProjectFilters;
  sortBy?: 'price_asc' | 'price_desc' | 'area_asc' | 'area_desc' | 'newest' | 'oldest' | 'featured';
  page?: number;
  limit?: number;
}

export interface SearchResults {
  projects: PropertyProject[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// ============================================================================
// API RESPONSE TYPES
// ============================================================================

export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// ============================================================================
// UTILITY TYPES
// ============================================================================

export type ProjectSortOption = 
  | 'price_asc'
  | 'price_desc'
  | 'area_asc'
  | 'area_desc'
  | 'newest'
  | 'oldest'
  | 'featured'
  | 'name_asc'
  | 'name_desc';

export interface ProjectStats {
  totalProjects: number;
  totalDevelopers: number;
  totalCities: number;
  totalLocalities: number;
  projectsByType: Record<PropertyType, number>;
  projectsByStatus: Record<PropertyStatus, number>;
  projectsByCity: Record<string, number>;
}

