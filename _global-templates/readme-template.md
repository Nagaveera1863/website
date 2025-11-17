# {{PROJECT_NAME}} - Landing Page

## Overview

This is a production-ready, high-converting landing page for **{{PROJECT_NAME}}**, developed by **{{COMPANY_NAME}}**.

## Project Structure

```
{{PROJECT_NAME}}/
├── index.html          # Main HTML file
├── css/
│   └── style.css      # Main stylesheet
├── js/
│   └── main.js        # Main JavaScript file
├── assets/
│   ├── hero/          # Hero section images
│   ├── about/         # About section images
│   ├── amenities/     # Amenities icons/images
│   ├── gallery/       # Gallery images
│   ├── floor-plans/   # Floor plan images
│   ├── master-plan/   # Master plan images
│   ├── pricing/       # Pricing-related images
│   ├── brochure/      # Brochure PDF
│   ├── icons/         # Icon files
│   ├── logos/         # Logo files
│   └── videos/        # Video files
├── data/              # Data files (if any)
├── README.md          # This file
└── design-decisions.md # Design decisions documentation
```

## Quick Start

1. Open `index.html` in a web browser
2. For local development, use a local server (e.g., `python -m http.server` or `npx serve`)

## Configuration

### Updating Contact Information

Edit the following in `index.html`:
- Mobile numbers: Search for `{{MOBILE_NUMBER_1}}` and `{{MOBILE_NUMBER_2}}`
- Social media links: Search for `{{FB_PAGE_URL}}` and `{{INSTA_PAGE_URL}}`

### Updating CTA Text

- Contact CTA: Search for `{{DEFAULT_CONTACT_CTA_TEXT}}`
- Brochure CTA: Search for `{{DEFAULT_BROCHURE_CTA_TEXT}}`

### Replacing Images

1. **Hero Images**: Replace files in `assets/hero/` folder
   - Update image paths in `index.html` if filenames change

2. **Gallery Images**: Replace files in `assets/gallery/` folder
   - Images are auto-loaded, but ensure filenames follow the pattern `gallery-XX.jpg`

3. **Amenities Icons**: Replace files in `assets/icons/` folder
   - Update icon paths in `index.html` or JavaScript if needed

4. **Floor Plans**: Replace files in `assets/floor-plans/` folder
   - Ensure filenames match: `fp-type1.png`, `fp-type2.png`, `fp-type3.png`

5. **Master Plan**: Replace `assets/master-plan/master-plan.png`

6. **Brochure**: Replace `assets/brochure/brochure.pdf`

7. **Logos**: Replace files in `assets/logos/` folder
   - Main logo: `logo.png`
   - Favicon: `favicon.png`
   - OG Image: `og-image.jpg`

## Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Smooth scrolling navigation
- ✅ Image lightbox gallery
- ✅ Tabbed floor plans
- ✅ Contact forms with strict mobile number validation
- ✅ WhatsApp integration
- ✅ Social media links
- ✅ Lazy loading images
- ✅ Accessible modals
- ✅ SEO optimized
- ✅ Performance optimized

## Form Validation

All forms include **advanced mobile number validation** with fraud detection:

- ✅ **Brochure Download Form** - Advanced validation with country code
- ✅ **Floor Plans Request Form** - Advanced validation with country code
- ✅ **Contact Form** - Advanced validation with country code
- ✅ **Contact Modal Form** - Advanced validation with country code

### Advanced Mobile Validation Features

#### 1. Real-Time Validation (Green/Red Borders)
- **Green border** (`valid-input`) - Valid mobile number
- **Red border** (`invalid-input`) - Invalid mobile number
- Visual feedback as user types

#### 2. Auto-Formatting
- Automatically formats as user types: `XXX XXX XXXX`
- Example: `9036639090` → `903 663 9090`
- Formatting removed on submit (pure digits sent)

#### 3. Country Code Selector
- Default: **🇮🇳 +91** (India)
- Options: **🇦🇪 +971** (UAE), **🇺🇸 +1** (USA)
- Validation rules adapt based on selected country code

#### 4. Advanced Fraud Detection
Blocks suspicious patterns:
- **Repeated digits**: `0000000000`, `1111111111`
- **Sequences**: `1234567890`, `9876543210`
- **Palindromes**: `912221219`
- **Alternating patterns**: `9191919191`
- **Bot patterns**: Numbers starting with `7000`, `8000`, `9000`, `6666`
- **Too-fast submissions**: Blocks if submitted < 2 seconds after page load
- **Browser automation**: Blocks HeadlessChrome, Puppeteer, Selenium, etc.

#### 5. Mobile Number Validation Rules

**For India (+91):**
- Must be exactly **10 digits**
- Must start with **6, 7, 8, or 9**
- Only digits allowed (spaces, dashes automatically removed)
- Real-time validation with inline error messages
- Automatic formatting and cleaning

**For Other Countries:**
- Must be **10-12 digits**
- Basic validation with fraud detection
- Formatting support

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Performance

### Lighthouse Testing

Run Lighthouse audit manually:

1. Open Chrome DevTools (F12)
2. Go to "Lighthouse" tab
3. Select categories (Performance, Accessibility, Best Practices, SEO)
4. Click "Generate report"

### Optimization Checklist

- [ ] Images optimized (WebP format with fallbacks)
- [ ] CSS minified for production
- [ ] JavaScript minified for production
- [ ] Lazy loading enabled for below-fold images
- [ ] Fonts preloaded
- [ ] Critical CSS inlined (if needed)

## Customization

### Colors

Edit CSS variables in `css/style.css`:

```css
:root {
    --color-primary: #1a4d3a;
    --color-secondary: #d4af37;
    /* ... */
}
```

### Fonts

Update font imports in `index.html` and CSS variables in `css/style.css`.

### Sections

All sections are modular and can be easily modified or removed in `index.html`.

## Event Tracking

The page includes Google Tag Manager / Google Analytics event tracking. Events are automatically tracked for:

- CTA clicks
- Form submissions
- Modal opens
- Navigation clicks
- Gallery interactions

## Support

For questions or issues, contact:
- **{{COMPANY_NAME}}**
- Mobile: {{MOBILE_NUMBER_1}} / {{MOBILE_NUMBER_2}}
- Facebook: {{FB_PAGE_URL}}
- Instagram: {{INSTA_PAGE_URL}}

## License

© 2024 {{COMPANY_NAME}}. All rights reserved.

