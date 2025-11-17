/**
 * Internal Linking Strategy Component
 * 
 * Automatically generates relevant internal links for any project.
 * Improves SEO through strategic internal linking.
 */

import { PropertyProject, BlogPost } from '@/types';
import {
  getRelatedProjects,
  getProjectsByPropertyType,
  getProjectsByLocation,
  getProjectsByCity,
} from './projects';
import { formatPropertyTypeName } from './utils';

export interface InternalLink {
  url: string;
  text: string;
  type: 'project' | 'property-type' | 'location' | 'blog' | 'guide';
  priority?: 'high' | 'medium' | 'low';
}

/**
 * Generate related project links
 */
export function generateRelatedProjectLinks(
  currentProject: PropertyProject,
  limit: number = 4
): InternalLink[] {
  const relatedProjects = getRelatedProjects(currentProject.id, limit);
  
  return relatedProjects.map((project) => ({
    url: `/projects/${project.slug}`,
    text: project.name,
    type: 'project',
    priority: 'high',
  }));
}

/**
 * Generate related blog links based on project
 */
export function generateRelatedBlogLinks(
  project: PropertyProject,
  blogPosts: BlogPost[] = [],
  limit: number = 3
): InternalLink[] {
  const links: InternalLink[] = [];
  const typeName = formatPropertyTypeName(project.propertyType).toLowerCase();
  const city = project.location.city.toLowerCase();

  // Find blog posts related to property type or location
  const relatedPosts = blogPosts
    .filter((post) => {
      const content = `${post.title} ${post.content}`.toLowerCase();
      return (
        content.includes(typeName) ||
        content.includes(city) ||
        content.includes(project.location.locality.toLowerCase())
      );
    })
    .slice(0, limit);

  relatedPosts.forEach((post) => {
    links.push({
      url: `/blog/${post.slug}`,
      text: post.title,
      type: 'blog',
      priority: 'medium',
    });
  });

  // Add generic guide links
  links.push({
    url: `/guide/${project.propertyType}`,
    text: `${formatPropertyTypeName(project.propertyType)} Buyer's Guide`,
    type: 'guide',
    priority: 'medium',
  });

  return links;
}

/**
 * Generate related location links
 */
export function generateRelatedLocationLinks(
  project: PropertyProject,
  limit: number = 6
): InternalLink[] {
  const links: InternalLink[] = [];
  const city = project.location.city;
  const currentLocality = project.location.locality;

  // Get projects in same city, different localities
  const cityProjects = getProjectsByCity(city);
  const localities = new Set(
    cityProjects
      .filter((p) => p.location.locality !== currentLocality)
      .map((p) => p.location.locality)
  );

  Array.from(localities)
    .slice(0, limit)
    .forEach((locality) => {
      links.push({
        url: `/locations/${city.toLowerCase()}/${locality.toLowerCase().replace(/\s+/g, '-')}`,
        text: `Properties in ${locality}, ${city}`,
        type: 'location',
        priority: 'medium',
      });
    });

  // Add city-level link
  links.push({
    url: `/locations/${city.toLowerCase()}`,
    text: `All Properties in ${city}`,
    type: 'location',
    priority: 'high',
  });

  return links;
}

/**
 * Generate property type links
 */
export function generatePropertyTypeLinks(
  project: PropertyProject
): InternalLink[] {
  const links: InternalLink[] = [];
  const typeName = formatPropertyTypeName(project.propertyType);

  // Same property type in different locations
  links.push({
    url: `/property-types/${project.propertyType}`,
    text: `All ${typeName} Projects`,
    type: 'property-type',
    priority: 'high',
  });

  links.push({
    url: `/property-types/${project.propertyType}?city=${project.location.city.toLowerCase()}`,
    text: `${typeName} in ${project.location.city}`,
    type: 'property-type',
    priority: 'high',
  });

  return links;
}

/**
 * Generate comprehensive internal links for a project
 */
export function generateAllInternalLinks(
  project: PropertyProject,
  blogPosts: BlogPost[] = []
): {
  relatedProjects: InternalLink[];
  relatedBlogs: InternalLink[];
  relatedLocations: InternalLink[];
  propertyTypes: InternalLink[];
  all: InternalLink[];
} {
  const relatedProjects = generateRelatedProjectLinks(project);
  const relatedBlogs = generateRelatedBlogLinks(project, blogPosts);
  const relatedLocations = generateRelatedLocationLinks(project);
  const propertyTypes = generatePropertyTypeLinks(project);

  return {
    relatedProjects,
    relatedBlogs,
    relatedLocations,
    propertyTypes,
    all: [
      ...relatedProjects,
      ...relatedBlogs,
      ...relatedLocations,
      ...propertyTypes,
    ],
  };
}

/**
 * Generate contextual links based on page content
 */
export function generateContextualLinks(
  project: PropertyProject,
  context: 'overview' | 'amenities' | 'location' | 'pricing'
): InternalLink[] {
  const links: InternalLink[] = [];

  switch (context) {
    case 'amenities':
      // Link to projects with similar amenities
      links.push({
        url: `/property-types/${project.propertyType}?amenities=swimming_pool`,
        text: 'More Projects with Swimming Pool',
        type: 'property-type',
        priority: 'low',
      });
      break;

    case 'location':
      // Link to nearby locations
      const nearbyLinks = generateRelatedLocationLinks(project, 3);
      links.push(...nearbyLinks);
      break;

    case 'pricing':
      // Link to projects in similar price range
      links.push({
        url: `/property-types/${project.propertyType}?price_min=${project.price.minAmount || 0}`,
        text: 'Similar Price Range Projects',
        type: 'property-type',
        priority: 'medium',
      });
      break;

    case 'overview':
    default:
      // General links
      links.push(...generatePropertyTypeLinks(project));
      links.push(...generateRelatedLocationLinks(project, 2));
      break;
  }

  return links;
}

/**
 * Generate breadcrumb links
 */
export function generateBreadcrumbLinks(
  project?: PropertyProject,
  pageType: 'project' | 'property-type' | 'location' | 'blog' | 'guide' = 'project',
  additionalData?: {
    propertyType?: string;
    city?: string;
    locality?: string;
  }
): Array<{ name: string; url: string }> {
  const breadcrumbs: Array<{ name: string; url: string }> = [
    { name: 'Home', url: '/' },
  ];

  switch (pageType) {
    case 'project':
      if (project) {
        breadcrumbs.push(
          { name: 'Projects', url: '/projects' },
          {
            name: formatPropertyTypeName(project.propertyType),
            url: `/property-types/${project.propertyType}`,
          },
          { name: project.name, url: `/projects/${project.slug}` }
        );
      }
      break;

    case 'property-type':
      if (additionalData?.propertyType) {
        breadcrumbs.push({
          name: formatPropertyTypeName(additionalData.propertyType),
          url: `/property-types/${additionalData.propertyType}`,
        });
      }
      break;

    case 'location':
      if (additionalData?.city) {
        breadcrumbs.push({
          name: additionalData.city,
          url: `/locations/${additionalData.city.toLowerCase()}`,
        });
        if (additionalData.locality) {
          breadcrumbs.push({
            name: additionalData.locality,
            url: `/locations/${additionalData.city.toLowerCase()}/${additionalData.locality.toLowerCase().replace(/\s+/g, '-')}`,
          });
        }
      }
      break;

    case 'blog':
      breadcrumbs.push({ name: 'Blog', url: '/blog' });
      break;

    case 'guide':
      breadcrumbs.push({ name: 'Guides', url: '/guide' });
      if (additionalData?.propertyType) {
        breadcrumbs.push({
          name: `${formatPropertyTypeName(additionalData.propertyType)} Guide`,
          url: `/guide/${additionalData.propertyType}`,
        });
      }
      break;
  }

  return breadcrumbs;
}

