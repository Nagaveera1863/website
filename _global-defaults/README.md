# Global Template Engine

A comprehensive template system for automatically generating production-ready real estate landing pages.

## What This Does

This system allows you to:
- ✅ Generate unlimited landing pages automatically
- ✅ Use global defaults (company info, contact details, social links)
- ✅ Reuse consistent folder structures
- ✅ Apply proven UI/UX patterns
- ✅ Customize per-project when needed

## Structure

```
_global-defaults/
├── default-config.json      # Global configuration
├── load-config.js            # Configuration loader
├── template-engine.js        # Main generation engine
├── README.md                 # This file
└── USAGE.md                 # Usage instructions

_global-templates/
├── folder-structure.json     # Folder structure template
├── base-index.html          # HTML template
├── base-style.css           # CSS template
├── base-main.js             # JavaScript template
├── readme-template.md       # README template
└── design-decisions-template.md  # Design docs template
```

## Quick Start

1. **Configure Global Defaults**
   Edit `default-config.json` with your company information

2. **Generate a Project**
   ```bash
   node _global-defaults/template-engine.js "Project Name" "https://project-url.com"
   ```

3. **Customize & Deploy**
   - Download assets (see instructions in generated project)
   - Review and customize content
   - Test and deploy

## Configuration

### Global Defaults (`default-config.json`)

```json
{
  "company_name": "Your Company",
  "primary_mobile_numbers": ["+911234567890"],
  "social_links": {
    "facebook": "https://facebook.com/yourpage",
    "instagram": "https://instagram.com/yourpage"
  },
  "default_contact_cta_text": "Book a Site Visit",
  "default_brochure_cta_text": "Download Brochure",
  "whatsapp_pre_filled_message": "Hello, I am interested..."
}
```

## Features

- 🎨 **Consistent Design**: All pages use the same proven design patterns
- ⚡ **Fast Generation**: Create a complete landing page in seconds
- 🔧 **Customizable**: Override defaults per-project when needed
- 📱 **Responsive**: Mobile-first, fully responsive design
- ♿ **Accessible**: WCAG compliant, keyboard navigable
- 🚀 **Performance**: Optimized for speed and SEO
- 📊 **Trackable**: Built-in event tracking for analytics

## Template System

The template system uses token replacement:

- `{{PROJECT_NAME}}` → Replaced with actual project name
- `{{COMPANY_NAME}}` → Replaced with company from config
- `{{MOBILE_NUMBER_1}}` → Replaced with first mobile number
- And more...

See `USAGE.md` for complete list of tokens.

## Generated Project Includes

- ✅ Complete HTML structure (all sections)
- ✅ Responsive CSS (BEM methodology)
- ✅ Interactive JavaScript (modals, forms, lightbox)
- ✅ Folder structure for all assets
- ✅ Placeholder files for assets
- ✅ README with instructions
- ✅ Design decisions documentation
- ✅ Generation report

## Usage in Cursor AI

Simply say:
```
Generate landing page for <PROJECT NAME>
URL: <PROJECT_URL>
Use global defaults.
```

The AI will automatically use this template engine to create your landing page.

## Customization

### Modify Templates

Edit files in `_global-templates/`:
- `base-index.html` - Change page structure
- `base-style.css` - Modify styling
- `base-main.js` - Update functionality

### Override Defaults

Pass overrides when generating:
```javascript
generateProject("Project", "https://url.com", {
    default_contact_cta_text: "Custom CTA"
});
```

## Next Steps

1. Read `USAGE.md` for detailed usage instructions
2. Configure `default-config.json` with your details
3. Generate your first project
4. Customize templates as needed for your brand

## Support

- Check `USAGE.md` for detailed instructions
- Review generated `generation-report.json` for issues
- Check template files for customization options

---

**Ready to generate unlimited landing pages!** 🚀

