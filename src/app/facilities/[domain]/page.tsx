import React from 'react';
import type { Metadata } from 'next';
import FacilityDomainClient from './FacilityDomainClient';
import { facilityMetadata, facilityServiceJsonLd } from '@/lib/seo';

export function generateMetadata({ params }: { params: { domain: string } }): Metadata {
  return facilityMetadata(params.domain);
}

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { domain: 'temperature' },
    { domain: 'pressure' },
    { domain: 'mass' },
    { domain: 'rf' },
    { domain: 'dimensions' },
    { domain: 'force' },
    { domain: 'torque' },
    { domain: 'acceleration' },
    { domain: 'sound' },
    { domain: 'lux' },
    { domain: 'flow' },
  ];
}

export default function GenericFacilityPage({ params }: { params: { domain: string } }) {
  return (<>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(facilityServiceJsonLd(params.domain)) }} />
    <FacilityDomainClient />
  </>);
}
