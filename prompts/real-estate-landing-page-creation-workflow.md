# Real Estate Landing Page Creation Workflow

## Complete Production-Ready Landing Page Project Prompt

This prompt is designed to guide the creation of a complete, production-ready, high-converting landing page project for a real estate project.

---

## Input Variables

The following inputs will be provided:

```
PROJECT_NAME =
PROJECT_URL =
MOBILE_NUMBER_1 =
MOBILE_NUMBER_2 =
FB_PAGE_URL =
INSTA_PAGE_URL =
```

---

## Phase Structure

Follow the phases EXACTLY in order. Do not skip or merge phases. Always wait for approval after each phase.

---

## PHASE 0 — CONFIRM INPUTS

1. Repeat back the inputs I provide (Project name, project URL, mobile numbers, FB URL, Instagram URL).
2. Ask me "Should I begin Phase A?"

**Stop here until I say YES.**

---

## PHASE A — RESEARCH (MANDATORY)

When I say YES, begin Phase A:

### A1. Research **20+ high-performing landing pages** across industries:

- Real estate
- SaaS
- e-commerce
- luxury brands
- D2C

### A2. Use these authorities as your SOURCE STARTERS:

- Unbounce (best landing pages)
- HubSpot landing page gallery
- Landingfolio
- Proven Partners (real estate frameworks)
- Landing.gallery

### A3. For **each of the 20+ landing pages**, provide:

- URL
- 1–2 sentence summary of the impactful pattern(s)
- Why these patterns should be adapted for PROJECT_NAME

### A4. From the 20+ samples, extract **Top 12 Conversion Patterns**:

Examples:
- Strong hero with CTA above fold
- 2-field lead form (Name + Mobile)
- Trust badges near CTA
- Video-hero fallback to image
- Tabbed floor plans
- Sticky mobile CTA
- Structured storytelling layout
- Multi-section persuasive flow
- Lightbox gallery

For each pattern include the URL that inspired it.

### A5. Produce a **1-page Phase A Audit Summary (Markdown)** containing:

- List of 20+ pages studied (URLs + notes)
- The top 12 patterns
- Anti-patterns to avoid
- Accessibility checklist
- Performance checklist

**STOP here and ask:**

"Do you approve Phase A? Should I begin Phase B?"

---

## PHASE B — PROJECT SETUP (After approval)

When I approve Phase A, begin Phase B.

### B1. Create the complete folder structure:

```
C:\Work-dir\NVG-WEBSITE\RealEstate-Builder-Portal\<PROJECT_NAME_FOLDER>
    /index.html
    /css/style.css
    /js/main.js
    /assets
        /hero
        /about
        /amenities
        /gallery
        /floor-plans
        /master-plan
        /pricing
        /brochure
        /icons
        /logos
        /videos
    /data
    README.md
    design-decisions.md
```

### B2. Create placeholder files inside each folder:

- hero-1.jpg.placeholder
- gallery-01.jpg.placeholder
- fp-type1.png.placeholder
- master-plan.png.placeholder
- brochure.pdf.placeholder
- icons/icon-1.svg.placeholder
- etc.

**STOP and ask:**

"Project structure created. Should I begin Phase C?"

---

## PHASE C — DOWNLOAD ASSETS FROM INTERNET

When approved, begin Phase C:

### C1. Using PROJECT_NAME + PROJECT_URL, automatically download from the internet:

- Hero images
- Gallery images
- Amenities icons
- Floor plans (PDF → convert to PNG)
- Master plan PDF / images
- Brochure PDF
- Logos

### C2. Save them into correct folders under /assets.

### C3. Generate WebP versions + fallback PNG/JPG.

### C4. Lazy-load and responsive srcset support.

**STOP and ask:**

"Assets are ready. Should I begin Phase D?"

---

## PHASE D — LANDING PAGE DEVELOPMENT

After approval:

Build a full, modern, high-converting landing page using **all research patterns** and **best-practice structure**:

### D1. HERO SECTION

- Full-screen hero image/video
- Strong headline + subheadline
- CTA visible above fold
- Floating sticky mobile CTA
- Auto-load downloaded hero images

### D2. PROJECT HIGHLIGHTS / KEY BENEFITS

- Cards with icons
- Land area, open space %, units, certifications, amenities count

### D3. ABOUT SECTION

- Two-column layout with image + text

### D4. AMENITIES SECTION

- Auto-populate icons
- Responsive grid

### D5. GALLERY SECTION

- Lightbox + lazy loading
- Masonry or grid layout

### D6. FLOOR PLANS

- Tabbed (Type 1, Type 2, Type 3)
- 3 preview images per type (First, Second, Ground)
- Right-side info card
- "Get Floor Plans" CTA → modal

### D7. MASTER PLAN

- Zoomable / enlargeable image

### D8. PRICING

- Price card or CTA
- Pricing sheet (download PDF)

### D9. BROCHURE DOWNLOAD

- 2-field form (Name + Mobile)
- Success state + brochure link

### D10. CONTACT / SITE VISIT

- Form (Name + Mobile)
- WhatsApp CTA using MOBILE_NUMBER_1
- Social icons linking to FB_PAGE_URL + INSTA_PAGE_URL

### D11. FOOTER

- Clean layout, links, social icons

---

## PHASE E — TECH, UX, & PERFORMANCE RULES

Implement:

- BEM CSS structure
- Pixel-perfect responsive design
- Lazy-load for all below-fold images
- WebP + fallback JPG/PNG
- Smooth scrolling
- Accessible modals (focus trap, escape close)
- Keyboard-accessible tab sections
- Proper heading hierarchy
- High contrast ratios
- Defer non-essential JS
- Bundle optimizable CSS/JS
- Add event tracking:

```javascript
window.dataLayer = window.dataLayer || [];

function trackEvent(action,label){
  dataLayer.push({event:'interaction',action,label,project:'PROJECT_NAME'});
}
```

---

## PHASE F — FINAL DELIVERABLES

Provide:

1. Final index.html (complete)
2. style.css
3. main.js
4. All downloaded assets with final paths
5. README.md including:
   - How to replace images
   - How to update CTA numbers
   - How to update social links
   - How to run Lighthouse manually
6. design-decisions.md:
   - Map each of the 12 patterns to implementation
7. Test Plan:
   - Desktop/tablet/mobile checks
   - Keyboard navigation test
   - Modal test
   - Lighthouse test
   - Console error test

---

## BEGIN

When I provide the inputs, confirm them and ask:

"Should I begin Phase A?"

Then follow the phases EXACTLY in order.

