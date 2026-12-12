import React from 'react';
import { Navbar } from '../../src/components/Navbar.tsx';
import { Hero } from '../../src/components/Hero.tsx';
import { ServicesSection } from '../../src/components/ServicesSection.tsx';
import { GallerySection } from '../../src/components/GallerySection.tsx';
import { WhyChooseUs } from '../../src/components/WhyChooseUs.tsx';
import { CalculatorSection } from '../../src/components/CalculatorSection.tsx';
import { TestimonialsSection } from '../../src/components/TestimonialsSection.tsx';
import { FaqSection } from '../../src/components/FaqSection.tsx';
import { Footer } from '../../src/components/Footer.tsx';
import { FloatingCta } from '../../src/components/FloatingCta.tsx';

/**
 * ClearView Kaca Film - Executive Main Application Component
 */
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
