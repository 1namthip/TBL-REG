import React, { useState, useEffect, useMemo, useCallback } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Filter,
  Calendar,
  MapPin,
  User,
  BookOpen,
  X,
  Search,
  RefreshCw,
  ArrowLeft,
  CheckCircle2,
  GraduationCap,
  Users
} from 'lucide-react';

const API_SCHEDULES_URL = 'http://localhost:5000/api/schedules';
const STORAGE_KEY = 'tbl_schedules';
const SCHEDULES_UPDATED_EVENT = 'tbl-schedules-updated';

const THAI_MONTHS_FULL = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

const THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
];

const THAI_MONTH_MAP = {
  'มกราคม': 0, 'ม.ค.': 0,
  'กุมภาพันธ์': 1, 'ก.พ.': 1,
  'มีนาคม': 2, 'มี.ค.': 2,
  'เมษายน': 3, 'เม.ย.': 3,
  'พฤษภาคม': 4, 'พ.ค.': 4,
  'มิถุนายน': 5, 'มิ.ย.': 5,
  'กรกฎาคม': 6, 'ก.ค.': 6,
  'สิงหาคม': 7, 'ส.ค.': 7,
  'กันยายน': 8, 'ก.ย.': 8,
  'ตุลาคม': 9, 'ต.ค.': 9,
  'พฤศจิกายน': 10, 'พ.ย.': 10,
  'ธันวาคม': 11, 'ธ.ค.': 11
};

const THAI_DAYS_FULL = [
  'วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'
];

// Monday-first weekday headers matching the reference layout (Mon -> Sun)
const WEEKDAY_COLS = [
  { monIdx: 0, jsDay: 1, short: 'จ.', label: 'จันทร์', en: 'Mon' },
  { monIdx: 1, jsDay: 2, short: 'อ.', label: 'อังคาร', en: 'Tue' },
  { monIdx: 2, jsDay: 3, short: 'พ.', label: 'พุธ', en: 'Wed' },
  { monIdx: 3, jsDay: 4, short: 'พฤ.', label: 'พฤหัสบดี', en: 'Thu' },
  { monIdx: 4, jsDay: 5, short: 'ศ.', label: 'ศุกร์', en: 'Fri' },
  { monIdx: 5, jsDay: 6, short: 'ส.', label: 'เสาร์', en: 'Sat' },
  { monIdx: 6, jsDay: 0, short: 'อา.', label: 'อาทิตย์', en: 'Sun' }
];

// Fallback default dated schedules (matching AdminSchedule / Backend initial Feb 2569 data)
const FALLBACK_SCHEDULES = [
  {
    id: 'SCH-FEB-101',
    date: '2026-02-15',
    startDate: '2026-02-15',
    endDate: '2026-02-15',
    code: 'DRV-101',
    name: 'วิชาจิตสำนึกความปลอดภัยและมารยาทการบริการ',
    category: 'วิชาบังคับ',
    type: 'บรรยาย',
    instructor: 'ดร. กิตติพงษ์ สิทธิชัย',
    room: 'ห้อง TBL-201',
    time: '09:00 - 11:00 น.',
    startTime: '09:00',
    endTime: '11:00',
    status: 'scheduled',
    capacity: 40,
    enrolled: 36
  },
  {
    id: 'SCH-FEB-201',
    date: '2026-02-17',
    startDate: '2026-02-17',
    endDate: '2026-02-17',
    code: 'LOG-201',
    name: 'การจัดการสินค้าและความปลอดภัยในการขนส่ง',
    category: 'วิชาทั่วไป',
    type: 'บรรยาย',
    instructor: 'อ. ชนิกานต์ สุขสวัสดิ์',
    room: 'ห้อง LOG-305',
    time: '10:30 - 12:00 น.',
    startTime: '10:30',
    endTime: '12:00',
    status: 'scheduled',
    capacity: 45,
    enrolled: 40
  },
  {
    id: 'SCH-FEB-203',
    date: '2026-02-19',
    startDate: '2026-02-19',
    endDate: '2026-02-19',
    code: 'DRV-203',
    name: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
    category: 'วิชาบังคับ',
    type: 'ปฏิบัติการ',
    instructor: 'อ. มณฑิรา หิรัญโรจน์',
    room: 'ศูนย์ฝึกขับขี่ TBL',
    time: '09:00 - 12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    status: 'scheduled',
    capacity: 35,
    enrolled: 33
  },
  {
    id: 'SCH-FEB-412',
    date: '2026-02-21',
    startDate: '2026-02-21',
    endDate: '2026-02-21',
    code: 'DT-412',
    name: 'สรุปผลและประเมินผลสัมฤทธิ์การฝึกอบรม',
    category: 'วิชาทั่วไป',
    type: 'สัมมนา',
    instructor: 'ดร. กิตติพงษ์ สิทธิชัย',
    room: 'ห้อง AUD-101',
    time: '11:00 - 12:15 น.',
    startTime: '11:00',
    endTime: '12:15',
    status: 'scheduled',
    capacity: 80,
    enrolled: 75
  }
];

function parseDateSafe(input) {
  if (!input) return null;
  if (input instanceof Date) {
    return isNaN(input.getTime()) ? null : new Date(input.getFullYear(), input.getMonth(), input.getDate());
  }
  const str = String(input).trim();
  if (!str) return null;

  const isoMatch = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (isoMatch) {
    let y = parseInt(isoMatch[1], 10);
    if (y > 2400) y -= 543;
    const m = parseInt(isoMatch[2], 10) - 1;
    const d = parseInt(isoMatch[3], 10);
    return new Date(y, m, d);
  }

  const dmyMatch = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmyMatch) {
    const d = parseInt(dmyMatch[1], 10);
    const m = parseInt(dmyMatch[2], 10) - 1;
    let y = parseInt(dmyMatch[3], 10);
    if (y > 2400) y -= 543;
    return new Date(y, m, d);
  }

  const thaiMatch = str.match(/(\d{1,2})\s+([^\s\d]+)\s+(\d{4})/);
  if (thaiMatch) {
    const d = parseInt(thaiMatch[1], 10);
    const mName = thaiMatch[2];
    let y = parseInt(thaiMatch[3], 10);
    if (y > 2400) y -= 543;
    if (Object.prototype.hasOwnProperty.call(THAI_MONTH_MAP, mName)) {
      return new Date(y, THAI_MONTH_MAP[mName], d);
    }
  }

  const parsed = new Date(str);
  return isNaN(parsed.getTime()) ? null : new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

function toISODateString(input) {
  const d = parseDateSafe(input);
  if (!d) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getScheduleCategoryKey(item) {
  if (!item) return 'วิชาทั่วไป';
  const raw = String(item.category || item.courseType || '').trim();
  if (raw === 'วิชาบังคับ' || raw.includes('บังคับ')) return 'วิชาบังคับ';
  if (raw === 'วิชาทั่วไป' || raw.includes('ทั่วไป')) return 'วิชาทั่วไป';
  return raw || 'วิชาทั่วไป';
}

function formatTimeRangeCompact(item) {
  if (item.startTime && item.endTime) {
    return `${String(item.startTime).slice(0, 5)} - ${String(item.endTime).slice(0, 5)}`;
  }
  const raw = String(item.time || '').replace(/\s*น\.?/g, '').replace(/[–—]/g, '-').trim();
  return raw || '09:00 - 12:00';
}

function parseStartMinutes(item) {
  const str = formatTimeRangeCompact(item).split('-')[0]?.trim() || '09:00';
  const [h, m] = str.split(':').map((n) => parseInt(n, 10) || 0);
  return h * 60 + m;
}

// Soft pastel event card palette inspired by the user's mockup
function getEventPastelTheme(item) {
  const cat = getScheduleCategoryKey(item);
  const type = String(item.type || '').toLowerCase();
  const isExam = Boolean(item.isExam) || type.includes('สอบ');

  if (item.status === 'cancelled') {
    return {
      cardBg: 'bg-slate-100/90 hover:bg-slate-200/80 border-slate-200',
      titleColor: 'text-slate-500 line-through',
      timeColor: 'text-slate-400',
      badgeBg: 'bg-slate-200 text-slate-600'
    };
  }
  if (isExam) {
    return {
      cardBg: 'bg-[#FFF1EB] hover:bg-[#FFE4D9] border-[#FCD9C9]',
      titleColor: 'text-[#8A3219]',
      timeColor: 'text-[#A24B30]',
      badgeBg: 'bg-[#FFE0D1] text-[#8A3219]'
    };
  }
  if (type.includes('ปฏิบัติ') || type.includes('lab')) {
    return {
      cardBg: 'bg-[#EAF8F7] hover:bg-[#D8F3F1] border-[#C5ECE9]',
      titleColor: 'text-[#134E4A]',
      timeColor: 'text-[#1D6B65]',
      badgeBg: 'bg-[#CCF0ED] text-[#115E59]'
    };
  }
  if (type.includes('สัมมนา')) {
    return {
      cardBg: 'bg-[#FCF0FA] hover:bg-[#F8E2F4] border-[#F3D1ED]',
      titleColor: 'text-[#701A5C]',
      timeColor: 'text-[#8C3276]',
      badgeBg: 'bg-[#F5D8F0] text-[#701A5C]'
    };
  }
  if (cat === 'วิชาบังคับ') {
    return {
      cardBg: 'bg-[#ECFDF3] hover:bg-[#DCF9E8] border-[#C6F3D9]',
      titleColor: 'text-[#14532D]',
      timeColor: 'text-[#1E6F3E]',
      badgeBg: 'bg-[#D3F7E2] text-[#14532D]'
    };
  }
  // วิชาทั่วไป -> Soft Sky/Blue matching mockup
  return {
    cardBg: 'bg-[#EEF4FF] hover:bg-[#E1ECFF] border-[#D3E3FD]',
    titleColor: 'text-[#1E3A5F]',
    timeColor: 'text-[#395B86]',
    badgeBg: 'bg-[#DAE8FF] text-[#1D4ED8]'
  };
}

function readLocalSchedules() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
  } catch (err) {
    console.warn('Could not read tbl_schedules from localStorage:', err);
  }
  return FALLBACK_SCHEDULES;
}

export default function UserScheduleCalendar({ onBackHome }) {
  const [schedules, setSchedules] = useState(() => readLocalSchedules());
  const [isSyncing, setIsSyncing] = useState(false);

  // Calendar view state (defaults to Feb 2026 / กุมภาพันธ์ 2569 where Admin's initial courses live)
  const [viewYear, setViewYear] = useState(2026);
  const [viewMonth, setViewMonth] = useState(1); // 0-indexed (1 = Feb)
  const [selectedDate, setSelectedDate] = useState(() => new Date(2026, 1, 19));

  // Filter & Search panel
  const [showFilterBar, setShowFilterBar] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | 'วิชาบังคับ' | 'วิชาทั่วไป'
  const [searchQuery, setSearchQuery] = useState('');

  // Detail modal state
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Sync schedules from Backend API (authoritative) + LocalStorage (same-browser instant fallback)
  const syncSchedules = useCallback(async ({ silent = false } = {}) => {
    if (!silent) setIsSyncing(true);
    try {
      const res = await fetch(API_SCHEDULES_URL, { cache: 'no-store' });
      if (res.ok) {
        const json = await res.json();
        if (json?.success && Array.isArray(json.data)) {
          setSchedules(json.data);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(json.data));
          } catch {
            // ignore storage quota errors
          }
          return;
        }
      }
      // Fallback to localStorage if API returned non-ok
      setSchedules(readLocalSchedules());
    } catch {
      // Backend offline -> read live localStorage synced by AdminSchedule
      setSchedules(readLocalSchedules());
    } finally {
      if (!silent) setIsSyncing(false);
    }
  }, []);

  useEffect(() => {
    syncSchedules({ silent: false });

    const handleLiveUpdate = () => {
      // Immediately reflect localStorage updates made by AdminSchedule, then confirm with backend
      setSchedules(readLocalSchedules());
      syncSchedules({ silent: true });
    };

    const handleStorage = (e) => {
      if (!e.key || e.key === STORAGE_KEY) {
        setSchedules(readLocalSchedules());
      }
    };

    const handleFocus = () => {
      syncSchedules({ silent: true });
    };

    window.addEventListener(SCHEDULES_UPDATED_EVENT, handleLiveUpdate);
    window.addEventListener('storage', handleStorage);
    window.addEventListener('focus', handleFocus);
    return () => {
      window.removeEventListener(SCHEDULES_UPDATED_EVENT, handleLiveUpdate);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('focus', handleFocus);
    };
  }, [syncSchedules]);

  // All valid dated schedules (same rules as AdminSchedule monthly grid)
  const datedSchedules = useMemo(() => {
    return schedules.filter((s) => {
      if (!s || s.isEmpty) return false;
      const startIso = toISODateString(s.date || s.startDate);
      return Boolean(startIso);
    });
  }, [schedules]);

  // Apply user search + category filter
  const filteredSchedules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return datedSchedules.filter((s) => {
      if (categoryFilter !== 'all' && getScheduleCategoryKey(s) !== categoryFilter) {
        return false;
      }
      if (q) {
        const code = String(s.courseCode || s.code || '').toLowerCase();
        const name = String(s.courseName || s.name || '').toLowerCase();
        const inst = String(s.instructor || '').toLowerCase();
        const room = String(s.room || s.location || '').toLowerCase();
        if (!code.includes(q) && !name.includes(q) && !inst.includes(q) && !room.includes(q)) {
          return false;
        }
      }
      return true;
    });
  }, [datedSchedules, categoryFilter, searchQuery]);

  // Discover all months that contain Admin schedules so user can jump in 1 click
  const monthsWithCourses = useMemo(() => {
    const map = new Map();
    datedSchedules.forEach((s) => {
      const d = parseDateSafe(s.date || s.startDate);
      if (!d) return;
      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const existing = map.get(key);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(key, {
          key,
          year: d.getFullYear(),
          month: d.getMonth(),
          label: `${THAI_MONTHS_SHORT[d.getMonth()]} ${d.getFullYear() + 543}`,
          count: 1
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.key.localeCompare(b.key));
  }, [datedSchedules]);

  // Build Monday-first 7-column calendar cells (including subtle prev/next month days matching mockup)
  const calendarCells = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const firstMonOffset = (firstOfMonth.getDay() + 6) % 7; // 0=Mon .. 6=Sun
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const totalCells = Math.ceil((firstMonOffset + daysInMonth) / 7) * 7;

    const todayIso = toISODateString(new Date());
    const selectedIso = toISODateString(selectedDate);

    return Array.from({ length: totalCells }, (_, idx) => {
      const cellDate = new Date(viewYear, viewMonth, idx - firstMonOffset + 1);
      const iso = toISODateString(cellDate);
      const isCurrentMonth = cellDate.getMonth() === viewMonth && cellDate.getFullYear() === viewYear;

      const dayEvents = filteredSchedules
        .filter((s) => {
          const startIso = toISODateString(s.date || s.startDate);
          const endIso = toISODateString(s.endDate || s.date || s.startDate) || startIso;
          return iso >= startIso && iso <= endIso;
        })
        .sort((a, b) => parseStartMinutes(a) - parseStartMinutes(b));

      return {
        dateObj: cellDate,
        iso,
        dayNum: String(cellDate.getDate()).padStart(2, '0'),
        isCurrentMonth,
        isToday: iso === todayIso,
        isSelected: iso === selectedIso,
        events: dayEvents
      };
    });
  }, [viewYear, viewMonth, selectedDate, filteredSchedules]);

  // Count courses in the currently displayed month
  const currentMonthPrefix = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}`;
  const currentMonthCourseCount = useMemo(() => {
    return filteredSchedules.filter((s) => {
      const startIso = toISODateString(s.date || s.startDate);
      const endIso = toISODateString(s.endDate || s.date || s.startDate) || startIso;
      return startIso.startsWith(currentMonthPrefix) || endIso.startsWith(currentMonthPrefix);
    }).length;
  }, [filteredSchedules, currentMonthPrefix]);

  // Month navigation handlers
  const handleShiftMonth = (delta) => {
    const next = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(next.getFullYear());
    setViewMonth(next.getMonth());
    setSelectedDate(next);
  };

  const handleJumpToday = () => {
    const now = new Date();
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    setSelectedDate(now);
  };

  const handleJumpToMonth = (year, month) => {
    setViewYear(year);
    setViewMonth(month);
    setSelectedDate(new Date(year, month, 1));
  };

  const handleSelectDayCell = (cell) => {
    setSelectedDate(cell.dateObj);
    if (!cell.isCurrentMonth) {
      setViewYear(cell.dateObj.getFullYear());
      setViewMonth(cell.dateObj.getMonth());
    }
  };

  // Active weekday column matching selectedDate
  const activeWeekdayJsDay = selectedDate.getDay();

  // Diagonal subtle stripe style for weekday header cells (matching mockup)
  const stripeHeaderStyle = {
    backgroundColor: '#FAFAFC',
    backgroundImage:
      'repeating-linear-gradient(-45deg, transparent, transparent 6px, #EFF1F6 6px, #EFF1F6 8.5px)'
  };

  return (
    <main className="flex-1 max-w-[1360px] w-full mx-auto px-4 sm:px-6 py-6 space-y-4 font-thai">
      {/* Main Clean White Calendar Card (Matching Reference Mockup) */}
      <div className="bg-white rounded-[24px] border border-[#EAECEF] shadow-[0_6px_28px_rgba(15,23,42,0.05)] p-4 sm:p-6 space-y-5">
        {/* 1. TOP TOOLBAR (Left: Selected Day, Center: Month Switcher Pill, Right: Filter + Sync + Back/Today) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Left: Back Button + Selected Weekday & Day Number (like "Thursday 10th") */}
          <div className="flex items-center gap-3 flex-wrap">
            {onBackHome && (
              <button
                type="button"
                onClick={onBackHome}
                title="กลับหน้าหลัก"
                aria-label="กลับหน้าหลัก"
                className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
              </button>
            )}
            <div className="flex items-baseline gap-2.5 flex-wrap">
              <h1 className="text-[28px] sm:text-[32px] font-black text-[#111827] tracking-tight leading-none">
                {THAI_DAYS_FULL[selectedDate.getDay()]}
              </h1>
              <span className="text-[24px] sm:text-[28px] font-medium text-[#9CA3AF] leading-none">
                ที่ {selectedDate.getDate()} {THAI_MONTHS_SHORT[selectedDate.getMonth()]}
              </span>
              <span className="ml-1 inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[17px] font-bold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                <Calendar className="w-3.5 h-3.5" />
                <span>{currentMonthCourseCount} วิชาในเดือนนี้</span>
              </span>
            </div>
          </div>

          {/* Center: Month Switcher Pill (like "< November, 2022 >") */}
          <div className="inline-flex items-center justify-between gap-3 bg-[#F6F7F9] border border-[#ECEEF2] rounded-xl px-2 py-1.5 self-start lg:self-auto min-w-[240px]">
            <button
              type="button"
              onClick={() => handleShiftMonth(-1)}
              className="w-8 h-8 rounded-lg hover:bg-white hover:shadow-2xs text-[#6B7280] hover:text-[#111827] flex items-center justify-center transition-all cursor-pointer"
              title="เดือนก่อนหน้า"
            >
              <ChevronLeft className="w-4.5 h-4.5" />
            </button>
            <span className="text-[22px] font-bold text-[#111827] px-2 select-none whitespace-nowrap">
              {THAI_MONTHS_FULL[viewMonth]}, {viewYear + 543}
            </span>
            <button
              type="button"
              onClick={() => handleShiftMonth(1)}
              className="w-8 h-8 rounded-lg hover:bg-white hover:shadow-2xs text-[#6B7280] hover:text-[#111827] flex items-center justify-center transition-all cursor-pointer"
              title="เดือนถัดไป"
            >
              <ChevronRight className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Right: Refresh + Filter Toggle + Dark Primary Button (Matching Reference Top-Right Controls) */}
          <div className="flex items-center gap-2 flex-wrap self-start lg:self-auto">
            <button
              type="button"
              onClick={() => syncSchedules({ silent: false })}
              title="อัปเดตข้อมูลตารางเรียนล่าสุดจากแอดมิน"
              className="w-10 h-10 rounded-xl border border-[#E5E7EB] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#4B5563] flex items-center justify-center transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4.5 h-4.5 ${isSyncing ? 'animate-spin text-[#1D74E8]' : ''}`} />
            </button>

            <button
              type="button"
              onClick={() => setShowFilterBar((prev) => !prev)}
              title="ค้นหาและกรองรายวิชา"
              className={`w-10 h-10 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                showFilterBar || categoryFilter !== 'all' || searchQuery
                  ? 'bg-[#EFF6FF] border-[#93C5FD] text-[#1D74E8]'
                  : 'border-[#E5E7EB] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#4B5563]'
              }`}
            >
              <Filter className="w-4.5 h-4.5" />
            </button>

            <button
              type="button"
              onClick={handleJumpToday}
              className="px-4 py-2 rounded-xl border border-[#E5E7EB] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#1F2937] text-[20px] font-bold transition-colors cursor-pointer"
            >
              วันนี้
            </button>
          </div>
        </div>

        {/* Optional Collapsible Search & Category Filter Strip + Quick Jump Months with Courses */}
        {(showFilterBar || monthsWithCourses.length > 0) && (
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pt-1">
            {/* Quick Month Jump Pills (so User immediately sees any month Admin added courses into) */}
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[20px] font-bold text-[#64748B]">เดือนที่มีตารางเรียน:</span>
              {monthsWithCourses.map((m) => {
                const isActive = m.year === viewYear && m.month === viewMonth;
                return (
                  <button
                    key={m.key}
                    type="button"
                    onClick={() => handleJumpToMonth(m.year, m.month)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[17px] font-bold border transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#164E8E] text-white border-[#164E8E]'
                        : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:border-[#93C5FD] hover:text-[#1D4ED8]'
                    }`}
                  >
                    <span>{m.label}</span>
                    <span
                      className={`px-1.5 py-0 rounded-full text-[15px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white text-[#64748B]'
                      }`}
                    >
                      {m.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {showFilterBar && (
              <div className="flex items-center gap-2 flex-wrap">
                <div className="relative">
                  <Search className="w-4 h-4 text-[#94A3B8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="ค้นหารหัสวิชา, ชื่อวิชา, ผู้สอน..."
                    className="pl-9 pr-3 py-1.5 w-60 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[20px] text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8]"
                  />
                </div>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="px-3 py-1.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[20px] font-bold text-[#334155] focus:bg-white focus:outline-none focus:border-[#1D74E8] cursor-pointer"
                >
                  <option value="all">ทุกหมวดวิชา</option>
                  <option value="วิชาบังคับ">วิชาบังคับ</option>
                  <option value="วิชาทั่วไป">วิชาทั่วไป</option>
                </select>
              </div>
            )}
          </div>
        )}

        {/* 2. CALENDAR GRID CONTAINER (Horizontal Scroll safe on narrow screens) */}
        <div className="overflow-x-auto -mx-2 px-2">
          <div className="min-w-[860px] space-y-2.5">
            {/* Signature Striped Weekday Header Row (Mon -> Sun, Active Weekday Highlighted Pill) */}
            <div className="grid grid-cols-7 gap-2">
              {WEEKDAY_COLS.map((col) => {
                const isActiveCol = col.jsDay === activeWeekdayJsDay;
                return (
                  <div
                    key={col.en}
                    style={isActiveCol ? undefined : stripeHeaderStyle}
                    className={`h-[46px] rounded-xl flex items-center justify-center text-[20px] font-bold tracking-wide select-none transition-all ${
                      isActiveCol
                        ? 'bg-[#F56A45] text-white shadow-[0_6px_16px_rgba(245,106,69,0.3)]'
                        : 'text-[#1F2937] border border-[#F1F3F7]'
                    }`}
                  >
                    <span>{col.label}</span>
                  </div>
                );
              })}
            </div>

            {/* 7-Column Clean Monthly Grid */}
            <div className="grid grid-cols-7 border-t border-l border-[#ECEEF2] rounded-2xl overflow-hidden bg-white">
              {calendarCells.map((cell) => (
                <div
                  key={cell.iso}
                  onClick={() => handleSelectDayCell(cell)}
                  className={`min-h-[132px] p-2.5 border-r border-b border-[#ECEEF2] flex flex-col gap-1.5 transition-colors cursor-pointer ${
                    cell.isSelected
                      ? 'bg-[#FFFBF9]'
                      : cell.isCurrentMonth
                      ? 'bg-white hover:bg-[#FAFBFC]'
                      : 'bg-[#FCFDFE]'
                  }`}
                >
                  {/* Day Number Header */}
                  <div className="flex items-center justify-between">
                    <span
                      className={`text-[20px] font-bold leading-none px-1.5 py-0.5 rounded-md ${
                        cell.isToday
                          ? 'bg-[#1D74E8] text-white'
                          : cell.isSelected
                          ? 'text-[#F56A45] font-black'
                          : cell.isCurrentMonth
                          ? 'text-[#1F2937]'
                          : 'text-[#C4CAD4] font-medium'
                      }`}
                    >
                      {cell.dayNum}
                    </span>

                    {cell.events.length > 0 && (
                      <span className="text-[15px] font-bold text-[#94A3B8]">
                        {cell.events.length} วิชา
                      </span>
                    )}
                  </div>

                  {/* Soft Pastel Course Cards inside Cell (Matching Reference Event Cards) */}
                  <div className="space-y-1.5 flex-1">
                    {cell.events.map((evt) => {
                      const theme = getEventPastelTheme(evt);
                      const code = evt.courseCode || evt.code || '';
                      const title = evt.courseName || evt.name || 'รายวิชาอบรม';
                      const timeText = formatTimeRangeCompact(evt);

                      return (
                        <button
                          key={`${cell.iso}-${evt.id}`}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedDate(cell.dateObj);
                            setSelectedCourse(evt);
                          }}
                          className={`w-full text-left rounded-xl p-2.5 border transition-all cursor-pointer hover:shadow-xs ${theme.cardBg}`}
                        >
                          <div className={`text-[17px] font-bold leading-snug line-clamp-2 ${theme.titleColor}`}>
                            {code ? `${code} ${title}` : title}
                          </div>
                          <div className={`mt-1.5 flex items-center gap-1 text-[15px] font-semibold ${theme.timeColor}`}>
                            <Clock className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{timeText}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Subtle Legend Strip */}
        <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-[17px] text-[#64748B]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#ECFDF3] border border-[#86EFAC]" />
              <span>วิชาบังคับ</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#EEF4FF] border border-[#93C5FD]" />
              <span>วิชาทั่วไป</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#EAF8F7] border border-[#5EEAD4]" />
              <span>ปฏิบัติการ</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#FCF0FA] border border-[#F0ABFC]" />
              <span>สัมมนา</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[#FFF1EB] border border-[#FDBA74]" />
              <span>สอบ / ประเมินผล</span>
            </span>
          </div>

          <div className="text-[17px] text-[#64748B]">
            ซิงก์อัตโนมัติจากหน้าจัดการตารางเรียนของผู้ดูแลระบบ (คลิกที่รายวิชาเพื่อดูรายละเอียด)
          </div>
        </div>
      </div>

      {/* =====================================================================
          COURSE DETAIL MODAL (Click any course block on the calendar)
          ===================================================================== */}
      {selectedCourse && (() => {
        const theme = getEventPastelTheme(selectedCourse);
        const code = selectedCourse.courseCode || selectedCourse.code || '-';
        const title = selectedCourse.courseName || selectedCourse.name || 'รายวิชาอบรม';
        const dateObj = parseDateSafe(selectedCourse.date || selectedCourse.startDate);
        const dateLabel = dateObj
          ? `${THAI_DAYS_FULL[dateObj.getDay()]}ที่ ${dateObj.getDate()} ${THAI_MONTHS_FULL[dateObj.getMonth()]} ${dateObj.getFullYear() + 543}`
          : selectedCourse.day || '-';

        return (
          <div
            className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
            onClick={() => setSelectedCourse(null)}
          >
            <div
              className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className={`p-5 border-b border-slate-100 flex items-start justify-between gap-3 ${theme.cardBg}`}>
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2.5 py-0.5 rounded-lg text-[17px] font-bold font-mono ${theme.badgeBg}`}>
                      {code}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[17px] font-bold bg-white/85 text-slate-700 border border-slate-200">
                      {getScheduleCategoryKey(selectedCourse)}
                    </span>
                    {selectedCourse.type && (
                      <span className="px-2.5 py-0.5 rounded-full text-[17px] font-semibold bg-white/75 text-slate-600">
                        {selectedCourse.type}
                      </span>
                    )}
                  </div>
                  <h3 className={`text-[24px] font-bold leading-snug ${theme.titleColor}`}>
                    {title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="p-1.5 rounded-lg bg-white/70 hover:bg-white text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-5 space-y-3.5 text-[20px]">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/70 flex items-start gap-2.5">
                    <Calendar className="w-4.5 h-4.5 text-[#1D74E8] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-slate-400 font-medium">วันที่เรียน / สอบ</div>
                      <div className="font-bold text-slate-800">{dateLabel}</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/70 flex items-start gap-2.5">
                    <Clock className="w-4.5 h-4.5 text-[#1D74E8] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-slate-400 font-medium">เวลาเรียน</div>
                      <div className="font-bold text-slate-800">{formatTimeRangeCompact(selectedCourse)} น.</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/70 flex items-start gap-2.5">
                    <User className="w-4.5 h-4.5 text-[#1D74E8] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-slate-400 font-medium">วิทยากร / ผู้สอน</div>
                      <div className="font-bold text-slate-800">{selectedCourse.instructor || 'วิทยากรประจำหลักสูตร TBL'}</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/70 flex items-start gap-2.5">
                    <MapPin className="w-4.5 h-4.5 text-[#1D74E8] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-slate-400 font-medium">สถานที่ / ห้องเรียน</div>
                      <div className="font-bold text-slate-800">{selectedCourse.room || selectedCourse.location || 'ห้องอบรม TBL'}</div>
                    </div>
                  </div>
                </div>

                {(selectedCourse.program || selectedCourse.sec) && (
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-slate-200/70 flex items-center justify-between gap-2 text-[20px]">
                    <span className="inline-flex items-center gap-2 text-slate-600">
                      <GraduationCap className="w-4.5 h-4.5 text-[#1D74E8]" />
                      <span>{selectedCourse.program || 'หลักสูตรพัฒนาบุคลากร TBL'}</span>
                    </span>
                    {selectedCourse.sec && (
                      <span className="font-bold text-slate-700">{selectedCourse.sec}</span>
                    )}
                  </div>
                )}

                {selectedCourse.capacity && (
                  <div className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-emerald-50/70 border border-emerald-200/80 text-[20px]">
                    <span className="inline-flex items-center gap-2 font-bold text-emerald-900">
                      <Users className="w-4.5 h-4.5 text-emerald-600" />
                      <span>จำนวนผู้ลงทะเบียน</span>
                    </span>
                    <span className="font-bold text-emerald-800">
                      {selectedCourse.enrolled ?? 0} / {selectedCourse.capacity} ที่นั่ง
                    </span>
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-slate-200 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-[20px] font-bold text-emerald-700">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{selectedCourse.status === 'cancelled' ? 'ยกเลิกการสอน' : 'เปิดสอนตามกำหนดการ'}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedCourse(null)}
                  className="px-5 py-2 rounded-xl bg-[#111827] hover:bg-[#1F2937] text-white text-[20px] font-bold transition-colors cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </main>
  );
}
