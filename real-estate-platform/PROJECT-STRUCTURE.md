# Complete Project Structure

## 📁 Folder Structure

```
real-estate-platform/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with metadata
│   ├── page.tsx                 # Homepage
│   ├── projects/                # Project pages
│   │   └── [slug]/
│   │       └── page.tsx         # Dynamic project page
│   └── not-found.tsx            # 404 page (to be created)
│
├── components/                   # Reusable UI components
│   ├── .gitkeep
│   ├── ProjectCard.tsx          # (to be created)
│   ├── ProjectFilters.tsx      # (to be created)
│   ├── SearchBar.tsx           # (to be created)
│   ├── LeadForm.tsx            # (to be created)
│   └── ...                     # More components
│
├── lib/                         # Utility functions
│   ├── projects.ts             # ✅ Project data utilities
│   └── utils.ts                # ✅ General utilities
│
├── config/                      # Configuration files
│   └── projectConfigs.json     # ✅ Central project data repository
│
├── hooks/                       # Custom React hooks
│   ├── .gitkeep
│   ├── useProjects.ts         # (to be created)
│   ├── useFilters.ts           # (to be created)
│   └── ...                     # More hooks
│
├── types/                       # TypeScript type definitions
│   └── index.ts                # ✅ Complete type definitions
│
├── styles/                      # Global styles
│   └── globals.css             # ✅ Global CSS with Tailwind
│
├── public/                      # Static assets
│   ├── .gitkeep
│   ├── images/                 # Project images
│   ├── fonts/                  # Custom fonts
│   └── ...                     # Other static files
│
├── .env.example                 # ✅ Environment variables template
├── .gitignore                   # ✅ Git ignore file
├── package.json                 # ✅ Dependencies
├── tsconfig.json                # ✅ TypeScript configuration
├── next.config.js               # ✅ Next.js configuration
├── tailwind.config.js           # ✅ Tailwind CSS configuration
├── postcss.config.js            # ✅ PostCSS configuration
├── README.md                     # ✅ Project documentation
└── PROJECT-STRUCTURE.md         # This file
```

## 📄 Key Files

### Configuration Files
- **`config/projectConfigs.json`**: Central repository for all project data
  - Contains project template with all required fields
  - Includes detailed comments and instructions
  - Supports any builder, property type, and location

### Type Definitions
- **`types/index.ts`**: Complete TypeScript type definitions
  - `PropertyProject`: Main project model
  - `PropertyType`: Enum for property types
  - `PropertyConfiguration`: Enum for configurations
  - `Location`: Location data structure
  - `Amenities`: Amenities structure
  - `DeveloperProfile`: Developer information
  - `LeadFormData`: Lead capture form
  - `BlogPost`: Blog content structure
  - And many more...

### Utility Functions
- **`lib/projects.ts`**: Project data management
  - `getAllProjects()`: Get all projects
  - `getProjectById(id)`: Get project by ID
  - `getProjectBySlug(slug)`: Get project by slug
  - `getProjectsByPropertyType(type)`: Filter by type
  - `getProjectsByCity(city)`: Filter by city
  - `filterProjects(filters)`: Advanced filtering
  - `searchProjects(query)`: Full-text search
  - And more...

- **`lib/utils.ts`**: General utilities
  - `formatPrice()`: Format price display
  - `formatCurrency()`: Format currency
  - `formatArea()`: Format area
  - `generateSlug()`: Generate URL slugs
  - `calculateDistance()`: Calculate distance between coordinates
  - And more...

### Next.js App
- **`app/layout.tsx`**: Root layout with metadata
- **`app/page.tsx`**: Homepage with featured projects
- **`app/projects/[slug]/page.tsx`**: Dynamic project pages

## 🎯 Data Model

The platform uses a JSON-based configuration file (`config/projectConfigs.json`) that supports:

### Property Types
- Villa
- Apartment
- Plot
- Commercial
- Secondary Home
- Gated Community
- Penthouse
- Studio
- Townhouse
- Farmhouse

### Configurations
- Studio
- 1BHK, 2BHK, 3BHK, 4BHK, 5BHK, 6+BHK
- Commercial (Small, Medium, Large)
- Plot (Small, Medium, Large)

### Location Data
- City, State, Locality
- Full address
- Coordinates (latitude, longitude)
- Connectivity data (metro, airport, schools, hospitals, etc.)
- SEO fields

### Developer Information
- Basic info (name, logo, description)
- RERA registration details
- Previous projects
- Awards and certifications
- Social media links
- Ratings and reviews

### Pricing
- Fixed price
- Price range
- Per sq.ft pricing
- On request
- Payment plans
- Home loan information

### Amenities
- Basic amenities (pool, gym, clubhouse, etc.)
- Premium amenities (spa, tennis court, etc.)
- Smart home features
- Eco-friendly features
- Custom amenities

## 🔧 Environment Variables

See `env.example` for complete list. Key variables:

- `NEXT_PUBLIC_APP_URL`: Application URL
- `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY`: Google Maps API key
- `DATABASE_TYPE`: Database type (json, postgresql, mongodb, etc.)
- `EMAIL_SERVICE`: Email service provider
- `STORAGE_PROVIDER`: File storage provider

## 📊 Type System

All types are defined in `types/index.ts`:

```typescript
// Enums
PropertyType
PropertyConfiguration
PropertyStatus
PriceType
BlogCategory

// Interfaces
PropertyProject
Location
Coordinates
ConnectivityData
Amenities
PriceDetails
PaymentPlan
PropertyConfigurationDetails
DeveloperProfile
RERAInfo
PreviousProject
ProjectImages
ProjectSpecifications
LeadFormData
BlogPost
ProjectFilters
SearchQuery
SearchResults
```

## 🚀 Getting Started

1. **Install dependencies**: `npm install`
2. **Configure environment**: Copy `env.example` to `.env.local`
3. **Add projects**: Edit `config/projectConfigs.json`
4. **Run development**: `npm run dev`
5. **Build**: `npm run build`

## 📝 Next Steps

1. Create UI components in `components/`
2. Create custom hooks in `hooks/`
3. Add project images to `public/images/`
4. Implement search and filter UI
5. Create lead capture forms
6. Add blog functionality
7. Implement admin dashboard

---

**This structure is designed to be scalable, maintainable, and easy to extend for any real estate project in India.**

