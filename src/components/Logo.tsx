interface LogoProps {
  className?: string;
  showText?: boolean;
}

export default function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* CMYK Horses Logo */}
      <div className="relative w-14 h-14 md:w-16 md:h-16 flex-shrink-0">
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-lg">
          <defs>
            <linearGradient id="logoBg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#0c4a6e", stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: "#0369a1", stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <rect width="200" height="200" rx="35" fill="url(#logoBg)" />
          {/* Pink horse (Magenta) */}
          <path
            d="M30 130 Q40 85 60 90 L80 95 Q75 108 70 115 L50 115 Q45 125 40 132 Z"
            fill="#ec4899"
          />
          <circle cx="68" cy="100" r="2.5" fill="#0c4a6e" />
          {/* Yellow horse */}
          <path
            d="M55 142 Q70 95 95 100 L120 105 Q115 118 110 125 L85 125 Q80 138 75 142 Z"
            fill="#facc15"
          />
          <circle cx="103" cy="110" r="2.5" fill="#0c4a6e" />
          {/* Blue horse (Cyan) */}
          <path
            d="M85 148 Q100 100 130 105 L160 110 Q155 123 150 130 L120 130 Q115 142 110 148 Z"
            fill="#38bdf8"
          />
          <circle cx="138" cy="115" r="2.5" fill="#0c4a6e" />
          {/* Black horse (Key) */}
          <path
            d="M115 152 Q130 110 160 115 L180 120 Q175 133 170 140 L145 140 Q140 150 135 152 Z"
            fill="#0f172a"
          />
          <circle cx="168" cy="125" r="2.5" fill="#facc15" />
        </svg>
      </div>
      {showText && (
        <div className="flex flex-col leading-tight">
          <span className="text-xl md:text-2xl font-extrabold text-white drop-shadow-md">
            وكالة أبو أسلم
          </span>
          <span className="text-[10px] md:text-xs text-yellow-300 font-semibold tracking-wider">
            Abo Aslm · Printing & Advertising
          </span>
        </div>
      )}
    </div>
  );
}
