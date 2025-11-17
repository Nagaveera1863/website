/**
 * Dynamic XML Sitemap Generator
 * 
 * Automatically generates sitemap.xml including:
 * - All individual project pages
 * - All property type pages
 * - All location pages
 * - All blog posts
 * - Dynamic URLs based on config.json
 * 
 * @route /sitemap.xml
 */

import { MetadataRoute } from 'next';
import {
  getAllProjects,
  getAllCities,
  getLocalitiesByCity,
} from '@/lib/projects';
import { PropertyType } from '@/types';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemap: MetadataRoute.Sitemap = [];
  const currentDate = new Date();

  // Homepage
  sitemap.push({
    url: baseUrl,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 1.0,
  });

  // All Projects
  const projects = getAllProjects();
  projects.forEach((project) => {
    sitemap.push({
      url: `${baseUrl}/projects/${project.slug}`,
      lastModified: project.updatedAt ? new Date(project.updatedAt) : currentDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    });
  });

  // Projects Listing
  sitemap.push({
    url: `${baseUrl}/projects`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.8,
  });

  // Property Type Pages
  Object.values(PropertyType).forEach((propertyType) => {
    sitemap.push({
      url: `${baseUrl}/property-types/${propertyType}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    });

    // Property type with city filter
    const cities = getAllCities();
    cities.forEach((city) => {
      sitemap.push({
        url: `${baseUrl}/property-types/${propertyType}?city=${city.toLowerCase()}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    });
  });

  // Location Pages (City level)
  const cities = getAllCities();
  cities.forEach((city) => {
    sitemap.push({
      url: `${baseUrl}/locations/${city.toLowerCase()}`,
      lastModified: currentDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    });

    // Location Pages (City + Locality)
    const localities = getLocalitiesByCity(city);
    localities.forEach((locality) => {
      sitemap.push({
        url: `${baseUrl}/locations/${city.toLowerCase()}/${locality.toLowerCase().replace(/\s+/g, '-')}`,
        lastModified: currentDate,
        changeFrequency: 'weekly',
        priority: 0.7,
      });
    });
  });

  // Buyer Guide Pages
  Object.values(PropertyType).forEach((propertyType) => {
    sitemap.push({
      url: `${baseUrl}/guide/${propertyType}`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    });
  });

  // Guides Listing
  sitemap.push({
    url: `${baseUrl}/guide`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.6,
  });

  // Blog Listing
  sitemap.push({
    url: `${baseUrl}/blog`,
    lastModified: currentDate,
    changeFrequency: 'daily',
    priority: 0.7,
  });

  // Blog Posts (would be dynamically generated from blog data)
  // Example structure - in real app, read from markdown files or database
  const blogSlugs = [
    'how-to-choose-luxury-villa-bangalore',
    // Add more blog slugs here
  ];

  blogSlugs.forEach((slug) => {
    sitemap.push({
      url: `${baseUrl}/blog/${slug}`,
      lastModified: currentDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    });
  });

  // Comparison Page
  sitemap.push({
    url: `${baseUrl}/compare`,
    lastModified: currentDate,
    changeFrequency: 'weekly',
    priority: 0.5,
  });

  return sitemap;
}

