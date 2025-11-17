/**
 * WhatsApp Integration
 * 
 * Send WhatsApp messages to leads (if opted-in).
 * Integration with Twilio or WhatsApp Business API.
 */

import { Lead, WhatsAppTemplate } from '@/types/lead';

export const whatsappTemplates: WhatsAppTemplate[] = [
  {
    id: 'welcome',
    name: 'Welcome Message',
    message: `Hi {{name}}! 👋

Thank you for your interest in {{projectName}}!

Our team will contact you shortly. In the meantime, you can:
• View virtual tour: {{virtualTourUrl}}
• Download brochure: {{brochureUrl}}

Reply STOP to unsubscribe.`,
    type: 'welcome',
    variables: ['name', 'projectName', 'virtualTourUrl', 'brochureUrl'],
  },
  {
    id: 'follow_up',
    name: 'Follow-up Message',
    message: `Hi {{name}},

We wanted to follow up on your inquiry about {{projectName}}.

Would you like to:
• Schedule a site visit
• Get pricing details
• Speak with our sales team

Reply with your preference!`,
    type: 'follow_up',
    variables: ['name', 'projectName'],
  },
  {
    id: 'reminder',
    name: 'Visit Reminder',
    message: `Hi {{name}},

Reminder: Your site visit for {{projectName}} is scheduled for:
📅 Date: {{visitDate}}
⏰ Time: {{visitTime}}

We look forward to meeting you!

Reply if you need to reschedule.`,
    type: 'reminder',
    variables: ['name', 'projectName', 'visitDate', 'visitTime'],
  },
];

/**
 * Render WhatsApp template with variables
 */
export function renderWhatsAppTemplate(
  template: WhatsAppTemplate,
  variables: Record<string, string>
): string {
  let message = template.message;

  template.variables.forEach((variable) => {
    const value = variables[variable] || '';
    const regex = new RegExp(`{{${variable}}}`, 'g');
    message = message.replace(regex, value);
  });

  return message;
}

/**
 * Send WhatsApp message
 */
export async function sendWhatsAppMessage(
  phone: string,
  message: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  // Format phone number (add country code if needed)
  const formattedPhone = formatPhoneNumber(phone);

  try {
    // Option 1: Twilio WhatsApp API
    if (process.env.TWILIO_ACCOUNT_SID && process.env.TWILIO_AUTH_TOKEN) {
      return await sendViaTwilio(formattedPhone, message);
    }

    // Option 2: WhatsApp Business API
    if (process.env.WHATSAPP_BUSINESS_API_TOKEN) {
      return await sendViaWhatsAppBusinessAPI(formattedPhone, message);
    }

    // Fallback: Log for development
    console.log('WhatsApp message (dev mode):', { to: formattedPhone, message });
    return { success: true, messageId: 'dev_mode' };
  } catch (error: any) {
    console.error('WhatsApp send error:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Send welcome WhatsApp message
 */
export async function sendWelcomeWhatsApp(
  lead: Lead,
  projectName: string,
  virtualTourUrl?: string,
  brochureUrl?: string
): Promise<void> {
  if (!lead.consentWhatsApp) {
    console.log('Lead has not consented to WhatsApp messages');
    return;
  }

  const template = whatsappTemplates.find(t => t.id === 'welcome');
  if (!template) return;

  const message = renderWhatsAppTemplate(template, {
    name: lead.name,
    projectName: projectName || 'our project',
    virtualTourUrl: virtualTourUrl || 'https://yourdomain.com/virtual-tour',
    brochureUrl: brochureUrl || 'https://yourdomain.com/brochure',
  });

  await sendWhatsAppMessage(lead.phone, message);
}

/**
 * Send follow-up WhatsApp
 */
export async function sendFollowUpWhatsApp(lead: Lead, projectName: string): Promise<void> {
  if (!lead.consentWhatsApp) return;

  const template = whatsappTemplates.find(t => t.id === 'follow_up');
  if (!template) return;

  const message = renderWhatsAppTemplate(template, {
    name: lead.name,
    projectName: projectName || 'our project',
  });

  await sendWhatsAppMessage(lead.phone, message);
}

/**
 * Send visit reminder via WhatsApp
 */
export async function sendVisitReminderWhatsApp(
  lead: Lead,
  projectName: string,
  visitDate: string,
  visitTime: string
): Promise<void> {
  if (!lead.consentWhatsApp) return;

  const template = whatsappTemplates.find(t => t.id === 'reminder');
  if (!template) return;

  const message = renderWhatsAppTemplate(template, {
    name: lead.name,
    projectName: projectName || 'our project',
    visitDate,
    visitTime,
  });

  await sendWhatsAppMessage(lead.phone, message);
}

/**
 * Format phone number for WhatsApp
 */
function formatPhoneNumber(phone: string): string {
  // Remove all non-digits
  let cleaned = phone.replace(/\D/g, '');

  // Add country code if missing (India: +91)
  if (cleaned.length === 10) {
    cleaned = '91' + cleaned;
  }

  // Add + prefix
  return '+' + cleaned;
}

/**
 * Send via Twilio WhatsApp API
 */
async function sendViaTwilio(
  to: string,
  message: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const twilio = require('twilio');
  const client = twilio(
    process.env.TWILIO_ACCOUNT_SID,
    process.env.TWILIO_AUTH_TOKEN
  );

  try {
    const result = await client.messages.create({
      from: `whatsapp:${process.env.TWILIO_WHATSAPP_NUMBER}`,
      to: `whatsapp:${to}`,
      body: message,
    });

    return { success: true, messageId: result.sid };
  } catch (error: any) {
    return { success: false, error: error.message };
  }
}

/**
 * Send via WhatsApp Business API
 */
async function sendViaWhatsAppBusinessAPI(
  to: string,
  message: string
): Promise<{ success: boolean; messageId?: string; error?: string }> {
  const response = await fetch(
    `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
    {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.WHATSAPP_BUSINESS_API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messaging_product: 'whatsapp',
        to: to,
        type: 'text',
        text: { body: message },
      }),
    }
  );

  const data = await response.json();

  if (response.ok) {
    return { success: true, messageId: data.messages[0]?.id };
  } else {
    return { success: false, error: data.error?.message || 'Unknown error' };
  }
}

