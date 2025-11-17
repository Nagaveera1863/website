/**
 * Property Type Listing Page
 * 
 * Dynamic route that lists all projects of a specific property type.
 * SEO optimized for "villas in Bangalore", "apartments in Bangalore", etc.
 * 
 * @route /property-types/[type]
 */

import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  getProjectsByPropertyType,
  getAllCities,
  filterProjects,
  sortProjects,
} from '@/lib/projects';
import { PropertyType, ProjectFilters } from '@/types';
import PropertyCard from '@/components/PropertyCard';
import FilterPanel from '@/components/FilterPanel';
import { formatPropertyTypeName } from '@/lib/utils';

interface PageProps {
  params: {
    type: string;
  };
  searchParams: {
    city?: string;
    price_min?: string;
    price_max?: string;
    sort?: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const propertyType = params.type as PropertyType;
  const typeName = formatPropertyTypeName(propertyType);
  const cities = getAllCities();
  const cityList = cities.slice(0, 3).join(', ');

  const title = `${typeName} in ${cityList} | Find Best ${typeName} Projects`;
  const description = `Discover premium ${typeName.toLowerCase()} projects in ${cityList}. Browse ${typeName.toLowerCase()} listings with prices, amenities, and location details. RERA approved projects.`;

  return {
    title,
    description,
    keywords: `${typeName.toLowerCase()}, ${typeName.toLowerCase()} in ${cityList}, ${typeName.toLowerCase()} projects, ${typeName.toLowerCase()} for sale`,
    openGraph: {
      title,
      description,
      type: 'website',
    },
  };
}

export default function PropertyTypePage({ params, searchParams }: PageProps) {
  const propertyType = params.type as PropertyType;

  // Validate property type
  if (!Object.values(PropertyType).includes(propertyType)) {
    notFound();
  }

  // Get all projects of this type
  let projects = getProjectsByPropertyType(propertyType);

  // Apply filters from search params
  const filters: ProjectFilters = {
    propertyType: [propertyType],
  };

  if (searchParams.city) {
    filters.city = [searchParams.city];
  }

  if (searchParams.price_min) {
    filters.minPrice = Number(searchParams.price_min);
  }

  if (searchParams.price_max) {
    filters.maxPrice = Number(searchParams.price_max);
  }

  projects = filterProjects(filters);

  // Sort projects
  const sortBy = (searchParams.sort as any) || 'featured';
  projects = sortProjects(projects, sortBy);

  const typeName = formatPropertyTypeName(propertyType);
  const cities = getAllCities();
  const uniqueLocalities = Array.from(
    new Set(projects.map((p) => `${p.location.city}-${p.location.locality}`))
  );

  // Generate schema markup
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `${typeName} Projects`,
    description: `List of ${typeName.toLowerCase()} projects`,
    numberOfItems: projects.length,
    itemListElement: projects.slice(0, 10).map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'ResidentialComplex',
        name: project.name,
        url: `/projects/${project.slug}`,
      },
    })),
  };

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="min-h-screen bg-gray-50">
        {/* Breadcrumb */}
        <nav className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 py-3">
            <ol className="flex items-center space-x-2 text-sm">
              <li><a href="/" className="text-blue-600 hover:underline">Home</a></li>
              <li className="text-gray-400">/</li>
              <li className="text-gray-900 font-medium">{typeName}</li>
            </ol>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {typeName} in {cities.slice(0, 2).join(' & ')}
            </h1>
            <p className="text-xl text-blue-100 mb-6">
              Discover {projects.length} premium {typeName.toLowerCase()} projects with world-class amenities and prime locations.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                {projects.length} Projects
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                {cities.length} Cities
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                RERA Approved
              </span>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Filters Sidebar */}
            <aside className="lg:col-span-1">
              <FilterPanel
                filters={filters}
                onFilterChange={(newFilters) => {
                  // This would trigger a navigation with new filters
                  // In a real app, you'd use router.push with updated searchParams
                  console.log('Filters changed:', newFilters);
                }}
                collapsible={true}
              />
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-3">
              {/* Sort and Results Count */}
              <div className="flex items-center justify-between mb-6">
                <div className="text-gray-700">
                  Showing <strong>{projects.length}</strong> {typeName.toLowerCase()} projects
                </div>
                <select
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  defaultValue={sortBy}
                  onChange={(e) => {
                    // Navigate with new sort parameter
                    const url = new URL(window.location.href);
                    url.searchParams.set('sort', e.target.value);
                    window.location.href = url.toString();
                  }}
                >
                  <option value="featured">Featured First</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="area_asc">Area: Small to Large</option>
                  <option value="area_desc">Area: Large to Small</option>
                  <option value="newest">Newest First</option>
                </select>
              </div>

              {/* Projects Grid */}
              {projects.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {projects.map((project) => (
                    <PropertyCard
                      key={project.id}
                      projectData={project}
                      size="medium"
                      layout="grid"
                    />
                  ))}
                </div>
              ) : (
                <div className="bg-white rounded-lg shadow-md p-12 text-center">
                  <p className="text-gray-600 text-lg mb-4">
                    No {typeName.toLowerCase()} projects found matching your criteria.
                  </p>
                  <button
                    onClick={() => {
                      // Reset filters
                      window.location.href = `/property-types/${propertyType}`;
                    }}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Location Quick Links */}
              <section className="mt-12 bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Popular Locations for {typeName}
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {uniqueLocalities.slice(0, 8).map((localityKey) => {
                    const [city, locality] = localityKey.split('-');
                    return (
                      <a
                        key={localityKey}
                        href={`/locations/${city.toLowerCase()}/${locality.toLowerCase()}`}
                        className="p-3 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors text-center"
                      >
                        {locality}, {city}
                      </a>
                    );
                  })}
                </div>
              </section>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// Helper function to format property type name
function formatPropertyTypeName(type: string): string {
  return type
    .split('_')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

