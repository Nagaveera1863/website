'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { getProjectBySlug, getAllProjects } from '@/lib/projects';
import ComparisonTable from '@/components/ComparisonTable';
import PropertyCard from '@/components/PropertyCard';
import Link from 'next/link';
import { PropertyProject } from '@/types';

export default function ComparePageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [projects, setProjects] = useState<PropertyProject[]>([]);
  const [availableProjects, setAvailableProjects] = useState<PropertyProject[]>([]);

  useEffect(() => {
    // Get projects from URL parameters
    const projectSlugs = searchParams.get('projects')?.split(',') || [];
    const comparedProjects = projectSlugs
      .map(slug => getProjectBySlug(slug.trim()))
      .filter((p): p is PropertyProject => p !== undefined);

    setProjects(comparedProjects);

    // Get all available projects for selection
    const allProjects = getAllProjects();
    setAvailableProjects(allProjects);
  }, [searchParams]);

  const addProject = (projectSlug: string) => {
    if (projects.length >= 4) {
      alert('You can compare maximum 4 projects at a time.');
      return;
    }

    const project = getProjectBySlug(projectSlug);
    if (project && !projects.find(p => p.id === project.id)) {
      const newProjects = [...projects, project];
      updateURL(newProjects);
    }
  };

  const removeProject = (projectId: string) => {
    const newProjects = projects.filter(p => p.id !== projectId);
    updateURL(newProjects);
  };

  const updateURL = (newProjects: PropertyProject[]) => {
    const slugs = newProjects.map(p => p.slug).join(',');
    const params = new URLSearchParams();
    if (slugs) {
      params.set('projects', slugs);
    }
    router.push(`/compare?${params.toString()}`);
  };

  const downloadPDF = () => {
    // In a real app, this would generate and download a PDF
    alert('PDF download functionality would be implemented here');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center space-x-2 text-sm">
            <li><a href="/" className="text-blue-600 hover:underline">Home</a></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium">Compare Projects</li>
          </ol>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">Compare Projects</h1>
          <p className="text-indigo-100">
            Compare up to 4 projects side by side to make an informed decision.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Add Projects Section */}
        {projects.length < 4 && (
          <section className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              Add Projects to Compare ({projects.length}/4)
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {availableProjects
                .filter(p => !projects.find(comp => comp.id === p.id))
                .slice(0, 8)
                .map((project) => (
                  <button
                    key={project.id}
                    onClick={() => addProject(project.slug)}
                    className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors text-left"
                  >
                    <h3 className="font-semibold text-gray-900 mb-1 line-clamp-2">
                      {project.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {project.location.locality}, {project.location.city}
                    </p>
                  </button>
                ))}
            </div>
            {availableProjects.length > 8 && (
              <p className="mt-4 text-sm text-gray-600 text-center">
                <Link href="/projects" className="text-blue-600 hover:underline">
                  Browse all projects →
                </Link>
              </p>
            )}
          </section>
        )}

        {/* Comparison Table */}
        {projects.length > 0 ? (
          <>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                Comparison ({projects.length} {projects.length === 1 ? 'project' : 'projects'})
              </h2>
              <div className="flex gap-3">
                <button
                  onClick={() => updateURL([])}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Clear All
                </button>
                <button
                  onClick={downloadPDF}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Download PDF
                </button>
              </div>
            </div>

            <ComparisonTable
              projects={projects}
              showRemove={true}
              onRemoveProject={removeProject}
            />

            {/* Project Cards */}
            <section className="mt-12">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Project Details</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {projects.map((project) => (
                  <div key={project.id}>
                    <PropertyCard
                      projectData={project}
                      size="small"
                      layout="grid"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* CTA Section */}
            <section className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-md p-8 text-white text-center">
              <h2 className="text-2xl font-bold mb-4">Ready to Make a Decision?</h2>
              <p className="text-blue-100 mb-6">
                Get expert guidance to choose the best project for your needs.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                  Schedule Site Visit
                </button>
                <button className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                  Talk to Expert
                </button>
              </div>
            </section>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <svg
              className="mx-auto h-16 w-16 text-gray-400 mb-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2"
              />
            </svg>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Projects Selected</h3>
            <p className="text-gray-600 mb-6">
              Add projects from the list above to start comparing.
            </p>
            <Link
              href="/projects"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
            >
              Browse Projects
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}

