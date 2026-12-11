import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  BookOpen,
  Calendar,
  Clock,
  CheckCircle2,
  Plus,
  Check,
  Info,
  AlertCircle,
  LayoutGrid,
  List,
  ChevronLeft,
  ChevronsLeft,
  X,
  Trash2,
  FileCheck2,
  Building2,
  ChevronRight
} from 'lucide-react';

const SELECTED_STORAGE_KEY = 'tbl_user_selected_open_courses_v1';
const ADMIN_SCHEDULES_KEY = 'tbl_schedules';
const SCHEDULES_UPDATED_EVENT = 'tbl-schedules-updated';

// Day badge palette (friendly, soft, high-readability, zero purple)
const DAY_BADGE_STYLES = {
  MO: { label: 'MO', th: 'จันทร์', bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-200' },
  TU: { label: 'TU', th: 'อังคาร', bg: 'bg-rose-50', text: 'text-rose-700', border: 'border-rose-200' },
  WE: { label: 'WE', th: 'พุธ', bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200' },
  TH: { label: 'TH', th: 'พฤหัสบดี', bg: 'bg-orange-50', text: 'text-orange-700', border: 'border-orange-200' },
  FR: { label: 'FR', th: 'ศุกร์', bg: 'bg-sky-50', text: 'text-sky-700', border: 'border-sky-200' },
  SA: { label: 'SA', th: 'เสาร์', bg: 'bg-teal-50', text: 'text-teal-700', border: 'border-teal-200' },
  SU: { label: 'SU', th: 'อาทิตย์', bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-200' }
};

// Instructor avatar tones (calm, modern pastel — no purple)
const AVATAR_TONES = {
  emerald: 'bg-emerald-100 text-emerald-800 border-emerald-200',
  blue: 'bg-blue-100 text-blue-800 border-blue-200',
  sky: 'bg-sky-100 text-sky-800 border-sky-200',
  teal: 'bg-teal-100 text-teal-800 border-teal-200',
  amber: 'bg-amber-100 text-amber-800 border-amber-200'
};

// Core catalog preserving all exact course details from reference + exam schedule details
const BASE_OPEN_COURSES = [
  {
    id: 'CRS-002211-3',
    code: '002211-3',
    academicYear: '2567',
    semester: '1',
    termLabel: '1/2567',
    nameTh: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
    nameEn: 'CONCEPTS AND THEORIES OF LOCAL ADMINISTRATION',
    category: 'gen_ed',
    categoryLabel: 'หมวดศึกษาทั่วไป',
    level: 'ปริญญาตรี / ทั่วไป',
    credits: '3 (3-0-6)',
    creditUnits: 3,
    section: '1',
    noteType: 'info',
    noteText: 'เปิดลงแก้ เรียนร่วม CL303401 วันศุกร์ เวลา 09.00-12.00 น. ห้องเรียน COLA 209',
    instructors: [
      { code: 'A01', name: 'ผู้สอน A01', tone: 'emerald' }
    ],
    meetings: [
      { dayCode: 'FR', time: '09:00 - 12:00', room: 'COLA 209' }
    ],
    midtermExam: '2 ส.ค. 2567 • 09:00 - 11:00 น. (COLA 209)',
    finalExam: '18 ต.ค. 2567 • 09:00 - 12:00 น. (COLA 209)',
    capacity: 250,
    enrolled: 0,
    status: 'open', // 'open' | 'closed'
    statusLabel: 'เปิดลงปกติ',
    description:
      'ศึกษาแนวคิด ทฤษฎี โครงสร้าง และหลักการบริหารจัดการองค์กรปกครองส่วนท้องถิ่นสมัยใหม่ การมีส่วนร่วมของภาคพลเมือง และการพัฒนาพื้นที่อย่างยั่งยืน'
  },
  {
    id: 'CRS-050108-1',
    code: '050108-1',
    academicYear: '2567',
    semester: '1',
    termLabel: '1/2567',
    nameTh: 'ภาษาอังกฤษสำหรับวิทยาศาสตร์',
    nameEn: 'ENGLISH FOR SCIENCES',
    category: 'gen_ed',
    categoryLabel: 'หมวดศึกษาทั่วไป',
    level: 'ปริญญาตรี / ทั่วไป',
    credits: '3 (3-0-6)',
    creditUnits: 3,
    section: '1',
    noteType: 'closed',
    noteText: 'Closed - ปิดรับลงทะเบียนแล้ว',
    instructors: [
      { code: 'A02', name: 'ผู้สอน A02', tone: 'blue' }
    ],
    meetings: [],
    midtermExam: 'จัดสอบตามประกาศภาควิชาภาษาต่างประเทศ',
    finalExam: '20 ต.ค. 2567 • 13:00 - 16:00 น. (ศูนย์สอบกลาง)',
    capacity: 0,
    enrolled: 0,
    status: 'closed',
    statusLabel: 'ปิดรับ (Closed)',
    description:
      'พัฒนาทักษะการอ่านบทความวิจัย การเขียนสรุปผลทางวิทยาศาสตร์ และคำศัพท์เทคนิคเฉพาะทางสำหรับงานวิจัยและนวัตกรรม'
  },
  {
    id: 'CRS-312101-2',
    code: '312101-2',
    academicYear: '2567',
    semester: '1',
    termLabel: '1/2567',
    nameTh: 'เคมีทั่วไป 1',
    nameEn: 'GENERAL CHEMISTRY I',
    category: 'sci_math',
    categoryLabel: 'วิทยาศาสตร์และคณิตฯ',
    level: 'ปริญญาตรี / ทั่วไป',
    credits: '3 (3-0-6)',
    creditUnits: 3,
    section: '1',
    noteType: 'info',
    noteText: 'เรียนร่วม SC201001 SEC.1',
    instructors: [
      { code: 'A01', name: 'ผู้สอน A01', tone: 'emerald' },
      { code: 'A02', name: 'ผู้สอน A02', tone: 'blue' },
      { code: 'A03', name: 'ผู้สอน A03', tone: 'teal' }
    ],
    meetings: [
      { dayCode: 'MO', time: '10:30 - 12:00', room: 'SC1101' },
      { dayCode: 'WE', time: '10:30 - 12:00', room: 'SC1101' }
    ],
    midtermExam: '5 ส.ค. 2567 • 09:00 - 12:00 น. (SC1101)',
    finalExam: '21 ต.ค. 2567 • 09:00 - 12:00 น. (SC1101)',
    capacity: 5,
    enrolled: 0,
    status: 'open',
    statusLabel: 'เปิดลงปกติ',
    description:
      'โครงสร้างอะตอม ตารางธาตุ พันธะเคมี ปริมาณสัมพันธ์ สถานะของสสาร สมดุลเคมี และพื้นฐานเทอร์โมไดนามิกส์ทางเคมี'
  },
  {
    id: 'CRS-312105-2',
    code: '312105-2',
    academicYear: '2567',
    semester: '1',
    termLabel: '1/2567',
    nameTh: 'เคมีทั่วไป',
    nameEn: 'GENERAL CHEMISTRY',
    category: 'sci_math',
    categoryLabel: 'วิทยาศาสตร์และคณิตฯ',
    level: 'ปริญญาตรี / ทั่วไป',
    credits: '3 (3-0-6)',
    creditUnits: 3,
    section: '1',
    noteType: 'info',
    noteText: 'เรียนร่วมกับ SC201008 SEC.1',
    instructors: [
      { code: 'A02', name: 'ผู้สอน A02', tone: 'blue' },
      { code: 'A03', name: 'ผู้สอน A03', tone: 'amber' }
    ],
    meetings: [
      { dayCode: 'MO', time: '09:00 - 10:30', room: 'SC5101' },
      { dayCode: 'WE', time: '09:00 - 10:30', room: 'SC5101' }
    ],
    midtermExam: '7 ส.ค. 2567 • 13:00 - 15:00 น. (SC5101)',
    finalExam: '23 ต.ค. 2567 • 09:00 - 12:00 น. (SC5101)',
    capacity: 5,
    enrolled: 0,
    status: 'open',
    statusLabel: 'เปิดลงปกติ',
    description:
      'หลักการพื้นฐานทางเคมี สารละลาย กรด-เบส เคมีไฟฟ้าเบื้องต้น และการประยุกต์ใช้ความรู้ทางเคมีในงานอุตสาหกรรมและสิ่งแวดล้อม'
  },
  {
    id: 'CRS-EN814505',
    code: 'EN814505',
    academicYear: '2567',
    semester: '1',
    termLabel: '1/2567',
    nameTh: 'วิทยาการรหัสลับและความปลอดภัยระบบสารสนเทศ',
    nameEn: 'CRYPTOGRAPHY AND INFORMATION SECURITY',
    category: 'eng_it',
    categoryLabel: 'วิศวกรรมและไอที',
    level: 'ปริญญาตรี / ทั่วไป',
    credits: '3 (2-2-5)',
    creditUnits: 3,
    section: '1',
    noteType: 'info',
    noteText: 'เปิดรับเรียนร่วมสายวิศวกรรมและไอที (บรรยายควบคู่ปฏิบัติการห้อง EN-302)',
    instructors: [
      { code: 'B04', name: 'ผู้สอน B04', tone: 'sky' }
    ],
    meetings: [
      { dayCode: 'TU', time: '13:00 - 15:00', room: 'EN-302' },
      { dayCode: 'TH', time: '13:00 - 15:00', room: 'LAB-IT01' }
    ],
    midtermExam: '8 ส.ค. 2567 • 13:00 - 15:00 น. (EN-302)',
    finalExam: '25 ต.ค. 2567 • 09:00 - 12:00 น. (EN-302)',
    capacity: 40,
    enrolled: 12,
    status: 'open',
    statusLabel: 'เปิดลงปกติ',
    description:
      'หลักการเข้ารหัสข้อมูลสมมาตรและอสมมาตร ลายมือชื่อดิจิทัล โปรโตคอลความปลอดภัยเครือข่าย และการป้องกันภัยคุกคามไซเบอร์ในองค์กร'
  }
];

function mapThaiDayToCode(dayStr = '', dateStr = '') {
  const s = String(dayStr);
  if (s.includes('จันทร์')) return 'MO';
  if (s.includes('อังคาร')) return 'TU';
  if (s.includes('พุธ')) return 'WE';
  if (s.includes('พฤหัส')) return 'TH';
  if (s.includes('ศุกร์')) return 'FR';
  if (s.includes('เสาร์')) return 'SA';
  if (s.includes('อาทิตย์')) return 'SU';
  if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    const d = new Date(`${dateStr}T00:00:00`);
    if (!Number.isNaN(d.getTime())) {
      return ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'][d.getDay()];
    }
  }
  return 'FR';
}

function loadSyncedAdminCourses() {
  try {
    const raw = localStorage.getItem(ADMIN_SCHEDULES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    const seenCodes = new Set(BASE_OPEN_COURSES.map((c) => c.code));
    const extras = [];

    parsed.forEach((item, idx) => {
      const code = String(item.code || item.courseCode || '').trim();
      const name = String(item.name || item.title || item.courseName || '').trim();
      if (!code || !name || seenCodes.has(code)) return;
      seenCodes.add(code);

      const yr = String(item.academicYear || '2568');
      const sem = String(item.semester || '1');
      const cap = Number(item.capacity ?? 40);
      const enr = Math.min(cap, Number(item.enrolled ?? 18));
      const dayCode = mapThaiDayToCode(item.day, item.date || item.startDate);
      const timeRange =
        item.startTime && item.endTime
          ? `${item.startTime} - ${item.endTime}`
          : String(item.time || '09:00 - 12:00').replace(/\s*น\.$/, '');

      extras.push({
        id: `SYNC-${item.id || idx}-${code}`,
        code,
        academicYear: yr,
        semester: sem,
        termLabel: `${sem}/${yr}`,
        nameTh: name,
        nameEn: String(item.program || item.type || 'TBL TRAINING & DEVELOPMENT COURSE').toUpperCase(),
        category:
          String(item.category || '').includes('ไอที') || code.startsWith('IT') || code.startsWith('CP')
            ? 'eng_it'
            : 'gen_ed',
        categoryLabel: item.category || 'หมวดศึกษาทั่วไป',
        level: 'ทุกระดับ',
        credits: item.credits || '3 (3-0-6)',
        creditUnits: 3,
        section: String(item.sec || '1').replace(/^Sec\s*0?/i, '') || '1',
        noteType: 'info',
        noteText: `ซิงก์จากตารางเรียนกลาง (${item.type || 'บรรยาย'}) • ${item.date || 'ตามตารางภาคเรียน'}`,
        instructors: [
          {
            code: `T0${(idx % 4) + 1}`,
            name: item.instructor || 'ทีมคณาจารย์ TBL',
            tone: ['sky', 'emerald', 'blue', 'teal'][idx % 4]
          }
        ],
        meetings: [
          {
            dayCode,
            time: timeRange,
            room: item.room || 'ห้องอบรม TBL'
          }
        ],
        midtermExam: 'ประเมินผลระหว่างภาคตามเกณฑ์หลักสูตร',
        finalExam: `สอบประเมินผลปลายภาคเรียนที่ ${sem}/${yr}`,
        capacity: cap,
        enrolled: enr,
        status: cap > enr ? 'open' : 'closed',
        statusLabel: cap > enr ? 'เปิดลงปกติ' : 'ปิดรับ (Closed)',
        description: `รายวิชาจากระบบจัดการตารางเรียนกลาง (${name})`
      });
    });

    return extras;
  } catch {
    return [];
  }
}

export default function UserOpenCoursesView({ onBackHome }) {
  // Search & Filter states (draft vs applied or live friendly search — we make both live & button-responsive!)
  const [searchText, setSearchText] = useState('');
  const [selectedYear, setSelectedYear] = useState('2567'); // 'all' | '2567' | '2568' | '2569'
  const [selectedTerm, setSelectedTerm] = useState('1'); // 'all' | '1' | '2' | '3'
  const [seatFilter, setSeatFilter] = useState('all'); // 'all' | 'available' | 'almost_full' | 'closed' | 'selected'
  const [quickCategory, setQuickCategory] = useState('all'); // 'all' | 'gen_ed' | 'eng_it' | 'sci_math'
  const [viewMode, setViewMode] = useState('cards'); // 'cards' (friendly modern) | 'table' (airy comparison)

  // Synced courses from AdminSchedule
  const [syncedCourses, setSyncedCourses] = useState(() => loadSyncedAdminCourses());

  // Selected / Registered course IDs persisted in localStorage
  const [selectedCourseIds, setSelectedCourseIds] = useState(() => {
    try {
      const saved = localStorage.getItem(SELECTED_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore
    }
    return [];
  });

  // Confirmed registration state + modals/banners
  const [detailCourse, setDetailCourse] = useState(null);
  const [isTrayOpen, setIsTrayOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(SELECTED_STORAGE_KEY, JSON.stringify(selectedCourseIds));
    } catch {
      // ignore
    }
  }, [selectedCourseIds]);

  useEffect(() => {
    const refreshSynced = () => setSyncedCourses(loadSyncedAdminCourses());
    window.addEventListener(SCHEDULES_UPDATED_EVENT, refreshSynced);
    window.addEventListener('storage', refreshSynced);
    return () => {
      window.removeEventListener(SCHEDULES_UPDATED_EVENT, refreshSynced);
      window.removeEventListener('storage', refreshSynced);
    };
  }, []);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 3600);
  };

  // Combine base catalog + synced courses, computing live seats
  const allCourses = useMemo(() => {
    return [...BASE_OPEN_COURSES, ...syncedCourses].map((c) => {
      const isSelected = selectedCourseIds.includes(c.id);
      const liveEnrolled = c.status === 'open' ? c.enrolled + (isSelected ? 1 : 0) : c.enrolled;
      const liveRemaining = Math.max(0, c.capacity - liveEnrolled);
      return {
        ...c,
        isSelected,
        liveEnrolled,
        liveRemaining
      };
    });
  }, [syncedCourses, selectedCourseIds]);

  // Courses scoped by Year + Term first (so quick category counts are accurate!)
  const termScopedCourses = useMemo(() => {
    return allCourses.filter((c) => {
      if (selectedYear !== 'all' && c.academicYear !== selectedYear) return false;
      if (selectedTerm !== 'all' && c.semester !== selectedTerm) return false;
      return true;
    });
  }, [allCourses, selectedYear, selectedTerm]);

  // Filtered courses
  const filteredCourses = useMemo(() => {
    const q = searchText.trim().toLowerCase();

    return termScopedCourses.filter((c) => {
      if (quickCategory !== 'all' && c.category !== quickCategory) return false;

      if (seatFilter === 'available' && (c.status !== 'open' || c.liveRemaining <= 0)) return false;
      if (seatFilter === 'almost_full' && (c.status !== 'open' || c.liveRemaining <= 0 || c.liveRemaining > 10))
        return false;
      if (seatFilter === 'closed' && c.status !== 'closed' && c.liveRemaining > 0) return false;
      if (seatFilter === 'selected' && !c.isSelected) return false;

      if (q) {
        const haystack = [
          c.code,
          c.nameTh,
          c.nameEn,
          c.noteText,
          c.midtermExam,
          c.finalExam,
          ...(c.instructors || []).map((i) => `${i.code} ${i.name}`),
          ...(c.meetings || []).map((m) => `${m.dayCode} ${m.time} ${m.room}`)
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(q)) return false;
      }

      return true;
    });
  }, [termScopedCourses, quickCategory, seatFilter, searchText]);

  // Category counts for quick pills
  const categoryCounts = useMemo(() => {
    return {
      all: termScopedCourses.length,
      gen_ed: termScopedCourses.filter((c) => c.category === 'gen_ed').length,
      eng_it: termScopedCourses.filter((c) => c.category === 'eng_it').length,
      sci_math: termScopedCourses.filter((c) => c.category === 'sci_math').length
    };
  }, [termScopedCourses]);

  // Selected courses list & credits
  const selectedCoursesList = useMemo(
    () => allCourses.filter((c) => c.isSelected),
    [allCourses]
  );
  const totalSelectedCredits = useMemo(
    () => selectedCoursesList.reduce((sum, c) => sum + (c.creditUnits || 3), 0),
    [selectedCoursesList]
  );

  const handleToggleCourse = (course) => {
    if (course.status === 'closed' && !course.isSelected) return;

    if (course.isSelected) {
      setSelectedCourseIds((prev) => prev.filter((id) => id !== course.id));
      showToast(`นำรายวิชา ${course.code} ${course.nameTh} ออกจากรายการที่เลือกแล้ว`);
    } else {
      if (course.liveRemaining <= 0) {
        showToast(`รายวิชา ${course.code} ที่นั่งเต็มแล้ว`);
        return;
      }
      setSelectedCourseIds((prev) => [...prev, course.id]);
      showToast(`เพิ่มวิชา ${course.code} (${course.nameTh}) ในรายการลงทะเบียนแล้ว`);
    }
  };

  const handleResetFilters = () => {
    setSearchText('');
    setSelectedYear('2567');
    setSelectedTerm('1');
    setSeatFilter('all');
    setQuickCategory('all');
  };

  const handleConfirmRegistration = () => {
    setIsTrayOpen(false);
    showToast(
      `ยืนยันการเลือกลงทะเบียนสำเร็จ ${selectedCoursesList.length} รายวิชา (รวม ${totalSelectedCredits} หน่วยกิต)`
    );
  };

  const headerScopeText =
    selectedYear === 'all'
      ? 'ทุกปีการศึกษา'
      : `ปีการศึกษา ${selectedYear}${selectedTerm !== 'all' ? ` / ภาคเรียนที่ ${selectedTerm}` : ' / ทุกภาคเรียน'}`;

  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 pb-24 space-y-5 font-thai">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-2xl flex items-center justify-between gap-3 shadow-2xs animate-in fade-in duration-150">
          <div className="flex items-center gap-2.5 font-bold text-[20px]">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{toastMsg}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMsg(null)}
            className="text-emerald-600 hover:text-emerald-900 p-1 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* =====================================================================
          1. UNIFIED SLEEK HEADER + COMPACT SEARCH & FILTER BAR
          ===================================================================== */}
      <div className="bg-white rounded-[24px] border border-[#D8E7FA] shadow-[0_6px_22px_rgba(29,116,232,0.06)] overflow-hidden">
        {/* Soft Pastel Top Header Strip */}
        <div className="bg-gradient-to-r from-[#EFF6FF] via-[#F2F8FF] to-[#ECFDF5] px-6 py-4 border-b border-[#DCEAFE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
            <div className="w-10 h-10 rounded-xl bg-[#1D74E8] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(29,116,232,0.25)] shrink-0">
              <BookOpen className="w-5 h-5" />
            </div>
            <h1 className="text-[24px] sm:text-[26px] font-bold text-[#0F172A] leading-tight">
              วิชาที่เปิดสอนและเปิดสอบ
            </h1>
            <span className="px-3 py-0.5 rounded-full bg-white/90 border border-[#BFDBFE] text-[#1D4ED8] text-[16.5px] font-bold">
              {headerScopeText}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setIsTrayOpen(true)}
              className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold text-[18.5px] transition-all cursor-pointer border ${
                selectedCoursesList.length > 0
                  ? 'bg-[#1D74E8] border-[#1D74E8] text-white hover:bg-[#165EC4]'
                  : 'bg-white border-[#DBEAFE] text-[#334155] hover:bg-[#EFF6FF] hover:text-[#1D4ED8]'
              }`}
            >
              <FileCheck2 className="w-4.5 h-4.5" />
              <span>วิชาที่เลือกไว้ ({selectedCoursesList.length})</span>
              {totalSelectedCredits > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-white/20 text-white text-[15px] font-bold">
                  {totalSelectedCredits} นก.
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Clean Single-Row Inline Search + Filters + Category Pills */}
        <div className="px-6 py-4 space-y-3.5">
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-2.5">
            {/* Search Input */}
            <div className="relative flex-1 min-w-0">
              <Search className="w-4.5 h-4.5 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="ค้นหารหัสวิชา, ชื่อวิชา, ผู้สอน หรือวันสอบ..."
                className="w-full h-11 pl-10 pr-9 rounded-xl bg-[#F8FAFC] hover:bg-white focus:bg-white border border-[#E2E8F0] focus:border-[#1D74E8] focus:ring-2 focus:ring-blue-500/15 text-[19px] text-[#0F172A] placeholder:text-[#94A3B8] outline-none transition-all"
              />
              {searchText && (
                <button
                  type="button"
                  onClick={() => setSearchText('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569] cursor-pointer"
                  title="ล้างคำค้นหา"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Compact Dropdowns + Reset */}
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <select
                value={selectedYear}
                onChange={(e) => setSelectedYear(e.target.value)}
                aria-label="ปีการศึกษา"
                className="h-11 px-3 rounded-xl bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] focus:border-[#1D74E8] text-[18.5px] font-semibold text-[#1E293B] outline-none cursor-pointer transition-colors"
              >
                <option value="2567">ปี 2567</option>
                <option value="2568">ปี 2568</option>
                <option value="2569">ปี 2569</option>
                <option value="all">ทุกปีการศึกษา</option>
              </select>

              <select
                value={selectedTerm}
                onChange={(e) => setSelectedTerm(e.target.value)}
                aria-label="ภาคเรียน"
                className="h-11 px-3 rounded-xl bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] focus:border-[#1D74E8] text-[18.5px] font-semibold text-[#1E293B] outline-none cursor-pointer transition-colors"
              >
                <option value="1">ภาคที่ 1</option>
                <option value="2">ภาคที่ 2</option>
                <option value="3">ภาคที่ 3</option>
                <option value="all">ทุกภาคเรียน</option>
              </select>

              <select
                value={seatFilter}
                onChange={(e) => setSeatFilter(e.target.value)}
                aria-label="สถานะที่นั่ง"
                className="h-11 px-3 rounded-xl bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] focus:border-[#1D74E8] text-[18.5px] font-medium text-[#1E293B] outline-none cursor-pointer transition-colors"
              >
                <option value="all">ทุกสถานะที่นั่ง</option>
                <option value="available">มีที่นั่งว่าง</option>
                <option value="almost_full">ใกล้เต็ม (≤ 10 ที่นั่ง)</option>
                <option value="closed">ปิดรับ / เต็ม</option>
                <option value="selected">วิชาที่เลือกไว้</option>
              </select>

              <button
                type="button"
                onClick={handleResetFilters}
                title="ล้างตัวกรองทั้งหมด"
                className="w-11 h-11 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#BFDBFE] text-[#475569] hover:text-[#1D4ED8] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Clean Category Filter Pills + Compact Result Count */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-1">
            <div className="flex items-center gap-2 flex-wrap">
              {[
                { id: 'all', label: `ทั้งหมด (${categoryCounts.all})` },
                { id: 'gen_ed', label: 'หมวดศึกษาทั่วไป' },
                { id: 'eng_it', label: 'วิศวกรรมและไอที' },
                { id: 'sci_math', label: 'วิทยาศาสตร์และคณิตฯ' }
              ].map((pill) => {
                const active = quickCategory === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    onClick={() => setQuickCategory(pill.id)}
                    className={`px-3.5 py-1 rounded-full text-[18px] font-bold transition-all cursor-pointer border ${
                      active
                        ? 'bg-[#1D74E8] border-[#1D74E8] text-white shadow-2xs'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1D4ED8] hover:border-[#BFDBFE]'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>

            <span className="inline-flex items-center gap-2 text-[18px] font-semibold text-[#475569]">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>พบ {filteredCourses.length} รายวิชา</span>
            </span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          3. COURSE CATALOG SECTION (Friendly Modern Cards + Optional Table View)
          ===================================================================== */}
      <div className="bg-white rounded-[24px] border border-[#E5ECF6] shadow-[0_4px_20px_rgba(15,23,42,0.035)] overflow-hidden">
        {/* Clean Friendly Section Header */}
        <div className="px-5 sm:px-6 py-4 bg-gradient-to-r from-[#164E8E] to-[#1D5DA6] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-9 h-9 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <BookOpen className="w-4.5 h-4.5 text-sky-100" />
            </div>
            <div>
              <h2 className="text-[22px] sm:text-[24px] font-bold leading-snug">
                รายการวิชาที่เปิดสอนและจำนวนที่นั่ง
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="text-[17px] text-sky-100 font-medium">
              {headerScopeText}
            </span>
            <span className="px-3 py-1 rounded-full bg-white/15 border border-white/20 text-white text-[17px] font-bold">
              Total {filteredCourses.length} Records
            </span>

            {/* View Switcher: Friendly Cards vs Clean Table */}
            <div className="inline-flex items-center bg-black/20 p-1 rounded-xl border border-white/15">
              <button
                type="button"
                onClick={() => setViewMode('cards')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[17px] font-bold transition-all cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-white text-[#164E8E] shadow-2xs'
                    : 'text-sky-100 hover:text-white'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>การ์ดอ่านง่าย</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('table')}
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-[17px] font-bold transition-all cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-white text-[#164E8E] shadow-2xs'
                    : 'text-sky-100 hover:text-white'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>ตารางเปรียบเทียบ</span>
              </button>
            </div>
          </div>
        </div>

        {/* Empty State */}
        {filteredCourses.length === 0 ? (
          <div className="py-16 px-6 text-center space-y-3">
            <div className="w-14 h-14 rounded-2xl bg-[#F1F5F9] text-[#64748B] flex items-center justify-center mx-auto">
              <Search className="w-7 h-7" />
            </div>
            <h3 className="text-[22px] font-bold text-[#1E293B]">
              ไม่พบรายวิชาที่ตรงกับเงื่อนไขการค้นหา
            </h3>
            <p className="text-[20px] text-[#64748B] max-w-md mx-auto">
              ลองเปลี่ยนคำค้นหา เลือกปีการศึกษาเป็น &ldquo;ทุกปีการศึกษา&rdquo; หรือกดรีเซ็ตตัวกรองเพื่อดูรายวิชาทั้งหมด
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] font-bold text-[20px] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>แสดงรายวิชาเริ่มต้นทั้งหมด</span>
            </button>
          </div>
        ) : viewMode === 'cards' ? (
          /* =================================================================
             MODE A: FRIENDLY MODERN COURSE CARDS (Default — Easy, Airy, Clear)
             ================================================================= */
          <div className="p-4 sm:p-6 bg-[#F8FAFC]/70 space-y-4">
            {filteredCourses.map((course) => {
              const isClosed = course.status === 'closed' || (course.liveRemaining <= 0 && !course.isSelected);
              const isLowSeats = !isClosed && course.liveRemaining > 0 && course.liveRemaining <= 10;
              const fillPct =
                course.capacity > 0
                  ? Math.min(100, Math.round((course.liveEnrolled / course.capacity) * 100))
                  : 100;

              return (
                <div
                  key={course.id}
                  className={`relative rounded-[20px] bg-white border transition-all duration-200 overflow-hidden ${
                    course.isSelected
                      ? 'border-[#60A5FA] ring-2 ring-blue-500/10 shadow-[0_8px_24px_rgba(37,99,235,0.08)]'
                      : isClosed
                      ? 'border-[#E2E8F0] opacity-90'
                      : 'border-[#E6EEF8] hover:border-[#BFDBFE] hover:shadow-[0_8px_26px_rgba(22,78,142,0.06)]'
                  }`}
                >
                  {/* Left Friendly Accent Bar */}
                  <div
                    className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                      course.isSelected
                        ? 'bg-[#2563EB]'
                        : isClosed
                        ? 'bg-rose-400'
                        : isLowSeats
                        ? 'bg-amber-400'
                        : 'bg-emerald-500'
                    }`}
                  />

                  <div className="p-5 sm:p-6 pl-6 sm:pl-7 grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
                    {/* COLUMN 1: Course Identity, Credits, Section & Friendly Note (5 cols) */}
                    <div className="xl:col-span-5 space-y-2.5">
                      {/* Top Meta Chips */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-3 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#164E8E] font-mono font-bold text-[20px]">
                          {course.code}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#F1F5F9] text-[#475569] text-[17px] font-bold">
                          ภาค {course.termLabel}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] text-[17px] font-bold">
                          {course.credits} หน่วยกิต
                        </span>
                        <span className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] text-[17px] font-bold">
                          กลุ่ม {course.section}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200/70 text-[15px] font-semibold">
                          {course.categoryLabel}
                        </span>
                      </div>

                      {/* Course Thai & English Titles */}
                      <div>
                        <button
                          type="button"
                          onClick={() => setDetailCourse(course)}
                          className="text-left group cursor-pointer"
                        >
                          <h3 className="text-[22px] sm:text-[24px] font-bold text-[#0F172A] group-hover:text-[#1D4ED8] transition-colors leading-snug">
                            {course.nameTh}
                          </h3>
                          <div className="text-[17px] font-semibold text-[#64748B] tracking-wide uppercase mt-0.5">
                            {course.nameEn}
                          </div>
                        </button>
                      </div>

                      {/* Friendly Note / Remark Callout */}
                      {course.noteText && (
                        <div
                          className={`rounded-xl px-3.5 py-2.5 border flex items-start gap-2.5 text-[17px] leading-relaxed ${
                            course.noteType === 'closed'
                              ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]'
                              : 'bg-[#F0F7FF] border-[#D8E8FF] text-[#1E40AF]'
                          }`}
                        >
                          {course.noteType === 'closed' ? (
                            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          ) : (
                            <Info className="w-4 h-4 text-[#2563EB] shrink-0 mt-0.5" />
                          )}
                          <span className="font-medium">{course.noteText}</span>
                        </div>
                      )}
                    </div>

                    {/* COLUMN 2: Class Schedule, Exam Date & Instructors (4 cols) */}
                    <div className="xl:col-span-4 space-y-3 xl:border-l xl:border-r border-[#F1F5F9] xl:px-5">
                      {/* วัน / เวลา / ห้องเรียน */}
                      <div className="space-y-1.5">
                        <div className="text-[17px] font-bold text-[#64748B] flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-[#2563EB]" />
                          <span>วัน-เวลาเรียน และห้องเรียน</span>
                        </div>

                        {course.meetings && course.meetings.length > 0 ? (
                          <div className="space-y-1.5">
                            {course.meetings.map((m, idx) => {
                              const dStyle = DAY_BADGE_STYLES[m.dayCode] || DAY_BADGE_STYLES.FR;
                              return (
                                <div
                                  key={idx}
                                  className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]/80"
                                >
                                  <div className="flex items-center gap-2">
                                    <span
                                      className={`px-2 py-0.5 rounded-md border text-[15px] font-bold font-mono ${dStyle.bg} ${dStyle.text} ${dStyle.border}`}
                                      title={`วัน${dStyle.th}`}
                                    >
                                      {dStyle.label}
                                    </span>
                                    <span className="text-[20px] font-bold text-[#1E293B] font-mono">
                                      {m.time}
                                    </span>
                                  </div>
                                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-white border border-[#E2E8F0] text-[#1D4ED8] text-[17px] font-semibold">
                                    <Building2 className="w-3.5 h-3.5 text-[#64748B]" />
                                    <span>{m.room}</span>
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        ) : (
                          <div className="px-3 py-2 rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] text-[17px] text-[#94A3B8] italic">
                            ไม่ได้ระบุวันเวลาเรียน
                          </div>
                        )}
                      </div>

                      {/* วัน-เวลาสอบ (Exam Info) */}
                      <div className="flex items-start gap-2 px-3 py-2 rounded-xl bg-[#F8FAFC] border border-[#E6EEF8] text-[17px]">
                        <Calendar className="w-4 h-4 text-[#164E8E] shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-[#334155]">ตารางสอบปลายภาค: </span>
                          <span className="text-[#475569]">{course.finalExam}</span>
                        </div>
                      </div>

                      {/* อาจารย์ผู้สอน */}
                      <div className="space-y-1.5">
                        <div className="text-[17px] font-bold text-[#64748B]">อาจารย์ผู้สอน</div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          {(course.instructors || []).map((ins, idx) => (
                            <div
                              key={idx}
                              className="inline-flex items-center gap-1.5 pr-2.5 pl-1 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0]"
                            >
                              <span
                                className={`w-6 h-6 rounded-full border text-[15px] font-bold flex items-center justify-center shrink-0 ${
                                  AVATAR_TONES[ins.tone] || AVATAR_TONES.blue
                                }`}
                              >
                                {ins.code}
                              </span>
                              <span className="text-[17px] font-semibold text-[#334155]">
                                {ins.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* COLUMN 3: Visual Seat Meter (รับ / ลง / เหลือ) & Friendly Action CTA (3 cols) */}
                    <div className="xl:col-span-3 flex flex-col justify-between space-y-3 w-full">
                      {/* Seat Breakdown Box */}
                      <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[17px] font-bold text-[#64748B]">
                            จำนวนที่นั่ง (Seats)
                          </span>
                          {course.isSelected ? (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[15px] font-bold">
                              ✓ เลือกไว้แล้ว
                            </span>
                          ) : isClosed ? (
                            <span className="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-700 text-[15px] font-bold">
                              ปิดรับ (Closed)
                            </span>
                          ) : (
                            <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[15px] font-bold">
                              เปิดลงปกติ
                            </span>
                          )}
                        </div>

                        {/* รับ | ลง | เหลือ */}
                        <div className="grid grid-cols-3 gap-1.5 text-center">
                          <div className="bg-white rounded-xl py-1.5 px-2 border border-[#E2E8F0]">
                            <div className="text-[15px] text-[#64748B] font-medium">รับ</div>
                            <div className="text-[20px] font-bold text-[#1E293B] font-mono">
                              {course.capacity}
                            </div>
                          </div>
                          <div className="bg-white rounded-xl py-1.5 px-2 border border-[#E2E8F0]">
                            <div className="text-[15px] text-[#64748B] font-medium">ลง</div>
                            <div className="text-[20px] font-bold text-[#334155] font-mono">
                              {course.liveEnrolled}
                            </div>
                          </div>
                          <div
                            className={`rounded-xl py-1.5 px-2 border ${
                              isClosed
                                ? 'bg-rose-50/70 border-rose-200'
                                : isLowSeats
                                ? 'bg-amber-50/80 border-amber-200'
                                : 'bg-emerald-50/80 border-emerald-200'
                            }`}
                          >
                            <div className="text-[15px] text-[#64748B] font-medium">เหลือ</div>
                            <div
                              className={`text-[20px] font-bold font-mono ${
                                isClosed
                                  ? 'text-rose-600'
                                  : isLowSeats
                                  ? 'text-amber-700'
                                  : 'text-emerald-700'
                              }`}
                            >
                              {course.liveRemaining}
                            </div>
                          </div>
                        </div>

                        {/* Friendly Visual Capacity Bar */}
                        <div className="space-y-1">
                          <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${
                                isClosed
                                  ? 'bg-rose-400'
                                  : isLowSeats
                                  ? 'bg-amber-500'
                                  : 'bg-emerald-500'
                              }`}
                              style={{ width: `${course.capacity === 0 ? 100 : Math.max(6, 100 - fillPct)}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between text-[15px]">
                            <span
                              className={`font-semibold ${
                                isClosed
                                  ? 'text-rose-600'
                                  : isLowSeats
                                  ? 'text-amber-700'
                                  : 'text-emerald-700'
                              }`}
                            >
                              {isClosed
                                ? 'ไม่มีที่นั่งว่างในขณะนี้'
                                : isLowSeats
                                ? `ใกล้เต็ม! เหลือเพียง ${course.liveRemaining} ที่นั่ง`
                                : `ที่นั่งว่างพร้อมลงทะเบียน ${course.liveRemaining} ที่นั่ง`}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex items-center gap-2">
                        {course.isSelected ? (
                          <button
                            type="button"
                            onClick={() => handleToggleCourse(course)}
                            className="flex-1 h-10 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[20px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                          >
                            <Check className="w-4 h-4" />
                            <span>เลือกไว้แล้ว (กดยกเลิก)</span>
                          </button>
                        ) : isClosed ? (
                          <button
                            type="button"
                            disabled
                            className="flex-1 h-10 px-4 rounded-xl bg-[#F1F5F9] border border-[#E2E8F0] text-[#94A3B8] font-bold text-[20px] cursor-not-allowed"
                          >
                            ปิดรับลงทะเบียน
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleToggleCourse(course)}
                            className="flex-1 h-10 px-4 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-bold text-[20px] inline-flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_4px_12px_rgba(29,78,216,0.2)] active:scale-[0.98]"
                          >
                            <Plus className="w-4 h-4" />
                            <span>เลือกลงทะเบียน</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => setDetailCourse(course)}
                          title="ดูรายละเอียดรายวิชาและตารางสอบ"
                          className="h-10 px-3 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] font-bold text-[17px] inline-flex items-center gap-1 transition-colors cursor-pointer shrink-0"
                        >
                          <span>รายละเอียด</span>
                          <ChevronRight className="w-4 h-4 text-[#64748B]" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* =================================================================
             MODE B: MODERN AIRY COMPARISON TABLE (ครบทุกคอลัมน์แต่โปร่งอ่านสบาย)
             ================================================================= */
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1040px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E5ECF6] text-[#334155] text-[17px] font-bold">
                  <th className="py-3.5 px-5 w-[11%]">รหัสวิชา</th>
                  <th className="py-3.5 px-4 w-[27%]">ชื่อรายวิชา / หมายเหตุ</th>
                  <th className="py-3.5 px-3 text-center w-[9%]">หน่วยกิต</th>
                  <th className="py-3.5 px-3 w-[14%]">อาจารย์ผู้สอน</th>
                  <th className="py-3.5 px-3 w-[17%]">วัน / เวลา / ห้อง & สอบ</th>
                  <th className="py-3.5 px-2 text-center w-[5%]">กลุ่ม</th>
                  <th className="py-3.5 px-3 text-center w-[12%]">ที่นั่ง (รับ/ลง/เหลือ)</th>
                  <th className="py-3.5 px-5 text-right w-[15%]">สถานะการลงทะเบียน</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EEF2F6] text-[20px]">
                {filteredCourses.map((course) => {
                  const isClosed =
                    course.status === 'closed' || (course.liveRemaining <= 0 && !course.isSelected);

                  return (
                    <tr
                      key={course.id}
                      className={`transition-colors ${
                        course.isSelected ? 'bg-[#F5F9FF]' : 'hover:bg-[#F8FAFC]/90'
                      }`}
                    >
                      <td className="py-4 px-5 align-top">
                        <div className="font-bold font-mono text-[#164E8E] text-[20px]">
                          {course.code}
                        </div>
                        <div className="text-[15px] text-[#64748B] mt-0.5">{course.termLabel}</div>
                      </td>

                      <td className="py-4 px-4 align-top space-y-1.5">
                        <button
                          type="button"
                          onClick={() => setDetailCourse(course)}
                          className="text-left group cursor-pointer"
                        >
                          <div className="font-bold text-[#0F172A] group-hover:text-[#1D4ED8] leading-snug">
                            {course.nameTh}
                          </div>
                          <div className="text-[15px] text-[#64748B] uppercase font-medium">
                            {course.nameEn}
                          </div>
                        </button>
                        {course.noteText && (
                          <div
                            className={`inline-flex items-start gap-1.5 px-2.5 py-1 rounded-lg text-[17px] border ${
                              course.noteType === 'closed'
                                ? 'bg-rose-50 border-rose-200 text-rose-700'
                                : 'bg-blue-50/70 border-blue-200 text-[#1D4ED8]'
                            }`}
                          >
                            <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>{course.noteText}</span>
                          </div>
                        )}
                      </td>

                      <td className="py-4 px-3 text-center align-top font-bold text-[#1E293B]">
                        {course.credits}
                      </td>

                      <td className="py-4 px-3 align-top">
                        <div className="space-y-1.5">
                          {(course.instructors || []).map((ins, i) => (
                            <div key={i} className="flex items-center gap-2">
                              <span
                                className={`w-6 h-6 rounded-full border text-[15px] font-bold flex items-center justify-center shrink-0 ${
                                  AVATAR_TONES[ins.tone] || AVATAR_TONES.blue
                                }`}
                              >
                                {ins.code}
                              </span>
                              <span className="text-[17px] text-[#334155] font-medium">
                                {ins.name}
                              </span>
                            </div>
                          ))}
                        </div>
                      </td>

                      <td className="py-4 px-3 align-top space-y-1.5">
                        {course.meetings && course.meetings.length > 0 ? (
                          course.meetings.map((m, idx) => {
                            const dStyle = DAY_BADGE_STYLES[m.dayCode] || DAY_BADGE_STYLES.FR;
                            return (
                              <div key={idx} className="flex items-center gap-1.5 flex-wrap text-[17px]">
                                <span
                                  className={`px-1.5 py-0.5 rounded border text-[15px] font-bold font-mono ${dStyle.bg} ${dStyle.text} ${dStyle.border}`}
                                >
                                  {dStyle.label}
                                </span>
                                <span className="font-semibold text-[#1E293B] font-mono">{m.time}</span>
                                <span className="text-[#1D4ED8] underline decoration-blue-200 font-medium">
                                  {m.room}
                                </span>
                              </div>
                            );
                          })
                        ) : (
                          <span className="text-[17px] text-[#94A3B8] italic">ไม่ได้ระบุวันเวลา</span>
                        )}
                        <div className="text-[15px] text-[#64748B] pt-0.5">
                          สอบ: {course.finalExam.split('•')[0]}
                        </div>
                      </td>

                      <td className="py-4 px-2 text-center align-top font-bold text-[#1E293B]">
                        {course.section}
                      </td>

                      <td className="py-4 px-3 text-center align-top">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-[17px]">
                          <span className="text-[#475569]" title="รับ">
                            {course.capacity}
                          </span>
                          <span className="text-[#CBD5E1]">/</span>
                          <span className="text-[#334155]" title="ลง">
                            {course.liveEnrolled}
                          </span>
                          <span className="text-[#CBD5E1]">/</span>
                          <span
                            className={`font-bold ${
                              isClosed ? 'text-rose-600' : 'text-emerald-700'
                            }`}
                            title="เหลือ"
                          >
                            {course.liveRemaining}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-5 text-right align-top space-y-2">
                        <div>
                          {isClosed ? (
                            <span className="inline-block px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-700 text-[15px] font-bold">
                              ปิดรับ (Closed)
                            </span>
                          ) : (
                            <span className="inline-block px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[15px] font-bold">
                              เปิดลงปกติ
                            </span>
                          )}
                        </div>
                        {!isClosed && (
                          <div>
                            <button
                              type="button"
                              onClick={() => handleToggleCourse(course)}
                              className={`px-3.5 py-1.5 rounded-xl text-[17px] font-bold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                                course.isSelected
                                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                                  : 'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white'
                              }`}
                            >
                              {course.isSelected ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>เลือกแล้ว</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3.5 h-3.5" />
                                  <span>เลือกลงทะเบียน</span>
                                </>
                              )}
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* =====================================================================
          4. FLOATING SELECTED COURSES SUMMARY BAR (Appears when >= 1 course selected)
          ===================================================================== */}
      {selectedCoursesList.length > 0 && (
        <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-3xl bg-[#0F172A]/95 backdrop-blur-md text-white px-5 py-3.5 rounded-2xl shadow-[0_12px_32px_rgba(15,23,42,0.28)] border border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white font-bold flex items-center justify-center shrink-0">
              {selectedCoursesList.length}
            </div>
            <div>
              <div className="text-[20px] font-bold">
                เลือกรายวิชาไว้ {selectedCoursesList.length} วิชา • รวม {totalSelectedCredits} หน่วยกิต
              </div>
              <div className="text-[17px] text-slate-300 truncate max-w-md">
                {selectedCoursesList.map((c) => c.code).join(', ')}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <button
              type="button"
              onClick={() => setIsTrayOpen(true)}
              className="px-4 py-2 rounded-xl bg-white text-[#0F172A] hover:bg-sky-50 font-bold text-[20px] transition-colors cursor-pointer"
            >
              ตรวจสอบและยืนยันลงทะเบียน
            </button>
          </div>
        </div>
      )}

      {/* =====================================================================
          5. COURSE & EXAM DETAIL MODAL (รายละเอียดวิชา + ตารางสอบกลางภาค/ปลายภาค)
          ===================================================================== */}
      {detailCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setDetailCourse(null)}
        >
          <div
            className="bg-white rounded-[24px] border border-[#E2E8F0] max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-gradient-to-r from-[#164E8E] to-[#1D5DA6] text-white px-6 py-5 flex items-start justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/20 text-white font-mono text-[17px] font-bold">
                    {detailCourse.code}
                  </span>
                  <span className="text-[17px] text-sky-100 font-semibold">
                    ภาคเรียนที่ {detailCourse.termLabel} • กลุ่ม {detailCourse.section}
                  </span>
                </div>
                <h3 className="text-[24px] font-bold leading-snug">{detailCourse.nameTh}</h3>
                <div className="text-[17px] text-sky-100 uppercase tracking-wide">
                  {detailCourse.nameEn}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[75vh] overflow-y-auto">
              <div className="space-y-1">
                <div className="text-[17px] font-bold text-[#334155]">คำอธิบายรายวิชา</div>
                <p className="text-[20px] text-[#475569] leading-relaxed">
                  {detailCourse.description}
                </p>
              </div>

              {detailCourse.noteText && (
                <div
                  className={`rounded-xl p-3.5 border flex items-start gap-2.5 text-[20px] ${
                    detailCourse.noteType === 'closed'
                      ? 'bg-rose-50 border-rose-200 text-rose-800'
                      : 'bg-[#F0F7FF] border-[#BFDBFE] text-[#1E40AF]'
                  }`}
                >
                  <Info className="w-4.5 h-4.5 shrink-0 mt-0.5" />
                  <span>{detailCourse.noteText}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
                  <div className="text-[17px] font-bold text-[#64748B] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-[#2563EB]" />
                    <span>วันสอบกลางภาค (Midterm)</span>
                  </div>
                  <div className="text-[20px] font-bold text-[#0F172A]">
                    {detailCourse.midtermExam}
                  </div>
                </div>

                <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-1.5">
                  <div className="text-[17px] font-bold text-[#64748B] flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-emerald-600" />
                    <span>วันสอบปลายภาค (Final Exam)</span>
                  </div>
                  <div className="text-[20px] font-bold text-[#0F172A]">
                    {detailCourse.finalExam}
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-[17px] text-[#64748B]">หน่วยกิต / กลุ่มเรียน</div>
                  <div className="text-[20px] font-bold text-[#0F172A]">
                    {detailCourse.credits} หน่วยกิต • กลุ่มที่ {detailCourse.section}
                  </div>
                </div>
                <div className="flex items-center gap-4 font-mono">
                  <div>
                    <span className="text-[17px] text-[#64748B] font-thai">รับ: </span>
                    <span className="font-bold text-[#0F172A]">{detailCourse.capacity}</span>
                  </div>
                  <div>
                    <span className="text-[17px] text-[#64748B] font-thai">ลง: </span>
                    <span className="font-bold text-[#0F172A]">{detailCourse.liveEnrolled}</span>
                  </div>
                  <div>
                    <span className="text-[17px] text-[#64748B] font-thai">เหลือ: </span>
                    <span className="font-bold text-emerald-700">{detailCourse.liveRemaining}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setDetailCourse(null)}
                className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-[#334155] font-bold text-[20px] cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
              {detailCourse.status === 'open' && (
                <button
                  type="button"
                  onClick={() => {
                    handleToggleCourse(detailCourse);
                    setDetailCourse(null);
                  }}
                  className={`px-5 py-2 rounded-xl text-white font-bold text-[20px] inline-flex items-center gap-1.5 cursor-pointer ${
                    detailCourse.isSelected
                      ? 'bg-rose-600 hover:bg-rose-700'
                      : 'bg-[#1D4ED8] hover:bg-[#1E40AF]'
                  }`}
                >
                  {detailCourse.isSelected ? (
                    <span>นำออกจากรายการที่เลือก</span>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>เลือกลงทะเบียนวิชานี้</span>
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          6. SELECTED COURSES TRAY MODAL (ตะกร้าตรวจสอบวิชาที่เลือกลงทะเบียน)
          ===================================================================== */}
      {isTrayOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-[2px] flex items-center justify-center p-4"
          onClick={() => setIsTrayOpen(false)}
        >
          <div
            className="bg-white rounded-[24px] border border-[#E2E8F0] max-w-2xl w-full overflow-hidden shadow-2xl animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#164E8E] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-5 h-5 text-sky-200" />
                <h3 className="text-[22px] font-bold">
                  รายการวิชาที่เลือกลงทะเบียน ({selectedCoursesList.length} วิชา)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsTrayOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-3 max-h-[65vh] overflow-y-auto">
              {selectedCoursesList.length === 0 ? (
                <div className="py-10 text-center space-y-2">
                  <p className="text-[20px] font-bold text-[#334155]">
                    ยังไม่มีรายวิชาที่เลือกไว้
                  </p>
                  <p className="text-[20px] text-[#64748B]">
                    คลิกปุ่ม &ldquo;+ เลือกลงทะเบียน&rdquo; บนการ์ดรายวิชาที่ต้องการเพื่อเพิ่มเข้าสู่รายการ
                  </p>
                </div>
              ) : (
                selectedCoursesList.map((c) => (
                  <div
                    key={c.id}
                    className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-3"
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-[#1D4ED8] text-[20px]">
                          {c.code}
                        </span>
                        <span className="text-[15px] px-2 py-0.5 rounded bg-white border border-[#E2E8F0] text-[#475569] font-bold">
                          {c.credits} นก. • กลุ่ม {c.section}
                        </span>
                      </div>
                      <div className="font-bold text-[#0F172A] text-[20px] truncate">
                        {c.nameTh}
                      </div>
                      <div className="text-[17px] text-[#64748B]">
                        {c.meetings.length > 0
                          ? c.meetings.map((m) => `${m.dayCode} ${m.time} (${m.room})`).join(', ')
                          : 'ไม่ระบุวันเวลาเรียน'}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleCourse(c)}
                      title="นำวิชานี้ออก"
                      className="p-2 rounded-xl hover:bg-rose-50 text-rose-600 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-4.5 h-4.5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[20px] font-bold text-[#1E293B]">
                รวมหน่วยกิตที่เลือก:{' '}
                <span className="text-[#1D4ED8]">{totalSelectedCredits} หน่วยกิต</span>
              </div>
              <div className="flex items-center gap-2 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() => setIsTrayOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white border border-[#E2E8F0] text-[#334155] font-bold text-[20px] cursor-pointer"
                >
                  เลือกวิชาเพิ่ม
                </button>
                {selectedCoursesList.length > 0 && (
                  <button
                    type="button"
                    onClick={handleConfirmRegistration}
                    className="px-5 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-[20px] cursor-pointer shadow-2xs"
                  >
                    ยืนยันการลงทะเบียนเรียน
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
