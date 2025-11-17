/**
 * Project Detail Page
 * 
 * Dynamic route that displays complete project information.
 * Auto-populates from projectConfigs.json based on project slug.
 * 
 * @route /projects/[slug]
 */

import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getProjectBySlug, getRelatedProjects } from '@/lib/projects';
import { PropertyProject } from '@/types';
import PropertyCard from '@/components/PropertyCard';
import AmenitiesGrid from '@/components/AmenitiesGrid';
import LocationCard from '@/components/LocationCard';
import ImageGallery from '@/components/ImageGallery';
import LeadForm from '@/components/LeadForm';
import WhyChooseSection from '@/components/WhyChooseSection';
import EMICalculator from '@/components/EMICalculator';
import Breadcrumbs from '@/components/Breadcrumbs';
import { formatPrice, formatArea, formatCurrency } from '@/lib/utils';
import { generateMetaTags, generateSchemaMarkup, generateOpenGraphTags } from '@/lib/generateSEO';
import { generateCanonical } from '@/lib/canonical';

interface PageProps {
  params: {
    slug: string;
  };
}

// Generate metadata for SEO (using SEO automation system)
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const project = getProjectBySlug(params.slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  // Auto-generate meta tags
  const metaTags = generateMetaTags(project, 'project');
  const ogTags = generateOpenGraphTags(project, 'project');

  return {
    title: metaTags.title,
    description: metaTags.description,
    keywords: metaTags.keywords,
    alternates: {
      canonical: metaTags.canonical,
    },
    openGraph: {
      title: ogTags.title,
      description: ogTags.description,
      images: [ogTags.image],
      url: ogTags.url,
      type: ogTags.type,
      siteName: ogTags.siteName,
      locale: ogTags.locale,
    },
    twitter: {
      card: 'summary_large_image',
      title: ogTags.title,
      description: ogTags.description,
      images: [ogTags.image],
    },
  };
}

// Generate static params for all projects (optional, for static generation)
export async function generateStaticParams() {
  // This would be used if you want to pre-generate all project pages
  // For now, we'll use dynamic rendering
  return [];
}

export default function ProjectDetailPage({ params }: PageProps) {
  const project = getProjectBySlug(params.slug);
  const relatedProjects = project ? getRelatedProjects(project.id, 4) : [];

  if (!project) {
    notFound();
  }

  // Prepare benefits for WhyChooseSection
  const benefits = [
    {
      id: 'location',
      title: 'Prime Location',
      description: `Located in ${project.location.locality}, ${project.location.city} with excellent connectivity to major hubs.`,
      iconName: 'location',
    },
    {
      id: 'developer',
      title: 'Trusted Developer',
      description: `Developed by ${project.developer.name}, a ${project.developer.establishedYear ? `company established in ${project.developer.establishedYear}` : 'reputed developer'} with ${project.developer.totalProjects || 'multiple'} successful projects.`,
      iconName: 'developer',
    },
    {
      id: 'rera',
      title: 'RERA Approved',
      description: project.specifications.reraApproved
        ? `Fully RERA approved (${project.specifications.reraNumber || 'Registered'}) ensuring complete legal protection.`
        : 'Compliant with all regulatory requirements.',
      iconName: 'rera',
    },
    {
      id: 'amenities',
      title: 'World-Class Amenities',
      description: `Enjoy ${Object.values(project.amenities).filter(v => v === true).length}+ premium amenities designed for modern living.`,
      iconName: 'amenities',
    },
  ];

  // Auto-generate schema markup using SEO system
  const schemas = generateSchemaMarkup(project);

  return (
    <>
      {/* Auto-Generated Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.residentialComplex) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.productOffer) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.localBusiness) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas.organization) }}
      />

      {/* Canonical URL */}
      <link rel="canonical" href={generateCanonical('project', { project })} />

      <div className="min-h-screen bg-gray-50">
        {/* Auto-Generated Breadcrumbs */}
        <Breadcrumbs project={project} pageType="project" />

        {/* Hero Section */}
        <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white">
          <div className="container mx-auto px-4 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.name}</h1>
                {project.tagline && (
                  <p className="text-xl text-blue-100 mb-6">{project.tagline}</p>
                )}
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span>{project.location.locality}, {project.location.city}</span>
                  </div>
                  {project.specifications.reraApproved && (
                    <div className="flex items-center gap-2">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                      </svg>
                      <span>RERA Approved</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap gap-4">
                  <button className="px-6 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors">
                    Schedule Site Visit
                  </button>
                  <button className="px-6 py-3 bg-blue-700 text-white rounded-lg font-semibold hover:bg-blue-600 transition-colors">
                    Download Brochure
                  </button>
                </div>
              </div>
              <div className="relative h-64 lg:h-96 rounded-lg overflow-hidden">
                {project.images?.hero?.[0] && (
                  <img
                    src={project.images.hero[0]}
                    alt={project.name}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Key Stats */}
        <section className="bg-white border-b border-gray-200">
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {formatArea(Math.min(...project.configurations.map(c => c.carpetArea)))}
                </div>
                <div className="text-sm text-gray-600">Starting Area</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {project.specifications.totalUnits || 'N/A'}
                </div>
                <div className="text-sm text-gray-600">Total Units</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {project.configurations.map(c => c.type).join(', ')}
                </div>
                <div className="text-sm text-gray-600">Configurations</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600 mb-1">
                  {formatPrice(project.price)}
                </div>
                <div className="text-sm text-gray-600">Starting Price</div>
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Lead Capture Form */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Get More Information</h2>
                <LeadForm
                  formType="detailed"
                  projectId={project.id}
                  onSubmit={async (data) => {
                    // Handle form submission
                    console.log('Lead submitted:', data);
                  }}
                />
              </section>

              {/* Why Choose This Project */}
              <WhyChooseSection
                benefits={benefits}
                title="Why Choose This Project"
                columns={{ mobile: 1, tablet: 2, desktop: 2 }}
              />

              {/* Amenities */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Amenities & Lifestyle</h2>
                <AmenitiesGrid
                  amenities={project.amenities}
                  columns={{ mobile: 2, tablet: 3, desktop: 4 }}
                  iconColor="blue"
                />
              </section>

              {/* Gallery */}
              {project.images?.gallery && project.images.gallery.length > 0 && (
                <section className="bg-white rounded-lg shadow-md p-6">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Gallery</h2>
                  <ImageGallery
                    images={project.images.gallery}
                    thumbnails={true}
                    zoomEnabled={true}
                  />
                </section>
              )}

              {/* Location Advantages */}
              <LocationCard
                locationData={project.location}
                highlights={project.highlights}
                nearbyPlaces={project.nearbyPlaces}
                showMapLink={true}
                showConnectivity={true}
              />

              {/* Investment Highlights */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Investment Highlights</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 bg-blue-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Location Advantage</h3>
                    <p className="text-gray-700">
                      Prime location in {project.location.locality} with excellent connectivity to major business hubs and tech parks.
                    </p>
                  </div>
                  <div className="p-4 bg-green-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Growth Potential</h3>
                    <p className="text-gray-700">
                      Located in one of {project.location.city}'s fastest-growing areas with strong infrastructure development.
                    </p>
                  </div>
                  <div className="p-4 bg-purple-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">RERA Protection</h3>
                    <p className="text-gray-700">
                      {project.specifications.reraApproved
                        ? 'Fully RERA approved ensuring complete legal protection and transparency.'
                        : 'Compliant with all regulatory requirements.'}
                    </p>
                  </div>
                  <div className="p-4 bg-orange-50 rounded-lg">
                    <h3 className="font-semibold text-gray-900 mb-2">Developer Credibility</h3>
                    <p className="text-gray-700">
                      Developed by {project.developer.name}, a trusted name with {project.developer.totalProjects || 'multiple'} successful projects.
                    </p>
                  </div>
                </div>
              </section>

              {/* FAQ Section */}
              <section className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                <div className="space-y-4">
                  <details className="border-b border-gray-200 pb-4">
                    <summary className="font-semibold text-gray-900 cursor-pointer">
                      Is this project RERA approved?
                    </summary>
                    <p className="mt-2 text-gray-700">
                      {project.specifications.reraApproved
                        ? `Yes, this project is RERA approved. Registration Number: ${project.specifications.reraNumber || 'Available on request'}.`
                        : 'Please contact us for RERA registration details.'}
                    </p>
                  </details>
                  <details className="border-b border-gray-200 pb-4">
                    <summary className="font-semibold text-gray-900 cursor-pointer">
                      What is the possession date?
                    </summary>
                    <p className="mt-2 text-gray-700">
                      {project.specifications.possessionDate
                        ? `Expected possession: ${new Date(project.specifications.possessionDate).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}.`
                        : 'Please contact our sales team for the latest possession timeline.'}
                    </p>
                  </details>
                  <details className="border-b border-gray-200 pb-4">
                    <summary className="font-semibold text-gray-900 cursor-pointer">
                      Are home loans available?
                    </summary>
                    <p className="mt-2 text-gray-700">
                      Yes, home loans are available from leading banks. The project is approved by multiple financial institutions.
                    </p>
                  </details>
                  <details className="border-b border-gray-200 pb-4">
                    <summary className="font-semibold text-gray-900 cursor-pointer">
                      What amenities are included?
                    </summary>
                    <p className="mt-2 text-gray-700">
                      The project offers {Object.values(project.amenities).filter(v => v === true).length}+ world-class amenities including {Object.entries(project.amenities).filter(([_, v]) => v === true).slice(0, 5).map(([k]) => k.replace(/([A-Z])/g, ' $1').trim()).join(', ')}.
                    </p>
                  </details>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* EMI Calculator */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <EMICalculator
                  defaultPrice={project.price.type === 'fixed' && project.price.amount ? project.price.amount : 5000000}
                  priceRange={{
                    min: project.price.minAmount || 1000000,
                    max: project.price.maxAmount || 20000000,
                  }}
                />
              </div>

              {/* Quick Contact */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Contact</h3>
                <div className="space-y-4">
                  <a
                    href={`tel:${project.developer.phone}`}
                    className="flex items-center gap-3 p-3 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-blue-600">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                    <span className="font-medium text-gray-900">{project.developer.phone}</span>
                  </a>
                  <a
                    href={`mailto:${project.developer.email}`}
                    className="flex items-center gap-3 p-3 bg-green-50 rounded-lg hover:bg-green-100 transition-colors"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-green-600">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                    <span className="font-medium text-gray-900">{project.developer.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="bg-gray-50 py-12">
            <div className="container mx-auto px-4">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Similar Projects</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProjects.map((relatedProject) => (
                  <PropertyCard
                    key={relatedProject.id}
                    projectData={relatedProject}
                    size="small"
                    layout="grid"
                  />
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
