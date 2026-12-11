import React, { useState, useMemo } from 'react';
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
  Table as TableIcon
} from 'lucide-react';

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

// Color gradients matching the attached sample image (Rose, Orange/Amber, Teal/Emerald, Purple, Blue)
const CARD_THEMES = [
  {
    gradient: 'from-[#E11D48] via-[#BE123C] to-[#9F1239]', // Rose/Pink like Card 1 in image
    tagBg: 'bg-rose-50 text-rose-700 border-rose-200',
    accentText: 'text-rose-600',
    num: '05'
  },
  {
    gradient: 'from-[#EA580C] via-[#C2410C] to-[#9A3412]', // Orange/Amber like Card 2 in image
    tagBg: 'bg-amber-50 text-amber-700 border-amber-200',
    accentText: 'text-amber-600',
    num: '04'
  },
  {
    gradient: 'from-[#0D9488] via-[#0F766E] to-[#115E59]', // Teal/Emerald like Card 3 in image
    tagBg: 'bg-teal-50 text-teal-700 border-teal-200',
    accentText: 'text-teal-600',
    num: '03'
  },
  {
    gradient: 'from-[#7C3AED] via-[#6D28D9] to-[#5B21B6]', // Purple like Card 4 in image
    tagBg: 'bg-purple-50 text-purple-700 border-purple-200',
    accentText: 'text-purple-600',
    num: '02'
  },
  {
    gradient: 'from-[#2563EB] via-[#1D4ED8] to-[#1E40AF]', // Royal Blue
    tagBg: 'bg-blue-50 text-blue-700 border-blue-200',
    accentText: 'text-blue-600',
    num: '01'
  },
  {
    gradient: 'from-[#0284C7] via-[#0369A1] to-[#075985]', // Sky Blue
    tagBg: 'bg-sky-50 text-sky-700 border-sky-200',
    accentText: 'text-sky-600',
    num: '06'
  },
  {
    gradient: 'from-[#4F46E5] via-[#4338CA] to-[#3730A3]', // Indigo
    tagBg: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    accentText: 'text-indigo-600',
    num: '07'
  },
  {
    gradient: 'from-[#475569] via-[#334155] to-[#1E293B]', // Slate
    tagBg: 'bg-slate-100 text-slate-700 border-slate-200',
    accentText: 'text-slate-600',
    num: '08'
  }
];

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

export default function AdminCourses({ showToast: externalToast }) {
  // Master Course Data
  const [courses, setCourses] = useState(INITIAL_COURSES);

  // View Mode: 'cards' (matching the user's uploaded photo) | 'table'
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
    description: ''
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
      description: course.description || ''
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
      description: formData.description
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
          description: formData.description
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
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-[18px] font-semibold shadow-lg border border-slate-700 animate-in fade-in slide-in-from-bottom-2 duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* =========================================================================
          1. ส่วนหัวหน้า (Page Header)
          - ด้านซ้าย: "รายการหลักสูตร / รายวิชาที่เปิดสอน" และจำนวนหลักสูตร (คล้ายภาพตัวอย่าง)
          - ด้านขวา: ปุ่มนำเข้า Excel, ส่งออก Excel, + เพิ่มรายวิชา
          ========================================================================= */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-bold text-[#142B4A] tracking-tight leading-tight">
            รายการหลักสูตร
          </h1>
          <p className="text-[18px] text-[#64748B] mt-0.5">
            {filteredCourses.length} หลักสูตรที่เปิดสอนในภาคเรียนปัจจุบัน
          </p>
        </div>

        {/* Action Buttons: Excel & Add Course */}
        <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
          {/* ปุ่มสลับมุมมอง (การ์ดตามรูป / ตาราง) */}
          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-[16px] font-semibold mr-1">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-white text-blue-600 font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="มุมมองการ์ดรายการ (ตามภาพตัวอย่าง)"
            >
              <LayoutList className="w-4 h-4" />
              <span>การ์ด</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-blue-600 font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="มุมมองตาราง"
            >
              <TableIcon className="w-4 h-4" />
              <span>ตาราง</span>
            </button>
          </div>

          {/* นำเข้าข้อมูล Excel */}
          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#1E293B] text-[18px] font-medium shadow-2xs transition-colors cursor-pointer h-[42px]"
            title="นำเข้าข้อมูลรายวิชาจากไฟล์ Excel"
          >
            <Upload className="w-4 h-4 text-slate-500" />
            <span>นำเข้า Excel</span>
          </button>

          {/* ส่งออก Excel */}
          <button
            type="button"
            onClick={handleExportExcel}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#1E293B] text-[18px] font-medium shadow-2xs transition-colors cursor-pointer h-[42px]"
            title="ส่งออกข้อมูลรายวิชาเป็นไฟล์ Excel"
          >
            <Download className="w-4 h-4 text-slate-500" />
            <span>ส่งออก Excel</span>
          </button>

          {/* + เพิ่มรายวิชา (Royal Blue #2563EB) */}
          <button
            type="button"
            onClick={() => {
              setFormData(initialFormState);
              setIsAddModalOpen(true);
            }}
            className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[18px] font-semibold shadow-xs transition-all cursor-pointer h-[42px] active:scale-[0.98]"
          >
            <Plus className="w-4.5 h-4.5" />
            <span>+ เพิ่มรายวิชา</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          2. แถบข้อมูลสรุปด้านบน (Compact Summary Bar)
          ========================================================================= */}
      <div className="bg-white border border-[#E2E8F0] rounded-2xl px-4 py-2.5 shadow-2xs">
        <div className="flex flex-wrap items-center justify-between gap-y-2 gap-x-4 text-[17px]">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 text-[#2563EB] border border-blue-200/70 font-semibold text-[17px]">
              <BookOpen className="w-4 h-4 text-[#2563EB]" />
              <span>ภาคเรียนที่ 1/2568</span>
            </span>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/70 font-semibold text-[17px]">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span>ปีการศึกษา 2568</span>
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            <div className="flex items-center gap-1.5">
              <span className="text-[#64748B]">หลักสูตรทั้งหมด:</span>
              <span className="text-[20px] font-bold text-[#2563EB] font-mono leading-none">
                {stats.total}
              </span>
              <span className="text-[#64748B]">วิชา</span>
            </div>

            <span className="hidden sm:inline text-slate-300">|</span>

            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-[#059669]" />
              <span className="text-[#64748B]">เปิดหลักสูตร:</span>
              <span className="text-[20px] font-bold text-[#059669] font-mono leading-none">
                {stats.active}
              </span>
              <span className="text-[#64748B]">วิชา</span>
            </div>

            <span className="hidden sm:inline text-slate-300">|</span>

            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-slate-400" />
              <span className="text-[#64748B]">ปิดหลักสูตร / อื่นๆ:</span>
              <span className="text-[20px] font-bold text-slate-700 font-mono leading-none">
                {stats.pending + stats.inactive}
              </span>
              <span className="text-[#64748B]">วิชา</span>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          3. ส่วนค้นหาและตัวกรอง (Search & Filter Section)
          ========================================================================= */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] p-3.5 shadow-2xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-12 gap-2.5 items-center">
          {/* ช่องค้นหารหัสวิชา ชื่อวิชา หรือชื่ออาจารย์ผู้สอน */}
          <div className="lg:col-span-4 relative w-full">
            <Search className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              onKeyDown={(e) => e.key === 'Enter' && setCurrentPage(1)}
              placeholder="ค้นหารหัสวิชา, ชื่อหลักสูตร, อาจารย์..."
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] text-[#1E293B] pl-10 pr-3.5 py-2 rounded-xl border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors placeholder:text-[#64748B] h-[42px]"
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
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] font-medium text-[#1E293B] px-3 py-2 rounded-xl border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors cursor-pointer h-[42px]"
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
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] font-medium text-[#1E293B] px-3 py-2 rounded-xl border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors cursor-pointer h-[42px]"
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
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] font-medium text-[#1E293B] px-3 py-2 rounded-xl border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors cursor-pointer h-[42px]"
            >
              <option value="all">ทุกหมวดหมู่</option>
              <option value="วิชาบังคับ">วิชาบังคับ</option>
              <option value="วิชาเลือกเฉพาะ">วิชาเลือกเฉพาะ</option>
              <option value="วิชาพื้นฐาน">วิชาพื้นฐาน</option>
              <option value="วิชาพัฒนาวิชาชีพ">วิชาพัฒนาวิชาชีพ</option>
            </select>
          </div>

          {/* Dropdown สถานะ + ปุ่มค้นหา + ปุ่มล้างตัวกรอง */}
          <div className="lg:col-span-2 flex items-center gap-1.5">
            <select
              value={statusFilter}
              onChange={(e) => {
                setStatusFilter(e.target.value);
                setCurrentPage(1);
              }}
              className="flex-1 bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] font-medium text-[#1E293B] px-2.5 py-2 rounded-xl border border-[#CBD5E1] focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#2563EB] transition-colors cursor-pointer h-[42px]"
            >
              <option value="all">ทุกสถานะ</option>
              <option value="active">เปิดหลักสูตร</option>
              <option value="pending">รอดำเนินการ</option>
              <option value="inactive">ปิดหลักสูตร</option>
            </select>

            <button
              type="button"
              onClick={handleResetFilters}
              className="w-[42px] h-[42px] flex items-center justify-center rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-slate-500 hover:text-slate-800 transition-colors cursor-pointer shrink-0 shadow-2xs"
              title="ล้างตัวกรองทั้งหมด"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* =========================================================================
          4. MAIN VIEW: HORIZONTAL COURSE CARDS (ตามแบบภาพตัวอย่าง media_1794975328854_6f547691.jpg)
          ========================================================================= */}
      {viewMode === 'cards' ? (
        <div className="space-y-3.5">
          {paginatedCourses.length > 0 ? (
            paginatedCourses.map((c, idx) => {
              const theme = CARD_THEMES[idx % CARD_THEMES.length];
              const pctEnrolled = Math.min(100, Math.round((c.enrolled / c.capacity) * 100));

              return (
                <div
                  key={c.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-md transition-all duration-200 flex flex-col md:flex-row items-stretch overflow-hidden group"
                >
                  {/* Left: Colored Banner / Cover (ตามภาพตัวอย่าง มี Watermark หมายเลข และชื่อวิชาบนแบนเนอร์) */}
                  <div
                    className={`relative w-full md:w-[230px] lg:w-[250px] shrink-0 min-h-[140px] md:min-h-full bg-gradient-to-br ${theme.gradient} p-4 flex flex-col justify-between text-white overflow-hidden`}
                  >
                    {/* Watermark Big Number on bottom right (05, 04, 03, etc.) */}
                    <span className="absolute -bottom-3 -right-2 text-[75px] font-black text-white/20 select-none leading-none font-mono pointer-events-none">
                      {theme.num}
                    </span>

                    {/* Top Row on Banner: Code Badge */}
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-lg bg-black/25 backdrop-blur-xs text-[15px] font-mono font-bold text-white border border-white/20">
                        {c.code}
                      </span>
                    </div>

                    {/* Middle: Course Name in Banner */}
                    <div className="relative z-10 my-2">
                      <h4 className="text-[17px] font-bold text-white leading-snug line-clamp-2 drop-shadow-xs">
                        {c.titleTh}
                      </h4>
                      <p className="text-[13px] text-white/80 truncate mt-0.5 font-light">
                        {c.titleEn || c.category}
                      </p>
                    </div>

                    {/* Bottom: Category Tag */}
                    <div className="relative z-10">
                      <span className="inline-block px-2.5 py-0.5 rounded-md text-[13px] font-semibold bg-white/20 text-white backdrop-blur-xs">
                        {c.category}
                      </span>
                    </div>
                  </div>

                  {/* Middle: Content Section (ตามรูป: Badge สถานะ, ชื่อหลักสูตร, วันเวลา/ห้องเรียน/อาจารย์, รับ x/y คน) */}
                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3">
                    {/* Top row: Status Badge & Sec */}
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        {c.status === 'active' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[15px] font-bold bg-[#059669] text-white shadow-2xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            เปิดหลักสูตร
                          </span>
                        ) : c.status === 'pending' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[15px] font-bold bg-[#D97706] text-white shadow-2xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            รอดำเนินการ
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[15px] font-bold bg-[#64748B] text-white shadow-2xs">
                            <span className="w-1.5 h-1.5 rounded-full bg-white" />
                            ปิดหลักสูตร
                          </span>
                        )}

                        {c.hasExam !== false && (
                          <span className="text-[14px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded-md border border-purple-200">
                            เปิดสอบ
                          </span>
                        )}
                      </div>

                      {/* Admin Quick Action Icons */}
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(c)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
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

                    {/* Course Title */}
                    <div>
                      <h3
                        onClick={() => handleOpenDetail(c)}
                        className="text-[22px] font-bold text-[#142B4A] hover:text-[#2563EB] cursor-pointer transition-colors leading-snug"
                      >
                        {c.titleTh}
                      </h3>
                      {c.titleEn && (
                        <p className="text-[16px] text-[#64748B] mt-0.5">
                          {c.titleEn}
                        </p>
                      )}
                    </div>

                    {/* Metadata Row with Icons (วันเวลา, สถานที่/ห้องเรียน, อาจารย์ผู้สอน ตามแบบในรูป) */}
                    <div className="flex flex-wrap items-center gap-y-1.5 gap-x-4 text-[17px] text-slate-600">
                      {/* วันและเวลา */}
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{c.day} • {c.time} น.</span>
                      </div>

                      {/* สถานที่ / ห้องเรียน */}
                      <div className="flex items-center gap-1.5">
                        {c.room && c.room.includes('ออนไลน์') ? (
                          <>
                            <Video className="w-4 h-4 text-blue-500 shrink-0" />
                            <span className="text-blue-600 font-semibold">{c.room}</span>
                          </>
                        ) : (
                          <>
                            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                            <span>{c.room || 'ห้อง COLA 209'}</span>
                          </>
                        )}
                      </div>

                      {/* อาจารย์ผู้สอน */}
                      <div className="flex items-center gap-1.5">
                        <User className="w-4 h-4 text-slate-400 shrink-0" />
                        <span>{c.instructorFullName || c.instructor}</span>
                      </div>
                    </div>

                    {/* Bottom Row: Capacity / Progress & Details Button */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                      {/* Capacity Text & Progress (รับ 28 / 30 คน ตามภาพ) */}
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[17px]">
                          <span className="text-slate-500 font-medium">รับ</span>
                          <span className="font-bold text-[#1E293B]">
                            {c.enrolled} / {c.capacity} คน
                          </span>
                          <span className="text-slate-400 text-[15px]">({pctEnrolled}%)</span>
                          {c.remaining <= 0 ? (
                            <span className="text-[14px] font-bold text-rose-600 bg-rose-50 px-2 py-0.2 rounded border border-rose-200">
                              เต็ม
                            </span>
                          ) : (
                            <span className="text-[14px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.2 rounded border border-emerald-200">
                              ว่าง {c.remaining} ที่
                            </span>
                          )}
                        </div>

                        {/* Thin sleek bar */}
                        <div className="w-48 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              c.remaining <= 0 ? 'bg-rose-500' : 'bg-[#2563EB]'
                            }`}
                            style={{ width: `${pctEnrolled}%` }}
                          />
                        </div>
                      </div>

                      {/* Right Action: Button "ดูรายละเอียด ->" (ตามภาพตัวอย่าง ปุ่มสีน้ำเงิน Royal Blue) */}
                      <button
                        type="button"
                        onClick={() => handleOpenDetail(c)}
                        className="self-end sm:self-center px-4.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[18px] font-semibold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
                      >
                        <span>ดูรายละเอียด</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="py-16 text-center text-slate-500 bg-white rounded-2xl border border-slate-200">
              <BookOpen className="w-12 h-12 mx-auto mb-2 text-slate-300" />
              <p className="text-[22px] font-bold text-[#142B4A]">ไม่พบหลักสูตรที่ตรงกับเงื่อนไขการค้นหา</p>
              <p className="text-[18px] text-[#64748B] mt-1">ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างตัวกรอง" เพื่อเริ่มใหม่</p>
            </div>
          )}
        </div>
      ) : (
        /* MODE 2: TABLE VIEW */
        <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1250px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-slate-700 text-[19px] font-semibold">
                  <th className="py-3 px-4 whitespace-nowrap">รหัสวิชา</th>
                  <th className="py-3 px-3 min-w-[260px]">ชื่อหลักสูตร / รายวิชา</th>
                  <th className="py-3 px-3 min-w-[160px]">อาจารย์ผู้สอน</th>
                  <th className="py-3 px-3 min-w-[210px]">วัน / เวลา / ห้องเรียน</th>
                  <th className="py-3 px-3 text-center whitespace-nowrap">จำนวนที่รับ</th>
                  <th className="py-3 px-3 text-center whitespace-nowrap">ลงทะเบียน</th>
                  <th className="py-3 px-3 text-center whitespace-nowrap">คงเหลือ</th>
                  <th className="py-3 px-3 text-center whitespace-nowrap">สถานะ</th>
                  <th className="py-3 px-4 text-center whitespace-nowrap">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {paginatedCourses.map((c) => (
                  <tr key={c.id} className="bg-white hover:bg-slate-50/80 transition-colors text-[18px]">
                    <td className="py-3 px-4 whitespace-nowrap font-bold text-[#2563EB] font-mono">
                      {c.code}
                    </td>
                    <td className="py-3 px-3">
                      <div className="font-bold text-[#1E293B] leading-snug">{c.titleTh}</div>
                      <div className="text-[15px] text-[#64748B]">{c.titleEn || c.category}</div>
                    </td>
                    <td className="py-3 px-3 font-medium">{c.instructor}</td>
                    <td className="py-3 px-3">
                      <div className="font-semibold text-[#1E293B]">{c.day} {c.time} น.</div>
                      <div className="text-[15px] text-[#64748B]">{c.room}</div>
                    </td>
                    <td className="py-3 px-3 text-center font-mono">{c.capacity}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold text-[#2563EB]">{c.enrolled}</td>
                    <td className="py-3 px-3 text-center font-mono font-bold">
                      {c.remaining <= 0 ? (
                        <span className="text-rose-600">เต็ม</span>
                      ) : (
                        <span className="text-emerald-600">{c.remaining}</span>
                      )}
                    </td>
                    <td className="py-3 px-3 text-center">
                      {c.status === 'active' ? (
                        <span className="px-2.5 py-0.5 rounded-full text-[14px] font-bold bg-[#059669] text-white">
                          เปิดหลักสูตร
                        </span>
                      ) : (
                        <span className="px-2.5 py-0.5 rounded-full text-[14px] font-bold bg-slate-500 text-white">
                          ปิดหลักสูตร
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleOpenDetail(c)}
                          className="p-1 rounded text-blue-600 hover:bg-blue-50"
                          title="ดูรายละเอียด"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(c)}
                          className="p-1 rounded text-amber-600 hover:bg-amber-50"
                          title="แก้ไข"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenDelete(c)}
                          className="p-1 rounded text-rose-600 hover:bg-rose-50"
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
      <div className="bg-white rounded-2xl border border-[#E2E8F0] px-5 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-[18px] text-slate-700 font-medium shadow-2xs">
        <div>
          แสดง {filteredCourses.length > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0}–
          {Math.min(currentPage * itemsPerPage, filteredCourses.length)} จากทั้งหมด{' '}
          <span className="text-[#2563EB] font-bold">{filteredCourses.length}</span> หลักสูตร
        </div>

        {/* ปุ่มสลับหน้า */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors shadow-2xs"
            title="หน้าก่อนหน้า"
          >
            <ChevronLeft className="w-4.5 h-4.5" />
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              type="button"
              onClick={() => setCurrentPage(pageNum)}
              className={`min-w-[34px] h-8 px-2.5 rounded-lg font-semibold text-[18px] transition-all cursor-pointer ${
                currentPage === pageNum
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
              }`}
            >
              {pageNum}
            </button>
          ))}

          <button
            type="button"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages}
            className="p-1.5 rounded-lg border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors shadow-2xs"
            title="หน้าถัดไป"
          >
            <ChevronRight className="w-4.5 h-4.5" />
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
              <div className="p-4 rounded-xl bg-slate-50/60 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between text-[17px]">
                  <span className="text-slate-700 font-semibold flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-[#2563EB]" />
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

                <div className="flex items-center justify-between text-[16px]">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#059669]">
                    <CheckCircle2 className="w-4 h-4 text-[#059669]" />
                    ลงทะเบียนแล้ว {selectedCourse.enrolled} คน
                  </span>
                  <span className="font-semibold text-slate-700">
                    {selectedCourse.remaining <= 0 ? (
                      <span className="text-rose-600 font-bold">ที่นั่งเต็มแล้ว</span>
                    ) : (
                      <span>คงเหลือว่าง <span className="text-[#2563EB] font-bold font-mono">{selectedCourse.remaining}</span> ที่นั่ง</span>
                    )}
                  </span>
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
