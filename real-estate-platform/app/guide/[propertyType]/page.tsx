/**
 * Buyer Guide Template
 * 
 * Auto-generated buyer guide pages based on property type.
 * Content templates that auto-populate with property type details.
 * 
 * @route /guide/[propertyType]
 * Examples: /guide/villa, /guide/apartment, /guide/plot
 */

import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { PropertyType } from '@/types';
import { getProjectsByPropertyType } from '@/lib/projects';
import PropertyCard from '@/components/PropertyCard';
import LeadForm from '@/components/LeadForm';
import { formatPropertyTypeName } from '@/lib/utils';

interface PageProps {
  params: {
    propertyType: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const propertyType = params.propertyType as PropertyType;
  const typeName = formatPropertyTypeName(propertyType);
  const projects = getProjectsByPropertyType(propertyType);

  const title = `Complete Guide to Buying ${typeName} in Bangalore | ${typeName} Buyer's Guide`;
  const description = `Complete guide to buying ${typeName.toLowerCase()} in Bangalore. Learn about prices, amenities, locations, legal aspects, and find the best ${typeName.toLowerCase()} projects.`;

  return {
    title,
    description,
    keywords: `${typeName.toLowerCase()} buyer guide, how to buy ${typeName.toLowerCase()}, ${typeName.toLowerCase()} investment guide, ${typeName.toLowerCase()} in bangalore`,
    openGraph: {
      title,
      description,
      type: 'article',
    },
  };
}

export default function BuyerGuidePage({ params }: PageProps) {
  const propertyType = params.propertyType as PropertyType;

  if (!Object.values(PropertyType).includes(propertyType)) {
    notFound();
  }

  const typeName = formatPropertyTypeName(propertyType);
  const projects = getProjectsByPropertyType(propertyType);
  const featuredProjects = projects.filter(p => p.featured).slice(0, 6);

  // Auto-generated guide content based on property type
  const guideContent = {
    introduction: `Buying a ${typeName.toLowerCase()} is one of the most significant investment decisions you'll make. This comprehensive guide will help you navigate the process, understand key considerations, and make an informed decision.`,
    
    sections: [
      {
        title: `Why Choose ${typeName}?`,
        content: `${typeName} offers unique advantages including ${propertyType === PropertyType.VILLA ? 'privacy, spacious living, and premium lifestyle' : propertyType === PropertyType.APARTMENT ? 'security, modern amenities, and community living' : 'flexibility, customization, and investment potential'}.`,
      },
      {
        title: 'Key Factors to Consider',
        content: `When buying a ${typeName.toLowerCase()}, consider location, developer credibility, amenities, pricing, legal compliance, and future resale value.`,
      },
      {
        title: 'Price Range',
        content: `${typeName} prices in Bangalore typically range from ₹50 Lakhs to ₹5 Crores depending on location, size, and amenities.`,
      },
      {
        title: 'Legal Aspects',
        content: 'Always verify RERA registration, check property documents, ensure clear title, and consult with legal experts before finalizing your purchase.',
      },
      {
        title: 'Financing Options',
        content: 'Home loans are available from leading banks. Compare interest rates, understand EMI calculations, and consider down payment requirements.',
      },
    ],
  };

  // Generate schema markup
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `Complete Guide to Buying ${typeName} in Bangalore`,
    description: guideContent.introduction,
    author: {
      '@type': 'Organization',
      name: 'Real Estate Platform',
    },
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
              <li><a href="/guide" className="text-blue-600 hover:underline">Guides</a></li>
              <li className="text-gray-400">/</li>
              <li className="text-gray-900 font-medium">{typeName} Guide</li>
            </ol>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Complete Guide to Buying {typeName} in Bangalore
            </h1>
            <p className="text-xl text-purple-100 mb-6">
              Everything you need to know about buying {typeName.toLowerCase()} - from selection to purchase.
            </p>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Introduction */}
              <section className="bg-white rounded-lg shadow-md p-8">
                <p className="text-lg text-gray-700 leading-relaxed">
                  {guideContent.introduction}
                </p>
              </section>

              {/* Guide Sections */}
              {guideContent.sections.map((section, index) => (
                <section key={index} className="bg-white rounded-lg shadow-md p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.title}</h2>
                  <p className="text-gray-700 leading-relaxed">{section.content}</p>
                </section>
              ))}

              {/* Featured Projects */}
              {featuredProjects.length > 0 && (
                <section className="bg-white rounded-lg shadow-md p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    Featured {typeName} Projects
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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

              {/* CTA Section */}
              <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-md p-8 text-white">
                <h2 className="text-2xl font-bold mb-4">Ready to Buy Your {typeName}?</h2>
                <p className="text-blue-100 mb-6">
                  Get expert guidance and personalized recommendations for your {typeName.toLowerCase()} purchase.
                </p>
                <LeadForm
                  formType="detailed"
                  onSubmit={async (data) => {
                    console.log('Guide lead:', data);
                  }}
                  submitButtonText="Get Expert Consultation"
                />
              </section>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Quick Stats */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">{typeName} Market Stats</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Available Projects</span>
                    <span className="font-semibold">{projects.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price Range</span>
                    <span className="font-semibold">₹50L - ₹5Cr</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Popular Locations</span>
                    <span className="font-semibold">
                      {new Set(projects.map(p => p.location.locality)).size}
                    </span>
                  </div>
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Quick Links</h3>
                <ul className="space-y-2">
                  <li>
                    <a href={`/property-types/${propertyType}`} className="text-blue-600 hover:underline">
                      Browse All {typeName} Projects
                    </a>
                  </li>
                  <li>
                    <a href="/blog" className="text-blue-600 hover:underline">
                      Read More Guides
                    </a>
                  </li>
                  <li>
                    <a href="/compare" className="text-blue-600 hover:underline">
                      Compare Projects
                    </a>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}

