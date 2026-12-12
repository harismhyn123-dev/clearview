import React from 'react';
import { Navbar } from './components/Navbar.tsx';
import { Hero } from './components/Hero.tsx';
import { ServicesSection } from './components/ServicesSection.tsx';
import { GallerySection } from './components/GallerySection.tsx';
import { WhyChooseUs } from './components/WhyChooseUs.tsx';
import { CalculatorSection } from './components/CalculatorSection.tsx';
import { TestimonialsSection } from './components/TestimonialsSection.tsx';
import { FaqSection } from './components/FaqSection.tsx';
import { Footer } from './components/Footer.tsx';
import { FloatingCta } from './components/FloatingCta.tsx';

export default function App() {
  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#1A1615] flex flex-col selection:bg-[#D4AF37] selection:text-white relative bg-architectural-grid">
      {/* Fixed Luxury Navigation Header */}
      <Navbar />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero />
        <ServicesSection />
        <GallerySection />
        <WhyChooseUs />
        <CalculatorSection />
        <TestimonialsSection />
        <FaqSection />
      </main>

      {/* Executive Footer */}
      <Footer />

      {/* Official WhatsApp Floating CTA */}
      <FloatingCta />
    </div>
  );
}
