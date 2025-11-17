/**
 * Keyword Extraction and Generation Utility
 * 
 * Automatically creates keyword arrays from project data.
 * Includes location, property type, configuration variations.
 * Generates long-tail keywords for better SEO.
 */

import { PropertyProject, PropertyType, PropertyConfiguration } from '@/types';
import { formatPropertyTypeName } from './utils';

/**
 * Generate keywords from project data
 */
export function generateKeywordsFromProject(project: PropertyProject): string[] {
  const keywords: string[] = [];

  // Basic project keywords
  keywords.push(project.name);
  keywords.push(`${project.name} ${project.location.city}`);
  keywords.push(`${project.name} ${project.location.locality}`);

  // Property type keywords
  const typeName = formatPropertyTypeName(project.propertyType);
  keywords.push(typeName.toLowerCase());
  keywords.push(`${typeName.toLowerCase()} in ${project.location.city}`);
  keywords.push(`${typeName.toLowerCase()} in ${project.location.locality}`);
  keywords.push(`${typeName.toLowerCase()} ${project.location.city}`);
  keywords.push(`${typeName.toLowerCase()} ${project.location.locality}`);

  // Configuration keywords
  project.configurations.forEach((config) => {
    const configName = config.type.replace('_', ' ').toLowerCase();
    keywords.push(`${configName} in ${project.location.city}`);
    keywords.push(`${configName} in ${project.location.locality}`);
    keywords.push(`${configName} ${project.location.city}`);
    keywords.push(`${configName} near ${project.location.locality}`);
  });

  // Location-based keywords
  keywords.push(`properties in ${project.location.locality}`);
  keywords.push(`real estate ${project.location.locality}`);
  keywords.push(`${project.location.locality} ${project.location.city}`);
  keywords.push(`${project.location.locality} properties`);
  keywords.push(`${project.location.locality} real estate`);

  // Price-based keywords
  if (project.price.type !== 'on_request') {
    keywords.push(`${typeName.toLowerCase()} under ${formatPrice(project.price)}`);
    keywords.push(`affordable ${typeName.toLowerCase()} ${project.location.city}`);
  }

  // Developer keywords
  keywords.push(`${project.developer.name} projects`);
  keywords.push(`${project.developer.name} ${project.location.city}`);

  // RERA keywords
  if (project.specifications.reraApproved) {
    keywords.push(`rera approved ${typeName.toLowerCase()} ${project.location.city}`);
    keywords.push(`rera approved projects ${project.location.locality}`);
  }

  // Amenity-based keywords
  if (project.amenities.swimmingPool) {
    keywords.push(`${typeName.toLowerCase()} with pool ${project.location.city}`);
  }
  if (project.amenities.gym) {
    keywords.push(`${typeName.toLowerCase()} with gym ${project.location.city}`);
  }

  // Status-based keywords
  if (project.propertyStatus === 'ready_to_move') {
    keywords.push(`ready to move ${typeName.toLowerCase()} ${project.location.city}`);
    keywords.push(`ready possession ${typeName.toLowerCase()} ${project.location.locality}`);
  }

  // Long-tail keywords
  keywords.push(`best ${typeName.toLowerCase()} in ${project.location.city}`);
  keywords.push(`luxury ${typeName.toLowerCase()} ${project.location.locality}`);
  keywords.push(`premium ${typeName.toLowerCase()} ${project.location.city}`);
  keywords.push(`${typeName.toLowerCase()} investment ${project.location.city}`);
  keywords.push(`buy ${typeName.toLowerCase()} ${project.location.locality}`);

  // Remove duplicates and return
  return Array.from(new Set(keywords.map(k => k.toLowerCase())));
}

/**
 * Generate keywords for property type page
 */
export function generateKeywordsForPropertyType(
  propertyType: PropertyType,
  city?: string
): string[] {
  const keywords: string[] = [];
  const typeName = formatPropertyTypeName(propertyType).toLowerCase();
  const location = city || 'bangalore';

  keywords.push(typeName);
  keywords.push(`${typeName} in ${location}`);
  keywords.push(`${typeName} ${location}`);
  keywords.push(`${typeName} projects ${location}`);
  keywords.push(`${typeName} for sale ${location}`);
  keywords.push(`buy ${typeName} ${location}`);
  keywords.push(`${typeName} investment ${location}`);
  keywords.push(`best ${typeName} ${location}`);
  keywords.push(`luxury ${typeName} ${location}`);
  keywords.push(`premium ${typeName} ${location}`);
  keywords.push(`new ${typeName} projects ${location}`);
  keywords.push(`rera approved ${typeName} ${location}`);

  // Configuration variations
  const configs = ['1BHK', '2BHK', '3BHK', '4BHK', '5BHK'];
  configs.forEach((config) => {
    keywords.push(`${config} ${typeName} ${location}`);
    keywords.push(`${config} ${typeName} in ${location}`);
  });

  return Array.from(new Set(keywords));
}

/**
 * Generate keywords for location page
 */
export function generateKeywordsForLocation(
  city: string,
  locality: string
): string[] {
  const keywords: string[] = [];

  keywords.push(`real estate ${locality}`);
  keywords.push(`properties ${locality} ${city}`);
  keywords.push(`${locality} ${city} properties`);
  keywords.push(`${locality} real estate`);
  keywords.push(`buy property ${locality}`);
  keywords.push(`investment ${locality} ${city}`);
  keywords.push(`best properties ${locality}`);
  keywords.push(`${locality} apartments`);
  keywords.push(`${locality} villas`);
  keywords.push(`${locality} plots`);
  keywords.push(`new projects ${locality}`);
  keywords.push(`under construction ${locality}`);

  // Property type combinations
  ['villa', 'apartment', 'plot', 'commercial'].forEach((type) => {
    keywords.push(`${type} in ${locality}`);
    keywords.push(`${type} ${locality} ${city}`);
    keywords.push(`${locality} ${type} projects`);
  });

  return Array.from(new Set(keywords));
}

/**
 * Generate long-tail keywords
 */
export function generateLongTailKeywords(project: PropertyProject): string[] {
  const keywords: string[] = [];
  const typeName = formatPropertyTypeName(project.propertyType).toLowerCase();

  // Question-based long-tail
  keywords.push(`best ${typeName} in ${project.location.locality} ${project.location.city}`);
  keywords.push(`where to buy ${typeName} in ${project.location.city}`);
  keywords.push(`how to buy ${typeName} in ${project.location.locality}`);
  keywords.push(`is ${project.location.locality} good for ${typeName} investment`);

  // Comparison long-tail
  keywords.push(`${typeName} in ${project.location.locality} vs ${project.location.city}`);
  keywords.push(`best ${typeName} projects near ${project.location.locality}`);

  // Investment long-tail
  keywords.push(`${typeName} investment opportunity ${project.location.city}`);
  keywords.push(`roi ${typeName} ${project.location.locality}`);
  keywords.push(`${typeName} price appreciation ${project.location.city}`);

  // Buyer-specific long-tail
  keywords.push(`${typeName} for nri ${project.location.city}`);
  keywords.push(`${typeName} for hni ${project.location.locality}`);
  keywords.push(`family ${typeName} ${project.location.city}`);

  // Amenity-specific long-tail
  if (project.amenities.swimmingPool) {
    keywords.push(`${typeName} with swimming pool ${project.location.city}`);
  }
  if (project.amenities.gym) {
    keywords.push(`${typeName} with gym ${project.location.locality}`);
  }

  return Array.from(new Set(keywords));
}

/**
 * Generate semantic keywords (related terms)
 */
export function generateSemanticKeywords(project: PropertyProject): string[] {
  const keywords: string[] = [];

  // Synonyms and related terms
  const typeName = formatPropertyTypeName(project.propertyType).toLowerCase();
  
  if (typeName.includes('villa')) {
    keywords.push('luxury homes', 'premium residences', 'gated community', 'villa community');
  }
  if (typeName.includes('apartment')) {
    keywords.push('flats', 'residential apartments', 'condominium', 'apartment complex');
  }
  if (typeName.includes('plot')) {
    keywords.push('land', 'plot for sale', 'residential plot', 'plot investment');
  }

  // Location synonyms
  keywords.push(`${project.location.locality} area`, `${project.location.locality} locality`);
  keywords.push(`near ${project.location.locality}`, `around ${project.location.locality}`);

  // Lifestyle keywords
  keywords.push('premium lifestyle', 'luxury living', 'modern homes', 'smart homes');
  keywords.push('eco-friendly homes', 'sustainable living', 'green buildings');

  return Array.from(new Set(keywords));
}

/**
 * Generate all keywords for a project (comprehensive)
 */
export function generateAllKeywords(project: PropertyProject): {
  primary: string[];
  secondary: string[];
  longTail: string[];
  semantic: string[];
} {
  return {
    primary: generateKeywordsFromProject(project).slice(0, 20),
    secondary: generateKeywordsFromProject(project).slice(20),
    longTail: generateLongTailKeywords(project),
    semantic: generateSemanticKeywords(project),
  };
}

