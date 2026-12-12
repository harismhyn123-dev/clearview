import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  className = '',
  showTagline = true,
}) => {
  const isDarkBg = variant === 'dark';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* Precision Geometric Glass Emblem in High-Contrast Gold */}
      <div className="relative w-10 h-10 md:w-11 md:h-11 shrink-0 flex items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-md"
        >
          <defs>
            <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F9E79F" />
              <stop offset="45%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#997010" />
            </linearGradient>
            <linearGradient id="glassShine" x1="20%" y1="0%" x2="80%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#D4AF37" stopOpacity="0.05" />
            </linearGradient>
            <linearGradient id="facetGrad" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1A1615" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#352B28" stopOpacity="0.2" />
            </linearGradient>
          </defs>

          {/* Outer Shield / Faceted Glass Hexagon */}
          <polygon
            points="24,3 43,14 43,34 24,45 5,34 5,14"
            fill="url(#facetGrad)"
            stroke="url(#goldGrad)"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Precision Diagonal Glass Refraction Lines */}
          <line
            x1="12"
            y1="10"
            x2="36"
            y2="38"
            stroke="url(#goldGrad)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <line
            x1="24"
            y1="3"
            x2="24"
            y2="45"
            stroke="#D4AF37"
            strokeOpacity="0.3"
            strokeWidth="1"
          />
          <polygon
            points="24,3 43,14 24,24 5,14"
            fill="url(#glassShine)"
          />

          {/* Center Prism Diamond Point */}
          <polygon
            points="24,19 29,24 24,29 19,24"
            fill="url(#goldGrad)"
          />
        </svg>
      </div>

      {/* Brand Typography */}
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-1.5 leading-none">
          <span
            className={`font-extrabold text-lg md:text-xl tracking-tight transition-colors ${
              isDarkBg ? 'text-white' : 'text-[#1A1615]'
            }`}
          >
            CLEAR<span className="text-[#D4AF37]">VIEW</span>
          </span>
          <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded tracking-widest bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30">
            PRO
          </span>
        </div>
        {showTagline && (
          <span
            className={`text-[9.5px] uppercase font-semibold tracking-[0.2em] mt-1 transition-colors ${
              isDarkBg ? 'text-neutral-400' : 'text-neutral-600'
            }`}
          >
            Kaca Film & Stiker Dekorasi
          </span>
        )}
      </div>
    </div>
  );
};
