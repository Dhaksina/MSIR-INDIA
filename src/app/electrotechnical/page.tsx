import type { Metadata } from 'next';
import { facilityMetadata } from '@/lib/seo';

export const metadata: Metadata = facilityMetadata('electrotechnical');

import { redirect } from 'next/navigation';

export default function ElectrotechnicalRedirect() {
  redirect('/facilities/electrotechnical');
}
