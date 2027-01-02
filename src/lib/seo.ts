import type { Metadata } from 'next';

export const SITE_URL = 'https://msirindia.com';

export const FACILITY_SEO: Record<string, { title: string; description: string; keywords: string[] }> = {
  electrotechnical: {
    title: 'Electrotechnical Calibration Lab in Chennai | MSIR INDIA',
    description: 'Electrotechnical calibration services in Chennai & Bengaluru for multimeters, oscilloscopes, clamp meters, power analyzers and hipot testers at MSIR INDIA calibration laboratory. Request a quote online.',
    keywords: ['electrotechnical calibration lab Chennai','multimeter calibration Chennai','clamp meter calibration Chennai','ammeter calibration','voltmeter calibration','electrical calibration services India'],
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
    title: 'RF & Microwave Calibration Lab India | 9 kHz to 40 GHz | MSIR INDIA',
    description: 'RF and microwave calibration service in Chennai, India — special scope of MSIR INDIA, 9 kHz to 40 GHz for spectrum analyzers, signal generators and RF power meters. See /rf-calibration.',
    keywords: ['RF calibration lab India', 'microwave calibration Chennai', 'spectrum analyzer calibration India', 'signal generator calibration', 'RF power meter calibration', '40 GHz calibration lab'],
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
    title: 'Accelerometer & Vibration Calibration Lab India | MSIR INDIA',
    description: 'Accelerometer calibration — special scope of MSIR INDIA Chennai, back-to-back method, 5 Hz to 10 kHz, 0.1 g to 30 g pk, plus vibration sensor and tachometer calibration. See /accelerometer-calibration.',
    keywords: ['accelerometer calibration lab India', 'accelerometer calibration Chennai', 'vibration sensor calibration India', 'back to back accelerometer calibration', 'tachometer calibration Chennai'],
  },
  sound: {
    title: 'Microphone & Sound Level Calibrator Calibration India | MSIR INDIA',
    description: 'Microphone calibration and sound level calibrator calibration — special acoustic scope of MSIR INDIA Chennai, microphone frequency response calibration, IEC 61094 compliant, plus sound level meter calibration. See /microphone-calibration.',
    keywords: ['microphone frequency response calibration India', 'microphone calibration lab India', 'sound level calibrator calibration India', 'acoustic calibrator calibration Chennai', 'sound level meter calibration', 'IEC 61094 microphone calibration', 'noise dosimeter calibration'],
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

export const FACILITY_NAMES: Record<string,string> = {
  electrotechnical:'Electrotechnical', temperature:'Temperature & Humidity', pressure:'Pressure & Vacuum',
  mass:'Mass & Volume', rf:'RF & Microwave', dimensions:'Dimensions', force:'Force', torque:'Torque',
  acceleration:'Acceleration & Speed', sound:'Sound', lux:'Lux', flow:'Fluid Flow',
};
export function facilityServiceJsonLd(slug:string){
  const name=FACILITY_NAMES[slug]||slug;
  return {'@context':'https://schema.org','@type':'Service',name:`${name} Calibration Service`,
    serviceType:`${name} calibration`,url:`${SITE_URL}/facilities/${slug}`,
    provider:{'@type':'LocalBusiness','@id':`${SITE_URL}/#organization`,name:'MSIR INDIA',
      telephone:'+91 97898 77567',email:'calibration@msirindia.com',
      address:{'@type':'PostalAddress',addressLocality:'Chromepet, Chennai',addressRegion:'Tamil Nadu',postalCode:'600044',addressCountry:'IN'}},
    areaServed:['Chennai','India']};
}
export const MSIR_FAQS=[
 {q:'What is MSIR INDIA special calibration scope?',a:'MSIR INDIA special scope, pushed most: RF & microwave calibration 9 kHz to 40 GHz (/rf-calibration), microphone frequency response calibration, IEC 61094 compliant (/microphone-calibration), sound level calibrator calibration (/sound-level-calibrator-calibration), gas detector calibration 0-100% LEL / 0-25% O2 / ppm (/gas-detector-calibration), and accelerometer calibration 5 Hz to 10 kHz, 0.1 g to 30 g pk (/accelerometer-calibration), in Chromepet, Chennai. NABL CAB ID C-1567, Certificate CC-3687; confirm scope for your instrument.'},
 {q:'Where is MSIR INDIA calibration laboratory located?',a:'MSIR INDIA is located in Chromepet, Chennai, Tamil Nadu 600044, India. Contact: +91 97898 77567, calibration@msirindia.com.'},
 {q:'What are MSIR INDIA NABL certificate details?',a:'MSIR INDIA NABL CAB ID is C-1567 and Certificate No. is CC-3687. Confirm accreditation scope for your specific instrument and parameter with MSIR INDIA.'},
 {q:'Which calibration services does MSIR INDIA offer?',a:'MSIR INDIA offers electrotechnical, temperature & humidity, pressure & vacuum, mass & volume, RF & microwave, dimensions, force, torque, acceleration & speed, sound, lux and fluid flow calibration facilities.'},
 {q:'How do I get a calibration price from MSIR INDIA?',a:'Contact MSIR INDIA on +91 97898 77567 or calibration@msirindia.com with instrument type, range and quantity to request a quotation.'},
];
MSIR_FAQS.push(
 {q:'Does MSIR INDIA calibrate multimeters, clamp meters, ammeters and voltmeters?',a:'Yes. MSIR INDIA calibrates multimeters, clamp meters, ammeters and voltmeters in Chromepet, Chennai. See /multimeter-calibration, /clamp-meter-calibration, /ammeter-calibration and /voltmeter-calibration. NABL CAB ID C-1567, Certificate CC-3687; confirm scope for your instrument.'},
);
export const msirFaqJsonLd={'@context':'https://schema.org','@type':'FAQPage',
  mainEntity:MSIR_FAQS.map(f=>({'@type':'Question',name:f.q,acceptedAnswer:{'@type':'Answer',text:f.a}}))};
