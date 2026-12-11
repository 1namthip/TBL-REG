import React from 'react';

/**
 * Shared Vibrant Gradient Solid KPI Card for Admin Pages (Matching Reference Style).
 * Preserves any existing inner content/data while unifying card shape, glossy circles & vibrant gradient palette.
 */
export const FOLDER_PALETTES = {
  indigo: {
    gradient: 'from-[#6282FA] to-[#4A68E6]',
    shadow: 'shadow-[0_6px_18px_-6px_rgba(74,104,230,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(74,104,230,0.58)]',
    activeRing: 'ring-2 ring-offset-2 ring-[#4A68E6]/60'
  },
  sky: {
    gradient: 'from-[#6CC7FB] to-[#47B2F5]',
    shadow: 'shadow-[0_6px_18px_-6px_rgba(71,178,245,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(71,178,245,0.58)]',
    activeRing: 'ring-2 ring-offset-2 ring-[#47B2F5]/60'
  },
  cyan: {
    gradient: 'from-[#25DCE0] to-[#12C4CE]',
    shadow: 'shadow-[0_6px_18px_-6px_rgba(18,196,206,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(18,196,206,0.58)]',
    activeRing: 'ring-2 ring-offset-2 ring-[#12C4CE]/60'
  },
  mint: {
    gradient: 'from-[#2CD9B8] to-[#17BEA0]',
    shadow: 'shadow-[0_6px_18px_-6px_rgba(23,190,160,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(23,190,160,0.58)]',
    activeRing: 'ring-2 ring-offset-2 ring-[#17BEA0]/60'
  },
  peach: {
    gradient: 'from-[#25DCE0] to-[#12C4CE]',
    shadow: 'shadow-[0_6px_18px_-6px_rgba(18,196,206,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(18,196,206,0.58)]',
    activeRing: 'ring-2 ring-offset-2 ring-[#12C4CE]/60'
  }
};

export default function AdminFolderCard({
  tone = 'indigo',
  isActive = false,
  onClick,
  title,
  className = '',
  children
}) {
  const palette = FOLDER_PALETTES[tone] || FOLDER_PALETTES.indigo;
  const clickable = typeof onClick === 'function';

  const handleKeyDown = (e) => {
    if (!clickable) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(e);
    }
  };

  return (
    <div
      role={clickable ? 'button' : undefined}
      tabIndex={clickable ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      title={title}
      className={`group relative overflow-hidden rounded-xl bg-gradient-to-br ${palette.gradient} text-white px-5 py-4 transition-all duration-200 flex flex-col justify-between select-none min-h-[124px] text-left ${palette.shadow} ${
        clickable ? 'cursor-pointer hover:-translate-y-0.5 active:scale-[0.99]' : 'cursor-default'
      } ${isActive ? `${palette.activeRing} -translate-y-0.5` : ''} ${className}`}
    >
      {/* Subtle glossy decorative circles matching reference */}
      <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
      <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

      {children}
    </div>
  );
}
