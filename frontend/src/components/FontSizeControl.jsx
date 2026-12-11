import React, { useState, useEffect, useRef } from 'react';
import { Type, Minus, Plus, RotateCcw, ChevronDown, Check } from 'lucide-react';
import {
  FONT_SCALE_PRESETS,
  MIN_FONT_SCALE,
  MAX_FONT_SCALE,
  DEFAULT_FONT_SCALE,
  getSavedFontScale,
  setGlobalFontScale,
  subscribeFontScale
} from '../services/fontScaleService';

export default function FontSizeControl({ onScaleChange, variant = 'light' }) {
  const isDark = variant === 'dark';
  const [scale, setScale] = useState(() => getSavedFontScale());
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const unsubscribe = subscribeFontScale((nextScale) => {
      setScale(nextScale);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const percent = Math.round(scale * 100);
  const sliderFillPercent = Math.round(
    ((scale - MIN_FONT_SCALE) / (MAX_FONT_SCALE - MIN_FONT_SCALE)) * 100
  );
  const isModified = Math.abs(scale - DEFAULT_FONT_SCALE) >= 0.01;

  const updateScale = (nextValue) => {
    const applied = setGlobalFontScale(nextValue);
    setScale(applied);
    if (typeof onScaleChange === 'function') {
      onScaleChange(applied);
    }
  };

  return (
    <div
      ref={containerRef}
      data-font-scale-exempt="true"
      className="relative font-thai select-none"
    >
      {/* Sleek Modern Navbar Trigger Pill */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="dialog"
        title="ปรับขนาดตัวอักษรทั้งเว็บไซต์"
        className={`group inline-flex items-center gap-2 pl-1.5 pr-2.5 py-1 rounded-full border transition-all duration-200 cursor-pointer ${
          isDark
            ? open || isModified
              ? 'bg-[#1D74E8]/30 border-[#60A5FA]/50 text-white shadow-[0_2px_10px_rgba(29,116,232,0.28)]'
              : 'bg-white/10 hover:bg-white/15 border-white/15 text-white/95'
            : open || isModified
            ? 'bg-[#EAF3FF] border-[#93C5FD] text-[#1D4ED8] shadow-[0_2px_10px_-4px_rgba(29,116,232,0.28)]'
            : 'bg-[#F5F9FF] hover:bg-[#EAF3FF] border-[#D8E7FA] hover:border-[#93C5FD] text-[#0F172A] shadow-[0_2px_10px_-6px_rgba(29,116,232,0.24)]'
        }`}
      >
        <span
          className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-[14px] leading-none transition-all ${
            isDark
              ? open || isModified
                ? 'bg-[#2563EB] text-white'
                : 'bg-white/15 text-sky-200 border border-white/15'
              : open || isModified
              ? 'bg-gradient-to-br from-[#1D74E8] to-[#0EA5E9] text-white shadow-xs'
              : 'bg-white text-[#1D74E8] border border-[#DBEAFE] shadow-2xs group-hover:border-[#93C5FD]'
          }`}
        >
          Aa
        </span>
        <span className="hidden md:inline text-[15px] font-bold leading-none">
          {percent}%
        </span>
        <ChevronDown
          className={`w-3.5 h-3.5 transition-transform duration-200 ${
            isDark
              ? open
                ? 'rotate-180 text-sky-300'
                : 'text-sky-200/80'
              : open
              ? 'rotate-180 text-[#1D74E8]'
              : 'text-[#64748B] group-hover:text-[#1D74E8]'
          }`}
        />
      </button>

      {/* Modern Floating Popover Panel */}
      {open && (
        <div
          role="dialog"
          aria-label="ปรับขนาดตัวอักษรทั้งเว็บไซต์"
          className="absolute right-0 mt-2.5 w-[310px] sm:w-[340px] bg-white rounded-[20px] shadow-[0_16px_44px_rgba(15,23,42,0.16)] border border-[#EAECEF] p-4.5 z-50 space-y-4 animate-in fade-in slide-in-from-top-2 duration-150"
        >
          {/* Header Row */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#165EC4] to-[#1D74E8] text-white flex items-center justify-center shadow-xs shrink-0">
                <Type className="w-4 h-4 stroke-[2.3]" />
              </div>
              <div>
                <div className="text-[16.5px] font-bold text-[#111827] leading-tight">
                  ขนาดตัวอักษรทั้งเว็บ
                </div>
                <div className="text-[13px] text-[#6B7280] leading-tight mt-0.5">
                  เปลี่ยนขนาดทุกหน้าในระบบอัตโนมัติ
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => updateScale(DEFAULT_FONT_SCALE)}
              disabled={!isModified}
              title="รีเซ็ตกลับเป็นขนาดปกติ (100%)"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#374151] text-[13.5px] font-bold transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>รีเซ็ต</span>
            </button>
          </div>

          {/* 4 Visual Preset Buttons */}
          <div className="grid grid-cols-4 gap-2">
            {FONT_SCALE_PRESETS.map((preset) => {
              const isSelected = Math.abs(scale - preset.scale) < 0.015;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => updateScale(preset.scale)}
                  className={`relative flex flex-col items-center justify-between py-2.5 px-1.5 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#165EC4] to-[#1D74E8] border-[#165EC4] text-white shadow-[0_4px_12px_rgba(29,116,232,0.28)] -translate-y-0.5'
                      : 'bg-[#F8FAFC] hover:bg-[#EFF6FF] border-[#E5E7EB] hover:border-[#93C5FD] text-[#1F2937]'
                  }`}
                >
                  {isSelected && (
                    <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-white/25 flex items-center justify-center">
                      <Check className="w-2.5 h-2.5 text-white stroke-[3]" />
                    </span>
                  )}
                  <span
                    className={`font-bold leading-none h-6 flex items-center justify-center ${
                      isSelected ? 'text-white' : 'text-[#1D74E8]'
                    }`}
                    style={{ fontSize: preset.sampleSize }}
                  >
                    ก
                  </span>
                  <span
                    className={`text-[13.5px] font-bold mt-1 leading-tight ${
                      isSelected ? 'text-white' : 'text-[#111827]'
                    }`}
                  >
                    {preset.label}
                  </span>
                  <span
                    className={`text-[12px] font-mono font-semibold leading-tight ${
                      isSelected ? 'text-white/85' : 'text-[#6B7280]'
                    }`}
                  >
                    {preset.percent}%
                  </span>
                </button>
              );
            })}
          </div>

          {/* Interactive Fine-Tune Slider with - / + Steppers */}
          <div className="bg-[#F6F7F9] rounded-[14px] p-3 space-y-2.5">
            <div className="flex items-center justify-between text-[13.5px]">
              <span className="font-bold text-[#4B5563]">ปรับละเอียด</span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D74E8] font-mono font-bold text-[13.5px]">
                {percent}%
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => updateScale(scale - 0.05)}
                disabled={scale <= MIN_FONT_SCALE}
                title="ลดขนาดตัวอักษร (-5%)"
                className="w-8 h-8 rounded-lg bg-white hover:bg-[#EFF6FF] border border-[#E5E7EB] hover:border-[#93C5FD] text-[#1F2937] hover:text-[#1D74E8] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                <Minus className="w-4 h-4 stroke-[2.5]" />
              </button>

              <input
                type="range"
                min={Math.round(MIN_FONT_SCALE * 100)}
                max={Math.round(MAX_FONT_SCALE * 100)}
                step={1}
                value={percent}
                onChange={(e) => updateScale(Number(e.target.value) / 100)}
                aria-label="เลื่อนปรับขนาดตัวอักษร"
                className="tbl-font-slider flex-1 cursor-pointer"
                style={{
                  background: `linear-gradient(to right, #1D74E8 0%, #1D74E8 ${sliderFillPercent}%, #DCE4F0 ${sliderFillPercent}%, #DCE4F0 100%)`
                }}
              />

              <button
                type="button"
                onClick={() => updateScale(scale + 0.05)}
                disabled={scale >= MAX_FONT_SCALE}
                title="เพิ่มขนาดตัวอักษร (+5%)"
                className="w-8 h-8 rounded-lg bg-white hover:bg-[#EFF6FF] border border-[#E5E7EB] hover:border-[#93C5FD] text-[#1F2937] hover:text-[#1D74E8] flex items-center justify-center transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shrink-0"
              >
                <Plus className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[12px] font-mono text-[#9CA3AF] px-1">
              <span>85%</span>
              <span>100%</span>
              <span>120%</span>
              <span>135%</span>
            </div>
          </div>

          {/* Live Scaling Preview Box (actually renders at the active scale) */}
          <div className="rounded-[14px] border border-[#E5E7EB] bg-[#FAFBFD] px-3.5 py-2.5 space-y-0.5 overflow-hidden">
            <div className="text-[12.5px] font-bold text-[#9CA3AF] uppercase tracking-wide">
              ตัวอย่างการแสดงผลจริง
            </div>
            <div
              className="font-bold text-[#111827] leading-snug truncate"
              style={{ fontSize: `${Math.round(18 * scale)}px` }}
            >
              ระบบบริหารจัดการ TBL REG
            </div>
            <div
              className="text-[#4B5563] leading-snug truncate"
              style={{ fontSize: `${Math.round(15 * scale)}px` }}
            >
              พนักงานทั้งหมด 1,248 คน • สถานะพร้อมใช้งาน
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
