/**
 * Breadcrumbs Component with Schema
 * 
 * Auto-generates breadcrumb path for any page type.
 * Includes JSON-LD schema markup for SEO.
 * 
 * @component
 * @example
 * ```tsx
 * <Breadcrumbs
 *   project={project}
 *   pageType="project"
 * />
 * ```
 */

import React from 'react';
import Link from 'next/link';
import { PropertyProject, BlogPost } from '@/types';
import { generateBreadcrumbLinks } from '@/lib/internalLinks';
import styles from './Breadcrumbs.module.css';

export interface BreadcrumbsProps {
  /** Project data (for project pages) */
  project?: PropertyProject;
  /** Page type */
  pageType?: 'project' | 'property-type' | 'location' | 'blog' | 'guide' | 'home' | 'compare';
  /** Additional data for breadcrumb generation */
  additionalData?: {
    propertyType?: string;
    city?: string;
    locality?: string;
    blogPost?: BlogPost;
    customItems?: Array<{ name: string; url: string }>;
  };
  /** Custom className */
  className?: string;
}

export const Breadcrumbs: React.FC<BreadcrumbsProps> = ({
  project,
  pageType = 'home',
  additionalData,
  className = '',
}) => {
  // Generate breadcrumb links
  const breadcrumbItems = additionalData?.customItems || 
    generateBreadcrumbLinks(project, pageType, additionalData);

  // Generate schema markup
  const schemaMarkup = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com'}${item.url}`,
    })),
  };

  return (
    <>
      {/* Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      {/* Breadcrumb Navigation */}
      <nav
        className={`${styles.breadcrumbs} ${className}`}
        aria-label="Breadcrumb"
      >
        <ol className={styles.breadcrumbList}>
          {breadcrumbItems.map((item, index) => {
            const isLast = index === breadcrumbItems.length - 1;

            return (
              <li key={index} className={styles.breadcrumbItem}>
                {isLast ? (
                  <span
                    className={styles.breadcrumbCurrent}
                    aria-current="page"
                  >
                    {item.name}
                  </span>
                ) : (
                  <>
                    <Link href={item.url} className={styles.breadcrumbLink}>
                      {item.name}
                    </Link>
                    <span className={styles.breadcrumbSeparator} aria-hidden="true">
                      /
                    </span>
                  </>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
};

export default Breadcrumbs;

