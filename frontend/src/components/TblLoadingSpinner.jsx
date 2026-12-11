import React from 'react';

/**
 * Glowing Comet-Tail Fading Ring Loading Spinner (Matching Reference Style).
 * Smooth thick cyan-aqua arc that fades seamlessly from a bright glowing rounded head to transparent tail.
 */
export default function TblLoadingSpinner({ size = 44, className = '', label }) {
  const thickness = Math.max(4, Math.round(size * 0.145));
  const innerRadius = size / 2 - thickness;

  return (
    <div className={`inline-flex flex-col items-center justify-center ${className}`}>
      <div
        className="relative animate-spin"
        style={{
          width: size,
          height: size,
          animationDuration: '0.95s',
          filter: 'drop-shadow(0 0 6px rgba(6, 214, 224, 0.55))'
        }}
        role="status"
        aria-label={label || 'กำลังโหลดข้อมูล'}
      >
        {/* Fading Comet-Tail Ring (conic-gradient masked to ring) */}
        <div
          className="absolute inset-0 rounded-full"
          style={{
            background:
              'conic-gradient(from 0deg, rgba(0, 229, 255, 0) 0deg, rgba(0, 229, 255, 0) 75deg, rgba(14, 196, 206, 0.35) 165deg, rgba(6, 214, 224, 0.8) 265deg, #00F0FF 358deg, rgba(0, 229, 255, 0) 360deg)',
            WebkitMaskImage: `radial-gradient(farthest-side, transparent calc(100% - ${thickness}px), #000 calc(100% - ${thickness - 0.5}px))`,
            maskImage: `radial-gradient(farthest-side, transparent calc(100% - ${thickness}px), #000 calc(100% - ${thickness - 0.5}px))`
          }}
        />
        {/* Smooth Rounded Glowing Head Cap at 12 o'clock */}
        <span
          className="absolute left-1/2 top-0 -translate-x-1/2 rounded-full"
          style={{
            width: thickness,
            height: thickness,
            background: '#00F0FF',
            boxShadow: '0 0 8px rgba(0, 240, 255, 0.85)',
            transformOrigin: `50% ${innerRadius + thickness / 2}px`
          }}
        />
      </div>
      {label && (
        <span className="mt-3 text-[19px] font-bold text-slate-600 font-thai">
          {label}
        </span>
      )}
    </div>
  );
}
