// ============================================================================
// TBL REG Global Font Scale Service
// Synchronizes website-wide text scaling across ALL pages, portals & reloads
// ============================================================================

const STORAGE_KEY = 'tbl_global_font_scale_v1';
const EVENT_NAME = 'tbl-font-scale-change';

export const MIN_FONT_SCALE = 0.85;
export const MAX_FONT_SCALE = 1.35;
export const DEFAULT_FONT_SCALE = 1.0;

export const FONT_SCALE_PRESETS = [
  { id: 'sm', label: 'เล็ก', scale: 0.9, percent: 90, sampleSize: '13px' },
  { id: 'md', label: 'ปกติ', scale: 1.0, percent: 100, sampleSize: '16px' },
  { id: 'lg', label: 'ใหญ่', scale: 1.12, percent: 112, sampleSize: '19px' },
  { id: 'xl', label: 'ใหญ่มาก', scale: 1.25, percent: 125, sampleSize: '22px' }
];

export function clampFontScale(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return DEFAULT_FONT_SCALE;
  const clamped = Math.min(MAX_FONT_SCALE, Math.max(MIN_FONT_SCALE, num));
  return Math.round(clamped * 100) / 100;
}

export function getSavedFontScale() {
  if (typeof window === 'undefined') return DEFAULT_FONT_SCALE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_FONT_SCALE;
    return clampFontScale(parseFloat(raw));
  } catch {
    return DEFAULT_FONT_SCALE;
  }
}

export function applyFontScaleToDocument(scale) {
  if (typeof document === 'undefined') return;
  const safeScale = clampFontScale(scale);
  document.documentElement.style.setProperty('--tbl-font-scale', String(safeScale));
  document.documentElement.dataset.fontScale = String(Math.round(safeScale * 100));
}

export function setGlobalFontScale(scale) {
  const safeScale = clampFontScale(scale);
  applyFontScaleToDocument(safeScale);
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, String(safeScale));
    } catch {
      // Ignore storage quota / privacy errors
    }
    window.dispatchEvent(new CustomEvent(EVENT_NAME, { detail: { scale: safeScale } }));
  }
  return safeScale;
}

export function initGlobalFontScale() {
  const initial = getSavedFontScale();
  applyFontScaleToDocument(initial);
  return initial;
}

export function subscribeFontScale(listener) {
  if (typeof window === 'undefined') return () => {};

  const handleCustom = (e) => {
    const next = clampFontScale(e?.detail?.scale ?? getSavedFontScale());
    listener(next);
  };

  const handleStorage = (e) => {
    if (e.key === STORAGE_KEY) {
      const next = clampFontScale(parseFloat(e.newValue || String(DEFAULT_FONT_SCALE)));
      applyFontScaleToDocument(next);
      listener(next);
    }
  };

  window.addEventListener(EVENT_NAME, handleCustom);
  window.addEventListener('storage', handleStorage);

  return () => {
    window.removeEventListener(EVENT_NAME, handleCustom);
    window.removeEventListener('storage', handleStorage);
  };
}
