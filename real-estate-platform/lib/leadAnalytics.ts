/**
 * Lead Capture Analytics
 * 
 * Tracks conversion rates and generates analytics reports.
 */

import { Lead, LeadAnalytics, LeadStatus, LeadSource } from '@/types/lead';

/**
 * Calculate analytics from leads array
 */
export function calculateLeadAnalytics(leads: Lead[]): LeadAnalytics {
  const totalLeads = leads.length;

  // Leads by status
  const leadsByStatus: Record<LeadStatus, number> = {
    new: 0,
    contacted: 0,
    qualified: 0,
    converted: 0,
    lost: 0,
    nurturing: 0,
  };

  // Leads by source
  const leadsBySource: Record<LeadSource, number> = {
    project_page: 0,
    property_type_page: 0,
    location_page: 0,
    blog_post: 0,
    google_search: 0,
    social_media: 0,
    referral: 0,
    direct: 0,
  };

  // Leads by project
  const leadsByProject: Record<string, number> = {};
  
  // Leads by property type
  const leadsByPropertyType: Record<string, number> = {};
  
  // Leads by location
  const leadsByLocation: Record<string, number> = {};
  
  // Leads by device
  const leadsByDevice: Record<string, number> = {
    mobile: 0,
    desktop: 0,
    tablet: 0,
  };

  let totalScore = 0;
  let convertedCount = 0;

  leads.forEach((lead) => {
    // Status
    leadsByStatus[lead.status] = (leadsByStatus[lead.status] || 0) + 1;

    // Source
    leadsBySource[lead.source] = (leadsBySource[lead.source] || 0) + 1;

    // Project
    if (lead.projectId) {
      leadsByProject[lead.projectId] = (leadsByProject[lead.projectId] || 0) + 1;
    }

    // Property type
    if (lead.propertyType) {
      leadsByPropertyType[lead.propertyType] = (leadsByPropertyType[lead.propertyType] || 0) + 1;
    }
    if (lead.propertyTypeInterest) {
      lead.propertyTypeInterest.forEach((type) => {
        leadsByPropertyType[type] = (leadsByPropertyType[type] || 0) + 1;
      });
    }

    // Location
    if (lead.location) {
      leadsByLocation[lead.location] = (leadsByLocation[lead.location] || 0) + 1;
    }

    // Device
    if (lead.deviceType) {
      leadsByDevice[lead.deviceType] = (leadsByDevice[lead.deviceType] || 0) + 1;
    }

    // Score
    if (lead.score) {
      totalScore += lead.score;
    }

    // Conversion
    if (lead.status === 'converted') {
      convertedCount++;
    }
  });

  // Top performing projects
  const topPerformingProjects = Object.entries(leadsByProject)
    .map(([projectId, count]) => ({ projectId, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Top performing locations
  const topPerformingLocations = Object.entries(leadsByLocation)
    .map(([location, count]) => ({ location, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 10);

  // Leads over time (last 30 days)
  const leadsOverTime: Array<{ date: string; count: number }> = [];
  const last30Days = Array.from({ length: 30 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (29 - i));
    return date.toISOString().split('T')[0];
  });

  last30Days.forEach((date) => {
    const count = leads.filter((lead) => {
      const leadDate = lead.createdAt.split('T')[0];
      return leadDate === date;
    }).length;
    leadsOverTime.push({ date, count });
  });

  return {
    totalLeads,
    leadsByStatus,
    leadsBySource,
    leadsByProject,
    leadsByPropertyType,
    leadsByLocation,
    leadsByDevice,
    conversionRate: totalLeads > 0 ? (convertedCount / totalLeads) * 100 : 0,
    averageLeadScore: totalLeads > 0 ? totalScore / totalLeads : 0,
    topPerformingProjects,
    topPerformingLocations,
    leadsOverTime,
  };
}

/**
 * Export leads to CSV
 */
export function exportLeadsToCSV(leads: Lead[]): string {
  const headers = [
    'ID',
    'Name',
    'Phone',
    'Email',
    'Status',
    'Source',
    'Project',
    'Property Type',
    'Location',
    'Lead Type',
    'Score',
    'Created At',
    'Last Contacted',
  ];

  const rows = leads.map((lead) => [
    lead.id,
    lead.name,
    lead.phone,
    lead.email || '',
    lead.status,
    lead.source,
    lead.projectId || '',
    lead.propertyType || '',
    lead.location || '',
    lead.leadType || '',
    lead.score?.toString() || '',
    lead.createdAt,
    lead.lastContactedAt || '',
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map((row) => row.map((cell) => `"${cell}"`).join(',')),
  ].join('\n');

  return csvContent;
}

/**
 * Download CSV file
 */
export function downloadLeadsCSV(leads: Lead[], filename: string = 'leads.csv') {
  const csv = exportLeadsToCSV(leads);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

/**
 * Get conversion rate by project
 */
export function getConversionRateByProject(leads: Lead[]): Record<string, number> {
  const projectStats: Record<string, { total: number; converted: number }> = {};

  leads.forEach((lead) => {
    if (lead.projectId) {
      if (!projectStats[lead.projectId]) {
        projectStats[lead.projectId] = { total: 0, converted: 0 };
      }
      projectStats[lead.projectId].total++;
      if (lead.status === 'converted') {
        projectStats[lead.projectId].converted++;
      }
    }
  });

  const conversionRates: Record<string, number> = {};
  Object.entries(projectStats).forEach(([projectId, stats]) => {
    conversionRates[projectId] = stats.total > 0 ? (stats.converted / stats.total) * 100 : 0;
  });

  return conversionRates;
}

/**
 * Get conversion rate by property type
 */
export function getConversionRateByPropertyType(leads: Lead[]): Record<string, number> {
  const typeStats: Record<string, { total: number; converted: number }> = {};

  leads.forEach((lead) => {
    const types = lead.propertyTypeInterest || (lead.propertyType ? [lead.propertyType] : []);
    types.forEach((type) => {
      if (!typeStats[type]) {
        typeStats[type] = { total: 0, converted: 0 };
      }
      typeStats[type].total++;
      if (lead.status === 'converted') {
        typeStats[type].converted++;
      }
    });
  });

  const conversionRates: Record<string, number> = {};
  Object.entries(typeStats).forEach(([type, stats]) => {
    conversionRates[type] = stats.total > 0 ? (stats.converted / stats.total) * 100 : 0;
  });

  return conversionRates;
}

