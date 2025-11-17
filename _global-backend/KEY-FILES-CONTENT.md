# Key Files - Code Content Summary

## Core Backend Files

---

## 1. server.js

**Location:** `_global-backend/server.js`

**Key Features:**
- Express server setup
- CORS configuration
- Security middleware (Helmet)
- Body parsing
- Error handling
- Route mounting

**Main Code:**
```javascript
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const leadRoutes = require('./routes/leadRoutes');
const rateLimit = require('./middleware/rateLimit');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(helmet());
app.use(cors({ /* config */ }));
app.use(express.json());
app.use('/lead', rateLimit, leadRoutes);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
```

---

## 2. routes/leadRoutes.js

**Location:** `_global-backend/routes/leadRoutes.js`

**Endpoints:**
```javascript
router.post('/submit', verifySignature, leadController.submitLead);
router.post('/verify', verifySignature, leadController.verifyLead);
router.get('/test', leadController.testEndpoint);
```

---

## 3. controllers/leadController.js

**Location:** `_global-backend/controllers/leadController.js`

**Main Function:**
```javascript
async function submitLead(req, res) {
    // 1. Validate lead data
    const validation = validateLeadData(leadData);
    
    // 2. Check for bots
    if (isBotUserAgent(leadData.userAgent)) {
        return res.status(403).json({ error: 'Access denied' });
    }
    
    // 3. Save to storage
    const saveResult = await storageService.saveLead(cleanedData);
    
    // 4. Sync to CRM (async)
    crmService.sendToCRM(cleanedData).catch(console.error);
    
    // 5. Send WhatsApp (async)
    whatsappService.sendWhatsAppNotification(cleanedData).catch(console.error);
    
    // 6. Return success
    res.json({ success: true, leadId: saveResult.id });
}
```

---

## 4. services/crmService.js

**Location:** `_global-backend/services/crmService.js`

**Main Function:**
```javascript
async function sendToCRM(leadData) {
    switch (process.env.CRM_TYPE) {
        case 'sheets':
            return await sendToGoogleSheets(leadData);
        case 'airtable':
            return await sendToAirtable(leadData);
        case 'notion':
            return await sendToNotion(leadData);
        case 'hubspot':
            return await sendToHubSpot(leadData);
    }
}
```

**Data Sent:**
```javascript
{
    name: leadData.name,
    mobile: leadData.mobile,
    project: leadData.projectName,
    pageURL: leadData.pageURL,
    utm: leadData.utm,
    timestamp: new Date().toISOString()
}
```

---

## 5. services/whatsappService.js

**Location:** `_global-backend/services/whatsappService.js`

**Message Format:**
```javascript
function formatWhatsAppMessage(leadData) {
    return `🚀 NEW LEAD ALERT

Project: ${leadData.projectName}
Name: ${leadData.name}
Mobile: ${leadData.mobile}
Source: ${leadData.pageURL}
Time: ${timestamp}`;
}
```

---

## 6. utils/validators.js

**Location:** `_global-backend/utils/validators.js`

**Fraud Detection:**
```javascript
function isFraudPattern(num) {
    // Block repeated digits: 0000000000
    if (/^(\d)\1{9}$/.test(cleaned)) return true;
    
    // Block sequences: 1234567890
    // Block palindromes: 912221219
    // Block bot patterns: 7000xxxxxx
    // Block too-fast submissions
    // Block browser automation
    
    return false;
}
```

---

## Updated Template Files

---

## 7. base-main.js (Updated)

**Location:** `_global-templates/base-main.js`

**New Function:**
```javascript
async function submitLead(formId, formType = 'contact') {
    // Get form data
    const name = nameInput?.value.trim() || '';
    const mobile = mobileInput?.value.replace(/\D/g, '') || '';
    const countryCode = countryCodeSelect?.value || '+91';
    
    // Prepare payload
    const payload = {
        name: name,
        mobile: countryCode + mobile,
        projectName: projectName,
        pageURL: pageURL,
        source: source,
        utm: getUTMParams(),
        userAgent: navigator.userAgent
    };
    
    // Generate signature
    const signature = await generateSignature(payload, API_SECRET);
    
    // Submit to backend
    const response = await fetch(`${BACKEND_API_URL}/lead/submit`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-Signature': signature
        },
        body: JSON.stringify(payload)
    });
    
    return await response.json();
}
```

**Signature Generation:**
```javascript
async function generateSignature(payload, secret) {
    const encoder = new TextEncoder();
    const data = encoder.encode(JSON.stringify(payload) + secret);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}
```

---

## 8. base-index.html (Updated)

**Location:** `_global-templates/base-index.html`

**Hidden Fields Added:**
```html
<!-- In each form -->
<input type="hidden" id="brochurePageURL" name="pageURL" value="{{PROJECT_URL}}">
<input type="hidden" id="brochureProjectName" name="projectName" value="{{PROJECT_NAME}}">
<input type="hidden" id="brochureSource" name="source" value="brochure-download">
```

**Applied to:**
- Brochure form
- Contact form
- Floor plans modal
- Contact modal

---

## 9. template-engine.js (Updated)

**Location:** `_global-defaults/template-engine.js`

**Auto-Injection:**
```javascript
function prepareTemplateVariables(projectName, projectUrl, config) {
    // Get backend API URL from environment
    const backendApiUrl = process.env.BACKEND_API_URL || 'http://localhost:3000';
    const apiSecret = process.env.API_SECRET || '';
    
    return {
        // ... other variables
        '{{BACKEND_API_URL}}': backendApiUrl,
        '{{API_SECRET}}': apiSecret
    };
}
```

---

## Complete File List

### Backend Files Created

1. ✅ `server.js` - Main server
2. ✅ `package.json` - Dependencies
3. ✅ `routes/leadRoutes.js` - API routes
4. ✅ `controllers/leadController.js` - Business logic
5. ✅ `services/localStorageService.js` - Local storage
6. ✅ `services/firebaseService.js` - Firebase
7. ✅ `services/supabaseService.js` - Supabase
8. ✅ `services/crmService.js` - CRM sync
9. ✅ `services/whatsappService.js` - WhatsApp
10. ✅ `middleware/rateLimit.js` - Rate limiting
11. ✅ `middleware/verifySignature.js` - Signatures
12. ✅ `utils/validators.js` - Validation

### Template Files Updated

1. ✅ `base-index.html` - Hidden fields
2. ✅ `base-main.js` - submitLead() function
3. ✅ `base-style.css` - Loading states
4. ✅ `template-engine.js` - Auto-injection

### Documentation Created

1. ✅ `README.md` - Complete guide
2. ✅ `BACKEND-IMPLEMENTATION-SUMMARY.md` - Summary
3. ✅ `FULL-IMPLEMENTATION-DELIVERABLES.md` - Deliverables
4. ✅ `KEY-FILES-CONTENT.md` - This file

---

## Sample Lead Flow

**Complete flow from form submission to CRM sync:**

1. User submits form → Frontend validates
2. Frontend generates signature → POST to backend
3. Backend validates → Rate limit check
4. Backend saves to storage → Local/Firebase/Supabase
5. Backend syncs to CRM → Sheets/Airtable/Notion/HubSpot
6. Backend sends WhatsApp → Notification
7. Backend returns success → Frontend shows modal

**All steps are logged and error-handled.**

---

**All files created and integrated!** ✅

