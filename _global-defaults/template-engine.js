/**
 * Global Template Engine
 * 
 * This script generates new real estate landing page projects
 * using global templates and configuration.
 */

const fs = require('fs');
const path = require('path');
const { mergeConfig, loadDefaultConfig } = require('./load-config');

// ============================================
// PROJECT ROOT - ALL PROJECTS CREATED HERE
// ============================================
// IMPORTANT: All new projects MUST be created ONLY under RealEstate-Builder-Portal
// NEVER create projects under _global-defaults or any other folder
const PROJECT_ROOT = path.join(__dirname, '..', 'RealEstate-Builder-Portal');

// Paths
const GLOBAL_TEMPLATES_DIR = path.join(__dirname, '..', '_global-templates');
const PROJECTS_DIR = PROJECT_ROOT; // Use PROJECT_ROOT constant

/**
 * Generate a new project
 * @param {string} projectName - Name of the project
 * @param {string} projectUrl - URL of the project
 * @param {Object} projectOverrides - Project-specific configuration overrides
 * @returns {Promise<Object>} Generation report
 */
async function generateProject(projectName, projectUrl, projectOverrides = {}) {
    console.log(`\n🚀 Starting project generation for: ${projectName}\n`);
    
    const report = {
        projectName,
        projectUrl,
        timestamp: new Date().toISOString(),
        steps: [],
        errors: [],
        warnings: [],
        assets: {
            downloaded: [],
            failed: [],
            placeholders: []
        }
    };

    try {
        // Step 1: Load and merge configuration
        report.steps.push('Loading global configuration...');
        const globalConfig = loadDefaultConfig();
        const mergedConfig = mergeConfig(projectOverrides);
        
        // Prepare template variables (pass projectOverrides for new tokens)
        const templateVars = prepareTemplateVariables(projectName, projectUrl, mergedConfig, projectOverrides);
        
        console.log('✅ Configuration loaded and merged');

        // Step 2: Create project folder structure
        report.steps.push('Creating project folder structure...');
        const projectFolder = path.join(PROJECTS_DIR, sanitizeFolderName(projectName));
        
        if (fs.existsSync(projectFolder)) {
            throw new Error(`Project folder already exists: ${projectFolder}`);
        }
        
        fs.mkdirSync(projectFolder, { recursive: true });
        console.log(`✅ Project folder created: ${projectFolder}`);

        // Step 3: Read folder structure template
        report.steps.push('Reading folder structure template...');
        const folderStructurePath = path.join(GLOBAL_TEMPLATES_DIR, 'folder-structure.json');
        const folderStructure = JSON.parse(fs.readFileSync(folderStructurePath, 'utf8'));
        console.log('✅ Folder structure template loaded');

        // Step 4: Create folders
        report.steps.push('Creating asset folders...');
        folderStructure.folders.forEach(folder => {
            const folderPath = path.join(projectFolder, folder);
            fs.mkdirSync(folderPath, { recursive: true });
        });
        console.log('✅ All folders created');

        // Step 5: Create placeholder files
        report.steps.push('Creating placeholder files...');
        folderStructure.placeholder_files.forEach(placeholder => {
            const placeholderPath = path.join(projectFolder, placeholder);
            const placeholderDir = path.dirname(placeholderPath);
            if (!fs.existsSync(placeholderDir)) {
                fs.mkdirSync(placeholderDir, { recursive: true });
            }
            fs.writeFileSync(placeholderPath, '# Placeholder file - Replace with actual asset\n');
        });
        console.log('✅ Placeholder files created');

        // Step 6: Process and copy template files
        report.steps.push('Processing template files...');
        
        // Process index.html
        const baseIndexPath = path.join(GLOBAL_TEMPLATES_DIR, 'base-index.html');
        const indexContent = fs.readFileSync(baseIndexPath, 'utf8');
        const processedIndex = replaceTemplateTokens(indexContent, templateVars);
        fs.writeFileSync(path.join(projectFolder, 'index.html'), processedIndex);
        console.log('✅ index.html generated');

        // Process style.css
        const baseStylePath = path.join(GLOBAL_TEMPLATES_DIR, 'base-style.css');
        const styleContent = fs.readFileSync(baseStylePath, 'utf8');
        fs.writeFileSync(path.join(projectFolder, 'css', 'style.css'), styleContent);
        console.log('✅ style.css generated');

        // Process main.js
        const baseJsPath = path.join(GLOBAL_TEMPLATES_DIR, 'base-main.js');
        const jsContent = fs.readFileSync(baseJsPath, 'utf8');
        const processedJs = replaceTemplateTokens(jsContent, templateVars);
        fs.writeFileSync(path.join(projectFolder, 'js', 'main.js'), processedJs);
        console.log('✅ main.js generated');

        // Process README.md
        const readmeTemplatePath = path.join(GLOBAL_TEMPLATES_DIR, 'readme-template.md');
        const readmeContent = fs.readFileSync(readmeTemplatePath, 'utf8');
        const processedReadme = replaceTemplateTokens(readmeContent, templateVars);
        fs.writeFileSync(path.join(projectFolder, 'README.md'), processedReadme);
        console.log('✅ README.md generated');

        // Process design-decisions.md
        const designTemplatePath = path.join(GLOBAL_TEMPLATES_DIR, 'design-decisions-template.md');
        const designContent = fs.readFileSync(designTemplatePath, 'utf8');
        const processedDesign = replaceTemplateTokens(designContent, templateVars);
        fs.writeFileSync(path.join(projectFolder, 'design-decisions.md'), processedDesign);
        console.log('✅ design-decisions.md generated');

        // Step 7: Download assets (if projectUrl provided)
        if (projectUrl) {
            report.steps.push('Downloading assets from internet...');
            try {
                await downloadAssets(projectName, projectUrl, projectFolder, report);
                console.log('✅ Asset download process completed');
            } catch (error) {
                report.warnings.push(`Asset download had issues: ${error.message}`);
                console.log(`⚠️  Asset download had issues: ${error.message}`);
            }
        } else {
            report.warnings.push('No project URL provided - skipping asset download');
            console.log('⚠️  No project URL provided - skipping asset download');
        }

        // Step 8: Generate final report
        report.steps.push('Generation completed successfully!');
        console.log(`\n✅ Project generation completed: ${projectName}`);
        console.log(`📁 Project location: ${projectFolder}\n`);

        // Save generation report
        const reportPath = path.join(projectFolder, 'generation-report.json');
        fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));
        console.log(`📊 Generation report saved: ${reportPath}\n`);

        return report;

    } catch (error) {
        report.errors.push(error.message);
        console.error(`\n❌ Error during generation: ${error.message}\n`);
        throw error;
    }
}

/**
 * Prepare template variables for replacement
 */
function prepareTemplateVariables(projectName, projectUrl, config, projectOverrides = {}) {
    const mobile1 = config.primary_mobile_numbers[0] || '';
    const mobile2 = config.primary_mobile_numbers[1] || '';
    const mobile1Clean = mobile1.replace(/[^0-9]/g, '');
    const whatsappMessage = config.whatsapp_pre_filled_message || 'Hello, I am interested in your project. Please share the details.';
    const whatsappMessageEncoded = encodeURIComponent(whatsappMessage);
    
    // Get backend API URL from environment or use default
    const backendApiUrl = process.env.BACKEND_API_URL || 'http://localhost:3000';
    const apiSecret = process.env.API_SECRET || '';

    // Extract project details from overrides or use defaults
    const projectLocation = projectOverrides.project_location || 'Off Hennur Main Road, North Bangalore';
    const projectTypology = projectOverrides.project_typology || 'Ultra Luxury 4 BHK(G+2) row house villas';
    const projectStatus = projectOverrides.project_status || 'Under construction';
    const projectPrice = projectOverrides.project_price || '₹5.26 Crore* onwards';
    const projectArea = projectOverrides.project_area || '3 acres';
    const projectDescription = projectOverrides.project_description || `${projectName} offers ultra-luxury 4 BHK row house villas (G+2) in the prime location of North Bangalore, off Hennur Main Road. Each villa is crafted to deliver a premium lifestyle with spacious, elegant designs for those who seek comfort and exclusivity.`;
    const projectLocationShort = projectOverrides.project_location_short || 'off Hennur Main Road, Bangalore';
    const projectPincode = projectOverrides.project_pincode || '562149';
    const amenitiesCount = projectOverrides.amenities_count || '20+';

    // Project highlights (from overrides or defaults)
    const highlights = projectOverrides.highlights || [
        '63 supremely elegant row houses',
        'Row house villas with a private backyard garden',
        'Exclusive 9700 sq.ft. luxurious clubhouse with modern amenities',
        'Ground plus 2 levels with a large open terrace',
        '4 bedrooms + gym / entertainment + family lounge + domestic help room',
        '2 car parks in the basement',
        'Walkways all around with zero vehicle movement'
    ];

    // Why choose description
    const whyChooseDescription = projectOverrides.why_choose_description || `${projectName} boasts of a stunning clubhouse and swimming pool, creating the perfect setting for leisurely days and peaceful evenings. Whether it's a swim, yoga by the pool, or a game at the clubhouse, you'll find a vibrant, close-knit community to share in these moments. ${projectName} truly redefines the art of luxury living, ensuring every experience is extraordinary.`;

    // Villa types and areas (from overrides or defaults)
    const villaTypes = projectOverrides.villa_types || [
        '4 BHK villa',
        '4 BHK villa east facing',
        '4 BHK villa west facing',
        '4 BHK villa north facing',
        '4 BHK villa'
    ];
    const villaAreas = projectOverrides.villa_areas || [
        '3248 Sq.ft.',
        '3255 Sq.ft.',
        '3255 Sq.ft.',
        '3255 Sq.ft.',
        '3260 Sq.ft.'
    ];

    // Location points (from overrides or defaults)
    const locationPoints = projectOverrides.location_points || [
        `${projectName} is ideally situated off Hennur Main Road in North Bangalore, close to the prominent Manyata Tech Park, one of the largest IT hubs in the area`,
        'Prime connectivity: Just 30 minutes from Bangalore International Airport, the community provides easy access for frequent travelers.',
        'Close to business hubs: Located 10 minutes from Yelahanka, Jakkur, Thanisandra, and Manyata Tech Park, making it ideal for working professionals.',
        'Convenient access to key areas: Reach Horamavu, Kalyan Nagar, and HRBR Layout in 15 minutes; Hebbal and Kasturi Nagar in 20 minutes; and Hoodi, KR Puram, Indiranagar, Whitefield, Marathahalli, and Hoskote within 30-35 minutes.'
    ];

    // FAQs (from overrides or defaults)
    const faqs = projectOverrides.faqs || [
        { question: 'Is it worth buying a row house/villa in North Bangalore?', answer: 'Yes, buying a row house off Hennur Road, like ' + projectName + ', is a great investment for those looking to enhance their lifestyle or secure strong returns through rental income and value appreciation.' },
        { question: 'Is it better to buy an apartment or a row house in North Bangalore?', answer: 'Both options are excellent, but row houses are often preferred. They offer minimal maintenance, strong connectivity, extensive amenities, 24/7 security, dedicated parking, and foster a close-knit community.' },
        { question: 'What are some of the best areas to buy a row house or invest in real estate in North Bangalore?', answer: 'Some of the best areas for investing in row houses at North Bangalore include Hennur, Yelahanka, Devanahalli, Thanisandra, Jakkur, and HBR Layout. These neighbourhoods offer strong connectivity, well-developed infrastructure making ideal for apartment investments.' },
        { question: 'Which is the best gated community for row houses in North Bangalore?', answer: projectName + ', situated off Hennur Road, is a top choice due to its prime location, seamless connectivity to the Outer Ring Road (ORR).' },
        { question: 'What should I consider when buying a row house in North Bangalore?', answer: 'Key factors include location, amenities, resale value, land details, undivided land share, carpet area, essential certificates (occupancy, no objection, completion), and the builder\'s reputation.' }
    ];

    const templateVars = {
        '{{PROJECT_NAME}}': projectName,
        '{{PROJECT_URL}}': projectUrl || '#',
        '{{COMPANY_NAME}}': config.company_name || 'Nisarga Vista Groups',
        '{{MOBILE_NUMBER_1}}': mobile1,
        '{{MOBILE_NUMBER_2}}': mobile2,
        '{{MOBILE_NUMBER_1_CLEAN}}': mobile1Clean,
        '{{FB_PAGE_URL}}': config.social_links?.facebook || '#',
        '{{INSTA_PAGE_URL}}': config.social_links?.instagram || '#',
        '{{DEFAULT_CONTACT_CTA_TEXT}}': config.default_contact_cta_text || 'Book a Site Visit',
        '{{DEFAULT_BROCHURE_CTA_TEXT}}': config.default_brochure_cta_text || 'Download Brochure',
        '{{WHATSAPP_MESSAGE_ENCODED}}': whatsappMessageEncoded,
        '{{BACKEND_API_URL}}': backendApiUrl,
        '{{API_SECRET}}': apiSecret,
        // New tokens for actual website structure
        '{{PROJECT_LOCATION}}': projectLocation,
        '{{PROJECT_TYPOLOGY}}': projectTypology,
        '{{PROJECT_STATUS}}': projectStatus,
        '{{PROJECT_PRICE}}': projectPrice,
        '{{PROJECT_AREA}}': projectArea,
        '{{PROJECT_DESCRIPTION}}': projectDescription,
        '{{PROJECT_LOCATION_SHORT}}': projectLocationShort,
        '{{PROJECT_PINCODE}}': projectPincode,
        '{{AMENITIES_COUNT}}': amenitiesCount,
        '{{WHY_CHOOSE_DESCRIPTION}}': whyChooseDescription
    };

    // Add highlights
    highlights.forEach((highlight, index) => {
        templateVars[`{{HIGHLIGHT_${index + 1}}}`] = highlight;
    });
    // Fill remaining highlight slots if less than 7
    for (let i = highlights.length + 1; i <= 7; i++) {
        templateVars[`{{HIGHLIGHT_${i}}}`] = '';
    }

    // Add villa types and areas
    villaTypes.forEach((type, index) => {
        templateVars[`{{VILLA_TYPE_${index + 1}}}`] = type;
    });
    villaAreas.forEach((area, index) => {
        templateVars[`{{VILLA_AREA_${index + 1}}}`] = area;
    });
    // Fill remaining slots if less than 5
    for (let i = villaTypes.length + 1; i <= 5; i++) {
        templateVars[`{{VILLA_TYPE_${i}}}`] = '';
        templateVars[`{{VILLA_AREA_${i}}}`] = '';
    }

    // Add location points
    locationPoints.forEach((point, index) => {
        templateVars[`{{LOCATION_POINT_${index + 1}}}`] = point;
    });
    // Fill remaining slots if less than 4
    for (let i = locationPoints.length + 1; i <= 4; i++) {
        templateVars[`{{LOCATION_POINT_${i}}}`] = '';
    }

    // Add FAQs
    faqs.forEach((faq, index) => {
        templateVars[`{{FAQ_QUESTION_${index + 1}}}`] = faq.question;
        templateVars[`{{FAQ_ANSWER_${index + 1}}}`] = faq.answer;
    });
    // Fill remaining slots if less than 5
    for (let i = faqs.length + 1; i <= 5; i++) {
        templateVars[`{{FAQ_QUESTION_${i}}}`] = '';
        templateVars[`{{FAQ_ANSWER_${i}}}`] = '';
    }

    return templateVars;
}

/**
 * Replace template tokens in content
 */
function replaceTemplateTokens(content, templateVars) {
    let processed = content;
    Object.keys(templateVars).forEach(token => {
        const value = templateVars[token];
        const regex = new RegExp(token.replace(/[{}]/g, '\\$&'), 'g');
        processed = processed.replace(regex, value);
    });
    return processed;
}

/**
 * Sanitize folder name
 */
function sanitizeFolderName(name) {
    return name
        .replace(/[^a-z0-9]/gi, '-')
        .replace(/-+/g, '-')
        .toLowerCase()
        .replace(/^-|-$/g, '');
}

/**
 * Download assets from internet
 * Note: This is a placeholder - actual implementation would require
 * web scraping or API access. For now, it creates placeholders.
 */
async function downloadAssets(projectName, projectUrl, projectFolder, report) {
    console.log('📥 Starting asset download process...');
    console.log('⚠️  Note: Automatic asset downloading requires web scraping setup.');
    console.log('   For now, placeholder files are created. You can manually download assets.');
    
    // This would typically:
    // 1. Search for images using project name + keywords
    // 2. Download hero images, gallery images, etc.
    // 3. Convert PDFs to PNG
    // 4. Optimize images (WebP conversion)
    
    // For now, we'll create a download instructions file
    const downloadInstructions = `
# Asset Download Instructions

## Project: ${projectName}
## URL: ${projectUrl}

## Assets to Download:

1. **Hero Images** (assets/hero/)
   - Search: "${projectName} hero image"
   - Recommended: 3-5 high-quality images
   - Format: JPG/PNG, min 1920x1080px

2. **Gallery Images** (assets/gallery/)
   - Search: "${projectName} gallery images"
   - Recommended: 10-20 images
   - Format: JPG/PNG

3. **Brochure PDF** (assets/brochure/)
   - Search: "${projectName} brochure PDF"
   - Download and save as: brochure.pdf

4. **Floor Plans** (assets/floor-plans/)
   - Search: "${projectName} floor plan PDF"
   - Convert PDFs to PNG images
   - Name: fp-type1.png, fp-type2.png, fp-type3.png

5. **Master Plan** (assets/master-plan/)
   - Search: "${projectName} master plan"
   - Save as: master-plan.png

6. **Logos** (assets/logos/)
   - Project logo: logo.png
   - Favicon: favicon.png
   - OG Image: og-image.jpg

7. **Amenities Icons** (assets/icons/)
   - Use SVG icons for amenities
   - Or download from icon libraries

## Image Optimization:

After downloading, optimize images:
- Convert to WebP format
- Create fallback JPG/PNG versions
- Compress for web use

## Tools:

- Image optimization: https://squoosh.app/
- PDF to PNG: Use online converters or ImageMagick
- Icon sources: Flaticon, Icons8, Font Awesome
`;

    const instructionsPath = path.join(projectFolder, 'ASSET-DOWNLOAD-INSTRUCTIONS.md');
    fs.writeFileSync(instructionsPath, downloadInstructions);
    report.assets.placeholders.push('ASSET-DOWNLOAD-INSTRUCTIONS.md created');
    
    console.log('📝 Asset download instructions created');
}

// Import additional modules
const { 
    detectOutdatedProjects, 
    proposePatches, 
    previewPatch, 
    applyPatch as applyRefreshPatch,
    scanProjects 
} = require('./refresh-engine');

const { 
    generateSEOForProject, 
    generateSEOForAll 
} = require('./seo-generator');

/**
 * Add project to CMS manifest
 */
function addProjectToCMS(projectMeta) {
    const manifestPath = path.join(__dirname, 'cms-manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    
    // Check if project already exists
    const existing = manifest.projects.find(p => p.id === projectMeta.id);
    if (existing) {
        throw new Error(`Project with ID ${projectMeta.id} already exists in CMS`);
    }
    
    manifest.projects.push({
        id: projectMeta.id,
        projectName: projectMeta.projectName,
        folder: projectMeta.folder,
        projectUrl: projectMeta.projectUrl || '',
        status: projectMeta.status || 'created',
        lastUpdated: new Date().toISOString().split('T')[0],
        overrides: projectMeta.overrides || {},
        seo: projectMeta.seo || {
            title: '',
            description: '',
            canonical: '',
            og_image: ''
        }
    });
    
    manifest.generatedOn = new Date().toISOString().split('T')[0];
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    
    return manifest.projects[manifest.projects.length - 1];
}

/**
 * Update project status in CMS
 */
function updateProjectStatus(projectId, status) {
    const manifestPath = path.join(__dirname, 'cms-manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    
    const project = manifest.projects.find(p => p.id === projectId);
    if (!project) {
        throw new Error(`Project not found: ${projectId}`);
    }
    
    project.status = status;
    project.lastUpdated = new Date().toISOString().split('T')[0];
    
    fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
    return project;
}

/**
 * List projects from CMS
 */
function listProjects(filter = {}) {
    const manifestPath = path.join(__dirname, 'cms-manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    
    let projects = manifest.projects;
    
    if (filter.status) {
        projects = projects.filter(p => p.status === filter.status);
    }
    
    return projects;
}

/**
 * Sync projects from CMS manifest
 * Regenerates projects if needed
 */
async function syncFromCMS() {
    const projects = scanProjects();
    const report = {
        timestamp: new Date().toISOString(),
        projects: [],
        errors: []
    };
    
    for (const project of projects) {
        try {
            // Check if project folder exists
            const projectFolder = path.join(PROJECTS_DIR, project.folder);
            if (!fs.existsSync(projectFolder)) {
                // Regenerate project
                await generateProject(
                    project.projectName,
                    project.projectUrl,
                    project.overrides || {}
                );
                report.projects.push({
                    id: project.id,
                    action: 'regenerated'
                });
            }
        } catch (error) {
            report.errors.push({
                id: project.id,
                error: error.message
            });
        }
    }
    
    return report;
}

/**
 * Generate multiple projects
 */
async function generateMultipleProjects(projectsList) {
    const report = {
        timestamp: new Date().toISOString(),
        projects: [],
        summary: {
            total: projectsList.length,
            success: 0,
            failed: 0
        }
    };
    
    for (const project of projectsList) {
        try {
            const projectReport = await generateProject(
                project.projectName,
                project.projectUrl,
                project.overrides || {}
            );
            
            // Add to CMS
            const folderName = sanitizeFolderName(project.projectName);
            addProjectToCMS({
                id: project.id || folderName,
                projectName: project.projectName,
                folder: folderName,
                projectUrl: project.projectUrl,
                status: 'created',
                overrides: project.overrides || {}
            });
            
            report.projects.push({
                id: project.id,
                status: 'success',
                report: projectReport
            });
            report.summary.success++;
        } catch (error) {
            report.projects.push({
                id: project.id,
                status: 'failed',
                error: error.message
            });
            report.summary.failed++;
        }
    }
    
    return report;
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        // Original functions
        generateProject,
        generateMultipleProjects,
        
        // CMS functions
        addProjectToCMS,
        updateProjectStatus,
        listProjects,
        syncFromCMS,
        
        // Refresh engine functions
        detectOutdatedProjects,
        proposePatches,
        previewPatch,
        applyPatch: applyRefreshPatch,
        
        // SEO generator functions
        generateSEOForProject,
        generateSEOForAll
    };
}

// CLI usage
if (require.main === module) {
    const args = process.argv.slice(2);
    if (args.length < 2) {
        console.log(`
Usage: node template-engine.js <project-name> <project-url> [overrides-json]

Example:
  node template-engine.js "My Project" "https://example.com"
  
  node template-engine.js "My Project" "https://example.com" '{"default_contact_cta_text": "Contact Us"}'
        `);
        process.exit(1);
    }

    const projectName = args[0];
    const projectUrl = args[1];
    const overrides = args[2] ? JSON.parse(args[2]) : {};

    generateProject(projectName, projectUrl, overrides)
        .then(report => {
            console.log('\n✅ Generation completed successfully!');
            console.log(JSON.stringify(report, null, 2));
        })
        .catch(error => {
            console.error('\n❌ Generation failed:', error);
            process.exit(1);
        });
}

