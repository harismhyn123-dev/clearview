import React from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { SafeImage } from './SafeImage.tsx';
import { ShieldCheck, Sparkles, MapPin, ArrowRight, Calculator } from 'lucide-react';

export const Hero: React.FC = () => {
  const waUrl = `https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
    'Halo ClearView Kaca Film, saya ingin konsultasi dan survei gratis pemasangan kaca film/sandblast.'
  )}`;

  return (
    <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden bg-[#1A1615]">
      {/* Background Layer: Architectural Glass Facade Image with Luxury Scrim */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 mix-blend-luminosity scale-105 pointer-events-none"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop')`,
        }}
      />

      {/* Luxury Gradient Overlay & Glass Mesh */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#1A1615]/90 via-[#1A1615]/95 to-[#FAF8F5] pointer-events-none" />

      {/* Atmospheric Gold Ambient Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#D4AF37]/15 blur-[140px] rounded-full pointer-events-none" />

      {/* Subtle Geometric Architectural Watermark Lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#D4AF3708_1px,transparent_1px),linear-gradient(to_bottom,#D4AF3708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_40%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Value Proposition & Copy (7 cols on lg) */}
          <div className="lg:col-span-7 flex flex-col justify-center text-left">
            {/* Clean Editorial Kicker */}
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#D4AF37] mb-4">
              <span>{APP_CONFIG.contact.coverageArea.split('(')[0]}</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>Spesialis Kaca Film & Sandblast</span>
              <span aria-hidden="true" className="text-white/40">·</span>
              <span>Garansi s.d 5 Tahun</span>
            </div>

            {/* Dominant Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.12] mb-6 max-w-2xl text-balance">
              Solusi Kaca Film, Sandblast & Sticker{' '}
              <span className="gold-gradient-text inline-block">Profesional & Bergaransi</span>
            </h1>

            {/* Sub-headline */}
            <p className="text-base sm:text-lg text-neutral-300 leading-relaxed mb-8 max-w-xl">
              Melayani pemasangan kaca film tolak panas, stiker sandblast artistik kantor, digital printing, dan cutting sticker dengan hasil rapi, presisi tanpa gelembung, serta material 100% original.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mb-8">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-all shadow-lg shadow-[#D4AF37]/25 hover:-translate-y-0.5"
              >
                <span>Konsultasi & Survei Gratis</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#kalkulator"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-[#D4AF37]/40 hover:border-[#D4AF37] rounded-xl transition-all"
              >
                <Calculator className="w-4 h-4 text-[#D4AF37]" />
                <span>Simulasi Ukuran Kaca</span>
              </a>
            </div>

            {/* Trust Markers Bar */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-neutral-400">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                <span>Teknisi Berpengalaman & Alat Lengkap</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>Bebas Gelembung & Bergaransi</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#D4AF37]" />
                <span>Survei Lokasi Langsung Jabodetabek</span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Visual Asset Card (5 cols on lg) */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl p-2 bg-gradient-to-b from-[#D4AF37]/40 via-white/10 to-transparent shadow-2xl backdrop-blur-md">
              <div className="relative rounded-xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-[#1A1615]">
                <SafeImage
                  src={APP_CONFIG.heroImage}
                  fallbackSrc={APP_CONFIG.heroFallbackImage}
                  alt="ClearView Kaca Film Pemasangan Partisi Kantor & Gedung"
                  className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-700"
                />

                {/* Dark Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* Overlaid Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-lg bg-[#1A1615]/90 backdrop-blur-md border border-[#D4AF37]/30 text-white">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-[#D4AF37] font-bold uppercase tracking-wider">Foto Fasad Riil</span>
                    <span className="text-neutral-400">Bekasi & Jabodetabek</span>
                  </div>
                  <p className="text-sm font-semibold text-white">
                    Kaca Film Tolak Panas Fasad Arsitektur Mewah & Partisi Gedung
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Proof & Quantified Stats Strip (Full-Width Row Below Hero Split) */}
        <div className="mt-14 sm:mt-16 pt-8 pb-8 px-6 sm:px-10 rounded-2xl bg-white shadow-xl border border-neutral-200/80">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center divide-y sm:divide-y-0 sm:divide-x divide-neutral-200">
            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1615] tabular-nums tracking-tight">
                {APP_CONFIG.experienceYears}
              </div>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 mt-1">
                Tahun Pengalaman Terpercaya
              </p>
            </div>

            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1615] tabular-nums tracking-tight">
                {APP_CONFIG.completedProjects}
              </div>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 mt-1">
                Proyek Selesai & Berhasil
              </p>
            </div>

            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1A1615] tabular-nums tracking-tight">
                {APP_CONFIG.satisfactionRate}
              </div>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 mt-1">
                Tingkat Kepuasan Pelanggan
              </p>
            </div>

            <div className="pt-4 sm:pt-0">
              <div className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#D4AF37] tabular-nums tracking-tight">
                {APP_CONFIG.warrantyYears}
              </div>
              <p className="text-xs sm:text-sm font-medium text-neutral-600 mt-1">
                Jaminan Garansi Resmi Produk
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
