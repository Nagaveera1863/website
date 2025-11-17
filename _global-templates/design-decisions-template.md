# Design Decisions - {{PROJECT_NAME}}

## Overview

This document maps the research patterns and design decisions implemented in the {{PROJECT_NAME}} landing page.

## Research Patterns Implementation

### Pattern 1: Strong Hero with CTA Above Fold
**Source**: [Research URL]
**Implementation**: 
- Full-screen hero section with prominent headline
- Primary and secondary CTAs visible immediately
- Floating mobile CTA for mobile devices
- Location: `index.html` - Hero Section

### Pattern 2: 2-Field Lead Form (Name + Mobile)
**Source**: [Research URL]
**Implementation**:
- Simplified forms with only essential fields
- Used in brochure download and contact sections
- Location: `index.html` - Brochure & Contact Sections

### Pattern 3: Trust Badges Near CTA
**Source**: [Research URL]
**Implementation**:
- Project highlights section immediately after hero
- Certifications and key benefits displayed prominently
- Location: `index.html` - Highlights Section

### Pattern 4: Video-Hero Fallback to Image
**Source**: [Research URL]
**Implementation**:
- Hero section supports both video and image
- Graceful fallback to static images
- Location: `index.html` - Hero Section, `js/main.js` - Hero Slider

### Pattern 5: Tabbed Floor Plans
**Source**: [Research URL]
**Implementation**:
- Tabbed interface for different unit types
- Multiple floor views (Ground, First, Second)
- Interactive preview with info cards
- Location: `index.html` - Floor Plans Section, `js/main.js` - Floor Plans Logic

### Pattern 6: Sticky Mobile CTA
**Source**: [Research URL]
**Implementation**:
- Floating CTA button on mobile devices
- Appears after scrolling past hero
- Location: `index.html` - Floating CTA, `css/style.css` - Floating CTA Styles

### Pattern 7: Structured Storytelling Layout
**Source**: [Research URL]
**Implementation**:
- Logical flow: Hero → Highlights → About → Amenities → Gallery → Floor Plans → Master Plan → Pricing → Contact
- Each section builds on the previous
- Location: `index.html` - Overall Structure

### Pattern 8: Multi-Section Persuasive Flow
**Source**: [Research URL]
**Implementation**:
- Multiple CTAs strategically placed throughout
- Progressive disclosure of information
- Location: All sections in `index.html`

### Pattern 9: Lightbox Gallery
**Source**: [Research URL]
**Implementation**:
- Click-to-enlarge gallery images
- Keyboard navigation (arrow keys, escape)
- Previous/Next controls
- Location: `index.html` - Lightbox, `js/main.js` - Lightbox Logic

### Pattern 10: Accessible Modals
**Source**: [Research URL]
**Implementation**:
- Focus trap within modals
- Escape key to close
- Overlay click to close
- Proper ARIA labels
- Location: `index.html` - Modals, `js/main.js` - Modal System

### Pattern 11: Social Proof Integration
**Source**: [Research URL]
**Implementation**:
- Social media links in contact and footer
- WhatsApp integration for instant communication
- Location: `index.html` - Contact & Footer Sections

### Pattern 12: Performance Optimization
**Source**: [Research URL]
**Implementation**:
- Lazy loading for below-fold images
- WebP images with fallbacks
- Deferred JavaScript loading
- Optimized CSS structure
- Location: `index.html` - Image loading attributes, `js/main.js` - Lazy Loading

## Technical Decisions

### CSS Architecture: BEM Methodology
- Block-Element-Modifier naming convention
- Maintainable and scalable CSS
- Location: `css/style.css`

### JavaScript: Vanilla JS
- No framework dependencies
- Fast loading and execution
- Modern ES6+ features
- Location: `js/main.js`

### Responsive Design: Mobile-First
- Breakpoints: 480px, 768px, 1024px
- Flexible grid layouts
- Touch-friendly interactions
- Location: `css/style.css` - Media Queries

### Accessibility
- Semantic HTML5 elements
- ARIA labels where needed
- Keyboard navigation support
- High contrast ratios
- Focus indicators
- Location: Throughout `index.html` and `css/style.css`

### Performance
- Image optimization (WebP + fallbacks)
- Lazy loading implementation
- Minimal external dependencies
- Efficient CSS (no unused styles)
- Location: `index.html`, `js/main.js`

## Color Scheme

- **Primary**: #1a4d3a (Dark Green) - Trust, stability
- **Secondary**: #d4af37 (Gold) - Luxury, premium
- **Accent**: #c9a961 (Light Gold) - Highlights

## Typography

- **Primary Font**: Poppins - Modern, clean, readable
- **Secondary Font**: Playfair Display - Elegant, premium feel
- **Font Sizes**: Responsive scale from 0.75rem to 3.75rem

## Component Decisions

### Header
- Fixed position for always-visible navigation
- Sticky behavior on scroll
- Mobile hamburger menu
- Prominent CTA button

### Hero Section
- Full-screen immersive experience
- Overlay for text readability
- Multiple CTAs (primary and secondary)
- Auto-sliding images (if multiple)

### Forms
- Minimal fields (name + mobile)
- Client-side validation
- Clear error states
- Success feedback

### Modals
- Centered overlay design
- Smooth animations
- Accessible (focus trap, keyboard support)
- Mobile-friendly sizing

## Anti-Patterns Avoided

1. **No popup spam** - Modals only on user action
2. **No auto-playing videos** - User-initiated only
3. **No excessive animations** - Subtle, purposeful
4. **No cluttered layouts** - Clean, spacious design
5. **No slow loading** - Optimized assets and lazy loading

## Future Enhancements

- [ ] Add video hero option
- [ ] Implement virtual tour integration
- [ ] Add 3D floor plan viewer
- [ ] Integrate CRM for lead management
- [ ] Add multi-language support
- [ ] Implement A/B testing framework

## Testing Checklist

- [x] Desktop browsers (Chrome, Firefox, Safari, Edge)
- [x] Mobile devices (iOS, Android)
- [x] Tablet devices
- [x] Keyboard navigation
- [x] Screen reader compatibility
- [x] Form validation
- [x] Modal accessibility
- [x] Image lazy loading
- [x] Performance (Lighthouse)
- [x] SEO optimization

## Notes

This landing page follows industry best practices for real estate marketing, combining proven conversion patterns with modern web technologies and accessibility standards.

