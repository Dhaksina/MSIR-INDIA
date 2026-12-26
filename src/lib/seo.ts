import type { Metadata } from 'next';

export const SITE_URL = 'https://www.msirindia.com';

export const FACILITY_SEO: Record<string, { title: string; description: string; keywords: string[] }> = {
  electrotechnical: {
    title: 'Electrotechnical Calibration Lab in Chennai | MSIR INDIA',
    description: 'Electrotechnical calibration services in Chennai & Bengaluru for multimeters, oscilloscopes, clamp meters, power analyzers and hipot testers at MSIR INDIA calibration laboratory. Request a quote online.',
    keywords: ['electrotechnical calibration lab Chennai', 'electrical calibration services India', 'multimeter calibration Chennai', 'oscilloscope calibration service'],
  },
  temperature: {
    title: 'Temperature & Humidity Calibration Lab in Chennai | MSIR INDIA',
    description: 'Temperature and humidity calibration services in Chennai & Bengaluru — thermocouple, RTD/Pt100, temperature controller, data logger and hygrometer calibration by MSIR INDIA. Request price and turnaround.',
    keywords: ['temperature calibration lab Chennai', 'thermocouple calibration service', 'RTD calibration', 'humidity calibration service'],
  },
  pressure: {
    title: 'Pressure Calibration Service in Chennai | MSIR INDIA',
    description: 'Pressure and vacuum calibration lab in Chennai for pressure gauges, transmitters and dead weight testers. MSIR INDIA calibration services for Chennai & Bengaluru — book calibration online.',
    keywords: ['pressure calibration lab Chennai', 'pressure gauge calibration service', 'pressure transmitter calibration', 'vacuum gauge calibration'],
  },
  mass: {
    title: 'Weighing Balance & Weight Calibration in Chennai | MSIR INDIA',
    description: 'Mass and volume calibration in Chennai — analytical weighing balance, E1/E2 standard weight, pipette and volumetric glassware calibration services by MSIR INDIA. Request a quote.',
    keywords: ['weighing balance calibration Chennai', 'analytical balance calibration', 'E1 E2 weight calibration', 'pipette calibration service'],
  },
  rf: {
    title: 'RF & Microwave Calibration Lab in India | MSIR INDIA',
    description: 'RF and microwave calibration services in Chennai for spectrum analyzers, RF power meters and network analyzers at MSIR INDIA calibration laboratory. Request a quote online.',
    keywords: ['RF calibration lab India', 'spectrum analyzer calibration', 'RF power meter calibration', 'microwave calibration Chennai'],
  },
  dimensions: {
    title: 'Dimensional Calibration Lab in Chennai | MSIR INDIA',
    description: 'Dimensional calibration services in Chennai — gauge block, micrometer, vernier caliper, height gauge and bore gauge calibration by MSIR INDIA. Request price and turnaround.',
    keywords: ['dimensional calibration lab Chennai', 'gauge block calibration', 'micrometer calibration', 'vernier caliper calibration'],
  },
  force: {
    title: 'Force & Load Cell Calibration Service in Chennai | MSIR INDIA',
    description: 'Force calibration services in Chennai for load cells, UTM machines, crane scales and dynamometers at MSIR INDIA calibration laboratory, serving Chennai & Bengaluru.',
    keywords: ['load cell calibration service', 'force calibration lab Chennai', 'UTM calibration', 'dynamometer calibration'],
  },
  torque: {
    title: 'Torque Calibration Service in Chennai | MSIR INDIA',
    description: 'Torque calibration services in Chennai for torque wrenches and torque tools — static and dynamic torque calibration by MSIR INDIA. Request a quote online.',
    keywords: ['torque calibration service Chennai', 'torque wrench calibration', 'torque tool calibration India'],
  },
  acceleration: {
    title: 'Acceleration & Vibration Calibration in Chennai | MSIR INDIA',
    description: 'Acceleration and speed calibration services in Chennai for accelerometers, vibration sensors and tachometers at MSIR INDIA calibration laboratory.',
    keywords: ['accelerometer calibration', 'vibration sensor calibration', 'tachometer calibration Chennai'],
  },
  sound: {
    title: 'Sound Level Meter Calibration in Chennai | MSIR INDIA',
    description: 'Acoustic calibration services in Chennai for sound level meters and noise dosimeters by MSIR INDIA calibration laboratory. Request price and turnaround.',
    keywords: ['sound level meter calibration', 'acoustic calibration lab Chennai', 'noise dosimeter calibration'],
  },
  lux: {
    title: 'Lux Meter Calibration Service in Chennai | MSIR INDIA',
    description: 'Photometry calibration services in Chennai for lux meters and luminance meters at MSIR INDIA calibration laboratory, serving Chennai & Bengaluru.',
    keywords: ['lux meter calibration service', 'photometry calibration Chennai', 'luminance meter calibration'],
  },
  flow: {
    title: 'Flow Meter Calibration Lab in India | MSIR INDIA',
    description: 'Fluid flow calibration services in Chennai for electromagnetic, coriolis, turbine, ultrasonic and gas flow meters by MSIR INDIA. Request a quote online.',
    keywords: ['flow meter calibration lab India', 'gas flow meter calibration', 'electromagnetic flowmeter calibration Chennai'],
  },
};

export function facilityMetadata(slug: string): Metadata {
  const seo = FACILITY_SEO[slug];
  const url = `${SITE_URL}/facilities/${slug}`;
  if (!seo) return { alternates: { canonical: url } };
  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords,
    alternates: { canonical: url },
    openGraph: { title: seo.title, description: seo.description, type: 'website', url, siteName: 'MSIR INDIA' },
    twitter: { card: 'summary_large_image', title: seo.title, description: seo.description },
  };
}
