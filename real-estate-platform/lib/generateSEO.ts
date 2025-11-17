/**
 * SEO Generation Utility
 * 
 * Automatically generates optimized meta tags, schema markup, and Open Graph tags
 * based on project configuration data.
 * 
 * All SEO generation is automatic - add project to config.json = auto SEO
 */

import { PropertyProject, PropertyType, BlogPost } from '@/types';
import { formatPrice, formatArea, formatPropertyTypeName } from './utils';

export type PageType = 'project' | 'property-type' | 'location' | 'blog' | 'guide' | 'home' | 'compare';

export interface MetaTags {
  title: string;
  description: string;
  keywords: string;
  canonical?: string;
}

export interface OpenGraphTags {
  title: string;
  description: string;
  image: string;
  url: string;
  type: string;
  siteName?: string;
  locale?: string;
}

/**
 * Generate optimized meta tags for any page type
 */
export function generateMetaTags(
  project?: PropertyProject,
  pageType: PageType = 'project',
  additionalData?: {
    propertyType?: PropertyType;
    city?: string;
    locality?: string;
    blogPost?: BlogPost;
  }
): MetaTags {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com';

  switch (pageType) {
    case 'project':
      if (!project) {
        return {
          title: 'Project Not Found | Real Estate Platform',
          description: 'The requested project could not be found.',
          keywords: 'real estate, property, project',
        };
      }

      const projectTitle = project.seoTitle || 
        `${formatPropertyTypeName(project.propertyType)} in ${project.location.locality}, ${project.location.city} - ${project.name} | Starting at ${formatPrice(project.price)}`;

      const projectDescription = project.seoDescription || 
        `${project.name} offers premium ${formatPropertyTypeName(project.propertyType).toLowerCase()} in ${project.location.locality}, ${project.location.city}. ${project.shortDescription || project.description.slice(0, 100)}. RERA Approved. Book site visit now!`;

      const projectKeywords = project.seoKeywords?.join(', ') || 
        generateKeywordsFromProject(project).join(', ');

      return {
        title: truncateTitle(projectTitle),
        description: truncateDescription(projectDescription),
        keywords: projectKeywords,
        canonical: `${baseUrl}/projects/${project.slug}`,
      };

    case 'property-type':
      if (!additionalData?.propertyType) {
        return {
          title: 'Property Types | Real Estate Platform',
          description: 'Browse all property types available.',
          keywords: 'real estate, property types',
        };
      }

      const typeName = formatPropertyTypeName(additionalData.propertyType);
      const city = additionalData.city || 'Bangalore';
      
      const typeTitle = `${typeName} in ${city} | Find Best ${typeName} Projects | Real Estate Platform`;
      const typeDescription = `Discover premium ${typeName.toLowerCase()} projects in ${city}. Browse ${typeName.toLowerCase()} listings with prices, amenities, and location details. RERA approved projects.`;
      const typeKeywords = `${typeName.toLowerCase()}, ${typeName.toLowerCase()} in ${city}, ${typeName.toLowerCase()} projects, ${typeName.toLowerCase()} for sale, ${typeName.toLowerCase()} investment ${city.toLowerCase()}`;

      return {
        title: truncateTitle(typeTitle),
        description: truncateDescription(typeDescription),
        keywords: typeKeywords,
        canonical: `${baseUrl}/property-types/${additionalData.propertyType}${additionalData.city ? `?city=${additionalData.city.toLowerCase()}` : ''}`,
      };

    case 'location':
      if (!additionalData?.city || !additionalData?.locality) {
        return {
          title: 'Locations | Real Estate Platform',
          description: 'Browse properties by location.',
          keywords: 'real estate, locations',
        };
      }

      const locality = additionalData.locality;
      const locationCity = additionalData.city;
      
      const locationTitle = `Real Estate in ${locality}, ${locationCity} | Properties & Projects`;
      const locationDescription = `Find the best properties in ${locality}, ${locationCity}. Browse projects with prices, amenities, and location details. Prime location with excellent connectivity.`;
      const locationKeywords = `${locality} ${locationCity}, properties in ${locality}, real estate ${locality}, ${locality} projects, ${locality} apartments, ${locality} villas`;

      return {
        title: truncateTitle(locationTitle),
        description: truncateDescription(locationDescription),
        keywords: locationKeywords,
        canonical: `${baseUrl}/locations/${locationCity.toLowerCase()}/${locality.toLowerCase().replace(/\s+/g, '-')}`,
      };

    case 'blog':
      if (!additionalData?.blogPost) {
        return {
          title: 'Blog | Real Estate Platform',
          description: 'Read the latest real estate insights and guides.',
          keywords: 'real estate blog, property guides',
        };
      }

      const blog = additionalData.blogPost;
      const blogTitle = blog.seoTitle || `${blog.title} | Real Estate Blog`;
      const blogDescription = blog.seoDescription || blog.excerpt || blog.content.slice(0, 155);

      return {
        title: truncateTitle(blogTitle),
        description: truncateDescription(blogDescription),
        keywords: blog.seoKeywords?.join(', ') || blog.tags?.join(', ') || 'real estate, property',
        canonical: `${baseUrl}/blog/${blog.slug}`,
      };

    case 'guide':
      if (!additionalData?.propertyType) {
        return {
          title: 'Buyer Guides | Real Estate Platform',
          description: 'Complete guides for buying real estate properties.',
          keywords: 'buyer guide, real estate guide',
        };
      }

      const guideType = formatPropertyTypeName(additionalData.propertyType);
      const guideTitle = `Complete Guide to Buying ${guideType} in Bangalore | ${guideType} Buyer's Guide`;
      const guideDescription = `Complete guide to buying ${guideType.toLowerCase()} in Bangalore. Learn about prices, amenities, locations, legal aspects, and find the best ${guideType.toLowerCase()} projects.`;

      return {
        title: truncateTitle(guideTitle),
        description: truncateDescription(guideDescription),
        keywords: `${guideType.toLowerCase()} buyer guide, how to buy ${guideType.toLowerCase()}, ${guideType.toLowerCase()} investment guide, ${guideType.toLowerCase()} in bangalore`,
        canonical: `${baseUrl}/guide/${additionalData.propertyType}`,
      };

    case 'home':
      return {
        title: 'Real Estate Platform - Find Your Dream Home | Premium Properties',
        description: 'Discover premium real estate projects across India. Find villas, apartments, plots, and commercial spaces with world-class amenities.',
        keywords: 'real estate, property, villas, apartments, plots, commercial, bangalore, india',
        canonical: baseUrl,
      };

    case 'compare':
      return {
        title: 'Compare Projects | Side-by-Side Comparison | Real Estate Platform',
        description: 'Compare up to 4 real estate projects side by side. Make informed decisions with detailed comparisons.',
        keywords: 'compare properties, project comparison, real estate comparison',
        canonical: `${baseUrl}/compare`,
      };

    default:
      return {
        title: 'Real Estate Platform',
        description: 'Discover premium real estate projects.',
        keywords: 'real estate, property',
      };
  }
}

/**
 * Generate comprehensive schema markup for projects
 */
export function generateSchemaMarkup(project: PropertyProject): object {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com';
  const minArea = Math.min(...project.configurations.map(c => c.carpetArea));
  const maxArea = Math.max(...project.configurations.map(c => c.carpetArea));

  // Main ResidentialComplex Schema
  const residentialComplex = {
    '@context': 'https://schema.org',
    '@type': 'ResidentialComplex',
    '@id': `${baseUrl}/projects/${project.slug}#project`,
    name: project.name,
    description: project.description,
    image: project.images?.hero || project.images?.gallery || [],
    address: {
      '@type': 'PostalAddress',
      streetAddress: project.location.address,
      addressLocality: project.location.locality,
      addressRegion: project.location.state,
      postalCode: project.location.pincode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: project.location.coordinates.latitude,
      longitude: project.location.coordinates.longitude,
    },
    developer: {
      '@type': 'Organization',
      '@id': `${baseUrl}/projects/${project.slug}#developer`,
      name: project.developer.name,
      url: project.developer.website,
      logo: project.developer.logo,
    },
    numberOfBedrooms: project.configurations[0]?.bedrooms || 0,
    numberOfBathroomsTotal: project.configurations[0]?.bathrooms || 0,
    numberOfAccommodationUnits: project.specifications.totalUnits,
    floorSize: {
      '@type': 'QuantitativeValue',
      minValue: minArea,
      maxValue: maxArea,
      unitCode: 'SQM',
    },
    url: `${baseUrl}/projects/${project.slug}`,
    telephone: project.developer.phone,
    email: project.developer.email,
    priceRange: formatPrice(project.price),
    ...(project.specifications.reraApproved && {
      identifier: {
        '@type': 'PropertyValue',
        name: 'RERA Registration Number',
        value: project.specifications.reraNumber || 'Available on request',
      },
    }),
    amenityFeature: generateAmenityFeatures(project.amenities),
  };

  // Product/Offer Schema
  const productOffer = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': `${baseUrl}/projects/${project.slug}#product`,
    name: `${project.name} ${formatPropertyTypeName(project.propertyType)}`,
    description: project.description,
    image: project.images?.hero || [],
    brand: {
      '@type': 'Brand',
      name: project.developer.name,
    },
    category: 'Real Estate',
    offers: project.configurations.map((config) => ({
      '@type': 'Offer',
      name: `${project.name} - ${config.type}`,
      description: `${config.type} with ${formatArea(config.carpetArea)} carpet area`,
      price: config.price?.amount || config.price?.minAmount || 'On Request',
      priceCurrency: 'INR',
      availability: config.availability === 'available' 
        ? 'https://schema.org/InStock'
        : 'https://schema.org/PreOrder',
      url: `${baseUrl}/projects/${project.slug}`,
      areaServed: { '@type': 'Country', name: 'India' },
    })),
    ...(project.developer.rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: project.developer.rating,
        reviewCount: project.developer.reviewsCount || 0,
        bestRating: 5,
        worstRating: 1,
      },
    }),
  };

  // LocalBusiness Schema
  const localBusiness = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': `${baseUrl}/projects/${project.slug}#business`,
    name: project.name,
    description: project.description,
    url: `${baseUrl}/projects/${project.slug}`,
    logo: project.developer.logo,
    image: project.images?.hero || [],
    telephone: project.developer.phone,
    email: project.developer.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: project.location.address,
      addressLocality: project.location.locality,
      addressRegion: project.location.state,
      postalCode: project.location.pincode,
      addressCountry: 'IN',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: project.location.coordinates.latitude,
      longitude: project.location.coordinates.longitude,
    },
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '09:00',
      closes: '19:00',
    },
    priceRange: '$$$',
  };

  // Organization Schema
  const organization = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${baseUrl}/projects/${project.slug}#organization`,
    name: project.developer.name,
    alternateName: project.developer.legalName,
    url: project.developer.website,
    logo: project.developer.logo,
    description: project.developer.description,
    address: {
      '@type': 'PostalAddress',
      addressLocality: project.location.city,
      addressRegion: project.location.state,
      addressCountry: 'IN',
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: project.developer.phone,
      contactType: 'Sales',
      email: project.developer.email,
      areaServed: 'IN',
      availableLanguage: ['English', 'Hindi', 'Kannada'],
    },
    ...(project.developer.socialMedia && {
      sameAs: Object.values(project.developer.socialMedia).filter(Boolean),
    }),
  };

  return {
    residentialComplex,
    productOffer,
    localBusiness,
    organization,
  };
}

/**
 * Generate Open Graph tags for social media sharing
 */
export function generateOpenGraphTags(
  project?: PropertyProject,
  pageType: PageType = 'project',
  additionalData?: {
    propertyType?: PropertyType;
    city?: string;
    locality?: string;
    blogPost?: BlogPost;
  }
): OpenGraphTags {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com';
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || 'Real Estate Platform';

  switch (pageType) {
    case 'project':
      if (!project) {
        return {
          title: 'Project Not Found',
          description: 'The requested project could not be found.',
          image: `${baseUrl}/images/og-default.jpg`,
          url: baseUrl,
          type: 'website',
          siteName,
          locale: 'en_IN',
        };
      }

      const ogImage = project.images?.hero?.[0] || project.images?.gallery?.[0] || `${baseUrl}/images/og-default.jpg`;
      const ogTitle = project.seoTitle || `${project.name} - ${formatPropertyTypeName(project.propertyType)} in ${project.location.locality}, ${project.location.city}`;
      const ogDescription = project.seoDescription || project.shortDescription || project.description.slice(0, 155);

      return {
        title: ogTitle,
        description: ogDescription,
        image: ogImage,
        url: `${baseUrl}/projects/${project.slug}`,
        type: 'website',
        siteName,
        locale: 'en_IN',
      };

    case 'property-type':
      const typeName = formatPropertyTypeName(additionalData?.propertyType || PropertyType.APARTMENT);
      const city = additionalData?.city || 'Bangalore';
      
      return {
        title: `${typeName} in ${city} | Real Estate Platform`,
        description: `Discover premium ${typeName.toLowerCase()} projects in ${city}.`,
        image: `${baseUrl}/images/og-default.jpg`,
        url: `${baseUrl}/property-types/${additionalData?.propertyType}`,
        type: 'website',
        siteName,
        locale: 'en_IN',
      };

    case 'location':
      const locality = additionalData?.locality || '';
      const locationCity = additionalData?.city || '';
      
      return {
        title: `Real Estate in ${locality}, ${locationCity}`,
        description: `Find the best properties in ${locality}, ${locationCity}.`,
        image: `${baseUrl}/images/og-default.jpg`,
        url: `${baseUrl}/locations/${locationCity.toLowerCase()}/${locality.toLowerCase().replace(/\s+/g, '-')}`,
        type: 'website',
        siteName,
        locale: 'en_IN',
      };

    case 'blog':
      const blog = additionalData?.blogPost;
      if (blog) {
        return {
          title: blog.title,
          description: blog.excerpt || blog.content.slice(0, 155),
          image: blog.featuredImage || `${baseUrl}/images/og-default.jpg`,
          url: `${baseUrl}/blog/${blog.slug}`,
          type: 'article',
          siteName,
          locale: 'en_IN',
        };
      }
      break;

    case 'home':
      return {
        title: 'Real Estate Platform - Find Your Dream Home',
        description: 'Discover premium real estate projects across India.',
        image: `${baseUrl}/images/og-default.jpg`,
        url: baseUrl,
        type: 'website',
        siteName,
        locale: 'en_IN',
      };
  }

  // Default fallback
  return {
    title: 'Real Estate Platform',
    description: 'Discover premium real estate projects.',
    image: `${baseUrl}/images/og-default.jpg`,
    url: baseUrl,
    type: 'website',
    siteName,
    locale: 'en_IN',
  };
}

/**
 * Generate Twitter Card tags
 */
export function generateTwitterCardTags(
  project?: PropertyProject,
  pageType: PageType = 'project',
  additionalData?: any
): {
  card: string;
  site?: string;
  title: string;
  description: string;
  image: string;
} {
  const ogTags = generateOpenGraphTags(project, pageType, additionalData);

  return {
    card: 'summary_large_image',
    site: '@RealEstatePlatform',
    title: ogTags.title,
    description: ogTags.description,
    image: ogTags.image,
  };
}

/**
 * Generate canonical URL
 */
export function generateCanonicalURL(
  project?: PropertyProject,
  pageType: PageType = 'project',
  additionalData?: any
): string {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com';

  switch (pageType) {
    case 'project':
      return project ? `${baseUrl}/projects/${project.slug}` : baseUrl;
    case 'property-type':
      return `${baseUrl}/property-types/${additionalData?.propertyType || ''}`;
    case 'location':
      const city = additionalData?.city?.toLowerCase() || '';
      const locality = additionalData?.locality?.toLowerCase().replace(/\s+/g, '-') || '';
      return `${baseUrl}/locations/${city}/${locality}`;
    case 'blog':
      return `${baseUrl}/blog/${additionalData?.blogPost?.slug || ''}`;
    case 'guide':
      return `${baseUrl}/guide/${additionalData?.propertyType || ''}`;
    case 'compare':
      return `${baseUrl}/compare`;
    default:
      return baseUrl;
  }
}

// Helper Functions

function truncateTitle(title: string, maxLength: number = 60): string {
  if (title.length <= maxLength) return title;
  return title.slice(0, maxLength - 3) + '...';
}

function truncateDescription(description: string, maxLength: number = 155): string {
  if (description.length <= maxLength) return description;
  return description.slice(0, maxLength - 3) + '...';
}

function generateAmenityFeatures(amenities: any): any[] {
  const features: any[] = [];
  
  Object.entries(amenities).forEach(([key, value]) => {
    if (value === true || (typeof value === 'number' && value > 0)) {
      features.push({
        '@type': 'LocationFeatureSpecification',
        name: key.replace(/([A-Z])/g, ' $1').trim(),
        value: true,
      });
    }
  });

  return features;
}

