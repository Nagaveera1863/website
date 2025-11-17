/**
 * Projects Listing Page
 * 
 * Lists all available projects with filters and search.
 * 
 * @route /projects
 */

import { Metadata } from 'next';
import { getAllProjects, getFeaturedProjects } from '@/lib/projects';
import PropertyCard from '@/components/PropertyCard';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'All Projects | Real Estate Platform',
  description: 'Browse all premium real estate projects. Find villas, apartments, plots, and commercial properties.',
};

export default function ProjectsPage() {
  const allProjects = getAllProjects();
  const featuredProjects = getFeaturedProjects(6);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center space-x-2 text-sm">
            <li><a href="/" className="text-blue-600 hover:underline">Home</a></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium">Projects</li>
          </ol>
        </div>
      </nav>

      {/* Hero */}
      <section className="bg-gradient-to-r from-blue-600 to-blue-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">All Projects</h1>
          <p className="text-xl text-blue-100">
            Discover {allProjects.length} premium real estate projects across India.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Featured Projects */}
        {featuredProjects.length > 0 && (
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Featured Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <PropertyCard
                  key={project.id}
                  projectData={project}
                  size="medium"
                  layout="grid"
                />
              ))}
            </div>
          </section>
        )}

        {/* All Projects */}
        <section>
          <h2 className="text-2xl font-bold text-gray-900 mb-6">All Projects ({allProjects.length})</h2>
          {allProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {allProjects.map((project) => (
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
              <p className="text-gray-600">No projects available. Add projects to projectConfigs.json to see them here.</p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

