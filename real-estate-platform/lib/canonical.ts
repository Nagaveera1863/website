/**
 * Canonical Tag System
 * 
 * Prevents duplicate content issues by auto-generating canonical URLs.
 * Ensures proper canonical tags for all page types.
 */

import { PropertyProject, BlogPost } from '@/types';
import { PageType } from './generateSEO';

const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com';

/**
 * Generate canonical URL for any page
 */
export function generateCanonical(
  pageType: PageType,
  data?: {
    project?: PropertyProject;
    propertyType?: string;
    city?: string;
    locality?: string;
    blogPost?: BlogPost;
    slug?: string;
  }
): string {
  switch (pageType) {
    case 'project':
      if (data?.project) {
        return `${baseUrl}/projects/${data.project.slug}`;
      }
      if (data?.slug) {
        return `${baseUrl}/projects/${data.slug}`;
      }
      return `${baseUrl}/projects`;

    case 'property-type':
      if (data?.propertyType) {
        const cityParam = data.city ? `?city=${data.city.toLowerCase()}` : '';
        return `${baseUrl}/property-types/${data.propertyType}${cityParam}`;
      }
      return `${baseUrl}/property-types`;

    case 'location':
      if (data?.city && data?.locality) {
        const citySlug = data.city.toLowerCase();
        const localitySlug = data.locality.toLowerCase().replace(/\s+/g, '-');
        return `${baseUrl}/locations/${citySlug}/${localitySlug}`;
      }
      if (data?.city) {
        return `${baseUrl}/locations/${data.city.toLowerCase()}`;
      }
      return `${baseUrl}/locations`;

    case 'blog':
      if (data?.blogPost) {
        return `${baseUrl}/blog/${data.blogPost.slug}`;
      }
      if (data?.slug) {
        return `${baseUrl}/blog/${data.slug}`;
      }
      return `${baseUrl}/blog`;

    case 'guide':
      if (data?.propertyType) {
        return `${baseUrl}/guide/${data.propertyType}`;
      }
      return `${baseUrl}/guide`;

    case 'compare':
      return `${baseUrl}/compare`;

    case 'home':
    default:
      return baseUrl;
  }
}

/**
 * Check if URL is canonical
 */
export function isCanonicalUrl(url: string): boolean {
  const canonical = generateCanonical('home');
  return url === canonical || url.startsWith(canonical);
}

/**
 * Get canonical URL from current page URL
 */
export function getCanonicalFromUrl(url: string): string {
  try {
    const urlObj = new URL(url);
    const pathname = urlObj.pathname;
    const searchParams = urlObj.searchParams;

    // Remove trailing slash
    const cleanPath = pathname.replace(/\/$/, '');

    // Project page
    if (cleanPath.startsWith('/projects/')) {
      const slug = cleanPath.replace('/projects/', '');
      return generateCanonical('project', { slug });
    }

    // Property type page
    if (cleanPath.startsWith('/property-types/')) {
      const type = cleanPath.replace('/property-types/', '');
      const city = searchParams.get('city') || undefined;
      return generateCanonical('property-type', { propertyType: type, city });
    }

    // Location page
    if (cleanPath.startsWith('/locations/')) {
      const parts = cleanPath.replace('/locations/', '').split('/');
      if (parts.length === 2) {
        return generateCanonical('location', {
          city: parts[0],
          locality: parts[1].replace(/-/g, ' '),
        });
      }
      if (parts.length === 1) {
        return generateCanonical('location', { city: parts[0] });
      }
    }

    // Blog page
    if (cleanPath.startsWith('/blog/')) {
      const slug = cleanPath.replace('/blog/', '');
      return generateCanonical('blog', { slug });
    }

    // Guide page
    if (cleanPath.startsWith('/guide/')) {
      const type = cleanPath.replace('/guide/', '');
      return generateCanonical('guide', { propertyType: type });
    }

    // Compare page
    if (cleanPath === '/compare') {
      return generateCanonical('compare');
    }

    // Homepage
    return generateCanonical('home');
  } catch (error) {
    return baseUrl;
  }
}

/**
 * Generate canonical tag HTML
 */
export function generateCanonicalTag(
  pageType: PageType,
  data?: {
    project?: PropertyProject;
    propertyType?: string;
    city?: string;
    locality?: string;
    blogPost?: BlogPost;
    slug?: string;
  }
): string {
  const canonicalUrl = generateCanonical(pageType, data);
  return `<link rel="canonical" href="${canonicalUrl}" />`;
}

