/**
 * LocationCard Component
 * 
 * Displays location information including advantages, nearby landmarks, and connectivity.
 * Generic enough to work with any location data.
 * 
 * @component
 * @example
 * ```tsx
 * <LocationCard
 *   locationData={project.location}
 *   highlights={['Prime location', 'Excellent connectivity']}
 *   nearbyPlaces={project.nearbyPlaces}
 * />
 * ```
 */

'use client';

import React from 'react';
import { Location, PropertyProject } from '@/types';
import { calculateDistance } from '@/lib/utils';
import styles from './LocationCard.module.css';

export interface LocationCardProps {
  /** Location data object */
  locationData: Location;
  /** Location highlights/advantages */
  highlights?: string[];
  /** Nearby places array from project */
  nearbyPlaces?: PropertyProject['nearbyPlaces'];
  /** Show map link */
  showMapLink?: boolean;
  /** Show connectivity data */
  showConnectivity?: boolean;
  /** Custom className */
  className?: string;
  /** Map click handler */
  onMapClick?: (coordinates: { lat: number; lng: number }) => void;
  /** Reference coordinates for distance calculation */
  referenceCoordinates?: { lat: number; lng: number };
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case 'school':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      );
    case 'hospital':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M3 3h18v18H3zM12 8v8M8 12h8" />
        </svg>
      );
    case 'mall':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <path d="M3 9h18M9 3v18" />
        </svg>
      );
    case 'metro':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2v20M2 12h20" />
        </svg>
      );
    case 'airport':
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
        </svg>
      );
    default:
      return (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
          <circle cx="12" cy="10" r="3" />
          <path d="M12 21.7C17.3 17 20 13 20 10a8 8 0 1 0-16 0c0 3 2.7 7 8 11.7z" />
        </svg>
      );
  }
};

export const LocationCard: React.FC<LocationCardProps> = ({
  locationData,
  highlights = [],
  nearbyPlaces = [],
  showMapLink = true,
  showConnectivity = true,
  className = '',
  onMapClick,
  referenceCoordinates,
}) => {
  const handleMapClick = () => {
    if (onMapClick) {
      onMapClick({
        lat: locationData.coordinates.latitude,
        lng: locationData.coordinates.longitude,
      });
    } else {
      const url = `https://www.google.com/maps?q=${locationData.coordinates.latitude},${locationData.coordinates.longitude}`;
      window.open(url, '_blank');
    }
  };

  const getDistance = (place: { distance: number }) => {
    if (referenceCoordinates && locationData.coordinates) {
      const dist = calculateDistance(
        referenceCoordinates.lat,
        referenceCoordinates.lng,
        locationData.coordinates.latitude,
        locationData.coordinates.longitude
      );
      return dist.toFixed(1);
    }
    return place.distance;
  };

  return (
    <div className={`${styles.card} ${className}`}>
      <div className={styles.header}>
        <h3 className={styles.title}>Location & Connectivity</h3>
        {showMapLink && (
          <button
            type="button"
            className={styles.mapButton}
            onClick={handleMapClick}
            aria-label="View on map"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            View Map
          </button>
        )}
      </div>

      <div className={styles.address}>
        <div className={styles.addressLine}>
          <strong>{locationData.address}</strong>
        </div>
        <div className={styles.addressLine}>
          {locationData.locality}, {locationData.city}, {locationData.state}
        </div>
        {locationData.pincode && (
          <div className={styles.addressLine}>Pincode: {locationData.pincode}</div>
        )}
      </div>

      {highlights.length > 0 && (
        <div className={styles.highlights}>
          <h4 className={styles.sectionTitle}>Location Advantages</h4>
          <ul className={styles.highlightsList}>
            {highlights.map((highlight, index) => (
              <li key={index} className={styles.highlightItem}>
                <span className={styles.checkmark}>✓</span>
                {highlight}
              </li>
            ))}
          </ul>
        </div>
      )}

      {showConnectivity && locationData.connectivity && (
        <div className={styles.connectivity}>
          <h4 className={styles.sectionTitle}>Connectivity</h4>
          <div className={styles.connectivityGrid}>
            {locationData.connectivity.distanceToMetro && (
              <div className={styles.connectivityItem}>
                <span className={styles.connectivityLabel}>Metro Station</span>
                <span className={styles.connectivityValue}>
                  {locationData.connectivity.distanceToMetro} km
                </span>
              </div>
            )}
            {locationData.connectivity.distanceToAirport && (
              <div className={styles.connectivityItem}>
                <span className={styles.connectivityLabel}>Airport</span>
                <span className={styles.connectivityValue}>
                  {locationData.connectivity.distanceToAirport} km
                </span>
              </div>
            )}
            {locationData.connectivity.distanceToRailway && (
              <div className={styles.connectivityItem}>
                <span className={styles.connectivityLabel}>Railway Station</span>
                <span className={styles.connectivityValue}>
                  {locationData.connectivity.distanceToRailway} km
                </span>
              </div>
            )}
            {locationData.connectivity.distanceToHighway && (
              <div className={styles.connectivityItem}>
                <span className={styles.connectivityLabel}>Highway</span>
                <span className={styles.connectivityValue}>
                  {locationData.connectivity.distanceToHighway} km
                </span>
              </div>
            )}
          </div>

          {locationData.connectivity.nearbyTechParks && locationData.connectivity.nearbyTechParks.length > 0 && (
            <div className={styles.nearbySection}>
              <span className={styles.nearbyLabel}>Nearby Tech Parks:</span>
              <span className={styles.nearbyValue}>
                {locationData.connectivity.nearbyTechParks.join(', ')}
              </span>
            </div>
          )}
        </div>
      )}

      {nearbyPlaces && nearbyPlaces.length > 0 && (
        <div className={styles.nearbyPlaces}>
          <h4 className={styles.sectionTitle}>Nearby Places</h4>
          <div className={styles.placesList}>
            {nearbyPlaces.map((place, index) => (
              <div key={index} className={styles.placeItem}>
                <div className={styles.placeIcon}>
                  {getCategoryIcon(place.category)}
                </div>
                <div className={styles.placeInfo}>
                  <span className={styles.placeName}>{place.name}</span>
                  <span className={styles.placeDistance}>
                    {getDistance(place)} km away
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationCard;

