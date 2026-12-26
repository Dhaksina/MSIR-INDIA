import type { Metadata } from 'next';
import './globals.css';
import Navbar from '@/components/ui/Navbar';
import Footer from '@/components/ui/Footer';
import SmoothScroll from '@/components/ui/SmoothScroll';
import { InstrumentProvider } from '@/context/InstrumentContext';
import { AuthProvider } from '@/context/AuthContext';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.msirindia.com'),
  title: 'NABL Calibration Lab in Chennai, India | MSIR INDIA',
  description: 'MSIR INDIA is a NABL ISO/IEC 17025 calibration laboratory in Chennai & Bengaluru — electrotechnical, pressure, temperature & humidity, mass & volume, dimensional and flow calibration services. Book calibration online or request a quote.',
  keywords: ['NABL calibration lab Chennai', 'calibration services Chennai', 'NABL accredited calibration laboratory India', 'electrotechnical calibration', 'pressure calibration lab', 'temperature calibration lab', 'weighing balance calibration', 'calibration lab Bengaluru'],
  alternates: { canonical: 'https://www.msirindia.com/' },
  verification: { google: 'fpf01T-QGUcP3SaiO3cL2y1g4bDB0zV1bYvI5X7sXhU' },
  openGraph: {
    title: 'NABL Calibration Lab in Chennai, India | MSIR INDIA',
    description: 'Electrotechnical, pressure, thermal, mass, dimensional and flow calibration services in Chennai & Bengaluru by MSIR INDIA.',
    type: 'website',
    url: 'https://www.msirindia.com/',
    siteName: 'MSIR INDIA',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NABL Calibration Lab in Chennai, India | MSIR INDIA',
    description: 'Electrotechnical, pressure, thermal, mass, dimensional and flow calibration services in Chennai & Bengaluru by MSIR INDIA.',
  },
};

// LocalBusiness / Organization schema. Address, phone and email below are from
// MSIR public documents and must be confirmed by Kamal as current before deploy.
const localBusinessJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://www.msirindia.com/#organization',
  name: 'MSIR INDIA',
  legalName: 'MSIR India Pvt Ltd',
  url: 'https://www.msirindia.com/',
  email: 'calibration@msirindia.com',
  telephone: '+91 97898 77567',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Chromepet, Chennai',
    addressRegion: 'Tamil Nadu',
    postalCode: '600044',
    addressCountry: 'IN',
  },
  areaServed: ['Chennai', 'Bengaluru', 'India'],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd) }}
        />
      </head>
      <body className="bg-dark-900 text-white min-h-screen relative antialiased selection:bg-amber-500/30 selection:text-amber-400">
        <AuthProvider>
          <InstrumentProvider>
            <SmoothScroll>
              <Navbar />
              <main className="relative z-10 w-full overflow-hidden">
                {children}
              </main>
              <Footer />
            </SmoothScroll>
          </InstrumentProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

