/**
 * CRM Integration Hooks
 * 
 * Send leads to external CRM systems:
 * - HubSpot
 * - Pipedrive
 * - Salesforce
 * - Generic webhook
 */

import { Lead } from '@/types/lead';

/**
 * Send lead to HubSpot
 */
export async function sendToHubSpot(lead: Lead): Promise<{ success: boolean; contactId?: string; error?: string }> {
  if (!process.env.HUBSPOT_API_KEY) {
    return { success: false, error: 'HubSpot API key not configured' };
  }

  try {
    const response = await fetch('https://api.hubapi.com/contacts/v1/contact', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.HUBSPOT_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        properties: [
          { property: 'firstname', value: lead.name.split(' ')[0] },
          { property: 'lastname', value: lead.name.split(' ').slice(1).join(' ') },
          { property: 'phone', value: lead.phone },
          { property: 'email', value: lead.email || '' },
          { property: 'lead_source', value: lead.source },
          { property: 'project_interest', value: lead.projectId || '' },
          { property: 'property_type', value: lead.propertyType || '' },
          { property: 'lead_status', value: lead.status },
          { property: 'lead_score', value: lead.score || 0 },
        ],
      }),
    });

    const data = await response.json();

    if (response.ok) {
      return { success: true, contactId: data.vid?.toString() };
    } else {
      return { success: false, error: data.message || 'Unknown error' };
    }
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Send lead to Pipedrive
 */
export async function sendToPipedrive(lead: Lead): Promise<{ success: boolean; dealId?: string; error?: string }> {
  if (!process.env.PIPEDRIVE_API_TOKEN) {
    return { success: false, error: 'Pipedrive API token not configured' };
  }

  try {
    // Create person
    const personResponse = await fetch(
      `https://api.pipedrive.com/v1/persons?api_token=${process.env.PIPEDRIVE_API_TOKEN}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: lead.name,
          phone: [{ value: lead.phone, primary: true }],
          email: lead.email ? [{ value: lead.email, primary: true }] : [],
        }),
      }
    );

    const personData = await personResponse.json();

    if (!personData.success) {
      return { success: false, error: 'Failed to create person' };
    }

    // Create deal
    const dealResponse = await fetch(
      `https://api.pipedrive.com/v1/deals?api_token=${process.env.PIPEDRIVE_API_TOKEN}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: `${lead.name} - ${lead.projectId || 'New Lead'}`,
          person_id: personData.data.id,
          stage_id: getPipedriveStageId(lead.status),
        }),
      }
    );

    const dealData = await dealResponse.json();

    if (dealData.success) {
      return { success: true, dealId: dealData.data.id?.toString() };
    } else {
      return { success: false, error: 'Failed to create deal' };
    }
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Send lead to Salesforce
 */
export async function sendToSalesforce(lead: Lead): Promise<{ success: boolean; leadId?: string; error?: string }> {
  if (!process.env.SALESFORCE_ACCESS_TOKEN || !process.env.SALESFORCE_INSTANCE_URL) {
    return { success: false, error: 'Salesforce credentials not configured' };
  }

  try {
    const response = await fetch(
      `${process.env.SALESFORCE_INSTANCE_URL}/services/data/v57.0/sobjects/Lead`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${process.env.SALESFORCE_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          FirstName: lead.name.split(' ')[0],
          LastName: lead.name.split(' ').slice(1).join(' ') || lead.name,
          Phone: lead.phone,
          Email: lead.email || '',
          Company: lead.projectId || 'Real Estate Platform',
          LeadSource: lead.source,
          Status: 'Open - Not Contacted',
          Property_Type__c: lead.propertyType || '',
          Lead_Score__c: lead.score || 0,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      return { success: true, leadId: data.id };
    } else {
      return { success: false, error: data[0]?.message || 'Unknown error' };
    }
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Send lead via generic webhook
 */
export async function sendToWebhook(
  lead: Lead,
  webhookUrl: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'lead.created',
        data: lead,
        timestamp: new Date().toISOString(),
      }),
    });

    if (response.ok) {
      return { success: true };
    } else {
      return { success: false, error: `HTTP ${response.status}` };
    }
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Send lead to all configured CRM systems
 */
export async function sendToAllCRMs(lead: Lead): Promise<{
  hubspot?: { success: boolean; contactId?: string; error?: string };
  pipedrive?: { success: boolean; dealId?: string; error?: string };
  salesforce?: { success: boolean; leadId?: string; error?: string };
  webhook?: { success: boolean; error?: string };
}> {
  const results: any = {};

  // Send to HubSpot if configured
  if (process.env.HUBSPOT_API_KEY) {
    results.hubspot = await sendToHubSpot(lead);
  }

  // Send to Pipedrive if configured
  if (process.env.PIPEDRIVE_API_TOKEN) {
    results.pipedrive = await sendToPipedrive(lead);
  }

  // Send to Salesforce if configured
  if (process.env.SALESFORCE_ACCESS_TOKEN) {
    results.salesforce = await sendToSalesforce(lead);
  }

  // Send to webhook if configured
  if (process.env.CRM_WEBHOOK_URL) {
    results.webhook = await sendToWebhook(lead, process.env.CRM_WEBHOOK_URL);
  }

  return results;
}

/**
 * Get Pipedrive stage ID based on lead status
 */
function getPipedriveStageId(status: string): number {
  const stageMap: Record<string, number> = {
    new: 1,
    contacted: 2,
    qualified: 3,
    converted: 4,
    lost: 5,
  };

  return stageMap[status] || 1;
}

