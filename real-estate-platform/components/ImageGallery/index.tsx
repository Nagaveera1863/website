/**
 * ImageGallery Component
 * 
 * Displays a gallery of images with lightbox, thumbnails, and zoom functionality.
 * Generic for any property images.
 * 
 * @component
 * @example
 * ```tsx
 * <ImageGallery
 *   images={project.images.gallery}
 *   thumbnails={true}
 *   zoomEnabled={true}
 * />
 * ```
 */

'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import styles from './ImageGallery.module.css';

export interface ImageGalleryProps {
  /** Array of image URLs */
  images: string[];
  /** Show thumbnail navigation */
  thumbnails?: boolean;
  /** Enable zoom functionality */
  zoomEnabled?: boolean;
  /** Show image counter */
  showCounter?: boolean;
  /** Custom className */
  className?: string;
  /** Auto-play slideshow */
  autoplay?: boolean;
  /** Autoplay interval in milliseconds */
  autoplayInterval?: number;
  /** Initial image index */
  initialIndex?: number;
}

export const ImageGallery: React.FC<ImageGalleryProps> = ({
  images,
  thumbnails = true,
  zoomEnabled = true,
  showCounter = true,
  className = '',
  autoplay = false,
  autoplayInterval = 3000,
  initialIndex = 0,
}) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [imageError, setImageError] = useState<Record<number, boolean>>({});

  const currentImage = images[currentIndex] || images[0];

  useEffect(() => {
    if (autoplay && !isLightboxOpen && images.length > 1) {
      const interval = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % images.length);
      }, autoplayInterval);
      return () => clearInterval(interval);
    }
  }, [autoplay, autoplayInterval, images.length, isLightboxOpen]);

  const goToPrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
    setZoomLevel(1);
  };

  const goToNext = () => {
    setCurrentIndex((prev) => (prev + 1) % images.length);
    setZoomLevel(1);
  };

  const openLightbox = () => {
    setIsLightboxOpen(true);
    setZoomLevel(1);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setZoomLevel(1);
  };

  const handleZoomIn = () => {
    setZoomLevel((prev) => Math.min(prev + 0.25, 3));
  };

  const handleZoomOut = () => {
    setZoomLevel((prev) => Math.max(prev - 0.25, 0.5));
  };

  const handleResetZoom = () => {
    setZoomLevel(1);
  };

  const handleImageError = (index: number) => {
    setImageError((prev) => ({ ...prev, [index]: true }));
  };

  if (!images || images.length === 0) {
    return (
      <div className={`${styles.gallery} ${styles.empty} ${className}`}>
        <span>No images available</span>
      </div>
    );
  }

  return (
    <>
      <div className={`${styles.gallery} ${className}`}>
        {/* Main Image */}
        <div className={styles.mainImageContainer}>
          <div
            className={styles.mainImage}
            onClick={openLightbox}
            style={{ cursor: zoomEnabled ? 'zoom-in' : 'pointer' }}
          >
            {!imageError[currentIndex] ? (
              <Image
                src={currentImage}
                alt={`Gallery image ${currentIndex + 1}`}
                fill
                className={styles.image}
                onError={() => handleImageError(currentIndex)}
                sizes="(max-width: 768px) 100vw, 80vw"
                priority={currentIndex === 0}
              />
            ) : (
              <div className={styles.imagePlaceholder}>
                <span>Image not available</span>
              </div>
            )}

            {/* Navigation Arrows */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.navButton} ${styles.navButtonPrev}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToPrevious();
                  }}
                  aria-label="Previous image"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={`${styles.navButton} ${styles.navButtonNext}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    goToNext();
                  }}
                  aria-label="Next image"
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}

            {/* Counter */}
            {showCounter && images.length > 1 && (
              <div className={styles.counter}>
                {currentIndex + 1} / {images.length}
              </div>
            )}
          </div>
        </div>

        {/* Thumbnails */}
        {thumbnails && images.length > 1 && (
          <div className={styles.thumbnails}>
            {images.map((image, index) => (
              <button
                key={index}
                type="button"
                className={`${styles.thumbnail} ${index === currentIndex ? styles.thumbnailActive : ''}`}
                onClick={() => setCurrentIndex(index)}
                aria-label={`View image ${index + 1}`}
              >
                {!imageError[index] ? (
                  <Image
                    src={image}
                    alt={`Thumbnail ${index + 1}`}
                    fill
                    className={styles.thumbnailImage}
                    onError={() => handleImageError(index)}
                    sizes="80px"
                  />
                ) : (
                  <div className={styles.thumbnailPlaceholder}>?</div>
                )}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            ×
          </button>

          <div
            className={styles.lightboxContent}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={currentImage}
              alt={`Gallery image ${currentIndex + 1}`}
              fill
              className={styles.lightboxImage}
              style={{ transform: `scale(${zoomLevel})` }}
              sizes="100vw"
            />

            {/* Lightbox Navigation */}
            {images.length > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.lightboxNav} ${styles.lightboxNavPrev}`}
                  onClick={goToPrevious}
                  aria-label="Previous image"
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                </button>
                <button
                  type="button"
                  className={`${styles.lightboxNav} ${styles.lightboxNavNext}`}
                  onClick={goToNext}
                  aria-label="Next image"
                >
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </button>
              </>
            )}

            {/* Zoom Controls */}
            {zoomEnabled && (
              <div className={styles.zoomControls}>
                <button
                  type="button"
                  className={styles.zoomButton}
                  onClick={handleZoomIn}
                  aria-label="Zoom in"
                >
                  +
                </button>
                <button
                  type="button"
                  className={styles.zoomButton}
                  onClick={handleZoomOut}
                  aria-label="Zoom out"
                >
                  −
                </button>
                <button
                  type="button"
                  className={styles.zoomButton}
                  onClick={handleResetZoom}
                  aria-label="Reset zoom"
                >
                  Reset
                </button>
              </div>
            )}

            {/* Lightbox Counter */}
            {showCounter && images.length > 1 && (
              <div className={styles.lightboxCounter}>
                {currentIndex + 1} / {images.length}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ImageGallery;

