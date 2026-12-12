import React from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { Shield, Award, Ruler, CheckCircle2, ThumbsUp, Wrench } from 'lucide-react';

export const WhyChooseUs: React.FC = () => {
  const pillars = [
    {
      icon: Award,
      title: 'Teknisi Berpengalaman & Teliti',
      desc: 'Dikerjakan oleh aplikator ahli dengan jam terbang tinggi. Menggunakan teknik pembersihan kaca mendalam untuk hasil mulus tanpa gelembung udara dan bebas debu partikel.',
    },
    {
      icon: Shield,
      title: 'Material 100% Original & Bergaransi',
      desc: 'Menyediakan merk terkemuka internasional (3M, Solar Gard, Sun Polar, Oracal Jerman). Dilengkapi kartu garansi resmi s.d 5 tahun terhadap gelembung dan pemudaran.',
    },
    {
      icon: Ruler,
      title: 'Survei & Sampel Fisik Gratis',
      desc: 'Tim kami siap datang ke kantor, ruko, atau rumah Anda di seluruh area Jabodetabek untuk mengukur bidang kaca secara presisi sambil membawakan sampel material fisik.',
    },
    {
      icon: ThumbsUp,
      title: 'Penawaran Spesifik & Survei Gratis',
      desc: 'Proposal penawaran disesuaikan secara akurat dengan luas bidang riil dan kebutuhan spesifikasi kaca Anda tanpa markup tersembunyi.',
    },
  ];

  return (
    <section id="keunggulan" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D4AF37] mb-2">
            <span>03. Standar Kualitas & Keunggulan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1615] tracking-tight">
            Mengapa Ratusan Klien Mempercayakan Kaca Mereka Kepada ClearView?
          </h2>
          <p className="mt-3 text-base text-[#66615C]">
            Komitmen kami bukan sekadar menempelkan stiker atau film kaca, melainkan memberikan solusi perlindungan termal, privasi kerja, dan estetika arsitektur yang tahan bertahun-tahun.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-8 rounded-2xl bg-white border border-neutral-200/80 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-[#1A1615] text-[#D4AF37] flex items-center justify-center mb-6 shadow-md">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-[#1A1615] mb-3 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[#66615C] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-100 flex items-center gap-1.5 text-xs font-semibold text-[#D4AF37]">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Standar Profesional ClearView</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Operational Workflow Ribbon */}
        <div className="mt-14 p-6 sm:p-8 rounded-2xl bg-[#1A1615] text-white border border-[#D4AF37]/30">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
            <div className="pt-2 md:pt-0 px-3">
              <span className="text-[#D4AF37] font-extrabold text-sm uppercase tracking-wider block mb-1">
                Langkah 1
              </span>
              <h4 className="font-bold text-sm text-white">Konsultasi Kebutuhan</h4>
              <p className="text-xs text-neutral-400 mt-1">Chat WhatsApp / AI untuk jelaskan tipe ruangan.</p>
            </div>

            <div className="pt-4 md:pt-0 px-3">
              <span className="text-[#D4AF37] font-extrabold text-sm uppercase tracking-wider block mb-1">
                Langkah 2
              </span>
              <h4 className="font-bold text-sm text-white">Survei & Sampel Fisik</h4>
              <p className="text-xs text-neutral-400 mt-1">Teknisi ukur kaca & bawa contoh bahan ke lokasi.</p>
            </div>

            <div className="pt-4 md:pt-0 px-3">
              <span className="text-[#D4AF37] font-extrabold text-sm uppercase tracking-wider block mb-1">
                Langkah 3
              </span>
              <h4 className="font-bold text-sm text-white">Pemasangan Presisi</h4>
              <p className="text-xs text-neutral-400 mt-1">Instalasi rapi, bersih, tanpa gelembung udara.</p>
            </div>

            <div className="pt-4 md:pt-0 px-3">
              <span className="text-[#D4AF37] font-extrabold text-sm uppercase tracking-wider block mb-1">
                Langkah 4
              </span>
              <h4 className="font-bold text-sm text-white">Serah Terima & Garansi</h4>
              <p className="text-xs text-neutral-400 mt-1">Pengecekan kualitas bersama & aktivasi kartu garansi.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
