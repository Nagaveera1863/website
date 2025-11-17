/**
 * Lead Management Types
 */

export type FormType = 
  | 'quick_contact'
  | 'detailed_inquiry'
  | 'schedule_visit'
  | 'download_brochure'
  | 'investment_consultation';

export type LeadStatus = 
  | 'new'
  | 'contacted'
  | 'qualified'
  | 'converted'
  | 'lost'
  | 'nurturing';

export type LeadSource = 
  | 'project_page'
  | 'property_type_page'
  | 'location_page'
  | 'blog_post'
  | 'google_search'
  | 'social_media'
  | 'referral'
  | 'direct';

export type LeadType = 
  | 'investor'
  | 'end_user'
  | 'nri'
  | 'relocating'
  | 'first_time_buyer'
  | 'upgrade';

export interface LeadFormData {
  // Basic Info
  name: string;
  phone: string;
  email?: string;
  
  // Context
  formType: FormType;
  projectId?: string;
  propertyType?: string;
  location?: string;
  
  // Interests
  propertyTypeInterest?: string[];
  configurationInterest?: string[];
  budgetRange?: {
    min: number;
    max: number;
  };
  
  // Investment Details (for investment consultation)
  monthlyIncome?: number;
  investmentRange?: {
    min: number;
    max: number;
  };
  investmentType?: 'self_use' | 'investment' | 'rental';
  
  // Visit Details (for schedule visit)
  preferredDate?: string;
  preferredTime?: string;
  visitType?: 'virtual' | 'physical';
  
  // Additional
  message?: string;
  source?: LeadSource;
  landingPage?: string;
  deviceType?: 'mobile' | 'desktop' | 'tablet';
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  
  // Consent
  consentWhatsApp?: boolean;
  consentEmail?: boolean;
  consentSMS?: boolean;
}

export interface Lead extends LeadFormData {
  id: string;
  status: LeadStatus;
  leadType?: LeadType;
  score?: number; // Lead score 0-100
  assignedTo?: string; // Sales team member ID
  createdAt: string;
  updatedAt: string;
  lastContactedAt?: string;
  notes?: string[];
  tags?: string[];
  
  // Tracking
  source: LeadSource;
  landingPage: string;
  conversionGoal: string;
  timestamp: string;
  
  // Analytics
  viewCount?: number;
  emailOpened?: boolean;
  emailClicked?: boolean;
  whatsappSent?: boolean;
}

export interface LeadAnalytics {
  totalLeads: number;
  leadsByStatus: Record<LeadStatus, number>;
  leadsBySource: Record<LeadSource, number>;
  leadsByProject: Record<string, number>;
  leadsByPropertyType: Record<string, number>;
  leadsByLocation: Record<string, number>;
  leadsByDevice: Record<string, number>;
  conversionRate: number;
  averageLeadScore: number;
  topPerformingProjects: Array<{ projectId: string; count: number }>;
  topPerformingLocations: Array<{ location: string; count: number }>;
  leadsOverTime: Array<{ date: string; count: number }>;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  type: 'confirmation' | 'follow_up' | 'brochure' | 'reminder' | 'custom';
  variables: string[]; // Variables like {{name}}, {{projectName}}
}

export interface WhatsAppTemplate {
  id: string;
  name: string;
  message: string;
  type: 'welcome' | 'follow_up' | 'reminder' | 'custom';
  variables: string[];
}

