import React, { useState } from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { SafeImage } from './SafeImage.tsx';
import {
  Star,
  Quote,
  CheckCircle2,
  MapPin,
  Maximize2,
  X,
  Camera,
  Building2,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface ActiveLightboxData {
  title: string;
  image: string;
  client?: string;
  company?: string;
  location: string;
  review?: string;
  projectType?: string;
}

export const TestimonialsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [showAllProofs, setShowAllProofs] = useState<boolean>(false);
  const [lightboxData, setLightboxData] = useState<ActiveLightboxData | null>(null);

  const testimonials = APP_CONFIG.testimonials || [];
  const proofPhotos = (APP_CONFIG as any).installationProofPhotos || [];

  const filteredTestimonials = activeCategory === 'all'
    ? testimonials
    : testimonials.filter((t: any) => t.category === activeCategory);

  const categories = [
    { id: 'all', label: 'Semua Hasil Pemasangan' },
    { id: 'corporate', label: 'Korporat & BUMN' },
    { id: 'sandblast', label: 'Partisi Sandblast Kantor' },
    { id: 'solar', label: 'Kaca Film Gedung' },
    { id: 'branding', label: 'Branding & Signage' },
  ];

  const displayedProofs = showAllProofs ? proofPhotos : proofPhotos.slice(0, 8);

  const openTestimonialLightbox = (testi: any) => {
    setLightboxData({
      title: testi.projectType,
      image: testi.projectPhoto,
      client: testi.name,
      company: testi.company,
      location: testi.location,
      review: testi.content,
      projectType: testi.projectType,
    });
  };

  const openProofLightbox = (proof: any) => {
    setLightboxData({
      title: proof.title,
      image: proof.image,
      client: proof.client,
      company: proof.client,
      location: proof.location,
      projectType: proof.tag,
    });
  };

  return (
    <section id="testimoni" className="py-20 lg:py-28 bg-[#FAF8F5] relative overflow-hidden">
      {/* Decorative architectural ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-48 bg-gradient-to-b from-[#D4AF37]/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-xs font-bold tracking-widest uppercase text-[#B8972E] mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>05. Bukti Hasil Pemasangan & Ulasan Klien</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#1A1615] tracking-tight leading-tight">
            Testimoni Nyata Didukung <span className="text-[#D4AF37]">Dokumentasi Lapangan</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#66615C] leading-relaxed">
            Kepercayaan ratusan perusahaan dan pemilik properti dibangun atas hasil kerja nyata. Simak ulasan langsung berikut foto asli hasil instalasi teknisi profesional ClearView di Jabodetabek.
          </p>

          {/* Trust Highlights Strip */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs font-semibold text-[#1A1615]">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-neutral-200/80 shadow-xs">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>100% Foto Asli Lapangan</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-neutral-200/80 shadow-xs">
              <ShieldCheck className="w-4 h-4 text-[#D4AF37] shrink-0" />
              <span>Garansi Resmi Hingga 5 Tahun</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-neutral-200/80 shadow-xs">
              <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
              <span>BUMN, Gedung & Hunian Mewah</span>
            </div>
          </div>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 text-xs font-bold rounded-xl transition-all duration-200 ${
                  activeCategory === cat.id
                    ? 'bg-[#1A1615] text-[#D4AF37] shadow-md shadow-black/10 scale-105'
                    : 'bg-white text-neutral-600 hover:text-[#1A1615] hover:bg-neutral-100 border border-neutral-200/80'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Testimonials with Installation Photos Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTestimonials.map((testi: any) => (
            <div
              key={testi.id}
              className="group rounded-2xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-xl hover:border-[#D4AF37]/50 transition-all duration-300 flex flex-col overflow-hidden"
            >
              {/* Real Installation Photo Header */}
              <div
                onClick={() => openTestimonialLightbox(testi)}
                className="relative aspect-[16/10] w-full bg-neutral-900 overflow-hidden cursor-pointer shrink-0"
              >
                <SafeImage
                  src={testi.projectPhoto}
                  alt={testi.projectType}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />

                {/* Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-75 group-hover:opacity-90 transition-opacity" />

                {/* Top Badge: Verified Proof */}
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-emerald-500/40 text-[11px] font-bold text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Bukti Pemasangan Riil</span>
                </div>

                {/* Top Right Zoom Trigger */}
                <button
                  type="button"
                  title="Perbesar Foto Bukti"
                  className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/60 text-[#D4AF37] backdrop-blur-md flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-110 transition-all border border-white/10"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>

                {/* Bottom Image Caption */}
                <div className="absolute bottom-3 left-3 right-3">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#D4AF37] block">
                    {testi.categoryLabel || 'Portofolio Riil'}
                  </span>
                  <p className="text-xs font-bold text-white line-clamp-1">
                    {testi.projectType}
                  </p>
                </div>
              </div>

              {/* Review Card Body */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Rating & Project Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-1">
                      {[...Array(testi.rating || 5)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-[#D4AF37] text-[#D4AF37]" />
                      ))}
                      <span className="ml-1 text-xs font-bold text-[#1A1615]">5.0</span>
                    </div>

                    <Quote className="w-6 h-6 text-[#D4AF37]/25 shrink-0" />
                  </div>

                  {/* Testimonial Quote */}
                  <p className="text-sm text-neutral-700 leading-relaxed italic mb-5 line-clamp-4">
                    "{testi.content}"
                  </p>
                </div>

                {/* Client Profile & Actions */}
                <div className="pt-4 border-t border-neutral-100">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border border-[#D4AF37]/40 shadow-xs">
                      <SafeImage
                        src={testi.avatar}
                        alt={testi.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h4 className="text-sm font-bold text-[#1A1615] truncate">{testi.name}</h4>
                      <p className="text-xs text-neutral-500 font-medium truncate">{testi.role}</p>
                      <p className="text-xs font-bold text-[#B8972E] truncate">{testi.company}</p>
                      <div className="flex items-center gap-1 text-[11px] text-neutral-400 mt-0.5 truncate">
                        <MapPin className="w-3 h-3 text-[#D4AF37] shrink-0" />
                        <span className="truncate">{testi.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Bottom WhatsApp Consultation Button */}
                  <a
                    href={`https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
                      `Halo ClearView Kaca Film, saya melihat hasil pemasangan untuk ${testi.company} (${testi.projectType}) di website dan ingin konsultasi hasil serupa untuk ruangan saya.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-neutral-50 hover:bg-[#1A1615] text-[#1A1615] hover:text-[#D4AF37] text-xs font-bold border border-neutral-200/80 hover:border-[#1A1615] transition-all duration-200"
                  >
                    <span>Konsultasi Proyek Serupa</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- Dedicated Gallery: Dokumentasi Lengkap 21 Titik Pemasangan Riil --- */}
        <div className="mt-20 pt-16 border-t border-neutral-200/80">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#D4AF37] mb-1">
                <Camera className="w-3.5 h-3.5" />
                <span>Dokumentasi Lapangan Teknisi</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#1A1615] tracking-tight">
                21+ Dokumentasi Pemasangan di Jabodetabek
              </h3>
              <p className="text-sm text-[#66615C] mt-1">
                Klik gambar mana saja untuk melihat detail foto resolusi tinggi dan konsultasi pengerjaan.
              </p>
            </div>

            <button
              onClick={() => setShowAllProofs(!showAllProofs)}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-neutral-300 text-xs font-bold text-[#1A1615] hover:bg-neutral-50 shadow-xs transition-colors shrink-0"
            >
              <span>{showAllProofs ? 'Tampilkan Ringkas (8 Foto)' : `Lihat Semua (${proofPhotos.length} Foto)`}</span>
              {showAllProofs ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>

          {/* Grid of real installation proof photos */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {displayedProofs.map((proof: any) => (
              <div
                key={proof.id}
                onClick={() => openProofLightbox(proof)}
                className="group relative aspect-square rounded-xl overflow-hidden bg-neutral-900 border border-neutral-200 cursor-pointer shadow-xs hover:shadow-lg hover:border-[#D4AF37] transition-all duration-300"
              >
                <SafeImage
                  src={proof.image}
                  alt={proof.title}
                  className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                />

                {/* Scrim Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

                {/* Top Corner Badge */}
                <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/60 backdrop-blur-xs text-[10px] font-bold text-[#D4AF37] border border-white/10">
                  {proof.tag}
                </div>

                {/* Zoom Icon */}
                <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-3.5 h-3.5" />
                </div>

                {/* Bottom Details */}
                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                  <p className="text-xs font-bold text-white line-clamp-1 group-hover:text-[#F5E9BE] transition-colors">
                    {proof.title}
                  </p>
                  <div className="flex items-center gap-1 text-[11px] text-neutral-300 mt-0.5">
                    <MapPin className="w-3 h-3 text-[#D4AF37] shrink-0" />
                    <span className="truncate">{proof.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Banner inside Proof section */}
          <div className="mt-10 rounded-2xl bg-[#1A1615] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#D4AF37]/30 shadow-xl">
            <div className="text-center sm:text-left">
              <span className="text-xs font-extrabold uppercase tracking-widest text-[#D4AF37] block mb-1">
                Layanan Khusus Jabodetabek & Sekitarnya
              </span>
              <h4 className="text-xl sm:text-2xl font-bold">
                Ingin Kaca Ruangan Anda Rapi & Mewah Seperti Foto di Atas?
              </h4>
              <p className="text-sm text-neutral-300 mt-1 max-w-xl">
                Jadwalkan survei pengukuran gratis ke lokasi Anda. Tim kami akan membawakan katalog sampel fisik kaca film & stiker sandblast langsung ke tempat Anda.
              </p>
            </div>

            <a
              href={`https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
                'Halo ClearView Kaca Film, saya melihat dokumentasi foto hasil pemasangan di website dan ingin menjadwalkan survei pengukuran gratis ke lokasi saya.'
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-[#D4AF37] hover:bg-[#B8972E] text-[#1A1615] text-sm font-bold uppercase tracking-wider transition-colors shadow-lg shadow-[#D4AF37]/20 whitespace-nowrap shrink-0"
            >
              Jadwalkan Survei Gratis
            </a>
          </div>
        </div>
      </div>

      {/* --- Fullscreen High-Resolution Lightbox Modal --- */}
      {lightboxData && (
        <div
          onClick={() => setLightboxData(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#1A1615] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl flex flex-col"
          >
            {/* Modal Image Header */}
            <div className="relative aspect-[16/10] sm:aspect-video w-full bg-black flex items-center justify-center">
              <SafeImage
                src={lightboxData.image}
                alt={lightboxData.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setLightboxData(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors border border-white/20"
                title="Tutup Preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body & Info */}
            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5 border-t border-white/10 bg-[#161211]">
              <div className="space-y-1.5 max-w-xl">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/20">
                    {lightboxData.projectType || 'Dokumentasi Lapangan'}
                  </span>
                  <span className="text-xs text-neutral-400 font-medium">
                    {lightboxData.company || lightboxData.client}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white">{lightboxData.title}</h4>

                {lightboxData.review && (
                  <p className="text-xs sm:text-sm text-neutral-300 italic pt-1 border-t border-white/5">
                    "{lightboxData.review}"
                  </p>
                )}

                <div className="flex items-center gap-1.5 text-xs text-neutral-400 pt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{lightboxData.location}</span>
                </div>
              </div>

              {/* Action WhatsApp Button */}
              <a
                href={`https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
                  `Halo ClearView Kaca Film, saya melihat foto hasil pemasangan "${lightboxData.title}" (${lightboxData.location}) di website dan ingin hasil pemasangan serupa untuk ruangan saya.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-colors whitespace-nowrap shadow-md shrink-0"
              >
                <span>Pesan Hasil Serupa di WA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
