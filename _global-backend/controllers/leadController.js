/**
 * Lead Controller
 * Handles lead submission, validation, and processing
 */

const { validateLeadData, isBotUserAgent } = require('../utils/validators');
const crmService = require('../services/crmService');
const whatsappService = require('../services/whatsappService');

// Import storage service based on mode
let storageService;
const mode = process.env.MODE || 'local';

if (mode === 'firebase') {
    storageService = require('../services/firebaseService');
} else if (mode === 'supabase') {
    storageService = require('../services/supabaseService');
} else {
    storageService = require('../services/localStorageService');
}

/**
 * Submit lead
 */
async function submitLead(req, res) {
    try {
        const leadData = req.body;
        
        // Add request metadata
        leadData.userAgent = req.get('user-agent') || '';
        leadData.ip = req.ip;
        leadData.referer = req.get('referer') || '';
        
        // Validate lead data
        const validation = validateLeadData(leadData);
        
        if (!validation.valid) {
            return res.status(400).json({
                success: false,
                error: 'Validation failed',
                errors: validation.errors
            });
        }
        
        // Check for bot user agent
        if (isBotUserAgent(leadData.userAgent)) {
            return res.status(403).json({
                success: false,
                error: 'Access denied'
            });
        }
        
        const cleanedData = validation.cleaned;
        
        // Save to storage
        let saveResult;
        try {
            saveResult = await storageService.saveLead(cleanedData);
        } catch (error) {
            console.error('Storage save error:', error);
            // Continue even if storage fails (non-critical)
            saveResult = { success: false, error: error.message };
        }
        
        // Send to CRM (async, don't wait)
        let crmResult = { success: false, message: 'CRM not configured' };
        if (process.env.CRM_ENABLED === 'true') {
            crmService.sendToCRM(cleanedData)
                .then(result => {
                    console.log('CRM sync result:', result);
                })
                .catch(error => {
                    console.error('CRM sync error:', error);
                });
        }
        
        // Send WhatsApp notification (async, don't wait)
        let whatsappResult = { success: false, message: 'WhatsApp not configured' };
        if (process.env.WHATSAPP_ENABLED === 'true') {
            whatsappService.sendWhatsAppNotification(cleanedData)
                .then(result => {
                    console.log('WhatsApp notification result:', result);
                })
                .catch(error => {
                    console.error('WhatsApp error:', error);
                });
        }
        
        // Return success response
        res.json({
            success: true,
            message: 'Lead submitted successfully',
            leadId: saveResult.id,
            data: {
                name: cleanedData.name,
                mobile: cleanedData.mobile,
                projectName: cleanedData.projectName
            }
        });
        
    } catch (error) {
        console.error('Lead submission error:', error);
        res.status(500).json({
            success: false,
            error: 'Internal server error',
            message: error.message
        });
    }
}

/**
 * Verify lead (placeholder for OTP)
 */
async function verifyLead(req, res) {
    res.json({
        success: true,
        message: 'Verification endpoint (OTP support coming soon)'
    });
}

/**
 * Test endpoint
 */
async function testEndpoint(req, res) {
    res.json({
        success: true,
        message: 'Backend API is running',
        timestamp: new Date().toISOString(),
        mode: process.env.MODE || 'local',
        crmEnabled: process.env.CRM_ENABLED === 'true',
        whatsappEnabled: process.env.WHATSAPP_ENABLED === 'true'
    });
}

module.exports = {
    submitLead,
    verifyLead,
    testEndpoint
};

