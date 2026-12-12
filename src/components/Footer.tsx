import React from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { BrandLogo } from './BrandLogo.tsx';
import { MapPin, Phone, Mail, Clock, ShieldCheck, ExternalLink } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#120F0E] text-neutral-400 text-xs border-t border-white/10 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Mission (4 cols) */}
          <div className="lg:col-span-4">
            <BrandLogo variant="dark" className="mb-4" />
            <p className="text-neutral-400 text-xs leading-relaxed mb-6">
              {APP_CONFIG.description} Spesialisasi instalasi kaca film tolak panas, stiker sandblast kantor, digital printing, dan cutting sticker presisi tinggi di Bekasi dan Jabodetabek.
            </p>

            <div className="flex items-center gap-2 text-[#D4AF37] font-semibold text-xs">
              <ShieldCheck className="w-4 h-4" />
              <span>Garansi Kualitas Material & Pemasangan s.d 5 Tahun</span>
            </div>
          </div>

          {/* Quick Nav Links (2 cols) */}
          <div className="lg:col-span-2">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Navigasi
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Layanan & Produk
                </a>
              </li>
              <li>
                <a href="#portofolio" className="hover:text-[#D4AF37] transition-colors">
                  Galeri Portofolio
                </a>
              </li>
              <li>
                <a href="#keunggulan" className="hover:text-[#D4AF37] transition-colors">
                  Keunggulan Kami
                </a>
              </li>
              <li>
                <a href="#kalkulator" className="hover:text-[#D4AF37] transition-colors">
                  Simulasi Kaca & Survei
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#D4AF37] transition-colors">
                  Tanya Jawab (FAQ)
                </a>
              </li>
            </ul>
          </div>

          {/* Layanan Unggulan (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Layanan Utama
            </h4>
            <ul className="space-y-2.5">
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Kaca Film Tolak Panas (Solar Control)
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Stiker Sandblast (Kaca Es Buram)
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Custom Cutting Sticker & Oracal 651
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Stiker One Way Vision Printing
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Safety & Security Anti Pecah Kaca
                </a>
              </li>
              <li>
                <a href="#layanan" className="hover:text-[#D4AF37] transition-colors">
                  Dekorasi Kaca Interior Artistik
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details (3 cols) */}
          <div className="lg:col-span-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">
              Kontak & Workshop
            </h4>
            <div className="space-y-3.5">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  {APP_CONFIG.contact.address}
                  <a
                    href={APP_CONFIG.contact.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#D4AF37] ml-1.5 hover:underline"
                  >
                    <span>(Buka Maps)</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`https://wa.me/${APP_CONFIG.contact.whatsappInt}`}
                  className="hover:text-[#D4AF37] font-semibold text-white"
                >
                  WhatsApp: {APP_CONFIG.contact.phoneDisplay}
                </a>
              </div>

              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <a
                  href={`mailto:${APP_CONFIG.contact.email}`}
                  className="hover:text-[#D4AF37]"
                >
                  {APP_CONFIG.contact.email}
                </a>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{APP_CONFIG.contact.workingHours}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500">
          <p>© {currentYear} {APP_CONFIG.brandName}. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-6">
            <span>Wilayah Layanan: {APP_CONFIG.contact.coverageArea}</span>
            <span aria-hidden="true">·</span>
            <span>Garansi Resmi Bahan & Pasang</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
