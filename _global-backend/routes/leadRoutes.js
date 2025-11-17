/**
 * Lead Routes
 * REST API endpoints for lead management
 */

const express = require('express');
const router = express.Router();
const leadController = require('../controllers/leadController');
const verifySignature = require('../middleware/verifySignature');

// POST /lead/submit - Submit a new lead
router.post('/submit', verifySignature, leadController.submitLead);

// POST /lead/verify - Verify lead (OTP placeholder)
router.post('/verify', verifySignature, leadController.verifyLead);

// GET /lead/test - Health check
router.get('/test', leadController.testEndpoint);

module.exports = router;

