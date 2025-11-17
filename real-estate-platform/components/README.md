# Component Library
## Reusable React Components for Real Estate Platform

Complete library of 10 highly configurable, generic React components for the real estate platform.

---

## 📦 Components Overview

### 1. PropertyCard
**Location:** `components/PropertyCard/`

A highly configurable card component for displaying property/project information.

**Features:**
- Multiple sizes (small, medium, large)
- Grid and list layouts
- Hover effects and quick actions
- Quick view, compare, and favorite buttons
- Price, status, and RERA badges
- Responsive design

**Props:**
- `projectData` - Project data object
- `size` - 'small' | 'medium' | 'large'
- `layout` - 'grid' | 'list'
- `showQuickView`, `showCompare`, `showFavorite` - Boolean flags
- `onQuickView`, `onCompare`, `onFavorite` - Event handlers

---

### 2. AmenitiesGrid
**Location:** `components/AmenitiesGrid/`

Displays a grid of amenities with icons and labels.

**Features:**
- Responsive column configuration
- Customizable icons and colors
- Shows only available amenities
- Click handlers for each amenity
- Multiple icon color themes

**Props:**
- `amenities` - Amenities object
- `columns` - Responsive column config
- `showIcons` - Show/hide icons
- `iconColor` - Color theme
- `customIcons` - Custom icon mapping
- `maxItems` - Limit displayed items

---

### 3. LocationCard
**Location:** `components/LocationCard/`

Displays location information including advantages, nearby landmarks, and connectivity.

**Features:**
- Complete address display
- Location highlights
- Connectivity data (metro, airport, etc.)
- Nearby places with distances
- Map integration
- Category-based icons

**Props:**
- `locationData` - Location object
- `highlights` - Array of location advantages
- `nearbyPlaces` - Array of nearby places
- `showMapLink` - Show map button
- `showConnectivity` - Show connectivity data

---

### 4. ImageGallery
**Location:** `components/ImageGallery/`

Gallery component with lightbox, thumbnails, and zoom functionality.

**Features:**
- Lightbox with full-screen view
- Thumbnail navigation
- Zoom in/out controls
- Previous/next navigation
- Autoplay slideshow
- Lazy loading
- Image counter

**Props:**
- `images` - Array of image URLs
- `thumbnails` - Show thumbnails
- `zoomEnabled` - Enable zoom
- `showCounter` - Show image counter
- `autoplay` - Auto-play slideshow
- `autoplayInterval` - Autoplay interval

---

### 5. LeadForm
**Location:** `components/LeadForm/`

Configurable lead capture form for any page.

**Features:**
- Quick and detailed form types
- Full validation
- Property type selection
- Investment type (NRI/HNI)
- Inquiry type selection
- Mobile-friendly

**Props:**
- `formType` - 'quick' | 'detailed'
- `projectId` - Optional project ID
- `onSubmit` - Submit handler
- `showPropertyType` - Show property type field
- `showInvestmentType` - Show investment type
- `initialValues` - Pre-filled values

---

### 6. EMICalculator
**Location:** `components/EMICalculator/`

Interactive EMI calculator for home loans.

**Features:**
- Real-time calculation
- Adjustable sliders
- Price range configuration
- Down payment percentage
- Interest rate adjustment
- Loan tenure selection
- Payment breakdown

**Props:**
- `defaultPrice` - Default property price
- `priceRange` - Min/max price range
- `defaultDownPayment` - Default down payment %
- `defaultInterestRate` - Default interest rate
- `defaultTenure` - Default loan tenure
- `onCalculationChange` - Calculation change handler

---

### 7. FilterPanel
**Location:** `components/FilterPanel/`

Generic filter panel for filtering project lists.

**Features:**
- Property type filters
- Property status filters
- Configuration filters
- Price range filter
- Area range filter
- RERA approved filter
- Ready to move filter
- Collapsible on mobile

**Props:**
- `filters` - Current filter state
- `onFilterChange` - Filter change handler
- `showReset` - Show reset button
- `collapsible` - Collapsible on mobile

---

### 8. ComparisonTable
**Location:** `components/ComparisonTable/`

Side-by-side comparison table for multiple projects.

**Features:**
- Compare multiple projects
- Customizable comparison fields
- Remove project functionality
- Responsive table design
- Default and custom fields

**Props:**
- `projects` - Array of projects to compare
- `fields` - Fields to compare
- `showRemove` - Show remove button
- `onRemoveProject` - Remove handler

---

### 9. TestimonialCarousel
**Location:** `components/TestimonialCarousel/`

Carousel component for displaying testimonials/reviews.

**Features:**
- Autoplay slideshow
- Navigation arrows
- Indicator dots
- Star ratings
- Author information
- Project association
- Responsive design

**Props:**
- `testimonials` - Array of testimonials
- `autoplay` - Enable autoplay
- `autoplayInterval` - Autoplay interval
- `showIndicators` - Show indicator dots
- `showArrows` - Show navigation arrows

---

### 10. WhyChooseSection
**Location:** `components/WhyChooseSection/`

Generic benefit card layout for "Why Choose" sections.

**Features:**
- Customizable benefits
- Icon support
- Multiple column layouts
- Icon color themes
- Hover effects
- Responsive grid

**Props:**
- `benefits` - Array of benefits
- `title` - Section title
- `columns` - Responsive column config
- `iconColor` - Icon color theme

---

## 🎨 Styling

All components use:
- **CSS Modules** for scoped styling
- **Tailwind CSS** utility classes
- **Mobile-first** responsive design
- **Customizable** via props and CSS variables

## 📱 Responsive Design

All components are fully responsive:
- Mobile-first approach
- Breakpoints: 768px (tablet), 1024px (desktop)
- Touch-friendly interactions
- Optimized for all screen sizes

## 🔧 TypeScript Support

All components include:
- Complete TypeScript interfaces
- Type-safe props
- JSDoc comments
- IntelliSense support

## 📚 Usage Examples

### PropertyCard
```tsx
import PropertyCard from '@/components/PropertyCard';

<PropertyCard
  projectData={project}
  size="medium"
  layout="grid"
  onQuickView={(id) => handleQuickView(id)}
/>
```

### AmenitiesGrid
```tsx
import AmenitiesGrid from '@/components/AmenitiesGrid';

<AmenitiesGrid
  amenities={project.amenities}
  columns={{ mobile: 2, tablet: 3, desktop: 4 }}
  iconColor="blue"
/>
```

### LeadForm
```tsx
import LeadForm from '@/components/LeadForm';

<LeadForm
  formType="detailed"
  projectId="project-123"
  onSubmit={(data) => handleSubmit(data)}
/>
```

### EMICalculator
```tsx
import EMICalculator from '@/components/EMICalculator';

<EMICalculator
  defaultPrice={5000000}
  priceRange={{ min: 1000000, max: 20000000 }}
/>
```

---

## 🚀 Getting Started

1. **Import the component:**
   ```tsx
   import ComponentName from '@/components/ComponentName';
   ```

2. **Use in your page:**
   ```tsx
   <ComponentName
     prop1={value1}
     prop2={value2}
     // ... other props
   />
   ```

3. **Customize styling:**
   - Use `className` prop for custom classes
   - Override CSS variables
   - Modify component.module.css files

---

## ✨ Features

- ✅ **Fully Generic** - Works with any project data
- ✅ **Highly Configurable** - Extensive prop options
- ✅ **Type-Safe** - Complete TypeScript support
- ✅ **Responsive** - Mobile-first design
- ✅ **Accessible** - ARIA labels and semantic HTML
- ✅ **Performant** - Optimized rendering
- ✅ **Well-Documented** - JSDoc comments
- ✅ **Reusable** - Use anywhere in the platform

---

## 📝 Notes

- All components are client components (`'use client'`)
- Components use Next.js Image component for optimization
- All components support custom className for styling
- Event handlers are optional and can be omitted
- Default values are provided for all optional props

---

**All 10 components are ready to use!** 🎉

