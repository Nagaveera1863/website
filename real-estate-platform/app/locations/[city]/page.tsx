/**
 * City Listing Page
 * 
 * Shows all projects in a specific city.
 * 
 * @route /locations/[city]
 */

import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProjectsByCity, getAllCities } from '@/lib/projects';
import PropertyCard from '@/components/PropertyCard';

interface PageProps {
  params: {
    city: string;
  };
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const city = params.city.charAt(0).toUpperCase() + params.city.slice(1);
  const projects = getProjectsByCity(city);

  return {
    title: `Real Estate in ${city} | Properties & Projects`,
    description: `Find the best properties in ${city}. Browse ${projects.length} projects with prices, amenities, and location details.`,
  };
}

export default function CityPage({ params }: PageProps) {
  const city = params.city.charAt(0).toUpperCase() + params.city.slice(1);
  const projects = getProjectsByCity(city);
  const allCities = getAllCities();

  if (projects.length === 0 && !allCities.includes(city)) {
    notFound();
  }

  const localities = Array.from(new Set(projects.map(p => p.location.locality)));

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center space-x-2 text-sm">
            <li><a href="/" className="text-blue-600 hover:underline">Home</a></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium">{city}</li>
          </ol>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-green-600 to-green-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Real Estate in {city}</h1>
          <p className="text-xl text-green-100">
            Discover {projects.length} premium projects in {city}.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <aside className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Localities</h3>
              <div className="space-y-2">
                {localities.map((locality) => (
                  <a
                    key={locality}
                    href={`/locations/${city.toLowerCase()}/${locality.toLowerCase().replace(/\s+/g, '-')}`}
                    className="block p-2 bg-gray-50 rounded hover:bg-blue-50 hover:text-blue-600 transition-colors"
                  >
                    {locality}
                  </a>
                ))}
              </div>
            </div>
          </aside>

          <div className="lg:col-span-3">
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
          </div>
        </div>
      </div>
    </div>
  );
}

