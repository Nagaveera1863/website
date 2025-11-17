/**
 * Local file storage service
 * Saves leads to JSON file
 */

const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const LEADS_FILE = path.join(DATA_DIR, 'leads.json');
const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

function rotateFileIfNeeded() {
    if (!fs.existsSync(LEADS_FILE)) {
        return;
    }
    
    const stats = fs.statSync(LEADS_FILE);
    if (stats.size > MAX_FILE_SIZE) {
        const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
        const rotatedFile = path.join(DATA_DIR, `leads-${timestamp}.json`);
        fs.renameSync(LEADS_FILE, rotatedFile);
        console.log(`Rotated leads file to: ${rotatedFile}`);
    }
}

function loadLeads() {
    if (!fs.existsSync(LEADS_FILE)) {
        return [];
    }
    
    try {
        const data = fs.readFileSync(LEADS_FILE, 'utf8');
        return JSON.parse(data);
    } catch (error) {
        console.error('Error loading leads:', error);
        return [];
    }
}

function saveLeads(leads) {
    rotateFileIfNeeded();
    
    try {
        fs.writeFileSync(LEADS_FILE, JSON.stringify(leads, null, 2));
        return true;
    } catch (error) {
        console.error('Error saving leads:', error);
        throw error;
    }
}

async function saveLead(leadData) {
    const leads = loadLeads();
    
    const lead = {
        id: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        ...leadData,
        savedAt: new Date().toISOString()
    };
    
    leads.push(lead);
    saveLeads(leads);
    
    return { success: true, id: lead.id };
}

async function getLeads(projectName, limit = 100) {
    const leads = loadLeads();
    
    let filtered = leads;
    if (projectName) {
        filtered = leads.filter(lead => lead.projectName === projectName);
    }
    
    // Sort by timestamp (newest first)
    filtered.sort((a, b) => {
        const timeA = new Date(a.timestamp || a.savedAt).getTime();
        const timeB = new Date(b.timestamp || b.savedAt).getTime();
        return timeB - timeA;
    });
    
    return filtered.slice(0, limit);
}

module.exports = {
    saveLead,
    getLeads
};

