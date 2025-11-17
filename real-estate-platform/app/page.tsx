import { getAllProjects, getFeaturedProjects } from '@/lib/projects';
import Link from 'next/link';

export default function HomePage() {
  const featuredProjects = getFeaturedProjects(6);
  const allProjects = getAllProjects();

  return (
    <main className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">Real Estate Platform</h1>
        
        <section className="mb-12">
          <h2 className="text-2xl font-semibold mb-4">Featured Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.length > 0 ? (
              featuredProjects.map((project) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.slug}`}
                  className="border rounded-lg p-4 hover:shadow-lg transition"
                >
                  <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
                  <p className="text-gray-600 mb-2">{project.location.city}, {project.location.state}</p>
                  <p className="text-sm text-gray-500">{project.shortDescription || project.description.slice(0, 100)}...</p>
                </Link>
              ))
            ) : (
              <p className="text-gray-500">No featured projects available.</p>
            )}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-4">All Projects ({allProjects.length})</h2>
          <p className="text-gray-600">Platform is ready. Add projects to projectConfigs.json to see them here.</p>
        </section>
      </div>
    </main>
  );
}

