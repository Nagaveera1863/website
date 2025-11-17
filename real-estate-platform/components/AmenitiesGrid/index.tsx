/**
 * AmenitiesGrid Component
 * 
 * Displays a grid of amenities with icons and labels.
 * Fully configurable with custom icons, colors, and responsive columns.
 * 
 * @component
 * @example
 * ```tsx
 * <AmenitiesGrid
 *   amenities={project.amenities}
 *   columns={{ mobile: 2, tablet: 3, desktop: 4 }}
 *   showIcons={true}
 *   iconColor="blue"
 * />
 * ```
 */

'use client';

import React from 'react';
import { Amenities } from '@/types';
import styles from './AmenitiesGrid.module.css';

export interface AmenitiesGridProps {
  /** Amenities object from project data */
  amenities: Amenities;
  /** Responsive column configuration */
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  /** Show icons */
  showIcons?: boolean;
  /** Icon color theme */
  iconColor?: 'blue' | 'green' | 'purple' | 'orange' | 'red' | 'gray';
  /** Custom icon mapping */
  customIcons?: Record<string, React.ReactNode>;
  /** Show only available amenities */
  showOnlyAvailable?: boolean;
  /** Maximum number of amenities to show (0 = all) */
  maxItems?: number;
  /** Custom className */
  className?: string;
  /** Item click handler */
  onItemClick?: (amenityName: string) => void;
}

// Default icon mapping
const defaultIcons: Record<string, React.ReactNode> = {
  swimmingPool: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M5 12h14M5 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4zm14 0a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm14 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" />
    </svg>
  ),
  gym: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M6.5 6.5h11v11h-11z" />
      <path d="M6.5 6.5l5.5 5.5M12 12l5.5 5.5M17.5 17.5l-5.5-5.5M12 12L6.5 6.5" />
    </svg>
  ),
  clubhouse: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  park: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  joggingTrack: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15 15 0 0 0 0 20M12 2a15 15 0 0 1 0 20" />
    </svg>
  ),
  childrensPlayArea: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  security: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  cctv: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  ),
  powerBackup: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M18 3a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3 3 3 0 0 0 3-3V6a3 3 0 0 0-3-3z" />
      <path d="M3 21h12" />
      <path d="M9 3v18" />
    </svg>
  ),
  parking: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M9 9h6M9 15h6" />
    </svg>
  ),
  lift: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 2v20M8 6l4-4 4 4M8 18l4 4 4-4" />
    </svg>
  ),
  spa: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 2a15 15 0 0 0 0 20M12 2a15 15 0 0 1 0 20" />
    </svg>
  ),
  library: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  businessCenter: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <rect x="2" y="7" width="20" height="14" rx="2" />
      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
    </svg>
  ),
  smartHome: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  rainwaterHarvesting: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z" />
    </svg>
  ),
  solarPower: (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v6M12 17v6M23 12h-6M7 12H1M19.07 4.93l-4.24 4.24M9.17 14.83l-4.24 4.24M19.07 19.07l-4.24-4.24M9.17 9.17l-4.24-4.24" />
    </svg>
  ),
};

// Convert amenities object to array
const getAmenitiesArray = (amenities: Amenities, showOnlyAvailable: boolean): Array<{ name: string; value: boolean | number | string[] }> => {
  const items: Array<{ name: string; value: boolean | number | string[] }> = [];
  
  Object.entries(amenities).forEach(([key, value]) => {
    if (key === 'custom') {
      // Handle custom amenities array
      if (Array.isArray(value)) {
        value.forEach(item => {
          items.push({ name: item, value: true });
        });
      }
    } else if (showOnlyAvailable) {
      // Only show if value is truthy
      if (value) {
        items.push({ name: key, value });
      }
    } else {
      items.push({ name: key, value });
    }
  });
  
  return items;
};

// Format amenity name for display
const formatAmenityName = (name: string): string => {
  return name
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, str => str.toUpperCase())
    .trim();
};

export const AmenitiesGrid: React.FC<AmenitiesGridProps> = ({
  amenities,
  columns = { mobile: 2, tablet: 3, desktop: 4 },
  showIcons = true,
  iconColor = 'blue',
  customIcons = {},
  showOnlyAvailable = true,
  maxItems = 0,
  className = '',
  onItemClick,
}) => {
  const amenitiesArray = getAmenitiesArray(amenities, showOnlyAvailable);
  const displayItems = maxItems > 0 ? amenitiesArray.slice(0, maxItems) : amenitiesArray;
  
  const iconMap = { ...defaultIcons, ...customIcons };
  
  const gridClasses = `
    ${styles.grid}
    ${styles[`grid--mobile-${columns.mobile || 2}`]}
    ${styles[`grid--tablet-${columns.tablet || 3}`]}
    ${styles[`grid--desktop-${columns.desktop || 4}`]}
    ${styles[`icon--${iconColor}`]}
    ${className}
  `.trim();

  return (
    <div className={gridClasses}>
      {displayItems.map((item, index) => {
        const amenityName = formatAmenityName(item.name);
        const icon = iconMap[item.name] || iconMap['park']; // Default icon
        
        return (
          <div
            key={index}
            className={`${styles.item} ${onItemClick ? styles.clickable : ''}`}
            onClick={() => onItemClick?.(item.name)}
          >
            {showIcons && (
              <div className={styles.icon}>
                {icon}
              </div>
            )}
            <span className={styles.label}>{amenityName}</span>
            {typeof item.value === 'number' && item.value > 1 && (
              <span className={styles.count}>({item.value})</span>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default AmenitiesGrid;

