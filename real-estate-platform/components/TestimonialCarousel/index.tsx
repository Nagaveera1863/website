/**
 * TestimonialCarousel Component
 * 
 * Carousel component for displaying testimonials/reviews.
 * Features autoplay, indicators, and responsive design.
 * 
 * @component
 * @example
 * ```tsx
 * <TestimonialCarousel
 *   testimonials={testimonials}
 *   autoplay={true}
 *   showIndicators={true}
 * />
 * ```
 */

'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './TestimonialCarousel.module.css';

export interface Testimonial {
  id: string;
  name: string;
  role?: string;
  company?: string;
  image?: string;
  rating: number;
  text: string;
  projectName?: string;
  date?: string;
}

export interface TestimonialCarouselProps {
  /** Array of testimonials */
  testimonials: Testimonial[];
  /** Enable autoplay */
  autoplay?: boolean;
  /** Autoplay interval in milliseconds */
  autoplayInterval?: number;
  /** Show indicators */
  showIndicators?: boolean;
  /** Show navigation arrows */
  showArrows?: boolean;
  /** Custom className */
  className?: string;
}

export const TestimonialCarousel: React.FC<TestimonialCarouselProps> = ({
  testimonials,
  autoplay = true,
  autoplayInterval = 5000,
  showIndicators = true,
  showArrows = true,
  className = '',
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (autoplay && testimonials.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % testimonials.length);
      }, autoplayInterval);
      return () => clearInterval(interval);
    }
  }, [autoplay, autoplayInterval, testimonials.length]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  if (!testimonials || testimonials.length === 0) {
    return (
      <div className={`${styles.empty} ${className}`}>
        <p>No testimonials available</p>
      </div>
    );
  }

  const currentTestimonial = testimonials[currentIndex];

  return (
    <div className={`${styles.carousel} ${className}`}>
      <div className={styles.slideContainer}>
        {/* Navigation Arrows */}
        {showArrows && testimonials.length > 1 && (
          <>
            <button
              type="button"
              className={`${styles.arrow} ${styles.arrowPrev}`}
              onClick={goToPrevious}
              aria-label="Previous testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="15 18 9 12 15 6" />
              </svg>
            </button>
            <button
              type="button"
              className={`${styles.arrow} ${styles.arrowNext}`}
              onClick={goToNext}
              aria-label="Next testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </button>
          </>
        )}

        {/* Testimonial Card */}
        <div className={styles.card}>
          <div className={styles.quoteIcon}>"</div>
          
          <p className={styles.text}>{currentTestimonial.text}</p>

          <div className={styles.rating}>
            {Array.from({ length: 5 }).map((_, i) => (
              <svg
                key={i}
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill={i < currentTestimonial.rating ? 'currentColor' : 'none'}
                stroke="currentColor"
                className={i < currentTestimonial.rating ? styles.starFilled : styles.starEmpty}
              >
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
          </div>

          <div className={styles.author}>
            {currentTestimonial.image && (
              <div className={styles.authorImage}>
                <Image
                  src={currentTestimonial.image}
                  alt={currentTestimonial.name}
                  fill
                  className={styles.image}
                />
              </div>
            )}
            <div className={styles.authorInfo}>
              <div className={styles.authorName}>{currentTestimonial.name}</div>
              {(currentTestimonial.role || currentTestimonial.company) && (
                <div className={styles.authorRole}>
                  {currentTestimonial.role}
                  {currentTestimonial.role && currentTestimonial.company && ', '}
                  {currentTestimonial.company}
                </div>
              )}
              {currentTestimonial.projectName && (
                <div className={styles.projectName}>{currentTestimonial.projectName}</div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Indicators */}
      {showIndicators && testimonials.length > 1 && (
        <div className={styles.indicators}>
          {testimonials.map((_, index) => (
            <button
              key={index}
              type="button"
              className={`${styles.indicator} ${index === currentIndex ? styles.indicatorActive : ''}`}
              onClick={() => goToSlide(index)}
              aria-label={`Go to testimonial ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TestimonialCarousel;

