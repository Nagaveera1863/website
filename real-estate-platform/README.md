# Real Estate Property Listing Platform

A scalable, generic real estate property listing platform built with Next.js that works for ANY builder, ANY property type, and ANY location in India.

## 🚀 Features

- **Generic & Scalable**: Works for any builder, property type, and location
- **Type-Safe**: Full TypeScript support with comprehensive type definitions
- **SEO Optimized**: Built with Next.js App Router for optimal SEO
- **Flexible Data Model**: JSON-based configuration for easy project management
- **Comprehensive Filtering**: Advanced search and filter capabilities
- **Developer-Friendly**: Well-structured codebase with clear separation of concerns

## 📁 Project Structure

```
real-estate-platform/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Homepage
│   └── projects/          # Project pages
├── components/             # Reusable UI components
├── lib/                   # Utility functions
│   ├── projects.ts        # Project data utilities
│   └── utils.ts           # General utilities
├── config/                # Configuration files
│   └── projectConfigs.json # Central project data repository
├── hooks/                 # Custom React hooks
├── types/                 # TypeScript type definitions
│   └── index.ts          # All type definitions
├── styles/                # Global styles
│   └── globals.css       # Global CSS
└── public/                # Static assets
```

## 🛠️ Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   ```bash
   cp env.example .env.local
   # Edit .env.local with your configuration
   ```

3. **Add Project Data**
   - Edit `config/projectConfigs.json`
   - Add your projects following the template structure

4. **Run Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   npm start
   ```

## 📊 Data Model

All project data is stored in `config/projectConfigs.json`. The structure supports:

- **Property Types**: Villa, Apartment, Plot, Commercial, etc.
- **Configurations**: 1BHK, 2BHK, 3BHK, 4BHK, 5BHK, etc.
- **Location Data**: City, Locality, Coordinates, Connectivity
- **Developer Information**: RERA details, Previous projects, Ratings
- **Pricing**: Fixed, Range, Per sq.ft, On Request
- **Amenities**: Comprehensive amenity list
- **Media**: Images, Videos, Virtual Tours

## 🔧 TypeScript Types

Complete type definitions are available in `types/index.ts`:

- `PropertyProject` - Main project model
- `PropertyType` - Property type enum
- `PropertyConfiguration` - Configuration enum
- `Location` - Location data structure
- `Amenities` - Amenities structure
- `DeveloperProfile` - Developer information
- `LeadFormData` - Lead capture form
- `BlogPost` - Blog content structure

## 📚 Utility Functions

### Project Utilities (`lib/projects.ts`)

- `getAllProjects()` - Get all projects
- `getProjectById(id)` - Get project by ID
- `getProjectBySlug(slug)` - Get project by slug
- `getProjectsByPropertyType(type)` - Filter by property type
- `getProjectsByCity(city)` - Filter by city
- `getProjectsByLocation(locality, city?)` - Filter by location
- `filterProjects(filters)` - Advanced filtering
- `searchProjects(query)` - Full-text search with filters
- `getFeaturedProjects(limit?)` - Get featured projects
- `getRelatedProjects(projectId, limit)` - Get related projects

### General Utilities (`lib/utils.ts`)

- `formatPrice(price)` - Format price for display
- `formatCurrency(amount, currency)` - Format currency
- `formatArea(area, unit)` - Format area
- `generateSlug(text)` - Generate URL-friendly slug
- `truncate(text, length)` - Truncate text
- `formatDate(date, format)` - Format dates
- `calculateDistance(lat1, lon1, lat2, lon2)` - Calculate distance
- `isValidEmail(email)` - Validate email
- `isValidPhone(phone)` - Validate phone number

## 🎯 Adding a New Project

1. Open `config/projectConfigs.json`
2. Copy the project template
3. Fill in all required fields:
   - Basic information (id, name, slug, description)
   - Property details (type, status, configurations)
   - Location (city, locality, coordinates)
   - Developer information
   - Pricing details
   - Amenities
   - Images
4. Add to the `projects` array
5. The project will automatically appear on the website

## 🔍 Search & Filter

The platform supports comprehensive search and filtering:

- **Text Search**: Search by project name, description, location
- **Property Type**: Filter by villa, apartment, plot, etc.
- **Location**: Filter by city, locality, state
- **Configuration**: Filter by 1BHK, 2BHK, 3BHK, etc.
- **Price Range**: Filter by minimum and maximum price
- **Area Range**: Filter by minimum and maximum area
- **Status**: Filter by under construction, ready to move, etc.
- **RERA Approved**: Filter RERA approved projects
- **Developer**: Filter by developer

## 📱 Features

- ✅ Responsive design
- ✅ SEO optimized
- ✅ Type-safe with TypeScript
- ✅ Easy project management via JSON
- ✅ Advanced search and filtering
- ✅ Related projects suggestions
- ✅ Developer profiles
- ✅ Location-based search
- ✅ Price and area filtering

## 🚧 Roadmap

- [ ] Admin dashboard for project management
- [ ] Lead management system
- [ ] Email notifications
- [ ] WhatsApp integration
- [ ] Virtual tour integration
- [ ] Comparison tool
- [ ] Blog system
- [ ] User favorites
- [ ] Advanced analytics
- [ ] Multi-language support

## 📄 License

This project is open source and available for use.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using Next.js and TypeScript

