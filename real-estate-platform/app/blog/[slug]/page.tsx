/**
 * Blog Post Template
 * 
 * Dynamic blog post page that reads from markdown files or database.
 * SEO optimized with related posts and CTA sections.
 * 
 * @route /blog/[slug]
 */

import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import { getAllProjects } from '@/lib/projects';
import PropertyCard from '@/components/PropertyCard';
import LeadForm from '@/components/LeadForm';
import { formatDate } from '@/lib/utils';

interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar?: string;
  };
  publishedAt: string;
  category: string;
  tags: string[];
  featuredImage?: string;
  relatedProjectIds?: string[];
}

// Mock blog posts (in real app, read from markdown files or database)
const blogPosts: BlogPost[] = [
  {
    slug: 'how-to-choose-luxury-villa-bangalore',
    title: 'How to Choose the Perfect Luxury Villa in Bangalore',
    excerpt: 'Complete guide to selecting the right luxury villa in Bangalore for your family.',
    content: `
# How to Choose the Perfect Luxury Villa in Bangalore

Choosing a luxury villa in Bangalore is a significant investment decision. Here's a comprehensive guide to help you make the right choice.

## Location Matters

The location of your villa is crucial. Consider:
- Proximity to your workplace
- Access to schools and hospitals
- Connectivity to major hubs
- Future development plans in the area

## Amenities Checklist

Look for:
- Swimming pool and fitness center
- Security and CCTV
- Power backup
- Landscaped gardens
- Clubhouse facilities

## Developer Credibility

Always check:
- RERA registration
- Previous projects
- Delivery track record
- Financial stability

## Final Thoughts

Take your time, visit multiple projects, and consult with real estate experts before making your decision.
    `,
    author: {
      name: 'Real Estate Expert',
    },
    publishedAt: '2025-01-15',
    category: 'Buyer Guide',
    tags: ['villa', 'bangalore', 'luxury', 'buying guide'],
    relatedProjectIds: [],
  },
];

interface PageProps {
  params: {
    slug: string;
  };
}

// Generate metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const post = blogPosts.find(p => p.slug === params.slug);

  if (!post) {
    return {
      title: 'Blog Post Not Found',
    };
  }

  return {
    title: `${post.title} | Real Estate Blog`,
    description: post.excerpt,
    keywords: post.tags.join(', '),
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.publishedAt,
      authors: [post.author.name],
      images: post.featuredImage ? [post.featuredImage] : [],
    },
  };
}

export default function BlogPostPage({ params }: PageProps) {
  const post = blogPosts.find(p => p.slug === params.slug);
  const allProjects = getAllProjects();

  if (!post) {
    notFound();
  }

  // Get related posts (same category or tags)
  const relatedPosts = blogPosts
    .filter(p => p.slug !== post.slug && (p.category === post.category || p.tags.some(t => post.tags.includes(t))))
    .slice(0, 3);

  // Get related projects if specified
  const relatedProjects = post.relatedProjectIds
    ? allProjects.filter(p => post.relatedProjectIds!.includes(p.id)).slice(0, 4)
    : allProjects.slice(0, 4);

  // Generate schema markup
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.excerpt,
    image: post.featuredImage,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.author.name,
    },
    publisher: {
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
              <li><a href="/blog" className="text-blue-600 hover:underline">Blog</a></li>
              <li className="text-gray-400">/</li>
              <li className="text-gray-900 font-medium">{post.title}</li>
            </ol>
          </div>
        </nav>

        <article className="container mx-auto px-4 py-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Header */}
              <header className="mb-8">
                <div className="mb-4">
                  <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                    {post.category}
                  </span>
                </div>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                  {post.title}
                </h1>
                <div className="flex items-center gap-4 text-gray-600">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center">
                      {post.author.name.charAt(0)}
                    </div>
                    <span>{post.author.name}</span>
                  </div>
                  <span>•</span>
                  <time dateTime={post.publishedAt}>
                    {formatDate(post.publishedAt, 'long')}
                  </time>
                </div>
              </header>

              {/* Featured Image */}
              {post.featuredImage && (
                <div className="mb-8 rounded-lg overflow-hidden">
                  <img
                    src={post.featuredImage}
                    alt={post.title}
                    className="w-full h-64 md:h-96 object-cover"
                  />
                </div>
              )}

              {/* Content */}
              <div className="prose prose-lg max-w-none mb-12">
                <div dangerouslySetInnerHTML={{ __html: post.content.replace(/\n/g, '<br />') }} />
              </div>

              {/* Tags */}
              {post.tags.length > 0 && (
                <div className="mb-8">
                  <h3 className="text-sm font-semibold text-gray-900 mb-3">Tags:</h3>
                  <div className="flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <Link
                        key={tag}
                        href={`/blog?tag=${tag}`}
                        className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm hover:bg-gray-200 transition-colors"
                      >
                        #{tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* CTA Section */}
              <section className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-md p-8 text-white mb-12">
                <h2 className="text-2xl font-bold mb-4">Ready to Find Your Dream Home?</h2>
                <p className="text-blue-100 mb-6">
                  Get personalized property recommendations and expert guidance from our team.
                </p>
                <LeadForm
                  formType="quick"
                  onSubmit={async (data) => {
                    console.log('Lead from blog:', data);
                  }}
                  submitButtonText="Get Free Consultation"
                />
              </section>

              {/* Related Posts */}
              {relatedPosts.length > 0 && (
                <section className="mb-12">
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Articles</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {relatedPosts.map((relatedPost) => (
                      <Link
                        key={relatedPost.slug}
                        href={`/blog/${relatedPost.slug}`}
                        className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                      >
                        <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                          {relatedPost.title}
                        </h3>
                        <p className="text-gray-600 text-sm line-clamp-3">
                          {relatedPost.excerpt}
                        </p>
                      </Link>
                    ))}
                  </div>
                </section>
              )}
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Related Projects */}
              {relatedProjects.length > 0 && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Featured Projects</h3>
                  <div className="space-y-4">
                    {relatedProjects.map((project) => (
                      <PropertyCard
                        key={project.id}
                        projectData={project}
                        size="small"
                        layout="grid"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Newsletter CTA */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h3 className="text-lg font-bold text-gray-900 mb-2">Stay Updated</h3>
                <p className="text-gray-600 text-sm mb-4">
                  Get the latest real estate insights and property updates.
                </p>
                <form className="space-y-3">
                  <input
                    type="email"
                    placeholder="Your email"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                  <button
                    type="submit"
                    className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              </div>
            </aside>
          </div>
        </article>
      </div>
    </>
  );
}

