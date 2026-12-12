import React, { useState } from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 lg:py-28 bg-[#FAF8F5]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-2 text-xs font-bold tracking-widest uppercase text-[#D4AF37] mb-2">
            <span>06. Tanya Jawab Sering Diajukan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1A1615] tracking-tight">
            Pertanyaan Umum Seputar Kaca Film & Sandblast
          </h2>
          <p className="mt-3 text-base text-[#66615C]">
            Jawaban lengkap dan transparan mengenai proses kerja, jaminan garansi, serta estimasi waktu pemasangan ClearView.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {APP_CONFIG.faq.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-neutral-200/80 shadow-sm overflow-hidden transition-all duration-200"
              >
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 hover:bg-neutral-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-[#D4AF37] shrink-0" />
                    <span className="text-base sm:text-lg font-bold text-[#1A1615]">
                      {item.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-neutral-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-[#D4AF37]' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-sm text-[#66615C] leading-relaxed border-t border-neutral-100 animate-in fade-in duration-200">
                    <p className="pl-8">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Objection Handling Callout */}
        <div className="mt-12 p-6 sm:p-8 rounded-2xl bg-gradient-to-r from-[#241F1E] to-[#1A1615] text-white border border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div>
            <h4 className="text-lg font-bold text-white mb-1">
              Punya Pertanyaan Khusus untuk Desain Kaca Anda?
            </h4>
            <p className="text-xs sm:text-sm text-neutral-400">
              Tim spesialis kami siap berdiskusi langsung melalui WhatsApp dan menyiapkan sampel fisik material.
            </p>
          </div>

          <a
            href={`https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
              'Halo ClearView Kaca Film, saya punya pertanyaan mengenai pemasangan kaca untuk proyek saya.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-xs font-bold uppercase tracking-wider text-[#1A1615] bg-[#D4AF37] hover:bg-[#F3E5AB] rounded-xl transition-colors shrink-0 shadow-lg shadow-[#D4AF37]/25"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Langsung Admin</span>
          </a>
        </div>
      </div>
    </section>
  );
};
