import React, { useState } from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { SafeImage } from './SafeImage.tsx';
import { Maximize2, MapPin, X, Camera } from 'lucide-react';

export const GallerySection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [activeTab, setActiveTab] = useState<'curated' | 'onsite'>('curated');
  const [lightboxItem, setLightboxItem] = useState<{
    title: string;
    image: string;
    category: string;
    location: string;
  } | null>(null);

  // Real on-site installation documentation from ClearView
  const onsitePhotos = [
    {
      title: 'Sandblast Partisi Kaca & Pintu Devtech Office',
      image: '/assets/aistudio/IMG-20261211-WA0045_2468a0db.jpg',
      category: 'Sandblast Partisi Kantor',
      location: 'Bekasi Barat',
    },
    {
      title: 'Kaca Film Blue Reflective Tolak Panas Fasad Gedung',
      image: '/assets/aistudio/IMG-20261211-WA0051_53f938c4.jpg',
      category: 'Kaca Film Gedung',
      location: 'Kawasan Industri Jabodetabek',
    },
    {
      title: 'Sandblast Printing Logo PT Bintang Toedjoe & Pintu Utama',
      image: '/assets/aistudio/IMG-20261211-WA0059_3ee2eb14.jpg',
      category: 'Sandblast Printing Logo Lobby',
      location: 'Kawasan Industri Pulogadung',
    },
    {
      title: 'Sandblast Artistik Motif Batik Parang & Wayang Nusantara',
      image: '/assets/aistudio/IMG-20261211-WA0074_c0867f8c.jpg',
      category: 'Dekorasi Budaya & Auditorium',
      location: 'Lobby Gedung Pertemuan Jakarta',
    },
    {
      title: 'Partisi Kaca Sudut Sandblast Ukiran & Logo Indonesia SIPF',
      image: '/assets/aistudio/IMG-20261211-WA0085_1465f41e.jpg',
      category: 'Korporat & Lembaga Keuangan',
      location: 'SCBD Sudirman Jakarta',
    },
    {
      title: 'Kaca Film Fasad Arsitektur Mewah & Tolak Panas Ekstrem',
      image: '/assets/aistudio/IMG-20261211-WA0057_50be6d76.jpg',
      category: 'Fasad Arsitektur Gedung',
      location: 'Kawasan Bisnis Cikarang',
    },
    {
      title: 'Instalasi Digital Printing Wall Graphic Kyzn Sports Club',
      image: '/assets/aistudio/IMG-20261211-WA0081_1a9fe611.jpg',
      category: 'Digital Printing & Wall Wrap',
      location: 'BSD City Tangerang',
    },
    {
      title: 'Cutting Sticker Doodle Kafe & Signage Pintu Smoking Room',
      image: '/assets/aistudio/IMG-20261211-WA0079_c7a61342.jpg',
      category: 'Signage Kafe & Resto',
      location: 'Harapan Indah Bekasi',
    },
    {
      title: 'Kaca Film Oneway Cermin Privasi & Tolak Panas Rooftop',
      image: '/assets/aistudio/IMG-20261211-WA0078_9ce33b42.jpg',
      category: 'Kaca Film Oneway Cermin',
      location: 'Rooftop Gedung Komersial',
    },
    {
      title: 'Stiker Kaca Motif Tralis Geometris Oriental Pintu Ganda',
      image: '/assets/aistudio/IMG-20261211-WA0088_ab0d20da.jpg',
      category: 'Pintu Kaca Dekoratif',
      location: 'Hunian Mewah Bekasi',
    },
    {
      title: 'Sandblast Motif Geometris 3D Maze Kusen Hitam Industrial',
      image: '/assets/aistudio/IMG-20261211-WA0075_5440f90f.jpg',
      category: 'Partisi Kantor Modern',
      location: 'Creative Hub Jakarta',
    },
    {
      title: 'Branding Wall Wrap & Backdrop Acara HUT ke-130 Bank BRI',
      image: '/assets/aistudio/IMG-20261211-WA0082_bc5156bc.jpg',
      category: 'Branding Korporat Bank',
      location: 'Pusat Kota Bekasi',
    },
  ];

  const curatedList = APP_CONFIG.gallery;

  const currentDisplayList = activeTab === 'curated' ? curatedList : onsitePhotos;

  return (
    <section id="portofolio" className="py-20 lg:py-28 bg-[#1A1615] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D4AF37] mb-2">
              <span>02. Galeri Visual Portofolio</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Karya Pemasangan & Bukti Kualitas Nyata
            </h2>
            <p className="mt-3 text-base text-neutral-400">
              Setiap potongan film dan stiker dipasang dengan ketelitian millimeter, teknik pembersihan kaca intensif, dan bebas debu/gelembung untuk estetika jangka panjang.
            </p>
          </div>

          {/* Tab Selector: Curated Showcase vs Onsite Projects */}
          <div className="flex items-center gap-2 p-1.5 bg-white/10 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setActiveTab('curated')}
              className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'curated'
                  ? 'bg-[#D4AF37] text-[#1A1615] shadow-md font-bold'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              Galeri Arsitektur HD
            </button>
            <button
              onClick={() => setActiveTab('onsite')}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === 'onsite'
                  ? 'bg-[#D4AF37] text-[#1A1615] shadow-md font-bold'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Dokumentasi Lapangan Real</span>
            </button>
          </div>
        </div>

        {/* Gallery Grid (Asymmetric Bento rhythm) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {currentDisplayList.map((item, idx) => (
            <div
              key={idx}
              onClick={() =>
                setLightboxItem({
                  title: item.title,
                  image: item.image,
                  category: item.category,
                  location: item.location,
                })
              }
              className="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-white/10 cursor-pointer shadow-lg hover:border-[#D4AF37]/50 transition-all duration-300"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Scrim Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />

              {/* Hover Zoom Icon */}
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/50 text-[#D4AF37] backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <Maximize2 className="w-4 h-4" />
              </div>

              {/* Card Meta Content */}
              <div className="absolute bottom-4 left-4 right-4">
                <div className="text-[11px] font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                  {item.category}
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-[#F3E5AB] transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                  <span>{item.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-4xl w-full bg-[#1A1615] rounded-2xl overflow-hidden border border-[#D4AF37]/40 shadow-2xl flex flex-col"
          >
            <div className="relative aspect-video w-full bg-black flex items-center justify-center">
              <SafeImage
                src={lightboxItem.image}
                alt={lightboxItem.title}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setLightboxItem(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black transition-colors border border-white/20"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div>
                <span className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider">
                  {lightboxItem.category}
                </span>
                <h4 className="text-lg font-bold text-white mt-0.5">{lightboxItem.title}</h4>
                <div className="flex items-center gap-1.5 text-xs text-neutral-400 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>{lightboxItem.location}</span>
                </div>
              </div>

              <a
                href={`https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
                  `Halo ClearView Kaca Film, saya melihat hasil portofolio "${lightboxItem.title}" di website dan ingin hasil pemasangan serupa untuk ruangan saya.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-colors whitespace-nowrap"
              >
                Ingin Pasang Seperti Ini
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
