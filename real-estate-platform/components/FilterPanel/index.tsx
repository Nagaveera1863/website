/**
 * FilterPanel Component
 * 
 * Generic filter panel for filtering project lists.
 * Supports property type, price, location, amenities, and configuration filters.
 * 
 * @component
 * @example
 * ```tsx
 * <FilterPanel
 *   filters={currentFilters}
 *   onFilterChange={(filters) => setFilters(filters)}
 * />
 * ```
 */

'use client';

import React, { useState } from 'react';
import { ProjectFilters, PropertyType, PropertyConfiguration, PropertyStatus } from '@/types';
import { formatCurrency } from '@/lib/utils';
import styles from './FilterPanel.module.css';

export interface FilterPanelProps {
  /** Current filter state */
  filters: ProjectFilters;
  /** Filter change handler */
  onFilterChange: (filters: ProjectFilters) => void;
  /** Show reset button */
  showReset?: boolean;
  /** Custom className */
  className?: string;
  /** Collapsible on mobile */
  collapsible?: boolean;
}

export const FilterPanel: React.FC<FilterPanelProps> = ({
  filters,
  onFilterChange,
  showReset = true,
  className = '',
  collapsible = true,
}) => {
  const [isOpen, setIsOpen] = useState(!collapsible);
  const [localFilters, setLocalFilters] = useState<ProjectFilters>(filters);

  const updateFilter = (key: keyof ProjectFilters, value: any) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleReset = () => {
    const resetFilters: ProjectFilters = {};
    setLocalFilters(resetFilters);
    onFilterChange(resetFilters);
  };

  const propertyTypes = Object.values(PropertyType);
  const configurations = Object.values(PropertyConfiguration);
  const statuses = Object.values(PropertyStatus);

  return (
    <div className={`${styles.panel} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Filters</h3>
        {collapsible && (
          <button
            type="button"
            className={styles.toggleButton}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? 'Collapse filters' : 'Expand filters'}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              className={isOpen ? styles.rotated : ''}
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </button>
        )}
      </div>

      {isOpen && (
        <div className={styles.content}>
          {/* Property Type */}
          <div className={styles.filterSection}>
            <h4 className={styles.sectionTitle}>Property Type</h4>
            <div className={styles.checkboxGroup}>
              {propertyTypes.map((type) => (
                <label key={type} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={localFilters.propertyType?.includes(type) || false}
                    onChange={(e) => {
                      const current = localFilters.propertyType || [];
                      const newTypes = e.target.checked
                        ? [...current, type]
                        : current.filter((t) => t !== type);
                      updateFilter('propertyType', newTypes.length > 0 ? newTypes : undefined);
                    }}
                    className={styles.checkbox}
                  />
                  <span>{type.replace('_', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Property Status */}
          <div className={styles.filterSection}>
            <h4 className={styles.sectionTitle}>Status</h4>
            <div className={styles.checkboxGroup}>
              {statuses.map((status) => (
                <label key={status} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={localFilters.propertyStatus?.includes(status) || false}
                    onChange={(e) => {
                      const current = localFilters.propertyStatus || [];
                      const newStatuses = e.target.checked
                        ? [...current, status]
                        : current.filter((s) => s !== status);
                      updateFilter('propertyStatus', newStatuses.length > 0 ? newStatuses : undefined);
                    }}
                    className={styles.checkbox}
                  />
                  <span>{status.replace('_', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Configuration */}
          <div className={styles.filterSection}>
            <h4 className={styles.sectionTitle}>Configuration</h4>
            <div className={styles.checkboxGroup}>
              {configurations.map((config) => (
                <label key={config} className={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={localFilters.configuration?.includes(config) || false}
                    onChange={(e) => {
                      const current = localFilters.configuration || [];
                      const newConfigs = e.target.checked
                        ? [...current, config]
                        : current.filter((c) => c !== config);
                      updateFilter('configuration', newConfigs.length > 0 ? newConfigs : undefined);
                    }}
                    className={styles.checkbox}
                  />
                  <span>{config.replace('_', ' ')}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div className={styles.filterSection}>
            <h4 className={styles.sectionTitle}>Price Range</h4>
            <div className={styles.rangeInputs}>
              <div className={styles.rangeInput}>
                <label>Min Price</label>
                <input
                  type="number"
                  value={localFilters.minPrice || ''}
                  onChange={(e) =>
                    updateFilter('minPrice', e.target.value ? Number(e.target.value) : undefined)
                  }
                  className={styles.input}
                  placeholder="Min"
                />
              </div>
              <div className={styles.rangeInput}>
                <label>Max Price</label>
                <input
                  type="number"
                  value={localFilters.maxPrice || ''}
                  onChange={(e) =>
                    updateFilter('maxPrice', e.target.value ? Number(e.target.value) : undefined)
                  }
                  className={styles.input}
                  placeholder="Max"
                />
              </div>
            </div>
            {localFilters.minPrice && localFilters.maxPrice && (
              <div className={styles.rangeDisplay}>
                {formatCurrency(localFilters.minPrice)} - {formatCurrency(localFilters.maxPrice)}
              </div>
            )}
          </div>

          {/* Area Range */}
          <div className={styles.filterSection}>
            <h4 className={styles.sectionTitle}>Area Range (sq.ft)</h4>
            <div className={styles.rangeInputs}>
              <div className={styles.rangeInput}>
                <label>Min Area</label>
                <input
                  type="number"
                  value={localFilters.minArea || ''}
                  onChange={(e) =>
                    updateFilter('minArea', e.target.value ? Number(e.target.value) : undefined)
                  }
                  className={styles.input}
                  placeholder="Min"
                />
              </div>
              <div className={styles.rangeInput}>
                <label>Max Area</label>
                <input
                  type="number"
                  value={localFilters.maxArea || ''}
                  onChange={(e) =>
                    updateFilter('maxArea', e.target.value ? Number(e.target.value) : undefined)
                  }
                  className={styles.input}
                  placeholder="Max"
                />
              </div>
            </div>
          </div>

          {/* RERA Approved */}
          <div className={styles.filterSection}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={localFilters.reraApproved || false}
                onChange={(e) => updateFilter('reraApproved', e.target.checked ? true : undefined)}
                className={styles.checkbox}
              />
              <span>RERA Approved Only</span>
            </label>
          </div>

          {/* Ready to Move */}
          <div className={styles.filterSection}>
            <label className={styles.checkboxLabel}>
              <input
                type="checkbox"
                checked={localFilters.readyToMove || false}
                onChange={(e) => updateFilter('readyToMove', e.target.checked ? true : undefined)}
                className={styles.checkbox}
              />
              <span>Ready to Move</span>
            </label>
          </div>

          {/* Reset Button */}
          {showReset && (
            <button type="button" className={styles.resetButton} onClick={handleReset}>
              Reset Filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterPanel;

