/**
 * Quick script to generate Sattva La Vita project
 */

const fs = require('fs');
const path = require('path');

// Import template engine functions
const { loadDefaultConfig, mergeConfig } = require('./load-config.js');

// Project details
const projectName = 'Sattva La Vita';
const projectUrl = 'https://sattvalavita.in';
const projectOverrides = {};

// Load config
const globalConfig = loadDefaultConfig();
const mergedConfig = mergeConfig(projectOverrides);

// Prepare template variables
const mobile1 = mergedConfig.primary_mobile_numbers[0] || '';
const mobile2 = mergedConfig.primary_mobile_numbers[1] || '';
const mobile1Clean = mobile1.replace(/[^0-9]/g, '');
const whatsappMessage = mergedConfig.whatsapp_pre_filled_message || 'Hello, I am interested in your project. Please share the details.';
const whatsappMessageEncoded = encodeURIComponent(whatsappMessage);
const backendApiUrl = process.env.BACKEND_API_URL || 'http://localhost:3000';
const apiSecret = process.env.API_SECRET || '';

const templateVars = {
    '{{PROJECT_NAME}}': projectName,
    '{{PROJECT_URL}}': projectUrl,
    '{{COMPANY_NAME}}': mergedConfig.company_name || 'Nisarga Vista Groups',
    '{{MOBILE_NUMBER_1}}': mobile1,
    '{{MOBILE_NUMBER_2}}': mobile2,
    '{{MOBILE_NUMBER_1_CLEAN}}': mobile1Clean,
    '{{FB_PAGE_URL}}': mergedConfig.social_links?.facebook || '#',
    '{{INSTA_PAGE_URL}}': mergedConfig.social_links?.instagram || '#',
    '{{DEFAULT_CONTACT_CTA_TEXT}}': mergedConfig.default_contact_cta_text || 'Book a Site Visit',
    '{{DEFAULT_BROCHURE_CTA_TEXT}}': mergedConfig.default_brochure_cta_text || 'Download Brochure',
    '{{WHATSAPP_MESSAGE_ENCODED}}': whatsappMessageEncoded,
    '{{BACKEND_API_URL}}': backendApiUrl,
    '{{API_SECRET}}': apiSecret
};

// Replace tokens in content
function replaceTokens(content) {
    let processed = content;
    Object.keys(templateVars).forEach(token => {
        const value = templateVars[token];
        const regex = new RegExp(token.replace(/[{}]/g, '\\$&'), 'g');
        processed = processed.replace(regex, value);
    });
    return processed;
}

// ============================================
// PROJECT ROOT - ALL PROJECTS CREATED HERE
// ============================================
// IMPORTANT: All new projects MUST be created ONLY under RealEstate-Builder-Portal
const PROJECT_ROOT = path.join(__dirname, '..', 'RealEstate-Builder-Portal');

// Project folder
const projectFolder = path.join(PROJECT_ROOT, '06-IV-sattva-la-vita');

// Create folder structure
const folders = [
    'assets/hero',
    'assets/about',
    'assets/amenities',
    'assets/gallery',
    'assets/floor-plans',
    'assets/master-plan',
    'assets/pricing',
    'assets/brochure',
    'assets/icons',
    'assets/logos',
    'assets/videos',
    'css',
    'js',
    'data'
];

folders.forEach(folder => {
    const folderPath = path.join(projectFolder, folder);
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
    }
});

// Read templates
const templatesDir = path.join(__dirname, '..', '_global-templates');
const baseIndex = fs.readFileSync(path.join(templatesDir, 'base-index.html'), 'utf8');
const baseMain = fs.readFileSync(path.join(templatesDir, 'base-main.js'), 'utf8');
const baseStyle = fs.readFileSync(path.join(templatesDir, 'base-style.css'), 'utf8');
const readmeTemplate = fs.readFileSync(path.join(templatesDir, 'readme-template.md'), 'utf8');
const designDecisionsTemplate = fs.readFileSync(path.join(templatesDir, 'design-decisions-template.md'), 'utf8');

// Process and write files
fs.writeFileSync(path.join(projectFolder, 'index.html'), replaceTokens(baseIndex));
fs.writeFileSync(path.join(projectFolder, 'js/main.js'), replaceTokens(baseMain));
fs.writeFileSync(path.join(projectFolder, 'css/style.css'), baseStyle);
fs.writeFileSync(path.join(projectFolder, 'README.md'), replaceTokens(readmeTemplate));
fs.writeFileSync(path.join(projectFolder, 'design-decisions.md'), replaceTokens(designDecisionsTemplate));

// Create placeholder files
const placeholders = [
    'assets/hero/hero-1.jpg.placeholder',
    'assets/gallery/gallery-01.jpg.placeholder',
    'assets/floor-plans/fp-type1.png.placeholder',
    'assets/master-plan/master-plan.png.placeholder',
    'assets/brochure/brochure.pdf.placeholder',
    'assets/logos/logo.png.placeholder'
];

placeholders.forEach(file => {
    const filePath = path.join(projectFolder, file);
    fs.writeFileSync(filePath, 'Placeholder file - Replace with actual asset');
});

console.log('✅ Project generated successfully!');
console.log(`📁 Location: ${projectFolder}`);

