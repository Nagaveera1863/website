/**
 * WhatsApp Service
 * Sends lead notifications via WhatsApp
 */

const axios = require('axios');

/**
 * Send lead notification to WhatsApp
 */
async function sendWhatsAppNotification(leadData) {
    const whatsappEnabled = process.env.WHATSAPP_ENABLED === 'true';
    
    if (!whatsappEnabled) {
        return { success: false, message: 'WhatsApp not enabled' };
    }
    
    const mode = process.env.WHATSAPP_MODE || 'click-to-chat';
    
    try {
        if (mode === 'api') {
            return await sendViaAPI(leadData);
        } else {
            return await generateClickToChatLink(leadData);
        }
    } catch (error) {
        console.error('WhatsApp error:', error);
        return { success: false, error: error.message };
    }
}

/**
 * Send via WhatsApp Cloud API
 */
async function sendViaAPI(leadData) {
    const apiToken = process.env.WHATSAPP_API_TOKEN;
    const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
    const recipientNumber = process.env.WHATSAPP_NUMBER_1 || '+919036639090';
    
    if (!apiToken || !phoneNumberId) {
        throw new Error('WhatsApp API credentials not configured');
    }
    
    const message = formatWhatsAppMessage(leadData);
    
    const response = await axios.post(
        `https://graph.facebook.com/v18.0/${phoneNumberId}/messages`,
        {
            messaging_product: 'whatsapp',
            to: recipientNumber.replace(/[^0-9]/g, ''),
            type: 'text',
            text: { body: message }
        },
        {
            headers: {
                'Authorization': `Bearer ${apiToken}`,
                'Content-Type': 'application/json'
            }
        }
    );
    
    return { success: true, messageId: response.data.messages[0].id };
}

/**
 * Generate click-to-chat WhatsApp link
 */
function generateClickToChatLink(leadData) {
    const whatsappNumber = process.env.WHATSAPP_NUMBER_1 || '+919036639090';
    const cleanNumber = whatsappNumber.replace(/[^0-9]/g, '');
    const message = formatWhatsAppMessage(leadData);
    const encodedMessage = encodeURIComponent(message);
    
    const whatsappLink = `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
    
    // In production, you might want to actually open this link
    // For now, we return it so frontend can handle it
    return {
        success: true,
        link: whatsappLink,
        message: 'WhatsApp link generated'
    };
}

/**
 * Format WhatsApp message
 */
function formatWhatsAppMessage(leadData) {
    const timestamp = new Date().toLocaleString('en-IN', {
        timeZone: 'Asia/Kolkata',
        dateStyle: 'short',
        timeStyle: 'short'
    });
    
    return `🚀 NEW LEAD ALERT

Project: ${leadData.projectName}
Name: ${leadData.name}
Mobile: ${leadData.mobile}
Source: ${leadData.pageURL || 'Landing Page'}
Time: ${timestamp}

${leadData.utm?.utm_campaign ? `Campaign: ${leadData.utm.utm_campaign}` : ''}
${leadData.utm?.utm_source ? `Source: ${leadData.utm.utm_source}` : ''}`;
}

module.exports = {
    sendWhatsAppNotification,
    generateClickToChatLink
};

