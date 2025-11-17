/**
 * PropertyCard Component
 * 
 * A highly configurable card component for displaying property/project information.
 * Works with ANY project data structure and supports multiple layouts and sizes.
 * 
 * @component
 * @example
 * ```tsx
 * <PropertyCard
 *   projectData={project}
 *   size="medium"
 *   layout="grid"
 *   onQuickView={(id) => console.log(id)}
 *   onCompare={(id) => console.log(id)}
 * />
 * ```
 */

'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { PropertyProject } from '@/types';
import { formatPrice, formatArea, truncate } from '@/lib/utils';
import styles from './PropertyCard.module.css';

export interface PropertyCardProps {
  /** Project data object */
  projectData: PropertyProject;
  /** Card size variant */
  size?: 'small' | 'medium' | 'large';
  /** Layout type */
  layout?: 'grid' | 'list';
  /** Show quick view button */
  showQuickView?: boolean;
  /** Show compare button */
  showCompare?: boolean;
  /** Show favorite button */
  showFavorite?: boolean;
  /** Custom className */
  className?: string;
  /** Quick view click handler */
  onQuickView?: (projectId: string) => void;
  /** Compare click handler */
  onCompare?: (projectId: string) => void;
  /** Favorite toggle handler */
  onFavorite?: (projectId: string, isFavorite: boolean) => void;
  /** Custom image URL (overrides project image) */
  imageUrl?: string;
  /** Show price badge */
  showPriceBadge?: boolean;
  /** Show status badge */
  showStatusBadge?: boolean;
  /** Show RERA badge */
  showRERABadge?: boolean;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({
  projectData,
  size = 'medium',
  layout = 'grid',
  showQuickView = true,
  showCompare = true,
  showFavorite = true,
  className = '',
  onQuickView,
  onCompare,
  onFavorite,
  imageUrl,
  showPriceBadge = true,
  showStatusBadge = true,
  showRERABadge = true,
}) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [imageError, setImageError] = useState(false);

  const heroImage = imageUrl || projectData.images?.hero?.[0] || '/images/placeholder.jpg';
  const minPrice = projectData.configurations.reduce((min, config) => {
    const price = config.price?.minAmount || config.price?.amount || 0;
    return price < min ? price : min;
  }, Infinity);

  const minArea = Math.min(...projectData.configurations.map(c => c.carpetArea));
  const maxArea = Math.max(...projectData.configurations.map(c => c.carpetArea));

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onQuickView?.(projectData.id);
  };

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onCompare?.(projectData.id);
  };

  const handleFavorite = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const newFavoriteState = !isFavorite;
    setIsFavorite(newFavoriteState);
    onFavorite?.(projectData.id, newFavoriteState);
  };

  const cardClasses = `
    ${styles.card}
    ${styles[`card--${size}`]}
    ${styles[`card--${layout}`]}
    ${className}
  `.trim();

  return (
    <div className={cardClasses}>
      <Link href={`/projects/${projectData.slug}`} className={styles.cardLink}>
        {/* Image Container */}
        <div className={styles.imageContainer}>
          {!imageError ? (
            <Image
              src={heroImage}
              alt={projectData.name}
              fill
              className={styles.image}
              onError={() => setImageError(true)}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className={styles.imagePlaceholder}>
              <span>No Image</span>
            </div>
          )}

          {/* Badges */}
          <div className={styles.badges}>
            {showStatusBadge && (
              <span className={`${styles.badge} ${styles.badgeStatus}`}>
                {projectData.propertyStatus.replace('_', ' ')}
              </span>
            )}
            {showRERABadge && projectData.specifications.reraApproved && (
              <span className={`${styles.badge} ${styles.badgeRERA}`}>
                RERA
              </span>
            )}
            {showPriceBadge && projectData.price.type !== 'on_request' && (
              <span className={`${styles.badge} ${styles.badgePrice}`}>
                {formatPrice(projectData.price)}
              </span>
            )}
          </div>

          {/* Action Buttons */}
          <div className={styles.actions}>
            {showFavorite && (
              <button
                type="button"
                className={`${styles.actionButton} ${isFavorite ? styles.favoriteActive : ''}`}
                onClick={handleFavorite}
                aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill={isFavorite ? 'currentColor' : 'none'} stroke="currentColor">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            )}
            {showCompare && (
              <button
                type="button"
                className={styles.actionButton}
                onClick={handleCompare}
                aria-label="Compare property"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7 10 12 15 17 10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
              </button>
            )}
            {showQuickView && (
              <button
                type="button"
                className={styles.actionButton}
                onClick={handleQuickView}
                aria-label="Quick view"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </button>
            )}
          </div>

          {/* Hover Overlay */}
          <div className={styles.hoverOverlay}>
            <span className={styles.hoverText}>View Details</span>
          </div>
        </div>

        {/* Content */}
        <div className={styles.content}>
          <div className={styles.header}>
            <h3 className={styles.title}>{projectData.name}</h3>
            {projectData.tagline && (
              <p className={styles.tagline}>{projectData.tagline}</p>
            )}
          </div>

          <div className={styles.location}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span>
              {projectData.location.locality}, {projectData.location.city}
            </span>
          </div>

          <div className={styles.details}>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Type</span>
              <span className={styles.detailValue}>
                {projectData.propertyType.replace('_', ' ')}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Area</span>
              <span className={styles.detailValue}>
                {minArea === maxArea
                  ? formatArea(minArea)
                  : `${formatArea(minArea)} - ${formatArea(maxArea)}`}
              </span>
            </div>
            <div className={styles.detailItem}>
              <span className={styles.detailLabel}>Config</span>
              <span className={styles.detailValue}>
                {projectData.configurations.map(c => c.type.replace('_', ' ')).join(', ')}
              </span>
            </div>
          </div>

          {projectData.price.type !== 'on_request' && (
            <div className={styles.price}>
              <span className={styles.priceLabel}>Starting from</span>
              <span className={styles.priceValue}>{formatPrice(projectData.price)}</span>
            </div>
          )}

          {projectData.highlights && projectData.highlights.length > 0 && (
            <div className={styles.highlights}>
              {projectData.highlights.slice(0, 2).map((highlight, index) => (
                <span key={index} className={styles.highlight}>
                  {highlight}
                </span>
              ))}
            </div>
          )}

          <div className={styles.footer}>
            <span className={styles.developer}>
              by {projectData.developer.name}
            </span>
            {projectData.developer.rating && (
              <span className={styles.rating}>
                ⭐ {projectData.developer.rating}/5
              </span>
            )}
          </div>
        </div>
      </Link>
    </div>
  );
};

export default PropertyCard;

