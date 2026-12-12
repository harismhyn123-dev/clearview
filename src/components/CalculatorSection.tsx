import React, { useState, useId } from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { Ruler, MessageSquare, Info, Check, ShieldCheck, Clock, Calendar } from 'lucide-react';

interface ServiceOption {
  id: string;
  name: string;
  category: string;
  defaultOptions: string[];
}

export const CalculatorSection: React.FC = () => {
  const serviceSelectId = useId();
  const widthInputId = useId();
  const heightInputId = useId();
  const quantityInputId = useId();
  const directAreaInputId = useId();

  const services: ServiceOption[] = [
    {
      id: 'kaca-film-solar',
      name: 'Kaca Film Tolak Panas (Solar Control)',
      category: 'Kaca Film Arsitektur',
      defaultOptions: [
        '40% (Terang Sejuk & Teduh)',
        '60% (Medium Seimbang Privasi)',
        '80% (Maksimal Tolak Panas & Privasi)',
        'Oneway Cermin Silver (Privasi Luar)',
      ],
    },
    {
      id: 'sandblast-frosted',
      name: 'Stiker Sandblast (Kaca Es Buram)',
      category: 'Dekorasi & Partisi Kantor',
      defaultOptions: [
        'Sandblast Polos Full',
        'Sandblast Motif Strip Garis',
        'Sandblast Custom Cutting Logo',
        'Sandblast Gradasi Kabut',
      ],
    },
    {
      id: 'cutting-sticker',
      name: 'Custom Cutting Sticker & Vinyl Lettering',
      category: 'Branding Signage',
      defaultOptions: [
        'Oracal 651 Solid Color',
        'Gold & Silver Metallic Accent',
        'Cutting Logo Pintu Kaca Kantor',
        'Teks Jam Operasional Toko',
      ],
    },
    {
      id: 'one-way-vision',
      name: 'Stiker One Way Vision Printing',
      category: 'Promosi Luar Ruang',
      defaultOptions: [
        'Cetak Tinta UV Tahan Cuaca',
        'One Way Standar Etalase Ruko',
        'Branding Kaca Belakang Mobil',
      ],
    },
    {
      id: 'safety-film',
      name: 'Safety & Security Film (Anti Pecah)',
      category: 'Keamanan Properti',
      defaultOptions: [
        'Ketebalan 4 Mil (Kaca Standar)',
        'Ketebalan 7 Mil (Tahan Benturan Keras)',
        'Ketebalan 8 Mil (Gedung & Sekolah)',
      ],
    },
    {
      id: 'dekorasi-artistik',
      name: 'Dekorasi Kaca Interior Artistik',
      category: 'Desain Interior',
      defaultOptions: [
        'Motif Kayu Elegan',
        'Motif Marmer Mewah',
        'Motif Geometris Kontemporer',
      ],
    },
  ];

  const [selectedServiceId, setSelectedServiceId] = useState<string>(services[0].id);
  const [selectedVariant, setSelectedVariant] = useState<string>(services[0].defaultOptions[0]);
  const [inputMode, setInputMode] = useState<'dimensions' | 'direct'>('dimensions');

  // Dimension inputs
  const [widthM, setWidthM] = useState<number>(1.2);
  const [heightM, setHeightM] = useState<number>(1.5);
  const [quantity, setQuantity] = useState<number>(4);

  // Direct area input
  const [directArea, setDirectArea] = useState<number>(10);

  const currentService = services.find((s) => s.id === selectedServiceId) || services[0];

  // Calculate total area in m²
  const totalArea =
    inputMode === 'dimensions'
      ? Math.max(0.1, Number((widthM * heightM * quantity).toFixed(2)))
      : Math.max(0.1, directArea);

  // Estimated installation duration
  const estimatedDuration = totalArea <= 15 ? '3 - 5 Jam (1 Hari)' : totalArea <= 40 ? '1 Hari Kerja' : '1 - 2 Hari Kerja';

  // WhatsApp Pre-filled payload
  const waMessage = `Halo ClearView Kaca Film, saya telah menghitung kebutuhan bidang kaca di website:
- Layanan: ${currentService.name}
- Varian/Spesifikasi: ${selectedVariant}
- Luas Bidang Kaca: ${totalArea} m² ${inputMode === 'dimensions' ? `(${widthM}m x ${heightM}m x ${quantity} bidang)` : ''}

Mohon dijadwalkan survei pengukuran gratis ke lokasi saya dan dibawakan sampel fisik materialnya. Terima kasih.`;

  const waLink = `https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(waMessage)}`;

  return (
    <section id="kalkulator" className="py-20 lg:py-28 bg-[#1A1615] text-white relative overflow-hidden">
      {/* Background soft glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#D4AF37]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D4AF37] mb-2">
            <span>04. Simulasi Kaca & Permintaan Survei</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Simulasi Luas Kaca & Pengajuan Survei Lokasi
          </h2>
          <p className="mt-3 text-base text-neutral-400">
            Hitung perkiraan luas bidang kaca Anda dan tentukan spesifikasi material yang diinginkan. Tim teknisi ClearView siap melakukan survei lokasi dan pembawaan sampel fisik secara gratis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Controls Form (7 cols) */}
          <div className="lg:col-span-7 bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 backdrop-blur-md">
            {/* Step 1: Select Service */}
            <div className="mb-6">
              <label htmlFor={serviceSelectId} className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                1. Pilih Jenis Layanan Kaca:
              </label>
              <select
                id={serviceSelectId}
                value={selectedServiceId}
                onChange={(e) => {
                  const s = services.find((item) => item.id === e.target.value);
                  setSelectedServiceId(e.target.value);
                  if (s) setSelectedVariant(s.defaultOptions[0]);
                }}
                className="w-full bg-[#1A1615] border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37] transition-colors"
              >
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Step 2: Select Variant / Darkness / Motif */}
            <div className="mb-6">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                2. Pilih Varian / Motif / Tingkat Kegelapan:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {currentService.defaultOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedVariant(opt)}
                    className={`p-3 text-xs font-semibold rounded-xl text-left border transition-all ${
                      selectedVariant === opt
                        ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#D4AF37]'
                        : 'bg-white/5 border-white/10 text-neutral-300 hover:border-white/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{opt}</span>
                      {selectedVariant === opt && <Check className="w-3.5 h-3.5 text-[#D4AF37]" />}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Input Mode Selector */}
            <div className="mb-6">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                  3. Metode Input Ukuran Kaca:
                </span>
                <div className="flex items-center gap-1 p-1 bg-black/40 rounded-lg text-xs">
                  <button
                    type="button"
                    onClick={() => setInputMode('dimensions')}
                    className={`px-3 py-1 rounded-md font-semibold transition-all ${
                      inputMode === 'dimensions' ? 'bg-[#D4AF37] text-[#1A1615]' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Panjang x Lebar
                  </button>
                  <button
                    type="button"
                    onClick={() => setInputMode('direct')}
                    className={`px-3 py-1 rounded-md font-semibold transition-all ${
                      inputMode === 'direct' ? 'bg-[#D4AF37] text-[#1A1615]' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    Total m² Langsung
                  </button>
                </div>
              </div>

              {inputMode === 'dimensions' ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label htmlFor={widthInputId} className="block text-[11px] text-neutral-400 mb-1">Lebar (Meter)</label>
                    <input
                      id={widthInputId}
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={widthM}
                      onChange={(e) => setWidthM(parseFloat(e.target.value) || 0.1)}
                      className="w-full bg-[#1A1615] border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label htmlFor={heightInputId} className="block text-[11px] text-neutral-400 mb-1">Tinggi (Meter)</label>
                    <input
                      id={heightInputId}
                      type="number"
                      step="0.1"
                      min="0.1"
                      value={heightM}
                      onChange={(e) => setHeightM(parseFloat(e.target.value) || 0.1)}
                      className="w-full bg-[#1A1615] border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label htmlFor={quantityInputId} className="block text-[11px] text-neutral-400 mb-1">Jumlah Jendela</label>
                    <input
                      id={quantityInputId}
                      type="number"
                      step="1"
                      min="1"
                      value={quantity}
                      onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
                      className="w-full bg-[#1A1615] border border-neutral-700 rounded-xl px-3 py-2 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label htmlFor={directAreaInputId} className="block text-[11px] text-neutral-400 mb-1">
                    Total Luas Keseluruhan (Meter Persegi / m²)
                  </label>
                  <input
                    id={directAreaInputId}
                    type="number"
                    step="1"
                    min="1"
                    value={directArea}
                    onChange={(e) => setDirectArea(parseFloat(e.target.value) || 1)}
                    className="w-full bg-[#1A1615] border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#D4AF37]"
                    placeholder="Contoh: 15"
                  />
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 text-xs text-neutral-400 pt-2 border-t border-white/10">
              <Info className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span>Ukuran riil akurat akan diverifikasi langsung oleh teknisi saat survei gratis ke lokasi Anda.</span>
            </div>
          </div>

          {/* Result Card (5 cols) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-[#241F1E] to-[#1A1615] border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <span className="text-xs font-bold uppercase tracking-wider text-[#D4AF37]">
                  Ringkasan Kebutuhan Kaca
                </span>
                <span className="text-[11px] font-semibold text-[#D4AF37] px-2 py-0.5 rounded bg-[#D4AF37]/10 border border-[#D4AF37]/30">
                  Survei Gratis
                </span>
              </div>

              {/* Specification Breakdown */}
              <div className="py-5 space-y-3.5 text-xs">
                <div className="flex justify-between text-neutral-300">
                  <span>Layanan Dipilih:</span>
                  <span className="font-semibold text-white text-right max-w-[200px] truncate">
                    {currentService.name}
                  </span>
                </div>

                <div className="flex justify-between text-neutral-300">
                  <span>Varian / Spesifikasi:</span>
                  <span className="font-semibold text-[#D4AF37] text-right">{selectedVariant}</span>
                </div>

                <div className="flex justify-between text-neutral-300">
                  <span>Total Perhitungan Luas:</span>
                  <span className="font-bold text-white tabular-nums text-sm">{totalArea} m²</span>
                </div>

                <div className="flex justify-between text-neutral-300">
                  <span>Estimasi Pengerjaan:</span>
                  <span className="font-semibold text-white">{estimatedDuration}</span>
                </div>
              </div>

              {/* Inclusions & Guarantees */}
              <div className="pt-4 border-t border-white/10 mb-6 space-y-2">
                <span className="text-xs text-neutral-400 uppercase tracking-wider block mb-2 font-semibold">
                  Fasilitas & Jaminan Layanan:
                </span>
                <div className="flex items-center gap-2 text-xs text-neutral-200">
                  <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Survei Lokasi & Pengukuran Gratis (Jabodetabek)</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-200">
                  <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Katalog Sampel Fisik Dibawakan Langsung</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-neutral-200">
                  <Check className="w-4 h-4 text-[#D4AF37] shrink-0" />
                  <span>Garansi Resmi Bahan & Pemasangan Hingga 5 Tahun</span>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Action Button */}
            <div className="space-y-3">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 text-xs sm:text-sm font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-all shadow-lg shadow-[#D4AF37]/30 text-center"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Ajukan Survei Lokasi via WhatsApp</span>
              </a>

              <p className="text-center text-[11px] text-neutral-400">
                Admin akan segera mengonfirmasi jadwal kunjungan teknisi ke tempat Anda.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
