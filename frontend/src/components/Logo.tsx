import React from 'react';

export const Logo: React.FC<{ className?: string, theme?: 'light' | 'dark' }> = ({ className = "", theme = "light" }) => {
  const primaryColor = theme === 'dark' ? '#FFFFFF' : '#0a1b2a';
  
  return (
    <div className={`flex items-center gap-3 sm:gap-4 select-none ${className}`}>
      {/* Left Icon Part */}
      <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] flex-shrink-0 flex items-center justify-center">
        {/* Custom SVG for the outer ring, dot, and book */}
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
          {/* Outer circle with gaps */}
          {/* Left, bottom, and top-left arc */}
          <path 
            d="M 70 12 A 46 46 0 1 0 93 40" 
            fill="none" 
            stroke={primaryColor} 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
          {/* Small arc on the right */}
          <path 
            d="M 96 52 A 46 46 0 0 0 94 65" 
            fill="none" 
            stroke={primaryColor} 
            strokeWidth="2.5" 
            strokeLinecap="round" 
          />
          
          {/* Gold Dot */}
          <circle cx="82" cy="23" r="6" fill="#C59B27" />
          
          {/* The Book */}
          {/* Top page layer */}
          <path 
            d="M 18 58 Q 35 58 50 71 Q 65 58 82 58 L 82 61 Q 65 61 50 74 Q 35 61 18 61 Z" 
            fill={primaryColor} 
          />
          {/* Middle page layer */}
          <path 
            d="M 15 63 Q 35 63 50 76 Q 65 63 85 63 L 85 66 Q 65 66 50 79 Q 35 66 15 66 Z" 
            fill={primaryColor} 
          />
          {/* Bottom page layer */}
          <path 
            d="M 14 68 Q 35 68 50 81 Q 65 68 86 68 L 86 72 Q 65 72 50 86 Q 35 72 14 72 Z" 
            fill={primaryColor} 
          />
          {/* Gold underline / spine of the book */}
          <path 
            d="M 25 73 Q 38 73 50 85 Q 62 73 75 73 L 73 75 Q 62 75 50 88 Q 38 75 27 75 Z" 
            fill="#C59B27" 
          />
        </svg>

        {/* Inner MM Text */}
        <div className="flex flex-col items-center justify-center absolute inset-0 pb-4">
          <span 
            className={`font-serif text-[28px] sm:text-[32px] tracking-tighter leading-none`}
            style={{ color: primaryColor, fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 600 }}
          >
            MM
          </span>
        </div>
      </div>

      {/* Divider */}
      <div className={`w-px h-12 sm:h-[60px] ${theme === 'dark' ? 'bg-white/20' : 'bg-slate-300'}`}></div>

      {/* Right Text Part */}
      <div className="flex flex-col items-start justify-center pt-1">
        <span 
          className={`font-serif text-[32px] sm:text-[40px] tracking-wide leading-[0.8]`}
          style={{ color: primaryColor, fontFamily: 'Georgia, "Times New Roman", serif', fontWeight: 600 }}
        >
          MM
        </span>
        <span className="text-[#C59B27] text-[10px] sm:text-[12px] tracking-[0.25em] font-medium uppercase mt-2 leading-none">
          Consultancy
        </span>
        <div className={`w-full h-px my-1.5 sm:my-2 ${theme === 'dark' ? 'bg-white/20' : 'bg-slate-300'}`}></div>
        <span className={`text-[8px] sm:text-[9.5px] font-medium tracking-wide leading-none`} style={{ color: primaryColor }}>
          Academic Excellence. Research Impact.
        </span>
      </div>
    </div>
  );
};
