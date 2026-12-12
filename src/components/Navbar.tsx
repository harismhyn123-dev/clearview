import React, { useState, useEffect } from 'react';
import { BrandLogo } from './BrandLogo.tsx';
import { APP_CONFIG } from '../../appConfig.js';
import { Menu, X, PhoneCall } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Layanan', href: '#layanan' },
    { label: 'Portofolio', href: '#portofolio' },
    { label: 'Keunggulan', href: '#keunggulan' },
    { label: 'Simulasi Kaca', href: '#kalkulator' },
    { label: 'FAQ', href: '#faq' },
  ];

  const waUrl = `https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
    'Halo ClearView Kaca Film, saya ingin konsultasi dan menanyakan jadwal survei lokasi untuk pemasangan kaca film/sandblast.'
  )}`;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-[#1A1615]/95 backdrop-blur-md shadow-lg shadow-black/20 border-b border-[#D4AF37]/20 py-3'
          : 'bg-[#1A1615] border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a href="#" className="flex items-center shrink-0" aria-label="ClearView Kaca Film Home">
            <BrandLogo variant="dark" />
          </a>

          {/* Zone 2: 4-5 Clean Single-Line Nav Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-300">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="whitespace-nowrap shrink-0 hover:text-[#D4AF37] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#D4AF37] hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Hamburger */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Primary Action Button (WhatsApp Direct) */}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-all shadow-md hover:shadow-[#D4AF37]/30 whitespace-nowrap"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Hubungi Kami</span>
            </a>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-neutral-300 hover:text-white hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1A1615] border-b border-[#D4AF37]/30 px-4 pt-3 pb-5 space-y-2 text-center animate-in fade-in duration-200">
          <div className="flex flex-col space-y-2 py-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-sm font-medium text-neutral-300 hover:text-[#D4AF37] hover:bg-white/5 rounded-md"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] rounded-xl"
            >
              <PhoneCall className="w-4 h-4" />
              <span>WhatsApp: {APP_CONFIG.contact.phoneDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
