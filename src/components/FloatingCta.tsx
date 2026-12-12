import React from 'react';
import { APP_CONFIG } from '../../appConfig.js';
import { PhoneCall } from 'lucide-react';

export const FloatingCta: React.FC = () => {
  const waUrl = `https://wa.me/${APP_CONFIG.contact.whatsappInt}?text=${encodeURIComponent(
    'Halo ClearView Kaca Film, saya ingin konsultasi langsung untuk pemasangan kaca film/sandblast.'
  )}`;

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 pointer-events-auto">
      {/* WhatsApp Official Floating Button */}
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-2xl transition-all hover:scale-105 border border-white/20"
        aria-label="Chat WhatsApp Admin ClearView"
      >
        <span className="relative flex h-2.5 w-2.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white"></span>
        </span>
        <PhoneCall className="w-4 h-4" />
        <span className="text-xs font-bold tracking-wide">
          Chat WhatsApp
        </span>
      </a>
    </div>
  );
};
