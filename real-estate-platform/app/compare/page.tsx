/**
 * Comparison Page
 * 
 * Compare 2-4 projects side by side.
 * URL parameters: ?projects=project1,project2,project3
 * 
 * @route /compare?projects=slug1,slug2,slug3
 */

import { Metadata } from 'next';
import ComparePageClient from './ComparePageClient';

export const metadata: Metadata = {
  title: 'Compare Projects | Side-by-Side Comparison',
  description: 'Compare up to 4 real estate projects side by side. Make informed decisions with detailed comparisons.',
};

export default function ComparePage() {
  return <ComparePageClient />;
}
