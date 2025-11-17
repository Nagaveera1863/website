# Global Template Engine - Usage Guide

## Overview

The Global Template Engine automatically generates production-ready real estate landing pages using your global defaults and templates.

## Quick Start

### Method 1: Using the Template Engine Script

```bash
cd _global-defaults
node template-engine.js "Project Name" "https://project-url.com"
```

### Method 2: Using in Your Code

```javascript
const { generateProject } = require('./_global-defaults/template-engine');

generateProject(
    "My Project Name",
    "https://myproject.com",
    {
        // Optional overrides
        default_contact_cta_text: "Contact Us Now"
    }
).then(report => {
    console.log('Project generated!', report);
});
```

## Usage in Cursor AI

When you want to generate a new landing page, simply say:

```
Generate landing page for <PROJECT NAME>
URL: <PROJECT_URL>
Use global defaults.
```

The AI will automatically:
1. Load global configuration from `_global-defaults/default-config.json`
2. Merge with any project-specific overrides you provide
3. Generate the complete project structure
4. Create all template files with tokens replaced
5. Set up placeholder files for assets

## Configuration

### Global Defaults

Edit `_global-defaults/default-config.json` to update:
- Company name
- Mobile numbers
- Social media links
- Default CTA texts
- WhatsApp pre-filled message

### Project-Specific Overrides

You can override any global default when generating:

```javascript
generateProject("My Project", "https://example.com", {
    primary_mobile_numbers: ["+911234567890"],
    default_contact_cta_text: "Schedule Visit"
});
```

## Project Structure Generated

```
RealEstate-Builder-Portal/
└── <project-name>/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    ├── assets/
    │   ├── hero/
    │   ├── about/
    │   ├── amenities/
    │   ├── gallery/
    │   ├── floor-plans/
    │   ├── master-plan/
    │   ├── pricing/
    │   ├── brochure/
    │   ├── icons/
    │   ├── logos/
    │   └── videos/
    ├── data/
    ├── README.md
    ├── design-decisions.md
    └── generation-report.json
```

## Template Tokens

The following tokens are automatically replaced in templates:

- `{{PROJECT_NAME}}` - Project name
- `{{PROJECT_URL}}` - Project URL
- `{{COMPANY_NAME}}` - Company name from config
- `{{MOBILE_NUMBER_1}}` - First mobile number
- `{{MOBILE_NUMBER_2}}` - Second mobile number
- `{{MOBILE_NUMBER_1_CLEAN}}` - Clean mobile number (digits only)
- `{{FB_PAGE_URL}}` - Facebook page URL
- `{{INSTA_PAGE_URL}}` - Instagram page URL
- `{{DEFAULT_CONTACT_CTA_TEXT}}` - Contact CTA text
- `{{DEFAULT_BROCHURE_CTA_TEXT}}` - Brochure CTA text
- `{{WHATSAPP_MESSAGE_ENCODED}}` - Encoded WhatsApp message

## Customizing Templates

### HTML Template

Edit `_global-templates/base-index.html` to modify the page structure.

### CSS Template

Edit `_global-templates/base-style.css` to change styling.

### JavaScript Template

Edit `_global-templates/base-main.js` to modify functionality.

### README Template

Edit `_global-templates/readme-template.md` to customize documentation.

### Design Decisions Template

Edit `_global-templates/design-decisions-template.md` to customize design documentation.

## Asset Management

### Automatic Download

The template engine creates placeholder files and an `ASSET-DOWNLOAD-INSTRUCTIONS.md` file with guidance on:
- What assets to download
- Where to place them
- How to optimize them

### Manual Asset Addition

1. Replace placeholder files in respective folders
2. Update image paths in `index.html` if filenames change
3. Optimize images (WebP + fallbacks recommended)

## Next Steps After Generation

1. **Download Assets**: Follow `ASSET-DOWNLOAD-INSTRUCTIONS.md`
2. **Review Content**: Check `index.html` for any content that needs customization
3. **Test Locally**: Open `index.html` in a browser
4. **Optimize**: Run Lighthouse audit and optimize as needed
5. **Deploy**: Upload to your hosting provider

## Troubleshooting

### Project folder already exists

The engine will not overwrite existing projects. Either:
- Delete the existing folder
- Use a different project name
- Manually merge changes

### Template tokens not replaced

Check that:
- Template files are in `_global-templates/` folder
- Token syntax is correct: `{{TOKEN_NAME}}`
- Configuration file is valid JSON

### Assets not downloading

Automatic asset downloading requires additional setup (web scraping, APIs). For now:
- Use the provided instructions file
- Manually download assets
- Replace placeholder files

## Support

For issues or questions:
- Check `generation-report.json` in the project folder
- Review template files for customization
- Check configuration file syntax

