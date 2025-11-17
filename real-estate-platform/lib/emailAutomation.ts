/**
 * Automated Email Follow-up System
 * 
 * Email templates and automation sequences for lead nurturing.
 */

import { Lead, EmailTemplate } from '@/types/lead';

export const emailTemplates: EmailTemplate[] = [
  {
    id: 'lead_confirmation',
    name: 'Lead Submission Confirmation',
    subject: 'Thank You for Your Interest - {{projectName}}',
    body: `
      <h2>Dear {{name}},</h2>
      <p>Thank you for your interest in {{projectName}}!</p>
      <p>We have received your inquiry and our sales team will contact you within 24 hours.</p>
      <p>In the meantime, you can:</p>
      <ul>
        <li>View our virtual tour</li>
        <li>Download the project brochure</li>
        <li>Schedule a site visit</li>
      </ul>
      <p>Best regards,<br>Sales Team</p>
    `,
    type: 'confirmation',
    variables: ['name', 'projectName'],
  },
  {
    id: 'follow_up_24h',
    name: '24-Hour Follow-up',
    subject: 'Still Interested in {{projectName}}?',
    body: `
      <h2>Hi {{name}},</h2>
      <p>We wanted to follow up on your inquiry about {{projectName}}.</p>
      <p>Our team is ready to assist you with:</p>
      <ul>
        <li>Detailed project information</li>
        <li>Pricing and payment plans</li>
        <li>Site visit scheduling</li>
        <li>Home loan assistance</li>
      </ul>
      <p>Would you like to schedule a call or site visit?</p>
      <p>Best regards,<br>Sales Team</p>
    `,
    type: 'follow_up',
    variables: ['name', 'projectName'],
  },
  {
    id: 'brochure_download',
    name: 'Brochure Download Email',
    subject: 'Your {{projectName}} Brochure is Ready',
    body: `
      <h2>Dear {{name}},</h2>
      <p>Thank you for downloading the {{projectName}} brochure!</p>
      <p>Please find the brochure attached to this email.</p>
      <p>If you have any questions, feel free to reach out to us.</p>
      <p>Best regards,<br>Sales Team</p>
    `,
    type: 'brochure',
    variables: ['name', 'projectName'],
  },
  {
    id: 'visit_reminder',
    name: 'Site Visit Reminder',
    subject: 'Reminder: Your Site Visit - {{projectName}}',
    body: `
      <h2>Hi {{name}},</h2>
      <p>This is a reminder about your scheduled site visit for {{projectName}}.</p>
      <p><strong>Date:</strong> {{visitDate}}<br>
      <strong>Time:</strong> {{visitTime}}</p>
      <p>We look forward to meeting you!</p>
      <p>Best regards,<br>Sales Team</p>
    `,
    type: 'reminder',
    variables: ['name', 'projectName', 'visitDate', 'visitTime'],
  },
];

/**
 * Replace template variables with actual values
 */
export function renderEmailTemplate(
  template: EmailTemplate,
  variables: Record<string, string>
): { subject: string; body: string } {
  let subject = template.subject;
  let body = template.body;

  template.variables.forEach((variable) => {
    const value = variables[variable] || '';
    const regex = new RegExp(`{{${variable}}}`, 'g');
    subject = subject.replace(regex, value);
    body = body.replace(regex, value);
  });

  return { subject, body };
}

/**
 * Send confirmation email
 */
export async function sendConfirmationEmail(lead: Lead, projectName: string): Promise<void> {
  const template = emailTemplates.find(t => t.id === 'lead_confirmation');
  if (!template || !lead.email) return;

  const { subject, body } = renderEmailTemplate(template, {
    name: lead.name,
    projectName: projectName || 'our project',
  });

  // In production, integrate with email service (SendGrid, AWS SES, etc.)
  await sendEmail({
    to: lead.email,
    subject,
    html: body,
  });
}

/**
 * Send follow-up email (24 hours later)
 */
export async function sendFollowUpEmail(lead: Lead, projectName: string): Promise<void> {
  const template = emailTemplates.find(t => t.id === 'follow_up_24h');
  if (!template || !lead.email || !lead.consentEmail) return;

  const { subject, body } = renderEmailTemplate(template, {
    name: lead.name,
    projectName: projectName || 'our project',
  });

  await sendEmail({
    to: lead.email,
    subject,
    html: body,
  });
}

/**
 * Send brochure email
 */
export async function sendBrochureEmail(lead: Lead, projectName: string, brochureUrl: string): Promise<void> {
  const template = emailTemplates.find(t => t.id === 'brochure_download');
  if (!template || !lead.email) return;

  const { subject, body } = renderEmailTemplate(template, {
    name: lead.name,
    projectName: projectName || 'our project',
  });

  await sendEmail({
    to: lead.email,
    subject,
    html: body,
    attachments: [{ filename: 'brochure.pdf', path: brochureUrl }],
  });
}

/**
 * Send visit reminder
 */
export async function sendVisitReminder(lead: Lead, projectName: string, visitDate: string, visitTime: string): Promise<void> {
  const template = emailTemplates.find(t => t.id === 'visit_reminder');
  if (!template || !lead.email) return;

  const { subject, body } = renderEmailTemplate(template, {
    name: lead.name,
    projectName: projectName || 'our project',
    visitDate,
    visitTime,
  });

  await sendEmail({
    to: lead.email,
    subject,
    html: body,
  });
}

/**
 * Generic email sending function
 * Replace with actual email service integration
 */
async function sendEmail(options: {
  to: string;
  subject: string;
  html: string;
  attachments?: Array<{ filename: string; path: string }>;
}): Promise<void> {
  // TODO: Integrate with email service
  // Example: SendGrid, AWS SES, Nodemailer, etc.
  
  console.log('Sending email:', {
    to: options.to,
    subject: options.subject,
  });

  // In production, use actual email service:
  // await emailService.send(options);
}

/**
 * Schedule follow-up email (24 hours after lead creation)
 */
export function scheduleFollowUpEmail(lead: Lead, projectName: string): void {
  // In production, use a job queue (Bull, Agenda, etc.)
  const delay = 24 * 60 * 60 * 1000; // 24 hours
  
  setTimeout(() => {
    sendFollowUpEmail(lead, projectName).catch(console.error);
  }, delay);
}

