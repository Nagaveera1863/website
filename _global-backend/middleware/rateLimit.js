/**
 * Rate limiting middleware
 * Prevents spam and abuse
 */

const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');

// Create rate limit log file
const logFile = path.join(__dirname, '..', 'logs', 'rate-limit.log');
const logDir = path.dirname(logFile);
if (!fs.existsSync(logDir)) {
    fs.mkdirSync(logDir, { recursive: true });
}

function logRateLimit(req, message) {
    const logEntry = `${new Date().toISOString()} - IP: ${req.ip} - ${req.method} ${req.path} - ${message}\n`;
    fs.appendFileSync(logFile, logEntry);
}

// Rate limiter configuration
const limiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS_PER_MINUTE) || 3,
    message: {
        success: false,
        error: 'Too many requests. Please try again later.'
    },
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        logRateLimit(req, 'Rate limit exceeded (per minute)');
        res.status(429).json({
            success: false,
            error: 'Too many requests. Please try again later.'
        });
    },
    skip: (req) => {
        // Skip rate limiting for health checks
        return req.path === '/health' || req.path === '/lead/test';
    }
});

// Hourly rate limiter
const hourlyLimiter = rateLimit({
    windowMs: 60 * 60 * 1000, // 1 hour
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS_PER_HOUR) || 10,
    message: {
        success: false,
        error: 'Hourly limit exceeded. Please try again later.'
    },
    handler: (req, res) => {
        logRateLimit(req, 'Hourly rate limit exceeded');
        res.status(429).json({
            success: false,
            error: 'Hourly limit exceeded. Please try again later.'
        });
    },
    skip: (req) => {
        return req.path === '/health' || req.path === '/lead/test';
    }
});

// Bot detection middleware
function detectBot(req, res, next) {
    const userAgent = req.get('user-agent') || '';
    const referer = req.get('referer') || '';
    
    // Check user agent
    const botPatterns = [
        'headless',
        'puppeteer',
        'phantomjs',
        'bot',
        'selenium',
        'webdriver',
        'crawler',
        'spider'
    ];
    
    const isBot = botPatterns.some(pattern => 
        userAgent.toLowerCase().includes(pattern)
    );
    
    // Check referer (should be from your domain)
    const allowedReferers = process.env.ALLOWED_ORIGINS 
        ? process.env.ALLOWED_ORIGINS.split(',')
        : [];
    
    const hasValidReferer = !referer || 
        allowedReferers.some(origin => referer.includes(origin)) ||
        process.env.NODE_ENV === 'development';
    
    if (isBot) {
        logRateLimit(req, `Bot detected: ${userAgent}`);
        return res.status(403).json({
            success: false,
            error: 'Access denied'
        });
    }
    
    if (!hasValidReferer && process.env.NODE_ENV === 'production') {
        logRateLimit(req, `Invalid referer: ${referer}`);
        // Don't block, just log (can be strict in production)
    }
    
    next();
}

// Combined middleware
function combinedRateLimit(req, res, next) {
    if (process.env.RATE_LIMIT_ENABLED === 'false') {
        return next();
    }
    
    // Apply bot detection first
    detectBot(req, res, (err) => {
        if (err) return;
        
        // Apply hourly limit
        hourlyLimiter(req, res, (err) => {
            if (err) return;
            
            // Apply per-minute limit
            limiter(req, res, next);
        });
    });
}

module.exports = combinedRateLimit;

