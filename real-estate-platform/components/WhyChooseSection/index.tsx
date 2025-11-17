/**
 * WhyChooseSection Component
 * 
 * Generic benefit card layout for "Why Choose" sections.
 * Customizable content for any project or builder.
 * 
 * @component
 * @example
 * ```tsx
 * <WhyChooseSection
 *   benefits={benefitsArray}
 *   title="Why Choose This Project"
 *   columns={3}
 * />
 * ```
 */

'use client';

import React from 'react';
import styles from './WhyChooseSection.module.css';

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon?: React.ReactNode;
  iconName?: string;
}

export interface WhyChooseSectionProps {
  /** Array of benefits */
  benefits: Benefit[];
  /** Section title */
  title?: string;
  /** Number of columns (responsive) */
  columns?: {
    mobile?: number;
    tablet?: number;
    desktop?: number;
  };
  /** Custom className */
  className?: string;
  /** Icon color theme */
  iconColor?: 'blue' | 'green' | 'purple' | 'orange' | 'red';
}

const defaultIcons: Record<string, React.ReactNode> = {
  quality: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 2L2 7l10 5 10-5-10-5z" />
      <path d="M2 17l10 5 10-5" />
      <path d="M2 12l10 5 10-5" />
    </svg>
  ),
  location: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  price: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  ),
  amenities: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  developer: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  rera: (
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
};

export const WhyChooseSection: React.FC<WhyChooseSectionProps> = ({
  benefits,
  title = 'Why Choose Us',
  columns = { mobile: 1, tablet: 2, desktop: 3 },
  className = '',
  iconColor = 'blue',
}) => {
  const getIcon = (benefit: Benefit): React.ReactNode => {
    if (benefit.icon) return benefit.icon;
    if (benefit.iconName && defaultIcons[benefit.iconName]) {
      return defaultIcons[benefit.iconName];
    }
    return defaultIcons.quality; // Default icon
  };

  const gridClasses = `
    ${styles.grid}
    ${styles[`grid--mobile-${columns.mobile || 1}`]}
    ${styles[`grid--tablet-${columns.tablet || 2}`]}
    ${styles[`grid--desktop-${columns.desktop || 3}`]}
    ${styles[`icon--${iconColor}`]}
  `.trim();

  return (
    <section className={`${styles.section} ${className}`}>
      {title && <h2 className={styles.title}>{title}</h2>}
      
      <div className={gridClasses}>
        {benefits.map((benefit) => (
          <div key={benefit.id} className={styles.card}>
            <div className={styles.iconContainer}>
              {getIcon(benefit)}
            </div>
            <h3 className={styles.cardTitle}>{benefit.title}</h3>
            <p className={styles.cardDescription}>{benefit.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default WhyChooseSection;

