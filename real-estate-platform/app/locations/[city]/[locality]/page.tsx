/**
 * Location-Based Listing Page
 * 
 * Dynamic route that shows all projects in a specific city and locality.
 * Displays nearby facilities, connectivity, and market analysis.
 * 
 * @route /locations/[city]/[locality]
 */

import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import {
  getProjectsByLocation,
  getProjectsByCity,
  getLocalitiesByCity,
} from '@/lib/projects';
import PropertyCard from '@/components/PropertyCard';
import LocationCard from '@/components/LocationCard';
import { formatPropertyTypeName } from '@/lib/utils';

interface PageProps {
  params: {
    city: string;
    locality: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const city = params.city.charAt(0).toUpperCase() + params.city.slice(1);
  const locality = params.locality.charAt(0).toUpperCase() + params.locality.slice(1);
  const projects = getProjectsByLocation(locality, city);

  const title = `Real Estate in ${locality}, ${city} | Properties & Projects`;
  const description = `Find the best properties in ${locality}, ${city}. Browse ${projects.length} projects with prices, amenities, and location details. Prime location with excellent connectivity.`;

  return {
    title,
    description,
    keywords: `${locality} ${city}, properties in ${locality}, real estate ${locality}, ${locality} projects, ${locality} apartments, ${locality} villas`,
    openGraph: {
      title,
      description,
      type: 'website',
    },
  };
}

export default function LocationPage({ params }: PageProps) {
  const city = params.city.charAt(0).toUpperCase() + params.city.slice(1);
  const locality = params.locality.charAt(0).toUpperCase() + params.locality.slice(1);

  const projects = getProjectsByLocation(locality, city);
  const allCityProjects = getProjectsByCity(city);
  const nearbyLocalities = getLocalitiesByCity(city).filter(l => l !== locality).slice(0, 6);

  if (projects.length === 0 && allCityProjects.length === 0) {
    notFound();
  }

  // Get location data from first project (if available)
  const locationData = projects[0]?.location || allCityProjects[0]?.location;

  // Market analysis data (would come from config or API)
  const marketAnalysis = {
    averagePrice: '₹8,500/sq.ft',
    priceTrend: '+12% YoY',
    inventory: projects.length,
    demand: 'High',
    growthPotential: 'Excellent',
  };

  // Nearby facilities (from first project's connectivity data)
  const nearbyFacilities = {
    schools: locationData?.connectivity?.nearbySchools || [],
    hospitals: locationData?.connectivity?.nearbyHospitals || [],
    techParks: locationData?.connectivity?.nearbyTechParks || [],
    malls: locationData?.connectivity?.nearbyShoppingMalls || [],
  };

  // Generate schema markup
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'Place',
    name: `${locality}, ${city}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: locality,
      addressRegion: city,
      addressCountry: 'IN',
    },
    ...(locationData?.coordinates && {
      geo: {
        '@type': 'GeoCoordinates',
        latitude: locationData.coordinates.latitude,
        longitude: locationData.coordinates.longitude,
      },
    }),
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
              <li><a href={`/locations/${city.toLowerCase()}`} className="text-blue-600 hover:underline">{city}</a></li>
              <li className="text-gray-400">/</li>
              <li className="text-gray-900 font-medium">{locality}</li>
            </ol>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Real Estate in {locality}, {city}
            </h1>
            <p className="text-xl text-green-100 mb-6">
              Discover {projects.length} premium projects in {locality}, one of {city}'s most sought-after locations.
            </p>
            <div className="flex flex-wrap gap-4">
              <span className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                {projects.length} Projects Available
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                Excellent Connectivity
              </span>
              <span className="px-4 py-2 bg-white/20 rounded-lg backdrop-blur-sm">
                Prime Location
              </span>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Location Overview */}
              {locationData && (
                <LocationCard
                  locationData={locationData}
                  highlights={[
                    `Prime location in ${locality}, ${city}`,
                    'Excellent connectivity to major business hubs',
                    'Well-developed infrastructure',
                    'Proximity to schools, hospitals, and shopping',
                  ]}
                  nearbyPlaces={projects[0]?.nearbyPlaces}
                  showMapLink={true}
                  showConnectivity={true}
                />
              )}

              {/* Projects List */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Projects in {locality} ({projects.length})
                </h2>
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
                  <div className="text-center py-12 text-gray-600">
                    <p className="text-lg mb-4">No projects found in {locality}.</p>
                    <p>Check out projects in nearby areas:</p>
                    <div className="mt-4 flex flex-wrap gap-2 justify-center">
                      {nearbyLocalities.map((nearbyLoc) => (
                        <a
                          key={nearbyLoc}
                          href={`/locations/${city.toLowerCase()}/${nearbyLoc.toLowerCase().replace(/\s+/g, '-')}`}
                          className="px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-colors"
                        >
                          {nearbyLoc}
                        </a>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Market Analysis */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Market Analysis</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Average Price</div>
                    <div className="text-xl font-bold text-blue-600">{marketAnalysis.averagePrice}</div>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Price Trend</div>
                    <div className="text-xl font-bold text-green-600">{marketAnalysis.priceTrend}</div>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Inventory</div>
                    <div className="text-xl font-bold text-purple-600">{marketAnalysis.inventory} Projects</div>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <div className="text-sm text-gray-600 mb-1">Demand</div>
                    <div className="text-xl font-bold text-orange-600">{marketAnalysis.demand}</div>
                  </div>
                </div>
                <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                  <h3 className="font-semibold text-gray-900 mb-2">Growth Potential</h3>
                  <p className="text-gray-700">
                    {locality} in {city} shows {marketAnalysis.growthPotential.toLowerCase()} growth potential with 
                    ongoing infrastructure development and increasing demand from IT professionals and families 
                    seeking premium living spaces.
                  </p>
                </div>
              </section>

              {/* Nearby Facilities */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Nearby Facilities</h2>
                
                {nearbyFacilities.schools.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                        <path d="M6 12v5c3 3 9 3 12 0v-5" />
                      </svg>
                      Schools
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {nearbyFacilities.schools.map((school, index) => (
                        <span key={index} className="px-3 py-1 bg-blue-50 text-blue-700 rounded">
                          {school}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {nearbyFacilities.hospitals.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M3 3h18v18H3zM12 8v8M8 12h8" />
                      </svg>
                      Hospitals
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {nearbyFacilities.hospitals.map((hospital, index) => (
                        <span key={index} className="px-3 py-1 bg-red-50 text-red-700 rounded">
                          {hospital}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {nearbyFacilities.techParks.length > 0 && (
                  <div className="mb-6">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="2" y="3" width="20" height="14" rx="2" />
                        <line x1="8" y1="21" x2="16" y2="21" />
                        <line x1="12" y1="17" x2="12" y2="21" />
                      </svg>
                      Tech Parks
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {nearbyFacilities.techParks.map((park, index) => (
                        <span key={index} className="px-3 py-1 bg-green-50 text-green-700 rounded">
                          {park}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {nearbyFacilities.malls.length > 0 && (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <rect x="3" y="3" width="18" height="18" rx="2" />
                        <path d="M3 9h18M9 3v18" />
                      </svg>
                      Shopping Malls
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {nearbyFacilities.malls.map((mall, index) => (
                        <span key={index} className="px-3 py-1 bg-purple-50 text-purple-700 rounded">
                          {mall}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </section>

              {/* Similar Locations */}
              {nearbyLocalities.length > 0 && (
                <section className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore Nearby Areas</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {nearbyLocalities.map((nearbyLoc) => (
                      <a
                        key={nearbyLoc}
                        href={`/locations/${city.toLowerCase()}/${nearbyLoc.toLowerCase().replace(/\s+/g, '-')}`}
                        className="p-4 bg-gray-50 rounded-lg hover:bg-blue-50 hover:text-blue-600 transition-colors text-center"
                      >
                        {nearbyLoc}
                      </a>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Location Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Projects</span>
                    <span className="font-semibold">{projects.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Property Types</span>
                    <span className="font-semibold">
                      {new Set(projects.map(p => p.propertyType)).size}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Developers</span>
                    <span className="font-semibold">
                      {new Set(projects.map(p => p.developer.id)).size}
                    </span>
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-md p-6 text-white">
                <h3 className="text-xl font-bold mb-2">Interested in {locality}?</h3>
                <p className="text-blue-100 mb-4">
                  Get personalized property recommendations and expert guidance.
                </p>
                <button className="w-full px-4 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                  Get Expert Advice
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

