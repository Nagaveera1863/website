/**
 * Signature verification middleware
 * Ensures requests are from authorized sources
 */

const crypto = require('crypto');

function verifySignature(req, res, next) {
    // Skip signature verification in development if not required
    if (process.env.NODE_ENV === 'development' && process.env.REQUIRE_SIGNATURE !== 'true') {
        return next();
    }
    
    const signature = req.headers['x-signature'];
    const secret = process.env.API_SECRET;
    
    if (!secret) {
        console.warn('API_SECRET not set. Signature verification disabled.');
        return next();
    }
    
    if (!signature) {
        return res.status(401).json({
            success: false,
            error: 'Missing signature header'
        });
    }
    
    // Create signature from request body
    const payload = JSON.stringify(req.body);
    const expectedSignature = crypto
        .createHash('sha256')
        .update(payload + secret)
        .digest('hex');
    
    // Compare signatures (constant-time comparison)
    const isValid = crypto.timingSafeEqual(
        Buffer.from(signature),
        Buffer.from(expectedSignature)
    );
    
    if (!isValid) {
        return res.status(401).json({
            success: false,
            error: 'Invalid signature'
        });
    }
    
    next();
}

module.exports = verifySignature;

