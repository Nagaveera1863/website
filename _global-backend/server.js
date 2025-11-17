/**
 * Global Template Engine - Backend Server
 * 
 * Express.js server for lead management, CRM sync, and WhatsApp automation
 */

require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
const fs = require('fs');

// Import routes
const leadRoutes = require('./routes/leadRoutes');

// Import middleware
const rateLimit = require('./middleware/rateLimit');

const app = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// CORS configuration
const allowedOrigins = process.env.ALLOWED_ORIGINS 
    ? process.env.ALLOWED_ORIGINS.split(',')
    : ['http://localhost:3000'];

app.use(cors({
    origin: function (origin, callback) {
        // Allow requests with no origin (mobile apps, curl, etc.)
        if (!origin) return callback(null, true);
        
        if (allowedOrigins.indexOf(origin) !== -1 || process.env.NODE_ENV === 'development') {
            callback(null, true);
        } else {
            callback(new Error('Not allowed by CORS'));
        }
    },
    credentials: true
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Request logging
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});

// Ensure logs directory exists
const logsDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logsDir)) {
    fs.mkdirSync(logsDir, { recursive: true });
}

// Ensure data directory exists
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'ok',
        timestamp: new Date().toISOString(),
        mode: process.env.MODE || 'local',
        crmEnabled: process.env.CRM_ENABLED === 'true',
        whatsappEnabled: process.env.WHATSAPP_ENABLED === 'true'
    });
});

// API routes
app.use('/lead', rateLimit, leadRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: 'Endpoint not found'
    });
});

// Error handler
app.use((err, req, res, next) => {
    console.error('Error:', err);
    res.status(err.status || 500).json({
        success: false,
        error: err.message || 'Internal server error'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`
╔══════════════════════════════════════════════════════════╗
║   Global Template Engine - Backend Server               ║
║                                                          ║
║   Server running on: http://localhost:${PORT}                    ║
║   Mode: ${(process.env.MODE || 'local').padEnd(40)}║
║   CRM: ${(process.env.CRM_ENABLED === 'true' ? 'Enabled' : 'Disabled').padEnd(42)}║
║   WhatsApp: ${(process.env.WHATSAPP_ENABLED === 'true' ? 'Enabled' : 'Disabled').padEnd(38)}║
╚══════════════════════════════════════════════════════════╝
    `);
});

module.exports = app;

