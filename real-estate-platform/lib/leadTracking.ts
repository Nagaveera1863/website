/**
 * Lead Tracking System
 * 
 * Tracks lead sources, scores leads, and segments them.
 */

import { Lead, LeadFormData, LeadSource, LeadStatus, LeadType } from '@/types/lead';

/**
 * Track lead source and context
 */
export function trackLeadSource(leadData: LeadFormData): {
  source: LeadSource;
  landingPage: string;
  conversionGoal: string;
  timestamp: string;
} {
  const landingPage = typeof window !== 'undefined' ? window.location.href : leadData.landingPage || '';
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  
  // Determine source based on landing page
  let source: LeadSource = 'direct';
  
  if (pathname.includes('/projects/')) {
    source = 'project_page';
  } else if (pathname.includes('/property-types/')) {
    source = 'property_type_page';
  } else if (pathname.includes('/locations/')) {
    source = 'location_page';
  } else if (pathname.includes('/blog/')) {
    source = 'blog_post';
  } else if (leadData.utmSource === 'google') {
    source = 'google_search';
  } else if (leadData.utmSource === 'facebook' || leadData.utmSource === 'instagram') {
    source = 'social_media';
  } else if (leadData.utmSource === 'referral') {
    source = 'referral';
  }

  // Determine conversion goal
  const conversionGoal = leadData.formType === 'schedule_visit' 
    ? 'site_visit_scheduled'
    : leadData.formType === 'download_brochure'
    ? 'brochure_downloaded'
    : leadData.formType === 'investment_consultation'
    ? 'consultation_requested'
    : 'lead_captured';

  return {
    source,
    landingPage,
    conversionGoal,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Calculate lead score (0-100)
 */
export function calculateLeadScore(lead: Lead): number {
  let score = 0;

  // Basic info completeness (20 points)
  if (lead.name) score += 5;
  if (lead.phone) score += 5;
  if (lead.email) score += 5;
  if (lead.message) score += 5;

  // Budget/Investment info (30 points)
  if (lead.budgetRange?.min && lead.budgetRange?.max) {
    const budget = lead.budgetRange.max;
    if (budget >= 10000000) score += 20; // High budget
    else if (budget >= 5000000) score += 15;
    else if (budget >= 2500000) score += 10;
    else score += 5;
  }
  if (lead.monthlyIncome && lead.monthlyIncome >= 200000) score += 10;

  // Engagement level (20 points)
  if (lead.formType === 'schedule_visit') score += 15;
  else if (lead.formType === 'investment_consultation') score += 12;
  else if (lead.formType === 'detailed_inquiry') score += 10;
  else if (lead.formType === 'download_brochure') score += 5;

  // Property interest specificity (15 points)
  if (lead.propertyTypeInterest && lead.propertyTypeInterest.length === 1) score += 10;
  else if (lead.propertyTypeInterest && lead.propertyTypeInterest.length > 1) score += 5;
  if (lead.configurationInterest && lead.configurationInterest.length > 0) score += 5;

  // Source quality (15 points)
  if (lead.source === 'project_page') score += 15;
  else if (lead.source === 'property_type_page') score += 10;
  else if (lead.source === 'location_page') score += 8;
  else if (lead.source === 'google_search') score += 5;

  return Math.min(100, score);
}

/**
 * Segment lead based on data
 */
export function segmentLead(lead: LeadFormData): LeadType | undefined {
  // Check for NRI indicators
  if (lead.email?.includes('.com') && !lead.email?.includes('.in')) {
    return 'nri';
  }

  // Check for investment intent
  if (lead.investmentType === 'investment' || lead.investmentType === 'rental') {
    return 'investor';
  }

  // Check for relocation indicators
  if (lead.message?.toLowerCase().includes('relocating') || 
      lead.message?.toLowerCase().includes('moving')) {
    return 'relocating';
  }

  // Check for first-time buyer indicators
  if (lead.message?.toLowerCase().includes('first time') ||
      lead.message?.toLowerCase().includes('first-time')) {
    return 'first_time_buyer';
  }

  // Default to end user
  if (lead.investmentType === 'self_use') {
    return 'end_user';
  }

  return undefined;
}

/**
 * Create lead from form data
 */
export function createLead(formData: LeadFormData): Lead {
  const tracking = trackLeadSource(formData);
  const leadType = segmentLead(formData);
  
  const lead: Lead = {
    id: generateLeadId(),
    ...formData,
    status: 'new',
    leadType,
    score: 0, // Will be calculated
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    source: tracking.source,
    landingPage: tracking.landingPage,
    conversionGoal: tracking.conversionGoal,
    timestamp: tracking.timestamp,
    tags: [],
    notes: [],
  };

  // Calculate score
  lead.score = calculateLeadScore(lead);

  return lead;
}

/**
 * Update lead status
 */
export function updateLeadStatus(
  lead: Lead,
  newStatus: LeadStatus,
  notes?: string
): Lead {
  return {
    ...lead,
    status: newStatus,
    updatedAt: new Date().toISOString(),
    lastContactedAt: newStatus === 'contacted' ? new Date().toISOString() : lead.lastContactedAt,
    notes: notes ? [...(lead.notes || []), notes] : lead.notes,
  };
}

/**
 * Assign lead to sales team member
 */
export function assignLead(lead: Lead, assignedTo: string): Lead {
  return {
    ...lead,
    assignedTo,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Generate unique lead ID
 */
function generateLeadId(): string {
  return `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Get lead priority based on score and status
 */
export function getLeadPriority(lead: Lead): 'high' | 'medium' | 'low' {
  if (lead.status === 'converted' || lead.status === 'lost') {
    return 'low';
  }

  if (lead.score && lead.score >= 70) {
    return 'high';
  }

  if (lead.score && lead.score >= 40) {
    return 'medium';
  }

  return 'low';
}

