import React, { useState, useEffect, useMemo, useRef } from 'react';
import AdminCourses from './AdminCourses';
import AdminModules from './AdminModules';
import AdminLearningCard from './AdminLearningCard';
import AdminRegistration from './AdminRegistration';
import AdminEmployeeCertify from './AdminEmployeeCertify';
import AdminTrainingStatus from './AdminTrainingStatus';
import AdminGrades from './AdminGrades';
import tblLogo from '../assets/tbl-logo.png';
import tblRegLogo from '../assets/tbl-reg-logo.png';
import {
  Layers,
  LayoutDashboard,
  Database,
  Users,
  BookOpen,
  CalendarDays,
  Newspaper,
  GraduationCap,
  ClipboardCheck,
  Award,
  CheckCircle2,
  Briefcase,
  IdCard,
  BadgeCheck,
  Bell,
  BarChart3,
  FileSpreadsheet,
  ShieldCheck,
  History,
  FileText,
  Settings,
  LogOut,
  Search,
  Printer,
  Plus,
  Clock,
  Calendar,
  ChevronLeft,
  ChevronDown,
  ChevronRight,
  Filter,
  Check,
  X,
  XCircle,
  RotateCcw,
  Edit3,
  Trash2,
  ExternalLink,
  Download,
  AlertCircle,
  Sparkles,
  Info,
  MapPin,
  Building2,
  Eye,
  FileUp,
  FileX,
  HelpCircle,
  Maximize2,
  Minimize2,
  Menu,
  SlidersHorizontal,
  Home,
  CheckCircle,
  Flame,
  ArrowRight,
  Sun,
  Moon,
  Coffee,
  User,
  Camera,
  Upload,
  Lock,
  Link2,
  CalendarRange,
  Columns,
  Grid3X3,
  Table
} from 'lucide-react';

// Available Course Catalog for Dropdowns
const COURSE_CATALOG = [
  { code: 'DT-301', name: 'ทันตกรรมหัตถการพื้นฐาน', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'DT-302', name: 'ปฏิบัติการทันตกรรมประดิษฐ์บูรณาการ', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'DT-412', name: 'ทันตกรรมประดิษฐ์ขั้นสูง', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'IT-204', name: 'การวิเคราะห์และออกแบบระบบ', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'SC-101', name: 'เคมีทั่วไป 1', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'CP-212', name: 'การเขียนโปรแกรมเชิงวัตถุ', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'BA-108', name: 'การจัดการธุรกิจและนวัตกรรม', category: 'บริหารธุรกิจ & Logistics' },
  { code: 'BA-390', name: 'สัมมนาการบริหารและกลยุทธ์องค์กร', category: 'บริหารธุรกิจ & Logistics' },
  { code: 'CP-215', name: 'โครงสร้างข้อมูลและอัลกอริทึม', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'CP-320', name: 'ระบบจัดการฐานข้อมูล', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'LG-101', name: 'การจัดการโลจิสติกส์และห่วงโซ่อุปทาน', category: 'บริหารธุรกิจ & Logistics' },
  { code: 'DT-205', name: 'ชีววิทยาช่องปากเบื้องต้น', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'CP-401', name: 'ปัญญาประดิษฐ์และวิทยาการข้อมูล', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'DRV-101', name: 'วิชาจิตสำนึกความปลอดภัย มารยาท และจิตวิทยาการบริการ', category: 'การขนส่งและความปลอดภัย' },
  { code: 'LOG-201', name: 'วิชาการจัดการสินค้าและความปลอดภัยในการขนส่ง', category: 'บริหารธุรกิจ & Logistics' },
  { code: 'MEC-202', name: 'วิชาความรู้เบื้องต้นเกี่ยวกับเครื่องยนต์และการบำรุงรักษารถ', category: 'ยานยนต์และเครื่องยนต์' },
  { code: 'DRV-203', name: 'วิชาการขับขี่เชิงป้องกันอุบัติเหตุ', category: 'การขนส่งและความปลอดภัย' },
  { code: 'LAW-104', name: 'วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก', category: 'กฎหมายและการขนส่ง' }
];

// Available Instructors List
const INSTRUCTORS_LIST = [
  'ดร.A123',
  'ดร. A256',
  'อ.A035',
  'ผู้สอน A01',
  'ดร.A369',
  'ดร.A265',
  'ผู้สอน A02',
  'อ.A025',
  'ดร.สมชาย ใจดี',
  'ผศ.ดร.วิภาดา รัตนกุล'
];

// Available Classrooms & Labs List
const ROOMS_LIST = [
  'DT-LAB 1',
  'DT-LAB 2',
  'IT-302',
  'IT-401',
  'SC-LAB 1',
  'COM-LAB 2',
  'COM-LAB 4',
  'BA-105',
  'AUD-101'
];

// Available times from 00:00 (Midnight / เที่ยงคืน) to 24:00 in 15-minute intervals
const TIME_OPTIONS = [
  '00:00', '00:15', '00:30', '00:45',
  '01:00', '01:15', '01:30', '01:45',
  '02:00', '02:15', '02:30', '02:45',
  '03:00', '03:15', '03:30', '03:45',
  '04:00', '04:15', '04:30', '04:45',
  '05:00', '05:15', '05:30', '05:45',
  '06:00', '06:15', '06:30', '06:45',
  '07:00', '07:15', '07:30', '07:45',
  '08:00', '08:15', '08:30', '08:45',
  '09:00', '09:15', '09:30', '09:45',
  '10:00', '10:15', '10:30', '10:45',
  '11:00', '11:15', '11:30', '11:45',
  '12:00', '12:15', '12:30', '12:45',
  '13:00', '13:15', '13:30', '13:45',
  '14:00', '14:15', '14:30', '14:45',
  '15:00', '15:15', '15:30', '15:45',
  '16:00', '16:15', '16:30', '16:45',
  '17:00', '17:15', '17:30', '17:45',
  '18:00', '18:15', '18:30', '18:45',
  '19:00', '19:15', '19:30', '19:45',
  '20:00', '20:15', '20:30', '20:45',
  '21:00', '21:15', '21:30', '21:45',
  '22:00', '22:15', '22:30', '22:45',
  '23:00', '23:15', '23:30', '23:45',
  '24:00'
];

// Available times for clean selection (every 30 mins from 07:00 to 21:00)
const POPULAR_TIME_SLOTS = [
  '07:00', '07:30', '08:00', '08:30', '09:00', '09:30',
  '10:00', '10:30', '11:00', '11:30', '12:00', '12:30',
  '13:00', '13:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
  '19:00', '19:30', '20:00', '20:30', '21:00'
];

function calculateDurationText(start, end) {
  if (!start || !end) return '';
  const [sH, sM] = start.split(':').map(Number);
  const [eH, eM] = end.split(':').map(Number);
  if (isNaN(sH) || isNaN(eH)) return '';
  const totalMin = (eH * 60 + (eM || 0)) - (sH * 60 + (sM || 0));
  if (totalMin <= 0) return '';
  const hours = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  if (hours > 0 && mins > 0) return `${hours} ชม. ${mins} นาที`;
  if (hours > 0) return `${hours} ชม.`;
  return `${mins} นาที`;
}

function TimeRangeSelector({ startTime, endTime, onStartChange, onEndChange, value, onChange }) {
  const [startOpen, setStartOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);
  const containerRef = useRef(null);
  const startListRef = useRef(null);
  const endListRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setStartOpen(false);
        setEndOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Determine effective start and end times
  let curStart = startTime;
  let curEnd = endTime;
  if (!curStart || !curEnd) {
    const clean = (value || '08:30–12:00').replace(' น.', '').replace(/\s+/g, '');
    const parts = clean.split(/[–-]/);
    if (!curStart) curStart = parts[0] || '08:30';
    if (!curEnd) curEnd = parts[1] || '12:00';
  }

  // Scroll active item into view when dropdown opens
  useEffect(() => {
    if (startOpen && startListRef.current) {
      const selected = startListRef.current.querySelector('[data-selected="true"]');
      if (selected) {
        selected.scrollIntoView({ block: 'center' });
      }
    }
  }, [startOpen]);

  useEffect(() => {
    if (endOpen && endListRef.current) {
      const selected = endListRef.current.querySelector('[data-selected="true"]');
      if (selected) {
        selected.scrollIntoView({ block: 'center' });
      }
    }
  }, [endOpen]);

  const handleSelectStart = (t) => {
    setStartOpen(false);
    if (onStartChange) onStartChange(t);
    if (onChange) {
      if (t >= curEnd) {
        const idx = TIME_OPTIONS.indexOf(t);
        const nextEnd = TIME_OPTIONS[Math.min(TIME_OPTIONS.length - 1, idx + 4)] || '12:00';
        onChange(`${t}–${nextEnd}`);
      } else {
        onChange(`${t}–${curEnd}`);
      }
    }
  };

  const handleSelectEnd = (t) => {
    setEndOpen(false);
    if (onEndChange) onEndChange(t);
    if (onChange) onChange(`${curStart}–${t}`);
  };

  return (
    <div className="space-y-1 font-thai" ref={containerRef}>
      <div className="flex items-center gap-2">
        {/* Start Time Selector */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => { setStartOpen(!startOpen); setEndOpen(false); }}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[17px] font-semibold border transition-all cursor-pointer shadow-2xs ${
              startOpen
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm ring-2 ring-blue-500/20'
                : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200/80 hover:border-slate-300'
            }`}
          >
            <span>{curStart}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${startOpen ? 'rotate-180 text-white' : 'text-slate-400'}`} />
          </button>

          {startOpen && (
            <div
              ref={startListRef}
              className="absolute left-0 top-full mt-1.5 w-full max-h-56 overflow-y-auto bg-white rounded-xl shadow-xl border border-slate-200 z-50 py-1 divide-y divide-slate-100 custom-scrollbar"
            >
              {TIME_OPTIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  data-selected={curStart === t}
                  onClick={() => handleSelectStart(t)}
                  className={`w-full text-left px-4 py-2 text-[16px] font-medium transition-colors cursor-pointer flex items-center justify-between ${
                    curStart === t
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                >
                  <span>{t} น.</span>
                  {curStart === t && <Check className="w-4 h-4 text-blue-600" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Dash Separator */}
        <span className="text-slate-400 font-bold text-[18px] px-1">–</span>

        {/* End Time Selector */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => { setEndOpen(!endOpen); setStartOpen(false); }}
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[17px] font-semibold border transition-all cursor-pointer shadow-2xs ${
              endOpen
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm ring-2 ring-blue-500/20'
                : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200/80 hover:border-slate-300'
            }`}
          >
            <span>{curEnd}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${endOpen ? 'rotate-180 text-white' : 'text-slate-400'}`} />
          </button>

          {endOpen && (
            <div
              ref={endListRef}
              className="absolute left-0 top-full mt-1.5 w-full max-h-56 overflow-y-auto bg-white rounded-xl shadow-xl border border-slate-200 z-50 py-1 divide-y divide-slate-100 custom-scrollbar"
            >
              {TIME_OPTIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  data-selected={curEnd === t}
                  onClick={() => handleSelectEnd(t)}
                  className={`w-full text-left px-4 py-2 text-[16px] font-medium transition-colors cursor-pointer flex items-center justify-between ${
                    curEnd === t
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                >
                  <span>{t} น.</span>
                  {curEnd === t && <Check className="w-4 h-4 text-blue-600" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// Alias for backwards compatibility
const ModernTimeRangePicker = TimeRangeSelector;

// Thai Calendar Localization & Header Names
const THAI_MONTH_NAMES = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];
const THAI_MONTHS_FULL = THAI_MONTH_NAMES;
const THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
];

const CALENDAR_DAYS_HEADER = [
  { name: 'อาทิตย์', en: 'Sunday', short: 'อา.', dayIndex: 0 },
  { name: 'จันทร์', en: 'Monday', short: 'จ.', dayIndex: 1 },
  { name: 'อังคาร', en: 'Tuesday', short: 'อ.', dayIndex: 2 },
  { name: 'พุธ', en: 'Wednesday', short: 'พ.', dayIndex: 3 },
  { name: 'พฤหัส', en: 'Thursday', short: 'พฤ.', dayIndex: 4 },
  { name: 'ศุกร์', en: 'Friday', short: 'ศ.', dayIndex: 5 },
  { name: 'เสาร์', en: 'Saturday', short: 'ส.', dayIndex: 6 }
];

const THAI_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];

function parseDateSafe(input) {
  if (!input) return null;
  if (input instanceof Date) {
    return isNaN(input.getTime()) ? null : input;
  }
  if (typeof input === 'string') {
    const match = input.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (match) {
      const y = parseInt(match[1], 10);
      const m = parseInt(match[2], 10) - 1;
      const d = parseInt(match[3], 10);
      return new Date(y, m, d);
    }
    const d = new Date(input);
    return isNaN(d.getTime()) ? null : d;
  }
  return null;
}

function getThaiDayFromDateStr(dateStr) {
  if (!dateStr) return 'จันทร์';
  const d = parseDateSafe(dateStr);
  if (!d) return 'จันทร์';
  return THAI_DAYS[d.getDay()] || 'จันทร์';
}

function formatThaiDate(dateInput) {
  if (!dateInput) return '';
  const d = parseDateSafe(dateInput);
  if (!d) return String(dateInput);
  const day = d.getDate();
  const month = THAI_MONTH_NAMES[d.getMonth()] || '';
  const year = d.getFullYear() + 543;
  return `${day} ${month} ${year}`;
}

function formatThaiDateWithDay(dateInput) {
  if (!dateInput) return '';
  const d = parseDateSafe(dateInput);
  if (!d) return String(dateInput);
  const dayName = THAI_DAYS[d.getDay()] || '';
  const day = d.getDate();
  const month = THAI_MONTH_NAMES[d.getMonth()] || '';
  const year = d.getFullYear() + 543;
  return `วัน${dayName}ที่ ${day} ${month} ${year}`;
}

// Special Calendar Activities & Institutional Events (November 2569 / 2026)
const CALENDAR_SPECIAL_EVENTS = [
  {
    id: 'EVT-01',
    date: '2026-11-08',
    day: 'อาทิตย์',
    dayNum: 8,
    code: 'TR-101',
    name: 'อบรมการใช้งานปฏิทิน',
    time: '08:30–12:00 น.',
    startTime: '08:30',
    endTime: '12:00',
    instructor: 'ฝ่ายพัฒนาระบบ TBL',
    room: 'ห้องประชุม Online',
    sec: 'รุ่นที่ 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    status: 'scheduled',
    capacity: 60,
    enrolled: 54
  },
  {
    id: 'EVT-02',
    date: '2026-11-02',
    day: 'จันทร์',
    dayNum: 2,
    code: 'MT-01',
    name: 'ประชุมจัดทำแผนปฏิบัติการประจำปี',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    instructor: 'คณะผู้บริหาร TBL',
    room: 'ห้องประชุมใหญ่ ชั้น 4',
    sec: 'รุ่นบริหาร',
    category: 'บริหารธุรกิจ & Logistics',
    status: 'scheduled',
    capacity: 35,
    enrolled: 30
  },
  {
    id: 'EVT-03',
    date: '2026-11-04',
    day: 'พุธ',
    dayNum: 4,
    code: 'RP-01',
    name: 'ส่งรายงานผลการเรียนกลางภาค',
    time: '08:30–16:30 น.',
    startTime: '08:30',
    endTime: '16:30',
    instructor: 'ฝ่ายงานทะเบียน',
    room: 'ห้องทะเบียนกลาง',
    sec: 'ส่วนกลาง',
    category: 'เทคโนโลยีสารสนเทศ IT',
    status: 'scheduled',
    capacity: 100,
    enrolled: 100
  },
  {
    id: 'EVT-04',
    date: '2026-11-09',
    day: 'จันทร์',
    dayNum: 9,
    code: 'HL-01',
    name: 'ตรวจสุขภาพนักเรียนประจำปี',
    time: '08:30–12:00 น.',
    startTime: '08:30',
    endTime: '12:00',
    instructor: 'ทีมแพทย์และพยาบาล',
    room: 'หอประชุมใหญ่',
    sec: 'กลุ่ม A',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    status: 'scheduled',
    capacity: 150,
    enrolled: 142
  },
  {
    id: 'EVT-05',
    date: '2026-11-09',
    day: 'จันทร์',
    dayNum: 9,
    code: 'MT-02',
    name: 'ประชุมประจำเดือนครูและบุคลากร',
    time: '15:30–17:00 น.',
    startTime: '15:30',
    endTime: '17:00',
    instructor: 'ผู้อำนวยการ',
    room: 'ห้องประชุม 1',
    sec: 'รอบบ่าย',
    category: 'บริหารธุรกิจ & Logistics',
    status: 'scheduled',
    capacity: 50,
    enrolled: 48
  },
  {
    id: 'EVT-06',
    date: '2026-11-11',
    day: 'พุธ',
    dayNum: 11,
    code: 'TR-102',
    name: 'อบรมครูด้านการวัดและประเมินผล',
    time: '08:30–12:00 น.',
    startTime: '08:30',
    endTime: '12:00',
    instructor: 'ดร.A123',
    room: 'ห้อง IT-302',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    status: 'scheduled',
    capacity: 40,
    enrolled: 38
  },
  {
    id: 'EVT-07',
    date: '2026-11-16',
    day: 'จันทร์',
    dayNum: 16,
    code: 'MT-03',
    name: 'ประชุมคณะกรรมการจัดซื้อจัดจ้าง',
    time: '10:00–12:00 น.',
    startTime: '10:00',
    endTime: '12:00',
    instructor: 'หัวหน้างานพัสดุ',
    room: 'ห้องประชุม 2',
    sec: 'Sec 1',
    category: 'บริหารธุรกิจ & Logistics',
    status: 'scheduled',
    capacity: 20,
    enrolled: 18
  },
  {
    id: 'EVT-08',
    date: '2026-11-18',
    day: 'พุธ',
    dayNum: 18,
    code: 'SM-01',
    name: 'ผู้อำนวยการเข้าร่วมสัมมนาวิชาการระดับเขตพื้นที่',
    time: '08:30–16:30 น.',
    startTime: '08:30',
    endTime: '16:30',
    instructor: 'ผู้อำนวยการ',
    room: 'เขตพื้นที่การศึกษา',
    sec: 'Sec 1',
    category: 'สัมมนาวิชาการ',
    status: 'scheduled',
    capacity: 10,
    enrolled: 5
  },
  {
    id: 'EVT-09',
    date: '2026-11-28',
    day: 'เสาร์',
    dayNum: 28,
    code: 'MT-04',
    name: 'ประชุมเครือข่ายผู้ปกครองระดับชั้น',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    instructor: 'งานกิจการนักเรียน',
    room: 'หอประชุม 2',
    sec: 'Sec 1',
    category: 'บริหารธุรกิจ & Logistics',
    status: 'scheduled',
    capacity: 120,
    enrolled: 110
  },
  {
    id: 'EVT-10',
    date: '2026-11-30',
    day: 'จันทร์',
    dayNum: 30,
    code: 'AC-01',
    name: 'กิจกรรมจิตอาสาพัฒนาโรงเรียน',
    time: '07:30–12:00 น.',
    startTime: '07:30',
    endTime: '12:00',
    instructor: 'ฝ่ายกิจกรรมองค์กร',
    room: 'ลานกิจกรรม TBL',
    sec: 'รวมทุกกลุ่ม',
    category: 'กิจกรรมองค์กร',
    status: 'scheduled',
    capacity: 200,
    enrolled: 185
  },
  {
    id: 'EVT-11',
    date: '2026-12-07',
    day: 'จันทร์',
    dayNum: 7,
    code: 'EV-01',
    name: 'ประเมินผลการปฏิบัติงานพนักงาน',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    instructor: 'คณะกรรมการประเมิน',
    room: 'ห้องประชุม 1',
    sec: 'รอบที่ 2',
    category: 'บริหารธุรกิจ & Logistics',
    status: 'scheduled',
    capacity: 40,
    enrolled: 35
  },
  {
    id: 'EVT-12',
    date: '2026-12-07',
    day: 'จันทร์',
    dayNum: 7,
    code: 'VS-01',
    name: 'เยี่ยมบ้านนักเรียน',
    time: '13:00–16:30 น.',
    startTime: '13:00',
    endTime: '16:30',
    instructor: 'ครูประจำชั้น',
    room: 'นอกสถานที่',
    sec: 'Sec 1',
    category: 'กิจกรรมองค์กร',
    status: 'scheduled',
    capacity: 25,
    enrolled: 22
  }
];

// Comprehensive Initial Schedule with Morning, Midday-to-Afternoon, and Evening Classes (หลัง 17:00 น.)
const INITIAL_SCHEDULE = [
  // -------------------------------------------------------------
  // MONDAY: Includes class starting at midday (12:00) through afternoon!
  // -------------------------------------------------------------
  {
    id: 'SCH-01',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    timeSlot: 'morning', // 09:00 - 12:00
    code: 'DT-301',
    name: 'ทันตกรรมหัตถการพื้นฐาน',
    sec: 'Sec 1',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: 'ดร.A123',
    room: 'ห้อง DT-LAB 2',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: true,
    slideUrl: 'DT301-Lec01-Intro.pdf',
    status: 'scheduled',
    capacity: 45,
    enrolled: 42
  },
  {
    id: 'SCH-01B',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    timeSlot: 'afternoon', // คาบเริ่มเที่ยง (12:00) ไปจนถึงบ่ายแก่/เย็น!
    code: 'DT-302',
    name: 'ปฏิบัติการทันตกรรมประดิษฐ์บูรณาการ',
    sec: 'Sec 1',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: 'ดร.A123',
    room: 'ห้อง DT-LAB 2',
    time: '12:00–16:30 น.',
    startTime: '12:00',
    endTime: '16:30',
    isMiddaySpan: true, // Special indicator: starts at lunch through late afternoon
    hasSlides: true,
    slideUrl: 'DT302-IntegratedClinicalLab.pdf',
    status: 'scheduled',
    capacity: 35,
    enrolled: 34
  },
  {
    id: 'EMPTY-01C',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    timeSlot: 'evening',
    isEmpty: true,
    emptyNote: 'ไม่มีคาบเรียนนอกเวลา (ช่วงค่ำ)'
  },

  // -------------------------------------------------------------
  // TUESDAY: Includes Evening Class (17:00 - 20:00 น. / 5 โมงเย็นถึง 2 ทุ่ม!)
  // -------------------------------------------------------------
  {
    id: 'SCH-02',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    timeSlot: 'morning',
    code: 'DT-412',
    name: 'ทันตกรรมประดิษฐ์ขั้นสูง',
    sec: 'Sec 1',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: 'ดร. A256',
    room: 'ห้อง DT-LAB 1',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: false,
    status: 'scheduled',
    capacity: 40,
    enrolled: 38
  },
  {
    id: 'SCH-03',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    timeSlot: 'afternoon',
    code: 'IT-204',
    name: 'การวิเคราะห์และออกแบบระบบ',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'อ.A035',
    room: 'ห้อง IT-302',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: true,
    slideUrl: 'IT204-SystemAnalysis-Ch3.pdf',
    status: 'scheduled',
    capacity: 60,
    enrolled: 56
  },
  {
    id: 'SCH-03C',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    timeSlot: 'evening', // 17:00 - 20:00 น. (5 โมงเย็นถึง 2 ทุ่ม)
    code: 'CP-401',
    name: 'ปัญญาประดิษฐ์และวิทยาการข้อมูล',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'ดร.A369',
    room: 'ห้อง COM-LAB 4',
    time: '17:00–20:00 น.',
    startTime: '17:00',
    endTime: '20:00',
    isEvening: true, // Special indicator: Evening session (หลัง 17:00 น.)
    hasSlides: true,
    slideUrl: 'CP401-AI-DeepLearning.pdf',
    status: 'scheduled',
    capacity: 45,
    enrolled: 41
  },

  // -------------------------------------------------------------
  // WEDNESDAY
  // -------------------------------------------------------------
  {
    id: 'EMPTY-02',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'morning',
    isEmpty: true,
    emptyNote: 'ช่วงเตรียมงานภาคปฏิบัติ'
  },
  {
    id: 'SCH-04',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'afternoon',
    code: 'SC-101',
    name: 'เคมีทั่วไป 1',
    sec: 'Sec 2',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: 'ผู้สอน A01',
    room: 'ห้อง SC-LAB 1',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: false,
    status: 'scheduled',
    capacity: 50,
    enrolled: 47
  },
  {
    id: 'EMPTY-02C',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'evening',
    isEmpty: true,
    emptyNote: 'ไม่มีคาบเรียนนอกเวลา (ช่วงค่ำ)'
  },

  // -------------------------------------------------------------
  // THURSDAY: Includes Evening Seminar (17:30 - 20:30 น.)
  // -------------------------------------------------------------
  {
    id: 'SCH-05',
    day: 'พฤหัส',
    dayEn: 'Thursday',
    dayIndex: 4,
    timeSlot: 'morning',
    code: 'CP-212',
    name: 'การเขียนโปรแกรมเชิงวัตถุ',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'ดร.A369',
    room: 'ห้อง COM-LAB 4',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: true,
    slideUrl: 'CP212-OOP-DesignPatterns.pdf',
    status: 'scheduled',
    capacity: 50,
    enrolled: 49
  },
  {
    id: 'SCH-06',
    day: 'พฤหัส',
    dayEn: 'Thursday',
    dayIndex: 4,
    timeSlot: 'afternoon',
    code: 'BA-108',
    name: 'การจัดการธุรกิจและนวัตกรรม',
    sec: 'Sec 1',
    category: 'บริหารธุรกิจ & Logistics',
    instructor: 'ดร.A265',
    room: 'ห้อง BA-105',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: false,
    status: 'scheduled',
    capacity: 70,
    enrolled: 64
  },
  {
    id: 'SCH-06C',
    day: 'พฤหัส',
    dayEn: 'Thursday',
    dayIndex: 4,
    timeSlot: 'evening', // สัมมนาภาคค่ำ 17:30 - 20:30 น.
    code: 'BA-390',
    name: 'สัมมนาการบริหารและกลยุทธ์องค์กร',
    sec: 'Sec 1',
    category: 'บริหารธุรกิจ & Logistics',
    instructor: 'ดร.A265',
    room: 'ห้อง BA-105',
    time: '17:30–20:30 น.',
    startTime: '17:30',
    endTime: '20:30',
    isEvening: true,
    hasSlides: true,
    slideUrl: 'BA390-ExecutiveStrategy.pdf',
    status: 'scheduled',
    capacity: 40,
    enrolled: 38
  },

  // -------------------------------------------------------------
  // FRIDAY
  // -------------------------------------------------------------
  {
    id: 'SCH-07',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    timeSlot: 'morning',
    code: 'CP-215',
    name: 'โครงสร้างข้อมูลและอัลกอริทึม',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'ผู้สอน A02',
    room: 'ห้อง IT-401',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: true,
    slideUrl: 'CP215-DataStructures-Tree-Graph.pdf',
    status: 'scheduled',
    capacity: 55,
    enrolled: 52
  },
  {
    id: 'SCH-08',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    timeSlot: 'afternoon',
    code: 'CP-320',
    name: 'ระบบจัดการฐานข้อมูล',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'อ.A025',
    room: 'ห้อง COM-LAB 2',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: false,
    status: 'cancelled',
    capacity: 55,
    enrolled: 51,
    cancelReason: 'ยกเลิกการสอน'
  },
  {
    id: 'EMPTY-04C',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    timeSlot: 'evening',
    isEmpty: true,
    emptyNote: 'ไม่มีคาบเรียนนอกเวลา (ช่วงค่ำ)'
  }
];

// Mock Exam Schedule Data for the "ตารางสอบ" Tab
const INITIAL_EXAMS = [
  {
    id: 'EXAM-01',
    date: '22 พ.ย. 2569',
    isoDate: '2026-11-22',
    day: 'อาทิตย์',
    time: '09:00 - 12:00 น.',
    type: 'สอบปลายภาค (Final Examination)',
    code: 'LAW-104',
    name: 'วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก',
    room: 'ห้องสอบ DT-HALL 1 (ชั้น 2)',
    seats: '45 ที่นั่ง (แถว A1-D10)',
    proctor: 'ดร.ปกรณ์ เก่งสุดยอด, อ.ณภัทร สุขใจ',
    status: 'ready'
  },
  {
    id: 'EXAM-02',
    date: '23 พ.ย. 2569',
    isoDate: '2026-11-23',
    day: 'จันทร์',
    time: '09:00 - 12:00 น.',
    type: 'สอบปลายภาค (Final Examination)',
    code: 'DRV-101',
    name: 'วิชาจิตสำนึกความปลอดภัย มารยาท และจิตวิทยาการบริการ',
    room: 'ห้องสอบ IT-302 (อาคารวิทยบริการ)',
    seats: '50 ที่นั่ง (แถว A1-E10)',
    proctor: 'คุณศิริพร เก่งสุด, อ.A035',
    status: 'ready'
  },
  {
    id: 'EXAM-03',
    date: '23 พ.ย. 2569',
    isoDate: '2026-11-23',
    day: 'จันทร์',
    time: '13:00 - 16:00 น.',
    type: 'สอบปลายภาค (Final Examination)',
    code: 'LOG-201',
    name: 'วิชาการจัดการสินค้าและความปลอดภัยในการขนส่ง',
    room: 'ห้องสอบ IT-302 (อาคารวิทยบริการ)',
    seats: '50 ที่นั่ง (แถว A1-E10)',
    proctor: 'ผู้ช่วยศาสตราจารย์ วิภาดา, นายธนกฤต ชัยมงคล',
    status: 'ready'
  },
  {
    id: 'EXAM-04',
    date: '24 พ.ย. 2569',
    isoDate: '2026-11-24',
    day: 'อังคาร',
    time: '09:00 - 12:00 น.',
    type: 'สอบปลายภาค (Final Examination)',
    code: 'MEC-202',
    name: 'วิชาความรู้เบื้องต้นเกี่ยวกับเครื่องยนต์และการบำรุงรักษารถ',
    room: 'ห้อง DT-LAB 2 (อาคารปฏิบัติการช่าง)',
    seats: '40 ที่นั่ง (แถว A1-D10)',
    proctor: 'คุณธนกร ยอดสุด, วิศวกรชำนาญการ',
    status: 'ready'
  },
  {
    id: 'EXAM-05',
    date: '25 พ.ย. 2569',
    isoDate: '2026-11-25',
    day: 'พุธ',
    time: '09:00 - 12:00 น.',
    type: 'สอบปฏิบัติการ (Practical Assessment)',
    code: 'DRV-203',
    name: 'วิชาการขับขี่เชิงป้องกันอุบัติเหตุ',
    room: 'ห้องปฏิบัติการ COM-LAB 4 & ลานฝึกขับขี่',
    seats: '35 ที่นั่ง (ชุดทดสอบ 01-35)',
    proctor: 'ดร.A369, ครูฝึกขับขี่ชำนาญการ',
    status: 'ready'
  }
];

// Mock Employee Master Data for Enterprise Data Table
const INITIAL_EMPLOYEES = [
  { id: 'EMP00123', name: 'นายอัครเดช รัตนวุฒิ', dept: 'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT', position: 'Senior Systems Analyst', email: 'akkaradech.r@tbl.co.th', phone: '02-793-4123', status: 'active', joined: '15 ม.ค. 2562' },
  { id: 'EMP00145', name: 'นางสาวกนกพร วารีศรี', dept: 'ฝ่ายการเงินและบัญชีกลาง', position: 'Accounting Supervisor', email: 'kanokporn.w@tbl.co.th', phone: '02-793-4145', status: 'active', joined: '01 มี.ค. 2563' },
  { id: 'EMP00178', name: 'นายเกียรติศักดิ์ พงษ์ศิริ', dept: 'ฝ่ายคลังสินค้าและโลจิสติกส์', position: 'Fleet Operations Manager', email: 'kiattisak.p@tbl.co.th', phone: '02-793-4178', status: 'active', joined: '10 ส.ค. 2561' },
  { id: 'EMP00210', name: 'นางสาวพิมลวรรณ สุขเกษม', dept: 'ฝ่ายทรัพยากรบุคคล HR', position: 'Talent Acquisition Officer', email: 'pimonwan.s@tbl.co.th', phone: '02-793-4210', status: 'active', joined: '20 พ.ย. 2564' },
  { id: 'EMP00255', name: 'นายธนกฤต ชัยมงคล', dept: 'ฝ่ายซ่อมบำรุงและวิศวกรรม', position: 'Lead Logistics Engineer', email: 'thanakrit.c@tbl.co.th', phone: '02-793-4255', status: 'active', joined: '05 พ.ค. 2560' },
  { id: 'EMP00289', name: 'นางสาวณิชากานต์ พลอยงาม', dept: 'ฝ่ายพัฒนาบุคลากรและการฝึกอบรม', position: 'Training Coordinator', email: 'nichakan.p@tbl.co.th', phone: '02-793-4289', status: 'on-leave', joined: '12 ก.พ. 2565' }
];

// Mock Course Catalog Master Data for Enterprise Data Table
const INITIAL_COURSE_CATALOG_FULL = [
  { code: 'DT-301', name: 'ทันตกรรมหัตถการพื้นฐาน', credits: 3, dept: 'คณะทันตแพทยศาสตร์ / วิทยาศาสตร์สุขภาพ', type: 'วิชาบังคับ', lead: 'ดร.A123', status: 'active' },
  { code: 'DT-302', name: 'ปฏิบัติการทันตกรรมประดิษฐ์บูรณาการ', credits: 4, dept: 'คณะทันตแพทยศาสตร์ / วิทยาศาสตร์สุขภาพ', type: 'วิชาปฏิบัติการ', lead: 'ดร.A123', status: 'active' },
  { code: 'DT-412', name: 'ทันตกรรมประดิษฐ์ขั้นสูง', credits: 3, dept: 'คณะทันตแพทยศาสตร์ / วิทยาศาสตร์สุขภาพ', type: 'วิชาเอกเลือก', lead: 'ดร. A256', status: 'active' },
  { code: 'IT-204', name: 'การวิเคราะห์และออกแบบระบบ', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'อ.A035', status: 'active' },
  { code: 'SC-101', name: 'เคมีทั่วไป 1', credits: 3, dept: 'ภาควิชาวิทยาศาสตร์พื้นฐาน', type: 'วิชาพื้นฐาน', lead: 'ผู้สอน A01', status: 'active' },
  { code: 'CP-212', name: 'การเขียนโปรแกรมเชิงวัตถุ', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'ดร.A369', status: 'active' },
  { code: 'BA-108', name: 'การจัดการธุรกิจและนวัตกรรม', credits: 3, dept: 'สำนักบริหารธุรกิจ & โลจิสติกส์', type: 'วิชาแกน', lead: 'ดร.A265', status: 'active' },
  { code: 'BA-390', name: 'สัมมนาการบริหารและกลยุทธ์องค์กร', credits: 2, dept: 'สำนักบริหารธุรกิจ & โลจิสติกส์', type: 'สัมมนาวิชาการ', lead: 'ผศ.ดร.วิภาดา', status: 'active' },
  { code: 'CP-215', name: 'โครงสร้างข้อมูลและอัลกอริทึม', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'ผู้สอน A02', status: 'active' },
  { code: 'CP-320', name: 'ระบบจัดการฐานข้อมูล', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'อ.A025', status: 'active' },
  { code: 'CP-401', name: 'ปัญญาประดิษฐ์และวิทยาการข้อมูล', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาเอกเลือก', lead: 'ดร.A369', status: 'active' }
];

export default function AdminSchedule({ onLogout, currentUser, initialMenu, onNavigateToEmployee }) {
  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('classes'); // 'all' (ตารางเรียน/สอบ), 'classes' (ตารางเรียน), 'exams' (ตารางสอบ)
  const [selectedYear, setSelectedYear] = useState('2568');
  const [selectedTerm, setSelectedTerm] = useState('1');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activeMenu, setActiveMenu] = useState(initialMenu || 'manage-schedule'); // matches 'จัดการวิชาที่เปิดสอน / สอบ'
  const [semester, setSemester] = useState('ภาค 1/2568');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Accordion state for collapsible main categories
  const [expandedSections, setExpandedSections] = useState({
    data: true, // Default open for 'จัดการข้อมูล' because current active page is 'จัดการตารางเรียน'
    learning: false,
    notifications: false,
    system: false
  });

  const toggleSection = (sectionKey) => {
    if (sidebarCollapsed) {
      setSidebarCollapsed(false);
    }
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };
  
  // Data States
  const [schedules, setSchedules] = useState(INITIAL_SCHEDULE);
  const [exams, setExams] = useState(INITIAL_EXAMS);
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [courseCatalogFull, setCourseCatalogFull] = useState(INITIAL_COURSE_CATALOG_FULL);
  const [toastMessage, setToastMessage] = useState(null);

  // Toast Helper
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Helper for room formatting
  const cleanRoom = (roomStr) => {
    if (!roomStr) return '';
    return roomStr.replace(/^ห้อง\s*/, '').trim();
  };

  // View Modes & Filters (Enterprise UX Controls)
  // 'periods-full' = 3 ช่วงเวลา: เช้า (08:30–12:00) | บ่าย (13:00–16:30) | ค่ำ (17:00–20:30)
  // 'periods-day' = 2 ช่วงเวลา: เช้า | บ่าย (มาตรฐาน)
  // 'timeline' = ไทม์ไลน์รายชั่วโมง 08:00 – 21:00 น.
  const [scheduleView, setScheduleView] = useState('periods-full');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'scheduled', 'cancelled'
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Helper to classify slot accurately based on time string
  const getSlotForTime = (timeStr, explicitSlot) => {
    if (!timeStr) return explicitSlot || 'morning';
    const clean = timeStr.replace(' น.', '').replace(/\s+/g, '');
    const parts = clean.split(/[–-]/);
    const startStr = parts[0] || '09:00';
    const [sH, sM] = startStr.split(':').map(Number);
    const startDec = (sH || 9) + ((sM || 0) / 60);

    if (startDec >= 17) return 'evening';
    if (startDec < 8.5) return 'early'; // Before 08:30 (e.g. 07:00, 07:30, 08:00)
    if (startDec < 12) return 'morning'; // 08:30 to 11:59
    return 'afternoon'; // 12:00 to 16:59
  };

  // Function to compute dynamic slot time range from actual courses in that slot
  const getSlotDisplayTime = (slotKey, defaultStart, defaultEnd) => {
    const slotCourses = schedules.filter((s) => {
      if (s.isEmpty) return false;
      const slot = getSlotForTime(s.time, s.timeSlot);
      return slot === slotKey;
    });

    if (slotCourses.length === 0) return `${defaultStart} – ${defaultEnd} น.`;

    let minStart = '23:59';
    let maxEnd = '00:00';
    slotCourses.forEach((c) => {
      const clean = (c.time || '').replace(' น.', '').replace(/\s+/g, '');
      const parts = clean.split(/[–-]/);
      if (parts[0] && parts[0] < minStart) minStart = parts[0];
      if (parts[1] && parts[1] > maxEnd) maxEnd = parts[1];
    });

    if (minStart === '23:59' || maxEnd === '00:00') return `${defaultStart} – ${defaultEnd} น.`;
    return `${minStart} – ${maxEnd} น.`;
  };

  const hasEarlyCourses = useMemo(() => {
    return schedules.some((s) => !s.isEmpty && (s.timeSlot === 'early' || getSlotForTime(s.time, s.timeSlot) === 'early'));
  }, [schedules]);

  // Helper to parse time strings like "12:00–16:30 น." or "17:00 - 20:00"
  const parseTime = (timeStr) => {
    if (!timeStr) return { start: 9, end: 12, startStr: '09:00', endStr: '12:00', duration: 3 };
    const clean = timeStr.replace(' น.', '').replace(/\s+/g, '');
    const parts = clean.split(/[–-]/);
    const startStr = parts[0] || '09:00';
    const endStr = parts[1] || '12:00';
    const [sH, sM] = startStr.split(':').map(Number);
    const [eH, eM] = endStr.split(':').map(Number);
    const start = (sH || 9) + ((sM || 0) / 60);
    const end = (eH || 12) + ((eM || 0) / 60);
    return { start, end, startStr, endStr, duration: Math.max(end - start, 1) };
  };

  // Modals & Active Selections
  // 1. Details Modal (media_1794536590246_21652c3d.jpg)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedCourseForDetail, setSelectedCourseForDetail] = useState(null);

  // Monthly Calendar Navigation & Controls
  const [calendarDate, setCalendarDate] = useState(new Date(2026, 10, 8)); // Default to Nov 8, 2026 (2569) matching reference image
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(new Date(2026, 10, 8));
  const [calendarViewMode, setCalendarViewMode] = useState('month'); // 'month' | 'week' | 'day'
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [calendarRoomFilter, setCalendarRoomFilter] = useState('all');

  // 2. Add Schedule Modal (media_1794536606638_3403849b.jpg)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addFormData, setAddFormData] = useState({
    courseName: '',
    courseId: '',
    code: '',
    name: '',
    sec: 'Sec 1',
    category: '',
    instructor: '',
    day: 'จันทร์',
    startTime: '09:00',
    endTime: '12:00',
    room: '',
    slideUrl: '',
    color: 'green'
  });

  // 3. Edit Schedule Modal (media_1794536622987_9b892437.jpg)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCourseForEdit, setSelectedCourseForEdit] = useState(null);
  const [editFormData, setEditFormData] = useState({
    id: '',
    courseCode: '',
    courseName: '',
    name: '',
    sec: 'Sec 1',
    category: '',
    instructor: '',
    day: 'จันทร์',
    startTime: '09:00',
    endTime: '12:00',
    room: '',
    slideUrl: ''
  });

  // Print & Slide Preview Modals
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);
  const [selectedSlideItem, setSelectedSlideItem] = useState(null);


  // Profile & User Menu States
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [isViewProfileModalOpen, setIsViewProfileModalOpen] = useState(false);
  const [isChangePhotoModalOpen, setIsChangePhotoModalOpen] = useState(false);
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);

  // Profile Image State (Persistent in localStorage for Frontend Demo)
  const [profileImage, setProfileImage] = useState(() => {
    try {
      return localStorage.getItem('tbl_admin_avatar') || null;
    } catch {
      return null;
    }
  });

  // Temporary preview state for photo upload modal
  const [tempPhotoPreview, setTempPhotoPreview] = useState(null);
  const [photoError, setPhotoError] = useState('');
  const [isDraggingPhoto, setIsDraggingPhoto] = useState(false);
  const photoInputRef = useRef(null);
  const profileDropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileDropdownRef.current && !profileDropdownRef.current.contains(event.target)) {
        setProfileDropdownOpen(false);
      }
    }
    if (profileDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileDropdownOpen]);

  // Password form state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');

  // Standalone profileService for future Backend & MySQL integration
  const profileService = {
    saveAvatar: async (dataUrl) => {
      // Future API Call:
      // const res = await fetch('/api/admin/profile-avatar', { method: 'POST', body: JSON.stringify({ avatar: dataUrl }) });
      // return await res.json();
      try {
        localStorage.setItem('tbl_admin_avatar', dataUrl);
        return { success: true, url: dataUrl };
      } catch (err) {
        return { success: false, error: 'พื้นที่จัดเก็บของเบราว์เซอร์เต็ม หรือไม่ได้รับอนุญาต' };
      }
    },
    removeAvatar: async () => {
      // Future API Call:
      // await fetch('/api/admin/profile-avatar', { method: 'DELETE' });
      try {
        localStorage.removeItem('tbl_admin_avatar');
        return { success: true };
      } catch (err) {
        return { success: false, error: err.message };
      }
    }
  };

  const processSelectedFile = (file) => {
    setPhotoError('');
    if (!file) return;

    // Validate type: JPG, JPEG, PNG, WebP
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg'];
    if (!validTypes.includes(file.type)) {
      setPhotoError('รองรับเฉพาะไฟล์รูปภาพประเภท JPG, JPEG, PNG หรือ WebP เท่านั้น');
      return;
    }

    // Validate size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('ขนาดไฟล์รูปภาพต้องไม่เกิน 5 MB');
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      setTempPhotoPreview(event.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e) => {
    const file = e.target.files && e.target.files[0];
    processSelectedFile(file);
  };

  const handleConfirmSavePhoto = async () => {
    if (!tempPhotoPreview) return;
    const res = await profileService.saveAvatar(tempPhotoPreview);
    if (res.success) {
      setProfileImage(tempPhotoPreview);
      setIsChangePhotoModalOpen(false);
      setTempPhotoPreview(null);
      showToast('อัปเดตและบันทึกรูปโปรไฟล์เรียบร้อยแล้ว');
    } else {
      setPhotoError(res.error || 'เกิดข้อผิดพลาดในการบันทึกรูปภาพ');
    }
  };

  const handleRemovePhoto = async () => {
    const res = await profileService.removeAvatar();
    if (res.success) {
      setProfileImage(null);
      setTempPhotoPreview(null);
      setIsChangePhotoModalOpen(false);
      showToast('นำรูปโปรไฟล์ออกแล้ว (แสดงตัวอักษรย่อ)');
    }
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    setPasswordError('');
    if (!passwordForm.currentPassword) {
      setPasswordError('กรุณากรอกรหัสผ่านปัจจุบัน');
      return;
    }
    if (!passwordForm.newPassword) {
      setPasswordError('กรุณากรอกรหัสผ่านใหม่');
      return;
    }
    if (passwordForm.newPassword.length < 6) {
      setPasswordError('รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 6 ตัวอักษร');
      return;
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('รหัสผ่านใหม่และการยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }

    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setIsChangePasswordModalOpen(false);
    showToast('เปลี่ยนรหัสผ่านสำหรับผู้ดูแลระบบเรียบร้อยแล้ว');
  };

  // Toggle Subject Status: Cancel or Restore
  const handleToggleStatus = (id) => {
    setSchedules((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newStatus = item.status === 'scheduled' ? 'cancelled' : 'scheduled';
          showToast(
            newStatus === 'cancelled'
              ? `ยกเลิกการสอน ${item.code} ${item.name} เรียบร้อยแล้ว`
              : `คืนสถานะการสอน ${item.code} ${item.name} ตามกำหนดปกติแล้ว`
          );

          // If detail modal is open for this item, keep it synchronized
          if (selectedCourseForDetail && selectedCourseForDetail.id === id) {
            setSelectedCourseForDetail((d) => ({
              ...d,
              status: newStatus
            }));
          }

          return {
            ...item,
            status: newStatus,
            cancelReason: newStatus === 'cancelled' ? 'ปรับเปลี่ยนตามคำขอของผู้สอน' : undefined
          };
        }
        return item;
      })
    );
  };

  // Open Slide Preview Modal
  const handleViewSlide = (item) => {
    setSelectedSlideItem(item);
    setIsSlideModalOpen(true);
  };

  // Open Course Detail Modal (Modal 1)
  const handleOpenDetailModal = (course, dateObj = null) => {
    if (!course || course.isEmpty) return;
    let dateStr = '';
    if (dateObj instanceof Date) {
      const thaiDay = CALENDAR_DAYS_HEADER[dateObj.getDay()]?.name || course.day;
      const dayNum = dateObj.getDate();
      const thaiMonth = THAI_MONTH_NAMES[dateObj.getMonth()];
      const thaiYear = dateObj.getFullYear() + 543;
      dateStr = `วัน${thaiDay}ที่ ${dayNum} ${thaiMonth} ${thaiYear}`;
    }
    setSelectedCourseForDetail({
      ...course,
      dateStr: dateStr || (course.day?.startsWith('วัน') ? course.day : `วัน${course.day}`)
    });
    setIsDetailModalOpen(true);
  };

  // Open Add Schedule Modal (Modal 2)
  const handleOpenAddModal = (dateStr) => {
    const targetDate = typeof dateStr === 'string' && dateStr ? dateStr : '2026-11-18';
    const thaiDay = getThaiDayFromDateStr(targetDate);
    setAddFormData({
      courseName: '',
      courseId: '',
      code: '',
      name: '',
      sec: 'Sec 1',
      category: 'วิชาบังคับ',
      instructor: '',
      day: thaiDay,
      date: targetDate,
      startTime: '08:30',
      endTime: '12:00',
      room: 'ห้อง DT-LAB 2',
      slideUrl: '',
      color: 'red'
    });
    setIsAddModalOpen(true);
  };

  // Open Add Modal with prefilled slot if clicked from empty row
  const handleOpenAddForSlot = (day, timeSlot) => {
    let start = '09:00';
    let end = '12:00';
    if (timeSlot === 'early') {
      start = '07:00';
      end = '08:00';
    } else if (timeSlot === 'evening') {
      start = '17:00';
      end = '20:00';
    } else if (timeSlot === 'afternoon') {
      start = '13:00';
      end = '16:00';
    }

    setAddFormData({
      courseName: '',
      courseId: '',
      code: '',
      name: '',
      sec: 'Sec 1',
      category: 'วิชาบังคับ',
      instructor: '',
      day: day || 'จันทร์',
      date: '2026-11-18',
      startTime: start,
      endTime: end,
      room: 'ห้อง DT-LAB 2',
      slideUrl: '',
      color: 'red'
    });
    setIsAddModalOpen(true);
  };

  // Course input change helper in Add Modal
  const handleAddCourseChange = (e) => {
    const val = e.target.value;
    setAddFormData((prev) => ({
      ...prev,
      courseName: val,
      name: val
    }));
  };



  // Save New Schedule (Modal 2)
  const handleSaveAddSchedule = (e) => {
    e.preventDefault();
    const courseText = (addFormData.courseName || addFormData.name || addFormData.code || '').trim();
    const instructorText = (addFormData.instructor || '').trim();
    if (!courseText || !instructorText || !addFormData.day) {
      alert('กรุณากรอกชื่อรายวิชา, ชื่อผู้สอน และเลือกวันเรียนให้ครบถ้วน');
      return;
    }

    // Parse Code and Name from typed text
    let code = '';
    let name = '';
    const match = courseText.match(/^([A-Za-z0-9]+-[A-Za-z0-9]+)\s*(.*)$/);
    if (match) {
      code = match[1].toUpperCase();
      name = match[2].trim() || code;
    } else {
      const parts = courseText.split(/\s+/);
      if (parts[0] && parts[0].length <= 8 && parts[0].match(/^[A-Za-z0-9-]+$/)) {
        code = parts[0].toUpperCase();
        name = parts.slice(1).join(' ') || code;
      } else {
        code = `SUB-${Math.floor(100 + Math.random() * 900)}`;
        name = courseText;
      }
    }

    const [sH, sM] = (addFormData.startTime || '09:00').split(':').map(Number);
    const startDec = (isNaN(sH) ? 9 : sH) + ((sM || 0) / 60);
    const isEvening = startDec >= 17;
    const isMiddaySpan = startDec >= 12 && startDec < 13;
    const isEarly = startDec < 8.5;
    const newTimeSlot = isEvening ? 'evening' : isEarly ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
    const newFormattedTime = `${addFormData.startTime || '09:00'}–${addFormData.endTime || '12:00'} น.`;

    const newScheduleItem = {
      id: `SCH-${Date.now().toString().slice(-4)}`,
      day: addFormData.day,
      dayEn:
        addFormData.day === 'อาทิตย์'
          ? 'Sunday'
          : addFormData.day === 'จันทร์'
          ? 'Monday'
          : addFormData.day === 'อังคาร'
          ? 'Tuesday'
          : addFormData.day === 'พุธ'
          ? 'Wednesday'
          : addFormData.day === 'พฤหัส'
          ? 'Thursday'
          : addFormData.day === 'ศุกร์'
          ? 'Friday'
          : 'Saturday',
      dayIndex:
        addFormData.day === 'อาทิตย์'
          ? 0
          : addFormData.day === 'จันทร์'
          ? 1
          : addFormData.day === 'อังคาร'
          ? 2
          : addFormData.day === 'พุธ'
          ? 3
          : addFormData.day === 'พฤหัส'
          ? 4
          : addFormData.day === 'ศุกร์'
          ? 5
          : 6,
      timeSlot: newTimeSlot,
      code,
      name,
      sec: addFormData.sec || 'Sec 1',
      category: addFormData.category || 'ทันตกรรม / วิทยาศาสตร์',
      instructor: instructorText,
      room: addFormData.room ? (addFormData.room.startsWith('ห้อง') ? addFormData.room : `ห้อง ${cleanRoom(addFormData.room)}`) : 'ห้อง DT-LAB 2',
      time: newFormattedTime,
      startTime: addFormData.startTime || '09:00',
      endTime: addFormData.endTime || '12:00',
      date: addFormData.date || '2026-11-18',
      isEvening,
      isMiddaySpan,
      hasSlides: Boolean(addFormData.slideUrl),
      slideUrl: addFormData.slideUrl || `${code}-Material.pdf`,
      color: addFormData.color || (addFormData.category?.includes('บังคับ') ? 'red' : 'green'),
      status: 'scheduled',
      capacity: 50,
      enrolled: 0
    };

    setSchedules((prev) => {
      const filtered = prev.filter(
        (it) => !(it.day === addFormData.day && it.timeSlot === newTimeSlot && it.isEmpty)
      );
      return [...filtered, newScheduleItem];
    });

    setIsAddModalOpen(false);
    showToast(`เพิ่มตารางสอน ${newScheduleItem.code} ${newScheduleItem.name} เรียบร้อยแล้ว`);
  };

  // Open Edit Schedule Modal (Modal 3)
  const handleOpenEditModal = (course) => {
    if (!course) return;
    const timeParts = (course.time || '').replace(' น.', '').split(/[–-]/);
    const start = timeParts[0] ? timeParts[0].trim() : '09:00';
    const end = timeParts[1] ? timeParts[1].trim() : '12:00';

    setSelectedCourseForEdit(course);
    setEditFormData({
      id: course.id,
      courseCode: course.code,
      courseName: `${course.code} ${course.name}`,
      name: course.name,
      sec: course.sec || 'Sec 1',
      category: course.category || '',
      instructor: course.instructor || '',
      day: course.day || 'จันทร์',
      date: course.date || '2026-11-18',
      startTime: course.startTime || start,
      endTime: course.endTime || end,
      room: cleanRoom(course.room),
      slideUrl: course.slideUrl || '',
      color: course.color || 'green'
    });
    setIsEditModalOpen(true);
  };

  // Save Edit Schedule (Modal 3)
  const handleSaveEditSchedule = (e) => {
    e.preventDefault();
    const courseText = (editFormData.courseName || editFormData.name || editFormData.courseCode || '').trim();
    const instructorText = (editFormData.instructor || '').trim();
    if (!courseText || !instructorText) {
      alert('กรุณากรอกชื่อรายวิชาและชื่อผู้สอนให้ครบถ้วน');
      return;
    }

    let code = editFormData.courseCode || '';
    let name = editFormData.name || courseText;
    const match = courseText.match(/^([A-Za-z0-9]+-[A-Za-z0-9]+)\s*(.*)$/);
    if (match) {
      code = match[1].toUpperCase();
      name = match[2].trim() || code;
    } else if (courseText) {
      name = courseText;
      if (!code) code = `SUB-${Math.floor(100 + Math.random() * 900)}`;
    }

    const [sH, sM] = (editFormData.startTime || '09:00').split(':').map(Number);
    const startDec = (isNaN(sH) ? 9 : sH) + ((sM || 0) / 60);
    const isEvening = startDec >= 17;
    const isMiddaySpan = startDec >= 12 && startDec < 13;
    const isEarly = startDec < 8.5;
    const newTimeSlot = isEvening ? 'evening' : isEarly ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
    const newFormattedTime = `${editFormData.startTime || '09:00'}–${editFormData.endTime || '12:00'} น.`;

    setSchedules((prev) =>
      prev.map((item) => {
        if (item.id === selectedCourseForEdit.id) {
          return {
            ...item,
            code,
            name,
            category: editFormData.category || item.category,
            sec: editFormData.sec || 'Sec 1',
            instructor: instructorText,
            day: editFormData.day,
            date: editFormData.date || item.date || '2026-11-18',
            timeSlot: newTimeSlot,
            time: newFormattedTime,
            startTime: editFormData.startTime,
            endTime: editFormData.endTime,
            isEvening,
            isMiddaySpan,
            room: editFormData.room ? (editFormData.room.startsWith('ห้อง') ? editFormData.room : `ห้อง ${cleanRoom(editFormData.room)}`) : item.room,
            hasSlides: Boolean(editFormData.slideUrl),
            slideUrl: editFormData.slideUrl || item.slideUrl,
            color: editFormData.color || item.color || 'green'
          };
        }
        return item;
      })
    );

    setIsEditModalOpen(false);
    showToast(`บันทึกการแก้ไข ${code} ${name} เรียบร้อยแล้ว`);
  };

  // Delete Schedule Item Completely
  const handleDeleteSchedule = (id) => {
    const courseToDelete = schedules.find((s) => s.id === id);
    if (!courseToDelete) return;
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบตารางสอนวิชา "${courseToDelete.code} ${courseToDelete.name}" ออกจากระบบ?`)) {
      setSchedules((prev) => prev.filter((item) => item.id !== id));
      setIsDetailModalOpen(false);
      showToast(`ลบตารางสอน ${courseToDelete.code} ออกจากผังเรียบร้อยแล้ว`);
    }
  };

  // Days list for structured row rendering (clean, enterprise-grade neutral badges)
  const DAYS = [
    { name: 'จันทร์', en: 'Monday', shortEn: 'MON', accentColor: '#eab308' },
    { name: 'อังคาร', en: 'Tuesday', shortEn: 'TUE', accentColor: '#ec4899' },
    { name: 'พุธ', en: 'Wednesday', shortEn: 'WED', accentColor: '#10b981' },
    { name: 'พฤหัส', en: 'Thursday', shortEn: 'THU', accentColor: '#f97316' },
    { name: 'ศุกร์', en: 'Friday', shortEn: 'FRI', accentColor: '#06b6d4' }
  ];

  // Exam Management States & Filters (ตารางสอบแยกหน้าตามที่ผู้ใช้ร้องขอ)
  const [examSearchQuery, setExamSearchQuery] = useState('');
  const [examDateFilter, setExamDateFilter] = useState('all');
  const [examRoomFilter, setExamRoomFilter] = useState('all');
  const [isAddExamModalOpen, setIsAddExamModalOpen] = useState(false);
  const [isEditExamModalOpen, setIsEditExamModalOpen] = useState(false);
  const [selectedExam, setSelectedExam] = useState(null);
  const [examFormData, setExamFormData] = useState({
    code: 'LAW-104',
    name: 'วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก',
    date: '22 พ.ย. 2569',
    isoDate: '2026-11-22',
    day: 'อาทิตย์',
    time: '09:00 - 12:00 น.',
    type: 'สอบปลายภาค (Final Examination)',
    room: 'ห้องสอบ DT-HALL 1 (ชั้น 2)',
    seats: '45 ที่นั่ง (แถว A1-D10)',
    proctor: 'ดร.ปกรณ์ เก่งสุดยอด, อ.ณภัทร สุขใจ'
  });

  const handleOpenAddExamModal = () => {
    setExamFormData({
      code: 'LAW-104',
      name: 'วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก',
      date: '22 พ.ย. 2569',
      isoDate: '2026-11-22',
      day: 'อาทิตย์',
      time: '09:00 - 12:00 น.',
      type: 'สอบปลายภาค (Final Examination)',
      room: 'ห้องสอบ DT-HALL 1 (ชั้น 2)',
      seats: '45 ที่นั่ง (แถว A1-D10)',
      proctor: 'ดร.ปกรณ์ เก่งสุดยอด, อ.ณภัทร สุขใจ'
    });
    setIsAddExamModalOpen(true);
  };

  const handleOpenEditExamModal = (exam) => {
    setSelectedExam(exam);
    setExamFormData({
      code: exam.code || '',
      name: exam.name || '',
      date: exam.date || '',
      isoDate: exam.isoDate || '',
      day: exam.day || '',
      time: exam.time || '',
      type: exam.type || 'สอบปลายภาค (Final Examination)',
      room: exam.room || '',
      seats: exam.seats || '',
      proctor: exam.proctor || ''
    });
    setIsEditExamModalOpen(true);
  };

  const handleSaveAddExam = (e) => {
    e.preventDefault();
    if (!examFormData.name || !examFormData.code) {
      alert('กรุณากรอกรหัสวิชาและชื่อวิชา');
      return;
    }
    const newExam = {
      id: `EXAM-${Date.now()}`,
      ...examFormData,
      status: 'ready'
    };
    setExams((prev) => [newExam, ...prev]);
    setIsAddExamModalOpen(false);
    showToast(`เพิ่มตารางสอบวิชา ${newExam.code} สำเร็จ`);
  };

  const handleSaveEditExam = (e) => {
    e.preventDefault();
    if (!selectedExam) return;
    setExams((prev) =>
      prev.map((ex) => (ex.id === selectedExam.id ? { ...ex, ...examFormData } : ex))
    );
    setIsEditExamModalOpen(false);
    showToast(`บันทึกการแก้ไขตารางสอบวิชา ${examFormData.code} เรียบร้อยแล้ว`);
  };

  const handleDeleteExam = (examId) => {
    const exItem = exams.find((x) => x.id === examId);
    if (!exItem) return;
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบกำหนดการสอบวิชา "${exItem.code} ${exItem.name}"?`)) {
      setExams((prev) => prev.filter((x) => x.id !== examId));
      showToast(`ลบกำหนดการสอบวิชา ${exItem.code} เรียบร้อยแล้ว`);
    }
  };

  const filteredExams = useMemo(() => {
    return exams.filter((ex) => {
      if (examSearchQuery) {
        const q = examSearchQuery.toLowerCase();
        const matchCode = (ex.code || '').toLowerCase().includes(q);
        const matchName = (ex.name || '').toLowerCase().includes(q);
        const matchRoom = (ex.room || '').toLowerCase().includes(q);
        const matchProctor = (ex.proctor || '').toLowerCase().includes(q);
        if (!matchCode && !matchName && !matchRoom && !matchProctor) return false;
      }
      if (examDateFilter !== 'all') {
        if (ex.isoDate && ex.isoDate !== examDateFilter && !ex.date?.includes(examDateFilter)) {
          return false;
        }
      }
      if (examRoomFilter !== 'all') {
        if (!ex.room?.includes(examRoomFilter)) return false;
      }
      return true;
    });
  }, [exams, examSearchQuery, examDateFilter, examRoomFilter]);

  // Filtered schedules for counts and statistics
  const activeCourses = useMemo(() => {
    return schedules.filter((s) => !s.isEmpty);
  }, [schedules]);

  const morningCoursesCount = useMemo(() => {
    return activeCourses.filter((s) => s.timeSlot === 'morning').length;
  }, [activeCourses]);

  const afternoonCoursesCount = useMemo(() => {
    return activeCourses.filter((s) => s.timeSlot === 'afternoon').length;
  }, [activeCourses]);

  const eveningCoursesCount = useMemo(() => {
    return activeCourses.filter((s) => s.timeSlot === 'evening' || s.isEvening).length;
  }, [activeCourses]);

  const scheduledCount = useMemo(() => {
    return activeCourses.filter((s) => s.status === 'scheduled').length;
  }, [activeCourses]);

  const cancelledCount = useMemo(() => {
    return activeCourses.filter((s) => s.status === 'cancelled').length;
  }, [activeCourses]);

  const uniqueRooms = useMemo(() => {
    return new Set(activeCourses.map((s) => s.room)).size;
  }, [activeCourses]);

  const uniqueInstructors = useMemo(() => {
    return new Set(activeCourses.map((s) => s.instructor)).size;
  }, [activeCourses]);

  // Robust Search & Filter logic
  const matchesSearch = (item) => {
    if (!item) return false;
    if (item.isEmpty) return true;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      item.code?.toLowerCase().includes(q) ||
      item.name?.toLowerCase().includes(q) ||
      item.instructor?.toLowerCase().includes(q) ||
      item.room?.toLowerCase().includes(q) ||
      item.day?.toLowerCase().includes(q)
    );
  };

  // Dynamic header information based on activeMenu
  const getMenuInfo = () => {
    switch (activeMenu) {
      case 'manage-schedule':
        return {
          title: 'จัดการตารางเรียน',
          subtitle: 'วางแผน จัดสรรตารางการเรียนการสอน คาบปฏิบัติการ และกำหนดการสอบสำหรับบุคลากรประจำภาคเรียน',
          category: 'จัดการข้อมูล',
          pageName: 'จัดการตารางสอน / ตารางสอบ'
        };
      case 'manage-employees':
        return {
          title: 'จัดการข้อมูลพนักงาน',
          subtitle: 'ทะเบียนข้อมูลบุคลากร ผู้สอน และเจ้าหน้าที่ประจำองค์กร บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด',
          category: 'จัดการข้อมูล',
          pageName: 'จัดการข้อมูลพนักงาน'
        };
      case 'manage-courses':
        return {
          title: 'จัดการวิชาที่เปิดสอน / สอบ',
          subtitle: 'หลักสูตรรายวิชา รหัสวิชา หน่วยกิต และโครงสร้างแผนการศึกษาประจำภาคเรียน',
          category: 'จัดการข้อมูล',
          pageName: 'จัดการวิชาที่เปิดสอน / สอบ'
        };
      case 'manage-news':
        return {
          title: 'จัดการข่าวสารและประกาศ',
          subtitle: 'ระบบกระจายข่าวสาร ประชาสัมพันธ์ตารางสอบ และระเบียบปฏิบัติภายในองค์กร',
          category: 'จัดการข้อมูล',
          pageName: 'จัดการข่าวสาร'
        };
      case 'overview':
        return {
          title: 'ภาพรวมระบบบริหารการศึกษา',
          subtitle: 'สรุปสถานะการเรียนการสอน สถิติบุคลากร อัตราการใช้งานห้องเรียน และตัวชี้วัดสำคัญ (KPI)',
          category: 'ภาพรวมระบบ',
          pageName: 'แดชบอร์ดภาพรวม'
        };
      case 'manage-reg':
        return {
          title: 'จัดการการลงทะเบียน',
          subtitle: 'ตรวจสอบสถานะการลงทะเบียนเรียน บันทึกหน่วยกิต และรายชื่อผู้เข้าอบรม',
          category: 'จัดการการเรียนรู้',
          pageName: 'จัดการการลงทะเบียน'
        };
      case 'manage-grades':
        return {
          title: 'จัดการผลการเรียนและประเมินผล',
          subtitle: 'ระบบตัดเกรด บันทึกคะแนนสอบกลางภาคและปลายภาคประจำภาคการศึกษา',
          category: 'จัดการการเรียนรู้',
          pageName: 'จัดการผลการเรียน'
        };
      case 'manage-training':
        return {
          title: 'จัดการสถานะอบรมและสัมมนา',
          subtitle: 'ติดตามชั่วโมงการฝึกอบรมบุคลากร และใบรับรองคุณวุฒิวิชาชีพ',
          category: 'จัดการการเรียนรู้',
          pageName: 'จัดการสถานะอบรม'
        };
      case 'manage-projects':
        return {
          title: 'จัดการผลงานและโครงงานวิจัย',
          subtitle: 'ฐานข้อมูลโครงงานนวัตกรรม ผลงานวิจัย และโครงงานพัฒนางานโลจิสติกส์',
          category: 'จัดการการเรียนรู้',
          pageName: 'จัดการผลงาน / โครงงาน'
        };
      case 'reports':
        return {
          title: 'รายงานและส่งออกข้อมูล',
          subtitle: 'ส่งออกรายงานตารางเรียน บัญชีรายชื่อผู้สอบ สถิติชั่วโมงการสอน (Excel / PDF)',
          category: 'รายงานและระบบ',
          pageName: 'รายงานและส่งออกข้อมูล'
        };
      case 'users-permissions':
        return {
          title: 'จัดการผู้ใช้และสิทธิ์การเข้าถึง',
          subtitle: 'กำหนดบทบาท (Role-based Access Control) ผู้ดูแลระบบ เจ้าหน้าที่ทะเบียน และผู้สอน',
          category: 'รายงานและระบบ',
          pageName: 'จัดการผู้ใช้และสิทธิ์'
        };
      case 'audit-log':
        return {
          title: 'ประวัติการใช้งานระบบ (Audit Log)',
          subtitle: 'บันทึกการแก้ไขตารางเรียน การยกเลิกคาบสอน และการเข้าสู่ระบบของผู้ใช้',
          category: 'รายงานและระบบ',
          pageName: 'ประวัติการใช้งานระบบ'
        };
      case 'terms':
        return {
          title: 'จัดการข้อตกลงและเงื่อนไข',
          subtitle: 'นโยบายระเบียบการศึกษา ข้อตกลงความยินยอม และเงื่อนไขการใช้งานระบบ',
          category: 'รายงานและระบบ',
          pageName: 'จัดการข้อตกลงและเงื่อนไข'
        };
      case 'settings':
        return {
          title: 'ตั้งค่าระบบ TBL REG',
          subtitle: 'กำหนดค่าปีการศึกษา วันเริ่มต้น-สิ้นสุดภาคเรียน และพารามิเตอร์ระบบ',
          category: 'รายงานและระบบ',
          pageName: 'ตั้งค่าระบบ'
        };
      default:
        return {
          title: 'จัดการตารางเรียน',
          subtitle: 'วางแผน จัดสรรตารางการเรียนการสอน คาบปฏิบัติการ และกำหนดการสอบสำหรับบุคลากร',
          category: 'จัดการข้อมูล',
          pageName: 'จัดการตารางเรียน'
        };
    }
  };

  const currentMenuInfo = getMenuInfo();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* Toast Notification (Solid, professional, no gimmicky ping animations) */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-slate-900 text-white px-4 py-3 rounded-xl shadow-lg border border-slate-700 animate-in slide-in-from-bottom-5 duration-200 text-sm">
          <div className="w-2 h-2 rounded-full bg-emerald-400" />
          <p className="font-medium text-slate-100">{toastMessage}</p>
          <button
            onClick={() => setToastMessage(null)}
            className="ml-2 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Main Layout Container */}
      <div className="flex flex-1 overflow-hidden">
                                {/* ========================================================= */}
        {/* LEFT SIDEBAR: PROFESSIONAL CORPORATE ERP SIDEBAR          */}
        {/* ========================================================= */}
        <aside
          className={`bg-gradient-to-b from-[#1860C3] via-[#1556B5] to-[#0E449A] border-r border-[#206AD2] text-slate-100 flex flex-col flex-shrink-0 transition-all duration-200 relative z-30 select-none ${
            sidebarCollapsed ? 'w-20' : 'w-72'
          }`}
        >
          {/* Clean accent strip on left edge (subtle and crisp, no fuzzy blur) */}
          <div className="absolute left-0 top-24 bottom-24 w-1.5 bg-sky-400/80 rounded-r-full pointer-events-none" />

          {/* Logo Header (Transparent Logo Only - No Box, No Text) */}
          <div className="h-20 px-3.5 flex items-center justify-between border-b border-white/15">
            <div className="flex items-center overflow-hidden flex-1 pl-1">
              <img
                src={tblRegLogo}
                alt="TBL REG Logo"
                className={`transition-all duration-200 object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] select-none ${
                  sidebarCollapsed ? 'h-6.5 max-w-[54px] mx-auto' : 'h-10 sm:h-11 max-w-[190px]'
                }`}
              />
            </div>

            {/* Collapse toggle */}
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              title={sidebarCollapsed ? 'ขยายแถบเมนู' : 'ย่อแถบเมนู'}
              className="text-sky-200 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors hidden lg:block cursor-pointer shrink-0"
            >
              {sidebarCollapsed ? <ChevronRight className="w-5 h-5" /> : <ChevronRight className="w-5 h-5 rotate-180" />}
            </button>
          </div>

          {/* Navigation Items */}
          <div className="flex-1 overflow-y-auto px-3 py-4 space-y-4 custom-scrollbar">
            {/* 1. ภาพรวมระบบ (Overview) */}
            <div>
              <button
                onClick={() => setActiveMenu('overview')}
                className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition-all duration-150 cursor-pointer ${
                  activeMenu === 'overview'
                    ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                    : 'text-white/90 hover:text-white hover:bg-white/10 font-[500]'
                }`}
                title={sidebarCollapsed ? 'ภาพรวมระบบ' : undefined}
              >
                <LayoutDashboard className={`w-5 h-5 flex-shrink-0 ${activeMenu === 'overview' ? 'text-white' : 'text-sky-200'}`} />
                {!sidebarCollapsed && <span className="text-[18px]">ภาพรวมระบบ</span>}
              </button>
            </div>

            {/* 2. จัดการข้อมูล (Data Management) */}
            <div className="space-y-1">
              {!sidebarCollapsed ? (
                <button
                  type="button"
                  onClick={() => toggleSection('data')}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-[20px] font-[600] text-white hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Database className="w-5 h-5 text-sky-200 flex-shrink-0" />
                    <span>จัดการข้อมูล</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${
                      expandedSections.data ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleSection('data')}
                  className="w-full flex justify-center py-2 text-sky-200 hover:text-white transition-colors cursor-pointer"
                  title="จัดการข้อมูล"
                >
                  <Database className="w-5 h-5" />
                </button>
              )}

              {/* Sub-items (Tree Hierarchy with Connecting Nodes) */}
              {(!sidebarCollapsed ? expandedSections.data : true) && (
                <div className={`${!sidebarCollapsed ? 'relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5' : 'space-y-1'}`}>
                  {/* Item 1: จัดการข้อมูลพนักงาน */}
                  <button
                    onClick={() => setActiveMenu('manage-employees')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-employees'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการข้อมูลพนักงาน' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'manage-employees' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการข้อมูลพนักงาน</span>}
                    {sidebarCollapsed && <Users className="w-4 h-4 mx-auto" />}
                  </button>

                  {/* Item 2: จัดการวิชาและหลักสูตร */}
                  <button
                    onClick={() => setActiveMenu('manage-courses')}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-courses'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการวิชาและหลักสูตร' : undefined}
                  >
                    <div className="flex items-center gap-2.5">
                      {!sidebarCollapsed && (
                        <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                          activeMenu === 'manage-courses' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                        }`} />
                      )}
                      {!sidebarCollapsed && <span className="text-[18px]">จัดการวิชาและหลักสูตร</span>}
                    </div>
                    {sidebarCollapsed && <BookOpen className="w-4 h-4 mx-auto" />}
                  </button>

                  {/* Item 3: จัดการตารางเรียน / ตารางสอบ */}
                  <button
                    onClick={() => setActiveMenu('manage-schedule')}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-schedule'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการตารางเรียน / ตารางสอบ' : undefined}
                  >
                    <div className="flex items-center gap-2.5">
                      {!sidebarCollapsed && (
                        <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                          activeMenu === 'manage-schedule' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                        }`} />
                      )}
                      {!sidebarCollapsed && <span className="text-[18px]">จัดการตารางเรียน / ตารางสอบ</span>}
                    </div>
                    {sidebarCollapsed && <CalendarDays className="w-4 h-4 mx-auto" />}
                  </button>

                  {/* Item 4: จัดการข่าวสาร */}
                  <button
                    onClick={() => setActiveMenu('manage-news')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-news'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการข่าวสาร' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'manage-news' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการข่าวสาร</span>}
                    {sidebarCollapsed && <Newspaper className="w-4 h-4 mx-auto" />}
                  </button>
                </div>
              )}
            </div>

            {/* 3. จัดการการเรียนรู้ (Learning Management) */}
            <div className="space-y-1">
              {!sidebarCollapsed ? (
                <button
                  type="button"
                  onClick={() => toggleSection('learning')}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-[20px] font-[600] text-white hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <GraduationCap className="w-5 h-5 text-sky-200 flex-shrink-0" />
                    <span>จัดการการเรียนรู้</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${
                      expandedSections.learning ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleSection('learning')}
                  className="w-full flex justify-center py-2 text-sky-200 hover:text-white transition-colors cursor-pointer"
                  title="จัดการการเรียนรู้"
                >
                  <GraduationCap className="w-5 h-5" />
                </button>
              )}

              {/* Sub-items (Tree Hierarchy) */}
              {(!sidebarCollapsed ? expandedSections.learning : false) && (
                <div className={`${!sidebarCollapsed ? 'relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5' : 'space-y-1'}`}>
                  <button
                    onClick={() => setActiveMenu('manage-reg')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-reg'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการการลงทะเบียน' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'manage-reg' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการการลงทะเบียน</span>}
                    {sidebarCollapsed && <ClipboardCheck className="w-4 h-4 mx-auto" />}
                  </button>

                  <button
                    onClick={() => setActiveMenu('manage-grades')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-grades'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการผลการเรียน' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'manage-grades' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการผลการเรียน</span>}
                    {sidebarCollapsed && <Award className="w-4 h-4 mx-auto" />}
                  </button>

                  <button
                    onClick={() => setActiveMenu('manage-training')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-training'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการสถานะการอบรม' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'manage-training' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการสถานะการอบรม</span>}
                    {sidebarCollapsed && <CheckCircle2 className="w-4 h-4 mx-auto" />}
                  </button>

                  <button
                    onClick={() => setActiveMenu('manage-projects')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-projects'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการผลงาน / โครงงาน' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'manage-projects' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการผลงาน / โครงงาน</span>}
                    {sidebarCollapsed && <Briefcase className="w-4 h-4 mx-auto" />}
                  </button>

                  {/* Item 5: จัดการ Learning Card */}
                  <button
                    onClick={() => setActiveMenu('manage-learning-card')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'manage-learning-card'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการ Learning Card' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'manage-learning-card' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการ Learning Card</span>}
                    {sidebarCollapsed && <IdCard className="w-4 h-4 mx-auto" />}
                  </button>

                  {/* Item 6: Employee Certify */}
                  <button
                    onClick={() => setActiveMenu('employee-certify')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'employee-certify'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'Employee Certify' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'employee-certify' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">Employee Certify</span>}
                    {sidebarCollapsed && <BadgeCheck className="w-4 h-4 mx-auto" />}
                  </button>
                </div>
              )}
            </div>

            {/* 4. จัดการการแจ้งเตือน */}
            <div className="space-y-1">
              {!sidebarCollapsed ? (
                <button
                  type="button"
                  onClick={() => toggleSection('notifications')}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-[20px] font-[600] text-white hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <Bell className="w-5 h-5 text-sky-200 flex-shrink-0" />
                    <span>จัดการการแจ้งเตือน</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${
                      expandedSections.notifications ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleSection('notifications')}
                  className="w-full flex justify-center py-2 text-sky-200 hover:text-white transition-colors cursor-pointer"
                  title="จัดการการแจ้งเตือน"
                >
                  <Bell className="w-5 h-5" />
                </button>
              )}

              {/* Sub-items */}
              {(!sidebarCollapsed ? expandedSections.notifications : false) && (
                <div className={`${!sidebarCollapsed ? 'relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5' : 'space-y-1'}`}>
                  <button
                    onClick={() => setActiveMenu('notifications')}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'notifications'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'รายการแจ้งเตือน' : undefined}
                  >
                    <div className="flex items-center gap-2.5">
                      {!sidebarCollapsed && (
                        <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                          activeMenu === 'notifications' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                        }`} />
                      )}
                      {!sidebarCollapsed && <span className="text-[18px]">รายการแจ้งเตือน</span>}
                    </div>
                    {!sidebarCollapsed && (
                      <span className="px-2 py-0.5 text-[14px] font-semibold rounded-full bg-white/20 text-white">
                        0
                      </span>
                    )}
                  </button>
                </div>
              )}
            </div>

            {/* 5. รายงานและระบบ (System & Reports) */}
            <div className="space-y-1">
              {!sidebarCollapsed ? (
                <button
                  type="button"
                  onClick={() => toggleSection('system')}
                  className="w-full flex items-center justify-between px-3 py-1.5 rounded-lg text-[20px] font-[600] text-white hover:bg-white/10 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center gap-2.5">
                    <BarChart3 className="w-5 h-5 text-sky-200 flex-shrink-0" />
                    <span>รายงานและระบบ</span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${
                      expandedSections.system ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => toggleSection('system')}
                  className="w-full flex justify-center py-2 text-sky-200 hover:text-white transition-colors cursor-pointer"
                  title="รายงานและระบบ"
                >
                  <BarChart3 className="w-5 h-5" />
                </button>
              )}

              {/* Sub-items */}
              {(!sidebarCollapsed ? expandedSections.system : false) && (
                <div className={`${!sidebarCollapsed ? 'relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5' : 'space-y-1'}`}>
                  <button
                    onClick={() => setActiveMenu('reports')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'reports'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'รายงานและส่งออกข้อมูล' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'reports' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">รายงานและส่งออกข้อมูล</span>}
                  </button>

                  <button
                    onClick={() => setActiveMenu('users-permissions')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'users-permissions'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการผู้ใช้และสิทธิ์' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'users-permissions' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการผู้ใช้และสิทธิ์</span>}
                  </button>

                  <button
                    onClick={() => setActiveMenu('audit-log')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'audit-log'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'ประวัติการใช้งานระบบ' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'audit-log' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">ประวัติการใช้งานระบบ</span>}
                  </button>

                  <button
                    onClick={() => setActiveMenu('terms')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'terms'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'จัดการข้อตกลงและเงื่อนไข' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'terms' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">จัดการข้อตกลงและเงื่อนไข</span>}
                  </button>

                  <button
                    onClick={() => setActiveMenu('settings')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                      activeMenu === 'settings'
                        ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                        : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                    }`}
                    title={sidebarCollapsed ? 'ตั้งค่าระบบ' : undefined}
                  >
                    {!sidebarCollapsed && (
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${
                        activeMenu === 'settings' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    )}
                    {!sidebarCollapsed && <span className="text-[18px]">ตั้งค่าระบบ</span>}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="p-3.5 border-t border-white/15 bg-black/15 space-y-2">
            {/* Logout button */}
            <button
              onClick={() => { if (typeof onLogout === 'function') onLogout(); }}
              className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg text-slate-200 hover:text-rose-200 hover:bg-rose-500/20 transition-colors text-[18px] font-[500] cursor-pointer"
              title="ออกจากระบบ"
            >
              <LogOut className="w-4 h-4 text-rose-300 flex-shrink-0" />
              {!sidebarCollapsed && <span>ออกจากระบบ</span>}
            </button>

            {/* System Status Indicator */}
            {!sidebarCollapsed && (
              <div className="pt-2 px-3 flex items-center justify-between text-[16px] font-[400] text-sky-100/90 border-t border-white/10">
                
                <span className="font-mono text-[14px] text-sky-200/80">v2.4.0 ERP</span>
              </div>
            )}
          </div>
        </aside>

        {/* ========================================================= */}
        {/* MAIN BODY AREA                                            */}
        {/* ========================================================= */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto">
          {/* Top Bar / Header */}
          <header className="h-18 bg-white border-b border-[#E2E8F0] px-6 flex items-center justify-between sticky top-0 z-20">
            {/* Left: Breadcrumbs */}
            <div className="flex items-center gap-2 text-[18px] text-[#64748B]">
              <div className="flex items-center gap-1.5 text-[#64748B] hover:text-[#1E293B] cursor-pointer">
                <Home className="w-4 h-4 text-[#64748B]" />
                <span className="font-[400]">ผู้ดูแลระบบ</span>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-300" />
              <span className="font-[400] text-[#64748B]">{currentMenuInfo.category}</span>
              <ChevronRight className="w-4 h-4 text-slate-300" />
              <span className="font-[600] text-[#142B4A]">
                {activeMenu === 'manage-schedule'
                  ? (activeTab === 'classes' ? 'จัดการตารางเรียน' : 'ตารางสอบประจำภาคเรียน')
                  : currentMenuInfo.pageName}
              </span>
            </div>

            {/* Spacer */}
            <div className="flex-1" />

            {/* Right: Notifications and Admin Profile */}
            <div className="flex items-center gap-3">
              {/* Notification Bell */}
              <button
                type="button"
                onClick={() => showToast('ไม่มีการแจ้งเตือนใหม่ในขณะนี้')}
                className="relative p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-md transition-colors cursor-pointer"
                title="การแจ้งเตือน"
              >
                <Bell className="w-5 h-5 text-[#64748B]" />
                <span className="absolute top-1.5 right-1.5 w-4 h-4 rounded-full bg-slate-300 text-[11px] font-bold text-slate-700 flex items-center justify-center">
                  0
                </span>
              </button>

              <div className="h-6 w-px bg-slate-200 mx-1 hidden sm:block" />

              {/* Admin Profile with Interactive Avatar & Dropdown */}
              <div className="relative" ref={profileDropdownRef}>
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen((prev) => !prev)}
                  className="flex items-center gap-3 pl-1 p-1 rounded-xl hover:bg-slate-100/80 transition-colors cursor-pointer select-none text-left"
                  title="ข้อมูลผู้ดูแลระบบและเมนูโปรไฟล์"
                >
                  <div className="relative group w-10 h-10 rounded-md overflow-hidden bg-[#142B4A] text-white font-[600] text-[18px] flex items-center justify-center shadow-xs shrink-0 border border-slate-200">
                    {profileImage ? (
                      <img
                        src={profileImage}
                        alt="รูปผู้ดูแลระบบ"
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span>ผร</span>
                    )}
                    <div
                      onClick={(e) => {
                        e.stopPropagation();
                        setTempPhotoPreview(null);
                        setPhotoError('');
                        setIsChangePhotoModalOpen(true);
                        setProfileDropdownOpen(false);
                      }}
                      className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white cursor-pointer"
                      title="คลิกเพื่อแก้ไขรูปโปรไฟล์"
                    >
                      <Camera className="w-4 h-4" />
                    </div>
                  </div>
                  <div className="hidden lg:block leading-tight">
                    <div className="text-[20px] font-[600] text-[#1E293B]">
                      ผู้ดูแลระบบ TBL
                    </div>
                    <div className="text-[16px] font-[400] text-[#64748B]">
                      Admin Workspace
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                      profileDropdownOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Profile Dropdown Menu */}
                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-3 border-b border-slate-100 flex items-center gap-3">
                      <div className="relative group w-12 h-12 rounded-lg overflow-hidden bg-[#142B4A] text-white font-[600] text-[20px] flex items-center justify-center shrink-0 border border-slate-200">
                        {profileImage ? (
                          <img
                            src={profileImage}
                            alt="รูปผู้ดูแลระบบ"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <span>ผร</span>
                        )}
                        <button
                          type="button"
                          onClick={() => {
                            setTempPhotoPreview(null);
                            setPhotoError('');
                            setIsChangePhotoModalOpen(true);
                            setProfileDropdownOpen(false);
                          }}
                          className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white cursor-pointer"
                          title="เปลี่ยนรูปภาพ"
                        >
                          <Camera className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="overflow-hidden">
                        <div className="text-[18px] font-[600] text-slate-900 truncate">
                          ผู้ดูแลระบบ TBL
                        </div>
                        <div className="text-[15px] font-[400] text-slate-500 truncate">
                          admin@tbl.ac.th
                        </div>
                        
                      </div>
                    </div>

                    <div className="p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setTempPhotoPreview(null);
                          setPhotoError('');
                          setIsChangePhotoModalOpen(true);
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-[17px] font-[500] text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer text-left"
                      >
                        <Camera className="w-4 h-4 text-blue-600" />
                        <span>เปลี่ยน / แก้ไขรูปโปรไฟล์</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setIsViewProfileModalOpen(true);
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-[17px] font-[500] text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer text-left"
                      >
                        <User className="w-4 h-4 text-slate-500" />
                        <span>ดูข้อมูลส่วนตัว</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setPasswordError('');
                          setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
                          setIsChangePasswordModalOpen(true);
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-[17px] font-[500] text-slate-700 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer text-left"
                      >
                        <Lock className="w-4 h-4 text-slate-500" />
                        <span>เปลี่ยนรหัสผ่าน</span>
                      </button>
                    </div>

                    <div className="border-t border-slate-100 p-1">
                      <button
                        type="button"
                        onClick={() => {
                          setProfileDropdownOpen(false);
                          if (onLogout) {
                            onLogout();
                          } else {
                            window.location.reload();
                          }
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-[17px] font-[500] text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer text-left"
                      >
                        <LogOut className="w-4 h-4 text-rose-600" />
                        <span>ออกจากระบบ</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* Page Content Container */}
          <main className={`p-4 md:p-6 space-y-5 w-full mx-auto ${activeMenu === 'manage-grades' ? 'max-w-[1600px]' : 'max-w-7xl'}`}>
            {activeMenu === 'manage-grades' ? (
              <AdminGrades showToast={showToast} />
            ) : activeMenu === 'manage-training' ? (
              <AdminTrainingStatus showToast={showToast} />
            ) : activeMenu === 'employee-certify' ? (
              <AdminEmployeeCertify showToast={showToast} />
            ) : activeMenu === 'manage-reg' ? (
              <AdminRegistration showToast={showToast} />
            ) : activeMenu === 'manage-learning-card' ? (
              <AdminLearningCard showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'manage-courses' ? (
              <AdminCourses />
            ) : activeMenu === 'manage-schedule' ? (
              activeTab === 'exams' ? (
                /* ==============================================================
                   EXAM SCHEDULE VIEW: หน้าตารางสอบ (แยกหน้าอย่างชัดเจนตามคำขอ)
                   ============================================================== */
                <div className="space-y-4 animate-in fade-in duration-200">
                  {/* 1. Header & Action Buttons */}
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="px-2.5 py-0.5 rounded-full text-[13px] font-bold bg-blue-100 text-blue-700 border border-blue-200">
                          ภาคเรียนที่ 2/2569
                        </span>
                        <span className="text-slate-400">•</span>
                        <span className="text-[14px] text-slate-500 font-medium">ตารางสอบประเมินผล</span>
                      </div>
                      <h1 className="text-[26px] font-bold text-[#142B4A] tracking-tight leading-tight flex items-center gap-2.5">
                        <ClipboardCheck className="w-7 h-7 text-blue-600" />
                        <span>ตารางสอบและกำหนดการประเมินผล</span>
                      </h1>
                      <p className="text-[17px] text-[#64748B] mt-0.5">
                        ระบบบริหารจัดการตารางสอบปลายภาคเรียนและประเมินสมรรถนะมาตรฐานวิชาชีพ
                      </p>
                    </div>

                    {/* Primary & Secondary Action Buttons */}
                    <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveTab('classes')}
                        className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-bold text-[16px] shadow-2xs hover:shadow-xs transition-all cursor-pointer"
                        title="กลับไปยังหน้าตารางเรียน"
                      >
                        <Calendar className="w-4.5 h-4.5 text-blue-600" />
                        <span>← กลับไปตารางเรียน</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleOpenAddExamModal}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[16px] shadow-xs hover:shadow transition-all cursor-pointer"
                      >
                        <Plus className="w-5 h-5" />
                        <span>+ จัดตารางสอบใหม่</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => window.print()}
                        className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[16px] shadow-2xs hover:shadow-xs transition-all cursor-pointer"
                        title="พิมพ์ตารางสอบ"
                      >
                        <Printer className="w-4.5 h-4.5 text-slate-500" />
                        <span>พิมพ์ตารางสอบ</span>
                      </button>
                    </div>
                  </div>

                  {/* 2. Top Summary Badges Bar */}
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-1 custom-scrollbar text-[15.5px] font-semibold text-slate-700">
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                      <ClipboardCheck className="w-4 h-4 text-blue-600" />
                      <span>{exams.length} รายวิชาสอบ</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                      <Calendar className="w-4 h-4 text-blue-600" />
                      <span>สอบปลายภาค: 22 - 25 พ.ย. 2569</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                     
                    </div>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                      <BadgeCheck className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-700 font-bold">สถานะ: ยืนยันตารางสอบแล้ว (พร้อมสอบ)</span>
                    </div>
                  </div>

                  {/* 3. Search, Filter & Switcher Bar */}
                  <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                    {/* Left: Search & Filter */}
                    <div className="flex items-center gap-2.5 flex-1 flex-wrap">
                      <div className="relative min-w-[240px] flex-1 max-w-md">
                        <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          value={examSearchQuery}
                          onChange={(e) => setExamSearchQuery(e.target.value)}
                          placeholder="ค้นหารหัสวิชา, ชื่อวิชา, ห้องสอบ หรือผู้คุมสอบ..."
                          className="w-full pl-9 pr-3.5 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-[15.5px] focus:outline-none focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                        />
                      </div>

                      <select
                        value={examDateFilter}
                        onChange={(e) => setExamDateFilter(e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-[15px] font-medium text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
                      >
                        <option value="all">ทุกวันสอบ (22-25 พ.ย.)</option>
                        <option value="2026-11-22">22 พ.ย. 2569 (อาทิตย์)</option>
                        <option value="2026-11-23">23 พ.ย. 2569 (จันทร์)</option>
                        <option value="2026-11-24">24 พ.ย. 2569 (อังคาร)</option>
                        <option value="2026-11-25">25 พ.ย. 2569 (พุธ)</option>
                      </select>

                      <select
                        value={examRoomFilter}
                        onChange={(e) => setExamRoomFilter(e.target.value)}
                        className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-[15px] font-medium text-slate-700 focus:outline-none focus:border-blue-500 cursor-pointer"
                      >
                        <option value="all">ห้องสอบทั้งหมด</option>
                        <option value="DT-HALL">ห้องสอบ DT-HALL 1</option>
                        <option value="IT-302">ห้องสอบ IT-302</option>
                        <option value="DT-LAB 2">ห้อง DT-LAB 2</option>
                        <option value="COM-LAB 4">COM-LAB 4 & ลานฝึกขับขี่</option>
                      </select>
                    </div>

                    {/* Right: Switcher back to ตารางเรียน / ตารางสอบ */}
                    <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-[16px] font-semibold shrink-0">
                      <button
                        type="button"
                        onClick={() => setActiveTab('classes')}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                      >
                        <Calendar className="w-4 h-4 text-slate-500" />
                        <span>ตารางเรียน</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('exams')}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#2563EB] text-white font-bold shadow-xs transition-all cursor-pointer"
                      >
                        <ClipboardCheck className="w-4 h-4 text-white" />
                        <span>ตารางสอบ</span>
                        <span className="text-[12px] px-1.5 py-0.2 rounded-full font-bold bg-white/20 text-white">
                          {exams.length}
                        </span>
                      </button>
                    </div>
                  </div>

                  {/* 4. Exam List Table */}
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse">
                        <thead>
                          <tr className="bg-[#FAFBFD] border-b border-slate-200 text-[16px] font-bold text-slate-600">
                            <th className="py-3 px-4 w-[180px]">วัน-เวลาสอบ</th>
                            <th className="py-3 px-4">รหัส / รายวิชา</th>
                            <th className="py-3 px-4 w-[210px]">ประเภทการสอบ</th>
                            <th className="py-3 px-4 w-[230px]">ห้องสอบ & ที่นั่ง</th>
                            <th className="py-3 px-4 w-[210px]">กรรมการคุมสอบ</th>
                            <th className="py-3 px-4 w-[120px] text-center">สถานะ</th>
                            <th className="py-3 px-4 w-[130px] text-center">จัดการ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100 text-[16px]">
                          {filteredExams.map((ex) => (
                            <tr key={ex.id} className="hover:bg-blue-50/30 transition-colors">
                              <td className="py-3.5 px-4">
                                <div className="font-bold text-slate-800">{ex.date}</div>
                                <div className="text-[14px] text-blue-600 font-mono font-semibold flex items-center gap-1 mt-0.5">
                                  <Clock className="w-3.5 h-3.5" />
                                  <span>{ex.time}</span>
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 rounded font-mono font-bold text-[13.5px] bg-slate-100 text-slate-800 border border-slate-200">
                                    {ex.code}
                                  </span>
                                  <span className="font-bold text-slate-900 text-[17px]">{ex.name}</span>
                                </div>
                              </td>
                              <td className="py-3.5 px-4">
                                <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[13.5px] font-bold ${
                                  ex.type?.includes('ปฏิบัติ')
                                    ? 'bg-purple-50 text-purple-700 border border-purple-200'
                                    : 'bg-blue-50 text-blue-700 border border-blue-200'
                                }`}>
                                  <FileText className="w-3.5 h-3.5" />
                                  <span>{ex.type}</span>
                                </span>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="font-semibold text-slate-800 flex items-center gap-1">
                                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                  <span>{ex.room}</span>
                                </div>
                                <div className="text-[13.5px] text-slate-500 mt-0.5">{ex.seats}</div>
                              </td>
                              <td className="py-3.5 px-4">
                                <div className="text-slate-700 text-[15px]">{ex.proctor}</div>
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[13px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                                  พร้อมสอบ
                                </span>
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                <div className="flex items-center justify-center gap-1.5">
                                  <button
                                    type="button"
                                    onClick={() => handleOpenEditExamModal(ex)}
                                    className="p-1.5 rounded-lg text-blue-600 hover:bg-blue-50 border border-transparent hover:border-blue-200 transition-all cursor-pointer"
                                    title="แก้ไข"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteExam(ex.id)}
                                    className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 border border-transparent hover:border-rose-200 transition-all cursor-pointer"
                                    title="ลบ"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                          {filteredExams.length === 0 && (
                            <tr>
                              <td colSpan={7} className="py-10 text-center text-slate-400 text-[17px]">
                                ไม่พบรายการกำหนดการสอบที่ตรงกับเงื่อนไขการค้นหา
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>
              ) : (
                /* ==============================================================
                   CLASS SCHEDULE VIEW: หน้าตารางเรียน / ปฏิทิน
                   ============================================================== */
                <div className="space-y-4">
                {/* 1. Header & Summary Badges (ตามภาพตัวอย่าง media_1794976080192_19cb9746.jpg) */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-[26px] font-bold text-[#142B4A] tracking-tight leading-tight">
                      ปฏิทินการปฏิบัติงาน
                    </h1>
                    
                  </div>

                  {/* Primary & Secondary Action Buttons */}
                  <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenAddModal('2026-11-18')}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[17px] shadow-xs hover:shadow transition-all cursor-pointer"
                    >
                      <Plus className="w-5 h-5" />
                      <span>+ เพิ่มกิจกรรม</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsPrintModalOpen(true)}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[17px] shadow-2xs hover:shadow-xs transition-all cursor-pointer"
                    >
                      <Printer className="w-4.5 h-4.5 text-slate-500" />
                      <span>ส่งออก/พิมพ์</span>
                    </button>
                  </div>
                </div>

                {/* 2. Top Summary Badges Bar (ตามแบบในภาพ) */}
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1 custom-scrollbar text-[15.5px] font-semibold text-slate-700">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                    <span>ภาคเรียนที่ 2</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span>ปีการศึกษา 2569</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span>ปีงบประมาณ 2570</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <Layers className="w-4 h-4 text-blue-600" />
                    <span>
                      {schedules.filter((s) => !s.isEmpty && s.date && s.date.startsWith(`${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}`)).length + (schedules.some((s) => s.isSpanning) ? 1 : 0)} กิจกรรมเดือนนี้
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>
                      {schedules.filter((s) => !s.isEmpty && s.date === '2026-11-08').length} กิจกรรมวันนี้
                    </span>
                  </div>
                </div>

                {/* 3. Calendar Controls Bar (Month Navigation & View Mode Switcher) */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  {/* Left: Month Title + Nav Buttons */}
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-[22px] font-bold text-[#142B4A] min-w-[170px]">
                      {THAI_MONTHS_FULL[calendarDate.getMonth()]} {calendarDate.getFullYear() + 543}
                    </h2>

                    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1));
                        }}
                        className="p-1.5 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                        title="เดือนก่อนหน้า"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1));
                        }}
                        className="p-1.5 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                        title="เดือนถัดไป"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCalendarDate(new Date(2026, 10, 8));
                        setSelectedCalendarDate(new Date(2026, 10, 8));
                      }}
                      className="px-3.5 py-1.5 rounded-xl border border-blue-200 bg-blue-50/80 hover:bg-blue-100 text-blue-700 font-bold text-[16px] transition-all cursor-pointer shadow-2xs"
                    >
                      วันนี้
                    </button>
                  </div>

                  {/* Right: Filter & View Mode Switcher */}
                  <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                    {/* Filter Dropdown */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[16px] font-semibold transition-all cursor-pointer ${
                          calendarRoomFilter !== 'all'
                            ? 'bg-blue-50 border-blue-400 text-blue-700'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Filter className="w-4 h-4 text-blue-600" />
                        <span>ตัวกรอง</span>
                        {calendarRoomFilter !== 'all' && (
                          <span className="w-2 h-2 rounded-full bg-blue-600" />
                        )}
                      </button>

                      {isFilterDropdownOpen && (
                        <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-30 space-y-2 animate-in fade-in zoom-in-95 duration-150">
                          <div className="text-[15px] font-bold text-slate-800">กรองตามห้องเรียน</div>
                          <select
                            value={calendarRoomFilter}
                            onChange={(e) => {
                              setCalendarRoomFilter(e.target.value);
                              setIsFilterDropdownOpen(false);
                            }}
                            className="w-full text-[15px] p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          >
                            <option value="all">ห้องเรียนทั้งหมด</option>
                            <option value="DT-LAB 2">DT-LAB 2</option>
                            <option value="IT-302">IT-302</option>
                            <option value="COM-LAB 4">COM-LAB 4</option>
                            <option value="COLA 209">COLA 209</option>
                            <option value="ประชุมใหญ่">ห้องประชุมใหญ่</option>
                          </select>
                        </div>
                      )}
                    </div>

                    {/* View / Schedule Switcher: ตารางเรียน & ไปดูตารางสอบ (ตรงตามภาพ Image 1 ที่ผู้ใช้ต้องการเปลี่ยน) */}
                    <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-[16px] font-semibold shadow-2xs">
                      <button
                        type="button"
                        onClick={() => setActiveTab('classes')}
                        className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg transition-all cursor-pointer ${
                          activeTab === 'classes'
                            ? 'bg-white text-blue-600 font-bold shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        <Calendar className="w-4 h-4 text-blue-600" />
                        <span>ตารางเรียน</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('exams')}
                        className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-slate-600 hover:text-blue-700 hover:bg-white/80 transition-all cursor-pointer"
                        title="คลิกเพื่อไปดูตารางสอบ (แยกหน้าอย่างชัดเจน)"
                      >
                        <ClipboardCheck className="w-4 h-4 text-blue-600" />
                        <span>ไปดูตารางสอบ</span>
                        <ArrowRight className="w-3.5 h-3.5 text-blue-500" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* 4. Main Calendar Views */}
                {calendarViewMode === 'month' ? (
                  /* ==============================================================
                     VIEW 1: MONTHLY CALENDAR GRID (ตามภาพตัวอย่าง media_1794976080192_19cb9746.jpg)
                     ============================================================== */
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <div className="min-w-[980px]">
                        {/* 7 Columns Day Header: อาทิตย์ ถึง เสาร์ */}
                        <div className="grid grid-cols-7 border-b border-slate-200 bg-[#FAFBFD] text-center text-[17px] font-bold text-slate-600">
                          {['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'].map((dName, idx) => (
                            <div
                              key={dName}
                              className={`py-3 px-2 border-r border-slate-200/70 last:border-r-0 ${
                                idx === 0 ? 'text-rose-600' : idx === 6 ? 'text-indigo-600' : 'text-slate-700'
                              }`}
                            >
                              {dName}
                            </div>
                          ))}
                        </div>

                        {/* Calendar 7x5 or 7x6 Grid Cells */}
                        <div className="grid grid-cols-7 divide-y divide-slate-200">
                          {(() => {
                            const curYear = calendarDate.getFullYear();
                            const curMonth = calendarDate.getMonth();
                            const firstDayIndex = new Date(curYear, curMonth, 1).getDay(); // 0 = Sun
                            const daysInMonth = new Date(curYear, curMonth + 1, 0).getDate();
                            const prevMonthDays = new Date(curYear, curMonth, 0).getDate();

                            const totalCells = Math.ceil((firstDayIndex + daysInMonth) / 7) * 7;
                            const cells = [];

                            for (let i = 0; i < totalCells; i++) {
                              const colIdx = i % 7;
                              const isPrevMonth = i < firstDayIndex;
                              const isNextMonth = i >= firstDayIndex + daysInMonth;

                              let dayNum = 0;
                              let cellYear = curYear;
                              let cellMonth = curMonth;

                              if (isPrevMonth) {
                                dayNum = prevMonthDays - firstDayIndex + i + 1;
                                cellMonth = curMonth - 1;
                              } else if (isNextMonth) {
                                dayNum = i - (firstDayIndex + daysInMonth) + 1;
                                cellMonth = curMonth + 1;
                              } else {
                                dayNum = i - firstDayIndex + 1;
                              }

                              const cellDateObj = new Date(cellYear, cellMonth, dayNum);
                              const cellDateStr = `${cellDateObj.getFullYear()}-${String(cellDateObj.getMonth() + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                              const isToday = curYear === 2026 && curMonth === 10 && dayNum === 8 && !isPrevMonth && !isNextMonth;

                              // Filter items for this date
                              const dayItems = schedules.filter((s) => {
                                if (s.isEmpty) return false;
                                if (calendarRoomFilter !== 'all' && (!s.room || !s.room.includes(calendarRoomFilter))) return false;
                                if (s.date) return s.date === cellDateStr;
                                return false;
                              });

                              // Check if date falls in Multi-day Exam Period (Nov 22-25, 2026)
                              const isExamSpanDay = !isPrevMonth && !isNextMonth && dayNum >= 22 && dayNum <= 25;
                              const isExamSpanStart = !isPrevMonth && !isNextMonth && dayNum === 22;

                              cells.push(
                                <div
                                  key={`cell-${i}`}
                                  className={`min-h-[125px] p-1.5 border-r border-slate-200/70 last:border-r-0 flex flex-col justify-between transition-colors relative group ${
                                    isPrevMonth || isNextMonth ? 'bg-slate-50/40 text-slate-300' : 'bg-white hover:bg-blue-50/20'
                                  } ${isToday ? 'bg-blue-50/30' : ''}`}
                                >
                                  {/* Day Number Row */}
                                  <div className="flex items-center justify-between mb-1">
                                    {/* Quick Add Button on cell hover */}
                                    {!isPrevMonth && !isNextMonth ? (
                                      <button
                                        type="button"
                                        onClick={() => handleOpenAddModal(cellDateStr)}
                                        className="w-5 h-5 rounded-md hover:bg-blue-100 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs"
                                        title={`เพิ่มกิจกรรมวันที่ ${dayNum} ${THAI_MONTHS_SHORT[curMonth]}`}
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                      </button>
                                    ) : (
                                      <span />
                                    )}

                                    {/* Number pill */}
                                    {isToday ? (
                                      <div className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[15px] shadow-xs">
                                        {dayNum}
                                      </div>
                                    ) : (
                                      <span
                                        className={`text-[16px] font-semibold px-1 select-none ${
                                          isPrevMonth || isNextMonth
                                            ? 'text-slate-300'
                                            : colIdx === 0
                                            ? 'text-rose-600'
                                            : colIdx === 6
                                            ? 'text-indigo-600'
                                            : 'text-slate-700'
                                        }`}
                                      >
                                        {dayNum}
                                      </span>
                                    )}
                                  </div>

                                  {/* Event Items inside day cell */}
                                  <div className="space-y-1 flex-1">
                                    {/* Spanning Bar for Multi-day Exam (Nov 22 - 25) */}
                                    {isExamSpanDay && (
                                      <div
                                        onClick={() => setActiveTab('exams')}
                                        className={`cursor-pointer text-[13.5px] font-bold text-white bg-[#2563EB] py-1 px-2 shadow-2xs hover:bg-[#1D4ED8] transition-all flex items-center gap-1.5 ${
                                          isExamSpanStart ? 'rounded-l-lg' : ''
                                        } ${dayNum === 25 ? 'rounded-r-lg' : ''}`}
                                        title="สอบปลายภาคเรียน (22-25 พ.ย. 2569) • คลิกเพื่อไปยังหน้าตารางสอบ"
                                      >
                                        {isExamSpanStart && <span>สอบปลายภาคเรียน (ดูตารางสอบ ➔)</span>}
                                        {!isExamSpanStart && (
                                          <span className="opacity-75 truncate text-[12px]">สอบปลายภาค...</span>
                                        )}
                                      </div>
                                    )}

                                    {/* Single-day Event Pills */}
                                    {dayItems.map((evt) => {
                                      // Determine badge theme color: Red for mandatory subjects (วิชาบังคับ), Green for general (วิชาทั่วไป)
                                      let colorClass = 'bg-[#16A34A] text-white hover:bg-green-700'; // Default Green (วิชาทั่วไป)
                                      if (
                                        evt.color === 'red' ||
                                        evt.color === 'rose' ||
                                        evt.category?.includes('บังคับ') ||
                                        evt.name?.includes('บังคับ') ||
                                        evt.category?.includes('จิตอาสา')
                                      ) {
                                        colorClass = 'bg-[#DC2626] text-white hover:bg-red-700'; // Red (วิชาบังคับ)
                                      }

                                      const displayTime = (evt.startTime || evt.time || '').replace(' น.', '').split(/[–-]/)[0];

                                      return (
                                        <div
                                          key={evt.id}
                                          onClick={() => handleOpenDetailModal(evt)}
                                          className={`px-2 py-0.5 rounded-lg text-[13px] font-semibold cursor-pointer truncate shadow-2xs flex items-center gap-1 transition-all ${colorClass}`}
                                          title={`${evt.startTime || evt.time || ''} ${evt.name} (${evt.room || ''})`}
                                        >
                                          {displayTime && (
                                            <span className="font-mono font-bold opacity-90 shrink-0">
                                              {displayTime}
                                            </span>
                                          )}
                                          <span className="truncate">{evt.name}</span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            }
                            return cells;
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : calendarViewMode === 'week' ? (
                  /* ==============================================================
                     VIEW 2: WEEKLY TIMETABLE VIEW WITH DATES
                     ============================================================== */
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto p-4 custom-scrollbar">
                      <div className="min-w-[960px]">
                        <div className="grid grid-cols-7 border-b border-slate-200 pb-3 text-center">
                          {['อาทิตย์ (8 พ.ย.)', 'จันทร์ (9 พ.ย.)', 'อังคาร (10 พ.ย.)', 'พุธ (11 พ.ย.)', 'พฤหัส (12 พ.ย.)', 'ศุกร์ (13 พ.ย.)', 'เสาร์ (14 พ.ย.)'].map((dName, idx) => (
                            <div key={dName} className={`font-bold text-[17px] ${idx === 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                              {dName}
                            </div>
                          ))}
                        </div>

                        {/* Week Period Rows */}
                        <div className="divide-y divide-slate-100 mt-2">
                          {['ช่วงเช้า (08:30–12:00 น.)', 'ช่วงบ่าย (13:00–16:30 น.)', 'ช่วงค่ำ (17:00–20:00 น.)'].map((periodName, pIdx) => {
                            const slotKey = pIdx === 0 ? 'morning' : pIdx === 1 ? 'afternoon' : 'evening';
                            const weekDays = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];

                            return (
                              <div key={periodName} className="py-2.5">
                                <div className="text-[15px] font-bold text-slate-500 mb-1.5 flex items-center gap-1.5">
                                  <Clock className="w-4 h-4 text-blue-500" />
                                  <span>{periodName}</span>
                                </div>
                                <div className="grid grid-cols-7 gap-2">
                                  {weekDays.map((dName) => {
                                    const matching = schedules.filter((s) => !s.isEmpty && s.day === dName && s.timeSlot === slotKey);
                                    return (
                                      <div key={dName} className="min-h-[75px] p-2 rounded-xl bg-slate-50/70 border border-slate-200/70 flex flex-col gap-1.5">
                                        {matching.length > 0 ? (
                                          matching.map((item) => (
                                            <div
                                              key={item.id}
                                              onClick={() => handleOpenDetailModal(item)}
                                              className="p-1.5 rounded-lg bg-white border border-blue-200 shadow-2xs hover:border-blue-400 cursor-pointer text-[13.5px]"
                                            >
                                              <div className="font-bold text-slate-800 truncate">{item.name}</div>
                                              <div className="text-slate-500 text-[12px] flex items-center justify-between mt-0.5">
                                                <span>{item.room}</span>
                                                <span className="font-mono text-blue-600 font-semibold">{item.time?.split(/[–-]/)[0]}</span>
                                              </div>
                                            </div>
                                          ))
                                        ) : (
                                          <span className="text-[13px] text-slate-300 self-center my-auto">-</span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ==============================================================
                     VIEW 3: DAY AGENDA VIEW (มุมมองรายวัน)
                     ============================================================== */
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-[20px] font-bold text-slate-900">
                          กำหนดการประจำวัน • {formatThaiDateWithDay(selectedCalendarDate)}
                        </h3>
                        <p className="text-[16px] text-slate-500">
                          รายการวิชาเรียน การฝึกอบรม และกิจกรรมที่จัดขึ้นในวันนี้
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenAddModal('2026-11-18')}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-[16px] hover:bg-blue-700 flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-4 h-4" />
                        <span>เพิ่มในวันนี้</span>
                      </button>
                    </div>

                    {/* Agenda items list */}
                    <div className="space-y-3">
                      {schedules.filter((s) => !s.isEmpty && (s.date === '2026-11-08' || s.date === '2026-11-18' || s.day === 'พุธ')).length > 0 ? (
                        schedules
                          .filter((s) => !s.isEmpty && (s.date === '2026-11-08' || s.date === '2026-11-18' || s.day === 'พุธ'))
                          .map((item) => (
                            <div
                              key={item.id}
                              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="flex items-start gap-3.5">
                                <div className="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-bold font-mono text-[16px] shrink-0">
                                  {item.time || '09:00 - 12:00'}
                                </div>
                                <div>
                                  <h4 className="text-[19px] font-bold text-slate-900 leading-snug">
                                    {item.name}
                                  </h4>
                                  <div className="flex items-center gap-3 text-[15px] text-slate-500 mt-1 flex-wrap">
                                    <span className="flex items-center gap-1 font-mono text-slate-700">
                                      <BookOpen className="w-4 h-4 text-slate-400" />
                                      {item.code}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <User className="w-4 h-4 text-slate-400" />
                                      {item.instructor}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <MapPin className="w-4 h-4 text-slate-400" />
                                      {item.room}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleOpenDetailModal(item)}
                                  className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[15px] cursor-pointer"
                                >
                                  ดูรายละเอียด
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditModal(item)}
                                  className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[15px] cursor-pointer"
                                >
                                  แก้ไข
                                </button>
                              </div>
                            </div>
                          ))
                      ) : (
                        <div className="text-center py-12 text-slate-400 text-[17px]">
                          ไม่มีตารางเรียนหรือกิจกรรมในวันนี้
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
            ) : (
              <AdminModules activeMenu={activeMenu} onNavigate={(menu) => setActiveMenu(menu)} showToast={showToast} currentUser={currentUser} />
            )}
          </main>

          {/* Bottom Footer */}
          <footer className="mt-auto px-8 py-5 border-t border-[#E2E8F0] bg-white flex flex-col sm:flex-row items-center justify-between text-[18px] font-[400] text-[#64748B] gap-2">
            <div>
              ©TBL REG • ระบบบริหารจัดการการเรียนรู้และทะเบียนพนักงาน
            </div>
            <div className="flex items-center gap-3">
              <span>เวอร์ชัน 2.4.0 ERP</span>
              <span>•</span>
              <span className="text-emerald-700 font-[500]">สถานะเซิร์ฟเวอร์: ปกติ 100%</span>
            </div>
          </footer>
        </div>
      </div>

      {/* ========================================================= */}
      {/* MODAL 1: COURSE DETAILS MODAL                             */}
      {/* ========================================================= */}
      {isDetailModalOpen && selectedCourseForDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="px-2.5 py-0.5 rounded-md font-bold font-mono text-[16px] bg-slate-100 text-slate-800 border border-slate-200">
                    {selectedCourseForDetail.code}
                  </span>
                  {selectedCourseForDetail.status === 'cancelled' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[14px] font-semibold bg-slate-100 text-slate-600 border border-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      ยกเลิกการสอน
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[14px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      ตามกำหนด
                    </span>
                  )}
                  {selectedCourseForDetail.isMiddaySpan && (
                    <span className="px-2 py-0.5 rounded text-[13px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                      ☀️ คาบเริ่มเที่ยง
                    </span>
                  )}
                  {selectedCourseForDetail.isEvening && (
                    <span className="px-2 py-0.5 rounded text-[13px] font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200">
                      🌙 ภาคค่ำ
                    </span>
                  )}
                </div>
                <h3 className="text-[21px] font-bold text-slate-900 leading-snug">
                  {selectedCourseForDetail.name}
                </h3>
                <p className="text-[16px] text-slate-500 mt-0.5">
                  ภาคเรียนที่ 2/2569 • โรงเรียนครูพลวัตน์ Online
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                title="ปิด"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Structured Card 1: กำหนดการและสถานที่ (Schedule & Location with Thai Date) */}
            <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5 space-y-3">
              <div className="text-[16px] font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-200/60 pb-1.5">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>กำหนดการเรียนและห้องเรียน</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[17px]">
                <div className="flex items-start gap-2 sm:col-span-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">วันที่เรียน:</span>
                  <span className="font-bold text-blue-700">
                    {formatThaiDateWithDay(selectedCourseForDetail.date || selectedCourseForDetail.startDate) || (selectedCourseForDetail.day?.startsWith('วัน') ? selectedCourseForDetail.day : `วัน${selectedCourseForDetail.day}`)}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">เวลาเรียน:</span>
                  <span className="font-bold text-slate-800 font-mono">
                    {selectedCourseForDetail.time}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">ห้องเรียน:</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {cleanRoom(selectedCourseForDetail.room)}
                  </span>
                </div>
              </div>
            </div>

            {/* Structured Card 2: ผู้สอนและเอกสารการสอน (Instructor & Materials) */}
            <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">อาจารย์ผู้สอน:</span>
                  <span className="font-bold text-slate-800 text-[17px] flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    {selectedCourseForDetail.instructor}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[16px]">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 min-w-[70px]">เอกสารการสอน:</span>
                  <span className="font-medium text-slate-700">
                    {selectedCourseForDetail.hasSlides ? (
                      <span className="flex items-center gap-1 text-slate-800 font-mono text-[15px]">
                        <FileText className="w-3.5 h-3.5 text-blue-600" />
                        {selectedCourseForDetail.slideUrl || `${selectedCourseForDetail.code}-Lecture.pdf`}
                      </span>
                    ) : (
                      <span className="text-slate-400 italic">ไม่มีเอกสารในระบบ</span>
                    )}
                  </span>
                </div>

                {selectedCourseForDetail.hasSlides && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsDetailModalOpen(false);
                      handleViewSlide(selectedCourseForDetail);
                    }}
                    className="px-2.5 py-1 rounded-lg text-[15px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer shrink-0"
                  >
                    เปิดดูสไลด์
                  </button>
                )}
              </div>
            </div>

            {/* Modal Action Footer: Delete, Toggle Status, Edit */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2.5">
              {/* Delete Button */}
              <button
                type="button"
                onClick={() => handleDeleteSchedule(selectedCourseForDetail.id)}
                className="py-2 px-3 rounded-xl text-[16px] font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/80 border border-rose-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                title="ลบตารางสอนวิชานี้ออกจากระบบ"
              >
                <Trash2 className="w-4 h-4 text-rose-500" />
                <span>ลบตารางสอน</span>
              </button>

              {/* Status Toggle & Edit Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(selectedCourseForDetail.id)}
                  className={`py-2 px-3 rounded-xl border text-[16px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs ${
                    selectedCourseForDetail.status === 'cancelled'
                      ? 'border-blue-200 text-blue-700 bg-blue-50/70 hover:bg-blue-100'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {selectedCourseForDetail.status === 'cancelled' ? (
                    <>
                      <RotateCcw className="w-4 h-4 text-blue-600" />
                      <span>คืนสถานะ</span>
                    </>
                  ) : (
                    <>
                      <X className="w-4 h-4 text-slate-400" />
                      <span>ยกเลิกการสอน</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => setIsDetailModalOpen(false)}
                  className="py-2 px-3.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-[16px] font-semibold transition-colors cursor-pointer"
                >
                  ปิด
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleOpenEditModal(selectedCourseForDetail);
                  }}
                  className="py-2 px-3.5 rounded-xl border border-blue-600 bg-blue-600 hover:bg-blue-700 text-white text-[16px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>แก้ไขตารางสอน</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: ADD SCHEDULE MODAL WITH THAI DATE PICKER         */}
      {/* ========================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-slate-900">
                  เพิ่มตารางสอน / กิจกรรมการเรียน
                </h3>
                
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveAddSchedule} className="space-y-4">
              {/* Row 1: Course & Instructor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อรายวิชา / รหัสวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addFormData.courseName}
                    onChange={(e) => setAddFormData({ ...addFormData, courseName: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อวิชา เช่น DT-301 ทันตกรรมหัตถการพื้นฐาน"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อผู้สอน / วิทยากร <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addFormData.instructor}
                    onChange={(e) => setAddFormData({ ...addFormData, instructor: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อผู้สอน เช่น ดร.A123"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 2: Date & Time Picker (UX/UI Standard Refined Form Card - Image 2 Redesign) */}
              <div className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/70 shadow-2xs space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Col 1: วันที่เรียน / วันที่จัดกิจกรรม */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[16px] font-bold text-slate-800 flex items-center gap-1.5">
                        <Calendar className="w-4.5 h-4.5 text-blue-600" />
                        <span>วันที่เรียน / จัดกิจกรรม <span className="text-rose-500">*</span></span>
                      </label>
                    </div>

                    <input
                      type="date"
                      value={addFormData.date || '2026-11-18'}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cDay = getThaiDayFromDateStr(val);
                        setAddFormData((prev) => ({
                          ...prev,
                          date: val,
                          day: cDay
                        }));
                      }}
                      required
                      className="w-full h-11 px-3.5 text-[16px] font-medium bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer hover:border-slate-400 transition-colors"
                    />

                    {addFormData.date && (
                      <div className="flex items-center gap-1.5 text-[14px] font-bold text-blue-700 bg-blue-50/90 border border-blue-200/80 px-2.5 py-1 rounded-lg shadow-2xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="truncate">{formatThaiDateWithDay(addFormData.date)}</span>
                      </div>
                    )}
                  </div>

                  {/* Col 2: ช่วงเวลาเรียน (Time Range Selector ตามดีไซน์) */}
                  <div className="space-y-1.5">
                    <label className="text-[16px] font-bold text-slate-800 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4.5 h-4.5 text-blue-600" />
                        <span>ช่วงเวลาเรียน <span className="text-rose-500">*</span></span>
                      </span>
                      <span className="text-[13px] font-normal text-slate-400">
                        (เริ่ม – สิ้นสุด)
                      </span>
                    </label>
                    <TimeRangeSelector
                      startTime={addFormData.startTime || '08:30'}
                      endTime={addFormData.endTime || '12:00'}
                      onStartChange={(val) => setAddFormData((prev) => ({ ...prev, startTime: val }))}
                      onEndChange={(val) => setAddFormData((prev) => ({ ...prev, endTime: val }))}
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Room & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ห้องเรียน / สถานที่
                  </label>
                  <input
                    type="text"
                    value={addFormData.room}
                    onChange={(e) => setAddFormData({ ...addFormData, room: e.target.value })}
                    required
                    placeholder="เช่น ห้อง DT-LAB 2 หรือ ออนไลน์"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    หมวดหมู่
                  </label>
                  <select
                    value={addFormData.category}
                    onChange={(e) => setAddFormData({ ...addFormData, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer"
                  >
                    <option value="วิชาบังคับ">วิชาบังคับ</option>
                    <option value="ทันตกรรม / วิทยาศาสตร์">ทันตกรรม / วิทยาศาสตร์</option>
                    <option value="เทคโนโลยีสารสนเทศ IT">เทคโนโลยีสารสนเทศ IT</option>
                    <option value="บริหารธุรกิจ & Logistics">บริหารธุรกิจ & Logistics</option>
                    <option value="ประชุม / แผนงาน">ประชุม / แผนงาน</option>
                    <option value="การฝึกอบรม">การฝึกอบรม</option>
                    <option value="กิจกรรมพิเศษ">กิจกรรมพิเศษ</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Theme Color for Calendar Pill */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  สีป้ายในปฏิทิน
                </label>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {[
                    { id: 'red', name: 'สีแดง (วิชาบังคับ)', bg: 'bg-[#DC2626]', ring: 'ring-red-600' },
                    { id: 'green', name: 'สีเขียว (วิชาทั่วไป)', bg: 'bg-[#16A34A]', ring: 'ring-green-600' }
                  ].map((c) => {
                    const isSelected = addFormData.color === c.id ||
                      (c.id === 'red' && (addFormData.color === 'rose' || addFormData.category?.includes('บังคับ') || addFormData.name?.includes('บังคับ'))) ||
                      (c.id === 'green' && (!addFormData.color || addFormData.color === 'blue' || addFormData.color === 'teal' || addFormData.color === 'amber' || addFormData.color === 'purple' || addFormData.color === 'magenta'));
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setAddFormData((prev) => ({ ...prev, color: c.id }))}
                        className={`px-4 py-2 rounded-xl text-[16px] font-bold text-white transition-all cursor-pointer flex items-center gap-2 ${c.bg} ${
                          isSelected ? `ring-2 ring-offset-2 ${c.ring} scale-105 shadow-xs` : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 text-white stroke-[2.5]" />}
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 5: Slide Link */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  ลิงก์สไลด์ประกอบการสอน (ถ้ามี)
                </label>
                <div className="relative">
                  <Link2 className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={addFormData.slideUrl}
                    onChange={(e) => setAddFormData({ ...addFormData, slideUrl: e.target.value })}
                    placeholder="วางลิงก์เอกสาร หรือสไลด์ประกอบการสอน"
                    className="w-full pl-10 pr-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <p className="text-[15px] text-slate-400">
                  รายการจะปรากฏในปฏิทินของวันที่เลือกทันทีหลังบันทึก
                </p>
                <div className="flex items-center gap-2.5 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2.5 text-[16px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 text-[16px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs hover:shadow transition-all cursor-pointer"
                  >
                    <Plus className="w-4.5 h-4.5" />
                    <span>บันทึกตารางเรียน</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 3: EDIT SCHEDULE MODAL WITH THAI DATE PICKER        */}
      {/* ========================================================= */}
      {isEditModalOpen && selectedCourseForEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-slate-900">
                  แก้ไขตารางสอน / กิจกรรมการเรียน
                </h3>
                <p className="text-[17px] text-slate-500 mt-0.5">
                  แก้ไขรายละเอียดตารางสอนสำหรับ {selectedCourseForEdit.code} {selectedCourseForEdit.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveEditSchedule} className="space-y-4">
              {/* Row 1: Course & Instructor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อรายวิชา / รหัสวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editFormData.courseName}
                    onChange={(e) => setEditFormData({ ...editFormData, courseName: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อวิชา เช่น DT-301 ทันตกรรมหัตถการพื้นฐาน"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อผู้สอน / วิทยากร <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editFormData.instructor}
                    onChange={(e) => setEditFormData({ ...editFormData, instructor: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อผู้สอน เช่น ดร.A123"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 2: Date & Time Picker (UX/UI Standard Refined Form Card - Image 2 Redesign) */}
              <div className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/70 shadow-2xs space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Col 1: วันที่เรียน / วันที่จัดกิจกรรม */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between">
                      <label className="text-[16px] font-bold text-slate-800 flex items-center gap-1.5">
                        <Calendar className="w-4.5 h-4.5 text-blue-600" />
                        <span>วันที่เรียน / จัดกิจกรรม <span className="text-rose-500">*</span></span>
                      </label>
                    </div>

                    <input
                      type="date"
                      value={editFormData.date || '2026-11-18'}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cDay = getThaiDayFromDateStr(val);
                        setEditFormData((prev) => ({
                          ...prev,
                          date: val,
                          day: cDay
                        }));
                      }}
                      required
                      className="w-full h-11 px-3.5 text-[16px] font-medium bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer hover:border-slate-400 transition-colors"
                    />

                    {editFormData.date && (
                      <div className="flex items-center gap-1.5 text-[14px] font-bold text-blue-700 bg-blue-50/90 border border-blue-200/80 px-2.5 py-1 rounded-lg shadow-2xs">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        <span className="truncate">{formatThaiDateWithDay(editFormData.date)}</span>
                      </div>
                    )}
                  </div>

                  {/* Col 2: ช่วงเวลาเรียน (Time Range Selector ตามดีไซน์) */}
                  <div className="space-y-1.5">
                    <label className="text-[16px] font-bold text-slate-800 flex items-center justify-between">
                      <span className="flex items-center gap-1.5">
                        <Clock className="w-4.5 h-4.5 text-blue-600" />
                        <span>ช่วงเวลาเรียน <span className="text-rose-500">*</span></span>
                      </span>
                      <span className="text-[13px] font-normal text-slate-400">
                        (เริ่ม – สิ้นสุด)
                      </span>
                    </label>
                    <TimeRangeSelector
                      startTime={editFormData.startTime || '08:30'}
                      endTime={editFormData.endTime || '12:00'}
                      onStartChange={(val) => setEditFormData((prev) => ({ ...prev, startTime: val }))}
                      onEndChange={(val) => setEditFormData((prev) => ({ ...prev, endTime: val }))}
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Room & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ห้องเรียน / สถานที่
                  </label>
                  <input
                    type="text"
                    value={editFormData.room}
                    onChange={(e) => setEditFormData({ ...editFormData, room: e.target.value })}
                    required
                    placeholder="พิมพ์ห้องเรียน เช่น DT-LAB 2"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    หมวดหมู่
                  </label>
                  <select
                    value={editFormData.category}
                    onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer"
                  >
                    <option value="วิชาบังคับ">วิชาบังคับ</option>
                    <option value="ทันตกรรม / วิทยาศาสตร์">ทันตกรรม / วิทยาศาสตร์</option>
                    <option value="เทคโนโลยีสารสนเทศ IT">เทคโนโลยีสารสนเทศ IT</option>
                    <option value="บริหารธุรกิจ & Logistics">บริหารธุรกิจ & Logistics</option>
                    <option value="ประชุม / แผนงาน">ประชุม / แผนงาน</option>
                    <option value="การฝึกอบรม">การฝึกอบรม</option>
                    <option value="กิจกรรมพิเศษ">กิจกรรมพิเศษ</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Theme Color for Calendar Pill */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  สีป้ายในปฏิทิน
                </label>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {[
                    { id: 'red', name: 'สีแดง (วิชาบังคับ)', bg: 'bg-[#DC2626]', ring: 'ring-red-600' },
                    { id: 'green', name: 'สีเขียว (วิชาทั่วไป)', bg: 'bg-[#16A34A]', ring: 'ring-green-600' }
                  ].map((c) => {
                    const isSelected = editFormData.color === c.id ||
                      (c.id === 'red' && (editFormData.color === 'rose' || editFormData.category?.includes('บังคับ') || editFormData.name?.includes('บังคับ'))) ||
                      (c.id === 'green' && (!editFormData.color || editFormData.color === 'blue' || editFormData.color === 'teal' || editFormData.color === 'amber' || editFormData.color === 'purple' || editFormData.color === 'magenta'));
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setEditFormData((prev) => ({ ...prev, color: c.id }))}
                        className={`px-4 py-2 rounded-xl text-[16px] font-bold text-white transition-all cursor-pointer flex items-center gap-2 ${c.bg} ${
                          isSelected ? `ring-2 ring-offset-2 ${c.ring} scale-105 shadow-xs` : 'opacity-70 hover:opacity-100'
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 text-white stroke-[2.5]" />}
                        <span>{c.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Row 5: Slide Link */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  ลิงก์สไลด์ประกอบการสอน (ถ้ามี)
                </label>
                <div className="relative">
                  <Link2 className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={editFormData.slideUrl}
                    onChange={(e) => setEditFormData({ ...editFormData, slideUrl: e.target.value })}
                    placeholder="วางลิงก์สไลด์ประกอบการสอน (ถ้ามี)"
                    className="w-full pl-10 pr-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <p className="text-[15px] text-slate-400">
                  ข้อมูลจะถูกบันทึกและอัปเดตลงในปฏิทินทันที
                </p>
                <div className="flex items-center gap-2.5 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2.5 text-[16px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 text-[16px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs hover:shadow transition-all cursor-pointer"
                  >
                    <Edit3 className="w-4.5 h-4.5" />
                    <span>บันทึกการแก้ไข</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: ADD EXAM SCHEDULE MODAL                            */}
      {/* ========================================================= */}
      {isAddExamModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-slate-900 flex items-center gap-2">
                  <ClipboardCheck className="w-6 h-6 text-blue-600" />
                  <span>จัดตารางสอบใหม่ (Add Exam Schedule)</span>
                </h3>
                <p className="text-[16px] text-slate-500 mt-0.5">
                  กำหนดรายวิชา วันที่สอบ เวลา และห้องสอบปลายภาคเรียนที่ 2/2569
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsAddExamModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSaveAddExam} className="space-y-4">
              {/* Row 1: Course Selection */}
              <div>
                <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                  เลือกรายวิชาที่จัดสอบ <span className="text-rose-500">*</span>
                </label>
                <select
                  value={examFormData.code}
                  onChange={(e) => {
                    const selCode = e.target.value;
                    const cMap = {
                      'LAW-104': 'วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก',
                      'DRV-101': 'วิชาจิตสำนึกความปลอดภัย มารยาท และจิตวิทยาการบริการ',
                      'LOG-201': 'วิชาการจัดการสินค้าและความปลอดภัยในการขนส่ง',
                      'MEC-202': 'วิชาความรู้เบื้องต้นเกี่ยวกับเครื่องยนต์และการบำรุงรักษารถ',
                      'DRV-203': 'วิชาการขับขี่เชิงป้องกันอุบัติเหตุ'
                    };
                    setExamFormData((prev) => ({
                      ...prev,
                      code: selCode,
                      name: cMap[selCode] || prev.name
                    }));
                  }}
                  className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer font-medium"
                >
                  <option value="LAW-104">LAW-104 • วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก</option>
                  <option value="DRV-101">DRV-101 • วิชาจิตสำนึกความปลอดภัย มารยาท และจิตวิทยาการบริการ</option>
                  <option value="LOG-201">LOG-201 • วิชาการจัดการสินค้าและความปลอดภัยในการขนส่ง</option>
                  <option value="MEC-202">MEC-202 • วิชาความรู้เบื้องต้นเกี่ยวกับเครื่องยนต์และการบำรุงรักษารถ</option>
                  <option value="DRV-203">DRV-203 • วิชาการขับขี่เชิงป้องกันอุบัติเหตุ</option>
                </select>
              </div>

              {/* Row 2: Date & Time Section (UX/UI Form Card) */}
              <div className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/70 shadow-2xs space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[16px] font-bold text-slate-800 flex items-center gap-1.5">
                      <Calendar className="w-4.5 h-4.5 text-blue-600" />
                      <span>วันที่สอบ <span className="text-rose-500">*</span></span>
                    </label>
                    <input
                      type="date"
                      value={examFormData.isoDate || '2026-11-22'}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cDay = getThaiDayFromDateStr(val);
                        setExamFormData((prev) => ({
                          ...prev,
                          isoDate: val,
                          date: formatThaiDate(val),
                          day: cDay
                        }));
                      }}
                      required
                      className="w-full h-11 px-3.5 text-[16px] font-medium bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer"
                    />
                    <div className="text-[13.5px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-lg inline-block">
                      {examFormData.day ? `วัน${examFormData.day}` : ''} {examFormData.date}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[16px] font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock className="w-4.5 h-4.5 text-blue-600" />
                      <span>เวลาสอบ <span className="text-rose-500">*</span></span>
                    </label>
                    <select
                      value={examFormData.time}
                      onChange={(e) => setExamFormData((prev) => ({ ...prev, time: e.target.value }))}
                      className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer font-mono font-medium"
                    >
                      <option value="09:00 - 12:00 น.">09:00 - 12:00 น. (ช่วงเช้า 3 ชม.)</option>
                      <option value="13:00 - 16:00 น.">13:00 - 16:00 น. (ช่วงบ่าย 3 ชม.)</option>
                      <option value="08:30 - 16:30 น.">08:30 - 16:30 น. (สอบปฏิบัติการเต็มวัน)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 3: Exam Type & Room */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    ประเภทการสอบ
                  </label>
                  <select
                    value={examFormData.type}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, type: e.target.value }))}
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer"
                  >
                    <option value="สอบปลายภาค (Final Examination)">สอบปลายภาค (Final Examination)</option>
                    <option value="สอบปฏิบัติการ (Practical Assessment)">สอบปฏิบัติการ (Practical Assessment)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    ห้องสอบ / ศูนย์สอบ
                  </label>
                  <input
                    type="text"
                    value={examFormData.room}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, room: e.target.value }))}
                    required
                    placeholder="เช่น ห้องสอบ DT-HALL 1 หรือ IT-302"
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 4: Seats & Proctor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    จำนวนที่นั่งสอบ / แถวที่นั่ง
                  </label>
                  <input
                    type="text"
                    value={examFormData.seats}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, seats: e.target.value }))}
                    placeholder="เช่น 45 ที่นั่ง (แถว A1-D10)"
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    กรรมการคุมสอบ / ผู้กำกับห้องสอบ
                  </label>
                  <input
                    type="text"
                    value={examFormData.proctor}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, proctor: e.target.value }))}
                    placeholder="เช่น ดร.ปกรณ์ เก่งสุดยอด"
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <p className="text-[15px] text-slate-400">
                  กำหนดการสอบจะปรากฏในตารางสอบทันทีหลังบันทึก
                </p>
                <div className="flex items-center gap-2.5 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setIsAddExamModalOpen(false)}
                    className="px-4 py-2.5 text-[16px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 text-[16px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs hover:shadow transition-all cursor-pointer"
                  >
                    <Plus className="w-4.5 h-4.5" />
                    <span>บันทึกตารางสอบ</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL: EDIT EXAM SCHEDULE MODAL                           */}
      {/* ========================================================= */}
      {isEditExamModalOpen && selectedExam && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-slate-900 flex items-center gap-2">
                  <Edit3 className="w-6 h-6 text-blue-600" />
                  <span>แก้ไขกำหนดการสอบ (Edit Exam Schedule)</span>
                </h3>
                <p className="text-[16px] text-slate-500 mt-0.5">
                  แก้ไขข้อมูล {selectedExam.code} {selectedExam.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditExamModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSaveEditExam} className="space-y-4">
              {/* Row 1: Course Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    รหัสวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={examFormData.code}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, code: e.target.value }))}
                    required
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs font-mono font-bold"
                  />
                </div>
                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    ชื่อวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={examFormData.name}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, name: e.target.value }))}
                    required
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs font-medium"
                  />
                </div>
              </div>

              {/* Row 2: Date & Time Section */}
              <div className="p-4 rounded-2xl border border-slate-200/90 bg-slate-50/70 shadow-2xs space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[16px] font-bold text-slate-800 flex items-center gap-1.5">
                      <Calendar className="w-4.5 h-4.5 text-blue-600" />
                      <span>วันที่สอบ <span className="text-rose-500">*</span></span>
                    </label>
                    <input
                      type="date"
                      value={examFormData.isoDate || '2026-11-22'}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cDay = getThaiDayFromDateStr(val);
                        setExamFormData((prev) => ({
                          ...prev,
                          isoDate: val,
                          date: formatThaiDate(val),
                          day: cDay
                        }));
                      }}
                      required
                      className="w-full h-11 px-3.5 text-[16px] font-medium bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer"
                    />
                    <div className="text-[13.5px] font-semibold text-blue-700 bg-blue-50 border border-blue-200 px-2.5 py-0.5 rounded-lg inline-block">
                      {examFormData.day ? `วัน${examFormData.day}` : ''} {examFormData.date}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[16px] font-bold text-slate-800 flex items-center gap-1.5">
                      <Clock className="w-4.5 h-4.5 text-blue-600" />
                      <span>เวลาสอบ <span className="text-rose-500">*</span></span>
                    </label>
                    <select
                      value={examFormData.time}
                      onChange={(e) => setExamFormData((prev) => ({ ...prev, time: e.target.value }))}
                      className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer font-mono font-medium"
                    >
                      <option value="09:00 - 12:00 น.">09:00 - 12:00 น. (ช่วงเช้า 3 ชม.)</option>
                      <option value="13:00 - 16:00 น.">13:00 - 16:00 น. (ช่วงบ่าย 3 ชม.)</option>
                      <option value="08:30 - 16:30 น.">08:30 - 16:30 น. (สอบปฏิบัติการเต็มวัน)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 3: Exam Type & Room */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    ประเภทการสอบ
                  </label>
                  <select
                    value={examFormData.type}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, type: e.target.value }))}
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs cursor-pointer"
                  >
                    <option value="สอบปลายภาค (Final Examination)">สอบปลายภาค (Final Examination)</option>
                    <option value="สอบปฏิบัติการ (Practical Assessment)">สอบปฏิบัติการ (Practical Assessment)</option>
                  </select>
                </div>

                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    ห้องสอบ / ศูนย์สอบ
                  </label>
                  <input
                    type="text"
                    value={examFormData.room}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, room: e.target.value }))}
                    required
                    placeholder="เช่น ห้องสอบ DT-HALL 1 หรือ IT-302"
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 4: Seats & Proctor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    จำนวนที่นั่งสอบ / แถวที่นั่ง
                  </label>
                  <input
                    type="text"
                    value={examFormData.seats}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, seats: e.target.value }))}
                    placeholder="เช่น 45 ที่นั่ง (แถว A1-D10)"
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[16px] font-bold text-slate-800 mb-1.5 block">
                    กรรมการคุมสอบ / ผู้กำกับห้องสอบ
                  </label>
                  <input
                    type="text"
                    value={examFormData.proctor}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, proctor: e.target.value }))}
                    placeholder="เช่น ดร.ปกรณ์ เก่งสุดยอด"
                    className="w-full h-11 px-3.5 text-[16px] bg-white border border-slate-300 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 shadow-2xs"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <p className="text-[15px] text-slate-400">
                  ข้อมูลจะถูกบันทึกและอัปเดตลงในตารางสอบทันที
                </p>
                <div className="flex items-center gap-2.5 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setIsEditExamModalOpen(false)}
                    className="px-4 py-2.5 text-[16px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-5 py-2.5 text-[16px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs hover:shadow transition-all cursor-pointer"
                  >
                    <Edit3 className="w-4.5 h-4.5" />
                    <span>บันทึกการแก้ไข</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {isPrintModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 animate-in fade-in duration-150">
          <div className="bg-white rounded-md shadow-lg border border-[#CBD5E1] max-w-2xl w-full overflow-hidden">
            <div className="px-6 py-4 bg-[#142B4A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-blue-200" />
                <h3 className="text-[24px] font-[600]">พิมพ์ตารางสอนประจำสัปดาห์</h3>
              </div>
              <button
                onClick={() => setIsPrintModalOpen(false)}
                className="text-[#94A3B8] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 max-h-[70vh] overflow-y-auto">
              <div className="p-6 border border-[#CBD5E1] rounded-md space-y-4 bg-white">
                <div className="text-center pb-4 border-b border-[#E2E8F0]">
                  <h4 className="text-[24px] font-[700] text-[#1E293B] uppercase tracking-wide">
                    TBL REG - Thai Beverage Logistics
                  </h4>
                  <p className="text-[18px] font-[400] text-[#64748B]">
                    ตารางสอนและคาบเรียนประจำสัปดาห์ ภาคการศึกษาที่ 1/2568
                  </p>
                  <p className="text-[16px] text-slate-400 mt-1">
                    พิมพ์เมื่อ {new Date().toLocaleDateString('th-TH')} • จำนวนวิชา: {activeCourses.length} รายวิชา
                  </p>
                </div>

                <div className="space-y-2 text-[20px]">
                  {DAYS.map((d) => {
                    const dayCourses = activeCourses.filter((c) => c.day === d.name);
                    return (
                      <div key={d.name} className="py-2 border-b border-slate-100 flex items-start gap-4">
                        <span className="font-[600] w-20 text-[#1E293B]">{d.name}:</span>
                        <div className="flex-1 space-y-1">
                          {dayCourses.length > 0 ? (
                            dayCourses.map((c) => (
                              <div key={c.id} className="flex items-center justify-between">
                                <span className="font-[500] text-[#1E293B]">
                                  {c.time} • {c.code} {c.name} ({c.sec})
                                </span>
                                <span className="text-[#64748B]">
                                  {c.instructor} [{cleanRoom(c.room)}]
                                </span>
                              </div>
                            ))
                          ) : (
                            <span className="text-slate-400 italic">ไม่มีการเรียนการสอน</span>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex justify-between items-center">
              <span className="text-[18px] text-[#64748B]">
                รองรับกระดาษมาตรฐาน A4 แนวนอนและแนวตั้ง
              </span>
              <div className="flex gap-2">
                <button
                  onClick={() => setIsPrintModalOpen(false)}
                  className="px-4 py-2 text-[20px] font-[600] text-[#64748B] hover:bg-slate-200 rounded-md"
                >
                  ปิด
                </button>
                <button
                  onClick={() => {
                    window.print();
                    setIsPrintModalOpen(false);
                  }}
                  className="px-5 py-2 text-[20px] font-[600] bg-[#2B65B6] text-white rounded-md hover:bg-[#235396] shadow-xs"
                >
                  พิมพ์ตารางสอน (Print)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 5: SLIDE PREVIEW MODAL                              */}
      {/* ========================================================= */}
      {isSlideModalOpen && selectedSlideItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 animate-in fade-in duration-150">
          <div className="bg-white rounded-md shadow-lg border border-[#CBD5E1] max-w-lg w-full overflow-hidden">
            <div className="px-6 py-4 bg-[#142B4A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-200" />
                <h3 className="text-[24px] font-[600]">
                  เอกสารประกอบการสอน: {selectedSlideItem.code}
                </h3>
              </div>
              <button
                onClick={() => setIsSlideModalOpen(false)}
                className="text-[#94A3B8] hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="p-4 rounded-md bg-[#F8FAFC] border border-[#CBD5E1] flex items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-rose-100 text-rose-700 flex items-center justify-center font-bold text-xs uppercase">
                  PDF
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-[600] text-[#1E293B] text-[20px] truncate">
                    {selectedSlideItem.slideUrl || `${selectedSlideItem.code}-Handout.pdf`}
                  </div>
                  <div className="text-[16px] text-[#64748B]">
                    ขนาด: 14.8 MB • อัปเดตล่าสุด: สัปดาห์นี้ • {selectedSlideItem.instructor}
                  </div>
                </div>
              </div>

              <div className="text-[18px] text-[#475569] leading-relaxed bg-blue-50/50 p-3.5 rounded-md border border-blue-200">
                <span className="font-[600] text-[#142B4A] block mb-1">
                  หัวข้อบทเรียนประจำวิชา:
                </span>
                {selectedSlideItem.name} บรรยายโดย {selectedSlideItem.instructor} ณ {selectedSlideItem.room}
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8FAFC] border-t border-[#E2E8F0] flex justify-end gap-3">
              <button
                onClick={() => setIsSlideModalOpen(false)}
                className="px-4 py-2 text-[20px] font-[600] text-[#64748B] hover:bg-slate-200 rounded-md"
              >
                ปิด
              </button>
              <button
                onClick={() => {
                  showToast(`ดาวน์โหลดไฟล์ ${selectedSlideItem.code} เรียบร้อยแล้ว`);
                  setIsSlideModalOpen(false);
                }}
                className="px-5 py-2 text-[20px] font-[600] bg-[#2B65B6] text-white rounded-md hover:bg-[#235396] shadow-xs flex items-center gap-2"
              >
                <Download className="w-4 h-4" />
                <span>ดาวน์โหลดเอกสาร</span>
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ========================================================= */}
      {/* Modal: Change / Edit Profile Photo */}
      {/* ========================================================= */}
      {isChangePhotoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center">
                  <Camera className="w-5 h-5" />
                </div>
                <h3 className="text-[22px] font-[700] text-[#1E293B]">จัดการรูปภาพโปรไฟล์</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsChangePhotoModalOpen(false);
                  setTempPhotoPreview(null);
                  setPhotoError('');
                }}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-5">
              {/* Photo Preview Center */}
              <div className="flex flex-col items-center">
                <div className="relative w-32 h-32 rounded-2xl overflow-hidden bg-[#142B4A] text-white font-[700] text-[40px] flex items-center justify-center shadow-md border-4 border-white ring-2 ring-slate-200">
                  {tempPhotoPreview ? (
                    <img
                      src={tempPhotoPreview}
                      alt="รูปตัวอย่าง"
                      className="w-full h-full object-cover"
                    />
                  ) : profileImage ? (
                    <img
                      src={profileImage}
                      alt="รูปโปรไฟล์ปัจจุบัน"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>ผร</span>
                  )}
                </div>
                <p className="mt-3 text-[16px] text-slate-500 font-[400] text-center">
                  {tempPhotoPreview
                    ? 'รูปภาพตัวอย่างที่เลือก (กด "บันทึกรูปภาพ" เพื่อยืนยัน)'
                    : profileImage
                    ? 'รูปภาพโปรไฟล์ปัจจุบัน'
                    : 'ยังไม่มีรูปโปรไฟล์ (แสดงตัวอักษรย่อ)'}
                </p>
              </div>

              {/* Upload Drop Zone / Button */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDraggingPhoto(true);
                }}
                onDragLeave={() => setIsDraggingPhoto(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDraggingPhoto(false);
                  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    processSelectedFile(e.dataTransfer.files[0]);
                  }
                }}
                onClick={() => photoInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${
                  isDraggingPhoto
                    ? 'border-blue-500 bg-blue-50/60'
                    : 'border-slate-300 hover:border-blue-400 hover:bg-slate-50'
                }`}
              >
                <input
                  ref={photoInputRef}
                  type="file"
                  accept="image/png, image/jpeg, image/jpg, image/webp"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <div className="w-10 h-10 mx-auto rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mb-2">
                  <Upload className="w-5 h-5" />
                </div>
                <p className="text-[18px] font-[600] text-slate-700">
                  คลิกเพื่อเลือกไฟล์ หรือลากรูปมาวางที่นี่
                </p>
                <p className="text-[15px] font-[400] text-slate-400 mt-1">
                  รองรับ JPG, JPEG, PNG, WebP (ขนาดไฟล์ไม่เกิน 5 MB)
                </p>
              </div>

              {/* Error Message */}
              {photoError && (
                <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-[16px] font-[500] flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{photoError}</span>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-100 flex items-center justify-between gap-3">
              <div>
                {(profileImage || tempPhotoPreview) && (
                  <button
                    type="button"
                    onClick={handleRemovePhoto}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-rose-600 hover:bg-rose-50 text-[17px] font-[600] border border-rose-200 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>ลบรูป</span>
                  </button>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsChangePhotoModalOpen(false);
                    setTempPhotoPreview(null);
                    setPhotoError('');
                  }}
                  className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-200/70 text-[17px] font-[600] transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="button"
                  disabled={!tempPhotoPreview}
                  onClick={handleConfirmSavePhoto}
                  className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-white text-[17px] font-[600] transition-colors shadow-xs cursor-pointer ${
                    tempPhotoPreview
                      ? 'bg-[#2563EB] hover:bg-blue-700'
                      : 'bg-slate-300 cursor-not-allowed text-slate-500'
                  }`}
                >
                  <Check className="w-4 h-4" />
                  <span>บันทึกรูปภาพ</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* Modal: View Admin Profile */}
      {/* ========================================================= */}
      {isViewProfileModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center">
                  <User className="w-5 h-5" />
                </div>
                <h3 className="text-[22px] font-[700] text-[#1E293B]">ข้อมูลส่วนตัวผู้ดูแลระบบ</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsViewProfileModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#142B4A] text-white font-[700] text-[24px] flex items-center justify-center shrink-0 border border-slate-200">
                  {profileImage ? (
                    <img src={profileImage} alt="รูปโปรไฟล์" className="w-full h-full object-cover" />
                  ) : (
                    <span>ผร</span>
                  )}
                </div>
                <div>
                  <h4 className="text-[20px] font-[700] text-slate-900">ผู้ดูแลระบบ TBL</h4>
                  <p className="text-[16px] text-slate-500">Super Administrator</p>
                  <span className="inline-block mt-1 px-2.5 py-0.5 rounded-full text-[13px] font-[600] bg-emerald-50 text-emerald-700 border border-emerald-200">
                    สถานะ: ใช้งานอยู่ (Active)
                  </span>
                </div>
              </div>

              <div className="space-y-3 text-[17px]">
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-[400]">ชื่อผู้ใช้งาน (Username)</span>
                  <span className="text-slate-800 font-[600]">admin</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-[400]">อีเมล (Email)</span>
                  <span className="text-slate-800 font-[600]">admin@tbl.ac.th</span>
                </div>
                <div className="flex justify-between py-2 border-b border-slate-100">
                  <span className="text-slate-500 font-[400]">สิทธิ์การเข้าถึง</span>
                  <span className="text-slate-800 font-[600]">ผู้ดูแลระบบส่วนกลาง (Full Access)</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-slate-500 font-[400]">ระบบที่รับผิดชอบ</span>
                  <span className="text-slate-800 font-[600]">TBL Registration System</span>
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-100 flex justify-end">
              <button
                type="button"
                onClick={() => setIsViewProfileModalOpen(false)}
                className="px-5 py-2 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-700 text-[17px] font-[600] transition-colors cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* Modal: Change Password */}
      {/* ========================================================= */}
      {isChangePasswordModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-[#F8FAFC]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center">
                  <Lock className="w-5 h-5" />
                </div>
                <h3 className="text-[22px] font-[700] text-[#1E293B]">เปลี่ยนรหัสผ่าน</h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setIsChangePasswordModalOpen(false);
                  setPasswordError('');
                }}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-200/60 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePassword}>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-[17px] font-[600] text-slate-700 mb-1">
                    รหัสผ่านปัจจุบัน <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordForm.currentPassword}
                    onChange={(e) =>
                      setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))
                    }
                    placeholder="กรอกรหัสผ่านปัจจุบัน"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-[18px] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[17px] font-[600] text-slate-700 mb-1">
                    รหัสผ่านใหม่ <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordForm.newPassword}
                    onChange={(e) =>
                      setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))
                    }
                    placeholder="อย่างน้อย 6 ตัวอักษร"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-[18px] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-[17px] font-[600] text-slate-700 mb-1">
                    ยืนยันรหัสผ่านใหม่ <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="password"
                    value={passwordForm.confirmPassword}
                    onChange={(e) =>
                      setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))
                    }
                    placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                    className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-[18px] focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                {passwordError && (
                  <div className="p-3 bg-rose-50 border border-rose-200 rounded-lg text-rose-700 text-[16px] font-[500] flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{passwordError}</span>
                  </div>
                )}
              </div>

              <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-100 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsChangePasswordModalOpen(false);
                    setPasswordError('');
                  }}
                  className="px-4 py-2 rounded-lg text-slate-600 hover:bg-slate-200/70 text-[17px] font-[600] transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-blue-700 text-white text-[17px] font-[600] transition-colors shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>บันทึกรหัสผ่าน</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );

  // Helper renderer for each schedule slot cell
  function renderSlotCell(dayName, timeSlot) {
    const slotCourses = schedules.filter((s) => {
      if (s.day !== dayName || s.timeSlot !== timeSlot || s.isEmpty) return false;
      if (!matchesSearch(s)) return false;
      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && (!s.category || !s.category.includes(categoryFilter))) return false;
      return true;
    });

    if (slotCourses.length > 0) {
      return (
        <div className="space-y-2.5">
          {slotCourses.map((course) => renderCourseCard(course, timeSlot))}
        </div>
      );
    }

    // Empty slot
    const emptyItem = schedules.find((s) => s.day === dayName && s.timeSlot === timeSlot && s.isEmpty);
    const hasUnfilteredCourses = schedules.some((s) => s.day === dayName && s.timeSlot === timeSlot && !s.isEmpty);

    let emptyLabel = 'ไม่มีการเรียนการสอน (ช่วงว่าง)';
    if (timeSlot === 'evening') {
      emptyLabel = 'ไม่มีคาบเรียนนอกเวลา (ช่วงค่ำ)';
    } else if (hasUnfilteredCourses) {
      emptyLabel = 'ไม่พบวิชาตามตัวกรองที่เลือก';
    } else if (emptyItem?.emptyNote) {
      emptyLabel = emptyItem.emptyNote;
    }

    return (
      <div
        onClick={() => handleOpenAddForSlot(dayName, timeSlot)}
        className={`group relative h-full min-h-[116px] rounded-md border border-dashed p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-150 ${
          timeSlot === 'evening'
            ? 'border-indigo-200 bg-indigo-50/20 hover:bg-indigo-50/40 hover:border-indigo-400'
            : 'border-[#CBD5E1] bg-[#F8FAFC] hover:bg-blue-50/30 hover:border-[#2563EB]'
        }`}
      >
        {timeSlot === 'evening' ? (
          <Moon className="w-4 h-4 text-indigo-400 group-hover:text-indigo-600 mb-1 transition-colors" />
        ) : (
          <Coffee className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] mb-1 transition-colors" />
        )}
        <span className={`text-[18px] font-[400] transition-colors ${
          timeSlot === 'evening'
            ? 'text-indigo-900/70 group-hover:text-indigo-800'
            : 'text-[#64748B] group-hover:text-[#1E293B]'
        }`}>
          {emptyLabel}
        </span>
        <div className={`mt-1.5 opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[18px] font-[600] transition-opacity ${
          timeSlot === 'evening' ? 'text-indigo-700' : 'text-[#2563EB]'
        }`}>
          <Plus className="w-4 h-4" />
          <span>{timeSlot === 'evening' ? 'จัดตารางเรียนภาคค่ำ' : 'คลิกเพื่อจัดตาราง'}</span>
        </div>
      </div>
    );
  }

  // Course card renderer
  function renderCourseCard(item, timeSlot) {
    const isCancelled = item.status === 'cancelled';
    const isMatched = matchesSearch(item);
    const isEvening = item.isEvening || timeSlot === 'evening' || (item.startTime && parseInt(item.startTime.split(':')[0], 10) >= 17);
    const isMidday = item.isMiddaySpan || item.startTime === '12:00' || (item.time && item.time.includes('12:00'));

    let cardBorderClasses = 'bg-white border-[#CBD5E1] border-l-4 border-l-[#2563EB] hover:border-blue-400 shadow-xs';
    if (isCancelled) {
      cardBorderClasses = 'bg-rose-50/25 border-rose-200 border-l-4 border-l-rose-500 hover:border-rose-300 shadow-xs';
    } else if (isEvening) {
      cardBorderClasses = 'bg-white border-[#CBD5E1] border-l-4 border-l-indigo-600 hover:border-indigo-400 shadow-xs';
    } else if (isMidday) {
      cardBorderClasses = 'bg-white border-[#CBD5E1] border-l-4 border-l-amber-500 hover:border-amber-400 shadow-xs';
    }

    return (
      <div
        key={item.id}
        onClick={() => handleOpenDetailModal(item)}
        className={`relative group rounded-md p-3.5 border transition-colors duration-150 cursor-pointer ${
          !isMatched && searchQuery.trim() ? 'opacity-30' : ''
        } ${cardBorderClasses}`}
      >
        {/* Line 1: Course Code, Badges, Name, Status */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2 py-0.5 rounded-md font-bold font-mono text-[18px] border ${
                isCancelled
                  ? 'bg-rose-50 text-rose-700 border-rose-200'
                  : 'bg-slate-100 text-[#1E293B] border-[#CBD5E1]'
              }`}>
                {item.code}
              </span>

              {isMidday && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[16px] font-[500] bg-amber-50 text-amber-800 border border-amber-200">
                  คาบเริ่มเที่ยง
                </span>
              )}

              {isEvening && (
                <span className="inline-flex items-center px-2 py-0.5 rounded text-[16px] font-[600] bg-indigo-50 text-indigo-800 border border-indigo-200">
                  ภาคค่ำ
                </span>
              )}

              <span className="font-[600] text-[#1E293B] text-[20px] leading-tight">
                {item.name}
              </span>
              <span className="text-[18px] font-[400] text-[#64748B]">
                ({item.sec})
              </span>
            </div>

            {/* Line 2: Instructor & Room */}
            <div className="flex items-center gap-2 text-[18px] text-[#475569] mt-2 font-[400]">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>{item.instructor}</span>
              </span>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1.5 font-[500] text-[#1E293B]">
                <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                <span>{item.room}</span>
              </span>
            </div>
          </div>

          {/* Status Badge */}
          <div className="flex-shrink-0">
            {isCancelled ? (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[16px] font-[600] bg-rose-50 text-rose-700 border border-rose-200">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                ยกเลิกการสอน
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded text-[16px] font-[600] bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                ตามกำหนด
              </span>
            )}
          </div>
        </div>

        {/* Line 3: Time with clock icon */}
        <div className="flex items-center gap-1.5 text-[18px] text-[#64748B] mt-2 font-[400]">
          <Clock className="w-3.5 h-3.5 text-slate-400" />
          <span className="font-[500] text-[#1E293B]">{item.time}</span>
          {isEvening && (
            <span className="text-[16px] text-indigo-700 font-[600] bg-indigo-50 px-1.5 py-0.5 rounded border border-indigo-200">
              5 โมงเย็น – 2 ทุ่ม
            </span>
          )}
        </div>

        {/* Line 4: Material link + Action button */}
        <div className="mt-3 pt-2.5 border-t border-[#E2E8F0] flex items-center justify-between text-[18px]">
          <div>
            {item.hasSlides ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleViewSlide(item);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-[18px] font-[600] text-[#2563EB] bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                <span>ดูสไลด์</span>
              </button>
            ) : (
              <span className="inline-flex items-center gap-1 text-[18px] text-[#64748B]">
                <FileX className="w-3.5 h-3.5 text-slate-400" />
                <span>ไม่มีเอกสารประกอบ</span>
              </span>
            )}
          </div>

          {/* Action Buttons: Quick Edit & Toggle Cancel */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleOpenEditModal(item);
              }}
              className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[18px] font-[600] bg-white hover:bg-slate-100 text-[#1E293B] border border-[#CBD5E1] transition-colors cursor-pointer"
              title="แก้ไขตารางสอน"
            >
              <Edit3 className="w-3.5 h-3.5 text-slate-500" />
              <span>แก้ไข</span>
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                handleToggleStatus(item.id);
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[18px] font-[600] transition-colors cursor-pointer ${
                isCancelled
                  ? 'bg-blue-50 hover:bg-blue-100 text-[#2563EB] border border-blue-200'
                  : 'bg-white hover:bg-rose-50 text-rose-600 border border-[#CBD5E1] hover:border-rose-200'
              }`}
            >
              {isCancelled ? (
                <>
                  <RotateCcw className="w-3.5 h-3.5 text-[#2563EB]" />
                  <span>คืนสถานะ</span>
                </>
              ) : (
                <>
                  <X className="w-3.5 h-3.5 text-slate-400" />
                  <span>ยกเลิก</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }
}
