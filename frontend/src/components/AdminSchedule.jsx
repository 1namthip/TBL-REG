import React, { useState, useEffect, useMemo, useRef } from 'react';
import AdminCourses from './AdminCourses';
import AdminModules from './AdminModules';
import AdminLearningCard from './AdminLearningCard';
import AdminRegistration from './AdminRegistration';
import AdminEmployeeCertify from './AdminEmployeeCertify';
import AdminTrainingStatus from './AdminTrainingStatus';
import AdminGrades from './AdminGrades';
import AdminProjects from './AdminProjects';
import AdminNotifications from './AdminNotifications';
import AdminReports from './AdminReports';
import AdminUsersPermissions from './AdminUsersPermissions';
import AdminAuditLog from './AdminAuditLog';
import AdminTerms from './AdminTerms';
import AdminSettings from './AdminSettings';
import FontSizeControl from './FontSizeControl';
import employeeAuthService from '../services/employeeAuthService';
import adminAlertsService from '../services/adminAlertsService';
import tblLogo from '../assets/tbl-logo.png';
import tblRegLogo from '../assets/tbl-reg-white-logo.png';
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
  Table,
  Phone,
  Mail,
  Stethoscope,
  UserCheck
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';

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

// Modern Instructors Data (Clinic & Enterprise Schedule Dashboard Specification)
const MODERN_INSTRUCTORS = [
  {
    id: 'inst-1',
    name: 'ดร. กิตติพงษ์ สิทธิชัย',
    title: 'Dr. Clarence Hamilton',
    role: 'Therapist',
    thaiRole: 'ผู้เชี่ยวชาญโลจิสติกส์และการขนส่ง',
    specialty: 'Logistics, Fleet Safety, Transport Law',
    phone: '+44 (0) 7887 665 588',
    email: 'irenefleming@gmail.com',
    empId: '000345678',
    cardNo: '1267678',
    conditions: 'Alergies, Astma, Coronary Heart Disease',
    age: '38 years old',
    hours: '185',
    coursesCount: '83',
    rating: 'AB+',
    color: 'emerald',
    badgeBg: 'bg-emerald-100 text-emerald-700',
    iconBg: 'bg-emerald-500'
  },
  {
    id: 'inst-2',
    name: 'อ. ชนิกานต์ สุขสวัสดิ์',
    title: 'Dr. Brett Hoffman',
    role: 'Surgeon',
    thaiRole: 'วิศวกรรมยานยนต์และความปลอดภัย',
    specialty: 'Defensive Driving, Vehicle Maintenance, Fleet Management',
    phone: '+44 (0) 7887 665 589',
    email: 'brett.hoffman@tbl.co.th',
    empId: '000345679',
    cardNo: '1267679',
    conditions: 'Hypertension, Fleet Safety Certified',
    age: '42 years old',
    hours: '172',
    coursesCount: '78',
    rating: 'O+',
    color: 'amber',
    badgeBg: 'bg-amber-100 text-amber-700',
    iconBg: 'bg-amber-500'
  },
  {
    id: 'inst-3',
    name: 'อ. มนูญ มหาวงศ์',
    title: 'Dr. Miguel Leonard',
    role: 'Hematologist',
    thaiRole: 'ระบบสารสนเทศและการวิเคราะห์ข้อมูล',
    specialty: 'System Analysis, Database, Data Science & AI',
    phone: '+44 (0) 7887 665 590',
    email: 'miguel.leonard@tbl.co.th',
    empId: '000345680',
    cardNo: '1267680',
    conditions: 'Vision Correction, Analytics Lead',
    age: '35 years old',
    hours: '168',
    coursesCount: '74',
    rating: 'B+',
    color: 'sky',
    badgeBg: 'bg-sky-100 text-sky-700',
    iconBg: 'bg-sky-500'
  },
  {
    id: 'inst-4',
    name: 'อ. มณฑิรา หิรัญโรจน์',
    title: 'Dr. Mamie Holloway',
    role: 'Rehabilitologist',
    thaiRole: 'การฟื้นฟูทักษะและจิตวิทยาการบริการ',
    specialty: 'Service Psychology, Compliance & Driver Wellness',
    phone: '+44 (0) 7887 665 591',
    email: 'mamie.holloway@tbl.co.th',
    empId: '000345681',
    cardNo: '1267681',
    conditions: 'Ergonomics Consultant, Wellness Certified',
    age: '40 years old',
    hours: '190',
    coursesCount: '86',
    rating: 'A+',
    color: 'indigo',
    badgeBg: 'bg-indigo-100 text-indigo-700',
    iconBg: 'bg-indigo-500'
  }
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
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[17px] font-semibold border transition-all cursor-pointer shadow-2xs ${startOpen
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
                  className={`w-full text-left px-4 py-2 text-[16px] font-medium transition-colors cursor-pointer flex items-center justify-between ${curStart === t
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
            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-[17px] font-semibold border transition-all cursor-pointer shadow-2xs ${endOpen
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
                  className={`w-full text-left px-4 py-2 text-[16px] font-medium transition-colors cursor-pointer flex items-center justify-between ${curEnd === t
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

const SCHEDULE_CATEGORIES = [
  { value: 'วิชาทั่วไป', label: 'วิชาทั่วไป (General Subject)', color: 'blue' },
  { value: 'วิชาบังคับ', label: 'วิชาบังคับ (Mandatory Subject)', color: 'green' }
];

function getScheduleCategoryKey(item) {
  if (!item) return 'วิชาทั่วไป';
  const raw = (item.category || item.courseType || '').trim();
  if (raw === 'วิชาบังคับ' || raw.includes('บังคับ')) return 'วิชาบังคับ';
  if (raw === 'วิชาทั่วไป' || raw.includes('ทั่วไป')) return 'วิชาทั่วไป';
  return raw || 'วิชาทั่วไป';
}

function getScheduleSoftStyle(item) {
  const cat = getScheduleCategoryKey(item);
  if (cat === 'วิชาบังคับ') {
    return {
      category: 'วิชาบังคับ',
      colorKey: 'green',
      pillClass: 'bg-[#DCFCE7] hover:bg-[#BBF7D0] text-[#14532D] border border-[#86EFAC] border-l-[3px] border-l-[#16A34A]',
      badgeClass: 'bg-[#DCFCE7] text-[#14532D] border border-[#86EFAC]',
      dotClass: 'bg-[#16A34A]'
    };
  }
  if (cat === 'วิชาทั่วไป') {
    return {
      category: 'วิชาทั่วไป',
      colorKey: 'blue',
      pillClass: 'bg-[#E0F2FE] hover:bg-[#BAE6FD] text-[#075985] border border-[#7DD3FC] border-l-[3px] border-l-[#0284C7]',
      badgeClass: 'bg-[#E0F2FE] text-[#075985] border border-[#7DD3FC]',
      dotClass: 'bg-[#0284C7]'
    };
  }
  return {
    category: cat,
    colorKey: 'slate',
    pillClass: 'bg-slate-100 hover:bg-slate-200/80 text-slate-700 border border-slate-300 border-l-[3px] border-l-slate-400',
    badgeClass: 'bg-slate-100 text-slate-700 border border-slate-300',
    dotClass: 'bg-slate-400'
  };
}

function parseCourseCodeAndName(courseText, fallbackCode = '') {
  const text = (courseText || '').trim();
  const hyphenMatch = text.match(/^([A-Za-z0-9]+-[A-Za-z0-9]+)\s*(.*)$/);
  if (hyphenMatch) {
    return {
      code: hyphenMatch[1].toUpperCase(),
      name: hyphenMatch[2].trim() || hyphenMatch[1].toUpperCase()
    };
  }
  const parts = text.split(/\s+/);
  if (parts.length > 1 && parts[0].length <= 10 && /^[A-Za-z0-9-]+$/.test(parts[0])) {
    return {
      code: parts[0].toUpperCase(),
      name: parts.slice(1).join(' ').trim() || parts[0].toUpperCase()
    };
  }
  return {
    code: fallbackCode || `SUB-${Math.floor(100 + Math.random() * 900)}`,
    name: text || fallbackCode || 'รายวิชาใหม่'
  };
}

function parseDateSafe(input) {
  if (!input) return null;
  if (input instanceof Date) {
    return isNaN(input.getTime()) ? null : new Date(input.getFullYear(), input.getMonth(), input.getDate());
  }
  if (typeof input === 'string') {
    const str = input.trim();
    if (!str) return null;

    // ISO YYYY-MM-DD (handles both AD and Buddhist Era BE > 2400 without UTC timezone shift)
    const match = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
    if (match) {
      let y = parseInt(match[1], 10);
      if (y > 2400) y -= 543;
      const m = parseInt(match[2], 10) - 1;
      const d = parseInt(match[3], 10);
      return new Date(y, m, d);
    }

    // DD/MM/YYYY (handles both AD and BE)
    const dmyMatch = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
    if (dmyMatch) {
      const d = parseInt(dmyMatch[1], 10);
      const m = parseInt(dmyMatch[2], 10) - 1;
      let y = parseInt(dmyMatch[3], 10);
      if (y > 2400) y -= 543;
      return new Date(y, m, d);
    }

    // Thai format e.g. "15 กุมภาพันธ์ 2569" or "15 ก.พ. 2569"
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

    const d = new Date(str);
    return isNaN(d.getTime()) ? null : new Date(d.getFullYear(), d.getMonth(), d.getDate());
  }
  return null;
}

function toISODateString(dateInput) {
  if (!dateInput) return '';
  const d = parseDateSafe(dateInput);
  if (!d) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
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

// =============================================================================
// WEEKLY TIMETABLE CONSTANTS & MASTER SCHEDULE DATA (Monday - Sunday, 08:00 - 20:00)
// =============================================================================
export const DAYS_OF_WEEK = [
  { key: 'จันทร์', name: 'วันจันทร์', en: 'Monday', bgBadge: 'bg-[#FEF08A] text-[#854D0E] border-[#FDE047]' },
  { key: 'อังคาร', name: 'วันอังคาร', en: 'Tuesday', bgBadge: 'bg-[#FCE7F3] text-[#9D174D] border-[#FBCFE8]' },
  { key: 'พุธ', name: 'วันพุธ', en: 'Wednesday', bgBadge: 'bg-[#DCFCE7] text-[#166534] border-[#BBF7D0]' },
  { key: 'พฤหัสบดี', name: 'วันพฤหัสบดี', en: 'Thursday', altKey: 'พฤหัส', bgBadge: 'bg-[#FFEDD5] text-[#9A3412] border-[#FED7AA]' },
  { key: 'ศุกร์', name: 'วันศุกร์', en: 'Friday', bgBadge: 'bg-[#E0F2FE] text-[#075985] border-[#BAE6FD]' },
  { key: 'เสาร์', name: 'วันเสาร์', en: 'Saturday', bgBadge: 'bg-[#F3E8FF] text-[#6B21A8] border-[#E9D5FF]' },
  { key: 'อาทิตย์', name: 'วันอาทิตย์', en: 'Sunday', bgBadge: 'bg-[#FFE4E6] text-[#9F1239] border-[#FECDD3]' },
];

export const TIME_COLUMNS = [
  { start: '08:00', end: '09:00', label: '08:00 - 09:00', hour: 8 },
  { start: '09:00', end: '10:00', label: '09:00 - 10:00', hour: 9 },
  { start: '10:00', end: '11:00', label: '10:00 - 11:00', hour: 10 },
  { start: '11:00', end: '12:00', label: '11:00 - 12:00', hour: 11 },
  { start: '12:00', end: '13:00', label: '12:00 - 13:00', hour: 12, isLunch: true },
  { start: '13:00', end: '14:00', label: '13:00 - 14:00', hour: 13 },
  { start: '14:00', end: '15:00', label: '14:00 - 15:00', hour: 14 },
  { start: '15:00', end: '16:00', label: '15:00 - 16:00', hour: 15 },
  { start: '16:00', end: '17:00', label: '16:00 - 17:00', hour: 16 },
  { start: '17:00', end: '18:00', label: '17:00 - 18:00', hour: 17 },
  { start: '18:00', end: '19:00', label: '18:00 - 19:00', hour: 18 },
  { start: '19:00', end: '20:00', label: '19:00 - 20:00', hour: 19 },
];

const INITIAL_SCHEDULE = [
  // =========================================================================
  // สัปดาห์ปัจจุบัน (15 - 21 กุมภาพันธ์ 2026 / 2569) - TBL REG Enterprise Training Schedule
  // =========================================================================
  {
    id: 'SCH-FEB-101',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-15',
    startDate: '2026-02-15',
    endDate: '2026-02-15',
    day: 'อาทิตย์',
    dayEn: 'Sunday',
    dayIndex: 0,
    code: 'TBL-101',
    name: 'ความปลอดภัย Zero Accident และการขับขี่เชิงป้องกัน',
    courseCode: 'TBL-101',
    courseName: 'ความปลอดภัย Zero Accident และการขับขี่เชิงป้องกัน',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์',
    instructor: 'อ.ประสิทธิ์ มุ่งมั่นความปลอดภัย',
    room: 'ห้องประชุมใหญ่ ศูนย์ฝึกอบรม TBL',
    location: 'ห้องประชุมใหญ่ ศูนย์ฝึกอบรม TBL',
    time: '08:00–09:15 น.',
    startTime: '08:00',
    endTime: '09:15',
    color: 'green',
    status: 'scheduled',
    capacity: 50,
    enrolled: 48
  },
  {
    id: 'SCH-FEB-201',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-16',
    startDate: '2026-02-16',
    endDate: '2026-02-16',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    code: 'LOG-201',
    name: 'การจัดการขนส่งและสินค้าคงคลัง',
    courseCode: 'LOG-201',
    courseName: 'การจัดการขนส่งและสินค้าคงคลัง',
    sec: 'Sec 01',
    type: 'วิเคราะห์/กรณีศึกษา',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรการจัดการซัพพลายเชน',
    instructor: 'อ. มนูญ มหาวงศ์',
    room: 'ห้อง IT-302',
    location: 'ห้อง IT-302',
    time: '11:00–12:00 น.',
    startTime: '11:00',
    endTime: '12:00',
    color: 'blue',
    status: 'scheduled',
    capacity: 45,
    enrolled: 40
  },
  {
    id: 'SCH-FEB-390',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-17',
    startDate: '2026-02-17',
    endDate: '2026-02-17',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    code: 'BA-390',
    name: 'สัมมนาการบริหารและกลยุทธ์ธุรกิจ',
    courseCode: 'BA-390',
    courseName: 'สัมมนาการบริหารและกลยุทธ์ธุรกิจ',
    sec: 'Sec 01',
    type: 'สัมมนา',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรบริหารธุรกิจและเศรษฐศาสตร์',
    instructor: 'ดร. กิตติพงษ์ สิทธิชัย',
    room: 'ห้อง BA-105',
    location: 'ห้อง BA-105',
    time: '13:00–14:15 น.',
    startTime: '13:00',
    endTime: '14:15',
    color: 'blue',
    status: 'scheduled',
    capacity: 40,
    enrolled: 35
  },
  {
    id: 'SCH-FEB-202',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-18',
    startDate: '2026-02-18',
    endDate: '2026-02-18',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    code: 'MEC-202',
    name: 'เครื่องยนต์และการบำรุงรักษารถบรรทุก',
    courseCode: 'MEC-202',
    courseName: 'เครื่องยนต์และการบำรุงรักษารถบรรทุก',
    sec: 'Sec 01',
    type: 'ปฏิบัติการ',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรช่างซ่อมบำรุงยานยนต์',
    instructor: 'อ. ชนิกานต์ สุขสวัสดิ์',
    room: 'ห้อง DT-LAB 2',
    location: 'ห้อง DT-LAB 2',
    time: '09:00–11:40 น.',
    startTime: '09:00',
    endTime: '11:40',
    color: 'green',
    status: 'scheduled',
    capacity: 30,
    enrolled: 28
  },
  {
    id: 'SCH-FEB-104',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-18',
    startDate: '2026-02-18',
    endDate: '2026-02-18',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    code: 'LAW-104',
    name: 'กฎหมายการขนส่งและจราจรทางบก',
    courseCode: 'LAW-104',
    courseName: 'กฎหมายการขนส่งและจราจรทางบก',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรกฎหมายและการปฏิบัติการ',
    instructor: 'อ. มณฑิรา หิรัญโรจน์',
    room: 'ห้อง COLA 209',
    location: 'ห้อง COLA 209',
    time: '14:00–15:15 น.',
    startTime: '14:00',
    endTime: '15:15',
    color: 'green',
    status: 'scheduled',
    capacity: 60,
    enrolled: 58
  },
  {
    id: 'SCH-FEB-203',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-19',
    startDate: '2026-02-19',
    endDate: '2026-02-19',
    day: 'พฤหัส',
    dayEn: 'Thursday',
    dayIndex: 4,
    code: 'DRV-203',
    name: 'การขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง',
    courseCode: 'DRV-203',
    courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง',
    sec: 'Sec 01',
    type: 'ฝึกปฏิบัติ',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์',
    instructor: 'อ. มณฑิรา หิรัญโรจน์',
    room: 'ห้อง SC-LAB 1',
    location: 'ห้อง SC-LAB 1',
    time: '12:00–13:30 น.',
    startTime: '12:00',
    endTime: '13:30',
    color: 'green',
    status: 'scheduled',
    capacity: 25,
    enrolled: 24
  },
  {
    id: 'SCH-FEB-204',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-20',
    startDate: '2026-02-20',
    endDate: '2026-02-20',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    code: 'IT-204',
    name: 'การวิเคราะห์และออกแบบระบบงานโลจิสติกส์',
    courseCode: 'IT-204',
    courseName: 'การวิเคราะห์และออกแบบระบบงานโลจิสติกส์',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรเทคโนโลยีสารสนเทศ',
    instructor: 'อ. มนูญ มหาวงศ์',
    room: 'ห้อง COM-LAB 4',
    location: 'ห้อง COM-LAB 4',
    time: '09:00–10:30 น.',
    startTime: '09:00',
    endTime: '10:30',
    color: 'blue',
    status: 'scheduled',
    capacity: 50,
    enrolled: 47
  },
  {
    id: 'SCH-FEB-LAB',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-20',
    startDate: '2026-02-20',
    endDate: '2026-02-20',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    code: 'MEC-LAB',
    name: 'ปฏิบัติการตรวจสภาพและบำรุงรักษารถ',
    courseCode: 'MEC-LAB',
    courseName: 'ปฏิบัติการตรวจสภาพและบำรุงรักษารถ',
    sec: 'Sec 01',
    type: 'ปฏิบัติการ',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรช่างซ่อมบำรุงยานยนต์',
    instructor: 'อ. ชนิกานต์ สุขสวัสดิ์',
    room: 'ห้อง MEC-LAB',
    location: 'ห้อง MEC-LAB',
    time: '14:00–15:30 น.',
    startTime: '14:00',
    endTime: '15:30',
    color: 'blue',
    status: 'scheduled',
    capacity: 30,
    enrolled: 26
  },
  {
    id: 'SCH-FEB-412',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-21',
    startDate: '2026-02-21',
    endDate: '2026-02-21',
    day: 'เสาร์',
    dayEn: 'Saturday',
    dayIndex: 6,
    code: 'DT-412',
    name: 'สรุปผลและประเมินผลสัมฤทธิ์การฝึกอบรม',
    courseCode: 'DT-412',
    courseName: 'สรุปผลและประเมินผลสัมฤทธิ์การฝึกอบรม',
    sec: 'Sec 01',
    type: 'สัมมนา',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรพัฒนาศักยภาพบุคลากร',
    instructor: 'ดร. กิตติพงษ์ สิทธิชัย',
    room: 'ห้อง AUD-101',
    location: 'ห้อง AUD-101',
    time: '11:00–12:15 น.',
    startTime: '11:00',
    endTime: '12:15',
    color: 'blue',
    status: 'scheduled',
    capacity: 80,
    enrolled: 75
  },

  // =========================================================================
  // รายวิชาตามตารางปกติ (Recurring Semester Schedule)
  // =========================================================================
  // วันจันทร์ (Monday)
  {
    id: 'SCH-MON-1',
    academicYear: '2568',
    semester: '1',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    code: 'TBL-101',
    name: 'ความปลอดภัย Zero Accident และการขับขี่เชิงป้องกัน',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'ความปลอดภัย & Logistics',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์',
    instructor: 'อ.ประสิทธิ์ มุ่งมั่นความปลอดภัย',
    room: 'ห้องอบรม 3 ศูนย์ฝึกอบรม TBL',
    time: '09:00 - 12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    status: 'scheduled',
    capacity: 50,
    enrolled: 48
  },
  {
    id: 'SCH-MON-2',
    academicYear: '2568',
    semester: '1',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    code: 'DT-302',
    name: 'ปฏิบัติการวิเคราะห์เส้นทางขนส่งและคลังสินค้า',
    sec: 'Sec 01',
    type: 'ปฏิบัติการ/โครงงาน',
    category: 'บริหารธุรกิจ & Logistics',
    program: 'หลักสูตรการจัดการซัพพลายเชน',
    instructor: 'ดร.สมเกียรติ ยิ่งเจริญ',
    room: 'ห้อง LAB 2 อาคารเทคโนโลยี',
    time: '13:00 - 16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    status: 'scheduled',
    capacity: 35,
    enrolled: 34
  },

  // วันอังคาร (Tuesday)
  {
    id: 'SCH-TUE-1',
    academicYear: '2568',
    semester: '1',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    code: '002212-1',
    name: 'การคลังและการงบประมาณภาครัฐและธุรกิจ',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'บริหารธุรกิจ & Logistics',
    program: 'หลักสูตรบริหารธุรกิจและเศรษฐศาสตร์',
    instructor: 'รศ.ดร. A321',
    room: 'ห้อง COLA 305',
    time: '13:00 - 16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    status: 'scheduled',
    capacity: 40,
    enrolled: 38
  },
  {
    id: 'SCH-TUE-2',
    academicYear: '2568',
    semester: '1',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    code: 'CP-401',
    name: 'ปัญญาประดิษฐ์เพื่องานโลจิสติกส์และคลังสินค้าอัตโนมัติ',
    sec: 'Sec 01',
    type: 'บรรยาย/สัมมนา',
    category: 'เทคโนโลยีสารสนเทศ IT',
    program: 'หลักสูตรวิทยาการคอมพิวเตอร์และโลจิสติกส์',
    instructor: 'ผศ. B234',
    room: 'ห้อง IT-301 อาคารนวัตกรรม',
    time: '17:00 - 20:00 น.',
    startTime: '17:00',
    endTime: '20:00',
    status: 'scheduled',
    capacity: 45,
    enrolled: 41
  },

  // วันพุธ (Wednesday)
  {
    id: 'SCH-WED-1',
    academicYear: '2568',
    semester: '1',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    code: 'IT-204',
    name: 'การวิเคราะห์และออกแบบระบบงานโลจิสติกส์ดิจิทัล',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'เทคโนโลยีสารสนเทศ IT',
    program: 'หลักสูตรวิทยาการคอมพิวเตอร์และโลจิสติกส์',
    instructor: 'ผศ.ดร. กานต์ พิชญกุล',
    room: 'ห้อง IT-302',
    time: '09:00 - 12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    status: 'scheduled',
    capacity: 60,
    enrolled: 56
  },
  {
    id: 'SCH-WED-2',
    academicYear: '2568',
    semester: '1',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    code: 'CP-320',
    name: 'ระบบจัดการฐานข้อมูลองค์กรและการเชื่อมโยงข้อมูล',
    sec: 'Sec 02',
    type: 'ปฏิบัติการ/โครงงาน',
    category: 'เทคโนโลยีสารสนเทศ IT',
    program: 'หลักสูตรวิทยาการคอมพิวเตอร์และโลจิสติกส์',
    instructor: 'อ.ชนินทร์ ศิริวัฒน์',
    room: 'ห้อง COM-LAB 4',
    time: '13:00 - 16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    status: 'scheduled',
    capacity: 50,
    enrolled: 47
  },

  // วันพฤหัสบดี (Thursday)
  {
    id: 'SCH-THU-1',
    academicYear: '2568',
    semester: '1',
    day: 'พฤหัสบดี',
    dayEn: 'Thursday',
    dayIndex: 4,
    code: 'SC-101',
    name: 'วิทยาศาสตร์ความปลอดภัยและสารเคมีในงานขนส่ง',
    sec: 'Sec 02',
    type: 'ปฏิบัติการ/โครงงาน',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์',
    instructor: 'รศ.ดร. สุจิตรา วิทยากุล',
    room: 'ห้อง SC-LAB 1',
    time: '09:00 - 12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    status: 'scheduled',
    capacity: 50,
    enrolled: 49
  },
  {
    id: 'SCH-THU-2',
    academicYear: '2568',
    semester: '1',
    day: 'พฤหัสบดี',
    dayEn: 'Thursday',
    dayIndex: 4,
    code: 'BA-108',
    name: 'การจัดการธุรกิจและนวัตกรรมการบริการขนส่ง',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'บริหารธุรกิจ & Logistics',
    program: 'หลักสูตรการจัดการซัพพลายเชน',
    instructor: 'ดร. นันทวัน รัตนโกสินทร์',
    room: 'ห้อง COLA 201',
    time: '13:00 - 16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    status: 'scheduled',
    capacity: 70,
    enrolled: 64
  },

  // วันศุกร์ (Friday)
  {
    id: 'SCH-FRI-1',
    academicYear: '2568',
    semester: '1',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    code: '002211-3',
    name: 'แนวคิดและทฤษฎีการบริหารท้องถิ่นและองค์กรภาครัฐ',
    sec: 'Sec 01',
    type: 'บรรยาย',
    category: 'บริหารธุรกิจ & Logistics',
    program: 'หลักสูตรบริหารธุรกิจและเศรษฐศาสตร์',
    instructor: 'ผศ.ดร. A0123',
    room: 'ห้อง COLA 209',
    time: '09:00 - 12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    status: 'scheduled',
    capacity: 55,
    enrolled: 52
  },
  {
    id: 'SCH-FRI-2',
    academicYear: '2568',
    semester: '1',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    code: 'CP-212',
    name: 'การเขียนโปรแกรมเชิงวัตถุเพื่อพัฒนาระบบคลังสินค้า',
    sec: 'Sec 01',
    type: 'ปฏิบัติการ/โครงงาน',
    category: 'เทคโนโลยีสารสนเทศ IT',
    program: 'หลักสูตรวิทยาการคอมพิวเตอร์และโลจิสติกส์',
    instructor: 'อ.ณัฐพล สุขสันต์',
    room: 'ห้อง COM-LAB 2',
    time: '13:00 - 16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    status: 'scheduled',
    capacity: 55,
    enrolled: 51
  },

  // วันเสาร์ (Saturday)
  {
    id: 'SCH-SAT-1',
    academicYear: '2568',
    semester: '1',
    day: 'เสาร์',
    dayEn: 'Saturday',
    dayIndex: 6,
    code: 'BA-390',
    name: 'สัมมนาการบริหารและกลยุทธ์องค์กรการขนส่งระดับสากล',
    sec: 'Sec 01',
    type: 'บรรยาย/สัมมนา',
    category: 'บริหารธุรกิจ & Logistics',
    program: 'หลักสูตรการจัดการซัพพลายเชน',
    instructor: 'ผศ.ดร. ภาณุพงศ์ กิจเจริญ',
    room: 'ห้องประชุม COLA 401',
    time: '09:00 - 12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    status: 'scheduled',
    capacity: 40,
    enrolled: 38
  },

  // วันอาทิตย์ (Sunday)
  {
    id: 'SCH-SUN-1',
    academicYear: '2568',
    semester: '1',
    day: 'อาทิตย์',
    dayEn: 'Sunday',
    dayIndex: 0,
    code: 'LOG-405',
    name: 'การจัดตารางเดินรถและระบบติดตาม GPS Fleet Tracking',
    sec: 'Sec 01',
    type: 'บรรยาย/สัมมนา',
    category: 'ความปลอดภัย & Logistics',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์',
    instructor: 'วิทยากรพิเศษฝ่ายเทคโนโลยีขนส่ง TBL',
    room: 'ห้องประชุม TBL อาคารสำนักงานใหญ่',
    time: '13:00 - 16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    status: 'scheduled',
    capacity: 50,
    enrolled: 46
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
  const [sidebarOpen, setSidebarOpen] = useState(false); // เมนูด้านข้างซ่อนไว้โดยค่าเริ่มต้น เปิดเมื่อกดปุ่มขีด 3 ขีด (Hamburger Menu)
  const [activeMenu, setActiveMenu] = useState(initialMenu || 'manage-schedule'); // matches 'จัดการวิชาที่เปิดสอน / สอบ'
  const [semester, setSemester] = useState('ภาค 1/2568');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Auto-migrate any existing Admin-created employees & passwords from localStorage to shared disk sync
  useEffect(() => {
    employeeAuthService.fetchSharedStore().catch(() => null);
  }, []);

  // Close sidebar on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  // Helper to activate a menu and auto-close sidebar drawer
  const handleSelectMenu = (menuKey) => {
    setActiveMenu(menuKey);
    setSidebarOpen(false);
  };

  // Accordion state for collapsible main categories
  const [expandedSections, setExpandedSections] = useState({
    data: true, // Default open for 'จัดการข้อมูล' because current active page is 'จัดการตารางเรียน'
    learning: false,
    notifications: false,
    system: false
  });

  const toggleSection = (sectionKey) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionKey]: !prev[sectionKey]
    }));
  };

  // Data States (Synced with LocalStorage & Backend for Full Persistence)
  const [schedules, setSchedules] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_schedules');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          // Ensure February 2026 courses are present if user had an older version
          const hasFeb = parsed.some((it) => it.id?.startsWith('SCH-FEB-'));
          if (!hasFeb) {
            const febItems = INITIAL_SCHEDULE.filter((it) => it.id?.startsWith('SCH-FEB-'));
            const merged = [...febItems, ...parsed];
            localStorage.setItem('tbl_schedules', JSON.stringify(merged));
            return merged;
          }
          return parsed;
        }
      }
    } catch (e) {
      console.error('Error loading schedules from localStorage', e);
    }
    return INITIAL_SCHEDULE;
  });

  // Sync to localStorage & broadcast live update to User Portal whenever schedules change
  useEffect(() => {
    try {
      localStorage.setItem('tbl_schedules', JSON.stringify(schedules));
      window.dispatchEvent(new CustomEvent('tbl-schedules-updated'));
    } catch (e) {
      console.error('Error saving schedules to localStorage', e);
    }
  }, [schedules]);

  // Initial fetch from backend (authoritative persistent store when online; localStorage fallback when offline)
  useEffect(() => {
    let isMounted = true;
    fetch('http://localhost:5000/api/schedules')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to fetch schedules');
        return res.json();
      })
      .then((resData) => {
        if (isMounted && resData?.success && Array.isArray(resData.data)) {
          setSchedules(resData.data);
          try {
            localStorage.setItem('tbl_schedules', JSON.stringify(resData.data));
          } catch (e) {
            console.error('Error syncing backend schedules to localStorage', e);
          }
        }
      })
      .catch(() => {
        // Backend offline, gracefully using localStorage
      });
    return () => { isMounted = false; };
  }, []);
  const [exams, setExams] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_exams');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.error('Failed to parse tbl_exams from localStorage', e);
    }
    return INITIAL_EXAMS;
  });

  const saveExams = (newExamsList) => {
    setExams(newExamsList);
    try {
      localStorage.setItem('tbl_exams', JSON.stringify(newExamsList));
    } catch (err) {
      console.error('Failed to save exams to localStorage', err);
    }
  };
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);
  const [courseCatalogFull, setCourseCatalogFull] = useState(INITIAL_COURSE_CATALOG_FULL);
  const [selectedCourseForReg, setSelectedCourseForReg] = useState(null);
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
  // 1. Details Popover / Modal
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedCourseForDetail, setSelectedCourseForDetail] = useState(null);

  // Floating Side Popover Anchor (appears right next to clicked event card / time slot)
  const [popoverAnchor, setPopoverAnchor] = useState(null);

  const computeSidePopoverPos = (anchorEl, popoverWidth = 400, popoverHeight = 460) => {
    const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const vh = typeof window !== 'undefined' ? window.innerHeight : 800;
    const margin = 16;
    const gap = 12;

    if (!anchorEl || typeof anchorEl.getBoundingClientRect !== 'function') {
      return {
        left: Math.max(margin, vw - popoverWidth - 28),
        top: Math.max(76, Math.min(124, vh - popoverHeight - margin)),
        placement: 'right'
      };
    }

    const rect = anchorEl.getBoundingClientRect();
    let left = rect.right + gap;
    let placement = 'right';

    if (left + popoverWidth + margin > vw) {
      left = rect.left - popoverWidth - gap;
      placement = 'left';
    }
    left = Math.max(margin, Math.min(left, vw - popoverWidth - margin));

    let top = rect.top - 10;
    top = Math.max(72, Math.min(top, vh - popoverHeight - margin));

    return { left, top, placement };
  };

  // Calendar Navigation & Controls (Defaults to modern Weekly Time-Grid matching reference)
  const [calendarDate, setCalendarDate] = useState(new Date(2026, 1, 19)); // Default to Feb 19, 2026
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(new Date(2026, 1, 19));
  const [calendarViewMode, setCalendarViewMode] = useState('week'); // 'week' | 'month' | 'day'
  const [gridDayMode, setGridDayMode] = useState('mon-sun'); // 'mon-sun' | 'mon-fri'
  const [selectedModernDay, setSelectedModernDay] = useState(19);
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [calendarRoomFilter, setCalendarRoomFilter] = useState('all');
  const [calendarCategoryFilter, setCalendarCategoryFilter] = useState('all');

  // =============================================================================
  // WEEKLY TIMETABLE (ตารางเรียนรายสัปดาห์สำหรับ Admin) STATES & FILTERS
  // =============================================================================
  const [selectedAcademicYear, setSelectedAcademicYear] = useState('2568');
  const [selectedSemester, setSelectedSemester] = useState('1'); // '1' | '2' | 'summer'
  const [selectedWeekFilter, setSelectedWeekFilter] = useState('all'); // 'all' | '1' .. '16'
  const [selectedProgramFilter, setSelectedProgramFilter] = useState('all');
  const [learningTypeFilter, setLearningTypeFilter] = useState('all'); // 'all' | 'บรรยาย' | 'บรรยาย/สัมมนา' | 'ปฏิบัติการ/โครงงาน'
  const [scheduleSearchQuery, setScheduleSearchQuery] = useState('');

  // Delete & Import Modal State
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [scheduleToDelete, setScheduleToDelete] = useState(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [importFileName, setImportFileName] = useState('');
  const [isImporting, setIsImporting] = useState(false);

  // 11 Fields Schedule Form (ปีการศึกษา, ภาคการศึกษา, รหัสวิชา, ชื่อรายวิชา, Section, ประเภทการเรียน, วันเรียน, เวลาเริ่มต้น, เวลาสิ้นสุด, ห้องเรียน, อาจารย์ผู้สอน)
  const [scheduleForm, setScheduleForm] = useState({
    id: '',
    academicYear: '2568',
    semester: '1',
    code: '',
    name: '',
    sec: 'Sec 01',
    type: 'บรรยาย',
    day: 'จันทร์',
    startTime: '09:00',
    endTime: '12:00',
    room: '',
    instructor: '',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์'
  });

  // Exam Calendar Navigation & Controls (สำหรับหน้าตารางสอบในรูปแบบปฏิทินและตาราง)
  const [examCalendarDate, setExamCalendarDate] = useState(new Date(2026, 10, 8));
  const [selectedExamCalendarDate, setSelectedExamCalendarDate] = useState(new Date(2026, 10, 22)); // Default to Nov 22, 2026
  const [examViewMode, setExamViewMode] = useState('month'); // 'month'
  const [isExamFilterDropdownOpen, setIsExamFilterDropdownOpen] = useState(false);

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
  const [adminBellOpen, setAdminBellOpen] = useState(false);
  const [adminAlerts, setAdminAlerts] = useState(() => adminAlertsService.getLocalAlerts());
  const [focusedProjectAlert, setFocusedProjectAlert] = useState(null);
  const adminBellRef = useRef(null);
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
      if (adminBellRef.current && !adminBellRef.current.contains(event.target)) {
        setAdminBellOpen(false);
      }
    }
    if (profileDropdownOpen || adminBellOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [profileDropdownOpen, adminBellOpen]);

  // Live sync Admin Bell alerts (e.g. employee project/work updates across all browser tabs/windows)
  useEffect(() => {
    let active = true;
    const refreshAlerts = async () => {
      const list = await adminAlertsService.fetchAlerts();
      if (active && Array.isArray(list)) {
        setAdminAlerts(list);
      }
    };
    refreshAlerts();
    const handleEvent = () => {
      setAdminAlerts(adminAlertsService.getLocalAlerts());
      refreshAlerts();
    };
    window.addEventListener(adminAlertsService.EVENT_NAME, handleEvent);
    window.addEventListener('storage', handleEvent);
    window.addEventListener('focus', refreshAlerts);
    const intervalId = setInterval(refreshAlerts, 4000);
    return () => {
      active = false;
      window.removeEventListener(adminAlertsService.EVENT_NAME, handleEvent);
      window.removeEventListener('storage', handleEvent);
      window.removeEventListener('focus', refreshAlerts);
      clearInterval(intervalId);
    };
  }, []);

  const unreadAdminAlertsCount = useMemo(
    () => adminAlerts.filter((a) => !a.read).length,
    [adminAlerts]
  );

  const handleOpenAdminAlert = (alert) => {
    if (!alert) return;
    adminAlertsService.markRead(alert.id);
    setAdminAlerts((prev) => prev.map((a) => (a.id === alert.id ? { ...a, read: true } : a)));
    setAdminBellOpen(false);
    setFocusedProjectAlert({ ...alert, _openSeq: Date.now() });
    handleSelectMenu(alert.targetMenu || 'manage-projects');
  };

  const handleMarkAllAdminAlertsRead = () => {
    adminAlertsService.markAllRead();
    setAdminAlerts((prev) => prev.map((a) => ({ ...a, read: true })));
    showToast('ทำเครื่องหมายอ่านการแจ้งเตือนทั้งหมดแล้ว');
  };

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

  // Toggle Subject Status: Cancel or Restore (Synced with Backend)
  const handleToggleStatus = async (id) => {
    setSchedules((prev) => {
      const updated = prev.map((item) => {
        if (item.id === id) {
          const newStatus = item.status === 'scheduled' ? 'cancelled' : 'scheduled';
          showToast(
            newStatus === 'cancelled'
              ? `ยกเลิกการสอน ${item.code} ${item.name} เรียบร้อยแล้ว`
              : `คืนสถานะการสอน ${item.code} ${item.name} ตามกำหนดปกติแล้ว`
          );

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
      });
      try {
        localStorage.setItem('tbl_schedules', JSON.stringify(updated));
      } catch (err) { }
      return updated;
    });

    try {
      await fetch(`http://localhost:5000/api/schedules/${encodeURIComponent(id)}/status`, {
        method: 'PATCH'
      });
    } catch (e) { }
  };

  // Open Slide Preview Modal
  const handleViewSlide = (item) => {
    setSelectedSlideItem(item);
    setIsSlideModalOpen(true);
  };

  // Open Course Detail Side Popover (Modal 1)
  const handleOpenDetailModal = (course, dateObj = null, anchorEl = null) => {
    if (!course || course.isEmpty) return;
    let dateStr = '';
    if (dateObj instanceof Date) {
      const thaiDay = CALENDAR_DAYS_HEADER[dateObj.getDay()]?.name || course.day;
      const dayNum = dateObj.getDate();
      const thaiMonth = THAI_MONTH_NAMES[dateObj.getMonth()];
      const thaiYear = dateObj.getFullYear() + 543;
      dateStr = `วัน${thaiDay}ที่ ${dayNum} ${thaiMonth} ${thaiYear}`;
    }
    setPopoverAnchor(computeSidePopoverPos(anchorEl, 396, 420));
    setIsAddModalOpen(false);
    setIsEditModalOpen(false);
    setSelectedCourseForDetail({
      ...course,
      dateStr: dateStr || (course.day?.startsWith('วัน') ? course.day : `วัน${course.day}`)
    });
    setIsDetailModalOpen(true);
  };

  // Open Add Schedule Side Popover (Modal 2) - supports optional dateStr, clicked time slot & anchor element
  const handleOpenAddModal = (dateStr, prefillStartTime, prefillEndTime, anchorEl = null) => {
    let targetDate = '';
    if (typeof dateStr === 'string' && dateStr) {
      targetDate = toISODateString(dateStr);
    }
    if (!targetDate) {
      const selDate = selectedCalendarDate instanceof Date && !isNaN(selectedCalendarDate.getTime())
        ? selectedCalendarDate
        : calendarDate;
      const inCurrentMonth =
        selDate.getFullYear() === calendarDate.getFullYear() &&
        selDate.getMonth() === calendarDate.getMonth();
      const baseDate = inCurrentMonth
        ? selDate
        : new Date(calendarDate.getFullYear(), calendarDate.getMonth(), 1);
      targetDate = toISODateString(baseDate);
    }
    const thaiDay = getThaiDayFromDateStr(targetDate);
    setPopoverAnchor(computeSidePopoverPos(anchorEl, 412, 520));
    setIsDetailModalOpen(false);
    setIsEditModalOpen(false);
    setAddFormData({
      courseName: '',
      courseId: '',
      code: '',
      name: '',
      sec: 'Sec 1',
      category: 'วิชาทั่วไป',
      courseType: 'วิชาทั่วไป',
      instructor: '',
      day: thaiDay,
      date: targetDate,
      startDate: targetDate,
      endDate: targetDate,
      startTime: prefillStartTime || '09:00',
      endTime: prefillEndTime || '12:00',
      room: 'ห้อง DT-LAB 2',
      location: 'ห้อง DT-LAB 2',
      slideUrl: '',
      color: 'blue'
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

    const targetDate = toISODateString(selectedCalendarDate || calendarDate);

    setAddFormData({
      courseName: '',
      courseId: '',
      code: '',
      name: '',
      sec: 'Sec 1',
      category: 'วิชาทั่วไป',
      courseType: 'วิชาทั่วไป',
      instructor: '',
      day: day || getThaiDayFromDateStr(targetDate),
      date: targetDate,
      startDate: targetDate,
      endDate: targetDate,
      startTime: start,
      endTime: end,
      room: 'ห้อง DT-LAB 2',
      location: 'ห้อง DT-LAB 2',
      slideUrl: '',
      color: 'blue'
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

  // Save New Schedule (Modal 2) - Persists to Backend & Updates Calendar Immediately
  const handleSaveAddSchedule = async (e) => {
    e.preventDefault();
    const courseText = (addFormData.courseName || addFormData.name || addFormData.code || '').trim();
    const instructorText = (addFormData.instructor || '').trim();
    if (!courseText || !instructorText) {
      alert('กรุณากรอกชื่อรายวิชาและชื่อผู้สอนให้ครบถ้วน');
      return;
    }

    const { code, name } = parseCourseCodeAndName(courseText);

    const rawChosenDate = addFormData.date || addFormData.startDate || toISODateString(selectedCalendarDate || calendarDate);
    const chosenDate = toISODateString(rawChosenDate);
    if (!chosenDate) {
      alert('กรุณาเลือกวันที่เรียนให้ถูกต้อง');
      return;
    }

    const dObj = parseDateSafe(chosenDate);
    const dayIdx = dObj ? dObj.getDay() : 1;
    const thaiDayName = THAI_DAYS[dayIdx] || addFormData.day || 'จันทร์';
    const engDayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayIdx];

    const startTimeVal = (addFormData.startTime || '09:00').trim();
    const endTimeVal = (addFormData.endTime || '12:00').trim();
    const [sH, sM] = startTimeVal.split(':').map(Number);
    const startDec = (isNaN(sH) ? 9 : sH) + ((isNaN(sM) ? 0 : sM) / 60);
    const isEvening = startDec >= 17;
    const isMiddaySpan = startDec >= 12 && startDec < 13;
    const isEarly = startDec < 8.5;
    const newTimeSlot = isEvening ? 'evening' : isEarly ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
    const newFormattedTime = `${startTimeVal}–${endTimeVal} น.`;

    const normalizedCategory = addFormData.category === 'วิชาบังคับ' ? 'วิชาบังคับ' : 'วิชาทั่วไป';
    const normalizedColor = normalizedCategory === 'วิชาบังคับ' ? 'green' : 'blue';
    const formattedRoom = addFormData.room
      ? (addFormData.room.trim().startsWith('ห้อง') ? addFormData.room.trim() : `ห้อง ${cleanRoom(addFormData.room)}`)
      : 'ห้อง DT-LAB 2';

    const newSchedulePayload = {
      id: `SCH-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`,
      day: thaiDayName,
      dayEn: engDayName,
      dayIndex: dayIdx,
      date: chosenDate,
      startDate: chosenDate,
      endDate: chosenDate,
      timeSlot: newTimeSlot,
      code,
      name,
      courseCode: code,
      courseName: name,
      sec: addFormData.sec || 'Sec 1',
      category: normalizedCategory,
      courseType: normalizedCategory,
      type: normalizedCategory,
      instructor: instructorText,
      room: formattedRoom,
      location: formattedRoom,
      time: newFormattedTime,
      startTime: startTimeVal,
      endTime: endTimeVal,
      isEvening,
      isMiddaySpan,
      hasSlides: Boolean(addFormData.slideUrl),
      slideUrl: addFormData.slideUrl || '',
      color: normalizedColor,
      status: 'scheduled',
      capacity: 50,
      enrolled: 0
    };

    let savedItem = newSchedulePayload;
    try {
      const res = await fetch('http://localhost:5000/api/schedules', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSchedulePayload)
      });
      if (res.ok) {
        const resData = await res.json();
        if (resData?.success && resData.data) {
          savedItem = resData.data;
        }
      }
    } catch (err) {
      // Fallback to local state + localStorage if backend is unreachable
    }

    setSchedules((prev) => {
      const filtered = prev.filter(
        (it) => it.id !== savedItem.id && !(it.day === savedItem.day && it.timeSlot === savedItem.timeSlot && it.isEmpty)
      );
      const updated = [...filtered, savedItem];
      try {
        localStorage.setItem('tbl_schedules', JSON.stringify(updated));
      } catch (err) {
        console.error('LocalStorage write error', err);
      }
      return updated;
    });

    // Navigate calendar to the saved event's month/date immediately
    if (dObj) {
      setCalendarDate(new Date(dObj.getFullYear(), dObj.getMonth(), 1));
      setSelectedCalendarDate(dObj);
      setSelectedModernDay(dObj.getDate());
    }

    // Ensure active filters do not accidentally hide the newly added item
    if (calendarCategoryFilter !== 'all' && calendarCategoryFilter !== savedItem.category) {
      setCalendarCategoryFilter('all');
    }
    if (calendarRoomFilter !== 'all' && (!savedItem.room || !savedItem.room.includes(calendarRoomFilter))) {
      setCalendarRoomFilter('all');
    }

    setIsAddModalOpen(false);
    showToast(`เพิ่มตารางสอน ${savedItem.code} ${savedItem.name} (${formatThaiDate(chosenDate)}) เรียบร้อยแล้ว`);
  };

  // Open Edit Schedule Modal (Modal 3)
  const handleOpenEditModal = (course) => {
    if (!course) return;
    const timeParts = (course.time || '').replace(' น.', '').split(/[–-]/);
    const start = timeParts[0] ? timeParts[0].trim() : '09:00';
    const end = timeParts[1] ? timeParts[1].trim() : '12:00';
    const isoDate = toISODateString(course.date || course.startDate) || toISODateString(calendarDate);
    const catKey = getScheduleCategoryKey(course);
    const validCat = catKey === 'วิชาบังคับ' || catKey === 'วิชาทั่วไป' ? catKey : course.category || 'วิชาทั่วไป';
    const colorKey = validCat === 'วิชาบังคับ' ? 'green' : 'blue';

    setSelectedCourseForEdit(course);
    setEditFormData({
      id: course.id,
      courseCode: course.code || course.courseCode || '',
      courseName: course.code && course.name && !course.name.startsWith(course.code)
        ? `${course.code} ${course.name}`
        : (course.name || course.code || ''),
      name: course.name || course.courseName || '',
      sec: course.sec || 'Sec 1',
      category: validCat,
      courseType: validCat,
      instructor: course.instructor || '',
      day: course.day || getThaiDayFromDateStr(isoDate),
      date: isoDate,
      startDate: isoDate,
      endDate: toISODateString(course.endDate) || isoDate,
      startTime: course.startTime || start,
      endTime: course.endTime || end,
      room: cleanRoom(course.room || course.location),
      location: cleanRoom(course.location || course.room),
      slideUrl: course.slideUrl || '',
      color: colorKey
    });
    setIsEditModalOpen(true);
  };

  // Save Edit Schedule (Modal 3) - Persists to Backend & Updates Calendar Immediately
  const handleSaveEditSchedule = async (e) => {
    e.preventDefault();
    const courseText = (editFormData.courseName || editFormData.name || editFormData.courseCode || '').trim();
    const instructorText = (editFormData.instructor || '').trim();
    if (!courseText || !instructorText) {
      alert('กรุณากรอกชื่อรายวิชาและชื่อผู้สอนให้ครบถ้วน');
      return;
    }

    const { code, name } = parseCourseCodeAndName(courseText, editFormData.courseCode || selectedCourseForEdit.code);

    const rawChosenDate = editFormData.date || editFormData.startDate || selectedCourseForEdit.date || selectedCourseForEdit.startDate;
    const chosenDate = toISODateString(rawChosenDate);
    const dObj = chosenDate ? parseDateSafe(chosenDate) : null;
    const dayIdx = dObj ? dObj.getDay() : (selectedCourseForEdit.dayIndex ?? 1);
    const thaiDayName = THAI_DAYS[dayIdx] || editFormData.day || selectedCourseForEdit.day;
    const engDayName = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayIdx] || selectedCourseForEdit.dayEn;

    const startTimeVal = (editFormData.startTime || '09:00').trim();
    const endTimeVal = (editFormData.endTime || '12:00').trim();
    const [sH, sM] = startTimeVal.split(':').map(Number);
    const startDec = (isNaN(sH) ? 9 : sH) + ((isNaN(sM) ? 0 : sM) / 60);
    const isEvening = startDec >= 17;
    const isMiddaySpan = startDec >= 12 && startDec < 13;
    const isEarly = startDec < 8.5;
    const newTimeSlot = isEvening ? 'evening' : isEarly ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
    const newFormattedTime = `${startTimeVal}–${endTimeVal} น.`;

    const normalizedCategory = editFormData.category === 'วิชาบังคับ' ? 'วิชาบังคับ' : 'วิชาทั่วไป';
    const normalizedColor = normalizedCategory === 'วิชาบังคับ' ? 'green' : 'blue';
    const formattedRoom = editFormData.room
      ? (editFormData.room.trim().startsWith('ห้อง') ? editFormData.room.trim() : `ห้อง ${cleanRoom(editFormData.room)}`)
      : selectedCourseForEdit.room;

    const updatedPayload = {
      ...selectedCourseForEdit,
      code,
      name,
      courseCode: code,
      courseName: name,
      category: normalizedCategory,
      courseType: normalizedCategory,
      type: normalizedCategory,
      needsCategoryReview: false,
      sec: editFormData.sec || 'Sec 1',
      instructor: instructorText,
      day: thaiDayName,
      dayEn: engDayName,
      dayIndex: dayIdx,
      date: chosenDate,
      startDate: chosenDate,
      endDate: chosenDate,
      timeSlot: newTimeSlot,
      time: newFormattedTime,
      startTime: startTimeVal,
      endTime: endTimeVal,
      isEvening,
      isMiddaySpan,
      room: formattedRoom,
      location: formattedRoom,
      hasSlides: Boolean(editFormData.slideUrl),
      slideUrl: editFormData.slideUrl || '',
      color: normalizedColor
    };

    let savedItem = updatedPayload;
    try {
      const res = await fetch(`http://localhost:5000/api/schedules/${encodeURIComponent(selectedCourseForEdit.id)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedPayload)
      });
      if (res.ok) {
        const resData = await res.json();
        if (resData?.success && resData.data) {
          savedItem = resData.data;
        }
      }
    } catch (err) { }

    setSchedules((prev) => {
      const updated = prev.map((item) => (item.id === selectedCourseForEdit.id ? savedItem : item));
      try {
        localStorage.setItem('tbl_schedules', JSON.stringify(updated));
      } catch (err) {
        console.error('LocalStorage write error', err);
      }
      return updated;
    });

    if (dObj) {
      setCalendarDate(new Date(dObj.getFullYear(), dObj.getMonth(), 1));
      setSelectedCalendarDate(dObj);
      setSelectedModernDay(dObj.getDate());
    }

    setIsEditModalOpen(false);
    showToast(`บันทึกการแก้ไข ${savedItem.code} ${savedItem.name} เรียบร้อยแล้ว`);
  };

  // Delete Schedule Item Completely (Synced with Backend)
  const handleDeleteSchedule = async (id) => {
    const courseToDelete = schedules.find((s) => s.id === id);
    if (!courseToDelete) return;
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบตารางสอนวิชา "${courseToDelete.code} ${courseToDelete.name}" ออกจากระบบ?`)) {
      try {
        await fetch(`http://localhost:5000/api/schedules/${encodeURIComponent(id)}`, {
          method: 'DELETE'
        });
      } catch (e) { }

      setSchedules((prev) => {
        const updated = prev.filter((item) => item.id !== id);
        try {
          localStorage.setItem('tbl_schedules', JSON.stringify(updated));
        } catch (err) {
          console.error('LocalStorage write error', err);
        }
        return updated;
      });
      setIsDetailModalOpen(false);
      showToast(`ลบตารางสอน ${courseToDelete.code} ออกจากปฏิทินเรียบร้อยแล้ว`);
    }
  };

  // =============================================================================
  // WEEKLY TIMETABLE HELPERS, COMPUTED STATS & ACTION HANDLERS
  // =============================================================================
  // Helper to parse "HH:MM" to decimal hours (e.g. "09:30" => 9.5)
  const parseTimeToHour = (timeStr) => {
    if (!timeStr) return 8;
    const clean = timeStr.replace(' น.', '').trim();
    const parts = clean.split(':');
    const h = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10);
    return (isNaN(h) ? 8 : h) + ((isNaN(m) ? 0 : m) / 60);
  };

  // Assign lanes to overlapping courses in the same day so nothing is hidden
  const assignLanesToCourses = (dayCourses) => {
    const valid = dayCourses.filter((c) => !c.isEmpty && (c.startTime || c.time));
    const sorted = [...valid].sort((a, b) => {
      const sA = parseTimeToHour(a.startTime || '09:00');
      const sB = parseTimeToHour(b.startTime || '09:00');
      return sA - sB;
    });
    const lanes = [];
    const coursesWithLane = [];

    sorted.forEach((course) => {
      const start = parseTimeToHour(course.startTime || '09:00');
      const end = parseTimeToHour(course.endTime || '12:00');
      let assignedLane = -1;
      for (let i = 0; i < lanes.length; i++) {
        if (lanes[i] <= start) {
          assignedLane = i;
          lanes[i] = end;
          break;
        }
      }
      if (assignedLane === -1) {
        assignedLane = lanes.length;
        lanes.push(end);
      }
      coursesWithLane.push({ ...course, lane: assignedLane, startHour: start, endHour: end });
    });

    const results = coursesWithLane.map((course) => {
      const overlaps = coursesWithLane.filter(
        (other) => course.startHour < other.endHour && course.endHour > other.startHour
      );
      const maxLane = Math.max(...overlaps.map((o) => o.lane), 0);
      return {
        ...course,
        totalLanes: maxLane + 1
      };
    });

    return { coursesWithLane: results, totalLanes: Math.max(1, lanes.length) };
  };

  // Learning type theme styling (สไตล์สีตามประเภทการเรียน)
  const getLearningTypeStyle = (type) => {
    switch (type) {
      case 'บรรยาย':
        return {
          bg: 'bg-[#EFF6FF] hover:bg-[#DBEAFE]/80 text-[#1E3A8A]',
          border: 'border-[#BFDBFE] border-l-4 border-l-[#2563EB]',
          badge: 'bg-[#DBEAFE] text-[#1D4ED8] border-[#93C5FD]',
          codeText: 'text-[#1D4ED8]',
          titleText: 'text-[#0F172A]',
          subText: 'text-[#475569]',
          iconColor: 'text-[#2563EB]'
        };
      case 'บรรยาย/สัมมนา':
      case 'สัมมนา':
        return {
          bg: 'bg-[#FFFBEB] hover:bg-[#FEF3C7]/80 text-[#78350F]',
          border: 'border-[#FDE68A] border-l-4 border-l-[#D97706]',
          badge: 'bg-[#FEF3C7] text-[#B45309] border-[#FCD34D]',
          codeText: 'text-[#B45309]',
          titleText: 'text-[#0F172A]',
          subText: 'text-[#475569]',
          iconColor: 'text-[#D97706]'
        };
      case 'ปฏิบัติการ/โครงงาน':
      case 'ปฏิบัติการ':
      case 'โครงงาน':
        return {
          bg: 'bg-[#FAF5FF] hover:bg-[#F3E8FF]/80 text-[#581C87]',
          border: 'border-[#E9D5FF] border-l-4 border-l-[#7C3AED]',
          badge: 'bg-[#F3E8FF] text-[#6D28D9] border-[#D8B4FE]',
          codeText: 'text-[#6D28D9]',
          titleText: 'text-[#0F172A]',
          subText: 'text-[#475569]',
          iconColor: 'text-[#7C3AED]'
        };
      default:
        return {
          bg: 'bg-slate-50 hover:bg-slate-100 text-slate-800',
          border: 'border-slate-200 border-l-4 border-l-slate-500',
          badge: 'bg-slate-100 text-slate-700 border-slate-200',
          codeText: 'text-slate-800',
          titleText: 'text-[#0F172A]',
          subText: 'text-[#475569]',
          iconColor: 'text-slate-600'
        };
    }
  };

  // Filtered schedule list
  const filteredSchedules = useMemo(() => {
    return schedules.filter((item) => {
      if (item.isEmpty) return false;
      if (selectedAcademicYear && item.academicYear && item.academicYear !== selectedAcademicYear) {
        return false;
      }
      if (selectedSemester && item.semester && item.semester !== selectedSemester) {
        return false;
      }
      if (selectedProgramFilter !== 'all' && item.program && item.program !== selectedProgramFilter) {
        return false;
      }
      if (learningTypeFilter !== 'all' && item.type && item.type !== learningTypeFilter) {
        return false;
      }
      if (scheduleSearchQuery.trim()) {
        const q = scheduleSearchQuery.toLowerCase().trim();
        const matchCode = (item.code || '').toLowerCase().includes(q);
        const matchName = (item.name || '').toLowerCase().includes(q);
        const matchInstructor = (item.instructor || '').toLowerCase().includes(q);
        const matchRoom = (item.room || '').toLowerCase().includes(q);
        if (!matchCode && !matchName && !matchInstructor && !matchRoom) {
          return false;
        }
      }
      return true;
    });
  }, [schedules, selectedAcademicYear, selectedSemester, selectedProgramFilter, learningTypeFilter, scheduleSearchQuery]);

  // Statistics for the 4 bottom summary cards
  const totalCoursesCount = useMemo(() => {
    const codes = new Set(schedules.filter((s) => !s.isEmpty && s.code).map((s) => s.code));
    return codes.size;
  }, [schedules]);

  const activeCoursesCount = useMemo(() => {
    const active = schedules.filter((s) => !s.isEmpty && s.code && (!s.status || s.status === 'scheduled'));
    const codes = new Set(active.map((s) => s.code));
    return codes.size;
  }, [schedules]);

  const totalSectionsCount = useMemo(() => {
    const secSet = new Set(schedules.filter((s) => !s.isEmpty && s.code).map((s) => `${s.code}-${s.sec || '1'}`));
    return secSet.size;
  }, [schedules]);

  const totalWeeklySlotsCount = useMemo(() => {
    return filteredSchedules.length;
  }, [filteredSchedules]);

  // Distinct programs for the filter dropdown
  const availableProgramsList = useMemo(() => {
    const pSet = new Set();
    schedules.forEach((s) => {
      if (s.program) pSet.add(s.program);
    });
    return Array.from(pSet);
  }, [schedules]);

  // Handlers for Add/Edit/Delete/Import/Export
  const handleOpenAddScheduleModal = (prefill = {}) => {
    setScheduleForm({
      id: '',
      academicYear: selectedAcademicYear || '2568',
      semester: selectedSemester || '1',
      code: '',
      name: '',
      sec: 'Sec 01',
      type: 'บรรยาย',
      day: prefill.day || 'จันทร์',
      startTime: prefill.startTime || '09:00',
      endTime: prefill.endTime || '12:00',
      room: 'ห้องอบรม 3 ศูนย์ฝึกอบรม TBL',
      instructor: '',
      program: selectedProgramFilter !== 'all' ? selectedProgramFilter : 'หลักสูตรความปลอดภัยและโลจิสติกส์'
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditScheduleModal = (item) => {
    if (!item) return;
    setScheduleForm({
      id: item.id,
      academicYear: item.academicYear || selectedAcademicYear || '2568',
      semester: item.semester || selectedSemester || '1',
      code: item.code || '',
      name: item.name || '',
      sec: item.sec || 'Sec 01',
      type: item.type || 'บรรยาย',
      day: item.day || 'จันทร์',
      startTime: item.startTime || '09:00',
      endTime: item.endTime || '12:00',
      room: item.room || '',
      instructor: item.instructor || '',
      program: item.program || 'หลักสูตรความปลอดภัยและโลจิสติกส์'
    });
    setIsEditModalOpen(true);
  };

  const handleSaveScheduleModal = (e) => {
    e.preventDefault();
    if (!scheduleForm.code.trim() || !scheduleForm.name.trim() || !scheduleForm.instructor.trim()) {
      alert('กรุณากรอกรหัสวิชา, ชื่อวิชา และอาจารย์ผู้สอนให้ครบถ้วน');
      return;
    }

    const dayEnMap = {
      'จันทร์': 'Monday',
      'อังคาร': 'Tuesday',
      'พุธ': 'Wednesday',
      'พฤหัสบดี': 'Thursday',
      'พฤหัส': 'Thursday',
      'ศุกร์': 'Friday',
      'เสาร์': 'Saturday',
      'อาทิตย์': 'Sunday'
    };

    const dayIndexMap = {
      'อาทิตย์': 0,
      'จันทร์': 1,
      'อังคาร': 2,
      'พุธ': 3,
      'พฤหัสบดี': 4,
      'พฤหัส': 4,
      'ศุกร์': 5,
      'เสาร์': 6
    };

    const formattedTime = `${scheduleForm.startTime} - ${scheduleForm.endTime} น.`;

    if (scheduleForm.id) {
      setSchedules((prev) =>
        prev.map((item) => {
          if (item.id === scheduleForm.id) {
            return {
              ...item,
              academicYear: scheduleForm.academicYear,
              semester: scheduleForm.semester,
              code: scheduleForm.code.toUpperCase().trim(),
              name: scheduleForm.name.trim(),
              sec: scheduleForm.sec,
              type: scheduleForm.type,
              day: scheduleForm.day,
              dayEn: dayEnMap[scheduleForm.day] || 'Monday',
              dayIndex: dayIndexMap[scheduleForm.day] ?? 1,
              startTime: scheduleForm.startTime,
              endTime: scheduleForm.endTime,
              time: formattedTime,
              room: scheduleForm.room.trim(),
              instructor: scheduleForm.instructor.trim(),
              program: scheduleForm.program
            };
          }
          return item;
        })
      );
      setIsEditModalOpen(false);
      showToast(`แก้ไขตารางเรียนวิชา ${scheduleForm.code} สำเร็จแล้ว`);
    } else {
      const newItem = {
        id: `SCH-${Date.now().toString().slice(-4)}`,
        academicYear: scheduleForm.academicYear,
        semester: scheduleForm.semester,
        code: scheduleForm.code.toUpperCase().trim(),
        name: scheduleForm.name.trim(),
        sec: scheduleForm.sec,
        type: scheduleForm.type,
        day: scheduleForm.day,
        dayEn: dayEnMap[scheduleForm.day] || 'Monday',
        dayIndex: dayIndexMap[scheduleForm.day] ?? 1,
        startTime: scheduleForm.startTime,
        endTime: scheduleForm.endTime,
        time: formattedTime,
        room: scheduleForm.room.trim(),
        instructor: scheduleForm.instructor.trim(),
        program: scheduleForm.program,
        status: 'scheduled',
        capacity: 50,
        enrolled: 0
      };
      setSchedules((prev) => [...prev, newItem]);
      setIsAddModalOpen(false);
      showToast(`เพิ่มตารางเรียนวิชา ${newItem.code} ${newItem.name} สำเร็จแล้ว`);
    }
  };

  const handleOpenDeleteScheduleModal = (item) => {
    setScheduleToDelete(item);
    setIsDeleteModalOpen(true);
  };

  const handleConfirmDeleteSchedule = () => {
    if (!scheduleToDelete) return;
    setSchedules((prev) => prev.filter((it) => it.id !== scheduleToDelete.id));
    setIsDeleteModalOpen(false);
    showToast(`ลบตารางเรียนวิชา ${scheduleToDelete.code} เรียบร้อยแล้ว`);
    setScheduleToDelete(null);
  };

  const handleSimulateImport = () => {
    setIsImporting(true);
    setTimeout(() => {
      const importedSample = {
        id: `SCH-IMP-${Date.now().toString().slice(-4)}`,
        academicYear: selectedAcademicYear,
        semester: selectedSemester,
        code: 'LOG-309',
        name: 'การจัดการคลังสินค้าอัจฉริยะ Smart Warehouse & RFID',
        sec: 'Sec 01',
        type: 'ปฏิบัติการ/โครงงาน',
        day: 'พฤหัสบดี',
        dayEn: 'Thursday',
        dayIndex: 4,
        startTime: '13:00',
        endTime: '16:00',
        time: '13:00 - 16:00 น.',
        room: 'ศูนย์ทดสอบคลังสินค้า TBL',
        instructor: 'ดร.ชาญชัย ชาญวิทย์',
        program: 'หลักสูตรการจัดการซัพพลายเชน',
        status: 'scheduled',
        capacity: 40,
        enrolled: 25
      };
      setSchedules((prev) => [...prev, importedSample]);
      setIsImporting(false);
      setIsImportModalOpen(false);
      setImportFileName('');
      showToast('นำเข้าข้อมูลตารางเรียนจากไฟล์สำเร็จ (เพิ่ม 1 รายการ)');
    }, 800);
  };

  const handleExportSchedule = () => {
    try {
      const csvHeader = 'รหัสวิชา,ชื่อรายวิชา,Section,ประเภทการเรียน,วันเรียน,เวลาเริ่มต้น,เวลาสิ้นสุด,ห้องเรียน,อาจารย์ผู้สอน,ปีการศึกษา,ภาคการศึกษา\n';
      const csvRows = filteredSchedules
        .map((s) => `"${s.code}","${s.name}","${s.sec}","${s.type}","${s.day}","${s.startTime}","${s.endTime}","${s.room}","${s.instructor}","${s.academicYear}","${s.semester}"`)
        .join('\n');
      const blob = new Blob(['\uFEFF' + csvHeader + csvRows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `ตารางเรียน_ปี${selectedAcademicYear}_เทอม${selectedSemester}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      showToast('ส่งออกข้อมูลตารางเรียนเป็นไฟล์ CSV สำเร็จ');
    } catch {
      showToast('ส่งออกข้อมูลตารางเรียนสำเร็จ');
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
  const [examTypeFilter, setExamTypeFilter] = useState('all'); // 'all' | 'final' | 'practical'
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

  const handleOpenAddExamModal = (targetDate, anchorEl = null) => {
    const defaultDate = typeof targetDate === 'string' && targetDate ? targetDate : (toISODateString(selectedExamCalendarDate) || '2026-11-22');
    const thaiDay = getThaiDayFromDateStr(defaultDate);
    const thaiDate = formatThaiDate(defaultDate);
    setPopoverAnchor(computeSidePopoverPos(anchorEl, 420, 560));
    setIsEditExamModalOpen(false);
    setExamFormData({
      code: 'LAW-104',
      name: 'วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก',
      date: thaiDate,
      isoDate: defaultDate,
      day: thaiDay,
      time: '09:00 - 12:00 น.',
      type: 'สอบปลายภาค (Final Examination)',
      room: 'ห้องสอบ DT-HALL 1 (ชั้น 2)',
      seats: '45 ที่นั่ง (แถว A1-D10)',
      proctor: 'ดร.ปกรณ์ เก่งสุดยอด, อ.ณภัทร สุขใจ'
    });
    setIsAddExamModalOpen(true);
  };

  const handleOpenEditExamModal = (exam, anchorEl = null) => {
    setPopoverAnchor(computeSidePopoverPos(anchorEl, 420, 540));
    setIsAddExamModalOpen(false);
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
    if (!examFormData.name?.trim() || !examFormData.code?.trim()) {
      alert('กรุณากรอกรหัสวิชาและชื่อวิชา');
      return;
    }
    const examDateObj = parseDateSafe(examFormData.isoDate || examFormData.date) || new Date(2026, 10, 22);
    const isoDateStr = toISODateString(examDateObj);
    const thaiDateStr = formatThaiDate(isoDateStr);
    const thaiDayName = getThaiDayFromDateStr(isoDateStr);

    const newExam = {
      id: `EXAM-${Date.now()}`,
      ...examFormData,
      code: examFormData.code.trim(),
      name: examFormData.name.trim(),
      isoDate: isoDateStr,
      date: thaiDateStr,
      day: thaiDayName,
      status: 'ready'
    };

    const updatedExams = [newExam, ...exams];
    saveExams(updatedExams);

    // Auto-sync into schedules so it appears seamlessly in class calendar as well
    const [sH, sM] = (newExam.time || '09:00').split(':').map(Number);
    const startDec = (isNaN(sH) ? 9 : sH) + ((sM || 0) / 60);
    const examScheduleItem = {
      id: `SCH-${newExam.id}`,
      day: thaiDayName,
      dayEn: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][examDateObj.getDay()],
      dayIndex: examDateObj.getDay(),
      date: isoDateStr,
      startDate: isoDateStr,
      endDate: isoDateStr,
      timeSlot: startDec < 12 ? 'morning' : 'afternoon',
      code: newExam.code,
      name: `[สอบ] ${newExam.name}`,
      courseCode: newExam.code,
      courseName: newExam.name,
      sec: 'Sec 1',
      category: newExam.category || 'วิชาบังคับ',
      courseType: newExam.category || 'วิชาบังคับ',
      type: newExam.type || 'สอบปลายภาค',
      instructor: newExam.proctor || 'กรรมการคุมสอบ',
      room: newExam.room || 'ห้องสอบ DT-HALL 1',
      location: newExam.room || 'ห้องสอบ DT-HALL 1',
      time: newExam.time || '09:00 - 12:00 น.',
      startTime: (newExam.time || '09:00').split(/[–-]/)[0]?.trim() || '09:00',
      endTime: (newExam.time || '12:00').split(/[–-]/)[1]?.replace(' น.', '')?.trim() || '12:00',
      color: (newExam.category || 'วิชาบังคับ') === 'วิชาบังคับ' ? 'green' : 'blue',
      badge: newExam.category || 'วิชาบังคับ',
      isExam: true,
      status: 'scheduled',
      capacity: 50,
      enrolled: 0
    };

    setSchedules((prev) => {
      const updated = [...prev.filter((s) => s.id !== examScheduleItem.id), examScheduleItem];
      try {
        localStorage.setItem('tbl_schedules', JSON.stringify(updated));
      } catch (err) { }
      return updated;
    });

    // Automatically navigate calendar and daily agenda to the added exam date
    setExamCalendarDate(new Date(examDateObj.getFullYear(), examDateObj.getMonth(), 1));
    setSelectedExamCalendarDate(examDateObj);
    setCalendarDate(new Date(examDateObj.getFullYear(), examDateObj.getMonth(), 1));
    setSelectedCalendarDate(examDateObj);

    // Reset filters so the exam is immediately visible
    setExamSearchQuery('');
    setExamDateFilter('all');
    setExamRoomFilter('all');

    setIsAddExamModalOpen(false);
    showToast(`เพิ่มตารางสอบวิชา ${newExam.code} วันที่ ${thaiDateStr} สำเร็จแล้ว`);
  };

  const handleSaveEditExam = (e) => {
    e.preventDefault();
    if (!selectedExam) return;
    const examDateObj = parseDateSafe(examFormData.isoDate || examFormData.date) || new Date();
    const isoDateStr = toISODateString(examDateObj);
    const thaiDateStr = formatThaiDate(isoDateStr);
    const thaiDayName = getThaiDayFromDateStr(isoDateStr);

    const updatedExamItem = {
      ...selectedExam,
      ...examFormData,
      code: examFormData.code.trim(),
      name: examFormData.name.trim(),
      isoDate: isoDateStr,
      date: thaiDateStr,
      day: thaiDayName
    };

    const updatedExams = exams.map((ex) => (ex.id === selectedExam.id ? updatedExamItem : ex));
    saveExams(updatedExams);

    // Sync in schedules
    setSchedules((prev) => {
      const updated = prev.map((s) => {
        if (s.id === `SCH-${selectedExam.id}` || (s.code === selectedExam.code && s.isExam)) {
          return {
            ...s,
            date: isoDateStr,
            day: thaiDayName,
            name: `[สอบ] ${updatedExamItem.name}`,
            courseName: updatedExamItem.name,
            code: updatedExamItem.code,
            courseCode: updatedExamItem.code,
            room: updatedExamItem.room,
            location: updatedExamItem.room,
            time: updatedExamItem.time,
            instructor: updatedExamItem.proctor
          };
        }
        return s;
      });
      try {
        localStorage.setItem('tbl_schedules', JSON.stringify(updated));
      } catch (e) { }
      return updated;
    });

    setExamCalendarDate(new Date(examDateObj.getFullYear(), examDateObj.getMonth(), 1));
    setSelectedExamCalendarDate(examDateObj);

    setIsEditExamModalOpen(false);
    showToast(`บันทึกการแก้ไขตารางสอบวิชา ${examFormData.code} เรียบร้อยแล้ว`);
  };

  const handleDeleteExam = (examId) => {
    const exItem = exams.find((x) => x.id === examId);
    if (!exItem) return;
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบกำหนดการสอบวิชา "${exItem.code} ${exItem.name}"?`)) {
      const updatedExams = exams.filter((x) => x.id !== examId);
      saveExams(updatedExams);
      setSchedules((prev) => {
        const updated = prev.filter((s) => s.id !== `SCH-${examId}` && !(s.code === exItem.code && s.isExam));
        try {
          localStorage.setItem('tbl_schedules', JSON.stringify(updated));
        } catch (e) { }
        return updated;
      });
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
          subtitle: 'วางแผน จัดสรรตารางการเรียนการสอน คาบปฏิบัติการ และกำหนดการเรียนประจำภาคเรียน',
          category: 'จัดการข้อมูล',
          pageName: 'จัดการตารางเรียน'
        };
      case 'manage-exams':
        return {
          title: 'จัดการตารางสอบ',
          subtitle: 'ระบบบริหารจัดการตารางสอบปลายภาคเรียน กำหนดวันสอบ ห้องสอบ และผู้คุมสอบ',
          category: 'จัดการข้อมูล',
          pageName: 'จัดการตารางสอบ'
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
          title: 'จัดการผลงาน / โครงงาน',
          subtitle: 'รวบรวมผลงาน ติดตามผู้รับผิดชอบ และตรวจสอบการอนุมัติโครงงานของพนักงาน',
          category: 'จัดการการเรียนรู้',
          pageName: 'จัดการผลงาน / โครงงาน'
        };
      case 'notifications':
        return {
          title: 'การแจ้งเตือนระบบ',
          subtitle: 'จัดการข่าวสาร ประกาศ และการแจ้งเตือนอัตโนมัติถึงบุคลากรในระบบ',
          category: 'การแจ้งเตือน',
          pageName: 'การแจ้งเตือนระบบ'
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
    <div className="h-screen bg-[#F8FAFC] text-slate-800 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white overflow-hidden">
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
      <div className="flex flex-1 overflow-hidden min-h-0 relative">
        {/* Backdrop Overlay: fades in smoothly when sidebar is open, click outside to close */}
        <div
          className={`fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] z-40 transition-opacity duration-300 ease-in-out ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
            }`}
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />

        {/* ========================================================= */}
        {/* SLIDE-OUT OVERLAY SIDEBAR: PROFESSIONAL CORPORATE ERP      */}
        {/* ========================================================= */}
        <aside
          className={`sidebar sidebar-container bg-gradient-to-b from-[#1860C3] via-[#1556B5] to-[#0E449A] border-r border-[#206AD2] text-slate-100 flex flex-col fixed top-0 left-0 bottom-0 z-50 w-72 sm:w-80 shadow-2xl transition-transform duration-300 ease-in-out select-none h-full h-screen h-[100dvh] max-h-screen overflow-hidden ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
            }`}
          aria-label="เมนูหลักผู้ดูแลระบบ"
        >
          {/* Clean accent strip on left edge (subtle and crisp, no fuzzy blur) */}
          <div className="absolute left-0 top-24 bottom-24 w-1.5 bg-sky-400/80 rounded-r-full pointer-events-none" />

          {/* 1. ส่วน Header ในแถบเมนู: โลโก้ TBL REG และปุ่มปิด (X) */}
          <div className="sidebar-header h-18 sm:h-20 px-4 flex items-center justify-between border-b border-white/15 shrink-0 flex-shrink-0">
            <div className="flex items-center overflow-hidden flex-1 pl-1">
              <img
                src={tblRegLogo}
                alt="TBL REG Logo"
                className="h-10 sm:h-11 max-w-[190px] transition-all duration-200 object-contain drop-shadow-[0_2px_10px_rgba(0,0,0,0.3)] select-none"
              />
            </div>

            {/* Close button inside sidebar */}
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              title="ปิดแถบเมนู (X)"
              className="text-sky-200 hover:text-white p-2 rounded-xl hover:bg-white/15 active:bg-white/20 transition-all cursor-pointer shrink-0"
              aria-label="ปิดแถบเมนู"
            >
              <X className="w-5.5 h-5.5 stroke-[2.2]" />
            </button>
          </div>

          {/* 2. ส่วน Navigation: รายการเมนูหลักและเมนูย่อยทั้งหมด */}
          <div className="sidebar-navigation sidebar-scrollbar flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-3 py-4 space-y-4">
            {/* 1. ภาพรวมระบบ (Overview) */}
            <div>
              <button
                onClick={() => handleSelectMenu('overview')}
                className={`w-full flex items-center gap-3 px-3.5 py-2 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'overview'
                  ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                  : 'text-white/90 hover:text-white hover:bg-white/10 font-[500]'
                  }`}
                title="ภาพรวมระบบ"
              >
                <LayoutDashboard className={`w-5.5 h-5.5 flex-shrink-0 ${activeMenu === 'overview' ? 'text-white' : 'text-sky-200'}`} />
                <span className="text-[23px]">ภาพรวมระบบ</span>
              </button>
            </div>

            {/* 2. จัดการข้อมูล (Data Management) */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('data')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[23px] font-[700] text-white hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Database className="w-5.5 h-5.5 text-sky-200 flex-shrink-0" />
                  <span>จัดการข้อมูล</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${expandedSections.data ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Sub-items (Tree Hierarchy with Connecting Nodes) */}
              {expandedSections.data && (
                <div className="relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5">
                  {/* Item 1: จัดการข้อมูลพนักงาน */}
                  <button
                    onClick={() => handleSelectMenu('manage-employees')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-employees'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการข้อมูลพนักงาน"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-employees' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการข้อมูลพนักงาน</span>
                  </button>

                  {/* Item 2: จัดการวิชาและหลักสูตร */}
                  <button
                    onClick={() => handleSelectMenu('manage-courses')}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-courses'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการวิชาและหลักสูตร"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-courses' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                        }`} />
                      <span className="text-[21.5px]">จัดการวิชาและหลักสูตร</span>
                    </div>
                  </button>

                  {/* Item 3: จัดการตารางเรียน */}
                  <button
                    onClick={() => {
                      handleSelectMenu('manage-schedule');
                      setActiveTab('classes');
                    }}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-schedule'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการตารางเรียน"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-schedule' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                        }`} />
                      <span className="text-[21.5px]">จัดการตารางเรียน</span>
                    </div>
                  </button>

                  {/* Item 4: จัดการข่าวสาร */}
                  <button
                    onClick={() => handleSelectMenu('manage-news')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-news'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการข่าวสาร"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-news' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการข่าวสาร</span>
                  </button>
                </div>
              )}
            </div>

            {/* 3. จัดการการเรียนรู้ (Learning Management) */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('learning')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[23px] font-[700] text-white hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <GraduationCap className="w-5.5 h-5.5 text-sky-200 flex-shrink-0" />
                  <span>จัดการการเรียนรู้</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${expandedSections.learning ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Sub-items (Tree Hierarchy) */}
              {expandedSections.learning && (
                <div className="relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5">
                  <button
                    onClick={() => handleSelectMenu('manage-reg')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-reg'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการการลงทะเบียน"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-reg' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการการลงทะเบียน</span>
                  </button>

                  <button
                    onClick={() => handleSelectMenu('manage-grades')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-grades'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการผลการเรียน"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-grades' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการผลการเรียน</span>
                  </button>

                  <button
                    onClick={() => handleSelectMenu('manage-training')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-training'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการสถานะการอบรม"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-training' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการสถานะการอบรม</span>
                  </button>

                  <button
                    onClick={() => handleSelectMenu('manage-projects')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-projects'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการผลงาน / โครงงาน"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-projects' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการผลงาน / โครงงาน</span>
                  </button>

                  {/* Item 5: จัดการ Learning Card */}
                  <button
                    onClick={() => handleSelectMenu('manage-learning-card')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'manage-learning-card'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการ Learning Card"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'manage-learning-card' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการ Learning Card</span>
                  </button>

                  {/* Item 6: Employee Certify */}
                  <button
                    onClick={() => handleSelectMenu('employee-certify')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'employee-certify'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="Employee Certify"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'employee-certify' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">Employee Certify</span>
                  </button>
                </div>
              )}
            </div>

            {/* 4. จัดการการแจ้งเตือน */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('notifications')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[23px] font-[700] text-white hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <Bell className="w-5.5 h-5.5 text-sky-200 flex-shrink-0" />
                  <span>จัดการการแจ้งเตือน</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${expandedSections.notifications ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Sub-items */}
              {expandedSections.notifications && (
                <div className="relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5">
                  <button
                    onClick={() => handleSelectMenu('notifications')}
                    className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'notifications'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="รายการแจ้งเตือน"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'notifications' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                        }`} />
                      <span className="text-[21.5px]">รายการแจ้งเตือน</span>
                    </div>
                    <span className="px-2 py-0.5 text-[14px] font-semibold rounded-full bg-white/20 text-white">
                      0
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* 5. รายงานและระบบ (System & Reports) */}
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('system')}
                className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-[23px] font-[700] text-white hover:bg-white/10 transition-colors cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <BarChart3 className="w-5.5 h-5.5 text-sky-200 flex-shrink-0" />
                  <span>รายงานและระบบ</span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-sky-200 group-hover:text-white transition-transform duration-200 ${expandedSections.system ? 'rotate-180' : ''
                    }`}
                />
              </button>

              {/* Sub-items */}
              {expandedSections.system && (
                <div className="relative ml-6 pl-4 border-l-2 border-white/25 space-y-1.5 my-1.5">
                  <button
                    onClick={() => handleSelectMenu('reports')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'reports'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="รายงานและส่งออกข้อมูล"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'reports' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">รายงานและส่งออกข้อมูล</span>
                  </button>

                  <button
                    onClick={() => handleSelectMenu('users-permissions')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'users-permissions'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการผู้ใช้และสิทธิ์"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'users-permissions' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการผู้ใช้และสิทธิ์</span>
                  </button>

                  <button
                    onClick={() => handleSelectMenu('audit-log')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'audit-log'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="ประวัติการใช้งานระบบ"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'audit-log' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">ประวัติการใช้งานระบบ</span>
                  </button>

                  <button
                    onClick={() => handleSelectMenu('terms')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'terms'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="จัดการข้อตกลงและเงื่อนไข"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'terms' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">จัดการข้อตกลงและเงื่อนไข</span>
                  </button>

                  <button
                    onClick={() => handleSelectMenu('settings')}
                    className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl transition-all duration-150 cursor-pointer ${activeMenu === 'settings'
                      ? 'bg-[#2563EB] text-white font-semibold shadow-xs border border-blue-400/30'
                      : 'text-white/90 hover:text-white hover:bg-white/10 font-normal group'
                      }`}
                    title="ตั้งค่าระบบ"
                  >
                    <span className={`w-2 h-2 rounded-full shrink-0 transition-colors ${activeMenu === 'settings' ? 'bg-white shadow-xs' : 'border border-sky-200/80 bg-white/30 group-hover:bg-white'
                      }`} />
                    <span className="text-[21.5px]">ตั้งค่าระบบ</span>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* 3. ส่วน Footer: ปุ่มออกจากระบบและข้อมูลเวอร์ชันระบบ */}
          <div className="sidebar-footer p-3.5 border-t border-white/15 bg-black/15 space-y-2 shrink-0 flex-shrink-0">
            {/* Logout button */}
            <button
              onClick={() => {
                setSidebarOpen(false);
                if (typeof onLogout === 'function') onLogout();
              }}
              className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-slate-200 hover:text-rose-200 hover:bg-rose-500/20 transition-colors text-[21.5px] font-[600] cursor-pointer"
              title="ออกจากระบบ"
            >
              <LogOut className="w-5 h-5 text-rose-300 flex-shrink-0" />
              <span>ออกจากระบบ</span>
            </button>

            {/* System Status Indicator */}
            {!sidebarCollapsed && (
              <div className="pt-2 px-3 flex items-center justify-between text-[17.5px] font-[400] text-sky-100/90 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
                  <span>ระบบพร้อมใช้งาน</span>
                </div>
                <span className="font-mono text-[14px] text-sky-200/80">v2.4.0 ERP</span>
              </div>
            )}
          </div>
        </aside>

        {/* ========================================================= */}
        {/* MAIN BODY AREA                                            */}
        {/* ========================================================= */}
        <div className="flex-1 flex flex-col min-w-0 overflow-y-auto main-scrollbar min-h-0">
          {/* Top Bar / Header - Two-Tone Diagonal Blue & White Style */}
          <header className="sticky top-0 z-20 h-[76px] bg-white border-b border-slate-200/90 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
            {/* Decorative Background Layer (Overflow-hidden only on shapes so dropdowns never clip) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              {/* Top full-width bright azure-blue strip */}
              <div className="absolute top-0 left-0 right-0 h-[24px] bg-[#1D74E8]" />
              {/* Left diagonal trapezoid bright azure-blue brand block */}
              <div
                className="absolute top-0 left-0 bottom-0 w-[235px] sm:w-[290px] md:w-[320px] bg-[#1D74E8] drop-shadow-[4px_0_6px_rgba(29,116,232,0.22)]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, calc(100% - 48px) 100%, 0 100%)'
                }}
              />
            </div>

            {/* Interactive Foreground Layer */}
            <div className="relative z-10 h-full flex flex-col">
              {/* Top Utility Blue Strip (Right area above white bar) */}
              <div className="h-[24px] px-4 sm:px-6 flex items-center justify-end text-white/95 text-[13.5px] font-medium pl-[210px] sm:pl-[275px] md:pl-[310px]">

              </div>

              {/* Lower Main White Row + Left Brand Overlap */}
              <div className="flex-1 px-4 sm:px-6 flex items-center justify-between">
                {/* Left: 3-Bar Hamburger Menu Button & Brand Logo (Centered vertically across full blue block) */}
                <div className="flex items-center gap-2.5 sm:gap-3 -mt-[24px] pr-10">
                  {/* 3-Bar Hamburger Menu Button (ปุ่มขีด 3 ขีด) */}
                  <button
                    type="button"
                    onClick={() => setSidebarOpen((prev) => !prev)}
                    className="p-2 -ml-1 text-white hover:bg-white/15 active:bg-white/25 rounded-xl transition-all cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white/40"
                    title={sidebarOpen ? "ปิดแถบเมนู (X)" : "เปิดแถบเมนูนำทาง (☰)"}
                    aria-label={sidebarOpen ? "ปิดแถบเมนู" : "เปิดแถบเมนูนำทาง"}
                    aria-expanded={sidebarOpen}
                  >
                    {sidebarOpen ? (
                      <X className="w-6 h-6 stroke-[2.3] transition-transform duration-200" />
                    ) : (
                      <Menu className="w-6 h-6 stroke-[2.3] transition-transform duration-200" />
                    )}
                  </button>

                  {/* Brand Logo in Top Bar */}
                  <div
                    className="flex items-center cursor-pointer select-none"
                    onClick={() => {
                      setActiveMenu('overview');
                      setSidebarOpen(false);
                    }}
                    title="กลับสู่หน้าภาพรวมระบบ"
                  >
                    <img
                      src={tblRegLogo}
                      alt="TBL REG Logo"
                      className="h-7 sm:h-8.5 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
                    />
                  </div>
                </div>

                {/* Spacer */}
                <div className="flex-1" />

                {/* Right: Font Size Control, Notifications and Admin Profile (On clean white surface) */}
                <div className="flex items-center gap-2 sm:gap-3">
                  {/* Global Modern Font Size Adjuster */}
                  <FontSizeControl
                    onScaleChange={(nextScale) =>
                      showToast(`ปรับขนาดตัวอักษรทั้งเว็บไซต์เป็น ${Math.round(nextScale * 100)}%`)
                    }
                  />

                  {/* Notification Bell (Live Alerts from Employee Project / Work Updates) */}
                  <div className="relative" ref={adminBellRef}>
                    <button
                      type="button"
                      onClick={() => {
                        setAdminBellOpen((prev) => !prev);
                        setProfileDropdownOpen(false);
                      }}
                      className={`relative w-10 h-10 rounded-full border shadow-[0_2px_10px_-6px_rgba(29,116,232,0.28)] flex items-center justify-center transition-all duration-200 cursor-pointer ${
                        adminBellOpen
                          ? 'bg-[#EAF3FF] border-[#93C5FD] text-[#1D74E8]'
                          : 'bg-[#F5F9FF] hover:bg-[#EAF3FF] border-[#D8E7FA] hover:border-[#93C5FD] text-[#1D74E8]'
                      }`}
                      title="การแจ้งเตือนผู้ดูแลระบบ"
                    >
                      <Bell className="w-4.5 h-4.5" />
                      <span
                        className={`absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full text-[11px] font-bold text-white flex items-center justify-center ring-2 ring-white shadow-xs ${
                          unreadAdminAlertsCount > 0 ? 'bg-rose-500 animate-pulse' : 'bg-[#1D74E8]'
                        }`}
                      >
                        {unreadAdminAlertsCount}
                      </span>
                    </button>

                    {adminBellOpen && (
                      <div className="absolute right-0 mt-2.5 w-[345px] sm:w-[400px] bg-white rounded-2xl border border-slate-200/90 shadow-2xl overflow-hidden z-50 font-thai">
                        {/* Header */}
                        <div className="px-4 py-3.5 bg-gradient-to-r from-[#F5F9FF] to-white border-b border-slate-100 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-100 text-[#1D74E8] flex items-center justify-center shrink-0">
                              <Bell className="w-4.5 h-4.5" />
                            </div>
                            <div>
                              <div className="flex items-center gap-2">
                                <h4 className="text-[16px] font-bold text-slate-900 leading-tight">
                                  การแจ้งเตือนทั้งหมด
                                </h4>
                                {unreadAdminAlertsCount > 0 && (
                                  <span className="px-2 py-0.5 rounded-full bg-rose-50 border border-rose-200 text-rose-600 text-[12px] font-bold">
                                    {unreadAdminAlertsCount} ใหม่
                                  </span>
                                )}
                              </div>
                              <p className="text-[12.5px] text-slate-500 leading-tight mt-0.5">
                                อัปเดตผลงาน / โครงการจากพนักงานในระบบ
                              </p>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => setAdminBellOpen(false)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                            title="ปิด"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Alerts List */}
                        <div className="max-h-[370px] overflow-y-auto divide-y divide-slate-100">
                          {adminAlerts.length === 0 ? (
                            <div className="py-10 px-5 text-center">
                              <div className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 text-slate-300 flex items-center justify-center mx-auto mb-2.5">
                                <Bell className="w-6 h-6" />
                              </div>
                              <p className="text-[15px] font-semibold text-slate-600">
                                ยังไม่มีการแจ้งเตือนใหม่
                              </p>
                              <p className="text-[13px] text-slate-400 mt-1">
                                เมื่อพนักงานอัปเดตความคืบหน้าผลงานหรือโครงการ ระบบจะแจ้งเตือนที่นี่ทันที
                              </p>
                            </div>
                          ) : (
                            adminAlerts.map((alert) => {
                              const isCompleted = Number(alert.newProgress) >= 100;
                              return (
                                <div
                                  key={alert.id}
                                  className={`px-4 py-3.5 transition-colors hover:bg-slate-50/80 ${
                                    !alert.read ? 'bg-blue-50/30' : 'bg-white'
                                  }`}
                                >
                                  <div className="flex items-start gap-3">
                                    <div
                                      className={`w-9.5 h-9.5 rounded-xl flex items-center justify-center shrink-0 mt-0.5 border ${
                                        isCompleted
                                          ? 'bg-emerald-50 border-emerald-200 text-emerald-600'
                                          : 'bg-blue-50 border-blue-100 text-[#1D74E8]'
                                      }`}
                                    >
                                      <Briefcase className="w-4.5 h-4.5" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                      <div className="flex items-start justify-between gap-2">
                                        <p className="text-[14.5px] font-bold text-slate-900 leading-snug">
                                          {alert.title}
                                        </p>
                                        {!alert.read && (
                                          <span className="w-2.5 h-2.5 rounded-full bg-[#1D74E8] shrink-0 mt-1.5" />
                                        )}
                                      </div>

                                      <div className="flex flex-wrap items-center gap-1.5 mt-1">
                                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[12px] font-semibold">
                                          {alert.employeeName} ({alert.employeeId})
                                        </span>
                                        <span
                                          className={`inline-flex items-center px-2 py-0.5 rounded-md text-[12px] font-bold ${
                                            isCompleted
                                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                              : 'bg-blue-50 text-[#1D74E8] border border-blue-200/70'
                                          }`}
                                        >
                                          {alert.prevProgress !== alert.newProgress
                                            ? `${alert.prevProgress}% → ${alert.newProgress}%`
                                            : `${alert.newProgress}%`}
                                        </span>
                                      </div>

                                      <p className="text-[13.5px] text-slate-600 mt-1.5 leading-relaxed line-clamp-2">
                                        โครงการ: <span className="font-semibold text-slate-800">{alert.projectName || alert.projectCode}</span>
                                        {alert.period ? ` • งวด ${alert.period}` : ''}
                                        {alert.filesCount > 0 ? ` • แนบไฟล์ ${alert.filesCount} ไฟล์` : ''}
                                      </p>
                                      {alert.note && (
                                        <p className="text-[12.5px] text-slate-500 mt-1 italic line-clamp-1">
                                          "{alert.note}"
                                        </p>
                                      )}

                                      <div className="flex items-center justify-between gap-2 mt-2.5">
                                        <span className="inline-flex items-center gap-1 text-[12px] text-slate-400">
                                          <Clock className="w-3.5 h-3.5" />
                                          {alert.time}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={() => handleOpenAdminAlert(alert)}
                                          className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D74E8] text-[12.5px] font-semibold transition-colors cursor-pointer"
                                        >
                                          ดูโครงการ
                                        </button>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>

                        {/* Footer */}
                        <div className="px-4 py-2.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={handleMarkAllAdminAlertsRead}
                            disabled={unreadAdminAlertsCount === 0}
                            className={`inline-flex items-center gap-1.5 text-[13.5px] font-semibold transition-colors ${
                              unreadAdminAlertsCount > 0
                                ? 'text-[#1D74E8] hover:text-blue-700 cursor-pointer'
                                : 'text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            <span>ทำเครื่องหมายว่าอ่านทั้งหมดแล้ว</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setAdminBellOpen(false)}
                            className="px-3 py-1 rounded-lg bg-slate-200/70 hover:bg-slate-200 text-slate-700 text-[13px] font-semibold transition-colors cursor-pointer"
                          >
                            ปิด
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="h-6 w-px bg-slate-200 mx-0.5 hidden sm:block" />

                  {/* Admin Profile with Interactive Avatar & Dropdown */}
                  <div className="relative" ref={profileDropdownRef}>
                    <button
                      type="button"
                      onClick={() => setProfileDropdownOpen((prev) => !prev)}
                      className="group/btn flex items-center gap-2.5 pl-1.5 pr-2.5 py-1 rounded-full bg-[#F5F9FF] hover:bg-[#EAF3FF] border border-[#D8E7FA] hover:border-[#93C5FD] shadow-[0_2px_10px_-6px_rgba(29,116,232,0.28)] transition-all duration-200 cursor-pointer select-none text-left"
                      title="ข้อมูลผู้ดูแลระบบและเมนูโปรไฟล์"
                    >
                      <div className="relative group shrink-0">
                        <div className="w-9.5 h-9.5 rounded-full overflow-hidden bg-gradient-to-br from-[#1D74E8] to-[#0EA5E9] text-white font-bold text-[15px] flex items-center justify-center ring-2 ring-white shadow-xs">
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
                            className="absolute inset-0 rounded-full bg-slate-900/45 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white cursor-pointer"
                            title="คลิกเพื่อแก้ไขรูปโปรไฟล์"
                          >
                            <Camera className="w-3.5 h-3.5" />
                          </div>
                        </div>
                        <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#10B981] ring-2 ring-white" />
                      </div>

                      <div className="hidden lg:block leading-tight pr-0.5">
                        <div className="text-[17.5px] font-bold text-[#0F172A] group-hover/btn:text-[#1D4ED8] transition-colors">
                          ผู้ดูแลระบบ TBL
                        </div>
                        <div className="text-[13.5px] font-normal text-[#0284C7] flex items-center gap-1">
                          <span>Admin Workspace</span>
                        </div>
                      </div>

                      <span className="w-6 h-6 rounded-full bg-white/90 border border-[#E2EBF8] flex items-center justify-center text-[#64748B] group-hover/btn:text-[#1D74E8] group-hover/btn:border-[#BFDBFE] transition-colors shrink-0">
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${profileDropdownOpen ? 'rotate-180 text-[#1D74E8]' : ''
                            }`}
                        />
                      </span>
                    </button>

                    {/* Profile Dropdown Menu */}
                    {profileDropdownOpen && (
                      <div className="absolute right-0 mt-2.5 w-76 bg-white rounded-[22px] shadow-[0_18px_40px_-14px_rgba(15,23,42,0.18)] border border-[#DCE8F8] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                        <div className="px-4 py-4 bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-b border-[#E4EEF9] flex items-center gap-3.5">
                          <div className="relative group shrink-0">
                            <div className="w-12 h-12 rounded-full overflow-hidden bg-gradient-to-br from-[#1D74E8] to-[#0EA5E9] text-white font-bold text-[19px] flex items-center justify-center ring-2 ring-white shadow-sm">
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
                                className="absolute inset-0 rounded-full bg-slate-900/45 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-white cursor-pointer"
                                title="เปลี่ยนรูปภาพ"
                              >
                                <Camera className="w-4 h-4" />
                              </button>
                            </div>
                            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#10B981] ring-2 ring-white" />
                          </div>
                          <div className="overflow-hidden min-w-0">
                            <div className="text-[19px] font-bold text-[#0F172A] truncate">
                              ผู้ดูแลระบบ TBL
                            </div>
                            <div className="text-[15px] font-normal text-[#475569] truncate">
                              admin@tbl.ac.th
                            </div>
                            <span className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[12.5px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                              พร้อมใช้งาน
                            </span>
                          </div>
                        </div>

                        <div className="p-2 space-y-1">
                          <button
                            type="button"
                            onClick={() => {
                              setTempPhotoPreview(null);
                              setPhotoError('');
                              setIsChangePhotoModalOpen(true);
                              setProfileDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 text-[17.5px] font-bold text-[#1E293B] hover:bg-[#F5F9FF] rounded-xl transition-colors cursor-pointer text-left"
                          >
                            <span className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#1D74E8] flex items-center justify-center shrink-0">
                              <Camera className="w-4 h-4" />
                            </span>
                            <span>เปลี่ยน / แก้ไขรูปโปรไฟล์</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setIsViewProfileModalOpen(true);
                              setProfileDropdownOpen(false);
                            }}
                            className="w-full flex items-center gap-3 px-3 py-2 text-[17.5px] font-bold text-[#1E293B] hover:bg-[#F5F9FF] rounded-xl transition-colors cursor-pointer text-left"
                          >
                            <span className="w-8 h-8 rounded-xl bg-[#F0F9FF] text-[#0284C7] flex items-center justify-center shrink-0">
                              <User className="w-4 h-4" />
                            </span>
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
                            className="w-full flex items-center gap-3 px-3 py-2 text-[17.5px] font-bold text-[#1E293B] hover:bg-[#F5F9FF] rounded-xl transition-colors cursor-pointer text-left"
                          >
                            <span className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                              <Lock className="w-4 h-4" />
                            </span>
                            <span>เปลี่ยนรหัสผ่าน</span>
                          </button>
                        </div>

                        <div className="border-t border-[#EEF2F7] p-2">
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
                            className="w-full flex items-center gap-3 px-3 py-2 text-[17.5px] font-bold text-[#E11D48] hover:bg-[#FFF1F2] rounded-xl transition-colors cursor-pointer text-left"
                          >
                            <span className="w-8 h-8 rounded-xl bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0">
                              <LogOut className="w-4 h-4" />
                            </span>
                            <span>ออกจากระบบ</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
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
              <AdminRegistration showToast={showToast} initialCourse={selectedCourseForReg} />
            ) : activeMenu === 'manage-learning-card' ? (
              <AdminLearningCard showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'manage-courses' ? (
              <AdminCourses
                showToast={showToast}
                onNavigate={(menu, course) => {
                  if (course) setSelectedCourseForReg(course);
                  setActiveMenu(menu);
                  if (menu === 'manage-reg') {
                    setExpandedSections((prev) => ({ ...prev, learning: true }));
                  }
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ) : activeMenu === 'manage-projects' ? (
              <AdminProjects
                showToast={showToast}
                currentUser={currentUser}
                focusAlert={focusedProjectAlert}
                onClearFocusAlert={() => setFocusedProjectAlert(null)}
              />
            ) : activeMenu === 'notifications' ? (
              <AdminNotifications showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'reports' ? (
              <AdminReports showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'users-permissions' ? (
              <AdminUsersPermissions showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'audit-log' ? (
              <AdminAuditLog showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'terms' ? (
              <AdminTerms showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'settings' ? (
              <AdminSettings showToast={showToast} currentUser={currentUser} />
            ) : activeMenu === 'manage-schedule' ? (
              activeTab === 'exams' ? (
                /* ==============================================================
                   EXAM SCHEDULE VIEW: หน้าตารางสอบ (ดีไซน์เหมือนหน้าตารางเรียน 100%)
                   ============================================================== */
                (() => {
                  const todayISO = toISODateString(new Date());
                  const curYear = examCalendarDate.getFullYear();
                  const curMonth = examCalendarDate.getMonth();
                  const daysInCurMonth = new Date(curYear, curMonth + 1, 0).getDate();
                  const selectedISO = toISODateString(selectedExamCalendarDate);

                  const examTypeFiltered = filteredExams;

                  const ALL_DAY_COLS = [
                    { monIdx: 0, label: 'จันทร์', jsDay: 1, isWeekend: false },
                    { monIdx: 1, label: 'อังคาร', jsDay: 2, isWeekend: false },
                    { monIdx: 2, label: 'พุธ', jsDay: 3, isWeekend: false },
                    { monIdx: 3, label: 'พฤหัสบดี', jsDay: 4, isWeekend: false },
                    { monIdx: 4, label: 'ศุกร์', jsDay: 5, isWeekend: false },
                    { monIdx: 5, label: 'เสาร์', jsDay: 6, isWeekend: true },
                    { monIdx: 6, label: 'อาทิตย์', jsDay: 0, isWeekend: true },
                  ];
                  const visibleDayCols =
                    gridDayMode === 'mon-fri' ? ALL_DAY_COLS.slice(0, 5) : ALL_DAY_COLS;

                  const examMonthDaysArr = Array.from({ length: daysInCurMonth }, (_, idx) => {
                    const d = new Date(curYear, curMonth, idx + 1);
                    const iso = toISODateString(d);
                    return {
                      dateObj: d,
                      iso,
                      dayNum: String(idx + 1).padStart(2, '0'),
                      isWeekend: d.getDay() === 0 || d.getDay() === 6,
                      isToday: iso === todayISO,
                      isSelected: iso === selectedISO,
                    };
                  });

                  const firstDayMonIdx = (new Date(curYear, curMonth, 1).getDay() + 6) % 7;
                  const totalWeeksInMonth = Math.ceil((firstDayMonIdx + daysInCurMonth) / 7);
                  const weekRows = Array.from({ length: totalWeeksInMonth }, () => Array(7).fill(null));

                  examMonthDaysArr.forEach((dayInfo, idx) => {
                    const offset = firstDayMonIdx + idx;
                    const wIdx = Math.floor(offset / 7);
                    const mIdx = offset % 7;
                    weekRows[wIdx][mIdx] = dayInfo;
                  });

                  const visibleWeekRows = weekRows.filter((rowArr) =>
                    visibleDayCols.some((col) => rowArr[col.monIdx] !== null)
                  );

                  const weekendStripeStyle = {
                    backgroundColor: '#FAFAFC',
                    backgroundImage:
                      'repeating-linear-gradient(-45deg, transparent, transparent 7px, #ECEDF4 7px, #ECEDF4 8.5px)',
                  };

                  const gridColsClass = gridDayMode === 'mon-fri' ? 'grid-cols-5' : 'grid-cols-7';

                  return (
                    <div className="space-y-4 animate-in fade-in duration-200">
                      {/* 1. Compact Header Row (เหมือนหน้าตารางเรียน) */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <AdminRibbonHeader
                            icon={ClipboardCheck}
                            title="ตารางสอบและกำหนดการประเมินผล"
                            badge={`ภาคเรียนที่ 2/2569 • ${exams.length} รายวิชาสอบ`}
                          />
                        </div>

                        {/* Primary & Secondary Action Buttons */}
                        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
                          <button
                            type="button"
                            onClick={() => window.print()}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] font-bold text-[16px] shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
                            title="พิมพ์ตารางสอบ"
                          >
                            <Printer className="w-4.5 h-4.5 text-[#1D74E8]" />
                            <span>ส่งออก/พิมพ์</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) =>
                              handleOpenAddExamModal(
                                toISODateString(selectedExamCalendarDate) || '2026-11-22',
                                e.currentTarget
                              )
                            }
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white font-bold text-[16px] shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
                          >
                            <Plus className="w-4.5 h-4.5" />
                            <span>จัดตารางสอบใหม่</span>
                          </button>
                        </div>
                      </div>

                      {/* 2. Main White Exam Calendar Card (รูปแบบเดียวกับหน้าตารางเรียน 100%) */}
                      <div className="bg-white rounded-[18px] border border-[#E6E8F0] shadow-[0_2px_14px_rgba(15,23,42,0.04)] overflow-hidden">
                        {/* Top Underline Category Tabs + Navigation Controls Bar */}
                        <div className="px-5 pt-3 border-b border-[#EEF0F6] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                          {/* Left: Underline Tabs with Dark Count Pills */}
                          <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
                            <button
                              type="button"
                              onClick={() => setExamTypeFilter('all')}
                              className="relative pb-3 text-[16.5px] font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 text-[#2563EB]"
                            >
                              <span>ตารางสอบทั้งหมด</span>
                              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[13px] font-bold leading-none bg-[#2563EB] text-white">
                                {filteredExams.length}
                              </span>
                              <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#2563EB]" />
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveTab('classes')}
                              className="relative pb-3 text-[16.5px] font-bold whitespace-nowrap text-[#475569] hover:text-[#1E293B] transition-colors cursor-pointer flex items-center gap-2"
                              title="คลิกเพื่อสลับกลับไปหน้าตารางเรียน"
                            >
                              <span>ตารางเรียน</span>
                              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#142B4A] text-white text-[13px] font-bold leading-none">
                                {schedules.filter((s) => !s.isEmpty).length}
                              </span>
                            </button>
                          </div>

                          {/* Right: Month Navigation + Day Mode + Search + Room Filter */}
                          <div className="flex items-center gap-2 pb-2.5 flex-wrap">
                            <div className="inline-flex items-center gap-1.5 bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl px-2 py-1">
                              <button
                                type="button"
                                onClick={() => {
                                  const prev = new Date(curYear, curMonth - 1, 1);
                                  setExamCalendarDate(prev);
                                  setSelectedExamCalendarDate(prev);
                                }}
                                className="p-1 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                                title="เดือนก่อนหน้า"
                              >
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                              <span className="text-[15.5px] font-bold text-[#142B4A] px-1.5 min-w-[146px] text-center">
                                {THAI_MONTHS_FULL[curMonth]} {curYear + 543} (1–{daysInCurMonth})
                              </span>
                              <button
                                type="button"
                                onClick={() => {
                                  const next = new Date(curYear, curMonth + 1, 1);
                                  setExamCalendarDate(next);
                                  setSelectedExamCalendarDate(next);
                                }}
                                className="p-1 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                                title="เดือนถัดไป"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => {
                                const now = new Date();
                                setExamCalendarDate(new Date(now.getFullYear(), now.getMonth(), 1));
                                setSelectedExamCalendarDate(now);
                              }}
                              className="px-3 py-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] font-bold text-[15px] transition-colors cursor-pointer"
                            >
                              วันนี้
                            </button>

                            {/* Day Mode Toggle: จ.-อา. (Default) / จ.-ศ. */}
                            <div className="inline-flex p-0.5 bg-[#F1F5F9] rounded-xl border border-[#E2E8F0] text-[14px] font-semibold">
                              <button
                                type="button"
                                onClick={() => setGridDayMode('mon-sun')}
                                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${gridDayMode === 'mon-sun'
                                  ? 'bg-white text-[#2563EB] font-bold shadow-2xs'
                                  : 'text-slate-600 hover:text-slate-900'
                                  }`}
                              >
                                จ.–อา.
                              </button>
                              <button
                                type="button"
                                onClick={() => setGridDayMode('mon-fri')}
                                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${gridDayMode === 'mon-fri'
                                  ? 'bg-white text-[#2563EB] font-bold shadow-2xs'
                                  : 'text-slate-600 hover:text-slate-900'
                                  }`}
                              >
                                จ.–ศ.
                              </button>
                            </div>

                            {/* Compact Search Box */}
                            <div className="relative w-[170px]">
                              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                              <input
                                type="text"
                                value={examSearchQuery}
                                onChange={(e) => setExamSearchQuery(e.target.value)}
                                placeholder="ค้นหาวิชา, ห้องสอบ..."
                                className="w-full pl-8 pr-2.5 py-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-[14.5px] focus:outline-none focus:bg-white focus:border-[#2563EB]"
                              />
                            </div>

                            {/* Room Filter Dropdown */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setIsExamFilterDropdownOpen((prev) => !prev)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[15px] font-semibold transition-all cursor-pointer ${examRoomFilter !== 'all'
                                  ? 'bg-[#EFF6FF] border-[#93C5FD] text-[#2563EB]'
                                  : 'bg-white border-[#E2E8F0] text-slate-700 hover:bg-slate-50'
                                  }`}
                              >
                                <Filter className="w-3.5 h-3.5 text-[#2563EB]" />
                                <span>ตัวกรอง</span>
                                {examRoomFilter !== 'all' && (
                                  <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                                )}
                              </button>

                              {isExamFilterDropdownOpen && (
                                <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-3.5 z-40 space-y-2.5 animate-in fade-in zoom-in-95 duration-150">
                                  <div className="text-[15px] font-bold text-slate-800">กรองตามห้องสอบ</div>
                                  <select
                                    value={examRoomFilter}
                                    onChange={(e) => {
                                      setExamRoomFilter(e.target.value);
                                      setIsExamFilterDropdownOpen(false);
                                    }}
                                    className="w-full text-[15px] p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                                  >
                                    <option value="all">ห้องสอบทั้งหมด</option>
                                    <option value="DT-HALL">DT-HALL 1</option>
                                    <option value="IT-302">IT-302</option>
                                    <option value="DT-LAB 2">DT-LAB 2</option>
                                    <option value="COM-LAB 4">COM-LAB 4</option>
                                  </select>
                                  {examRoomFilter !== 'all' && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setExamRoomFilter('all');
                                        setIsExamFilterDropdownOpen(false);
                                      }}
                                      className="w-full py-1.5 rounded-lg text-[14px] font-semibold text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                                    >
                                      ล้างตัวกรอง
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* 3. Real Chronological Exam Calendar Grid (จันทร์ – อาทิตย์ / จันทร์ – ศุกร์) */}
                        <div className="p-4">
                          <div className="rounded-[14px] border border-[#E6E8F0] overflow-hidden bg-white">
                            <div className="overflow-x-auto custom-scrollbar">
                              <div className={gridDayMode === 'mon-fri' ? 'min-w-[820px]' : 'min-w-[980px]'}>
                                {/* Top Weekday Header Bar */}
                                <div className={`grid ${gridColsClass} border-b border-[#E6E8F0] bg-white`}>
                                  {visibleDayCols.map((col) => {
                                    const isColSelected =
                                      selectedExamCalendarDate instanceof Date &&
                                      selectedExamCalendarDate.getFullYear() === curYear &&
                                      selectedExamCalendarDate.getMonth() === curMonth &&
                                      selectedExamCalendarDate.getDay() === col.jsDay;

                                    return (
                                      <div
                                        key={col.label}
                                        className={`h-[44px] flex items-center justify-center border-r border-[#EEF0F6] last:border-r-0 text-[16px] font-bold tracking-wide select-none transition-colors ${isColSelected
                                          ? 'bg-[#2563EB] text-white'
                                          : col.isWeekend
                                            ? 'bg-[#FAFBFD] text-[#64748B]'
                                            : 'bg-white text-[#1E293B]'
                                          }`}
                                      >
                                        {col.label}
                                      </div>
                                    );
                                  })}
                                </div>

                                {/* Real Chronological Calendar Rows */}
                                <div className="divide-y divide-[#EEF0F6]">
                                  {visibleWeekRows.map((rowArr, rIdx) => (
                                    <div key={`exam-wk-${rIdx}`} className={`grid ${gridColsClass}`}>
                                      {visibleDayCols.map((col) => {
                                        const dayInfo = rowArr[col.monIdx];
                                        if (!dayInfo) {
                                          return (
                                            <div
                                              key={`exam-empty-${rIdx}-${col.monIdx}`}
                                              className="min-h-[124px] bg-[#FAFBFD]/75 border-r border-[#EEF0F6] last:border-r-0"
                                            />
                                          );
                                        }

                                        const dayExams = examTypeFiltered.filter((ex) => {
                                          const exIso = toISODateString(ex.isoDate || ex.date);
                                          if (exIso) return exIso === dayInfo.iso;
                                          if (ex.date && ex.date.includes(`${dayInfo.dateObj.getDate()} `)) return true;
                                          return false;
                                        });

                                        return (
                                          <div
                                            key={dayInfo.iso}
                                            style={
                                              col.isWeekend && !dayInfo.isSelected
                                                ? weekendStripeStyle
                                                : undefined
                                            }
                                            onClick={(e) => {
                                              setSelectedExamCalendarDate(dayInfo.dateObj);
                                              handleOpenAddExamModal(dayInfo.iso, e.currentTarget);
                                            }}
                                            className={`min-h-[124px] p-2 border-r border-[#EEF0F6] last:border-r-0 flex flex-col gap-1.5 group/cell cursor-pointer transition-colors relative ${dayInfo.isSelected
                                              ? 'bg-[#EFF6FF] ring-1 ring-inset ring-[#93C5FD]'
                                              : col.isWeekend
                                                ? 'hover:bg-[#EFF6FF]/40'
                                                : 'bg-white hover:bg-[#F8FAFC]'
                                              }`}
                                            title={`คลิกเพื่อจัดตารางสอบ วัน${col.label}ที่ ${dayInfo.dateObj.getDate()} ${THAI_MONTHS_SHORT[curMonth]} ${curYear + 543}`}
                                          >
                                            {/* Inline Date Row inside Cell */}
                                            <div className="flex items-center justify-between gap-1">
                                              <div className="flex items-center gap-1.5">
                                                <span
                                                  className={`inline-flex items-center justify-center min-w-[26px] h-[26px] px-1.5 rounded-full text-[14.5px] font-bold leading-none select-none ${dayInfo.isSelected
                                                    ? 'bg-[#2563EB] text-white shadow-2xs'
                                                    : dayInfo.isToday
                                                      ? 'bg-[#DBEAFE] text-[#1D4ED8] ring-1 ring-[#93C5FD]'
                                                      : 'text-[#334155]'
                                                    }`}
                                                >
                                                  {dayInfo.dateObj.getDate()}
                                                </span>
                                                {dayInfo.dateObj.getDate() === 1 && (
                                                  <span className="text-[12.5px] font-bold text-[#2563EB]">
                                                    {THAI_MONTHS_SHORT[curMonth]}
                                                  </span>
                                                )}
                                              </div>

                                              <span className="opacity-0 group-hover/cell:opacity-100 transition-opacity inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] text-[12px] font-bold pointer-events-none">
                                                <Plus className="w-3 h-3" />
                                                <span>เพิ่ม</span>
                                              </span>
                                            </div>

                                            {/* Compact Exam Cards Inside Cell (เหมือนการ์ดหน้าตารางเรียน) */}
                                            {dayExams.length > 0 && (
                                              <div className="space-y-1.5 flex-1">
                                                {dayExams.map((ex) => {
                                                  const isPractical = ex.type?.includes('ปฏิบัติ');
                                                  const cardBorder = isPractical
                                                    ? 'border-[#FDBA74]'
                                                    : 'border-[#93C5FD]';
                                                  const headerTint = isPractical
                                                    ? 'bg-[#FFF3E8] text-[#EA580C]'
                                                    : 'bg-[#EFF6FF] text-[#2563EB]';
                                                  const catColor = isPractical
                                                    ? 'text-[#EA580C]'
                                                    : 'text-[#2563EB]';
                                                  const roomLabel = cleanRoom(ex.room);

                                                  return (
                                                    <div
                                                      key={ex.id}
                                                      onClick={(e) => {
                                                        e.stopPropagation();
                                                        setSelectedExamCalendarDate(dayInfo.dateObj);
                                                        handleOpenEditExamModal(ex, e.currentTarget);
                                                      }}
                                                      className={`bg-white rounded-[10px] border-[1.5px] ${cardBorder} shadow-[0_1px_4px_rgba(15,23,42,0.04)] hover:shadow-[0_6px_16px_rgba(37,99,235,0.16)] transition-all duration-150 cursor-pointer overflow-hidden`}
                                                      title={`${ex.time} | ${ex.code} ${ex.name} (${ex.room || ''})`}
                                                    >
                                                      {/* Tinted Top Time Strip */}
                                                      <div className={`px-2 py-0.5 flex items-center justify-between gap-1 ${headerTint}`}>
                                                        <span className="text-[11.5px] font-bold tracking-tight truncate">
                                                          {ex.time || '09:00 - 12:00 น.'}
                                                        </span>
                                                        {ex.code && (
                                                          <span className="text-[10.5px] font-mono font-bold opacity-85 shrink-0">
                                                            {ex.code}
                                                          </span>
                                                        )}
                                                      </div>

                                                      {/* Compact White Body */}
                                                      <div className="px-2 py-1 space-y-0.5">
                                                        <div className="text-[14px] font-bold text-[#1E293B] leading-tight truncate">
                                                          {ex.name}
                                                        </div>
                                                        <div className="text-[12px] font-semibold truncate leading-tight">
                                                          <span className={catColor}>
                                                            {isPractical ? 'สอบปฏิบัติการ' : 'สอบปลายภาค'}
                                                          </span>
                                                          {roomLabel && (
                                                            <span className="text-[#64748B]"> - {roomLabel}</span>
                                                          )}
                                                        </div>
                                                        <div className="text-[11.5px] text-[#64748B] font-medium truncate">
                                                          {ex.proctor || ex.seats || '-'}
                                                        </div>
                                                      </div>
                                                    </div>
                                                  );
                                                })}
                                              </div>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>



                      {/* 4. Master Exam Schedule Summary Table (ตารางสรุปกำหนดการสอบทั้งหมด) */}
                      <div className="bg-white rounded-[18px] border border-[#E6E8F0] shadow-[0_2px_14px_rgba(15,23,42,0.04)] p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[#EEF0F6] pb-3 gap-3">
                          <div>
                            <h3 className="text-[20px] font-bold text-[#142B4A] flex items-center gap-2">
                              <Table className="w-5 h-5 text-[#2563EB]" />
                              <span>ตารางกำหนดการสอบทั้งหมด ({examTypeFiltered.length} วิชา)</span>
                            </h3>
                            <p className="text-[15.5px] text-slate-500">
                              คลิกวันที่เพื่อดูตำแหน่งในปฏิทิน หรือคลิกแก้ไข/ลบข้อมูลตารางสอบได้ทันที
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={(e) =>
                              handleOpenAddExamModal(
                                toISODateString(selectedExamCalendarDate) || '2026-11-22',
                                e.currentTarget
                              )
                            }
                            className="px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[15.5px] flex items-center gap-2 shadow-2xs self-start sm:self-auto cursor-pointer transition-all"
                          >
                            <Plus className="w-4.5 h-4.5" />
                            <span>+ เพิ่มตารางสอบ</span>
                          </button>
                        </div>

                        <div className="overflow-x-auto custom-scrollbar">
                          <table className="w-full text-left border-collapse min-w-[900px]">
                            <thead>
                              <tr className="bg-[#FAFBFD] border-b border-[#E6E8F0] text-slate-700 text-[15px] font-bold">
                                <th className="py-3 px-3.5 w-12 text-center">ลำดับ</th>
                                <th className="py-3 px-3.5 whitespace-nowrap">วันที่สอบ</th>
                                <th className="py-3 px-3.5 whitespace-nowrap">เวลาสอบ</th>
                                <th className="py-3 px-3.5">รหัส & รายวิชา</th>
                                <th className="py-3 px-3.5 whitespace-nowrap">ประเภทการสอบ</th>
                                <th className="py-3 px-3.5">ห้องสอบ / ที่นั่ง</th>
                                <th className="py-3 px-3.5">กรรมการคุมสอบ</th>
                                <th className="py-3 px-3.5 text-center whitespace-nowrap">จัดการ</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-[#EEF0F6] text-[15px]">
                              {examTypeFiltered.length > 0 ? (
                                examTypeFiltered.map((ex, idx) => {
                                  const isPractical = ex.type?.includes('ปฏิบัติ');
                                  return (
                                    <tr key={ex.id} className="hover:bg-[#EFF6FF]/45 transition-colors group">
                                      <td className="py-3.5 px-3.5 font-mono text-slate-400 text-center text-[14px]">
                                        {idx + 1}
                                      </td>
                                      <td className="py-3.5 px-3.5 whitespace-nowrap">
                                        <button
                                          type="button"
                                          onClick={() => {
                                            const d = parseDateSafe(ex.isoDate || ex.date);
                                            if (d) {
                                              setExamCalendarDate(new Date(d.getFullYear(), d.getMonth(), 1));
                                              setSelectedExamCalendarDate(d);
                                            }
                                          }}
                                          className="font-bold text-[#2563EB] hover:underline flex items-center gap-1.5 cursor-pointer text-[15px]"
                                          title="คลิกเพื่อดูในปฏิทิน"
                                        >
                                          <Calendar className="w-3.5 h-3.5 text-[#2563EB]" />
                                          <span>{ex.date || formatThaiDate(ex.isoDate)}</span>
                                        </button>
                                      </td>
                                      <td className="py-3.5 px-3.5 font-mono font-bold text-slate-700 whitespace-nowrap">
                                        <span className="px-2 py-0.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] border border-[#BFDBFE] text-[13.5px]">
                                          {ex.time}
                                        </span>
                                      </td>
                                      <td className="py-3.5 px-3.5">
                                        <div className="font-mono font-bold text-slate-900 text-[14.5px]">{ex.code}</div>
                                        <div className="text-slate-700 font-medium text-[15px]">{ex.name}</div>
                                      </td>
                                      <td className="py-3.5 px-3.5 whitespace-nowrap">
                                        <span
                                          className={`inline-block px-2.5 py-0.5 rounded-full text-[13px] font-bold border ${isPractical
                                            ? 'bg-[#FFF3E8] text-[#EA580C] border-[#FED7AA]'
                                            : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                                            }`}
                                        >
                                          {isPractical ? 'สอบปฏิบัติการ' : 'สอบปลายภาค'}
                                        </span>
                                      </td>
                                      <td className="py-3.5 px-3.5 text-slate-700">
                                        <div className="font-semibold text-slate-800">{ex.room}</div>
                                        {ex.seats && <div className="text-[13px] text-slate-400">{ex.seats}</div>}
                                      </td>
                                      <td className="py-3.5 px-3.5 text-slate-600 text-[14.5px]">
                                        {ex.proctor || '-'}
                                      </td>
                                      <td className="py-3.5 px-3.5 text-center whitespace-nowrap">
                                        <div className="inline-flex items-center gap-1.5">
                                          <button
                                            type="button"
                                            onClick={(e) => handleOpenEditExamModal(ex, e.currentTarget)}
                                            className="p-1.5 rounded-lg text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                                            title="แก้ไข"
                                          >
                                            <Edit3 className="w-4 h-4" />
                                          </button>
                                          <button
                                            type="button"
                                            onClick={() => handleDeleteExam(ex.id)}
                                            className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                                            title="ลบ"
                                          >
                                            <Trash2 className="w-4 h-4" />
                                          </button>
                                        </div>
                                      </td>
                                    </tr>
                                  );
                                })
                              ) : (
                                <tr>
                                  <td colSpan={8} className="py-10 text-center text-slate-400 text-[16px]">
                                    ไม่พบข้อมูลตารางสอบตามเงื่อนไขที่ค้นหา
                                  </td>
                                </tr>
                              )}
                            </tbody>
                          </table>
                        </div>
                      </div>
                    </div>
                  );
                })()
              ) : (
                /* ==============================================================
                   CLASS SCHEDULE VIEW: หน้าตารางเรียน / ปฏิทิน (Full-Month Day 1 -> End Time-Grid + Blue Theme)
                   ============================================================== */
                (() => {
                  const THAI_DAYS_SHORT_GRID = ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'];
                  const todayISO = toISODateString(new Date());
                  const baseSelected =
                    selectedCalendarDate instanceof Date && !isNaN(selectedCalendarDate.getTime())
                      ? selectedCalendarDate
                      : calendarDate;
                  const selectedISO = toISODateString(baseSelected);

                  const curYear = calendarDate.getFullYear();
                  const curMonth = calendarDate.getMonth();
                  const daysInCurMonth = new Date(curYear, curMonth + 1, 0).getDate();

                  // Build every day from Day 1 through the last day of the active month
                  const monthDaysArr = Array.from({ length: daysInCurMonth }, (_, idx) => {
                    const d = new Date(curYear, curMonth, idx + 1);
                    const iso = toISODateString(d);
                    return {
                      dateObj: d,
                      iso,
                      dayNum: String(idx + 1).padStart(2, '0'),
                      dayShort: THAI_DAYS_SHORT_GRID[d.getDay()],
                      dayThai: THAI_DAYS[d.getDay()],
                      colIdx: idx,
                      isWeekend: d.getDay() === 0 || d.getDay() === 6,
                      isToday: iso === todayISO,
                      isSelected: iso === selectedISO,
                    };
                  });

                  const monthPrefix = `${curYear}-${String(curMonth + 1).padStart(2, '0')}`;

                  // Schedules matching active room filter (for accurate category tab counts across the whole month)
                  const roomMatchedSchedules = schedules.filter((s) => {
                    if (s.isEmpty) return false;
                    if (calendarRoomFilter !== 'all' && (!s.room || !s.room.includes(calendarRoomFilter))) return false;
                    return true;
                  });

                  const scopeSchedules = roomMatchedSchedules.filter((s) => {
                    const startIso = toISODateString(s.date || s.startDate);
                    if (!startIso) return false;
                    const endIso = toISODateString(s.endDate || s.date || s.startDate) || startIso;
                    return startIso.startsWith(monthPrefix) || endIso.startsWith(monthPrefix);
                  });

                  const mandatoryCount = scopeSchedules.filter((s) => getScheduleCategoryKey(s) === 'วิชาบังคับ').length;
                  const generalCount = scopeSchedules.filter((s) => getScheduleCategoryKey(s) === 'วิชาทั่วไป').length;
                  const monthTotalCount = schedules.filter((s) => {
                    if (s.isEmpty) return false;
                    const iso = toISODateString(s.date || s.startDate);
                    return iso.startsWith(monthPrefix);
                  }).length;
                  const todayTotalCount = schedules.filter((s) => !s.isEmpty && toISODateString(s.date || s.startDate) === todayISO).length;

                  const handleShiftPeriod = (direction) => {
                    const shiftedMonth = new Date(curYear, curMonth + direction, 1);
                    setCalendarDate(shiftedMonth);
                    setSelectedCalendarDate(shiftedMonth);
                    setSelectedModernDay(1);
                  };

                  const handleJumpToday = () => {
                    const now = new Date();
                    setCalendarDate(new Date(now.getFullYear(), now.getMonth(), 1));
                    setSelectedCalendarDate(now);
                    setSelectedModernDay(now.getDate());
                  };

                  // Helper to parse HH:MM into minutes since midnight
                  const parseEventTimes = (evt) => {
                    const rawTime = (evt.time || '').replace(' น.', '').replace(/\s+/g, '');
                    const parts = rawTime.split(/[–-]/);
                    const startStr = (evt.startTime || parts[0] || '09:00').slice(0, 5);
                    const endStr = (evt.endTime || parts[1] || '10:00').slice(0, 5);
                    const [sH, sM] = startStr.split(':').map((n) => parseInt(n, 10) || 0);
                    const [eH, eM] = endStr.split(':').map((n) => parseInt(n, 10) || 0);
                    const startMin = sH * 60 + sM;
                    const rawEndMin = eH * 60 + eM;
                    const endMin = rawEndMin > startMin ? rawEndMin : startMin + 60;
                    return { startStr, endStr, startMin, endMin };
                  };

                  return (
                    <div className="space-y-4">
                      {/* 1. Compact Header Row: Page Title, Term Info & Primary Actions */}
                      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-3">
                          <AdminRibbonHeader
                            icon={Calendar}
                            title="ตารางเรียน/สอบ"
                            badge={`ภาคเรียนที่ 2/2569 • ${monthTotalCount} กิจกรรมเดือนนี้`}
                          />
                        </div>

                        {/* Primary & Secondary Action Buttons */}
                        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
                          <button
                            type="button"
                            onClick={() => setIsPrintModalOpen(true)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] font-bold text-[16px] shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
                          >
                            <Printer className="w-4.5 h-4.5 text-[#1D74E8]" />
                            <span>ส่งออก/พิมพ์</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => handleOpenAddModal(undefined, undefined, undefined, e.currentTarget)}
                            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white font-bold text-[16px] shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
                          >
                            <Plus className="w-4.5 h-4.5" />
                            <span>เพิ่มกิจกรรม</span>
                          </button>
                        </div>
                      </div>

                      {/* 2. Main White Schedule Card (Modern Enterprise Blue Time-Grid) */}
                      <div className="bg-white rounded-[18px] border border-[#E6E8F0] shadow-[0_2px_14px_rgba(15,23,42,0.04)] overflow-hidden">
                        {/* Top Underline Category Tabs + Navigation Controls Bar */}
                        <div className="px-5 pt-3 border-b border-[#EEF0F6] flex flex-col xl:flex-row xl:items-center justify-between gap-3">
                          {/* Left: Underline Category Tabs with Dark Count Pills */}
                          <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
                            <button
                              type="button"
                              onClick={() => setCalendarCategoryFilter('all')}
                              className={`relative pb-3 text-[16.5px] font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${calendarCategoryFilter === 'all'
                                ? 'text-[#2563EB]'
                                : 'text-[#64748B] hover:text-[#1E293B]'
                                }`}
                            >
                              <span>ตารางทั้งหมด</span>
                              {calendarCategoryFilter === 'all' && (
                                <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#2563EB]" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setCalendarCategoryFilter(calendarCategoryFilter === 'วิชาบังคับ' ? 'all' : 'วิชาบังคับ')
                              }
                              className={`relative pb-3 text-[16.5px] font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${calendarCategoryFilter === 'วิชาบังคับ'
                                ? 'text-[#2563EB]'
                                : 'text-[#475569] hover:text-[#1E293B]'
                                }`}
                            >
                              <span>วิชาบังคับ</span>
                              <span
                                className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[13px] font-bold leading-none ${calendarCategoryFilter === 'วิชาบังคับ'
                                  ? 'bg-[#2563EB] text-white'
                                  : 'bg-[#142B4A] text-white'
                                  }`}
                              >
                                {mandatoryCount}
                              </span>
                              {calendarCategoryFilter === 'วิชาบังคับ' && (
                                <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#2563EB]" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setCalendarCategoryFilter(calendarCategoryFilter === 'วิชาทั่วไป' ? 'all' : 'วิชาทั่วไป')
                              }
                              className={`relative pb-3 text-[16.5px] font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${calendarCategoryFilter === 'วิชาทั่วไป'
                                ? 'text-[#EA580C]'
                                : 'text-[#475569] hover:text-[#1E293B]'
                                }`}
                            >
                              <span>วิชาทั่วไป</span>
                              <span
                                className={`inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full text-[13px] font-bold leading-none ${calendarCategoryFilter === 'วิชาทั่วไป'
                                  ? 'bg-[#EA580C] text-white'
                                  : 'bg-[#142B4A] text-white'
                                  }`}
                              >
                                {generalCount}
                              </span>
                              {calendarCategoryFilter === 'วิชาทั่วไป' && (
                                <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#EA580C]" />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => setActiveTab('exams')}
                              className="relative pb-3 text-[16.5px] font-bold whitespace-nowrap text-[#475569] hover:text-[#1E293B] transition-colors cursor-pointer flex items-center gap-2"
                              title="คลิกเพื่อสลับไปดูตารางสอบ"
                            >
                              <span>ตารางสอบ</span>
                              <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-[#142B4A] text-white text-[13px] font-bold leading-none">
                                {Array.isArray(exams) ? exams.length : 0}
                              </span>
                            </button>
                          </div>

                          {/* Right: Month Navigation + View Switcher + Room Filter */}
                          <div className="flex items-center gap-2 pb-2.5 flex-wrap">
                            {/* Month Title + Prev/Next */}
                            <div className="inline-flex items-center gap-1.5 bg-[#F8FAFC] border border-[#E6E8F0] rounded-xl px-2 py-1">
                              <button
                                type="button"
                                onClick={() => handleShiftPeriod(-1)}
                                className="p-1 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                                title="เดือนก่อนหน้า"
                              >
                                <ChevronLeft className="w-4 h-4" />
                              </button>
                              <span className="text-[15.5px] font-bold text-[#142B4A] px-1.5 min-w-[146px] text-center">
                                {THAI_MONTHS_FULL[curMonth]} {curYear + 543} (1–{daysInCurMonth})
                              </span>
                              <button
                                type="button"
                                onClick={() => handleShiftPeriod(1)}
                                className="p-1 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                                title="เดือนถัดไป"
                              >
                                <ChevronRight className="w-4 h-4" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={handleJumpToday}
                              className="px-3 py-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] font-bold text-[15px] transition-colors cursor-pointer"
                            >
                              วันนี้
                            </button>

                            {/* Day Mode Toggle: จ.-อา. (Default) / จ.-ศ. */}
                            <div className="inline-flex p-0.5 bg-[#F1F5F9] rounded-xl border border-[#E2E8F0] text-[14px] font-semibold">
                              <button
                                type="button"
                                onClick={() => {
                                  setCalendarViewMode('week');
                                  setGridDayMode('mon-sun');
                                }}
                                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${gridDayMode === 'mon-sun'
                                  ? 'bg-white text-[#2563EB] font-bold shadow-2xs'
                                  : 'text-slate-600 hover:text-slate-900'
                                  }`}
                              >
                                จ.–อา.
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setCalendarViewMode('week');
                                  setGridDayMode('mon-fri');
                                }}
                                className={`px-2.5 py-1 rounded-lg transition-all cursor-pointer ${gridDayMode === 'mon-fri'
                                  ? 'bg-white text-[#2563EB] font-bold shadow-2xs'
                                  : 'text-slate-600 hover:text-slate-900'
                                  }`}
                              >
                                จ.–ศ.
                              </button>
                            </div>

                            {/* Room / Category Filter Dropdown */}
                            <div className="relative">
                              <button
                                type="button"
                                onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
                                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[15px] font-semibold transition-all cursor-pointer ${calendarRoomFilter !== 'all' || calendarCategoryFilter !== 'all'
                                  ? 'bg-[#EFF6FF] border-[#93C5FD] text-[#2563EB]'
                                  : 'bg-white border-[#E2E8F0] text-slate-700 hover:bg-slate-50'
                                  }`}
                              >
                                <Filter className="w-3.5 h-3.5 text-[#2563EB]" />
                                <span>ตัวกรอง</span>
                                {(calendarRoomFilter !== 'all' || calendarCategoryFilter !== 'all') && (
                                  <span className="w-2 h-2 rounded-full bg-[#2563EB]" />
                                )}
                              </button>

                              {isFilterDropdownOpen && (
                                <div className="absolute right-0 mt-1.5 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-3.5 z-40 space-y-3 animate-in fade-in zoom-in-95 duration-150">
                                  <div className="space-y-1.5">
                                    <div className="text-[15px] font-bold text-slate-800">กรองตามหมวดหมู่</div>
                                    <select
                                      value={calendarCategoryFilter}
                                      onChange={(e) => {
                                        setCalendarCategoryFilter(e.target.value);
                                        setIsFilterDropdownOpen(false);
                                      }}
                                      className="w-full text-[15px] p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                                    >
                                      <option value="all">หมวดหมู่ทั้งหมด</option>
                                      <option value="วิชาบังคับ">วิชาบังคับ (Mandatory Subject)</option>
                                      <option value="วิชาทั่วไป">วิชาทั่วไป (General Subject)</option>
                                    </select>
                                  </div>

                                  <div className="space-y-1.5">
                                    <div className="text-[15px] font-bold text-slate-800">กรองตามห้องเรียน</div>
                                    <select
                                      value={calendarRoomFilter}
                                      onChange={(e) => {
                                        setCalendarRoomFilter(e.target.value);
                                        setIsFilterDropdownOpen(false);
                                      }}
                                      className="w-full text-[15px] p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-1 focus:ring-[#2563EB]"
                                    >
                                      <option value="all">ห้องเรียนทั้งหมด</option>
                                      {Array.from(
                                        new Set(
                                          schedules
                                            .filter((s) => !s.isEmpty && s.room)
                                            .map((s) => cleanRoom(s.room))
                                        )
                                      ).map((roomName) => (
                                        <option key={roomName} value={roomName}>
                                          {roomName}
                                        </option>
                                      ))}
                                    </select>
                                  </div>

                                  {(calendarRoomFilter !== 'all' || calendarCategoryFilter !== 'all') && (
                                    <button
                                      type="button"
                                      onClick={() => {
                                        setCalendarRoomFilter('all');
                                        setCalendarCategoryFilter('all');
                                        setIsFilterDropdownOpen(false);
                                      }}
                                      className="w-full py-1.5 rounded-lg text-[14px] font-semibold text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                                    >
                                      ล้างตัวกรองทั้งหมด
                                    </button>
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* 3. Calendar Body: Real Chronological Calendar Grid (Mon-Fri or Mon-Sun Header on Top, Dates Inside Cells) */}
                        {calendarViewMode === 'week' ? (
                          (() => {
                            const ALL_DAY_COLS = [
                              { monIdx: 0, label: 'จันทร์', jsDay: 1, isWeekend: false },
                              { monIdx: 1, label: 'อังคาร', jsDay: 2, isWeekend: false },
                              { monIdx: 2, label: 'พุธ', jsDay: 3, isWeekend: false },
                              { monIdx: 3, label: 'พฤหัสบดี', jsDay: 4, isWeekend: false },
                              { monIdx: 4, label: 'ศุกร์', jsDay: 5, isWeekend: false },
                              { monIdx: 5, label: 'เสาร์', jsDay: 6, isWeekend: true },
                              { monIdx: 6, label: 'อาทิตย์', jsDay: 0, isWeekend: true },
                            ];
                            const visibleDayCols =
                              gridDayMode === 'mon-fri' ? ALL_DAY_COLS.slice(0, 5) : ALL_DAY_COLS;

                            // Build real chronological week rows (Mon=0 .. Sun=6)
                            const firstDayMonIdx = (new Date(curYear, curMonth, 1).getDay() + 6) % 7;
                            const totalWeeksInMonth = Math.ceil((firstDayMonIdx + daysInCurMonth) / 7);
                            const weekRows = Array.from({ length: totalWeeksInMonth }, () => Array(7).fill(null));

                            monthDaysArr.forEach((dayInfo, idx) => {
                              const offset = firstDayMonIdx + idx;
                              const wIdx = Math.floor(offset / 7);
                              const mIdx = offset % 7;
                              weekRows[wIdx][mIdx] = dayInfo;
                            });

                            // Keep only week rows that contain at least 1 date in visibleDayCols
                            const visibleWeekRows = weekRows.filter((rowArr) =>
                              visibleDayCols.some((col) => rowArr[col.monIdx] !== null)
                            );

                            const getDayFilteredEvents = (dayInfo) => {
                              if (!dayInfo) return [];
                              return schedules
                                .filter((s) => {
                                  if (s.isEmpty) return false;
                                  if (calendarRoomFilter !== 'all' && (!s.room || !s.room.includes(calendarRoomFilter))) return false;
                                  if (calendarCategoryFilter !== 'all') {
                                    if (getScheduleCategoryKey(s) !== calendarCategoryFilter) return false;
                                  }
                                  const startIso = toISODateString(s.date || s.startDate);
                                  if (!startIso) return false;
                                  const endIso = toISODateString(s.endDate || s.date || s.startDate) || startIso;
                                  return dayInfo.iso >= startIso && dayInfo.iso <= endIso;
                                })
                                .map((evt) => ({ evt, ...parseEventTimes(evt) }))
                                .sort((a, b) => a.startMin - b.startMin || a.endMin - b.endMin);
                            };

                            const weekendStripeStyle = {
                              backgroundColor: '#FAFAFC',
                              backgroundImage:
                                'repeating-linear-gradient(-45deg, transparent, transparent 7px, #ECEDF4 7px, #ECEDF4 8.5px)',
                            };

                            const gridColsClass =
                              gridDayMode === 'mon-fri' ? 'grid-cols-5' : 'grid-cols-7';

                            return (
                              <div className="p-4">
                                <div className="rounded-[14px] border border-[#E6E8F0] overflow-hidden bg-white">
                                  <div className="overflow-x-auto custom-scrollbar">
                                    <div className={gridDayMode === 'mon-fri' ? 'min-w-[820px]' : 'min-w-[980px]'}>
                                      {/* Top Weekday Header Bar: จันทร์ – ศุกร์ (or จันทร์ – อาทิตย์) */}
                                      <div className={`grid ${gridColsClass} border-b border-[#E6E8F0] bg-white`}>
                                        {visibleDayCols.map((col) => {
                                          const isColSelected =
                                            selectedCalendarDate instanceof Date &&
                                            selectedCalendarDate.getFullYear() === curYear &&
                                            selectedCalendarDate.getMonth() === curMonth &&
                                            selectedCalendarDate.getDay() === col.jsDay;

                                          return (
                                            <div
                                              key={col.label}
                                              className={`h-[44px] flex items-center justify-center border-r border-[#EEF0F6] last:border-r-0 text-[16px] font-bold tracking-wide select-none transition-colors ${isColSelected
                                                ? 'bg-[#2563EB] text-white'
                                                : col.isWeekend
                                                  ? 'bg-[#FAFBFD] text-[#64748B]'
                                                  : 'bg-white text-[#1E293B]'
                                                }`}
                                            >
                                              {col.label}
                                            </div>
                                          );
                                        })}
                                      </div>

                                      {/* Real Chronological Calendar Rows (Left -> Right, Top -> Bottom) */}
                                      <div className="divide-y divide-[#EEF0F6]">
                                        {visibleWeekRows.map((rowArr, rIdx) => (
                                          <div key={`wk-${rIdx}`} className={`grid ${gridColsClass}`}>
                                            {visibleDayCols.map((col) => {
                                              const dayInfo = rowArr[col.monIdx];
                                              if (!dayInfo) {
                                                return (
                                                  <div
                                                    key={`empty-${rIdx}-${col.monIdx}`}
                                                    className="min-h-[124px] bg-[#FAFBFD]/75 border-r border-[#EEF0F6] last:border-r-0"
                                                  />
                                                );
                                              }

                                              const dayItems = getDayFilteredEvents(dayInfo);

                                              return (
                                                <div
                                                  key={dayInfo.iso}
                                                  style={
                                                    col.isWeekend && !dayInfo.isSelected
                                                      ? weekendStripeStyle
                                                      : undefined
                                                  }
                                                  onClick={(e) => {
                                                    setSelectedCalendarDate(dayInfo.dateObj);
                                                    setSelectedModernDay(dayInfo.dateObj.getDate());
                                                    handleOpenAddModal(dayInfo.iso, '09:00', '12:00', e.currentTarget);
                                                  }}
                                                  className={`min-h-[124px] p-2 border-r border-[#EEF0F6] last:border-r-0 flex flex-col gap-1.5 group/cell cursor-pointer transition-colors relative ${dayInfo.isSelected
                                                    ? 'bg-[#EFF6FF] ring-1 ring-inset ring-[#93C5FD]'
                                                    : col.isWeekend
                                                      ? 'hover:bg-[#EFF6FF]/40'
                                                      : 'bg-white hover:bg-[#F8FAFC]'
                                                    }`}
                                                  title={`คลิกเพื่อเพิ่มตารางเรียน วัน${col.label}ที่ ${dayInfo.dateObj.getDate()} ${THAI_MONTHS_SHORT[curMonth]} ${curYear + 543}`}
                                                >
                                                  {/* Inline Date Row inside Cell */}
                                                  <div className="flex items-center justify-between gap-1">
                                                    <div className="flex items-center gap-1.5">
                                                      <span
                                                        className={`inline-flex items-center justify-center min-w-[26px] h-[26px] px-1.5 rounded-full text-[14.5px] font-bold leading-none select-none ${dayInfo.isSelected
                                                          ? 'bg-[#2563EB] text-white shadow-2xs'
                                                          : dayInfo.isToday
                                                            ? 'bg-[#DBEAFE] text-[#1D4ED8] ring-1 ring-[#93C5FD]'
                                                            : 'text-[#334155]'
                                                          }`}
                                                      >
                                                        {dayInfo.dateObj.getDate()}
                                                      </span>
                                                      {dayInfo.dateObj.getDate() === 1 && (
                                                        <span className="text-[12.5px] font-bold text-[#2563EB]">
                                                          {THAI_MONTHS_SHORT[curMonth]}
                                                        </span>
                                                      )}
                                                    </div>

                                                    <span className="opacity-0 group-hover/cell:opacity-100 transition-opacity inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#2563EB] text-[12px] font-bold pointer-events-none">
                                                      <Plus className="w-3 h-3" />
                                                      <span>เพิ่ม</span>
                                                    </span>
                                                  </div>

                                                  {/* Compact Schedule Cards Inside Cell */}
                                                  {dayItems.length > 0 && (
                                                    <div className="space-y-1.5 flex-1">
                                                      {dayItems.map(({ evt, startStr, endStr }) => {
                                                        const catKey = getScheduleCategoryKey(evt);
                                                        const isMandatory = catKey === 'วิชาบังคับ';
                                                        const isCancelled = evt.status === 'cancelled';

                                                        const cardBorder = isCancelled
                                                          ? 'border-[#CBD5E1] opacity-75'
                                                          : isMandatory
                                                            ? 'border-[#93C5FD]'
                                                            : 'border-[#FDBA74]';
                                                        const headerTint = isCancelled
                                                          ? 'bg-slate-100 text-slate-500'
                                                          : isMandatory
                                                            ? 'bg-[#EFF6FF] text-[#2563EB]'
                                                            : 'bg-[#FFF3E8] text-[#EA580C]';
                                                        const catColor = isCancelled
                                                          ? 'text-slate-400'
                                                          : isMandatory
                                                            ? 'text-[#2563EB]'
                                                            : 'text-[#EA580C]';
                                                        const pillTint = isCancelled
                                                          ? 'bg-slate-100 text-slate-500'
                                                          : isMandatory
                                                            ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                                                            : 'bg-[#FFF3E8] text-[#C2410C]';
                                                        const roomLabel = cleanRoom(evt.room || evt.location);

                                                        return (
                                                          <div
                                                            key={evt.id}
                                                            onClick={(e) => {
                                                              e.stopPropagation();
                                                              setSelectedCalendarDate(dayInfo.dateObj);
                                                              handleOpenDetailModal(evt, dayInfo.dateObj, e.currentTarget);
                                                            }}
                                                            className={`bg-white rounded-[10px] border-[1.5px] ${cardBorder} shadow-[0_1px_4px_rgba(15,23,42,0.04)] hover:shadow-[0_6px_16px_rgba(37,99,235,0.16)] transition-all duration-150 cursor-pointer overflow-hidden`}
                                                            title={`${startStr}–${endStr} น. | ${evt.code ? evt.code + ' ' : ''}${evt.name} (${catKey}${roomLabel ? ' • ' + roomLabel : ''})`}
                                                          >
                                                            {/* Tinted Top Time Strip */}
                                                            <div
                                                              className={`px-2 py-0.5 flex items-center justify-between gap-1 ${headerTint}`}
                                                            >
                                                              <span className="text-[11.5px] font-bold tracking-tight truncate">
                                                                {startStr} - {endStr} น.
                                                              </span>
                                                              {evt.code && (
                                                                <span className="text-[10.5px] font-mono font-bold opacity-85 shrink-0">
                                                                  {evt.code}
                                                                </span>
                                                              )}
                                                            </div>

                                                            {/* Compact White Body */}
                                                            <div className="px-2 py-1 space-y-0.5">
                                                              <div
                                                                className={`text-[14px] font-bold text-[#1E293B] leading-tight truncate ${isCancelled ? 'line-through text-slate-400' : ''
                                                                  }`}
                                                              >
                                                                {evt.name}
                                                              </div>
                                                              <div className="text-[12px] font-semibold truncate leading-tight">
                                                                <span className={catColor}>{catKey}</span>
                                                                {roomLabel && (
                                                                  <span className="text-[#64748B]"> - {roomLabel}</span>
                                                                )}
                                                              </div>
                                                              <div className="flex items-center justify-between gap-1 pt-0.5">
                                                                <span className="text-[11.5px] text-[#64748B] font-medium truncate">
                                                                  {evt.instructor || '-'}
                                                                </span>
                                                                {typeof evt.enrolled === 'number' && typeof evt.capacity === 'number' && (
                                                                  <span
                                                                    className={`px-1.5 py-0.5 rounded-full text-[10.5px] font-bold shrink-0 leading-none ${pillTint}`}
                                                                  >
                                                                    {evt.enrolled}/{evt.capacity}
                                                                  </span>
                                                                )}
                                                              </div>
                                                            </div>
                                                          </div>
                                                        );
                                                      })}
                                                    </div>
                                                  )}
                                                </div>
                                              );
                                            })}
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            );
                          })()
                        ) : (
                          /* ==============================================================
                             VIEW 2: MONTHLY CALENDAR GRID (Accessible via ปฏิทินเดือน toggle)
                             ============================================================== */
                          <div className="p-4">
                            <div className="rounded-[14px] border border-[#E6E8F0] overflow-hidden bg-white">
                              <div className="overflow-x-auto custom-scrollbar">
                                <div className="min-w-[980px]">
                                  {/* 7 Columns Day Header: อาทิตย์ ถึง เสาร์ */}
                                  <div className="grid grid-cols-7 border-b border-[#E6E8F0] bg-[#FAFBFD] text-center text-[16px] font-bold text-slate-600">
                                    {['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'].map((dName, idx) => (
                                      <div
                                        key={dName}
                                        className={`py-2.5 px-2 border-r border-[#EEF0F6] last:border-r-0 ${idx === 0 ? 'text-rose-600' : idx === 6 ? 'text-[#2563EB]' : 'text-slate-700'
                                          }`}
                                      >
                                        {dName}
                                      </div>
                                    ))}
                                  </div>

                                  {/* Calendar 7x5 or 7x6 Grid Cells */}
                                  <div className="grid grid-cols-7 divide-y divide-[#EEF0F6]">
                                    {(() => {
                                      const firstDayIndex = new Date(curYear, curMonth, 1).getDay();
                                      const daysInMonth = daysInCurMonth;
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
                                        const cellDateStr = toISODateString(cellDateObj);
                                        const isToday = cellDateStr === todayISO;
                                        const isSelectedCell = !isPrevMonth && !isNextMonth && cellDateStr === selectedISO;

                                        const dayItems = schedules
                                          .filter((s) => {
                                            if (s.isEmpty) return false;
                                            if (calendarRoomFilter !== 'all' && (!s.room || !s.room.includes(calendarRoomFilter))) return false;
                                            if (calendarCategoryFilter !== 'all') {
                                              if (getScheduleCategoryKey(s) !== calendarCategoryFilter) return false;
                                            }
                                            const startIso = toISODateString(s.date || s.startDate);
                                            if (!startIso) return false;
                                            const endIso = toISODateString(s.endDate || s.date || s.startDate) || startIso;
                                            return cellDateStr >= startIso && cellDateStr <= endIso;
                                          })
                                          .sort((a, b) => {
                                            const tA = (a.startTime || a.time || '00:00').slice(0, 5);
                                            const tB = (b.startTime || b.time || '00:00').slice(0, 5);
                                            return tA.localeCompare(tB);
                                          });

                                        cells.push(
                                          <div
                                            key={`cell-${i}`}
                                            onClick={() => {
                                              if (!isPrevMonth && !isNextMonth) {
                                                setSelectedCalendarDate(cellDateObj);
                                                setSelectedModernDay(dayNum);
                                              }
                                            }}
                                            className={`min-h-[126px] p-1.5 border-r border-[#EEF0F6] last:border-r-0 flex flex-col justify-between transition-colors relative group ${isPrevMonth || isNextMonth
                                              ? 'bg-slate-50/50 text-slate-300'
                                              : isSelectedCell
                                                ? 'bg-[#EFF6FF] ring-1 ring-inset ring-[#93C5FD] cursor-pointer'
                                                : 'bg-white hover:bg-[#F8FAFC] cursor-pointer'
                                              }`}
                                          >
                                            <div className="flex items-center justify-between mb-1">
                                              {!isPrevMonth && !isNextMonth ? (
                                                <button
                                                  type="button"
                                                  onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleOpenAddModal(cellDateStr, undefined, undefined, e.currentTarget);
                                                  }}
                                                  className="w-5 h-5 rounded-md hover:bg-[#DBEAFE] text-[#2563EB] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs cursor-pointer"
                                                  title={`เพิ่มกิจกรรมวันที่ ${dayNum} ${THAI_MONTHS_SHORT[curMonth]}`}
                                                >
                                                  <Plus className="w-3.5 h-3.5" />
                                                </button>
                                              ) : (
                                                <span />
                                              )}

                                              {isToday ? (
                                                <div className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[15px] shadow-xs">
                                                  {dayNum}
                                                </div>
                                              ) : (
                                                <span
                                                  className={`text-[15.5px] font-semibold px-1 select-none ${isPrevMonth || isNextMonth
                                                    ? 'text-slate-300'
                                                    : colIdx === 0
                                                      ? 'text-rose-600'
                                                      : colIdx === 6
                                                        ? 'text-[#2563EB]'
                                                        : 'text-slate-700'
                                                    }`}
                                                >
                                                  {dayNum}
                                                </span>
                                              )}
                                            </div>

                                            <div className="space-y-1 flex-1">
                                              {dayItems.map((evt) => {
                                                const catKey = getScheduleCategoryKey(evt);
                                                const isMandatory = catKey === 'วิชาบังคับ';
                                                const isCancelled = evt.status === 'cancelled';
                                                const { startStr, endStr } = parseEventTimes(evt);

                                                return (
                                                  <div
                                                    key={evt.id}
                                                    onClick={(e) => {
                                                      e.stopPropagation();
                                                      handleOpenDetailModal(evt, cellDateObj, e.currentTarget);
                                                    }}
                                                    className={`px-2 py-1 rounded-lg text-[12px] font-semibold cursor-pointer border transition-all leading-tight ${isCancelled
                                                      ? 'bg-slate-100 text-slate-400 border-slate-200 line-through'
                                                      : isMandatory
                                                        ? 'bg-[#EFF6FF] text-[#1E40AF] border-[#93C5FD] hover:border-[#2563EB]'
                                                        : 'bg-[#FFF3E8] text-[#9A3412] border-[#FDBA74] hover:border-[#EA580C]'
                                                      }`}
                                                    title={`${startStr}–${endStr} น. | ${evt.code ? evt.code + ' ' : ''}${evt.name} [${catKey}] (${evt.room || ''})`}
                                                  >
                                                    <div className="flex items-center justify-between gap-1 text-[11px] font-mono font-bold opacity-90">
                                                      <span className="truncate">{startStr}–{endStr}</span>
                                                      {evt.code && <span className="shrink-0">{evt.code}</span>}
                                                    </div>
                                                    <div className="truncate font-semibold mt-0.5">{evt.name}</div>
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
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })()
              )
            ) : (
              <AdminModules activeMenu={activeMenu} onNavigate={(menu) => setActiveMenu(menu)} showToast={showToast} currentUser={currentUser} />
            )}
          </main>

          {/* Bottom Footer (Exact Two-Tone Diagonal Blue & White Shape — No Logo / No Bars) */}
          <footer className="mt-auto relative h-[68px] bg-white border-t border-slate-200/80 shadow-[0_-2px_10px_rgba(15,23,42,0.05)] overflow-hidden shrink-0">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-0 right-0 h-[20px] bg-[#1D74E8]" />
              <div
                className="absolute top-0 left-0 bottom-0 w-[200px] sm:w-[260px] md:w-[300px] bg-[#1D74E8] drop-shadow-[4px_0_6px_rgba(29,116,232,0.18)]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, calc(100% - 44px) 100%, 0 100%)'
                }}
              />
            </div>
            <div className="relative z-10 h-full pt-[20px] pl-[185px] sm:pl-[250px] md:pl-[295px] pr-6 flex items-center justify-between text-[17px] font-[400] text-[#64748B] gap-3">
              <div className="truncate">
                © 2569 TBL REG • ระบบบริหารจัดการการเรียนรู้และทะเบียนพนักงาน
              </div>
              <div className="hidden lg:flex items-center gap-3 shrink-0">
                <span>เวอร์ชัน 2.4.0 ERP</span>
                <span>•</span>
                <span className="text-emerald-700 font-[500]">สถานะเซิร์ฟเวอร์: ปกติ 100%</span>
              </div>
            </div>
          </footer>
        </div>
      </div>

      {/* ========================================================= */}
      {/* POPOVER 1: COURSE DETAILS FLOATING SIDE POPOVER           */}
      {/* ========================================================= */}
      {isDetailModalOpen && selectedCourseForDetail && (
        <>
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsDetailModalOpen(false)}
          />
          <div
            style={{
              left: `${popoverAnchor?.left ?? 24}px`,
              top: `${popoverAnchor?.top ?? 96}px`,
              width: 'min(396px, calc(100vw - 24px))',
            }}
            className="fixed z-50 bg-white rounded-[16px] shadow-[0_16px_44px_rgba(15,23,42,0.16),0_2px_10px_rgba(15,23,42,0.06)] border border-[#E6E8F0] p-5 space-y-3.5 max-h-[calc(100vh-32px)] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Popover Header */}
            <div className="flex items-start justify-between gap-2 pb-2.5 border-b border-[#EEF0F6]">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 flex-wrap mb-1">
                  {selectedCourseForDetail.code && (
                    <span className="px-2 py-0.5 rounded-md font-bold font-mono text-[13px] bg-slate-100 text-slate-700 border border-slate-200">
                      {selectedCourseForDetail.code}
                    </span>
                  )}
                  {(() => {
                    const isMandatory = getScheduleCategoryKey(selectedCourseForDetail) === 'วิชาบังคับ';
                    return (
                      <span
                        className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[13px] font-bold border ${isMandatory
                          ? 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]'
                          : 'bg-[#FFF3E8] text-[#EA580C] border-[#FED7AA]'
                          }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${isMandatory ? 'bg-[#2563EB]' : 'bg-[#EA580C]'}`} />
                        {isMandatory ? 'วิชาบังคับ' : 'วิชาทั่วไป'}
                      </span>
                    );
                  })()}
                  {selectedCourseForDetail.status === 'cancelled' ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[13px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">
                      ยกเลิกการสอน
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[13px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                      ตามกำหนด
                    </span>
                  )}
                </div>
                <h3 className="text-[18px] font-bold text-[#1E293B] leading-snug">
                  {selectedCourseForDetail.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                title="ปิด"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Clean Icon-Label Detail Rows */}
            <div className="space-y-2.5 text-[15px]">
              <div className="grid grid-cols-[90px_1fr] items-start gap-2">
                <span className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Calendar className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>วันที่</span>
                </span>
                <span className="font-bold text-[#1E293B]">
                  {formatThaiDateWithDay(selectedCourseForDetail.date || selectedCourseForDetail.startDate) ||
                    (selectedCourseForDetail.day?.startsWith('วัน')
                      ? selectedCourseForDetail.day
                      : `วัน${selectedCourseForDetail.day}`)}
                </span>
              </div>

              <div className="grid grid-cols-[90px_1fr] items-center gap-2">
                <span className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Clock className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>เวลา</span>
                </span>
                <span className="font-bold text-[#2563EB] font-mono">
                  {selectedCourseForDetail.time}
                </span>
              </div>

              <div className="grid grid-cols-[90px_1fr] items-start gap-2">
                <span className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <MapPin className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>สถานที่</span>
                </span>
                <span className="font-semibold text-[#334155]">
                  {cleanRoom(selectedCourseForDetail.room) || '-'}
                </span>
              </div>

              <div className="grid grid-cols-[90px_1fr] items-start gap-2">
                <span className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <User className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ผู้สอน</span>
                </span>
                <span className="font-semibold text-[#334155]">
                  {selectedCourseForDetail.instructor || '-'}
                </span>
              </div>

              {typeof selectedCourseForDetail.enrolled === 'number' && typeof selectedCourseForDetail.capacity === 'number' && (
                <div className="grid grid-cols-[90px_1fr] items-center gap-2">
                  <span className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                    <Users className="w-4 h-4 text-[#94A3B8] shrink-0" />
                    <span>ผู้เรียน</span>
                  </span>
                  <span className="font-semibold text-[#334155]">
                    {selectedCourseForDetail.enrolled} / {selectedCourseForDetail.capacity} คน
                  </span>
                </div>
              )}

              <div className="grid grid-cols-[90px_1fr] items-center gap-2">
                <span className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <FileText className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>เอกสาร</span>
                </span>
                <div className="flex items-center justify-between gap-2 min-w-0">
                  {selectedCourseForDetail.hasSlides ? (
                    <>
                      <span className="text-[14px] font-mono text-slate-700 truncate">
                        {selectedCourseForDetail.slideUrl || `${selectedCourseForDetail.code}-Lecture.pdf`}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setIsDetailModalOpen(false);
                          handleViewSlide(selectedCourseForDetail);
                        }}
                        className="px-2 py-0.5 rounded-lg text-[13.5px] font-semibold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] transition-colors cursor-pointer shrink-0"
                      >
                        เปิดดู
                      </button>
                    </>
                  ) : (
                    <span className="text-slate-400 italic text-[14px]">ไม่มีเอกสารในระบบ</span>
                  )}
                </div>
              </div>
            </div>

            {/* Popover Action Footer */}
            <div className="pt-3 border-t border-[#EEF0F6] flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleDeleteSchedule(selectedCourseForDetail.id)}
                className="py-1.5 px-2.5 rounded-xl text-[14.5px] font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors flex items-center gap-1 cursor-pointer"
                title="ลบตารางสอนวิชานี้ออกจากระบบ"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>ลบ</span>
              </button>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(selectedCourseForDetail.id)}
                  className={`py-1.5 px-2.5 rounded-xl border text-[14.5px] font-semibold flex items-center gap-1 transition-colors cursor-pointer ${selectedCourseForDetail.status === 'cancelled'
                    ? 'border-[#BFDBFE] text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE]'
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                    }`}
                >
                  {selectedCourseForDetail.status === 'cancelled' ? (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>คืนสถานะ</span>
                    </>
                  ) : (
                    <span>ยกเลิกสอน</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleOpenEditModal(selectedCourseForDetail);
                  }}
                  className="py-1.5 px-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] font-bold flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>แก้ไข</span>
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* POPOVER 2: ADD SCHEDULE FLOATING SIDE POPOVER             */}
      {/* ========================================================= */}
      {isAddModalOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsAddModalOpen(false)}
          />
          <div
            style={{
              left: `${popoverAnchor?.left ?? 24}px`,
              top: `${popoverAnchor?.top ?? 96}px`,
              width: 'min(412px, calc(100vw - 24px))',
            }}
            className="fixed z-50 bg-white rounded-[16px] shadow-[0_16px_44px_rgba(15,23,42,0.16),0_2px_10px_rgba(15,23,42,0.06)] border border-[#E6E8F0] p-5 space-y-3.5 max-h-[calc(100vh-32px)] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Popover Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#EEF0F6]">
              <h3 className="text-[18.5px] font-bold text-[#1E293B]">
                เพิ่มตารางเรียนใหม่
              </h3>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Reference-style 2-Column Icon-Label Popover Form */}
            <form onSubmit={handleSaveAddSchedule} className="space-y-3 text-[15px]">
              {/* Title */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <BookOpen className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ชื่อวิชา *</span>
                </label>
                <input
                  type="text"
                  value={addFormData.courseName}
                  onChange={(e) => setAddFormData({ ...addFormData, courseName: e.target.value })}
                  required
                  placeholder="เช่น LOG-101 การจัดการโลจิสติกส์"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Type (Segmented Pills like Event | Meeting | Tasks) */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Layers className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>หมวดหมู่</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      cat: 'วิชาบังคับ',
                      color: 'green',
                      activeClass: 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB] font-bold',
                    },
                    {
                      cat: 'วิชาทั่วไป',
                      color: 'blue',
                      activeClass: 'bg-[#FFF3E8] border-[#EA580C] text-[#EA580C] font-bold',
                    },
                  ].map((opt) => {
                    const isActive =
                      (opt.cat === 'วิชาบังคับ' && addFormData.category === 'วิชาบังคับ') ||
                      (opt.cat === 'วิชาทั่วไป' && addFormData.category !== 'วิชาบังคับ');
                    return (
                      <button
                        key={opt.cat}
                        type="button"
                        onClick={() =>
                          setAddFormData((prev) => ({
                            ...prev,
                            category: opt.cat,
                            courseType: opt.cat,
                            color: opt.color,
                          }))
                        }
                        className={`py-1.5 px-2.5 rounded-lg border text-[14.5px] transition-all cursor-pointer ${isActive
                          ? opt.activeClass
                          : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-slate-50 font-medium'
                          }`}
                      >
                        {opt.cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date */}
              <div className="grid grid-cols-[92px_1fr] items-start gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold pt-1.5">
                  <Calendar className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>วันที่ *</span>
                </label>
                <div className="space-y-1">
                  <input
                    type="date"
                    value={addFormData.date || toISODateString(selectedCalendarDate || calendarDate)}
                    onChange={(e) => {
                      const val = e.target.value;
                      const cDay = getThaiDayFromDateStr(val);
                      setAddFormData((prev) => ({
                        ...prev,
                        date: val,
                        startDate: val,
                        endDate: val,
                        day: cDay,
                      }));
                    }}
                    required
                    className="w-full px-3 py-1.5 text-[15px] font-medium bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] cursor-pointer"
                  />
                  {addFormData.date && (
                    <div className="text-[13px] font-semibold text-[#2563EB]">
                      {formatThaiDateWithDay(addFormData.date)}
                    </div>
                  )}
                </div>
              </div>

              {/* Time (start -> end inline) */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Clock className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>เวลา *</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <select
                    value={addFormData.startTime || '09:00'}
                    onChange={(e) => setAddFormData((prev) => ({ ...prev, startTime: e.target.value }))}
                    className="flex-1 px-2.5 py-1.5 text-[14.5px] font-mono font-semibold bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`add-s-${t}`} value={t}>{t} น.</option>
                    ))}
                  </select>
                  <span className="text-slate-400 font-bold">→</span>
                  <select
                    value={addFormData.endTime || '12:00'}
                    onChange={(e) => setAddFormData((prev) => ({ ...prev, endTime: e.target.value }))}
                    className="flex-1 px-2.5 py-1.5 text-[14.5px] font-mono font-semibold bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`add-e-${t}`} value={t}>{t} น.</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Instructor */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <User className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ผู้สอน *</span>
                </label>
                <input
                  type="text"
                  value={addFormData.instructor}
                  onChange={(e) => setAddFormData({ ...addFormData, instructor: e.target.value })}
                  required
                  placeholder="เช่น อ.สมชาย ใจดี"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Location / Room */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <MapPin className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>สถานที่ *</span>
                </label>
                <input
                  type="text"
                  value={addFormData.room}
                  onChange={(e) => setAddFormData({ ...addFormData, room: e.target.value })}
                  required
                  placeholder="เช่น ห้อง DT-LAB 2 หรือ ออนไลน์"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Slide Link */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Link2 className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ลิงก์สไลด์</span>
                </label>
                <input
                  type="text"
                  value={addFormData.slideUrl}
                  onChange={(e) => setAddFormData({ ...addFormData, slideUrl: e.target.value })}
                  placeholder="ลิงก์เอกสารประกอบการสอน (ถ้ามี)"
                  className="w-full px-3 py-1.5 text-[14.5px] bg-white border border-[#E2E8F0] rounded-lg text-[#2563EB] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Footer Buttons */}
              <div className="pt-3 border-t border-[#EEF0F6] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-1.5 text-[15px] font-semibold text-slate-600 hover:bg-slate-50 border border-[#E2E8F0] rounded-xl transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 text-[15px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* POPOVER 3: EDIT SCHEDULE FLOATING SIDE POPOVER            */}
      {/* ========================================================= */}
      {isEditModalOpen && selectedCourseForEdit && (
        <>
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsEditModalOpen(false)}
          />
          <div
            style={{
              left: `${popoverAnchor?.left ?? 24}px`,
              top: `${popoverAnchor?.top ?? 96}px`,
              width: 'min(412px, calc(100vw - 24px))',
            }}
            className="fixed z-50 bg-white rounded-[16px] shadow-[0_16px_44px_rgba(15,23,42,0.16),0_2px_10px_rgba(15,23,42,0.06)] border border-[#E6E8F0] p-5 space-y-3.5 max-h-[calc(100vh-32px)] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-150"
          >
            {/* Popover Header */}
            <div className="flex items-center justify-between pb-2 border-b border-[#EEF0F6]">
              <h3 className="text-[18.5px] font-bold text-[#1E293B]">
                แก้ไขตารางเรียน
              </h3>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Edit Form */}
            <form onSubmit={handleSaveEditSchedule} className="space-y-3 text-[15px]">
              {/* Title */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <BookOpen className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ชื่อวิชา *</span>
                </label>
                <input
                  type="text"
                  value={editFormData.courseName}
                  onChange={(e) => setEditFormData({ ...editFormData, courseName: e.target.value })}
                  required
                  placeholder="เช่น LOG-101 การจัดการโลจิสติกส์"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Type */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Layers className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>หมวดหมู่</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      cat: 'วิชาบังคับ',
                      color: 'green',
                      activeClass: 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB] font-bold',
                    },
                    {
                      cat: 'วิชาทั่วไป',
                      color: 'blue',
                      activeClass: 'bg-[#FFF3E8] border-[#EA580C] text-[#EA580C] font-bold',
                    },
                  ].map((opt) => {
                    const isActive =
                      (opt.cat === 'วิชาบังคับ' && editFormData.category === 'วิชาบังคับ') ||
                      (opt.cat === 'วิชาทั่วไป' && editFormData.category !== 'วิชาบังคับ');
                    return (
                      <button
                        key={opt.cat}
                        type="button"
                        onClick={() =>
                          setEditFormData((prev) => ({
                            ...prev,
                            category: opt.cat,
                            courseType: opt.cat,
                            color: opt.color,
                          }))
                        }
                        className={`py-1.5 px-2.5 rounded-lg border text-[14.5px] transition-all cursor-pointer ${isActive
                          ? opt.activeClass
                          : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-slate-50 font-medium'
                          }`}
                      >
                        {opt.cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date */}
              <div className="grid grid-cols-[92px_1fr] items-start gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold pt-1.5">
                  <Calendar className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>วันที่ *</span>
                </label>
                <div className="space-y-1">
                  <input
                    type="date"
                    value={editFormData.date || toISODateString(selectedCalendarDate || calendarDate)}
                    onChange={(e) => {
                      const val = e.target.value;
                      const cDay = getThaiDayFromDateStr(val);
                      setEditFormData((prev) => ({
                        ...prev,
                        date: val,
                        startDate: val,
                        endDate: val,
                        day: cDay,
                      }));
                    }}
                    required
                    className="w-full px-3 py-1.5 text-[15px] font-medium bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] cursor-pointer"
                  />
                  {editFormData.date && (
                    <div className="text-[13px] font-semibold text-[#2563EB]">
                      {formatThaiDateWithDay(editFormData.date)}
                    </div>
                  )}
                </div>
              </div>

              {/* Time */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Clock className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>เวลา *</span>
                </label>
                <div className="flex items-center gap-1.5">
                  <select
                    value={editFormData.startTime || '09:00'}
                    onChange={(e) => setEditFormData((prev) => ({ ...prev, startTime: e.target.value }))}
                    className="flex-1 px-2.5 py-1.5 text-[14.5px] font-mono font-semibold bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`edit-s-${t}`} value={t}>{t} น.</option>
                    ))}
                  </select>
                  <span className="text-slate-400 font-bold">→</span>
                  <select
                    value={editFormData.endTime || '12:00'}
                    onChange={(e) => setEditFormData((prev) => ({ ...prev, endTime: e.target.value }))}
                    className="flex-1 px-2.5 py-1.5 text-[14.5px] font-mono font-semibold bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  >
                    {TIME_OPTIONS.map((t) => (
                      <option key={`edit-e-${t}`} value={t}>{t} น.</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Instructor */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <User className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ผู้สอน *</span>
                </label>
                <input
                  type="text"
                  value={editFormData.instructor}
                  onChange={(e) => setEditFormData({ ...editFormData, instructor: e.target.value })}
                  required
                  placeholder="เช่น อ.สมชาย ใจดี"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Location */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <MapPin className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>สถานที่ *</span>
                </label>
                <input
                  type="text"
                  value={editFormData.room}
                  onChange={(e) => setEditFormData({ ...editFormData, room: e.target.value })}
                  required
                  placeholder="เช่น DT-LAB 2"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Slide Link */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Link2 className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ลิงก์สไลด์</span>
                </label>
                <input
                  type="text"
                  value={editFormData.slideUrl}
                  onChange={(e) => setEditFormData({ ...editFormData, slideUrl: e.target.value })}
                  placeholder="วางลิงก์สไลด์ประกอบการสอน (ถ้ามี)"
                  className="w-full px-3 py-1.5 text-[14.5px] bg-white border border-[#E2E8F0] rounded-lg text-[#2563EB] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB]"
                />
              </div>

              {/* Footer Buttons */}
              <div className="pt-3 border-t border-[#EEF0F6] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-1.5 text-[15px] font-semibold text-slate-600 hover:bg-slate-50 border border-[#E2E8F0] rounded-xl transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 text-[15px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* POPOVER: ADD EXAM SCHEDULE FLOATING SIDE POPOVER          */}
      {/* ========================================================= */}
      {isAddExamModalOpen && (
        <>
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsAddExamModalOpen(false)}
          />
          <div
            style={{
              left: `${popoverAnchor?.left ?? 24}px`,
              top: `${popoverAnchor?.top ?? 96}px`,
              width: 'min(420px, calc(100vw - 24px))',
            }}
            className="fixed z-50 bg-white rounded-[16px] shadow-[0_16px_44px_rgba(15,23,42,0.16),0_2px_10px_rgba(15,23,42,0.06)] border border-[#E6E8F0] p-5 space-y-3.5 max-h-[calc(100vh-32px)] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#EEF0F6]">
              <h3 className="text-[18.5px] font-bold text-[#1E293B]">
                จัดตารางสอบใหม่
              </h3>
              <button
                type="button"
                onClick={() => setIsAddExamModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <form onSubmit={handleSaveAddExam} className="space-y-3 text-[15px]">
              {/* Course Picker */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <BookOpen className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>รายวิชา *</span>
                </label>
                <select
                  value={COURSE_CATALOG.some(c => c.code === examFormData.code) || ['LAW-104', 'DRV-101', 'LOG-201', 'MEC-202', 'DRV-203'].includes(examFormData.code) ? examFormData.code : 'custom'}
                  onChange={(e) => {
                    const selCode = e.target.value;
                    if (selCode === 'custom') return;
                    const allCourseList = [
                      { code: 'LAW-104', name: 'วิชากฎหมายจราจรและกฎหมายว่าด้วยการขนส่งทางบก' },
                      { code: 'DRV-101', name: 'วิชาจิตสำนึกความปลอดภัย มารยาท และจิตวิทยาการบริการ' },
                      { code: 'LOG-201', name: 'วิชาการจัดการสินค้าและความปลอดภัยในการขนส่ง' },
                      { code: 'MEC-202', name: 'วิชาความรู้เบื้องต้นเกี่ยวกับเครื่องยนต์และการบำรุงรักษารถ' },
                      { code: 'DRV-203', name: 'วิชาการขับขี่เชิงป้องกันอุบัติเหตุ' },
                      ...COURSE_CATALOG
                    ];
                    const match = allCourseList.find((c) => c.code === selCode);
                    if (match) {
                      setExamFormData((prev) => ({
                        ...prev,
                        code: match.code,
                        name: match.name
                      }));
                    }
                  }}
                  className="w-full px-2.5 py-1.5 text-[14.5px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] cursor-pointer"
                >
                  <optgroup label="วิชาความปลอดภัย & โลจิสติกส์">
                    <option value="LAW-104">LAW-104 • กฎหมายจราจรและการขนส่งทางบก</option>
                    <option value="DRV-101">DRV-101 • จิตสำนึกความปลอดภัยและบริการ</option>
                    <option value="LOG-201">LOG-201 • การจัดการสินค้าและความปลอดภัย</option>
                    <option value="MEC-202">MEC-202 • เครื่องยนต์และการบำรุงรักษารถ</option>
                    <option value="DRV-203">DRV-203 • การขับขี่เชิงป้องกันอุบัติเหตุ</option>
                  </optgroup>
                  <optgroup label="หลักสูตรอื่น ๆ ในระบบ">
                    {COURSE_CATALOG.map((c) => (
                      <option key={c.code} value={c.code}>{c.code} • {c.name}</option>
                    ))}
                  </optgroup>
                  <option value="custom">-- กรอกรหัสและชื่อวิชาเอง --</option>
                </select>
              </div>

              {/* Code & Name */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <FileText className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>รหัส/ชื่อ *</span>
                </label>
                <div className="grid grid-cols-[96px_1fr] gap-1.5">
                  <input
                    type="text"
                    value={examFormData.code}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, code: e.target.value }))}
                    required
                    placeholder="LAW-104"
                    className="w-full px-2.5 py-1.5 text-[14.5px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] font-mono font-bold focus:outline-none focus:border-[#2563EB]"
                  />
                  <input
                    type="text"
                    value={examFormData.name}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, name: e.target.value }))}
                    required
                    placeholder="ชื่อวิชาที่จัดสอบ"
                    className="w-full px-2.5 py-1.5 text-[14.5px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              {/* Type Pills */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Layers className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ประเภท</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      val: 'สอบปลายภาค (Final Examination)',
                      label: 'สอบปลายภาค',
                      activeClass: 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB] font-bold',
                    },
                    {
                      val: 'สอบปฏิบัติการ (Practical Assessment)',
                      label: 'สอบปฏิบัติการ',
                      activeClass: 'bg-[#FFF3E8] border-[#EA580C] text-[#EA580C] font-bold',
                    },
                  ].map((opt) => {
                    const isPrac = examFormData.type?.includes('ปฏิบัติ');
                    const isActive = opt.label === 'สอบปฏิบัติการ' ? isPrac : !isPrac;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setExamFormData((prev) => ({ ...prev, type: opt.val }))}
                        className={`py-1.5 px-2.5 rounded-lg border text-[14.5px] transition-all cursor-pointer ${isActive
                          ? opt.activeClass
                          : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-slate-50 font-medium'
                          }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date */}
              <div className="grid grid-cols-[92px_1fr] items-start gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold pt-1.5">
                  <Calendar className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>วันที่สอบ *</span>
                </label>
                <div className="space-y-1">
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
                    className="w-full px-3 py-1.5 text-[15px] font-medium bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  />
                  {examFormData.date && (
                    <div className="text-[13px] font-semibold text-[#2563EB]">
                      {examFormData.day ? `วัน${examFormData.day} ` : ''}{examFormData.date}
                    </div>
                  )}
                </div>
              </div>

              {/* Time */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Clock className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>เวลาสอบ *</span>
                </label>
                <select
                  value={examFormData.time}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, time: e.target.value }))}
                  className="w-full px-3 py-1.5 text-[14.5px] font-mono font-semibold bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                >
                  <option value="09:00 - 12:00 น.">09:00 - 12:00 น. (ช่วงเช้า)</option>
                  <option value="13:00 - 16:00 น.">13:00 - 16:00 น. (ช่วงบ่าย)</option>
                  <option value="08:30 - 16:30 น.">08:30 - 16:30 น. (เต็มวัน)</option>
                </select>
              </div>

              {/* Room */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <MapPin className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ห้องสอบ *</span>
                </label>
                <input
                  type="text"
                  value={examFormData.room}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, room: e.target.value }))}
                  required
                  placeholder="เช่น ห้องสอบ DT-HALL 1"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Seats */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Users className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ที่นั่งสอบ</span>
                </label>
                <input
                  type="text"
                  value={examFormData.seats}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, seats: e.target.value }))}
                  placeholder="เช่น 45 ที่นั่ง (แถว A1-D10)"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Proctor */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <User className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ผู้คุมสอบ</span>
                </label>
                <input
                  type="text"
                  value={examFormData.proctor}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, proctor: e.target.value }))}
                  placeholder="เช่น ดร.ปกรณ์ เก่งสุดยอด"
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-[#EEF0F6] flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddExamModalOpen(false)}
                  className="px-4 py-1.5 text-[15px] font-semibold text-slate-600 hover:bg-slate-50 border border-[#E2E8F0] rounded-xl transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-1.5 text-[15px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                >
                  บันทึก
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* ========================================================= */}
      {/* POPOVER: EDIT EXAM SCHEDULE FLOATING SIDE POPOVER         */}
      {/* ========================================================= */}
      {isEditExamModalOpen && selectedExam && (
        <>
          <div
            className="fixed inset-0 z-40 bg-transparent"
            onClick={() => setIsEditExamModalOpen(false)}
          />
          <div
            style={{
              left: `${popoverAnchor?.left ?? 24}px`,
              top: `${popoverAnchor?.top ?? 96}px`,
              width: 'min(420px, calc(100vw - 24px))',
            }}
            className="fixed z-50 bg-white rounded-[16px] shadow-[0_16px_44px_rgba(15,23,42,0.16),0_2px_10px_rgba(15,23,42,0.06)] border border-[#E6E8F0] p-5 space-y-3.5 max-h-[calc(100vh-32px)] overflow-y-auto custom-scrollbar animate-in fade-in zoom-in-95 duration-150"
          >
            <div className="flex items-center justify-between pb-2 border-b border-[#EEF0F6]">
              <h3 className="text-[18.5px] font-bold text-[#1E293B]">
                แก้ไขกำหนดการสอบ
              </h3>
              <button
                type="button"
                onClick={() => setIsEditExamModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditExam} className="space-y-3 text-[15px]">
              {/* Code & Name */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <BookOpen className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>รหัส/ชื่อ *</span>
                </label>
                <div className="grid grid-cols-[96px_1fr] gap-1.5">
                  <input
                    type="text"
                    value={examFormData.code}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, code: e.target.value }))}
                    required
                    className="w-full px-2.5 py-1.5 text-[14.5px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] font-mono font-bold focus:outline-none focus:border-[#2563EB]"
                  />
                  <input
                    type="text"
                    value={examFormData.name}
                    onChange={(e) => setExamFormData((prev) => ({ ...prev, name: e.target.value }))}
                    required
                    className="w-full px-2.5 py-1.5 text-[14.5px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              {/* Type Pills */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Layers className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ประเภท</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    {
                      val: 'สอบปลายภาค (Final Examination)',
                      label: 'สอบปลายภาค',
                      activeClass: 'bg-[#EFF6FF] border-[#2563EB] text-[#2563EB] font-bold',
                    },
                    {
                      val: 'สอบปฏิบัติการ (Practical Assessment)',
                      label: 'สอบปฏิบัติการ',
                      activeClass: 'bg-[#FFF3E8] border-[#EA580C] text-[#EA580C] font-bold',
                    },
                  ].map((opt) => {
                    const isPrac = examFormData.type?.includes('ปฏิบัติ');
                    const isActive = opt.label === 'สอบปฏิบัติการ' ? isPrac : !isPrac;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setExamFormData((prev) => ({ ...prev, type: opt.val }))}
                        className={`py-1.5 px-2.5 rounded-lg border text-[14.5px] transition-all cursor-pointer ${isActive
                          ? opt.activeClass
                          : 'bg-white border-[#E2E8F0] text-[#64748B] hover:bg-slate-50 font-medium'
                          }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Date */}
              <div className="grid grid-cols-[92px_1fr] items-start gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold pt-1.5">
                  <Calendar className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>วันที่สอบ *</span>
                </label>
                <div className="space-y-1">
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
                    className="w-full px-3 py-1.5 text-[15px] font-medium bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                  />
                  {examFormData.date && (
                    <div className="text-[13px] font-semibold text-[#2563EB]">
                      {examFormData.day ? `วัน${examFormData.day} ` : ''}{examFormData.date}
                    </div>
                  )}
                </div>
              </div>

              {/* Time */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Clock className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>เวลาสอบ *</span>
                </label>
                <select
                  value={examFormData.time}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, time: e.target.value }))}
                  className="w-full px-3 py-1.5 text-[14.5px] font-mono font-semibold bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                >
                  <option value="09:00 - 12:00 น.">09:00 - 12:00 น. (ช่วงเช้า)</option>
                  <option value="13:00 - 16:00 น.">13:00 - 16:00 น. (ช่วงบ่าย)</option>
                  <option value="08:30 - 16:30 น.">08:30 - 16:30 น. (เต็มวัน)</option>
                </select>
              </div>

              {/* Room */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <MapPin className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ห้องสอบ *</span>
                </label>
                <input
                  type="text"
                  value={examFormData.room}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, room: e.target.value }))}
                  required
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Seats */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <Users className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ที่นั่งสอบ</span>
                </label>
                <input
                  type="text"
                  value={examFormData.seats}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, seats: e.target.value }))}
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Proctor */}
              <div className="grid grid-cols-[92px_1fr] items-center gap-2">
                <label className="flex items-center gap-1.5 text-[#64748B] font-semibold">
                  <User className="w-4 h-4 text-[#94A3B8] shrink-0" />
                  <span>ผู้คุมสอบ</span>
                </label>
                <input
                  type="text"
                  value={examFormData.proctor}
                  onChange={(e) => setExamFormData((prev) => ({ ...prev, proctor: e.target.value }))}
                  className="w-full px-3 py-1.5 text-[15px] bg-white border border-[#E2E8F0] rounded-lg text-[#1E293B] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* Footer with Delete + Cancel + Save */}
              <div className="pt-3 border-t border-[#EEF0F6] flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsEditExamModalOpen(false);
                    handleDeleteExam(selectedExam.id);
                  }}
                  className="py-1.5 px-2.5 rounded-xl text-[14.5px] font-semibold text-rose-600 hover:bg-rose-50 border border-rose-200 transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>ลบ</span>
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditExamModalOpen(false)}
                    className="px-4 py-1.5 text-[15px] font-semibold text-slate-600 hover:bg-slate-50 border border-[#E2E8F0] rounded-xl transition-colors cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-1.5 text-[15px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    บันทึกการแก้ไข
                  </button>
                </div>
              </div>
            </form>
          </div>
        </>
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
                className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-colors ${isDraggingPhoto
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
                  className={`inline-flex items-center gap-1.5 px-5 py-2 rounded-lg text-white text-[17px] font-[600] transition-colors shadow-xs cursor-pointer ${tempPhotoPreview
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
        className={`group relative h-full min-h-[116px] rounded-md border border-dashed p-4 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-150 ${timeSlot === 'evening'
          ? 'border-indigo-200 bg-indigo-50/20 hover:bg-indigo-50/40 hover:border-indigo-400'
          : 'border-[#CBD5E1] bg-[#F8FAFC] hover:bg-blue-50/30 hover:border-[#2563EB]'
          }`}
      >
        {timeSlot === 'evening' ? (
          <Moon className="w-4 h-4 text-indigo-400 group-hover:text-indigo-600 mb-1 transition-colors" />
        ) : (
          <Coffee className="w-4 h-4 text-slate-400 group-hover:text-[#2563EB] mb-1 transition-colors" />
        )}
        <span className={`text-[18px] font-[400] transition-colors ${timeSlot === 'evening'
          ? 'text-indigo-900/70 group-hover:text-indigo-800'
          : 'text-[#64748B] group-hover:text-[#1E293B]'
          }`}>
          {emptyLabel}
        </span>
        <div className={`mt-1.5 opacity-0 group-hover:opacity-100 flex items-center gap-1 text-[18px] font-[600] transition-opacity ${timeSlot === 'evening' ? 'text-indigo-700' : 'text-[#2563EB]'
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
        className={`relative group rounded-md p-3.5 border transition-colors duration-150 cursor-pointer ${!isMatched && searchQuery.trim() ? 'opacity-30' : ''
          } ${cardBorderClasses}`}
      >
        {/* Line 1: Course Code, Badges, Name, Status */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <span className={`px-2 py-0.5 rounded-md font-bold font-mono text-[18px] border ${isCancelled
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
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md text-[18px] font-[600] transition-colors cursor-pointer ${isCancelled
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
