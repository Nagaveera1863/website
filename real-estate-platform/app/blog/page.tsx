/**
 * Blog Listing Page
 * 
 * Lists all blog posts.
 * 
 * @route /blog
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { formatDate } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Real Estate Blog | Insights & Guides',
  description: 'Read the latest real estate insights, buying guides, and market analysis.',
};

// Mock blog posts (in real app, read from markdown files or database)
const blogPosts = [
  {
    slug: 'how-to-choose-luxury-villa-bangalore',
    title: 'How to Choose the Perfect Luxury Villa in Bangalore',
    excerpt: 'Complete guide to selecting the right luxury villa in Bangalore for your family.',
    category: 'Buyer Guide',
    publishedAt: '2025-01-15',
    image: '/images/blog/villa-guide.jpg',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center space-x-2 text-sm">
            <li><a href="/" className="text-blue-600 hover:underline">Home</a></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium">Blog</li>
          </ol>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Real Estate Blog</h1>
          <p className="text-xl text-purple-100">
            Insights, guides, and expert advice for your real estate journey.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow"
            >
              {post.image && (
                <div className="h-48 bg-gray-200">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
                </div>
              )}
              <div className="p-6">
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                  {post.category}
                </span>
                <h2 className="text-xl font-bold text-gray-900 mt-4 mb-2 line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                <time className="text-sm text-gray-500">
                  {formatDate(post.publishedAt, 'long')}
                </time>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

