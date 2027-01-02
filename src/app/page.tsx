import React from 'react';
import BackgroundGridCanvas from '@/components/canvas/BackgroundGridCanvas';
import HeroSection from '@/components/hero/HeroSection';
import SpecialistScrollSection from '@/components/sections/SpecialistScrollSection';
import ScrollStorytelling from '@/components/sections/ScrollStorytelling';
import ClientCapsules from '@/components/sections/ClientCapsules';
import CalibrationProcess from '@/components/sections/CalibrationProcess';
import BookingControlPanel from '@/components/sections/BookingControlPanel';
import { MSIR_FAQS, msirFaqJsonLd } from '@/lib/seo';

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-dark-950 text-white selection:bg-amber-500/30 selection:text-amber-400">
      
      {/* 120 FPS Background Laser & Particle Mesh Canvas */}
      <BackgroundGridCanvas />

      {/* 1. Full-Screen Cinematic Hero Experience */}
      <HeroSection />

      {/* 2. WE ARE SPECIALISTS IN - 4 Core Instrument Showcase */}
      <SpecialistScrollSection />

      {/* 3. Scroll Storytelling - Discipline Lab Domains */}
      <ScrollStorytelling />

      {/* 4. Orbiting Glass Client Trust Capsules */}
      <ClientCapsules />

      {/* 7. Futuristic 6-Step Calibration Pipeline Timeline */}
      <CalibrationProcess />

      {/* 8. Online Control Panel Booking & Optical Scanner */}
      <section className="max-w-5xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-white mb-4">MSIR INDIA Calibration Laboratory, Chennai</h2>
        <p className="text-slate-300 leading-relaxed">MSIR INDIA (MSIR India Pvt Ltd) is a calibration laboratory in Chromepet, Chennai, Tamil Nadu 600044, India, Special scope: RF &amp; microwave calibration 9 kHz to 40 GHz, microphone frequency response calibration, sound level calibrator calibration, gas detector calibration and accelerometer calibration — plus electrotechnical, temperature &amp; humidity, pressure, mass, dimensional, force, torque, sound, lux and flow calibration facilities. NABL CAB ID: C-1567, Certificate No.: CC-3687. Contact +91 97898 77567 or calibration@msirindia.com.</p>
        <div className="mt-10 space-y-6">
          {MSIR_FAQS.map(f => (<div key={f.q}><h3 className="font-semibold text-white">{f.q}</h3><p className="text-slate-400 mt-1">{f.a}</p></div>))}
        </div>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(msirFaqJsonLd) }} />
      </section>
      <BookingControlPanel />

    </div>
  );
}


