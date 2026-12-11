import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Search,
  Plus,
  Upload,
  Download,
  Edit,
  Trash2,
  Eye,
  BookOpen,
  CheckCircle2,
  X,
  FileSpreadsheet,
  RotateCcw,
  Calendar,
  Clock,
  MapPin,
  User,
  Users,
  GraduationCap,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Layers,
  Check,
  Video,
  FileText,
  ArrowRight,
  LayoutList,
  ClipboardCheck,
  Table as TableIcon,
  Camera,
  Image as ImageIcon
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';

const COURSES_STORAGE_KEY = 'tbl_admin_courses_data_v1';

function compressImageToDataUrl(file, maxWidth = 720, quality = 0.85) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type || !file.type.startsWith('image/')) {
      reject(new Error('กรุณาเลือกไฟล์รูปภาพเท่านั้น (.jpg, .png, .webp)'));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error('ไฟล์รูปภาพมีขนาดใหญ่เกิน 10 MB'));
      return;
    }
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error('ไฟล์รูปภาพไม่ถูกต้อง'));
      img.onload = () => {
        try {
          const scale = img.width > maxWidth ? maxWidth / img.width : 1;
          const width = Math.max(1, Math.round(img.width * scale));
          const height = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(dataUrl);
        } catch {
          resolve(reader.result);
        }
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

// Comprehensive Initial dataset using existing project mock data
const INITIAL_COURSES = [
  {
    id: 1,
    code: '002211-3',
    titleTh: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
    titleEn: 'Local Administration Concepts and Theories',
    category: 'วิชาบังคับ',
    credits: '3 (3-0-6)',
    instructor: 'ผศ.ดร.A0123',
    instructorFullName: 'ผศ.ดร. A0123',
    instructorEmail: 'panudech.w@tbl.co.th',
    day: 'วันศุกร์',
    time: '09:00 - 12:00',
    room: 'ห้อง COLA 209',
    sec: 'Sec 01',
    capacity: 250,
    enrolled: 210,
    remaining: 40,
    status: 'active', // เปิดหลักสูตร / เปิดใช้งาน
    hasExam: true,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'ศึกษาพัฒนาการของแนวคิดและทฤษฎีการบริหารจัดการภาครัฐและท้องถิ่น การกระจายอำนาจ และธรรมาภิบาลในศตวรรษที่ 21'
  },
  {
    id: 2,
    code: '002212-1',
    titleTh: 'การคลังและการงบประมาณภาครัฐ',
    titleEn: 'Public Finance and Budgeting',
    category: 'วิชาบังคับ',
    credits: '3 (3-0-6)',
    instructor: 'รศ.ดร.A321',
    instructorFullName: 'รศ.ดร. A321',
    instructorEmail: 'nantika.k@tbl.co.th',
    day: 'วันอังคาร',
    time: '13:00 - 16:00',
    room: 'ห้อง COLA 305',
    sec: 'Sec 01',
    capacity: 180,
    enrolled: 165,
    remaining: 15,
    status: 'active',
    hasExam: true,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'หลักการจัดทำงบประมาณแผ่นดิน นโยบายการคลัง ระบบจัดซื้อจัดจ้างภาครัฐ และการตรวจสอบทางการเงิน'
  },
  {
    id: 3,
    code: '002315-2',
    titleTh: 'การวิเคราะห์นโยบายสาธารณะและการวางแผนกลยุทธ์',
    titleEn: 'Public Policy Analysis and Strategic Planning',
    category: 'วิชาเลือกเฉพาะ',
    credits: '3 (3-0-6)',
    instructor: 'ดร.A365',
    instructorFullName: 'ดร. A365',
    instructorEmail: 'kritsada.t@tbl.co.th',
    day: 'วันพุธ',
    time: '09:00 - 12:00',
    room: 'ห้อง COLA 402',
    sec: 'Sec 01',
    capacity: 120,
    enrolled: 98,
    remaining: 22,
    status: 'active',
    hasExam: true,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'กระบวนการกำหนดนโยบาย การประเมินความคุ้มค่าเชิงสังคม การวางแผนยุทธศาสตร์องค์กร และการบริหารความเสี่ยง'
  },
  {
    id: 4,
    code: '002401-4',
    titleTh: 'ภาวะผู้นำและการจัดการความขัดแย้งในองค์กร',
    titleEn: 'Leadership and Conflict Management',
    category: 'วิชาพัฒนาวิชาชีพ',
    credits: '2 (2-0-4)',
    instructor: 'อ.B456',
    instructorFullName: 'อ. A234',
    instructorEmail: 'waranya.m@tbl.co.th',
    day: 'วันพฤหัสบดี',
    time: '13:30 - 15:30',
    room: 'ออนไลน์ (Online Webex)',
    sec: 'Sec 02',
    capacity: 100,
    enrolled: 88,
    remaining: 12,
    status: 'active',
    hasExam: false,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'ทักษะภาวะผู้นำเชิงบูรณาการ การเจรจาต่อรอง การสื่อสารเพื่อลดความขัดแย้ง และการทำงานร่วมกันเป็นทีม'
  },
  {
    id: 5,
    code: '002105-1',
    titleTh: 'เทคโนโลยีดิจิทัลสำหรับการบริหารภาครัฐ',
    titleEn: 'Digital Technology for Public Governance',
    category: 'วิชาพื้นฐาน',
    credits: '3 (2-2-5)',
    instructor: 'ดร.B654',
    instructorFullName: 'ดร. A456',
    instructorEmail: 'worapong.s@tbl.co.th',
    day: 'วันจันทร์',
    time: '09:00 - 12:00',
    room: 'ห้อง LAB IT 101',
    sec: 'Sec 01',
    capacity: 60,
    enrolled: 60,
    remaining: 0,
    status: 'active',
    hasExam: true,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'การประยุกต์ใช้คลาวด์คอมพิวติ้ง ระบบอัตโนมัติ การคุ้มครองข้อมูลส่วนบุคคล (PDPA) และความปลอดภัยไซเบอร์'
  },
  {
    id: 6,
    code: '002108-2',
    titleTh: 'กฎหมายวิธีปฏิบัติราชการทางปกครองชั้นสูง',
    titleEn: 'Administrative Procedure Law Advanced',
    category: 'วิชาเลือกเฉพาะ',
    credits: '3 (3-0-6)',
    instructor: 'อ.A789',
    instructorFullName: 'อ. A789',
    instructorEmail: 'chanin.a@tbl.co.th',
    day: 'วันอังคาร',
    time: '09:00 - 12:00',
    room: 'ห้อง COLA 102',
    sec: 'Sec 01',
    capacity: 80,
    enrolled: 76,
    remaining: 4,
    status: 'active',
    hasExam: true,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'คำสั่งทางปกครอง กฎหมายวิธีพิจารณาคดีปกครอง การใช้ดุลพินิจของเจ้าหน้าที่รัฐ และแนวคำพิพากษาศาลปกครองสูงสุด'
  },
  {
    id: 7,
    code: '002102-1',
    titleTh: 'การวิเคราะห์ข้อมูลและสถิติประยุกต์เพื่องานบริหาร',
    titleEn: 'Applied Statistics and Data Analytics',
    category: 'วิชาพื้นฐาน',
    credits: '2 (2-0-4)',
    instructor: 'ผศ.ดร.A589',
    instructorFullName: 'ผศ.ดร. A589',
    instructorEmail: 'nattha.l@tbl.co.th',
    day: 'วันพุธ',
    time: '13:30 - 15:30',
    room: 'ห้อง COLA 201',
    sec: 'Sec 01',
    capacity: 100,
    enrolled: 95,
    remaining: 5,
    status: 'pending', // รอดำเนินการ
    hasExam: false,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'สถิติพรรณนาและสถิติอนุมาน การวิเคราะห์ข้อมูลด้วยโปรแกรมสำเร็จรูป การแสดงผลข้อมูล (Data Visualization) เพื่อการตัดสินใจ'
  },
  {
    id: 8,
    code: '002305-1',
    titleTh: 'การบริหารทรัพยากรบุคคลเชิงกลยุทธ์ภาครัฐ',
    titleEn: 'Strategic Public HRM',
    category: 'วิชาบังคับ',
    credits: '3 (3-0-6)',
    instructor: 'รศ.ดร.A912',
    instructorFullName: 'รศ.ดร. A912',
    instructorEmail: 'sittichai.w@tbl.co.th',
    day: 'วันศุกร์',
    time: '13:00 - 16:00',
    room: 'ห้อง COLA 205',
    sec: 'Sec 01',
    capacity: 50,
    enrolled: 48,
    remaining: 2,
    status: 'inactive', // ปิดหลักสูตร
    hasExam: true,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: 'การวางแผนกำลังคนเชิงกลยุทธ์ การพัฒนาสมรรถนะ (Competency) การประเมินผลงาน KPI/OKRs และการบริหารบุคลากรยุคใหม่'
  }
];

// Refined soft-tinted Enterprise SaaS category themes (calm, distinct by category)
const CATEGORY_THEMES = {
  วิชาบังคับ: {
    panelBg: 'bg-gradient-to-br from-[#F0F6FF] to-[#E8F1FE]',
    leftStripe: 'border-l-[3.5px] border-l-[#2563EB]',
    codeBadge: 'bg-white text-[#142B4A] border border-blue-200/80',
    categoryBadge: 'bg-blue-100/75 text-[#1D4ED8]',
    titleText: 'text-[#142B4A]',
    subText: 'text-[#475569]',
    watermark: 'text-[#2563EB]/[0.07]'
  },
  วิชาเลือกเฉพาะ: {
    panelBg: 'bg-gradient-to-br from-[#F5F3FF] to-[#EDE9FE]/80',
    leftStripe: 'border-l-[3.5px] border-l-[#6366F1]',
    codeBadge: 'bg-white text-[#312E81] border border-indigo-200/80',
    categoryBadge: 'bg-indigo-100/75 text-[#4338CA]',
    titleText: 'text-[#1E1B4B]',
    subText: 'text-[#475569]',
    watermark: 'text-[#6366F1]/[0.07]'
  },
  วิชาพื้นฐาน: {
    panelBg: 'bg-gradient-to-br from-[#F0FDFA] to-[#CCFBF1]/55',
    leftStripe: 'border-l-[3.5px] border-l-[#0D9488]',
    codeBadge: 'bg-white text-[#134E4A] border border-teal-200/80',
    categoryBadge: 'bg-teal-100/75 text-[#0F766E]',
    titleText: 'text-[#134E4A]',
    subText: 'text-[#475569]',
    watermark: 'text-[#0D9488]/[0.07]'
  },
  วิชาพัฒนาวิชาชีพ: {
    panelBg: 'bg-gradient-to-br from-[#FFFBEB] to-[#FEF3C7]/65',
    leftStripe: 'border-l-[3.5px] border-l-[#D97706]',
    codeBadge: 'bg-white text-[#78350F] border border-amber-200/80',
    categoryBadge: 'bg-amber-100/80 text-[#B45309]',
    titleText: 'text-[#78350F]',
    subText: 'text-[#57534E]',
    watermark: 'text-[#D97706]/[0.08]'
  }
};

const DEFAULT_CATEGORY_THEME = {
  panelBg: 'bg-gradient-to-br from-[#F8FAFC] to-[#F1F5F9]',
  leftStripe: 'border-l-[3.5px] border-l-[#475569]',
  codeBadge: 'bg-white text-[#142B4A] border border-slate-200/90',
  categoryBadge: 'bg-slate-200/75 text-[#334155]',
  titleText: 'text-[#142B4A]',
  subText: 'text-[#64748B]',
  watermark: 'text-[#475569]/[0.07]'
};

const getCourseCategoryTheme = (category, idx) => {
  const base = CATEGORY_THEMES[category] || DEFAULT_CATEGORY_THEME;
  return {
    ...base,
    num: String(idx + 1).padStart(2, '0')
  };
};

// Available times in 15-minute intervals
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

function TimeRangeSelector({ value, onChange }) {
  const [startOpen, setStartOpen] = useState(false);
  const [endOpen, setEndOpen] = useState(false);

  const clean = (value || '09:00–12:00').replace(' น.', '').replace(/\s+/g, '');
  const parts = clean.split(/[–-]/);
  const startTime = parts[0] || '09:00';
  const endTime = parts[1] || '12:00';

  const handleSelectStart = (t) => {
    setStartOpen(false);
    if (t >= endTime) {
      const idx = TIME_OPTIONS.indexOf(t);
      const nextEnd = TIME_OPTIONS[Math.min(TIME_OPTIONS.length - 1, idx + 4)] || '12:00';
      onChange(`${t}–${nextEnd}`);
    } else {
      onChange(`${t}–${endTime}`);
    }
  };

  const handleSelectEnd = (t) => {
    setEndOpen(false);
    onChange(`${startTime}–${t}`);
  };

  return (
    <div className="space-y-1 font-thai">
      <div className="flex items-center gap-2">
        {/* Start Time Selector */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => { setStartOpen(!startOpen); setEndOpen(false); }}
            className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-[18px] font-semibold border transition-all cursor-pointer shadow-2xs ${
              startOpen
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm ring-2 ring-blue-500/20'
                : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-slate-300'
            }`}
          >
            <span>{startTime}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${startOpen ? 'rotate-180 text-white' : 'text-slate-400'}`} />
          </button>

          {startOpen && (
            <div className="absolute left-0 top-full mt-1.5 w-full max-h-52 overflow-y-auto bg-white rounded-xl shadow-xl border border-slate-200 z-50 py-1 divide-y divide-slate-100 custom-scrollbar">
              {TIME_OPTIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleSelectStart(t)}
                  className={`w-full text-left px-3.5 py-1.5 text-[18px] font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                    startTime === t
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                >
                  <span>{t} น.</span>
                  {startTime === t && <Check className="w-4 h-4 text-blue-600" />}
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
            className={`w-full flex items-center justify-between px-3.5 py-2 rounded-xl text-[18px] font-semibold border transition-all cursor-pointer shadow-2xs ${
              endOpen
                ? 'bg-blue-600 text-white border-blue-600 shadow-sm ring-2 ring-blue-500/20'
                : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-white hover:border-slate-300'
            }`}
          >
            <span>{endTime}</span>
            <ChevronDown className={`w-4 h-4 transition-transform ${endOpen ? 'rotate-180 text-white' : 'text-slate-400'}`} />
          </button>

          {endOpen && (
            <div className="absolute left-0 top-full mt-1.5 w-full max-h-52 overflow-y-auto bg-white rounded-xl shadow-xl border border-slate-200 z-50 py-1 divide-y divide-slate-100 custom-scrollbar">
              {TIME_OPTIONS.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => handleSelectEnd(t)}
                  className={`w-full text-left px-3.5 py-1.5 text-[18px] font-semibold transition-colors cursor-pointer flex items-center justify-between ${
                    endTime === t
                      ? 'bg-blue-50 text-blue-700 font-bold'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-blue-600'
                  }`}
                >
                  <span>{t} น.</span>
                  {endTime === t && <Check className="w-4 h-4 text-blue-600" />}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function AdminCourses({ showToast: externalToast, onNavigate }) {
  // Master Course Data (persists uploaded cover images & course updates in localStorage)
  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem(COURSES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not read saved courses from localStorage:', e);
    }
    return INITIAL_COURSES;
  });

  useEffect(() => {
    try {
      localStorage.setItem(COURSES_STORAGE_KEY, JSON.stringify(courses));
    } catch (e) {
      console.warn('Could not persist courses to localStorage:', e);
    }
  }, [courses]);

  // Direct quick cover upload from course card
  const quickCoverInputRef = useRef(null);
  const [quickCoverCourseId, setQuickCoverCourseId] = useState(null);
  const [coverUploadError, setCoverUploadError] = useState('');

  // View Mode: 'cards' | 'table'
  const [viewMode, setViewMode] = useState('cards');

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [yearFilter, setYearFilter] = useState('2568');
  const [termFilter, setTermFilter] = useState('ภาคเรียนที่ 1 / ภาคต้น');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6; // 6 cards per page looks generous and neat

  // Modals State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    if (externalToast) {
      externalToast(msg);
    } else {
      setToastMessage(msg);
      setTimeout(() => setToastMessage(''), 3500);
    }
  };

  // Navigate to Registration Management
  const handleNavigateToRegistration = (course) => {
    setIsDetailModalOpen(false);
    if (onNavigate) {
      onNavigate('manage-reg', course);
    }
    showToast(`ไปยังหน้าจัดการการลงทะเบียน: ${course?.titleTh || course?.code || ''}`);
  };

  // Quick cover image upload directly on card left panel
  const handleTriggerQuickCoverUpload = (courseId) => {
    setQuickCoverCourseId(courseId);
    if (quickCoverInputRef.current) {
      quickCoverInputRef.current.value = '';
      quickCoverInputRef.current.click();
    }
  };

  const handleQuickCoverFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file || !quickCoverCourseId) return;
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setCourses((prev) =>
        prev.map((item) =>
          item.id === quickCoverCourseId ? { ...item, coverImage: dataUrl } : item
        )
      );
      setSelectedCourse((prev) =>
        prev && prev.id === quickCoverCourseId ? { ...prev, coverImage: dataUrl } : prev
      );
      showToast('อัปเดตรูปภาพหน้าปกหลักสูตรเรียบร้อยแล้ว');
    } catch (err) {
      showToast(err.message || 'ไม่สามารถอัปโหลดรูปภาพได้');
    } finally {
      setQuickCoverCourseId(null);
      if (e.target) e.target.value = '';
    }
  };

  const handleRemoveCourseCover = (courseId) => {
    setCourses((prev) =>
      prev.map((item) =>
        item.id === courseId ? { ...item, coverImage: '' } : item
      )
    );
    setSelectedCourse((prev) =>
      prev && prev.id === courseId ? { ...prev, coverImage: '' } : prev
    );
    showToast('ลบรูปภาพหน้าปกหลักสูตรแล้ว');
  };

  const handleFormCoverFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCoverUploadError('');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setFormData((prev) => ({ ...prev, coverImage: dataUrl }));
    } catch (err) {
      setCoverUploadError(err.message || 'ไม่สามารถอัปโหลดรูปภาพได้');
    } finally {
      if (e.target) e.target.value = '';
    }
  };

  // Form State for Add / Edit
  const initialFormState = {
    code: '',
    titleTh: '',
    titleEn: '',
    category: 'วิชาบังคับ',
    credits: '3 (3-0-6)',
    instructor: '',
    instructorFullName: '',
    day: 'วันจันทร์',
    time: '09:00–12:00',
    room: '',
    sec: 'Sec 01',
    capacity: 100,
    enrolled: 0,
    status: 'active',
    hasExam: true,
    year: '2568',
    term: 'ภาคเรียนที่ 1 / ภาคต้น',
    description: '',
    coverImage: ''
  };
  const [formData, setFormData] = useState(initialFormState);

  // Filter Logic
  const filteredCourses = useMemo(() => {
    return courses.filter((item) => {
      // 1. Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchCode = (item.code || '').toLowerCase().includes(q);
        const matchTh = (item.titleTh || '').toLowerCase().includes(q);
        const matchEn = (item.titleEn || '').toLowerCase().includes(q);
        const matchInst =
          (item.instructor || '').toLowerCase().includes(q) ||
          (item.instructorFullName && item.instructorFullName.toLowerCase().includes(q));
        const matchRoom = (item.room || '').toLowerCase().includes(q);
        if (!matchCode && !matchTh && !matchEn && !matchInst && !matchRoom) return false;
      }

      // 2. Year filter
      if (yearFilter !== 'all' && item.year !== yearFilter) return false;

      // 3. Term filter
      if (termFilter !== 'all' && item.term !== termFilter) return false;

      // 4. Category filter
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;

      // 5. Status filter
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;

      return true;
    });
  }, [courses, searchQuery, yearFilter, termFilter, categoryFilter, statusFilter]);

  // Statistics calculation for the Compact Summary Bar
  const stats = useMemo(() => {
    const total = courses.length;
    const active = courses.filter((c) => c.status === 'active').length;
    const exams = courses.filter((c) => c.hasExam !== false).length;
    const pending = courses.filter((c) => c.status === 'pending').length;
    const inactive = courses.filter((c) => c.status === 'inactive').length;
    return { total, active, exams, pending, inactive };
  }, [courses]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredCourses.length / itemsPerPage) || 1;
  const paginatedCourses = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredCourses.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredCourses, currentPage, itemsPerPage]);

  // Reset filters handler
  const handleResetFilters = () => {
    setSearchQuery('');
    setYearFilter('2568');
    setTermFilter('ภาคเรียนที่ 1 / ภาคต้น');
    setCategoryFilter('all');
    setStatusFilter('all');
    setCurrentPage(1);
    showToast('ล้างตัวกรองการค้นหาเรียบร้อยแล้ว');
  };

  // Open Edit Modal
  const handleOpenEdit = (course) => {
    setSelectedCourse(course);
    setCoverUploadError('');
    setFormData({
      code: course.code,
      titleTh: course.titleTh,
      titleEn: course.titleEn,
      category: course.category,
      credits: course.credits || '3 (3-0-6)',
      instructor: course.instructor,
      instructorFullName: course.instructorFullName || course.instructor,
      day: course.day,
      time: course.time,
      room: course.room,
      sec: course.sec || 'Sec 01',
      capacity: course.capacity,
      enrolled: course.enrolled,
      status: course.status || 'active',
      hasExam: course.hasExam !== false,
      year: course.year || '2568',
      term: course.term || 'ภาคเรียนที่ 1 / ภาคต้น',
      description: course.description || '',
      coverImage: course.coverImage || ''
    });
    setIsEditModalOpen(true);
  };

  // Open Detail Modal
  const handleOpenDetail = (course) => {
    setSelectedCourse(course);
    setIsDetailModalOpen(true);
  };

  // Open Delete Modal
  const handleOpenDelete = (course) => {
    setSelectedCourse(course);
    setIsDeleteModalOpen(true);
  };

  // Save New Course
  const handleSaveAdd = (e) => {
    e.preventDefault();
    if (!formData.code || !formData.titleTh) {
      alert('กรุณากรอกรหัสวิชาและชื่อวิชาภาษาไทย');
      return;
    }

    const cap = parseInt(formData.capacity, 10) || 50;
    const enr = parseInt(formData.enrolled, 10) || 0;
    const rem = Math.max(0, cap - enr);

    const newCourse = {
      id: Date.now(),
      code: formData.code.trim(),
      titleTh: formData.titleTh.trim(),
      titleEn: formData.titleEn.trim() || formData.titleTh.trim(),
      category: formData.category,
      credits: formData.credits || '3 (3-0-6)',
      instructor: formData.instructor || 'อาจารย์ผู้สอน',
      instructorFullName: formData.instructorFullName || formData.instructor,
      day: formData.day,
      time: formData.time,
      room: formData.room || 'ห้องบรรยายกลาง',
      sec: formData.sec || 'Sec 01',
      capacity: cap,
      enrolled: enr,
      remaining: rem,
      status: formData.status,
      hasExam: formData.hasExam,
      year: formData.year,
      term: formData.term,
      description: formData.description,
      coverImage: formData.coverImage || ''
    };

    setCourses([newCourse, ...courses]);
    setIsAddModalOpen(false);
    setFormData(initialFormState);
    showToast(`เพิ่มรายวิชา ${newCourse.code} เรียบร้อยแล้ว`);
  };

  // Save Edit Course
  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!selectedCourse) return;

    const cap = parseInt(formData.capacity, 10) || selectedCourse.capacity;
    const enr = parseInt(formData.enrolled, 10) || selectedCourse.enrolled;
    const rem = Math.max(0, cap - enr);

    const updatedCourses = courses.map((item) => {
      if (item.id === selectedCourse.id) {
        return {
          ...item,
          code: formData.code.trim(),
          titleTh: formData.titleTh.trim(),
          titleEn: formData.titleEn.trim(),
          category: formData.category,
          credits: formData.credits,
          instructor: formData.instructor,
          instructorFullName: formData.instructorFullName,
          day: formData.day,
          time: formData.time,
          room: formData.room,
          sec: formData.sec,
          capacity: cap,
          enrolled: enr,
          remaining: rem,
          status: formData.status,
          hasExam: formData.hasExam,
          year: formData.year,
          term: formData.term,
          description: formData.description,
          coverImage: formData.coverImage || ''
        };
      }
      return item;
    });

    setCourses(updatedCourses);
    setIsEditModalOpen(false);
    setSelectedCourse(null);
    showToast(`แก้ไขข้อมูลรายวิชา ${formData.code} สำเร็จ`);
  };

  // Confirm Delete
  const handleConfirmDelete = () => {
    if (!selectedCourse) return;
    setCourses(courses.filter((c) => c.id !== selectedCourse.id));
    setIsDeleteModalOpen(false);
    showToast(`ลบรายวิชา ${selectedCourse.code} เรียบร้อยแล้ว`);
    setSelectedCourse(null);
  };

  // Export to Excel / CSV simulation with UTF-8 BOM
  const handleExportExcel = () => {
    const headers = [
      'รหัสวิชา',
      'ชื่อวิชา (ภาษาไทย)',
      'ชื่อวิชา (ภาษาอังกฤษ)',
      'หมวดหมู่',
      'อาจารย์ผู้สอน',
      'วันเรียน',
      'เวลาเรียน',
      'ห้องเรียน',
      'จำนวนที่รับ',
      'ลงทะเบียน',
      'คงเหลือ',
      'สถานะรายวิชา'
    ];

    const rows = filteredCourses.map((c) => [
      `"${c.code}"`,
      `"${c.titleTh}"`,
      `"${c.titleEn}"`,
      `"${c.category}"`,
      `"${c.instructor}"`,
      `"${c.day}"`,
      `"${c.time}"`,
      `"${c.room}"`,
      c.capacity,
      c.enrolled,
      c.remaining,
      c.status === 'active' ? 'เปิดหลักสูตร' : c.status === 'pending' ? 'รอดำเนินการ' : 'ปิดหลักสูตร'
    ]);

    const csvContent =
      '\uFEFF' +
      [headers.join(','), ...rows.map((e) => e.join(','))].join('\r\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute(
      'download',
      `tbl_courses_export_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast(`ส่งออกข้อมูล ${filteredCourses.length} รายวิชา เป็นไฟล์ Excel สำเร็จ`);
  };

  // Import Excel Mock
  const handleMockImport = () => {
    setIsImportModalOpen(false);
    showToast('นำเข้าข้อมูลรายวิชาจากไฟล์ Excel สำเร็จ (เพิ่ม 2 รายวิชา)');
  };

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      {/* Hidden input for 1-click cover upload directly on Course Card */}
      <input
        ref={quickCoverInputRef}
        type="file"
        accept="image/*"
        onChange={handleQuickCoverFileChange}
        className="hidden"
      />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-[18px] font-semibold shadow-lg border border-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          1. ส่วนหัวหน้า (Page Header)
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <AdminRibbonHeader
          icon={BookOpen}
          title="รายการหลักสูตร"
          badge={`${filteredCourses.length} หลักสูตรที่เปิดสอน`}
        />

        {/* Action Buttons: Excel Import/Export, Add Course */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
          {/* นำเข้าข้อมูล Excel */}
          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] text-[17px] font-bold shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            title="นำเข้าข้อมูลรายวิชาจากไฟล์ Excel"
          >
            <Upload className="w-4.5 h-4.5 text-[#1D74E8]" />
            <span>นำเข้า Excel</span>
          </button>

          {/* ส่งออก Excel */}
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] hover:border-[#6EE7B7] text-[#047857] text-[17px] font-bold shadow-[0_2px_10px_-4px_rgba(5,150,105,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            title="ส่งออกข้อมูลรายวิชาเป็นไฟล์ Excel"
          >
            <Download className="w-4.5 h-4.5 text-[#059669]" />
            <span>ส่งออก Excel</span>
          </button>

          {/* + เพิ่มรายวิชา */}
          <button
            type="button"
            onClick={() => {
              setFormData(initialFormState);
              setIsAddModalOpen(true);
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[17.5px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
          >
            <Plus className="w-4.5 h-4.5" />
            <span>เพิ่มรายวิชา</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          2 & 3. แถบสรุปภาคเรียน + ส่วนค้นหาและตัวกรอง (Unified Clean Enterprise Panel)
          ========================================================================= */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl divide-y divide-slate-100">
        {/* Top Row: Compact Term & Course Summary */}
        <div className="px-4 py-2.5 flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-[16.5px]">
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] font-semibold text-[16.5px]">
              <BookOpen className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>ภาคเรียนที่ 1/2568</span>
            </span>

            <span className="inline-flex items-center gap-1.5 text-[#475569] font-medium text-[16.5px]">
              <Calendar className="w-3.5 h-3.5 text-[#64748B]" />
              <span>ปีการศึกษา 2568</span>
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-5 flex-wrap text-[16.5px]">
            <div className="flex items-center gap-1.5">
              <span className="text-[#64748B]">หลักสูตรทั้งหมด:</span>
              <span className="text-[19px] font-bold text-[#142B4A] font-mono leading-none">
                {stats.total}
              </span>
              <span className="text-[#64748B]">วิชา</span>
            </div>

            <span className="hidden sm:inline text-slate-200">|</span>

            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[#64748B]">เปิดหลักสูตร:</span>
              <span className="text-[19px] font-bold text-[#15803D] font-mono leading-none">
                {stats.active}
              </span>
              <span className="text-[#64748B]">วิชา</span>
            </div>

            <span className="hidden sm:inline text-slate-200">|</span>

            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              <span className="text-[#64748B]">ปิดหลักสูตร / อื่นๆ:</span>
              <span className="text-[19px] font-bold text-[#475569] font-mono leading-none">
                {stats.pending + stats.inactive}
              </span>
              <span className="text-[#64748B]">วิชา</span>
            </div>
          </div>
        </div>

        {/* Bottom Row: Clean Aligned Search & Filter Controls */}
        <div className="px-4 py-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-2 items-center">
            {/* ช่องค้นหารหัสวิชา ชื่อวิชา หรือชื่ออาจารย์ผู้สอน */}
            <div className="lg:col-span-4 relative w-full">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                onKeyDown={(e) => e.key === 'Enter' && setCurrentPage(1)}
                placeholder="ค้นหารหัสวิชา, ชื่อหลักสูตร, อาจารย์..."
                className="w-full bg-[#F5F7FB] hover:bg-white focus:bg-white text-[17.5px] text-[#1E293B] pl-9.5 pr-3 rounded-xl border border-transparent hover:border-[#E2E8F0] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-all placeholder:text-[#64748B] h-[40px]"
              />
            </div>

            {/* Dropdown ปีการศึกษา */}
            <div className="lg:col-span-2 relative">
              <select
                value={yearFilter}
                onChange={(e) => {
                  setYearFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#F5F7FB] hover:bg-white focus:bg-white text-[17.5px] font-medium text-[#1E293B] px-3 rounded-xl border border-transparent hover:border-[#E2E8F0] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-all cursor-pointer h-[40px]"
              >
                <option value="all">ทุกปีการศึกษา</option>
                <option value="2568">ปีการศึกษา 2568</option>
                <option value="2567">ปีการศึกษา 2567</option>
              </select>
            </div>

            {/* Dropdown ภาคเรียน */}
            <div className="lg:col-span-2 relative">
              <select
                value={termFilter}
                onChange={(e) => {
                  setTermFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#F5F7FB] hover:bg-white focus:bg-white text-[17.5px] font-medium text-[#1E293B] px-3 rounded-xl border border-transparent hover:border-[#E2E8F0] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-all cursor-pointer h-[40px]"
              >
                <option value="all">ทุกภาคเรียน</option>
                <option value="ภาคเรียนที่ 1 / ภาคต้น">ภาคเรียนที่ 1 (ภาคต้น)</option>
                <option value="ภาคเรียนที่ 2 / ภาคปลาย">ภาคเรียนที่ 2 (ภาคปลาย)</option>
              </select>
            </div>

            {/* Dropdown หมวดหมู่วิชา */}
            <div className="lg:col-span-2 relative">
              <select
                value={categoryFilter}
                onChange={(e) => {
                  setCategoryFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full bg-[#F5F7FB] hover:bg-white focus:bg-white text-[17.5px] font-medium text-[#1E293B] px-3 rounded-xl border border-transparent hover:border-[#E2E8F0] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-all cursor-pointer h-[40px]"
              >
                <option value="all">ทุกหมวดหมู่</option>
                <option value="วิชาบังคับ">วิชาบังคับ</option>
                <option value="วิชาเลือกเฉพาะ">วิชาเลือกเฉพาะ</option>
                <option value="วิชาพื้นฐาน">วิชาพื้นฐาน</option>
                <option value="วิชาพัฒนาวิชาชีพ">วิชาพัฒนาวิชาชีพ</option>
              </select>
            </div>

            {/* Dropdown สถานะ + ปุ่มล้างตัวกรอง */}
            <div className="lg:col-span-2 flex items-center gap-1.5">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="flex-1 min-w-0 bg-[#F5F7FB] hover:bg-white focus:bg-white text-[17.5px] font-medium text-[#1E293B] px-2.5 rounded-xl border border-transparent hover:border-[#E2E8F0] focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/15 transition-all cursor-pointer h-[40px]"
              >
                <option value="all">ทุกสถานะ</option>
                <option value="active">เปิดหลักสูตร</option>
                <option value="pending">รอดำเนินการ</option>
                <option value="inactive">ปิดหลักสูตร</option>
              </select>

              <button
                type="button"
                onClick={handleResetFilters}
                className="w-[40px] h-[40px] flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F5F7FB] text-[#64748B] hover:text-[#142B4A] transition-colors cursor-pointer shrink-0"
                title="ล้างตัวกรองทั้งหมด"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          4. MAIN VIEW: COMPACT MODERN ENTERPRISE HORIZONTAL COURSE CARDS
          ========================================================================= */}
      {viewMode === 'cards' ? (
        <div className="space-y-2.5">
          {paginatedCourses.length > 0 ? (
            paginatedCourses.map((c, idx) => {
              const theme = getCourseCategoryTheme(c.category, (currentPage - 1) * itemsPerPage + idx);
              const pctEnrolled = Math.min(100, Math.round((c.enrolled / c.capacity) * 100));

              return (
                <div
                  key={c.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#CBD5E1] hover:shadow-[0_6px_20px_rgba(20,43,74,0.06)] transition-all duration-200 flex flex-col md:flex-row items-stretch overflow-hidden group"
                >
                  {/* Left: Course Cover Image OR Calm Soft-Tinted Category Panel */}
                  <div
                    className={`relative w-full md:w-[196px] lg:w-[212px] shrink-0 min-h-[148px] md:min-h-full ${
                      c.coverImage ? 'bg-slate-900' : `${theme.panelBg} ${theme.leftStripe}`
                    } px-3.5 py-3 flex flex-col justify-between gap-2 overflow-hidden border-b md:border-b-0 md:border-r border-slate-200/70 group/cover`}
                  >
                    {c.coverImage ? (
                      <>
                        {/* Uploaded Course Cover Image */}
                        <img
                          src={c.coverImage}
                          alt={c.titleTh}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover/cover:scale-[1.03]"
                        />
                        {/* Subtle top & bottom gradient scrim so badges stay crisp over any photo */}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/15 to-slate-950/40 pointer-events-none" />

                        {/* Top: Course Code & Sec */}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="px-2.5 py-0.5 rounded-lg text-[14.5px] font-mono font-bold bg-white/95 text-[#142B4A] shadow-xs">
                            {c.code}
                          </span>
                          {c.sec && (
                            <span className="px-2 py-0.5 rounded-md text-[13px] font-semibold bg-black/40 text-white backdrop-blur-xs">
                              {c.sec}
                            </span>
                          )}
                        </div>

                        {/* Hover Quick Actions: Change / Remove Cover */}
                        <div className="relative z-10 my-auto flex items-center justify-center gap-1.5 opacity-0 group-hover/cover:opacity-100 transition-opacity duration-150">
                          <button
                            type="button"
                            onClick={() => handleTriggerQuickCoverUpload(c.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/95 hover:bg-white text-[#142B4A] text-[14px] font-bold shadow-md transition-all cursor-pointer"
                            title="เปลี่ยนรูปภาพหน้าปก"
                          >
                            <Camera className="w-3.5 h-3.5 text-[#2563EB]" />
                            <span>เปลี่ยนรูป</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveCourseCover(c.id)}
                            className="p-1.5 rounded-lg bg-slate-900/75 hover:bg-rose-600 text-white shadow-md transition-all cursor-pointer"
                            title="ลบรูปภาพหน้าปก"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Bottom: Category Tag */}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span className="inline-block px-2.5 py-0.5 rounded-md text-[13.5px] font-semibold bg-white/90 text-[#142B4A] backdrop-blur-xs shadow-2xs">
                            {c.category}
                          </span>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Subtle Watermark Index */}
                        <span
                          className={`absolute -bottom-2.5 right-1 text-[58px] font-bold ${theme.watermark} select-none leading-none font-mono pointer-events-none`}
                        >
                          {theme.num}
                        </span>

                        {/* Top: Course Code */}
                        <div className="relative z-10 flex items-center justify-between gap-2">
                          <span
                            className={`px-2.5 py-0.5 rounded-lg text-[14.5px] font-mono font-bold ${theme.codeBadge}`}
                          >
                            {c.code}
                          </span>
                          {c.sec && (
                            <span className={`text-[13.5px] font-medium ${theme.subText}`}>
                              {c.sec}
                            </span>
                          )}
                        </div>

                        {/* Middle: Concise Course Context */}
                        <div className="relative z-10">
                          <div className={`text-[15.5px] font-semibold ${theme.titleText} leading-snug line-clamp-2`}>
                            {c.titleTh}
                          </div>
                          {c.credits && (
                            <div className={`text-[13.5px] ${theme.subText} mt-0.5`}>
                              หน่วยกิต {c.credits}
                            </div>
                          )}
                        </div>

                        {/* Bottom: Category Pill + Quick Add Cover Button */}
                        <div className="relative z-10 flex items-center justify-between gap-1.5">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-md text-[13.5px] font-semibold ${theme.categoryBadge}`}
                          >
                            {c.category}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleTriggerQuickCoverUpload(c.id)}
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-white/90 hover:bg-white text-[#2563EB] border border-slate-200/80 text-[13px] font-semibold shadow-2xs transition-all cursor-pointer opacity-80 group-hover/cover:opacity-100"
                            title="อัปโหลดรูปภาพหน้าปกหลักสูตร"
                          >
                            <Camera className="w-3.5 h-3.5" />
                            <span>ใส่รูปปก</span>
                          </button>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Right: Compact Structured Content Area */}
                  <div className="px-4 py-3 sm:px-5 sm:py-3.5 flex-1 flex flex-col justify-between gap-2 min-w-0">
                    {/* Top Row: Soft Status Badges + Quick Admin Actions */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {c.status === 'active' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[14.5px] font-semibold bg-[#DCFCE7] text-[#166534]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                            เปิดหลักสูตร
                          </span>
                        ) : c.status === 'pending' ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[14.5px] font-semibold bg-[#FEF3C7] text-[#92400E]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                            รอดำเนินการ
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[14.5px] font-semibold bg-slate-100 text-slate-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                            ปิดหลักสูตร
                          </span>
                        )}

                        {c.hasExam !== false && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[14px] font-semibold bg-[#EFF6FF] text-[#2563EB]">
                            เปิดสอบ
                          </span>
                        )}
                      </div>

                      {/* Admin Quick Action Icons */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(c)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                          title="แก้ไขข้อมูลหลักสูตร"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenDelete(c)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="ลบหลักสูตร"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Course Title & Subtitle (Clear Typography Hierarchy) */}
                    <div>
                      <h3
                        onClick={() => handleOpenDetail(c)}
                        className="text-[21px] font-bold text-[#142B4A] hover:text-[#2563EB] cursor-pointer transition-colors leading-snug"
                      >
                        {c.titleTh}
                      </h3>
                      {c.titleEn && (
                        <p className="text-[15.5px] text-[#64748B] font-normal leading-snug">
                          {c.titleEn}
                        </p>
                      )}
                    </div>

                    {/* Compact Metadata Row */}
                    <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-[16.5px] text-[#475569]">
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{c.day} • {c.time} น.</span>
                      </div>

                      <div className="flex items-center gap-1.5">
                        {c.room && c.room.includes('ออนไลน์') ? (
                          <>
                            <Video className="w-3.5 h-3.5 text-[#2563EB] shrink-0" />
                            <span className="text-[#2563EB] font-semibold">{c.room}</span>
                          </>
                        ) : (
                          <>
                            <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                            <span>{c.room || 'ห้อง COLA 209'}</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                        <span>{c.instructorFullName || c.instructor}</span>
                      </div>
                    </div>

                    {/* Bottom Row: Inline Capacity + Secondary/Primary Actions */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-2 border-t border-slate-100">
                      {/* Compact Capacity + Slim Bar */}
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                        <div className="flex items-center gap-1.5 text-[16.5px]">
                          <span className="text-[#64748B]">รับ</span>
                          <span className="font-bold text-[#142B4A] font-mono">
                            {c.enrolled} / {c.capacity}
                          </span>
                          <span className="text-[#64748B]">คน</span>
                          <span className="text-slate-400 text-[14.5px]">({pctEnrolled}%)</span>
                          {c.remaining <= 0 ? (
                            <span className="text-[13.5px] font-semibold text-rose-700 bg-rose-50 px-2 py-0.2 rounded-full">
                              เต็ม
                            </span>
                          ) : (
                            <span className="text-[13.5px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded-full">
                              ว่าง {c.remaining} ที่
                            </span>
                          )}
                        </div>

                        <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all ${
                              c.remaining <= 0 ? 'bg-rose-400' : 'bg-[#2563EB]'
                            }`}
                            style={{ width: `${pctEnrolled}%` }}
                          />
                        </div>
                      </div>

                      {/* Right Actions: Secondary (จัดการลงทะเบียน) + Primary (ดูรายละเอียด) */}
                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <button
                          type="button"
                          onClick={() => handleNavigateToRegistration(c)}
                          className="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#EFF6FF] text-[#142B4A] hover:text-[#2563EB] border border-[#E2E8F0] hover:border-blue-200 text-[16.5px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                          title="ไปหน้าจัดการการลงทะเบียนของวิชานี้"
                        >
                          <ClipboardCheck className="w-4 h-4 text-[#2563EB]" />
                          <span>จัดการลงทะเบียน</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(c)}
                          className="px-4 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[17px] font-semibold transition-all flex items-center gap-1.5 cursor-pointer"
                        >
                          <span>ดูรายละเอียด</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-14 text-center text-slate-500 bg-white rounded-2xl border border-[#E2E8F0]">
              <BookOpen className="w-11 h-11 mx-auto mb-2 text-slate-300" />
              <p className="text-[21px] font-bold text-[#142B4A]">ไม่พบหลักสูตรที่ตรงกับเงื่อนไขการค้นหา</p>
              <p className="text-[17.5px] text-[#64748B] mt-1">ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างตัวกรอง" เพื่อเริ่มใหม่</p>
            </div>
          )}
        </div>
      ) : (
        /* MODE 2: TABLE VIEW */
        <div className="bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1250px]">
              <thead>
                <tr className="bg-[#F5F7FB] border-b border-[#E2E8F0] text-[#142B4A] text-[18px] font-bold">
                  <th className="py-2.5 px-4 whitespace-nowrap">รหัสวิชา</th>
                  <th className="py-2.5 px-3 min-w-[260px]">ชื่อหลักสูตร / รายวิชา</th>
                  <th className="py-2.5 px-3 min-w-[160px]">อาจารย์ผู้สอน</th>
                  <th className="py-2.5 px-3 min-w-[210px]">วัน / เวลา / ห้องเรียน</th>
                  <th className="py-2.5 px-3 text-center whitespace-nowrap">จำนวนที่รับ</th>
                  <th className="py-2.5 px-3 text-center whitespace-nowrap">ลงทะเบียน</th>
                  <th className="py-2.5 px-3 text-center whitespace-nowrap">คงเหลือ</th>
                  <th className="py-2.5 px-3 text-center whitespace-nowrap">สถานะ</th>
                  <th className="py-2.5 px-4 text-center whitespace-nowrap">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {paginatedCourses.map((c) => (
                  <tr key={c.id} className="bg-white hover:bg-[#F5F7FB]/80 transition-colors text-[17.5px]">
                    <td className="py-2.5 px-4 whitespace-nowrap font-bold text-[#2563EB] font-mono">
                      {c.code}
                    </td>
                    <td className="py-2.5 px-3">
                      <div className="font-bold text-[#142B4A] leading-snug">{c.titleTh}</div>
                      <div className="text-[15px] text-[#64748B]">{c.titleEn || c.category}</div>
                    </td>
                    <td className="py-2.5 px-3 font-medium text-[#334155]">{c.instructor}</td>
                    <td className="py-2.5 px-3">
                      <div className="font-semibold text-[#1E293B]">{c.day} {c.time} น.</div>
                      <div className="text-[15px] text-[#64748B]">{c.room}</div>
                    </td>
                    <td className="py-2.5 px-3 text-center font-mono">{c.capacity}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold text-[#2563EB]">{c.enrolled}</td>
                    <td className="py-2.5 px-3 text-center font-mono font-bold">
                      {c.remaining <= 0 ? (
                        <span className="text-rose-600">เต็ม</span>
                      ) : (
                        <span className="text-emerald-700">{c.remaining}</span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {c.status === 'active' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[14.5px] font-semibold bg-[#DCFCE7] text-[#166534]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#16A34A]" />
                          เปิดหลักสูตร
                        </span>
                      ) : c.status === 'pending' ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[14.5px] font-semibold bg-[#FEF3C7] text-[#92400E]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#D97706]" />
                          รอดำเนินการ
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[14.5px] font-semibold bg-slate-100 text-slate-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                          ปิดหลักสูตร
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleNavigateToRegistration(c)}
                          className="p-1.5 rounded-lg text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                          title="จัดการการลงทะเบียน"
                        >
                          <ClipboardCheck className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(c)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                          title="ดูรายละเอียด"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(c)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-[#2563EB] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
                          title="แก้ไข"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenDelete(c)}
                          className="p-1.5 rounded-lg text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="ลบ"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =========================================================================
          5. PAGINATION & SUMMARY FOOTER
          ========================================================================= */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] px-5 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[17.5px] text-[#475569] font-medium">
        <div>
          แสดง {filteredCourses.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}–
          {Math.min(currentPage * itemsPerPage, filteredCourses.length)} จากทั้งหมด{' '}
          <span className="text-[#142B4A] font-bold">{filteredCourses.length}</span> หลักสูตร
        </div>

        {/* ปุ่มสลับหน้า */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-slate-600 hover:bg-[#F5F7FB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="หน้าก่อนหน้า"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => setCurrentPage(pageNum)}
              className={`min-w-[34px] h-8 px-2.5 rounded-lg font-semibold text-[17.5px] transition-all cursor-pointer ${
                currentPage === pageNum
                  ? 'bg-[#2563EB] text-white'
                  : 'bg-white border border-[#E2E8F0] text-[#334155] hover:bg-[#F5F7FB]'
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-[#E2E8F0] bg-white text-slate-600 hover:bg-[#F5F7FB] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors"
            title="หน้าถัดไป"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* =========================================================================
          MODAL 1: ADD COURSE (เพิ่มรายวิชาที่เปิดสอน)
          ========================================================================= */}
      {isAddModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 font-thai"
          onClick={() => setIsAddModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 text-[#1E293B] overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] border border-blue-200 flex items-center justify-center font-bold">
                  <Plus className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-[#142B4A] leading-tight">
                    เพิ่มรายวิชาที่เปิดสอน
                  </h3>
                  <p className="text-[17px] text-[#64748B] mt-0.5">
                    กำหนดรายละเอียดหลักสูตร ตารางเรียน และอาจารย์ผู้สอน
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Form */}
            <form onSubmit={handleSaveAdd} className="p-6 space-y-4 overflow-y-auto text-[18px]">
              {/* Course Cover Image Uploader */}
              <div className="p-3.5 rounded-xl bg-[#F5F7FB] border border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-40 h-26 rounded-xl overflow-hidden border border-[#E2E8F0] bg-white flex items-center justify-center shrink-0">
                  {formData.coverImage ? (
                    <img
                      src={formData.coverImage}
                      alt="ตัวอย่างรูปปกหลักสูตร"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-400 gap-1">
                      <ImageIcon className="w-7 h-7 stroke-[1.6]" />
                      <span className="text-[13.5px]">ยังไม่มีรูปปก</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="text-[18px] font-bold text-[#142B4A]">
                    รูปภาพหน้าปกหลักสูตร (แสดงด้านซ้ายของการ์ด)
                  </div>
                  <p className="text-[15px] text-[#64748B]">
                    รองรับไฟล์ JPG, PNG, WebP (ขนาดไม่เกิน 10 MB)
                  </p>
                  {coverUploadError && (
                    <p className="text-[14.5px] text-rose-600 font-semibold">{coverUploadError}</p>
                  )}
                  <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[16px] font-semibold cursor-pointer transition-colors">
                      <Camera className="w-4 h-4" />
                      <span>{formData.coverImage ? 'เปลี่ยนรูปภาพ' : 'เลือกรูปภาพ'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFormCoverFileChange}
                        className="hidden"
                      />
                    </label>
                    {formData.coverImage && (
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, coverImage: '' }))}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 text-[16px] font-semibold cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>ลบรูป</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Code */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    รหัสวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="เช่น 002213-4"
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs font-mono font-bold"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    หมวดหมู่วิชา
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="วิชาบังคับ">วิชาบังคับ</option>
                    <option value="วิชาเลือกเฉพาะ">วิชาเลือกเฉพาะ</option>
                    <option value="วิชาพื้นฐาน">วิชาพื้นฐาน</option>
                    <option value="วิชาพัฒนาวิชาชีพ">วิชาพัฒนาวิชาชีพ</option>
                  </select>
                </div>

                {/* Title TH */}
                <div className="sm:col-span-2">
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    ชื่อวิชา (ภาษาไทย) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.titleTh}
                    onChange={(e) => setFormData({ ...formData, titleTh: e.target.value })}
                    placeholder="เช่น การจัดการโครงการและประเมินผล"
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Title EN */}
                <div className="sm:col-span-2">
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    ชื่อวิชา (ภาษาอังกฤษ)
                  </label>
                  <input
                    type="text"
                    value={formData.titleEn}
                    onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    placeholder="e.g. Project Management and Evaluation"
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Instructor */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    อาจารย์ผู้สอน
                  </label>
                  <input
                    type="text"
                    value={formData.instructor}
                    onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                    placeholder="เช่น ผศ.ดร.A0123"
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Day */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    วันเรียน
                  </label>
                  <select
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="วันจันทร์">วันจันทร์</option>
                    <option value="วันอังคาร">วันอังคาร</option>
                    <option value="วันพุธ">วันพุธ</option>
                    <option value="วันพฤหัสบดี">วันพฤหัสบดี</option>
                    <option value="วันศุกร์">วันศุกร์</option>
                    <option value="วันเสาร์">วันเสาร์</option>
                    <option value="วันอาทิตย์">วันอาทิตย์</option>
                  </select>
                </div>

                {/* Time */}
                <div className="sm:col-span-2">
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    เวลาเรียน (เลือกเวลาเริ่มต้น – สิ้นสุด)
                  </label>
                  <TimeRangeSelector
                    value={formData.time}
                    onChange={(val) => setFormData({ ...formData, time: val })}
                  />
                </div>

                {/* Room */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    ห้องเรียน / สถานที่
                  </label>
                  <input
                    type="text"
                    value={formData.room}
                    onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                    placeholder="เช่น ห้อง COLA 209 หรือ ออนไลน์"
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Capacity */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    จำนวนที่รับ (ที่นั่ง)
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs font-mono"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    สถานะหลักสูตร
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="active">เปิดหลักสูตร (เปิดรับสมัคร)</option>
                    <option value="pending">รอดำเนินการ</option>
                    <option value="inactive">ปิดหลักสูตร</option>
                  </select>
                </div>

                {/* Has Exam */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    สถานะการจัดสอบ
                  </label>
                  <select
                    value={formData.hasExam ? 'yes' : 'no'}
                    onChange={(e) => setFormData({ ...formData, hasExam: e.target.value === 'yes' })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="yes">เปิดสอบ (มีตารางสอบ)</option>
                    <option value="no">ไม่มีการสอบ</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                  คำอธิบายรายวิชาสังเขป
                </label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="วัตถุประสงค์และเนื้อหาการเรียนรู้โดยสังเขป..."
                  className="w-full bg-white border border-[#CBD5E1] rounded-xl p-3.5 text-[18px] text-[#1E293B] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs resize-none"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[18px] font-medium transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[18px] font-semibold transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>บันทึกข้อมูลรายวิชา</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 2: EDIT COURSE (แก้ไขข้อมูลรายวิชา)
          ========================================================================= */}
      {isEditModalOpen && selectedCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 font-thai"
          onClick={() => setIsEditModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 text-[#1E293B] overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center font-bold">
                  <Edit className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-[#142B4A] leading-tight">
                    แก้ไขข้อมูลหลักสูตร ({selectedCourse.code})
                  </h3>
                  <p className="text-[17px] text-[#64748B] mt-0.5">
                    ปรับปรุงรายละเอียดหลักสูตร ตารางเรียน และสถานะเปิดสอน
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Form */}
            <form onSubmit={handleSaveEdit} className="p-6 space-y-4 overflow-y-auto text-[18px]">
              {/* Course Cover Image Uploader */}
              <div className="p-3.5 rounded-xl bg-[#F5F7FB] border border-[#E2E8F0] flex flex-col sm:flex-row items-start sm:items-center gap-4">
                <div className="relative w-full sm:w-40 h-26 rounded-xl overflow-hidden border border-[#E2E8F0] bg-white flex items-center justify-center shrink-0">
                  {formData.coverImage ? (
                    <img
                      src={formData.coverImage}
                      alt="ตัวอย่างรูปปกหลักสูตร"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-400 gap-1">
                      <ImageIcon className="w-7 h-7 stroke-[1.6]" />
                      <span className="text-[13.5px]">ยังไม่มีรูปปก</span>
                    </div>
                  )}
                </div>

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="text-[18px] font-bold text-[#142B4A]">
                    รูปภาพหน้าปกหลักสูตร (แสดงด้านซ้ายของการ์ด)
                  </div>
                  <p className="text-[15px] text-[#64748B]">
                    รองรับไฟล์ JPG, PNG, WebP (ขนาดไม่เกิน 10 MB)
                  </p>
                  {coverUploadError && (
                    <p className="text-[14.5px] text-rose-600 font-semibold">{coverUploadError}</p>
                  )}
                  <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                    <label className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[16px] font-semibold cursor-pointer transition-colors">
                      <Camera className="w-4 h-4" />
                      <span>{formData.coverImage ? 'เปลี่ยนรูปภาพ' : 'เลือกรูปภาพ'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFormCoverFileChange}
                        className="hidden"
                      />
                    </label>
                    {formData.coverImage && (
                      <button
                        type="button"
                        onClick={() => setFormData((prev) => ({ ...prev, coverImage: '' }))}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl border border-rose-200 bg-white hover:bg-rose-50 text-rose-600 text-[16px] font-semibold cursor-pointer transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>ลบรูป</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Code */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    รหัสวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs font-mono font-bold"
                  />
                </div>

                {/* Category */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    หมวดหมู่วิชา
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="วิชาบังคับ">วิชาบังคับ</option>
                    <option value="วิชาเลือกเฉพาะ">วิชาเลือกเฉพาะ</option>
                    <option value="วิชาพื้นฐาน">วิชาพื้นฐาน</option>
                    <option value="วิชาพัฒนาวิชาชีพ">วิชาพัฒนาวิชาชีพ</option>
                  </select>
                </div>

                {/* Title TH */}
                <div className="sm:col-span-2">
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    ชื่อวิชา (ภาษาไทย) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.titleTh}
                    onChange={(e) => setFormData({ ...formData, titleTh: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Title EN */}
                <div className="sm:col-span-2">
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    ชื่อวิชา (ภาษาอังกฤษ)
                  </label>
                  <input
                    type="text"
                    value={formData.titleEn}
                    onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Instructor */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    อาจารย์ผู้สอน
                  </label>
                  <input
                    type="text"
                    value={formData.instructor}
                    onChange={(e) => setFormData({ ...formData, instructor: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Day */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    วันเรียน
                  </label>
                  <select
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="วันจันทร์">วันจันทร์</option>
                    <option value="วันอังคาร">วันอังคาร</option>
                    <option value="วันพุธ">วันพุธ</option>
                    <option value="วันพฤหัสบดี">วันพฤหัสบดี</option>
                    <option value="วันศุกร์">วันศุกร์</option>
                    <option value="วันเสาร์">วันเสาร์</option>
                    <option value="วันอาทิตย์">วันอาทิตย์</option>
                  </select>
                </div>

                {/* Time */}
                <div className="sm:col-span-2">
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    เวลาเรียน (เลือกเวลาเริ่มต้น – สิ้นสุด)
                  </label>
                  <TimeRangeSelector
                    value={formData.time}
                    onChange={(val) => setFormData({ ...formData, time: val })}
                  />
                </div>

                {/* Room */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    ห้องเรียน / สถานที่
                  </label>
                  <input
                    type="text"
                    value={formData.room}
                    onChange={(e) => setFormData({ ...formData, room: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs"
                  />
                </div>

                {/* Capacity */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    จำนวนที่รับ
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.capacity}
                    onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs font-mono"
                  />
                </div>

                {/* Status */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    สถานะหลักสูตร
                  </label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="active">เปิดหลักสูตร (เปิดรับสมัคร)</option>
                    <option value="pending">รอดำเนินการ</option>
                    <option value="inactive">ปิดหลักสูตร</option>
                  </select>
                </div>

                {/* Has Exam */}
                <div>
                  <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                    สถานะการจัดสอบ
                  </label>
                  <select
                    value={formData.hasExam ? 'yes' : 'no'}
                    onChange={(e) => setFormData({ ...formData, hasExam: e.target.value === 'yes' })}
                    className="w-full bg-white border border-[#CBD5E1] rounded-xl px-3.5 py-2 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
                  >
                    <option value="yes">เปิดสอบ (มีตารางสอบ)</option>
                    <option value="no">ไม่มีการสอบ</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                  คำอธิบายรายวิชาสังเขป
                </label>
                <textarea
                  rows="3"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="พิมพ์คำอธิบายรายวิชา..."
                  className="w-full bg-white border border-[#CBD5E1] rounded-xl p-3.5 text-[18px] text-[#1E293B] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-all shadow-2xs resize-none"
                />
              </div>

              {/* Modal Actions */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[18px] font-medium transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[18px] font-semibold transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>บันทึกการแก้ไข</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 3: VIEW COURSE DETAILS (รายละเอียดรายวิชา)
          ========================================================================= */}
      {isDetailModalOpen && selectedCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 font-thai"
          onClick={() => setIsDetailModalOpen(false)}
        >
          <div
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-slate-200 text-[#1E293B] overflow-hidden flex flex-col max-h-[92vh] animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-start justify-between bg-slate-50/70">
              <div className="flex items-start gap-3.5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563EB] border border-blue-200 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-[17px] font-bold text-[#2563EB] font-mono">
                      {selectedCourse.code}
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="text-[15px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium">
                      {selectedCourse.category}
                    </span>
                  </div>
                  <h3 className="text-[22px] font-bold text-[#142B4A] leading-snug">
                    {selectedCourse.titleTh}
                  </h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-4 overflow-y-auto text-[18px]">
              {/* Uploaded Course Cover Preview */}
              {selectedCourse.coverImage && (
                <div className="relative w-full h-44 rounded-xl overflow-hidden border border-[#E2E8F0] bg-slate-100">
                  <img
                    src={selectedCourse.coverImage}
                    alt={selectedCourse.titleTh}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}

              {/* English Course Name */}
              <div className="bg-slate-50 rounded-xl p-3.5 border border-slate-200/70">
                <div className="text-[15px] text-[#64748B] font-semibold mb-0.5">
                  ชื่อวิชาภาษาอังกฤษ
                </div>
                <div className="text-[17px] font-bold text-[#1E293B]">
                  {selectedCourse.titleEn || '-'}
                </div>
              </div>

              {/* Progress Bar of Enrollment */}
              <div className="p-4 rounded-xl bg-slate-50/70 border border-slate-200/90 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-[17px]">
                  <span className="text-slate-800 font-bold flex items-center gap-1.5">
                    <Users className="w-4.5 h-4.5 text-[#2563EB]" />
                    สถานะการรับสมัครผู้เข้าเรียน ({selectedCourse.sec || 'Sec 01'})
                  </span>
                  <span className="font-bold text-[#1E293B]">
                    <span className="text-[#2563EB] font-bold font-mono">{selectedCourse.enrolled}</span> / {selectedCourse.capacity} ที่นั่ง{' '}
                    <span className="text-slate-500 font-normal">
                      ({((selectedCourse.enrolled / selectedCourse.capacity) * 100).toFixed(0)}%)
                    </span>
                  </span>
                </div>

                <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      selectedCourse.remaining <= 0
                        ? 'bg-rose-500'
                        : selectedCourse.remaining <= 10
                        ? 'bg-amber-500'
                        : 'bg-[#059669]'
                    }`}
                    style={{
                      width: `${Math.min(100, (selectedCourse.enrolled / selectedCourse.capacity) * 100)}%`
                    }}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2.5 pt-0.5 text-[16px]">
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#059669]">
                      <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                      ลงทะเบียนแล้ว {selectedCourse.enrolled} คน
                    </span>
                    <span className="text-slate-300">•</span>
                    <span className="font-semibold text-slate-700">
                      {selectedCourse.remaining <= 0 ? (
                        <span className="text-rose-600 font-bold">ที่นั่งเต็มแล้ว</span>
                      ) : (
                        <span>คงเหลือว่าง <span className="text-[#2563EB] font-bold font-mono">{selectedCourse.remaining}</span> ที่นั่ง</span>
                      )}
                    </span>
                  </div>

                  {/* ปุ่มไปหน้าจัดการการลงทะเบียน */}
                  <button
                    type="button"
                    onClick={() => handleNavigateToRegistration(selectedCourse)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[15.5px] font-semibold transition-all shadow-xs hover:shadow-md cursor-pointer group shrink-0"
                    title="ไปหน้าจัดการการลงทะเบียนสำหรับหลักสูตรนี้"
                  >
                    <ClipboardCheck className="w-4 h-4" />
                    <span>ไปหน้าจัดการการลงทะเบียน</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>

              {/* Schedule and Class Info (2x2 Grid) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[17px]">
                <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start gap-3">
                  <Calendar className="w-4.5 h-4.5 text-blue-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#64748B] text-[15px] font-semibold">วันและเวลาเรียน</div>
                    <div className="font-bold text-[#1E293B] text-[17px]">
                      {selectedCourse.day} {selectedCourse.time} น.
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start gap-3">
                  <MapPin className="w-4.5 h-4.5 text-violet-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#64748B] text-[15px] font-semibold">สถานที่ / ห้องเรียน</div>
                    <div className="font-bold text-[#1E293B] text-[17px]">
                      {selectedCourse.room || 'ห้องบรรยายกลาง'}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start gap-3">
                  <User className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#64748B] text-[15px] font-semibold">อาจารย์ผู้สอน</div>
                    <div className="font-bold text-[#1E293B] text-[17px]">
                      {selectedCourse.instructorFullName || selectedCourse.instructor}
                    </div>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200 bg-white flex items-start gap-3">
                  <GraduationCap className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-[#64748B] text-[15px] font-semibold">การจัดสอบ</div>
                    <div className="font-bold text-[#1E293B] text-[17px]">
                      {selectedCourse.hasExam !== false ? 'เปิดสอบตามกำหนดการ' : 'ไม่มีการจัดสอบ'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <div className="text-[17px] text-slate-700 font-bold mb-1 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-slate-400" />
                  <span>คำอธิบายรายวิชา</span>
                </div>
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 text-[17px] leading-relaxed">
                  {selectedCourse.description || 'ไม่มีคำอธิบายเพิ่มเติมสำหรับรายวิชานี้'}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[17px]">
              <div className="flex items-center gap-2">
                <span className="text-[#64748B] font-semibold">สถานะ:</span>
                {selectedCourse.status === 'active' ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[15px] font-bold bg-[#059669] text-white">
                    เปิดหลักสูตร
                  </span>
                ) : selectedCourse.status === 'pending' ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[15px] font-bold bg-[#D97706] text-white">
                    รอดำเนินการ
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[15px] font-bold bg-[#64748B] text-white">
                    ปิดหลักสูตร
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleOpenEdit(selectedCourse);
                  }}
                  className="px-4 py-1.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-[17px] font-semibold hover:bg-slate-100 transition-all cursor-pointer shadow-2xs flex items-center gap-1.5"
                >
                  <Edit className="w-4 h-4 text-blue-600" />
                  <span>แก้ไขวิชานี้</span>
                </button>
                <button
                  type="button"
                  onClick={() => setIsDetailModalOpen(false)}
                  className="px-5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[17px] font-semibold transition-all cursor-pointer shadow-xs active:scale-[0.98]"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 4: DELETE CONFIRMATION (ยืนยันการลบรายวิชา)
          ========================================================================= */}
      {isDeleteModalOpen && selectedCourse && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 font-thai"
          onClick={() => setIsDeleteModalOpen(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-slate-200 text-[#1E293B] p-6 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 mb-3 text-rose-600">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="text-[22px] font-bold text-[#142B4A]">ยืนยันการลบรายวิชา</h3>
            </div>

            <p className="text-[17px] text-[#64748B] leading-relaxed mb-5">
              คุณแน่ใจหรือไม่ว่าต้องการลบหลักสูตร{' '}
              <span className="font-bold text-[#1E293B]">
                {selectedCourse.code} - {selectedCourse.titleTh}
              </span>{' '}
              ออกจากระบบ? การดำเนินการนี้ไม่สามารถเรียกคืนได้
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-[17px] font-semibold hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[17px] font-semibold shadow-xs active:scale-[0.98] transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-4 h-4" />
                <span>ยืนยันการลบ</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL 5: IMPORT EXCEL (นำเข้าข้อมูล Excel)
          ========================================================================= */}
      {isImportModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200 font-thai"
          onClick={() => setIsImportModalOpen(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 text-[#1E293B] p-6 animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center font-bold">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-[#142B4A]">นำเข้าข้อมูลผ่านไฟล์ Excel</h3>
                  <p className="text-[16px] text-[#64748B] mt-0.5">รองรับไฟล์ .xlsx, .xls และ .csv</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-7 text-center bg-slate-50/50 hover:bg-blue-50/20 transition-all cursor-pointer mb-4">
              <Upload className="w-9 h-9 text-slate-400 mx-auto mb-2" />
              <div className="text-[19px] font-bold text-slate-700">ลากไฟล์มาวางที่นี่ หรือคลิกเพื่อเลือกไฟล์</div>
              <div className="text-[15px] text-slate-400 mt-1">ขนาดไฟล์ไม่เกิน 15 MB (UTF-8 Encoded)</div>
            </div>

            <div className="flex items-center justify-between text-[17px] text-slate-600 mb-5 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <span className="font-semibold">ต้องการโครงสร้างไฟล์ตัวอย่าง?</span>
              <button
                type="button"
                onClick={() => showToast('ดาวน์โหลดไฟล์แม่แบบ Course_Template.xlsx สำเร็จ')}
                className="text-blue-600 hover:underline font-bold cursor-pointer"
              >
                ดาวน์โหลด Template
              </button>
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsImportModalOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 bg-white text-slate-700 text-[17px] font-semibold hover:bg-slate-50 transition-all cursor-pointer shadow-2xs"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleMockImport}
                className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[17px] font-semibold shadow-xs active:scale-[0.98] transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Upload className="w-4 h-4" />
                <span>เริ่มนำเข้าข้อมูล</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
