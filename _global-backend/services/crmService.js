/**
 * CRM Integration Service
 * Supports: Google Sheets, Airtable, Notion, HubSpot
 */

const axios = require('axios');

/**
 * Send lead to CRM based on configured type
 */
async function sendToCRM(leadData) {
    const crmType = process.env.CRM_TYPE;
    const crmEnabled = process.env.CRM_ENABLED === 'true';
    
    if (!crmEnabled || !crmType || crmType === 'none') {
        return { success: false, message: 'CRM not enabled' };
    }
    
    try {
        switch (crmType) {
            case 'sheets':
                return await sendToGoogleSheets(leadData);
            case 'airtable':
                return await sendToAirtable(leadData);
            case 'notion':
                return await sendToNotion(leadData);
            case 'hubspot':
                return await sendToHubSpot(leadData);
            default:
                return { success: false, message: `Unknown CRM type: ${crmType}` };
        }
    } catch (error) {
        console.error('CRM sync error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Send to Google Sheets
 */
async function sendToGoogleSheets(leadData) {
    try {
        const { google } = require('googleapis');
        
        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY?.replace(/\\n/g, '\n'),
            },
            scopes: ['https://www.googleapis.com/auth/spreadsheets'],
        });
        
        const sheets = google.sheets({ version: 'v4', auth });
        const spreadsheetId = process.env.CRM_SHEETS_ID;
        
        const values = [[
            new Date().toISOString(),
            leadData.name,
            leadData.mobile,
            leadData.projectName,
            leadData.pageURL,
            JSON.stringify(leadData.utm || {}),
            leadData.source || 'landing-page'
        ]];
        
        await sheets.spreadsheets.values.append({
            spreadsheetId,
            range: 'Leads!A:G',
            valueInputOption: 'RAW',
            insertDataOption: 'INSERT_ROWS',
            resource: { values }
        });
        
        return { success: true, message: 'Lead saved to Google Sheets' };
    } catch (error) {
        console.error('Google Sheets error:', error);
        throw error;
    }
}

/**
 * Send to Airtable
 */
async function sendToAirtable(leadData) {
    try {
        const Airtable = require('airtable');
        const base = new Airtable({ apiKey: process.env.AIRTABLE_API_KEY })
            .base(process.env.AIRTABLE_BASE_ID);
        
        const tableName = process.env.AIRTABLE_TABLE_NAME || 'Leads';
        
        await base(tableName).create([
            {
                fields: {
                    'Name': leadData.name,
                    'Mobile': leadData.mobile,
                    'Project': leadData.projectName,
                    'Page URL': leadData.pageURL,
                    'Source': leadData.source || 'landing-page',
                    'UTM Campaign': leadData.utm?.utm_campaign || '',
                    'UTM Source': leadData.utm?.utm_source || '',
                    'UTM Medium': leadData.utm?.utm_medium || '',
                    'Timestamp': new Date().toISOString()
                }
            }
        ]);
        
        return { success: true, message: 'Lead saved to Airtable' };
    } catch (error) {
        console.error('Airtable error:', error);
        throw error;
    }
}

/**
 * Send to Notion
 */
async function sendToNotion(leadData) {
    try {
        const { Client } = require('@notionhq/client');
        const notion = new Client({ auth: process.env.NOTION_TOKEN });
        
        const databaseId = process.env.NOTION_DATABASE_ID;
        
        await notion.pages.create({
            parent: { database_id: databaseId },
            properties: {
                'Name': {
                    title: [{ text: { content: leadData.name } }]
                },
                'Mobile': {
                    rich_text: [{ text: { content: leadData.mobile } }]
                },
                'Project': {
                    rich_text: [{ text: { content: leadData.projectName } }]
                },
                'Page URL': {
                    url: leadData.pageURL || ''
                },
                'Source': {
                    rich_text: [{ text: { content: leadData.source || 'landing-page' } }]
                },
                'Timestamp': {
                    date: { start: new Date().toISOString() }
                }
            }
        });
        
        return { success: true, message: 'Lead saved to Notion' };
    } catch (error) {
        console.error('Notion error:', error);
        throw error;
    }
}

/**
 * Send to HubSpot
 */
async function sendToHubSpot(leadData) {
    try {
        const hubspot = require('@hubspot/api-client');
        const client = new hubspot.Client({ accessToken: process.env.HUBSPOT_API_KEY });
        
        const properties = {
            firstname: leadData.name.split(' ')[0] || leadData.name,
            lastname: leadData.name.split(' ').slice(1).join(' ') || '',
            phone: leadData.mobile,
            website: leadData.pageURL || '',
            hs_lead_status: 'NEW',
            project_name: leadData.projectName,
            source: leadData.source || 'landing-page'
        };
        
        await client.crm.contacts.basicApi.create({ properties });
        
        return { success: true, message: 'Lead saved to HubSpot' };
    } catch (error) {
        console.error('HubSpot error:', error);
        throw error;
    }
}

module.exports = {
    sendToCRM
};

