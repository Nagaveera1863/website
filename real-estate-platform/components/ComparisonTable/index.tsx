/**
 * ComparisonTable Component
 * 
 * Side-by-side comparison table for multiple projects.
 * Customizable comparison fields.
 * 
 * @component
 * @example
 * ```tsx
 * <ComparisonTable
 *   projects={[project1, project2, project3]}
 *   fields={['name', 'price', 'area', 'location']}
 * />
 * ```
 */

'use client';

import React from 'react';
import { PropertyProject } from '@/types';
import { formatPrice, formatArea } from '@/lib/utils';
import styles from './ComparisonTable.module.css';

export interface ComparisonTableProps {
  /** Array of projects to compare */
  projects: PropertyProject[];
  /** Fields to compare (default: all) */
  fields?: string[];
  /** Show remove button */
  showRemove?: boolean;
  /** Custom className */
  className?: string;
  /** On remove project handler */
  onRemoveProject?: (projectId: string) => void;
}

const defaultFields = [
  'name',
  'developer',
  'location',
  'propertyType',
  'price',
  'area',
  'configurations',
  'amenities',
  'reraApproved',
  'possessionDate',
];

const getFieldValue = (project: PropertyProject, field: string): string | React.ReactNode => {
  switch (field) {
    case 'name':
      return project.name;
    case 'developer':
      return project.developer.name;
    case 'location':
      return `${project.location.locality}, ${project.location.city}`;
    case 'propertyType':
      return project.propertyType.replace('_', ' ');
    case 'price':
      return formatPrice(project.price);
    case 'area':
      const minArea = Math.min(...project.configurations.map((c) => c.carpetArea));
      const maxArea = Math.max(...project.configurations.map((c) => c.carpetArea));
      return minArea === maxArea ? formatArea(minArea) : `${formatArea(minArea)} - ${formatArea(maxArea)}`;
    case 'configurations':
      return project.configurations.map((c) => c.type.replace('_', ' ')).join(', ');
    case 'amenities':
      const amenityCount = Object.values(project.amenities).filter((v) => v === true).length;
      return `${amenityCount}+ amenities`;
    case 'reraApproved':
      return project.specifications.reraApproved ? 'Yes' : 'No';
    case 'possessionDate':
      return project.specifications.possessionDate
        ? new Date(project.specifications.possessionDate).toLocaleDateString('en-IN')
        : 'TBD';
    case 'totalUnits':
      return project.specifications.totalUnits?.toString() || 'N/A';
    case 'openSpace':
      return project.specifications.openSpace ? `${project.specifications.openSpace}%` : 'N/A';
    default:
      return 'N/A';
  }
};

export const ComparisonTable: React.FC<ComparisonTableProps> = ({
  projects,
  fields = defaultFields,
  showRemove = true,
  className = '',
  onRemoveProject,
}) => {
  if (projects.length === 0) {
    return (
      <div className={`${styles.empty} ${className}`}>
        <p>No projects to compare. Add projects to compare.</p>
      </div>
    );
  }

  const formatFieldName = (field: string): string => {
    return field
      .replace(/([A-Z])/g, ' $1')
      .replace(/^./, (str) => str.toUpperCase())
      .trim();
  };

  return (
    <div className={`${styles.tableWrapper} ${className}`}>
      <div className={styles.table}>
        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerCell}>Features</div>
          {projects.map((project, index) => (
            <div key={project.id} className={styles.headerCell}>
              <div className={styles.projectHeader}>
                <h4 className={styles.projectName}>{project.name}</h4>
                {showRemove && onRemoveProject && (
                  <button
                    type="button"
                    className={styles.removeButton}
                    onClick={() => onRemoveProject(project.id)}
                    aria-label={`Remove ${project.name} from comparison`}
                  >
                    ×
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Rows */}
        <div className={styles.body}>
          {fields.map((field) => (
            <div key={field} className={styles.row}>
              <div className={styles.labelCell}>{formatFieldName(field)}</div>
              {projects.map((project) => (
                <div key={project.id} className={styles.valueCell}>
                  {getFieldValue(project, field)}
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ComparisonTable;

