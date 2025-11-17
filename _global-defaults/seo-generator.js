/**
 * SEO Metadata Generator
 * 
 * Generates comprehensive SEO metadata including:
 * - Meta tags (title, description, keywords)
 * - Open Graph tags
 * - Twitter Card tags
 * - JSON-LD structured data
 */

const fs = require('fs');
const path = require('path');

// ============================================
// PROJECT ROOT - ALL PROJECTS LOCATED HERE
// ============================================
// IMPORTANT: All projects MUST be under RealEstate-Builder-Portal
// NEVER generate SEO for projects under _global-defaults or any other folder
const PROJECT_ROOT = path.join(__dirname, '..', 'RealEstate-Builder-Portal');
const { loadDefaultConfig } = require('./load-config');

/**
 * Generate SEO metadata for a single project
 * @param {Object} projectMeta - Project metadata from CMS manifest
 * @param {Object} globalConfig - Global configuration
 * @returns {Object} Complete SEO metadata object
 */
function generateSEOForProject(projectMeta, globalConfig = null) {
    if (!globalConfig) {
        globalConfig = loadDefaultConfig();
    }

    const projectName = projectMeta.projectName || '';
    const projectUrl = projectMeta.projectUrl || '';
    const folder = projectMeta.folder || '';
    
    // Extract city and property type from project name or description
    const city = extractCity(projectMeta);
    const propertyType = extractPropertyType(projectMeta);
    
    // Generate title (max 60 chars)
    const title = generateTitle(projectName, city, propertyType, projectMeta.seo?.title);
    
    // Generate description (max 155 chars)
    const description = generateDescription(projectName, city, propertyType, projectMeta.seo?.description);
    
    // Generate keywords
    const keywords = generateKeywords(projectName, city, propertyType);
    
    // Determine OG image
    const ogImage = determineOGImage(projectMeta, folder);
    
    // Generate canonical URL
    const canonical = projectUrl || projectMeta.seo?.canonical || '';
    
    // Generate JSON-LD structured data
    const jsonLd = generateJSONLD(projectMeta, globalConfig, projectUrl, city);
    
    return {
        // Basic Meta Tags
        title: title,
        description: description,
        keywords: keywords,
        canonical: canonical,
        author: globalConfig.company_name || 'Nisarga Vista Groups',
        
        // Open Graph
        og: {
            type: 'website',
            url: projectUrl,
            title: title,
            description: description,
            image: ogImage,
            site_name: globalConfig.company_name || 'Nisarga Vista Groups'
        },
        
        // Twitter Card
        twitter: {
            card: 'summary_large_image',
            title: title,
            description: description,
            image: ogImage
        },
        
        // JSON-LD Structured Data
        jsonLd: jsonLd,
        
        // Additional metadata
        viewport: 'width=device-width, initial-scale=1.0',
        charset: 'UTF-8',
        language: 'en'
    };
}

/**
 * Generate title tag (max 60 characters)
 */
function generateTitle(projectName, city, propertyType, existingTitle = '') {
    if (existingTitle && existingTitle.length <= 60) {
        return existingTitle;
    }
    
    // Template: "Project Name | City | Luxury PropertyType | Enquire"
    let title = projectName;
    
    if (city) {
        title += ` | ${city}`;
    }
    
    if (propertyType) {
        title += ` | Luxury ${propertyType}`;
    }
    
    // Add company name if space allows
    if (title.length < 45) {
        title += ' | Nisarga Vista Groups';
    }
    
    // Truncate if too long
    if (title.length > 60) {
        title = title.substring(0, 57) + '...';
    }
    
    return title;
}

/**
 * Generate meta description (max 155 characters)
 */
function generateDescription(projectName, city, propertyType, existingDescription = '') {
    if (existingDescription && existingDescription.length <= 155) {
        return existingDescription;
    }
    
    // Template: "Project Name offers premium [propertyType] in [city] with world-class amenities..."
    let description = `${projectName} offers premium`;
    
    if (propertyType) {
        description += ` ${propertyType}`;
    } else {
        description += ' properties';
    }
    
    if (city) {
        description += ` in ${city}`;
    }
    
    description += ' with world-class amenities, spacious layouts, and exceptional living spaces designed for modern families.';
    
    // Truncate if too long
    if (description.length > 155) {
        description = description.substring(0, 152) + '...';
    }
    
    return description;
}

/**
 * Generate keywords array
 */
function generateKeywords(projectName, city, propertyType) {
    const keywords = [projectName];
    
    if (city) {
        keywords.push(city);
        keywords.push(`real estate ${city}`);
        keywords.push(`properties in ${city}`);
    }
    
    if (propertyType) {
        keywords.push(propertyType);
        keywords.push(`luxury ${propertyType}`);
    }
    
    keywords.push('luxury homes', 'premium real estate', 'Nisarga Vista Groups');
    
    return keywords.join(', ');
}

/**
 * Determine OG image path
 */
function determineOGImage(projectMeta, folder) {
    // Check if OG image is specified in manifest
    if (projectMeta.seo?.og_image) {
        return projectMeta.seo.og_image;
    }
    
    // Try to find hero image
    const projectsDir = PROJECT_ROOT;
    const projectFolder = path.join(projectsDir, folder);
    
    // Check for hero images
    const heroPaths = [
        path.join(projectFolder, 'assets', 'hero', 'hero-1.jpg'),
        path.join(projectFolder, 'assets', 'hero', 'hero-1.webp'),
        path.join(projectFolder, 'assets', 'hero', 'hero-01.jpg'),
        path.join(projectFolder, 'images', 'front-page-images', 'logo_banner.jpeg')
    ];
    
    for (const heroPath of heroPaths) {
        if (fs.existsSync(heroPath)) {
            // Return relative path
            const relativePath = path.relative(projectFolder, heroPath).replace(/\\/g, '/');
            return relativePath.startsWith('.') ? relativePath : './' + relativePath;
        }
    }
    
    // Fallback to logo
    const logoPaths = [
        path.join(projectFolder, 'assets', 'logos', 'logo.png'),
        path.join(projectFolder, 'assets', 'logo', 'logo.png'),
        path.join(projectFolder, 'images', 'logo', 'logo.webp')
    ];
    
    for (const logoPath of logoPaths) {
        if (fs.existsSync(logoPath)) {
            const relativePath = path.relative(projectFolder, logoPath).replace(/\\/g, '/');
            return relativePath.startsWith('.') ? relativePath : './' + relativePath;
        }
    }
    
    // Default fallback
    return './assets/logos/og-image.jpg';
}

/**
 * Generate JSON-LD structured data
 */
function generateJSONLD(projectMeta, globalConfig, projectUrl, city) {
    const projectName = projectMeta.projectName || '';
    const description = generateDescription(
        projectName,
        city,
        extractPropertyType(projectMeta),
        projectMeta.seo?.description
    );
    
    const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'ResidentialComplex',
        name: projectName,
        description: description,
        url: projectUrl || '',
        developer: {
            '@type': 'Organization',
            name: globalConfig.company_name || 'Nisarga Vista Groups'
        }
    };
    
    // Add address if city is available
    if (city) {
        jsonLd.address = {
            '@type': 'PostalAddress',
            addressLocality: city,
            addressRegion: 'Karnataka',
            addressCountry: 'IN'
        };
    }
    
    // Add contact information
    if (globalConfig.primary_mobile_numbers && globalConfig.primary_mobile_numbers.length > 0) {
        jsonLd.telephone = globalConfig.primary_mobile_numbers[0];
    }
    
    // Add social media links
    if (globalConfig.social_links) {
        jsonLd.sameAs = [];
        if (globalConfig.social_links.facebook) {
            jsonLd.sameAs.push(globalConfig.social_links.facebook);
        }
        if (globalConfig.social_links.instagram) {
            jsonLd.sameAs.push(globalConfig.social_links.instagram);
        }
    }
    
    // Add WebPage schema
    const webPage = {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: projectName,
        description: description,
        url: projectUrl || '',
        isPartOf: {
            '@type': 'WebSite',
            name: globalConfig.company_name || 'Nisarga Vista Groups'
        }
    };
    
    // Add BreadcrumbList
    const breadcrumb = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
            {
                '@type': 'ListItem',
                position: 1,
                name: 'Home',
                item: projectUrl || ''
            },
            {
                '@type': 'ListItem',
                position: 2,
                name: projectName,
                item: projectUrl || ''
            }
        ]
    };
    
    return {
        residentialComplex: jsonLd,
        webPage: webPage,
        breadcrumb: breadcrumb
    };
}

/**
 * Extract city from project metadata
 */
function extractCity(projectMeta) {
    // Try to extract from description or project name
    const text = (projectMeta.seo?.description || projectMeta.projectName || '').toLowerCase();
    
    const cities = ['bangalore', 'mysuru', 'mysore', 'mangalore', 'hubli', 'belagavi', 'kaggalipura'];
    for (const city of cities) {
        if (text.includes(city)) {
            return city.charAt(0).toUpperCase() + city.slice(1);
        }
    }
    
    return null;
}

/**
 * Extract property type from project metadata
 */
function extractPropertyType(projectMeta) {
    const text = (projectMeta.seo?.description || projectMeta.projectName || '').toLowerCase();
    
    if (text.includes('villa')) return 'Villas';
    if (text.includes('apartment')) return 'Apartments';
    if (text.includes('plot')) return 'Plots';
    if (text.includes('house')) return 'Homes';
    
    return null;
}

/**
 * Generate SEO metadata for all projects in CMS manifest
 * @param {Object} options - Options { dryRun: boolean, outputDir: string }
 * @returns {Promise<Object>} Generation report
 */
async function generateSEOForAll(options = {}) {
    const { dryRun = true, outputDir = null } = options;
    
    const manifestPath = path.join(__dirname, 'cms-manifest.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const globalConfig = loadDefaultConfig();
    
    const report = {
        timestamp: new Date().toISOString(),
        dryRun: dryRun,
        projects: [],
        summary: {
            total: 0,
            generated: 0,
            errors: 0,
            warnings: []
        }
    };
    
    for (const project of manifest.projects) {
        report.summary.total++;
        
        try {
            const seoData = generateSEOForProject(project, globalConfig);
            
            const projectReport = {
                projectId: project.id,
                projectName: project.projectName,
                status: 'success',
                seo: seoData,
                warnings: []
            };
            
            // Check for missing assets
            if (!seoData.og.image || seoData.og.image.includes('og-image.jpg')) {
                projectReport.warnings.push('OG image may be missing or using fallback');
            }
            
            // Check title length
            if (seoData.title.length > 60) {
                projectReport.warnings.push(`Title exceeds 60 characters: ${seoData.title.length}`);
            }
            
            // Check description length
            if (seoData.description.length > 155) {
                projectReport.warnings.push(`Description exceeds 155 characters: ${seoData.description.length}`);
            }
            
            // Save to file if not dry run
            if (!dryRun) {
                const projectsDir = PROJECT_ROOT;
                const projectFolder = path.join(projectsDir, project.folder);
                const outputPath = outputDir 
                    ? path.join(outputDir, `${project.id}-seo-meta.json`)
                    : path.join(projectFolder, 'seo-meta.json');
                
                // Ensure directory exists
                const outputDirPath = path.dirname(outputPath);
                if (!fs.existsSync(outputDirPath)) {
                    fs.mkdirSync(outputDirPath, { recursive: true });
                }
                
                fs.writeFileSync(outputPath, JSON.stringify(seoData, null, 2));
                projectReport.outputPath = outputPath;
            }
            
            report.projects.push(projectReport);
            report.summary.generated++;
            
            if (projectReport.warnings.length > 0) {
                report.summary.warnings.push(...projectReport.warnings.map(w => `${project.id}: ${w}`));
            }
            
        } catch (error) {
            report.summary.errors++;
            report.projects.push({
                projectId: project.id,
                projectName: project.projectName,
                status: 'error',
                error: error.message
            });
        }
    }
    
    return report;
}

/**
 * Format SEO metadata as HTML meta tags
 * @param {Object} seoData - SEO metadata object
 * @returns {string} HTML string with meta tags
 */
function formatSEOAsHTML(seoData) {
    let html = '';
    
    // Basic meta tags
    html += `<<!-- Basic Meta Tags -->\n`;
    html += `<meta charset="${seoData.charset}">\n`;
    html += `<meta name="viewport" content="${seoData.viewport}">\n`;
    html += `<title>${escapeHtml(seoData.title)}</title>\n`;
    html += `<meta name="description" content="${escapeHtml(seoData.description)}">\n`;
    html += `<meta name="keywords" content="${escapeHtml(seoData.keywords)}">\n`;
    html += `<meta name="author" content="${escapeHtml(seoData.author)}">\n`;
    
    if (seoData.canonical) {
        html += `<link rel="canonical" href="${escapeHtml(seoData.canonical)}">\n`;
    }
    
    // Open Graph
    html += `\n<!-- Open Graph / Facebook -->\n`;
    html += `<meta property="og:type" content="${escapeHtml(seoData.og.type)}">\n`;
    html += `<meta property="og:url" content="${escapeHtml(seoData.og.url)}">\n`;
    html += `<meta property="og:title" content="${escapeHtml(seoData.og.title)}">\n`;
    html += `<meta property="og:description" content="${escapeHtml(seoData.og.description)}">\n`;
    html += `<meta property="og:image" content="${escapeHtml(seoData.og.image)}">\n`;
    html += `<meta property="og:site_name" content="${escapeHtml(seoData.og.site_name)}">\n`;
    
    // Twitter Card
    html += `\n<!-- Twitter Card -->\n`;
    html += `<meta name="twitter:card" content="${escapeHtml(seoData.twitter.card)}">\n`;
    html += `<meta name="twitter:title" content="${escapeHtml(seoData.twitter.title)}">\n`;
    html += `<meta name="twitter:description" content="${escapeHtml(seoData.twitter.description)}">\n`;
    html += `<meta name="twitter:image" content="${escapeHtml(seoData.twitter.image)}">\n`;
    
    // JSON-LD
    html += `\n<!-- Structured Data -->\n`;
    html += `<script type="application/ld+json">\n`;
    html += JSON.stringify(seoData.jsonLd.residentialComplex, null, 2);
    html += `\n</script>\n`;
    
    return html;
}

/**
 * Escape HTML special characters
 */
function escapeHtml(text) {
    if (!text) return '';
    return String(text)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#039;');
}

// Export functions
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        generateSEOForProject,
        generateSEOForAll,
        formatSEOAsHTML
    };
}

