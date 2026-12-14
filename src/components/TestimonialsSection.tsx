import React, { useState } from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { SafeImage } from './SafeImage.tsx';
import {
  MapPin,
  Maximize2,
  X,
  Camera,
  ArrowRight,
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
  const [showAllProofs, setShowAllProofs] = useState<boolean>(false);
  const [lightboxData, setLightboxData] = useState<ActiveLightboxData | null>(null);

  const proofPhotos = (APP_CONFIG as any).installationProofPhotos || [];

  const displayedProofs = showAllProofs ? proofPhotos : proofPhotos.slice(0, 8);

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
        {/* --- Dedicated Gallery: Dokumentasi Lengkap 21 Titik Pemasangan Riil --- */}
        <div>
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
