/**
 * Leads API Route
 * 
 * Handle lead creation and retrieval via API.
 */

import { NextRequest, NextResponse } from 'next/server';
import { LeadFormData } from '@/types/lead';
import { saveLead } from '@/lib/leadStorage';
import { sendConfirmationEmail, scheduleFollowUpEmail } from '@/lib/emailAutomation';
import { sendWelcomeWhatsApp } from '@/lib/whatsappIntegration';
import { sendToAllCRMs } from '@/lib/crmIntegration';
import { getProjectById } from '@/lib/projects';

export async function POST(request: NextRequest) {
  try {
    const leadData: LeadFormData = await request.json();

    // Validate required fields
    if (!leadData.name || !leadData.phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      );
    }

    // Save lead
    const lead = await saveLead(leadData);

    // Get project name for emails
    const projectName = lead.projectId 
      ? (await getProjectById(lead.projectId))?.name || 'our project'
      : 'our project';

    // Send confirmation email (async, don't wait)
    if (lead.email && lead.consentEmail) {
      sendConfirmationEmail(lead, projectName).catch(console.error);
    }

    // Schedule follow-up email (24 hours)
    if (lead.email && lead.consentEmail) {
      scheduleFollowUpEmail(lead, projectName);
    }

    // Send WhatsApp welcome message (async)
    if (lead.consentWhatsApp) {
      sendWelcomeWhatsApp(lead, projectName).catch(console.error);
    }

    // Send to CRM systems (async)
    sendToAllCRMs(lead).catch(console.error);

    return NextResponse.json(
      { success: true, leadId: lead.id },
      { status: 201 }
    );
  } catch (error: any) {
    console.error('Lead creation error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create lead' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const { getAllLeads, filterLeads } = await import('@/lib/leadStorage');
    
    const searchParams = request.nextUrl.searchParams;
    const status = searchParams.get('status');
    const source = searchParams.get('source');
    const projectId = searchParams.get('projectId');

    let leads;
    if (status || source || projectId) {
      leads = await filterLeads({
        status: status || undefined,
        source: source || undefined,
        projectId: projectId || undefined,
      });
    } else {
      leads = await getAllLeads();
    }

    return NextResponse.json({ leads }, { status: 200 });
  } catch (error: any) {
    console.error('Lead retrieval error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to retrieve leads' },
      { status: 500 }
    );
  }
}

