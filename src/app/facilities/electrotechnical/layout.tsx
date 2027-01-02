import type { Metadata } from 'next';
import { facilityMetadata, facilityServiceJsonLd } from '@/lib/seo';

export const metadata: Metadata = facilityMetadata('electrotechnical');

export default function ElectrotechnicalLayout({ children }: { children: React.ReactNode }) {
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facilityServiceJsonLd('electrotechnical')) }} />
    {children}
  </>);
}
