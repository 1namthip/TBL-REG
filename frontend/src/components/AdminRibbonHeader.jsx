import React, { useId } from 'react';
import { LayoutDashboard } from 'lucide-react';

/**
 * Shared Admin Page Title Card:
 * Horizontal white card with a protruding ocean teal-blue (#0A7B95) left bookmark/shield ribbon.
 * Used across all Admin pages for a unified, recognizable header identity.
 */
export default function AdminRibbonHeader({
  icon: Icon = LayoutDashboard,
  title,
  badge,
  subtitle,
  className = ''
}) {
  const gradId = useId();

  return (
    <div
      className={`relative bg-white rounded-2xl border border-[#E2E8F0] shadow-[0_8px_22px_rgba(15,23,42,0.07)] pl-[86px] sm:pl-[96px] pr-5 sm:pr-6 py-3.5 my-1.5 ${className}`}
    >
      {/* Protruding Left Vertical Shield / Bookmark Ribbon Tab */}
      <div className="absolute left-3.5 sm:left-4.5 -top-2.5 -bottom-3 w-[58px] sm:w-[62px] flex items-center justify-center pointer-events-none select-none drop-shadow-[0_6px_12px_rgba(29,116,232,0.28)]">
        <svg
          viewBox="0 0 64 112"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#2A85F7" />
              <stop offset="100%" stopColor="#1D74E8" />
            </linearGradient>
          </defs>
          {/* Crisp White Bottom Pointed Edge */}
          <path
            d="M6,0 L58,0 Q64,0 64,6 L64,94 L32,110 L0,94 L0,6 Q0,0 6,0 Z"
            fill="#FFFFFF"
          />
          {/* Main TBL Blue Ribbon Body */}
          <path
            d="M6,0 L58,0 Q64,0 64,6 L64,87 L32,103 L0,87 L0,6 Q0,0 6,0 Z"
            fill={`url(#${gradId})`}
          />
        </svg>
        <div className="relative z-10 -mt-1.5 text-white flex flex-col items-center justify-center">
          {React.isValidElement(Icon) ? (
            Icon
          ) : (
            <Icon className="w-7 h-7 stroke-[2.2]" />
          )}
        </div>
      </div>

      {/* Title, Optional Badge & Optional Subtitle */}
      <div className="min-w-0">
        <div className="flex items-center gap-2.5 flex-wrap">
          <h1
            className="text-[26px] sm:text-[30px] font-black text-[#1D74E8] tracking-normal leading-tight"
            style={{ fontWeight: 900 }}
          >
            {title}
          </h1>
          {badge && (
            typeof badge === 'string' ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[14px] font-bold">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                {badge}
              </span>
            ) : (
              badge
            )
          )}
        </div>
        {subtitle && (
          <p className="text-[15.5px] text-[#64748B] mt-0.5 font-medium">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
