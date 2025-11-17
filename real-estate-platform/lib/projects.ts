/**
 * Utility Functions for Project Data Management
 * Functions to query, filter, and manipulate project data
 */

import { PropertyProject, PropertyType, PropertyConfiguration, PropertyStatus, ProjectFilters, SearchQuery, SearchResults, ProjectSortOption } from '@/types';
import projectConfigs from '@/config/projectConfigs.json';

// Type assertion for project configs
const projects = projectConfigs.projects as PropertyProject[];

/**
 * Get all projects
 */
export function getAllProjects(): PropertyProject[] {
  return projects;
}

/**
 * Get project by ID
 */
export function getProjectById(id: string): PropertyProject | undefined {
  return projects.find(project => project.id === id);
}

/**
 * Get project by slug
 */
export function getProjectBySlug(slug: string): PropertyProject | undefined {
  return projects.find(project => project.slug === slug);
}

/**
 * Get projects by property type
 */
export function getProjectsByPropertyType(propertyType: PropertyType): PropertyProject[] {
  return projects.filter(project => project.propertyType === propertyType);
}

/**
 * Get projects by location (city)
 */
export function getProjectsByCity(city: string): PropertyProject[] {
  return projects.filter(project => 
    project.location.city.toLowerCase() === city.toLowerCase()
  );
}

/**
 * Get projects by location (locality)
 */
export function getProjectsByLocation(locality: string, city?: string): PropertyProject[] {
  return projects.filter(project => {
    const matchesLocality = project.location.locality.toLowerCase() === locality.toLowerCase();
    if (city) {
      return matchesLocality && project.location.city.toLowerCase() === city.toLowerCase();
    }
    return matchesLocality;
  });
}

/**
 * Get projects by state
 */
export function getProjectsByState(state: string): PropertyProject[] {
  return projects.filter(project => 
    project.location.state.toLowerCase() === state.toLowerCase()
  );
}

/**
 * Get projects by developer
 */
export function getProjectsByDeveloper(developerId: string): PropertyProject[] {
  return projects.filter(project => project.developer.id === developerId);
}

/**
 * Get projects by property status
 */
export function getProjectsByStatus(status: PropertyStatus): PropertyProject[] {
  return projects.filter(project => project.propertyStatus === status);
}

/**
 * Get featured projects
 */
export function getFeaturedProjects(limit?: number): PropertyProject[] {
  const featured = projects
    .filter(project => project.featured === true)
    .sort((a, b) => (a.featuredOrder || 0) - (b.featuredOrder || 0));
  
  return limit ? featured.slice(0, limit) : featured;
}

/**
 * Get ready-to-move projects
 */
export function getReadyToMoveProjects(): PropertyProject[] {
  return projects.filter(project => project.propertyStatus === PropertyStatus.READY_TO_MOVE);
}

/**
 * Get RERA approved projects
 */
export function getRERAApprovedProjects(): PropertyProject[] {
  return projects.filter(project => project.specifications.reraApproved === true);
}

/**
 * Filter projects with multiple criteria
 */
export function filterProjects(filters: ProjectFilters): PropertyProject[] {
  let filtered = [...projects];

  // Filter by property type
  if (filters.propertyType && filters.propertyType.length > 0) {
    filtered = filtered.filter(project => 
      filters.propertyType!.includes(project.propertyType)
    );
  }

  // Filter by property status
  if (filters.propertyStatus && filters.propertyStatus.length > 0) {
    filtered = filtered.filter(project => 
      filters.propertyStatus!.includes(project.propertyStatus)
    );
  }

  // Filter by city
  if (filters.city && filters.city.length > 0) {
    filtered = filtered.filter(project => 
      filters.city!.some(city => 
        project.location.city.toLowerCase() === city.toLowerCase()
      )
    );
  }

  // Filter by locality
  if (filters.locality && filters.locality.length > 0) {
    filtered = filtered.filter(project => 
      filters.locality!.some(locality => 
        project.location.locality.toLowerCase() === locality.toLowerCase()
      )
    );
  }

  // Filter by configuration
  if (filters.configuration && filters.configuration.length > 0) {
    filtered = filtered.filter(project => 
      project.configurations.some(config => 
        filters.configuration!.includes(config.type)
      )
    );
  }

  // Filter by price range
  if (filters.minPrice !== undefined || filters.maxPrice !== undefined) {
    filtered = filtered.filter(project => {
      const projectPrice = getProjectMinPrice(project);
      const maxPrice = getProjectMaxPrice(project);
      
      if (filters.minPrice !== undefined && maxPrice < filters.minPrice) {
        return false;
      }
      if (filters.maxPrice !== undefined && projectPrice > filters.maxPrice) {
        return false;
      }
      return true;
    });
  }

  // Filter by area range
  if (filters.minArea !== undefined || filters.maxArea !== undefined) {
    filtered = filtered.filter(project => {
      const minArea = Math.min(...project.configurations.map(c => c.carpetArea));
      const maxArea = Math.max(...project.configurations.map(c => c.carpetArea));
      
      if (filters.minArea !== undefined && maxArea < filters.minArea) {
        return false;
      }
      if (filters.maxArea !== undefined && minArea > filters.maxArea) {
        return false;
      }
      return true;
    });
  }

  // Filter by developer
  if (filters.developer && filters.developer.length > 0) {
    filtered = filtered.filter(project => 
      filters.developer!.includes(project.developer.id)
    );
  }

  // Filter by RERA approved
  if (filters.reraApproved !== undefined) {
    filtered = filtered.filter(project => 
      project.specifications.reraApproved === filters.reraApproved
    );
  }

  // Filter by ready to move
  if (filters.readyToMove !== undefined) {
    filtered = filtered.filter(project => 
      filters.readyToMove 
        ? project.propertyStatus === PropertyStatus.READY_TO_MOVE
        : project.propertyStatus !== PropertyStatus.READY_TO_MOVE
    );
  }

  // Filter by featured
  if (filters.featured !== undefined) {
    filtered = filtered.filter(project => project.featured === filters.featured);
  }

  return filtered;
}

/**
 * Search projects with query and filters
 */
export function searchProjects(query: SearchQuery): SearchResults {
  let results = getAllProjects();

  // Apply text search if query provided
  if (query.query) {
    const searchTerm = query.query.toLowerCase();
    results = results.filter(project => 
      project.name.toLowerCase().includes(searchTerm) ||
      project.description.toLowerCase().includes(searchTerm) ||
      project.location.city.toLowerCase().includes(searchTerm) ||
      project.location.locality.toLowerCase().includes(searchTerm) ||
      project.developer.name.toLowerCase().includes(searchTerm) ||
      project.highlights?.some(h => h.toLowerCase().includes(searchTerm))
    );
  }

  // Apply filters
  if (query.filters) {
    results = filterProjects(query.filters);
  }

  // Sort results
  if (query.sortBy) {
    results = sortProjects(results, query.sortBy);
  }

  // Pagination
  const page = query.page || 1;
  const limit = query.limit || 12;
  const total = results.length;
  const totalPages = Math.ceil(total / limit);
  const startIndex = (page - 1) * limit;
  const endIndex = startIndex + limit;
  const paginatedResults = results.slice(startIndex, endIndex);

  return {
    projects: paginatedResults,
    total,
    page,
    limit,
    totalPages,
  };
}

/**
 * Sort projects
 */
export function sortProjects(
  projects: PropertyProject[],
  sortBy: ProjectSortOption
): PropertyProject[] {
  const sorted = [...projects];

  switch (sortBy) {
    case 'price_asc':
      return sorted.sort((a, b) => getProjectMinPrice(a) - getProjectMinPrice(b));
    
    case 'price_desc':
      return sorted.sort((a, b) => getProjectMaxPrice(b) - getProjectMaxPrice(a));
    
    case 'area_asc':
      return sorted.sort((a, b) => {
        const minAreaA = Math.min(...a.configurations.map(c => c.carpetArea));
        const minAreaB = Math.min(...b.configurations.map(c => c.carpetArea));
        return minAreaA - minAreaB;
      });
    
    case 'area_desc':
      return sorted.sort((a, b) => {
        const maxAreaA = Math.max(...a.configurations.map(c => c.carpetArea));
        const maxAreaB = Math.max(...b.configurations.map(c => c.carpetArea));
        return maxAreaB - maxAreaA;
      });
    
    case 'newest':
      return sorted.sort((a, b) => {
        const dateA = new Date(a.publishedAt || a.createdAt || '').getTime();
        const dateB = new Date(b.publishedAt || b.createdAt || '').getTime();
        return dateB - dateA;
      });
    
    case 'oldest':
      return sorted.sort((a, b) => {
        const dateA = new Date(a.publishedAt || a.createdAt || '').getTime();
        const dateB = new Date(b.publishedAt || b.createdAt || '').getTime();
        return dateA - dateB;
      });
    
    case 'featured':
      return sorted.sort((a, b) => {
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        return (a.featuredOrder || 0) - (b.featuredOrder || 0);
      });
    
    case 'name_asc':
      return sorted.sort((a, b) => a.name.localeCompare(b.name));
    
    case 'name_desc':
      return sorted.sort((a, b) => b.name.localeCompare(a.name));
    
    default:
      return sorted;
  }
}

/**
 * Get minimum price for a project
 */
export function getProjectMinPrice(project: PropertyProject): number {
  if (project.price.type === 'fixed' && project.price.amount) {
    return project.price.amount;
  }
  if (project.price.type === 'range' && project.price.minAmount) {
    return project.price.minAmount;
  }
  if (project.price.type === 'per_sqft' && project.price.perSqft) {
    const minArea = Math.min(...project.configurations.map(c => c.carpetArea));
    return minArea * project.price.perSqft;
  }
  // For on_request, return 0 or a very high number
  return 0;
}

/**
 * Get maximum price for a project
 */
export function getProjectMaxPrice(project: PropertyProject): number {
  if (project.price.type === 'fixed' && project.price.amount) {
    return project.price.amount;
  }
  if (project.price.type === 'range' && project.price.maxAmount) {
    return project.price.maxAmount;
  }
  if (project.price.type === 'per_sqft' && project.price.perSqft) {
    const maxArea = Math.max(...project.configurations.map(c => c.carpetArea));
    return maxArea * project.price.perSqft;
  }
  // For on_request, return 0 or a very high number
  return 0;
}

/**
 * Get all unique cities
 */
export function getAllCities(): string[] {
  const cities = new Set(projects.map(project => project.location.city));
  return Array.from(cities).sort();
}

/**
 * Get all unique localities for a city
 */
export function getLocalitiesByCity(city: string): string[] {
  const localities = new Set(
    projects
      .filter(project => project.location.city.toLowerCase() === city.toLowerCase())
      .map(project => project.location.locality)
  );
  return Array.from(localities).sort();
}

/**
 * Get all localities by city (alias for consistency)
 */
export function getAllLocalitiesByCity(city: string): string[] {
  return getLocalitiesByCity(city);
}

/**
 * Get all unique developers
 */
export function getAllDevelopers() {
  const developerMap = new Map();
  projects.forEach(project => {
    if (!developerMap.has(project.developer.id)) {
      developerMap.set(project.developer.id, project.developer);
    }
  });
  return Array.from(developerMap.values());
}

/**
 * Get related projects (same city, same property type, different project)
 */
export function getRelatedProjects(
  projectId: string,
  limit: number = 4
): PropertyProject[] {
  const project = getProjectById(projectId);
  if (!project) return [];

  return projects
    .filter(p => 
      p.id !== projectId &&
      (p.location.city === project.location.city || 
       p.propertyType === project.propertyType)
    )
    .slice(0, limit);
}

/**
 * Get projects statistics
 */
export function getProjectsStats() {
  const stats = {
    totalProjects: projects.length,
    totalDevelopers: new Set(projects.map(p => p.developer.id)).size,
    totalCities: new Set(projects.map(p => p.location.city)).size,
    totalLocalities: new Set(projects.map(p => `${p.location.city}-${p.location.locality}`)).size,
    projectsByType: {} as Record<PropertyType, number>,
    projectsByStatus: {} as Record<PropertyStatus, number>,
    projectsByCity: {} as Record<string, number>,
  };

  // Count by type
  Object.values(PropertyType).forEach(type => {
    stats.projectsByType[type] = projects.filter(p => p.propertyType === type).length;
  });

  // Count by status
  Object.values(PropertyStatus).forEach(status => {
    stats.projectsByStatus[status] = projects.filter(p => p.propertyStatus === status).length;
  });

  // Count by city
  projects.forEach(project => {
    const city = project.location.city;
    stats.projectsByCity[city] = (stats.projectsByCity[city] || 0) + 1;
  });

  return stats;
}

