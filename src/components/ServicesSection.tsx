import React, { useState } from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { SafeImage } from './SafeImage.tsx';
import { Check, ArrowUpRight, MessageCircle } from 'lucide-react';

export const ServicesSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [selectedProduct, setSelectedProduct] = useState<(typeof APP_CONFIG.products)[0] | null>(null);

  const categories = [
    { id: 'all', label: 'Semua Layanan' },
    { id: 'kaca-film', label: 'Kaca Film Tolak Panas' },
    { id: 'sandblast', label: 'Stiker Sandblast' },
    { id: 'cutting', label: 'Cutting & Branding' },
  ];

  const filteredProducts = APP_CONFIG.products.filter((p) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'kaca-film') return p.id.includes('kaca-film');
    if (activeCategory === 'sandblast') return p.id.includes('sandblast') || p.id.includes('dekorasi');
    if (activeCategory === 'cutting') return p.id.includes('cutting') || p.id.includes('digital');
    return true;
  });

  return (
    <section id="layanan" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D4AF37] mb-2">
              <span>01. Katalog Layanan & Produk Unggulan</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1615] tracking-tight">
              Spesialisasi Pemasangan Kaca Film & Dekorasi Kaca
            </h2>
            <p className="mt-3 text-base text-[#66615C]">
              Pilihan material kualitas premium berstandar internasional dengan pengerjaan presisi, rapi, dan bergaransi resmi untuk properti komersial maupun hunian pribadi Anda.
            </p>
          </div>

          {/* Category Filter Controls */}
          <div className="flex items-center gap-1.5 p-1.5 bg-neutral-200/70 rounded-xl overflow-x-auto max-w-full shrink-0">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === cat.id
                    ? 'bg-[#1A1615] text-white shadow-sm'
                    : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-300/60'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => {
            const productWaUrl = `https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
              `Halo ClearView Kaca Film, saya tertarik dengan layanan "${product.name}". Mohon informasi katalog dan jadwal survei gratis ke lokasi saya.`
            )}`;

            return (
              <div
                key={product.id}
                className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-neutral-200/80 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                {/* Product Image */}
                <div className="relative aspect-[16/10] overflow-hidden bg-neutral-900">
                  <SafeImage
                    src={product.image}
                    fallbackSrc={product.fallbackImage}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                  {/* Badge */}
                  <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#1A1615]/90 backdrop-blur-md border border-[#D4AF37]/40 text-[11px] font-bold text-[#D4AF37]">
                    {product.badge}
                  </div>

                  {/* Service status overlay */}
                  <div className="absolute bottom-3 right-3 px-3 py-1 rounded bg-[#1A1615]/90 backdrop-blur-md text-[11px] font-semibold text-[#D4AF37] border border-[#D4AF37]/30 shadow-sm">
                    {product.serviceStatus || 'Survei Lokasi Gratis'}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Unboxed Metadata */}
                    <div className="text-xs font-semibold text-[#D4AF37] uppercase tracking-wider mb-1.5">
                      {product.category}
                    </div>

                    <h3 className="text-xl font-bold text-[#1A1615] group-hover:text-[#D4AF37] transition-colors mb-2.5">
                      {product.name}
                    </h3>

                    <p className="text-sm text-[#66615C] leading-relaxed mb-5">
                      {product.shortDesc}
                    </p>

                    {/* Features List */}
                    <div className="space-y-2 mb-6 pt-4 border-t border-neutral-100">
                      {product.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2 text-xs text-neutral-700">
                          <Check className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="pt-4 border-t border-neutral-100 flex items-center gap-3">
                    <a
                      href={productWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-colors shadow-sm"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Pesan / Tanya</span>
                    </a>

                    <button
                      onClick={() => setSelectedProduct(product)}
                      className="inline-flex items-center justify-center p-2.5 text-neutral-600 hover:text-[#1A1615] hover:bg-neutral-100 rounded-xl transition-colors border border-neutral-200"
                      title="Lihat Detail Spesifikasi"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-neutral-200 max-h-[90vh] flex flex-col">
            <div className="relative aspect-video w-full bg-neutral-900">
              <SafeImage
                src={selectedProduct.image}
                fallbackSrc={selectedProduct.fallbackImage}
                alt={selectedProduct.name}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              <div className="text-xs font-bold text-[#D4AF37] uppercase tracking-wider mb-1">
                {selectedProduct.category}
              </div>
              <h3 className="text-2xl font-bold text-[#1A1615] mb-2">{selectedProduct.name}</h3>
              <div className="inline-block px-3 py-1 rounded bg-[#D4AF37]/15 text-[#D4AF37] font-bold text-xs mb-4">
                {selectedProduct.serviceStatus || 'Survei & Sampel Fisik Gratis'}
              </div>

              <p className="text-sm text-neutral-700 leading-relaxed mb-6">{selectedProduct.fullDesc}</p>

              <div className="mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-900 mb-3">
                  Keunggulan Teknis:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProduct.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-neutral-700 p-2 bg-neutral-50 rounded-lg">
                      <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-neutral-100">
                <a
                  href={`https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
                    `Halo ClearView Kaca Film, saya ingin konsultasi mengenai "${selectedProduct.name}". Bisakah survei ke lokasi saya?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 text-xs font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Jadwalkan Survei WhatsApp</span>
                </a>
                <button
                  onClick={() => setSelectedProduct(null)}
                  className="px-5 py-3 text-xs font-semibold text-neutral-600 hover:text-neutral-900 bg-neutral-100 hover:bg-neutral-200 rounded-xl transition-colors"
                >
                  Tutup
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
