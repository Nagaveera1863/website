/**
 * Guides Listing Page
 * 
 * Lists all buyer guides.
 * 
 * @route /guide
 */

import { Metadata } from 'next';
import Link from 'next/link';
import { PropertyType } from '@/types';
import { formatPropertyTypeName } from '@/lib/utils';

export const metadata: Metadata = {
  title: 'Buyer Guides | Complete Real Estate Guides',
  description: 'Complete guides for buying villas, apartments, plots, and commercial properties in Bangalore.',
};

export default function GuidesPage() {
  const propertyTypes = Object.values(PropertyType);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 py-3">
          <ol className="flex items-center space-x-2 text-sm">
            <li><a href="/" className="text-blue-600 hover:underline">Home</a></li>
            <li className="text-gray-400">/</li>
            <li className="text-gray-900 font-medium">Guides</li>
          </ol>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-purple-600 to-purple-800 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Buyer Guides</h1>
          <p className="text-xl text-purple-100">
            Complete guides to help you make informed real estate decisions.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {propertyTypes.map((type) => (
            <Link
              key={type}
              href={`/guide/${type}`}
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow"
            >
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                {formatPropertyTypeName(type)} Buyer's Guide
              </h2>
              <p className="text-gray-600 mb-4">
                Complete guide to buying {formatPropertyTypeName(type).toLowerCase()} in Bangalore.
              </p>
              <span className="text-blue-600 font-semibold">Read Guide →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

