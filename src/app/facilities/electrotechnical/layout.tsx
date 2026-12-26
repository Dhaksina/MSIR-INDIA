import type { Metadata } from 'next';
import { facilityMetadata } from '@/lib/seo';

export const metadata: Metadata = facilityMetadata('electrotechnical');

export default function ElectrotechnicalLayout({ children }: { children: React.ReactNode }) {
  return children;
}
