/**
 * Lead Database Storage
 * 
 * Store and retrieve leads from database or local storage.
 * Supports PostgreSQL, Firebase, or local JSON storage.
 */

import { Lead, LeadFormData } from '@/types/lead';
import { createLead } from './leadTracking';

// In-memory storage for development (replace with actual database)
let leadsStorage: Lead[] = [];

/**
 * Save lead to storage
 */
export async function saveLead(leadData: LeadFormData): Promise<Lead> {
  const lead = createLead(leadData);

  // Option 1: Save to in-memory storage (development)
  leadsStorage.push(lead);

  // Option 2: Save to database (production)
  // await saveToDatabase(lead);

  // Option 3: Save to Firebase
  // await saveToFirebase(lead);

  // Option 4: Save to CSV file
  // await appendToCSV(lead);

  return lead;
}

/**
 * Get all leads
 */
export async function getAllLeads(): Promise<Lead[]> {
  // Option 1: Get from in-memory storage
  return leadsStorage;

  // Option 2: Get from database
  // return await getFromDatabase();

  // Option 3: Get from Firebase
  // return await getFromFirebase();
}

/**
 * Get lead by ID
 */
export async function getLeadById(id: string): Promise<Lead | null> {
  const leads = await getAllLeads();
  return leads.find(lead => lead.id === id) || null;
}

/**
 * Update lead
 */
export async function updateLead(id: string, updates: Partial<Lead>): Promise<Lead> {
  const leads = await getAllLeads();
  const index = leads.findIndex(lead => lead.id === id);

  if (index === -1) {
    throw new Error('Lead not found');
  }

  const updatedLead: Lead = {
    ...leads[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  leadsStorage[index] = updatedLead;

  // In production, update database
  // await updateInDatabase(id, updates);

  return updatedLead;
}

/**
 * Delete lead
 */
export async function deleteLead(id: string): Promise<void> {
  leadsStorage = leadsStorage.filter(lead => lead.id !== id);

  // In production, delete from database
  // await deleteFromDatabase(id);
}

/**
 * Filter leads
 */
export async function filterLeads(filters: {
  status?: string;
  source?: string;
  projectId?: string;
  dateFrom?: string;
  dateTo?: string;
}): Promise<Lead[]> {
  let leads = await getAllLeads();

  if (filters.status) {
    leads = leads.filter(lead => lead.status === filters.status);
  }

  if (filters.source) {
    leads = leads.filter(lead => lead.source === filters.source);
  }

  if (filters.projectId) {
    leads = leads.filter(lead => lead.projectId === filters.projectId);
  }

  if (filters.dateFrom) {
    leads = leads.filter(lead => lead.createdAt >= filters.dateFrom!);
  }

  if (filters.dateTo) {
    leads = leads.filter(lead => lead.createdAt <= filters.dateTo!);
  }

  return leads;
}

/**
 * Save to PostgreSQL (example implementation)
 */
async function saveToDatabase(lead: Lead): Promise<void> {
  // Example using Prisma or raw SQL
  /*
  await prisma.lead.create({
    data: {
      id: lead.id,
      name: lead.name,
      phone: lead.phone,
      email: lead.email,
      status: lead.status,
      source: lead.source,
      // ... other fields
    },
  });
  */
}

/**
 * Save to Firebase (example implementation)
 */
async function saveToFirebase(lead: Lead): Promise<void> {
  // Example using Firebase Admin SDK
  /*
  await admin.firestore().collection('leads').doc(lead.id).set({
    ...lead,
    createdAt: admin.firestore.FieldValue.serverTimestamp(),
    updatedAt: admin.firestore.FieldValue.serverTimestamp(),
  });
  */
}

/**
 * Append to CSV file
 */
async function appendToCSV(lead: Lead): Promise<void> {
  const fs = require('fs').promises;
  const path = require('path');
  
  const csvRow = [
    lead.id,
    lead.name,
    lead.phone,
    lead.email || '',
    lead.status,
    lead.source,
    lead.projectId || '',
    lead.createdAt,
  ].map(field => `"${field}"`).join(',');

  const filePath = path.join(process.cwd(), 'data', 'leads.csv');
  await fs.appendFile(filePath, csvRow + '\n');
}

/**
 * Export leads to JSON
 */
export async function exportLeadsToJSON(leads: Lead[]): Promise<string> {
  return JSON.stringify(leads, null, 2);
}

/**
 * Import leads from JSON
 */
export async function importLeadsFromJSON(json: string): Promise<Lead[]> {
  const leads: Lead[] = JSON.parse(json);
  leadsStorage.push(...leads);
  return leads;
}

