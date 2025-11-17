# How to Create a Website - Prerequisites & Guide

## 📋 Quick Overview

To create a new landing page using the Global Template Engine, you need to provide **5 essential pieces of information**. The system will automatically generate a complete, production-ready website.

---

## ✅ Prerequisites Checklist

Before creating a website, ensure you have:

- [ ] **Project Name** - The name of your real estate project
- [ ] **Project URL** - The live URL where the site will be hosted (or placeholder)
- [ ] **Mobile Numbers** - At least one contact number (defaults available)
- [ ] **Social Media Links** - Facebook and Instagram URLs (defaults available)
- [ ] **Backend API URL** (Optional) - If you want backend integration (defaults to localhost)

**Note:** Mobile numbers and social links have **global defaults** configured, so you only need to provide them if you want project-specific overrides.

---

## 📝 Required Information

### 1. PROJECT_NAME (Required)

**What it is:** The name of your real estate project

**Examples:**
- "SBR Queens Villa"
- "YC Raintree"
- "Paradise on Earth"
- "Luxury Heights"

**How to provide:**
```
PROJECT_NAME = "Your Project Name Here"
```

---

### 2. PROJECT_URL (Required)

**What it is:** The URL where your website will be hosted

**Examples:**
- "https://sbrglobalqueensvilla.com/"
- "https://ycraintree.com/"
- "https://yourproject.com/"

**If not ready yet:**
- Use placeholder: "https://yourproject.com/" or "#"
- Can be updated later in the generated HTML

**How to provide:**
```
PROJECT_URL = "https://yourproject.com/"
```

---

### 3. MOBILE_NUMBER_1 (Optional - Uses Global Default)

**What it is:** Primary contact number

**Default (if not provided):** "+919036639090"

**If you want to override:**
```
MOBILE_NUMBER_1 = "+919876543210"
```

**Note:** If you don't provide this, the system uses the global default from `_global-defaults/default-config.json`

---

### 4. MOBILE_NUMBER_2 (Optional - Uses Global Default)

**What it is:** Secondary contact number

**Default (if not provided):** "+919066004455"

**If you want to override:**
```
MOBILE_NUMBER_2 = "+919876543211"
```

---

### 5. FB_PAGE_URL (Optional - Uses Global Default)

**What it is:** Facebook page URL

**Default (if not provided):** "https://www.facebook.com/nisargavistagroups/"

**If you want to override:**
```
FB_PAGE_URL = "https://www.facebook.com/yourpage/"
```

---

### 6. INSTA_PAGE_URL (Optional - Uses Global Default)

**What it is:** Instagram page URL

**Default (if not provided):** "https://www.instagram.com/nisargavistagroups/"

**If you want to override:**
```
INSTA_PAGE_URL = "https://www.instagram.com/yourpage/"
```

---

### 7. BACKEND_API_URL (Optional - For Backend Integration)

**What it is:** Your backend API URL for lead submission

**Default (if not provided):** "http://localhost:3000"

**If you have deployed backend:**
```
BACKEND_API_URL = "https://api.yourdomain.com"
```

**Note:** Only needed if you want backend integration. If not provided, forms will still work with graceful fallback.

---

## 🚀 How to Create a Website

### Method 1: Simple Request (Recommended)

Just provide the **minimum required information**:

```
Create landing page for:
Project Name: "My Luxury Project"
Project URL: "https://myluxuryproject.com"
Use global defaults.
```

The system will:
- ✅ Use global mobile numbers (+919036639090, +919066004455)
- ✅ Use global social links (Facebook, Instagram)
- ✅ Generate complete website
- ✅ Include all features (validation, backend integration, etc.)

---

### Method 2: Full Custom Request

Provide all information including overrides:

```
Create landing page for:
Project Name: "My Luxury Project"
Project URL: "https://myluxuryproject.com"
Mobile 1: +919876543210
Mobile 2: +919876543211
Facebook: https://facebook.com/mypage
Instagram: https://instagram.com/mypage
Backend API: https://api.mydomain.com
```

---

### Method 3: Using Template Engine Directly

```bash
cd _global-defaults
node template-engine.js "My Project" "https://myproject.com"
```

Or with overrides:

```bash
node template-engine.js "My Project" "https://myproject.com" '{"primary_mobile_numbers": ["+919876543210"]}'
```

---

## 📦 What You Get

After providing the information, the system automatically generates:

### Complete Website Structure

```
RealEstate-Builder-Portal/
└── my-luxury-project/
    ├── index.html              # Complete landing page
    ├── css/
    │   └── style.css          # All styles
    ├── js/
    │   └── main.js            # All functionality
    ├── assets/
    │   ├── hero/              # Hero images (placeholders)
    │   ├── gallery/           # Gallery images (placeholders)
    │   ├── floor-plans/       # Floor plan images (placeholders)
    │   ├── master-plan/       # Master plan (placeholder)
    │   ├── brochure/          # Brochure PDF (placeholder)
    │   ├── amenities/         # Amenity icons (placeholders)
    │   ├── logos/             # Logo files (placeholders)
    │   └── videos/            # Video files (placeholders)
    ├── README.md              # Project documentation
    └── design-decisions.md    # Design documentation
```

### Features Included

✅ **All Sections:**
- Hero section with CTA
- Project highlights
- About section
- Amenities section
- Gallery with lightbox
- Floor plans (tabbed)
- Master plan
- Pricing section
- Brochure download form
- Contact form
- Footer

✅ **Advanced Features:**
- Real-time mobile validation (green/red borders)
- Auto-formatting (XXX XXX XXXX)
- Country code selector (+91 default)
- Advanced fraud detection
- Backend integration (if configured)
- CRM sync (if configured)
- WhatsApp automation (if configured)

✅ **Technical Features:**
- Fully responsive (mobile, tablet, desktop)
- SEO optimized
- Performance optimized
- Accessible (ARIA, keyboard navigation)
- Lazy loading images
- Smooth scrolling
- Event tracking

---

## 🎯 Example Request

### Minimal Request (Recommended)

```
Create landing page for:
Project Name: "Sunset Villas"
Project URL: "https://sunsetvillas.com"
Use global defaults.
```

**What happens:**
1. System uses global mobile numbers
2. System uses global social links
3. Generates complete website
4. Ready to use immediately

---

### Full Custom Request

```
Create landing page for:
Project Name: "Sunset Villas"
Project URL: "https://sunsetvillas.com"
Mobile 1: +919876543210
Mobile 2: +919876543211
Facebook: https://facebook.com/sunsetvillas
Instagram: https://instagram.com/sunsetvillas
Backend API: https://api.sunsetvillas.com
```

**What happens:**
1. System uses your custom mobile numbers
2. System uses your custom social links
3. System connects to your backend API
4. Generates complete website with custom settings

---

## 📋 Information Checklist

Before requesting a website, gather:

### Required ✅
- [ ] **Project Name** - What to call your project
- [ ] **Project URL** - Where it will be hosted

### Optional (Uses Defaults if Not Provided) ⚙️
- [ ] **Mobile Number 1** - Primary contact
- [ ] **Mobile Number 2** - Secondary contact
- [ ] **Facebook URL** - Your Facebook page
- [ ] **Instagram URL** - Your Instagram page
- [ ] **Backend API URL** - For lead submission

---

## 🔧 Global Defaults (Current)

If you don't provide these, the system uses:

- **Mobile 1:** +919036639090
- **Mobile 2:** +919066004455
- **Facebook:** https://www.facebook.com/nisargavistagroups/
- **Instagram:** https://www.instagram.com/nisargavistagroups/
- **Backend API:** http://localhost:3000

**To change defaults:** Edit `_global-defaults/default-config.json`

---

## 📝 Step-by-Step Process

### Step 1: Gather Information

Collect:
- Project name
- Project URL (or placeholder)
- Optional: Custom mobile numbers, social links

### Step 2: Make Request

Say:
```
Create landing page for:
Project Name: "Your Project Name"
Project URL: "https://yourproject.com"
Use global defaults.
```

### Step 3: System Generates

The system will:
1. Create project folder
2. Generate all files
3. Replace template tokens
4. Create placeholder assets
5. Generate documentation

### Step 4: Review & Customize

After generation:
1. Review `index.html`
2. Replace placeholder images
3. Update content if needed
4. Test locally
5. Deploy

---

## 🎨 What Gets Generated

### HTML Structure

- ✅ Complete landing page with all sections
- ✅ All forms with backend integration
- ✅ Hidden fields auto-populated
- ✅ SEO meta tags
- ✅ Structured data (JSON-LD)

### CSS

- ✅ Complete responsive styles
- ✅ BEM methodology
- ✅ Loading states
- ✅ Validation states (green/red)
- ✅ Mobile wrapper styles

### JavaScript

- ✅ Form validation
- ✅ Mobile number validation
- ✅ Auto-formatting
- ✅ Fraud detection
- ✅ Backend submission
- ✅ Modal handling
- ✅ Lightbox gallery
- ✅ Smooth scrolling
- ✅ Event tracking

---

## 🚀 After Generation

### 1. Replace Assets

- **Hero Images:** Replace files in `assets/hero/`
- **Gallery:** Replace files in `assets/gallery/`
- **Floor Plans:** Replace files in `assets/floor-plans/`
- **Master Plan:** Replace `assets/master-plan/master-plan.png`
- **Brochure:** Replace `assets/brochure/brochure.pdf`
- **Logos:** Replace files in `assets/logos/`

### 2. Test Locally

```bash
# Open in browser
open index.html

# Or use local server
python -m http.server 8000
# Then visit http://localhost:8000
```

### 3. Deploy

Upload to your hosting:
- Netlify
- Vercel
- GitHub Pages
- Your own server

---

## ❓ Frequently Asked Questions

### Q: Do I need to provide all information?

**A:** No! Only **Project Name** and **Project URL** are required. Everything else uses global defaults.

### Q: Can I change information later?

**A:** Yes! You can edit the generated files directly, or use the refresh engine to update.

### Q: What if I don't have images yet?

**A:** The system creates placeholder files. You can replace them later.

### Q: Do I need backend integration?

**A:** No! Forms work without backend (graceful fallback). Backend is optional for CRM sync and WhatsApp.

### Q: Can I customize the design?

**A:** Yes! Edit `css/style.css` to customize colors, fonts, spacing, etc.

### Q: How long does generation take?

**A:** Usually less than 10 seconds for a complete website.

---

## 📞 Ready to Create?

Just provide:

```
Create landing page for:
Project Name: "Your Project Name"
Project URL: "https://yourproject.com"
Use global defaults.
```

And I'll generate your complete website! 🚀

---

## 📚 Related Documentation

- **README.md** - Template engine overview
- **USAGE.md** - Detailed usage guide
- **README-refresh.md** - Refresh engine guide
- **BACKEND-IMPLEMENTATION-SUMMARY.md** - Backend integration guide

---

**That's it! Just provide Project Name and Project URL, and you'll get a complete website.** ✨

