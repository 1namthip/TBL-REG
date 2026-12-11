import React, { useState, useEffect, useMemo } from 'react';
import SharedRegStatusExcelImportModal from './SharedRegStatusExcelImportModal';
import UploadedExcelFilesModal from './UploadedExcelFilesModal';
import AdminRibbonHeader from './AdminRibbonHeader';
import AdminFolderCard from './AdminFolderCard';
import TblLoadingSpinner from './TblLoadingSpinner';
import {
  Search,
  Filter,
  FileSpreadsheet,
  FolderOpen,
  Upload,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  Clock,
  Hourglass,
  Calendar,
  Users,
  Award,
  FileText,
  Check,
  X,
  Printer,
  Download,
  RotateCcw,
  BookOpen,
  Edit3,
  Layers,
  Sparkles,
  TrendingUp,
  AlertCircle,
  GraduationCap,
  Loader2,
  Building2,
  MapPin,
  RefreshCw,
  UserCheck,
  XCircle,
  Plus,
  Settings,
  Tag,
  ShieldCheck,
  Info,
  CheckSquare,
  AlertTriangle,
  ToggleLeft,
  ToggleRight,
  HelpCircle,
  Sliders,
  SlidersHorizontal
} from 'lucide-react';

// =========================================================================
// 1. Status Colors Palette & Icon Presets (Enterprise System Design)
// =========================================================================
const STATUS_COLORS = {
  green: {
    key: 'green',
    name: 'เขียว (สำเร็จ/ผ่านเกณฑ์)',
    badgeBg: 'bg-[#ECFDF5]',
    badgeText: 'text-[#16A34A]',
    badgeBorder: 'border-[#A7F3D0]',
    dot: 'bg-[#16A34A]',
    chipBg: 'bg-emerald-500'
  },
  blue: {
    key: 'blue',
    name: 'น้ำเงิน (กำลังดำเนินการ)',
    badgeBg: 'bg-[#EFF6FF]',
    badgeText: 'text-[#2563EB]',
    badgeBorder: 'border-[#BFDBFE]',
    dot: 'bg-[#2563EB]',
    chipBg: 'bg-blue-500'
  },
  amber: {
    key: 'amber',
    name: 'ส้ม/อำพัน (รอประเมิน)',
    badgeBg: 'bg-[#FFFBEB]',
    badgeText: 'text-[#D97706]',
    badgeBorder: 'border-[#FDE68A]',
    dot: 'bg-[#D97706]',
    chipBg: 'bg-amber-500'
  },
  rose: {
    key: 'rose',
    name: 'แดง (ไม่ผ่านเกณฑ์/ตก)',
    badgeBg: 'bg-[#FEF2F2]',
    badgeText: 'text-[#DC2626]',
    badgeBorder: 'border-[#FECACA]',
    dot: 'bg-[#DC2626]',
    chipBg: 'bg-rose-500'
  },
  purple: {
    key: 'purple',
    name: 'ม่วง (หมดอายุ/พิเศษ)',
    badgeBg: 'bg-[#FAF5FF]',
    badgeText: 'text-[#9333EA]',
    badgeBorder: 'border-[#E9D5FF]',
    dot: 'bg-[#9333EA]',
    chipBg: 'bg-purple-500'
  },
  slate: {
    key: 'slate',
    name: 'เทา (ยังไม่เริ่มอบรม/ระงับ)',
    badgeBg: 'bg-[#F8FAFC]',
    badgeText: 'text-[#64748B]',
    badgeBorder: 'border-[#CBD5E1]',
    dot: 'bg-[#64748B]',
    chipBg: 'bg-slate-400'
  }
};

const STATUS_ICONS = [
  { name: 'CheckCircle2', label: 'ติ๊กถูก (CheckCircle2)' },
  { name: 'Clock', label: 'นาฬิกา (Clock)' },
  { name: 'Hourglass', label: 'นาฬิกาทราย (Hourglass)' },
  { name: 'Calendar', label: 'ปฏิทิน (Calendar)' },
  { name: 'XCircle', label: 'กากบาท (XCircle)' },
  { name: 'AlertCircle', label: 'เครื่องหมายตกใจ (AlertCircle)' },
  { name: 'Award', label: 'เหรียญรางวัล (Award)' },
  { name: 'GraduationCap', label: 'หมวกปริญญา (GraduationCap)' },
  { name: 'HelpCircle', label: 'เครื่องหมายคำถาม (HelpCircle)' }
];

const COURSE_STATUS_PRESETS = [
  {
    key: 'completed',
    label: 'เรียนสำเร็จ',
    colorKey: 'green',
    iconName: 'CheckCircle2',
    description: 'เข้าร่วมการอบรมครบถ้วนและผ่านเกณฑ์การประเมิน'
  },
  {
    key: 'in_progress',
    label: 'กำลังอบรม',
    colorKey: 'blue',
    iconName: 'Clock',
    description: 'อยู่ระหว่างเข้ารับการฝึกอบรมตามหลักสูตร'
  },
  {
    key: 'not_started',
    label: 'ยังไม่เรียน',
    colorKey: 'slate',
    iconName: 'Calendar',
    description: 'ลงทะเบียนหลักสูตรแล้ว แต่ยังไม่เริ่มเรียน'
  },
  {
    key: 'failed',
    label: 'ไม่ผ่านเกณฑ์',
    colorKey: 'rose',
    iconName: 'XCircle',
    description: 'ผลการทดสอบไม่ถึงเกณฑ์มาตรฐานที่กำหนด'
  }
];

// Helper to render icon by name dynamically
const renderStatusIcon = (iconName, className = 'w-4 h-4') => {
  switch (iconName) {
    case 'CheckCircle2':
      return <CheckCircle2 className={className} />;
    case 'Clock':
      return <Clock className={className} />;
    case 'Hourglass':
      return <Hourglass className={className} />;
    case 'Calendar':
      return <Calendar className={className} />;
    case 'XCircle':
      return <XCircle className={className} />;
    case 'AlertCircle':
      return <AlertCircle className={className} />;
    case 'Award':
      return <Award className={className} />;
    case 'GraduationCap':
      return <GraduationCap className={className} />;
    case 'HelpCircle':
      return <HelpCircle className={className} />;
    default:
      return <CheckCircle2 className={className} />;
  }
};

// =========================================================================
// 2. Default System Data (Statuses, Courses, Training Records)
// =========================================================================
const DEFAULT_STATUSES = [
  {
    id: 'completed',
    key: 'completed',
    label: 'อบรมสำเร็จ',
    description: 'พนักงานเข้าร่วมการอบรมครบถ้วนและผ่านเกณฑ์การประเมิน',
    colorKey: 'green',
    iconName: 'CheckCircle2',
    isActive: true,
    isSystem: true
  },
  {
    id: 'in_progress',
    key: 'in_progress',
    label: 'กำลังอบรม',
    description: 'อยู่ระหว่างเข้ารับการฝึกอบรมตามหลักสูตร',
    colorKey: 'blue',
    iconName: 'Clock',
    isActive: true,
    isSystem: true
  },
  {
    id: 'evaluating',
    key: 'evaluating',
    label: 'รอประเมิน',
    description: 'อบรมครบชั่วโมงแล้ว อยู่ระหว่างรอการประเมินผลคะแนน',
    colorKey: 'amber',
    iconName: 'Hourglass',
    isActive: true,
    isSystem: true
  },
  {
    id: 'not_started',
    key: 'not_started',
    label: 'ยังไม่เริ่มอบรม',
    description: 'ลงทะเบียนหลักสูตรแล้ว แต่ยังไม่ถึงกำหนดวันเริ่มเรียน',
    colorKey: 'slate',
    iconName: 'Calendar',
    isActive: true,
    isSystem: false
  },
  {
    id: 'failed',
    key: 'failed',
    label: 'ไม่ผ่านเกณฑ์',
    description: 'คะแนนการทดสอบไม่ถึงเกณฑ์มาตรฐานที่กำหนด',
    colorKey: 'rose',
    iconName: 'XCircle',
    isActive: true,
    isSystem: false
  },
  {
    id: 'expired',
    key: 'expired',
    label: 'หมดอายุ',
    description: 'ระยะเวลารับรองการอบรมครบกำหนด ต้องเข้ารับการอบรมซ้ำ',
    colorKey: 'purple',
    iconName: 'AlertCircle',
    isActive: true,
    isSystem: false
  }
];

const DEFAULT_COURSES = [
  {
    id: 'TRN-101',
    code: 'TRN-101',
    name: 'การใช้งานเครื่องมือเบื้องต้น เพื่อการทำงาน',
    description: 'การฝึกทักษะการใช้งานอุปกรณ์และระบบปฏิบัติการดิจิทัลสำหรับพนักงานใหม่',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    totalHours: 18,
    passScore: 80,
    isActive: true
  },
  {
    id: 'TRN-102',
    code: 'TRN-102',
    name: 'การเลือกข้อมูลในระบบ TBL สำหรับผู้ใช้งาน',
    description: 'การสืบค้น จัดหมวดหมู่ และนำเข้าข้อมูลการปฏิบัติงานในระบบ TBL',
    department: 'ฝ่ายพัฒนาระบบข้อมูล',
    totalHours: 15,
    passScore: 80,
    isActive: true
  },
  {
    id: 'TRN-103',
    code: 'TRN-103',
    name: 'การใช้โปรแกรมเบื้องต้น',
    description: 'การใช้งานซอฟต์แวร์สนับสนุนงานพัสดุและคลังสินค้า',
    department: 'ฝ่ายการเงินและพัสดุ',
    totalHours: 16,
    passScore: 80,
    isActive: true
  },
  {
    id: 'TRN-104',
    code: 'TRN-104',
    name: 'การพัฒนาทักษะการบริหารจัดการ',
    description: 'ทักษะภาวะผู้นำ การมอบหมายงาน และการบริหารทีมงานโลจิสติกส์',
    department: 'ฝ่ายบริหารงานบุคคล',
    totalHours: 24,
    passScore: 80,
    isActive: true
  },
  {
    id: 'TRN-105',
    code: 'TRN-105',
    name: 'การใช้งานเครื่องมือในงานบริการ',
    description: 'มาตรฐานการบริการลูกค้าสัมพันธ์และการแก้ไขปัญหาเฉพาะหน้า',
    department: 'ฝ่ายลูกค้าสัมพันธ์และการบริการ',
    totalHours: 20,
    passScore: 85,
    isActive: true
  },
  {
    id: 'TRN-106',
    code: 'TRN-106',
    name: 'โครงการสร้างข้อมูลและวิเคราะห์ด้วยเทคโนโลยี',
    description: 'การวิเคราะห์เชิงปริมาณและการทำ Dashboard ติดตามตัวชี้วัด',
    department: 'ฝ่ายวางแผนและกลยุทธ์',
    totalHours: 20,
    passScore: 80,
    isActive: true
  },
  {
    id: 'TRN-107',
    code: 'TRN-107',
    name: 'การจัดการศูนย์ข้อมูลและความปลอดภัย',
    description: 'กฎความปลอดภัย OHS และการควบคุมการจัดเก็บข้อมูลในศูนย์ปฏิบัติการ',
    department: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    totalHours: 16,
    passScore: 80,
    isActive: true
  },
  {
    id: 'TRN-108',
    code: 'TRN-108',
    name: 'ความรู้ด้านกฎหมายและจริยธรรม สำหรับพนักงาน',
    description: 'ข้อบังคับทางกฎหมายขนส่ง ความปลอดภัย และจรรยาบรรณพนักงาน TBL',
    department: 'ฝ่ายนิติการและธรรมาภิบาล',
    totalHours: 12,
    passScore: 80,
    isActive: true
  }
];

const REGIONAL_OPTIONS = [
  'ภาคกลาง (DC วังน้อย)',
  'สำนักงานใหญ่',
  'ภาคเหนือ',
  'ภาคตะวันออกเฉียงเหนือ',
  'ภาคใต้'
];

const INITIAL_TRAINING_DATA = [
  {
    id: 1,
    empId: 'EMP002',
    name: 'ผู้ใช้ระบบ1',
    initial: 'ผ1',
    regional: 'สำนักงานใหญ่',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'การใช้งานเครื่องมือเบื้องต้น เพื่อการทำงาน',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-101',
    startDate: '5 พ.ย. 2569',
    rawStartDate: '2026-11-05',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 18,
    totalHours: 18,
    instructor: 'ดร.สมเกียรติ สิทธิการ',
    location: 'ห้องอบรม IT Lab 2',
    gradeScore: 92
  },
  {
    id: 2,
    empId: 'EMP003',
    name: 'ผู้ใช้ระบบ2',
    initial: 'ผ2',
    regional: 'สำนักงานใหญ่',
    dept: 'ฝ่ายพัฒนาระบบข้อมูล',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'การเลือกข้อมูลในระบบ TBL สำหรับผู้ใช้งาน',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-102',
    startDate: '4 พ.ย. 2569',
    rawStartDate: '2026-11-04',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 15,
    totalHours: 15,
    instructor: 'อ.เกรียงศักดิ์ นำเจริญ',
    location: 'ห้องอบรม Online Room A',
    gradeScore: 88
  },
  {
    id: 3,
    empId: 'EMP004',
    name: 'ผู้ใช้ระบบ3',
    initial: 'ผ3',
    regional: 'ภาคกลาง (DC วังน้อย)',
    dept: 'ฝ่ายการเงินและพัสดุ',
    branch: 'ศูนย์กระจายสินค้าวังน้อย',
    courseName: 'การใช้โปรแกรมเบื้องต้น',
    courseBatch: 'รุ่นที่ 2/2569',
    courseCode: 'TRN-103',
    startDate: '4 พ.ย. 2569',
    rawStartDate: '2026-11-04',
    progress: 75,
    status: 'in_progress',
    statusLabel: 'กำลังอบรม',
    hoursCompleted: 12,
    totalHours: 16,
    instructor: 'อ.พรทิพย์ สถิตคุณ',
    location: 'ห้องปฏิบัติการคอมพิวเตอร์ 3',
    gradeScore: null
  },
  {
    id: 4,
    empId: 'EMP006',
    name: 'ผู้ใช้ระบบ5',
    initial: 'ผ5',
    regional: 'สำนักงานใหญ่',
    dept: 'ฝ่ายบริหารงานบุคคล',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'การพัฒนาทักษะการบริหารจัดการ',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-104',
    startDate: '3 พ.ย. 2569',
    rawStartDate: '2026-11-03',
    progress: 100,
    status: 'evaluating',
    statusLabel: 'รอประเมิน',
    hoursCompleted: 24,
    totalHours: 24,
    instructor: 'ผศ.ดร.วิโรจน์ แสงประทีป',
    location: 'ห้องประชุมใหญ่ TBL Hall',
    gradeScore: null
  },
  {
    id: 5,
    empId: 'EMP007',
    name: 'ผู้ใช้ระบบ6',
    initial: 'ผ6',
    regional: 'ภาคใต้',
    dept: 'ฝ่ายลูกค้าสัมพันธ์และการบริการ',
    branch: 'ศูนย์บริการบางนา',
    courseName: 'การใช้งานเครื่องมือในงานบริการ',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-105',
    startDate: '3 พ.ย. 2569',
    rawStartDate: '2026-11-03',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 20,
    totalHours: 20,
    instructor: 'อ.นภาภรณ์ ชัยชนะ',
    location: 'ห้องสัมมนา Service Center',
    gradeScore: 95
  },
  {
    id: 6,
    empId: 'EMP008',
    name: 'ผู้ใช้ระบบ7',
    initial: 'ผ7',
    regional: 'ภาคเหนือ',
    dept: 'ฝ่ายวางแผนและกลยุทธ์',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'โครงการสร้างข้อมูลและวิเคราะห์ด้วยเทคโนโลยี',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-106',
    startDate: '2 พ.ย. 2569',
    rawStartDate: '2026-11-02',
    progress: 50,
    status: 'in_progress',
    statusLabel: 'กำลังอบรม',
    hoursCompleted: 10,
    totalHours: 20,
    instructor: 'ดร.ชาญชัย รัตนชัย',
    location: 'ห้อง Data Studio 1',
    gradeScore: null
  },
  {
    id: 7,
    empId: 'EMP001',
    name: 'ผู้ใช้ระบบ1',
    initial: 'ผ1',
    regional: 'ภาคกลาง (DC วังน้อย)',
    dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    branch: 'ศูนย์ขนส่งและกระจายสินค้า',
    courseName: 'การจัดการศูนย์ข้อมูลและความปลอดภัย',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-107',
    startDate: '2 พ.ย. 2569',
    rawStartDate: '2026-11-02',
    progress: 25,
    status: 'in_progress',
    statusLabel: 'กำลังอบรม',
    hoursCompleted: 4,
    totalHours: 16,
    instructor: 'อ.ชัยรัตน์ มั่นคง',
    location: 'ห้อง Safety Training Center',
    gradeScore: null
  },
  {
    id: 8,
    empId: 'EMP005',
    name: 'ผู้ใช้ระบบ5',
    initial: 'ผ5',
    regional: 'สำนักงานใหญ่',
    dept: 'ฝ่ายนิติการและธรรมาภิบาล',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'ความรู้ด้านกฎหมายและจริยธรรม สำหรับพนักงาน',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-108',
    startDate: '1 พ.ย. 2569',
    rawStartDate: '2026-11-01',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 12,
    totalHours: 12,
    instructor: 'ทนายสุรศักดิ์ บูรณพงศ์',
    location: 'ห้องประชุม Legal Room',
    gradeScore: 90
  }
];

export default function AdminTrainingStatus({ showToast }) {
  // -------------------------------------------------------------
  // 1. Data States & Centralized Data Sources (LocalStorage Sync)
  // -------------------------------------------------------------
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_training_records');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not read training records from localStorage', e);
    }
    return INITIAL_TRAINING_DATA;
  });

  const [statuses, setStatuses] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_training_statuses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not read statuses from localStorage', e);
    }
    return DEFAULT_STATUSES;
  });

  const [courses, setCourses] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_training_courses');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {
      console.warn('Could not read courses from localStorage', e);
    }
    return DEFAULT_COURSES;
  });

  // Sync to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('tbl_training_records', JSON.stringify(data));
    } catch (e) {
      console.warn('Failed to save records', e);
    }
  }, [data]);

  useEffect(() => {
    try {
      localStorage.setItem('tbl_training_statuses', JSON.stringify(statuses));
    } catch (e) {
      console.warn('Failed to save statuses', e);
    }
  }, [statuses]);

  useEffect(() => {
    try {
      localStorage.setItem('tbl_training_courses', JSON.stringify(courses));
    } catch (e) {
      console.warn('Failed to save courses', e);
    }
  }, [courses]);

  const [isLoading, setIsLoading] = useState(false);

  // -------------------------------------------------------------
  // 2. Filter States
  // -------------------------------------------------------------
  const [searchQuery, setSearchQuery] = useState('');
  const [regionalFilter, setRegionalFilter] = useState('all');
  const [deptFilter, setDeptFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeKpiFilter, setActiveKpiFilter] = useState('all');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // -------------------------------------------------------------
  // 3. Sorting & Pagination States
  // -------------------------------------------------------------
  const [sortField, setSortField] = useState('empId');
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10); // 10, 20, 50

  // -------------------------------------------------------------
  // 4. Modals States
  // -------------------------------------------------------------
  const [selectedItem, setSelectedItem] = useState(null); // Detail modal
  const [highlightedRowId, setHighlightedRowId] = useState(1); // Floating row highlight
  const [editItem, setEditItem] = useState(null); // Quick Edit progress modal
  const [editProgress, setEditProgress] = useState(100);
  const [editStatus, setEditStatus] = useState('completed');
  const [editCourseName, setEditCourseName] = useState('');
  const [editHours, setEditHours] = useState(18);
  const [editGradeScore, setEditGradeScore] = useState('');

  // Management Modal (Section 4)
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [manageTab, setManageTab] = useState('statuses'); // 'statuses' | 'courses'
  const [editingStatusTarget, setEditingStatusTarget] = useState(null);
  const [editingCourseTarget, setEditingCourseTarget] = useState(null);

  // New Course Status Modal (Section 2 - Linked Employee + Course + Status)
  const [isNewStatusModalOpen, setIsNewStatusModalOpen] = useState(false);
  const [newStatusForm, setNewStatusForm] = useState({
    selectedEmployee: null,
    selectedCourse: null,
    selectedStatuses: []
  });
  const [newStatusError, setNewStatusError] = useState('');
  const [isSavingNewStatus, setIsSavingNewStatus] = useState(false);

  // Real Employee & Course Directory from Backend API
  const [employeesDirectory, setEmployeesDirectory] = useState([]);
  const [backendCourseCatalog, setBackendCourseCatalog] = useState([]);
  const [isLoadingModalRefs, setIsLoadingModalRefs] = useState(false);

  // Autocomplete & Searchable Dropdown States for Modal
  const [empSearchQuery, setEmpSearchQuery] = useState('');
  const [isEmpDropdownOpen, setIsEmpDropdownOpen] = useState(false);
  const [courseSearchQuery, setCourseSearchQuery] = useState('');
  const [isCourseDropdownOpen, setIsCourseDropdownOpen] = useState(false);

  // New Course Modal (Section 3)
  const [isNewCourseModalOpen, setIsNewCourseModalOpen] = useState(false);
  const [newCourseForm, setNewCourseForm] = useState({
    code: '',
    name: '',
    description: '',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    totalHours: 16,
    passScore: 80,
    isActive: true
  });

  // Dashboard & Overview Modals (Section 1 & 2)
  const [isUnstudiedCoursesModalOpen, setIsUnstudiedCoursesModalOpen] = useState(false);
  const [isHoursModalOpen, setIsHoursModalOpen] = useState(false);

  // Shared Excel Import Modal (Single Shared Template with AdminRegistration)
  const [isSharedImportModalOpen, setIsSharedImportModalOpen] = useState(false);
  const [isUploadedFilesOpen, setIsUploadedFilesOpen] = useState(false);
  const [uploadedFilesCount, setUploadedFilesCount] = useState(0);
  const [isDownloadingSharedTemplate, setIsDownloadingSharedTemplate] = useState(false);

  const fetchUploadedFilesCount = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/import-files?scope=training_status');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && typeof json.total === 'number') {
        setUploadedFilesCount(json.total);
      }
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    fetchUploadedFilesCount();
  }, []);

  const handleDownloadSharedTemplate = async () => {
    if (isDownloadingSharedTemplate) return;
    setIsDownloadingSharedTemplate(true);
    try {
      const response = await fetch('http://localhost:5000/api/shared-import/template');
      if (!response.ok) throw new Error('ไม่สามารถดาวน์โหลดไฟล์ Template กลางได้');
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'TBL_REG_Shared_Registration_Status_Template.xlsx');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (showToast) {
        showToast('ดาวน์โหลดไฟล์ Template กลาง (TBL_REG_Shared_Registration_Status_Template.xlsx) เรียบร้อยแล้ว');
      }
    } catch (err) {
      if (showToast) showToast(err.message || 'ดาวน์โหลด Template ไม่สำเร็จ');
    } finally {
      setIsDownloadingSharedTemplate(false);
    }
  };

  const handleSharedImportSuccess = (updatedTrainings) => {
    if (Array.isArray(updatedTrainings)) {
      const enriched = updatedTrainings.map((item) => ({
        ...item,
        regional: item.regional || resolveRegional(item)
      }));
      setData(enriched);
    } else {
      fetchTrainings();
    }
    fetchUploadedFilesCount();
    setCurrentPage(1);
  };

  // -------------------------------------------------------------
  // 5. Centralized Lookups & Derived States
  // -------------------------------------------------------------
  // Active statuses and courses for filters and pickers
  const activeStatuses = useMemo(() => {
    return statuses.filter((s) => s.isActive);
  }, [statuses]);

  const activeCourses = useMemo(() => {
    return courses.filter((c) => c.isActive);
  }, [courses]);

  // Helper to resolve regional label safely even if API record only has branch
  const resolveRegional = (item) => {
    if (item.regional) return item.regional;
    const fallback = INITIAL_TRAINING_DATA.find((d) => d.id === item.id || d.empId === item.empId);
    if (fallback?.regional) return fallback.regional;
    const br = item.branch || '';
    if (br.includes('สำนักงานใหญ่')) return 'สำนักงานใหญ่';
    if (br.includes('วังน้อย') || br.includes('กระจายสินค้า') || br.includes('บางนา')) return 'ภาคกลาง (DC วังน้อย)';
    if (br.includes('เหนือ')) return 'ภาคเหนือ';
    if (br.includes('อีสาน') || br.includes('ตะวันออกเฉียงเหนือ')) return 'ภาคตะวันออกเฉียงเหนือ';
    if (br.includes('ใต้')) return 'ภาคใต้';
    return '';
  };

  // Shared Real-time Filtered Dataset (AND logic across all active filters)
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // 1. Status Filter Sync
      const activeFilter = statusFilter !== 'all' ? statusFilter : activeKpiFilter;
      if (activeFilter !== 'all' && item.status !== activeFilter) {
        return false;
      }

      // 2. Search Text (รหัสพนักงาน, ชื่อพนักงาน, หลักสูตร, รหัสวิชา, หน่วยงาน, ภูมิภาค)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const itemRegional = resolveRegional(item).toLowerCase();
        const matchEmpId = item.empId?.toLowerCase().includes(q);
        const matchName = item.name?.toLowerCase().includes(q);
        const matchCourse = item.courseName?.toLowerCase().includes(q);
        const matchCourseCode = item.courseCode?.toLowerCase().includes(q);
        const matchDept = item.dept?.toLowerCase().includes(q);
        const matchRegional = itemRegional.includes(q) || item.branch?.toLowerCase().includes(q);
        if (!matchEmpId && !matchName && !matchCourse && !matchCourseCode && !matchDept && !matchRegional) {
          return false;
        }
      }

      // 3. Regional Filter
      if (regionalFilter !== 'all') {
        const itemRegional = resolveRegional(item);
        if (itemRegional !== regionalFilter && !item.branch?.includes(regionalFilter)) {
          return false;
        }
      }

      // 4. Dept Filter (Advanced Filter)
      if (deptFilter !== 'all' && item.dept !== deptFilter) {
        return false;
      }

      // 5. Course Filter
      if (courseFilter !== 'all' && item.courseName !== courseFilter && item.courseCode !== courseFilter) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      let aVal = a[sortField] || '';
      let bVal = b[sortField] || '';
      if (typeof aVal === 'string') {
        return sortOrder === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
      }
      return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
    });
  }, [data, activeKpiFilter, statusFilter, searchQuery, regionalFilter, deptFilter, courseFilter, sortField, sortOrder]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
    regionalFilter !== 'all' ||
    deptFilter !== 'all' ||
    courseFilter !== 'all' ||
    statusFilter !== 'all' ||
    activeKpiFilter !== 'all'
  );

  const activeAdvancedCount = (deptFilter !== 'all' ? 1 : 0) + (statusFilter !== 'all' ? 1 : 0);

  // Dashboard Real-time Derived Metrics (strictly calculated from filteredData)
  const totalUniqueEmployees = useMemo(() => {
    const set = new Set(filteredData.map((d) => d.empId).filter(Boolean));
    return set.size;
  }, [filteredData]);

  const allUniqueEmployees = useMemo(() => {
    const set = new Set(data.map((d) => d.empId).filter(Boolean));
    return set.size;
  }, [data]);

  const totalLearningHours = useMemo(() => {
    return filteredData.reduce((sum, item) => sum + (Number(item.hoursCompleted) || 0), 0);
  }, [filteredData]);

  const totalTargetHours = useMemo(() => {
    return filteredData.reduce((sum, item) => sum + (Number(item.totalHours) || 0), 0);
  }, [filteredData]);

  // Scoped courses based on current courseFilter (if selected)
  const scopedCourses = useMemo(() => {
    if (courseFilter === 'all') return activeCourses;
    return activeCourses.filter((c) => c.name === courseFilter || c.code === courseFilter);
  }, [activeCourses, courseFilter]);

  // Courses in current filter scope that have no enrolled employees in filteredData
  const unstudiedCourses = useMemo(() => {
    return scopedCourses.filter((c) => {
      const isEnrolled = filteredData.some((d) => {
        if (d.courseCode && d.courseCode.toUpperCase() === c.code.toUpperCase()) return true;
        if (d.courseName && (d.courseName.includes(c.name) || c.name.includes(d.courseName))) return true;
        return false;
      });
      return !isEnrolled;
    });
  }, [scopedCourses, filteredData]);

  // Hours breakdown by Department for hours modal (synced with filteredData)
  const hoursByDept = useMemo(() => {
    const map = {};
    filteredData.forEach((item) => {
      const dept = item.dept || 'ไม่ระบุฝ่าย';
      if (!map[dept]) {
        map[dept] = { dept, completedHours: 0, targetHours: 0, employees: new Set() };
      }
      map[dept].completedHours += Number(item.hoursCompleted) || 0;
      map[dept].targetHours += Number(item.totalHours) || 0;
      if (item.empId) map[dept].employees.add(item.empId);
    });
    return Object.values(map).map((entry) => ({
      ...entry,
      employeeCount: entry.employees.size
    }));
  }, [filteredData]);

  // Employee usage counts for each status (for admin settings modal)
  const statusEmployeeCounts = useMemo(() => {
    const map = {};
    data.forEach((item) => {
      map[item.status] = (map[item.status] || 0) + 1;
    });
    return map;
  }, [data]);

  // Employee enrolled counts for each course (for admin settings modal)
  const courseEmployeeCounts = useMemo(() => {
    const map = {};
    data.forEach((item) => {
      if (item.courseName) map[item.courseName] = (map[item.courseName] || 0) + 1;
      if (item.courseCode) map[item.courseCode] = (map[item.courseCode] || 0) + 1;
    });
    return map;
  }, [data]);

  // Lookup helper for any status key
  const getStatusDef = (key) => {
    const found = statuses.find((s) => s.key === key || s.id === key);
    if (found) {
      const col = STATUS_COLORS[found.colorKey] || STATUS_COLORS.blue;
      return {
        ...found,
        ...col
      };
    }
    return {
      id: key,
      key,
      label: key === 'completed' ? 'อบรมสำเร็จ' : key === 'in_progress' ? 'กำลังอบรม' : key === 'evaluating' ? 'รอประเมิน' : key,
      description: '',
      colorKey: 'blue',
      iconName: 'Clock',
      isActive: true,
      ...STATUS_COLORS.blue
    };
  };

  // Lookup helper for any course
  const getCourseDef = (courseIdentifier) => {
    return courses.find((c) => c.name === courseIdentifier || c.code === courseIdentifier || c.id === courseIdentifier);
  };

  // Departments for dropdown
  const deptOptions = useMemo(() => {
    const fromData = data.map((d) => d.dept);
    const fromCourses = courses.map((c) => c.department);
    return Array.from(new Set([...fromData, ...fromCourses].filter(Boolean)));
  }, [data, courses]);

  // -------------------------------------------------------------
  // 6. Real API Fetching (always loads full dataset for instant real-time filtering)
  // -------------------------------------------------------------
  const fetchTrainings = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('http://localhost:5000/api/trainings');
      if (!res.ok) throw new Error('API fetch error');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        const enriched = json.data.map((item) => ({
          ...item,
          regional: item.regional || resolveRegional(item)
        }));
        setData(enriched);
      }
    } catch (e) {
      console.warn('Backend API not reachable, using current stored enterprise dataset:', e);
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch real employees & courses from backend API
  const fetchEmployeesAndCourses = async () => {
    setIsLoadingModalRefs(true);
    try {
      const [empRes, courseRes] = await Promise.all([
        fetch('http://localhost:5000/api/employees'),
        fetch('http://localhost:5000/api/courses')
      ]);
      if (empRes.ok) {
        const empJson = await empRes.json();
        if (empJson.success && Array.isArray(empJson.data)) {
          setEmployeesDirectory(empJson.data);
        }
      }
      if (courseRes.ok) {
        const courseJson = await courseRes.json();
        if (courseJson.success && Array.isArray(courseJson.data)) {
          setBackendCourseCatalog(courseJson.data);
        }
      }
    } catch (e) {
      console.warn('Could not load employees/courses from API, deriving from live state:', e);
    } finally {
      setIsLoadingModalRefs(false);
    }
  };

  useEffect(() => {
    fetchTrainings();
    fetchEmployeesAndCourses();
  }, []);

  // Combined real employee list (from /api/employees merged with any employees in live table data)
  const availableEmployees = useMemo(() => {
    const map = new Map();
    employeesDirectory.forEach((emp) => {
      const key = String(emp.empId || '').trim().toUpperCase();
      if (key) map.set(key, emp);
    });
    data.forEach((row) => {
      const key = String(row.empId || '').trim().toUpperCase();
      if (key && !map.has(key)) {
        map.set(key, {
          empId: row.empId,
          name: row.name,
          initial: row.initial || row.name?.slice(0, 2) || 'พ',
          dept: row.dept || 'ฝ่ายปฏิบัติการ',
          branch: row.branch || 'สำนักงานใหญ่ TBL',
          regional: resolveRegional(row)
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.empId.localeCompare(b.empId));
  }, [employeesDirectory, data]);

  // Filtered employees for Autocomplete Dropdown
  const filteredEmployeesForModal = useMemo(() => {
    const q = empSearchQuery.trim().toLowerCase();
    if (!q) return availableEmployees;
    return availableEmployees.filter(
      (emp) =>
        emp.empId?.toLowerCase().includes(q) ||
        emp.name?.toLowerCase().includes(q) ||
        emp.dept?.toLowerCase().includes(q) ||
        emp.regional?.toLowerCase().includes(q)
    );
  }, [availableEmployees, empSearchQuery]);

  // Combined real course catalog (from /api/courses merged with activeCourses in system)
  const availableCoursesForModal = useMemo(() => {
    const map = new Map();
    backendCourseCatalog.forEach((c) => {
      const key = String(c.code || '').trim().toUpperCase();
      if (key && c.name) map.set(key, c);
    });
    activeCourses.forEach((c) => {
      const key = String(c.code || '').trim().toUpperCase();
      if (key && c.name && !map.has(key)) {
        map.set(key, {
          id: key,
          code: key,
          name: c.name,
          department: c.department || 'ฝ่ายพัฒนาบุคลากร',
          totalHours: Number(c.totalHours) || 16,
          isActive: true
        });
      }
    });
    return Array.from(map.values()).sort((a, b) => a.code.localeCompare(b.code));
  }, [backendCourseCatalog, activeCourses]);

  // Filtered courses for Searchable Dropdown (search by code or course name)
  const filteredCoursesForModal = useMemo(() => {
    const q = courseSearchQuery.trim().toLowerCase();
    if (!q) return availableCoursesForModal;
    return availableCoursesForModal.filter(
      (c) =>
        c.code?.toLowerCase().includes(q) ||
        c.name?.toLowerCase().includes(q) ||
        c.department?.toLowerCase().includes(q)
    );
  }, [availableCoursesForModal, courseSearchQuery]);

  // Helper: check if selected employee already has a record for a given course
  const isEmployeeCourseDuplicate = (empId, courseCode, courseName) => {
    if (!empId || (!courseCode && !courseName)) return false;
    return data.some(
      (row) =>
        String(row.empId || '').toUpperCase() === String(empId).toUpperCase() &&
        (String(row.courseCode || '').toUpperCase() === String(courseCode || '').toUpperCase() ||
          String(row.courseName || '').trim().toLowerCase() === String(courseName || '').trim().toLowerCase())
    );
  };

  // Paginated dataset
  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setRegionalFilter('all');
    setDeptFilter('all');
    setCourseFilter('all');
    setStatusFilter('all');
    setActiveKpiFilter('all');
    setCurrentPage(1);
    if (showToast) showToast('ล้างตัวกรองและแสดงข้อมูลทั้งหมดแล้ว');
  };

  // KPI Click Handler (Click to filter, click again to cancel)
  const handleKpiClick = (type) => {
    if (activeKpiFilter === type) {
      setActiveKpiFilter('all');
      setStatusFilter('all');
    } else {
      setActiveKpiFilter(type);
      setStatusFilter(type);
    }
    setCurrentPage(1);
  };

  // Sort Toggle
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // -------------------------------------------------------------
  // Handlers for Managing Course Statuses (Section 2 & 4)
  // -------------------------------------------------------------
  const handleOpenNewStatusModal = () => {
    setNewStatusForm({
      selectedEmployee: null,
      selectedCourse: null,
      selectedStatuses: []
    });
    setEmpSearchQuery('');
    setIsEmpDropdownOpen(false);
    setCourseSearchQuery('');
    setIsCourseDropdownOpen(false);
    setNewStatusError('');
    setIsNewStatusModalOpen(true);
    fetchEmployeesAndCourses();
  };

  const handleSelectEmployeeForStatus = (emp) => {
    setNewStatusError('');
    setNewStatusForm((prev) => ({
      ...prev,
      selectedEmployee: emp,
      selectedCourse: null
    }));
    setEmpSearchQuery(`${emp.empId} - ${emp.name}`);
    setIsEmpDropdownOpen(false);
    setCourseSearchQuery('');
    setIsCourseDropdownOpen(false);
  };

  const handleClearSelectedEmployee = () => {
    setNewStatusError('');
    setNewStatusForm((prev) => ({
      ...prev,
      selectedEmployee: null,
      selectedCourse: null
    }));
    setEmpSearchQuery('');
    setCourseSearchQuery('');
    setIsCourseDropdownOpen(false);
    setIsEmpDropdownOpen(true);
  };

  const handleSelectCourseForStatus = (course) => {
    setNewStatusError('');
    setNewStatusForm((prev) => ({
      ...prev,
      selectedCourse: course
    }));
    setCourseSearchQuery('');
    setIsCourseDropdownOpen(false);
  };

  const handleTogglePresetStatus = (statusKey) => {
    setNewStatusError('');
    setNewStatusForm((prev) => {
      const exists = prev.selectedStatuses.includes(statusKey);
      return {
        ...prev,
        selectedStatuses: exists
          ? prev.selectedStatuses.filter((k) => k !== statusKey)
          : [...prev.selectedStatuses, statusKey]
      };
    });
  };

  const handleToggleAllPresetStatuses = () => {
    setNewStatusError('');
    setNewStatusForm((prev) => {
      const allSelected = prev.selectedStatuses.length === COURSE_STATUS_PRESETS.length;
      return {
        ...prev,
        selectedStatuses: allSelected ? [] : COURSE_STATUS_PRESETS.map((p) => p.key)
      };
    });
  };

  const handleOpenNewCourseFromStatusModal = () => {
    const nextNumber = 100 + courses.length + 1;
    setNewCourseForm({
      code: `TRN-${nextNumber}`,
      name: '',
      description: '',
      department: deptOptions[0] || 'ฝ่ายเทคโนโลยีสารสนเทศ',
      totalHours: 16,
      passScore: 80,
      isActive: true
    });
    setIsNewStatusModalOpen(false);
    setIsNewCourseModalOpen(true);
  };

  const handleSaveNewStatus = async (e) => {
    e.preventDefault();
    const { selectedEmployee, selectedCourse, selectedStatuses } = newStatusForm;

    if (!selectedEmployee) {
      setNewStatusError('กรุณาค้นหาและเลือกพนักงานจากรายการก่อน');
      return;
    }
    if (!selectedCourse) {
      setNewStatusError('กรุณาเลือกหลักสูตรจากรายการ');
      return;
    }
    if (selectedStatuses.length === 0) {
      setNewStatusError('กรุณาเลือกสถานะอย่างน้อย 1 รายการ');
      return;
    }

    // ตรวจสอบข้อมูลซ้ำสำหรับพนักงานคนเดิมและหลักสูตรเดียวกัน
    if (isEmployeeCourseDuplicate(selectedEmployee.empId, selectedCourse.code, selectedCourse.name)) {
      setNewStatusError(
        `พนักงาน ${selectedEmployee.empId} (${selectedEmployee.name}) มีข้อมูลหลักสูตร ${selectedCourse.code} | ${selectedCourse.name} อยู่ในระบบแล้ว`
      );
      return;
    }

    const selectedPresets = COURSE_STATUS_PRESETS.filter((p) =>
      selectedStatuses.includes(p.key)
    );

    setIsSavingNewStatus(true);
    setNewStatusError('');

    try {
      const res = await fetch('http://localhost:5000/api/trainings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          empId: selectedEmployee.empId,
          employeeName: selectedEmployee.name,
          dept: selectedEmployee.dept,
          branch: selectedEmployee.branch,
          regional: selectedEmployee.regional,
          courseCode: selectedCourse.code,
          courseName: selectedCourse.name,
          totalHours: selectedCourse.totalHours || 16,
          statuses: selectedStatuses
        })
      });

      const json = await res.json();
      if (!res.ok || !json.success) {
        setNewStatusError(json.error || 'ไม่สามารถบันทึกข้อมูลได้ กรุณาลองใหม่อีกครั้ง');
        setIsSavingNewStatus(false);
        return;
      }

      const savedRecord = {
        ...json.data,
        regional: json.data.regional || resolveRegional(json.data)
      };

      // แสดงข้อมูลใหม่ในตารางทันทีและอัปเดต Dashboard ทันที
      setData((prev) => [savedRecord, ...prev]);
      setCurrentPage(1);

      // ตรวจสอบให้หลักสูตรและสถานะที่เลือกพร้อมใช้งานในตัวกรอง
      setCourses((prev) => {
        if (prev.some((c) => c.code.toUpperCase() === selectedCourse.code.toUpperCase())) return prev;
        return [
          ...prev,
          {
            id: selectedCourse.code,
            code: selectedCourse.code,
            name: selectedCourse.name,
            description: selectedCourse.department || 'หลักสูตรอบรม TBL',
            department: selectedCourse.department || 'ฝ่ายพัฒนาบุคลากร',
            totalHours: Number(selectedCourse.totalHours) || 16,
            passScore: 80,
            isActive: true
          }
        ];
      });

      setStatuses((prev) => {
        const updated = prev.map((s) =>
          selectedStatuses.includes(s.key) ? { ...s, isActive: true } : s
        );
        selectedPresets.forEach((preset) => {
          if (!updated.some((s) => s.key === preset.key)) {
            updated.push({
              id: preset.key,
              key: preset.key,
              label: preset.label,
              description: preset.description,
              colorKey: preset.colorKey,
              iconName: preset.iconName,
              isActive: true,
              isSystem: false
            });
          }
        });
        return updated;
      });

      setIsNewStatusModalOpen(false);
      setNewStatusError('');
      if (showToast) {
        showToast(
          `บันทึกสถานะ "${selectedEmployee.empId} (${selectedEmployee.name})" หลักสูตร ${selectedCourse.code} เรียบร้อยแล้ว`
        );
      }
    } catch (err) {
      setNewStatusError('ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์เพื่อบันทึกข้อมูลได้ กรุณาตรวจสอบการเชื่อมต่อ');
    } finally {
      setIsSavingNewStatus(false);
    }
  };

  const handleToggleStatusActive = (statusKey) => {
    setStatuses((prev) =>
      prev.map((s) => {
        if (s.key === statusKey) {
          const nextActive = !s.isActive;
          if (showToast) {
            showToast(`${nextActive ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}สถานะ "${s.label}" เรียบร้อยแล้ว`);
          }
          return { ...s, isActive: nextActive };
        }
        return s;
      })
    );
  };

  const handleSaveEditStatus = (e) => {
    e.preventDefault();
    if (!editingStatusTarget) return;

    setStatuses((prev) =>
      prev.map((s) =>
        s.key === editingStatusTarget.key
          ? {
              ...s,
              label: editingStatusTarget.label.trim(),
              description: editingStatusTarget.description.trim(),
              colorKey: editingStatusTarget.colorKey,
              iconName: editingStatusTarget.iconName,
              isActive: editingStatusTarget.isActive
            }
          : s
      )
    );

    // Update records that use this status
    setData((prev) =>
      prev.map((item) =>
        item.status === editingStatusTarget.key
          ? { ...item, statusLabel: editingStatusTarget.label.trim() }
          : item
      )
    );

    if (showToast) showToast(`บันทึกการแก้ไขสถานะ "${editingStatusTarget.label}" สำเร็จ`);
    setEditingStatusTarget(null);
  };

  // -------------------------------------------------------------
  // Handlers for Managing Courses (Section 3 & 4)
  // -------------------------------------------------------------
  const handleOpenNewCourseModal = () => {
    const nextNumber = 100 + courses.length + 1;
    setNewCourseForm({
      code: `TRN-${nextNumber}`,
      name: '',
      description: '',
      department: deptOptions[0] || 'ฝ่ายเทคโนโลยีสารสนเทศ',
      totalHours: 16,
      passScore: 80,
      isActive: true
    });
    setIsNewCourseModalOpen(true);
  };

  const handleSaveNewCourse = (e) => {
    e.preventDefault();
    if (!newCourseForm.code.trim() || !newCourseForm.name.trim()) {
      if (showToast) showToast('กรุณาระบุรหัสและชื่อหลักสูตรให้ครบถ้วน');
      return;
    }

    const trimmedCode = newCourseForm.code.trim().toUpperCase();
    const trimmedName = newCourseForm.name.trim();

    const codeExists = courses.some((c) => c.code.toUpperCase() === trimmedCode);
    if (codeExists) {
      if (showToast) showToast(`รหัสหลักสูตร "${trimmedCode}" มีอยู่ในระบบแล้ว`);
      return;
    }

    const newCourse = {
      id: trimmedCode,
      code: trimmedCode,
      name: trimmedName,
      description: newCourseForm.description.trim() || 'หลักสูตรพัฒนาศักยภาพบุคลากร TBL',
      department: newCourseForm.department.trim(),
      totalHours: Number(newCourseForm.totalHours) || 8,
      passScore: Number(newCourseForm.passScore) || 80,
      isActive: newCourseForm.isActive
    };

    // บันทึกหลักสูตรใหม่ไปยัง Backend ด้วยเพื่อให้ Dropdown หลักสูตรดึงข้อมูลจริงได้ทันที
    fetch('http://localhost:5000/api/courses', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newCourse)
    }).catch((err) => console.warn('Could not sync new course to backend:', err));

    setCourses((prev) => [...prev, newCourse]);
    setBackendCourseCatalog((prev) =>
      prev.some((c) => c.code.toUpperCase() === trimmedCode) ? prev : [...prev, newCourse]
    );
    setIsNewCourseModalOpen(false);
    if (showToast) showToast(`เพิ่มหลักสูตรใหม่ "${trimmedCode} - ${trimmedName}" สำเร็จ`);
  };

  const handleToggleCourseActive = (courseCode) => {
    setCourses((prev) =>
      prev.map((c) => {
        if (c.code === courseCode) {
          const nextActive = !c.isActive;
          if (showToast) {
            showToast(`${nextActive ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}หลักสูตร "${c.name}" เรียบร้อยแล้ว`);
          }
          return { ...c, isActive: nextActive };
        }
        return c;
      })
    );
  };

  const handleSaveEditCourse = (e) => {
    e.preventDefault();
    if (!editingCourseTarget) return;

    setCourses((prev) =>
      prev.map((c) =>
        c.code === editingCourseTarget.code
          ? {
              ...c,
              name: editingCourseTarget.name.trim(),
              description: editingCourseTarget.description.trim(),
              department: editingCourseTarget.department.trim(),
              totalHours: Number(editingCourseTarget.totalHours) || c.totalHours,
              passScore: Number(editingCourseTarget.passScore) || c.passScore,
              isActive: editingCourseTarget.isActive
            }
          : c
      )
    );

    // Update records that use this course
    setData((prev) =>
      prev.map((item) =>
        item.courseCode === editingCourseTarget.code
          ? {
              ...item,
              courseName: editingCourseTarget.name.trim(),
              totalHours: Number(editingCourseTarget.totalHours) || item.totalHours
            }
          : item
      )
    );

    if (showToast) showToast(`บันทึกการแก้ไขหลักสูตร "${editingCourseTarget.name}" สำเร็จ`);
    setEditingCourseTarget(null);
  };

  // Open Edit Modal for an Employee
  const handleOpenEdit = (item) => {
    setEditItem(item);
    setEditProgress(item.progress);
    setEditStatus(item.status);
    setEditCourseName(item.courseName);
    setEditHours(item.hoursCompleted);
    setEditGradeScore(item.gradeScore !== null ? item.gradeScore : '');
  };

  // Save Progress & Status Update for Employee
  const handleSaveProgress = async () => {
    if (!editItem) return;

    const statusDef = getStatusDef(editStatus);
    const selectedCourseObj = activeCourses.find((c) => c.name === editCourseName);

    setData((prev) =>
      prev.map((item) =>
        item.id === editItem.id
          ? {
              ...item,
              progress: editProgress,
              status: editStatus,
              statusLabel: statusDef.label,
              courseName: editCourseName || item.courseName,
              courseCode: selectedCourseObj ? selectedCourseObj.code : item.courseCode,
              totalHours: selectedCourseObj ? selectedCourseObj.totalHours : item.totalHours,
              hoursCompleted: Number(editHours) || item.hoursCompleted,
              gradeScore: editGradeScore !== '' ? Number(editGradeScore) : null
            }
          : item
      )
    );

    // Try PATCH backend
    try {
      await fetch(`http://localhost:5000/api/trainings/${editItem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ progress: editProgress, status: editStatus })
      });
    } catch (e) {
      // offline fallback
    }

    if (showToast) showToast(`อัปเดตผลการอบรมของ ${editItem.name} (${statusDef.label} - ${editProgress}%) เรียบร้อยแล้ว`);
    setEditItem(null);
  };

  // Export to Excel / CSV
  const handleExportExcel = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      'รหัสพนักงาน,ชื่อ-นามสกุล,Regional,หน่วยงาน,หลักสูตร,วันที่เริ่มเข้าร่วม,ความคืบหน้า,สถานะการอบรม\n' +
      filteredData
        .map(
          (d) =>
            `"${d.empId}","${d.name}","${d.regional || ''}","${d.dept}","${d.courseName} (${d.courseBatch})","${d.startDate}","${d.progress}%","${d.statusLabel}"`
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TBL_Training_Status_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (showToast) showToast('ส่งออกข้อมูลสถานะการอบรมเป็นไฟล์ Excel สำเร็จ');
  };

  const showingStart = totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1;
  const showingEnd = Math.min(currentPage * pageSize, totalItems);
  const activeTabStatus = statusFilter !== 'all' ? statusFilter : activeKpiFilter;
  const hoursProgressPct =
    totalTargetHours > 0 ? Math.min(100, Math.round((totalLearningHours / totalTargetHours) * 100)) : 0;

  return (
    <div className="tbl-admin-grades font-thai text-[22px] text-[#111827] pb-14 animate-in fade-in duration-150">
      {/* ===================================================================== */}
      {/* MAIN CLEAN WHITE ENTERPRISE CANVAS                                    */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
        {/* 1. TOP HEADER ROW */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <AdminRibbonHeader
            icon={GraduationCap}
            title="จัดการสถานะอบรม"
          />

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {/* ดาวน์โหลด Template กลาง */}
            <button
              type="button"
              disabled={isDownloadingSharedTemplate}
              onClick={handleDownloadSharedTemplate}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-[17.5px] font-bold shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98] disabled:opacity-60"
              title="ดาวน์โหลดไฟล์ Template กลาง (TBL_REG_Shared_Registration_Status_Template.xlsx)"
            >
              {isDownloadingSharedTemplate ? (
                <Loader2 className="w-4.5 h-4.5 text-[#1D74E8] animate-spin" />
              ) : (
                <Download className="w-4.5 h-4.5 text-slate-500" />
              )}
              <span>Template Excel</span>
            </button>

            {/* นำเข้า Excel */}
            <button
              type="button"
              onClick={() => setIsSharedImportModalOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="นำเข้าข้อมูลสถานะการอบรมด้วยไฟล์ Template กลาง (.xlsx)"
            >
              <Upload className="w-4.5 h-4.5 text-[#1D74E8]" />
              <span>นำเข้า Excel</span>
            </button>

            {/* ไฟล์ที่อัปโหลด */}
            <button
              type="button"
              onClick={() => setIsUploadedFilesOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F5F3FF] hover:bg-[#EDE9FE] border border-[#DDD6FE] hover:border-[#C4B5FD] text-[#5B21B6] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(109,40,217,0.16)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="เปิดดูและดาวน์โหลดไฟล์ Excel ที่เคยอัปโหลด"
            >
              <FolderOpen className="w-4.5 h-4.5 text-[#7C3AED]" />
              <span>ไฟล์ที่อัปโหลด</span>
              {uploadedFilesCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-md text-[14.5px] font-bold bg-white/90 text-[#6D28D9] leading-none">
                  {uploadedFilesCount}
                </span>
              )}
            </button>

            {/* ส่งออก Excel */}
            <button
              type="button"
              onClick={handleExportExcel}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] hover:border-[#6EE7B7] text-[#047857] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(5,150,105,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="ส่งออกข้อมูลเป็นไฟล์ Excel"
            >
              <FileSpreadsheet className="w-4.5 h-4.5 text-[#059669]" />
              <span>ส่งออก Excel</span>
            </button>

            {/* รีเฟรช */}
            <button
              type="button"
              onClick={fetchTrainings}
              disabled={isLoading}
              title="รีเฟรชข้อมูลจากระบบ"
              className="inline-flex items-center justify-center w-10.5 h-10.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98] disabled:opacity-50 shrink-0"
            >
              <RefreshCw className={`w-4.5 h-4.5 ${isLoading ? 'animate-spin text-[#1D74E8]' : ''}`} />
            </button>

            {/* ปุ่มหลัก: เพิ่มสถานะใหม่ */}
            <button
              type="button"
              onClick={handleOpenNewStatusModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[19px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="เพิ่มสถานะการอบรมใหม่เข้าสู่ระบบ"
            >
              <Plus className="w-4.5 h-4.5 text-white stroke-[2.4] shrink-0" />
              <span>เพิ่มสถานะใหม่</span>
            </button>
          </div>
        </div>

        {/* 2. SOFT GRAY SEARCH & FILTER PILL STRIP */}
        <div className="bg-[#F6F7F9] rounded-[16px] p-3 space-y-2.5">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
            {/* Left: Clean White Search Input */}
            <div className="relative w-full xl:flex-1 min-w-[240px]">
              <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="ค้นหารหัส หรือชื่อพนักงาน..."
                className="w-full pl-10 pr-9 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[19px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
              />
              {searchQuery ? (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery('');
                    setCurrentPage(1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] p-0.5 rounded-full cursor-pointer"
                  title="ล้างคำค้นหา"
                >
                  <X className="w-4 h-4" />
                </button>
              ) : (
                <SlidersHorizontal className="w-4 h-4 text-[#6B7280] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              )}
            </div>

            {/* Right: Pill Filter Dropdowns + Advanced Toggle + Reset */}
            <div className="flex items-center gap-2 flex-wrap xl:justify-end">
              {/* Regional */}
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={regionalFilter}
                  onChange={(e) => {
                    setRegionalFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  title="ภูมิภาค (Regional)"
                  className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[190px] truncate"
                >
                  <option value="all">ทุกภูมิภาค (Regional)</option>
                  {REGIONAL_OPTIONS.map((reg) => (
                    <option key={reg} value={reg}>
                      {reg}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* หลักสูตร / รายวิชา */}
              <div className="relative">
                <BookOpen className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={courseFilter}
                  onChange={(e) => {
                    setCourseFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  title="หลักสูตร / รายวิชา"
                  className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[225px] truncate"
                >
                  <option value="all">ทุกหลักสูตร / ทุกรายวิชา</option>
                  {activeCourses.map((c) => (
                    <option key={c.code} value={c.name}>
                      {c.code} - {c.name}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* ตัวกรองเพิ่มเติม */}
              <button
                type="button"
                onClick={() => setShowAdvancedFilters((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-[19px] font-bold transition-colors cursor-pointer shrink-0 ${
                  showAdvancedFilters || activeAdvancedCount > 0
                    ? 'bg-[#EFF6FF] border-[#93C5FD] text-[#2563EB]'
                    : 'bg-white hover:bg-[#F9FAFB] border-[#E5E7EB] text-[#374151]'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span>ตัวกรองเพิ่มเติม</span>
                {activeAdvancedCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md text-[15.5px] font-bold bg-[#2563EB] text-white leading-none">
                    {activeAdvancedCount}
                  </span>
                )}
              </button>

              {/* ล้างตัวกรอง */}
              <button
                type="button"
                onClick={handleResetFilters}
                disabled={!hasActiveFilters}
                title="ล้างตัวกรองทั้งหมดและคืนค่ายอดรวม"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#F9FAFB] border border-[#E5E7EB] text-[#374151] text-[19px] font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>ล้างค่า</span>
              </button>
            </div>
          </div>

          {/* แถวตัวกรองเพิ่มเติม (หน่วยงาน + สถานะการอบรม) */}
          {showAdvancedFilters && (
            <div className="pt-2.5 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 animate-in fade-in duration-150">
              <div className="relative">
                <Building2 className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={deptFilter}
                  onChange={(e) => {
                    setDeptFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] cursor-pointer truncate"
                >
                  <option value="all">ทุกหน่วยงาน</option>
                  {deptOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative">
                <Filter className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={statusFilter}
                  onChange={(e) => {
                    setStatusFilter(e.target.value);
                    setActiveKpiFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] cursor-pointer truncate"
                >
                  <option value="all">ทุกสถานะการอบรม</option>
                  {activeStatuses.map((st) => (
                    <option key={st.key} value={st.key}>
                      {st.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          )}
        </div>

        {/* 3. การ์ดสถิติ 3 ใบ (Vibrant Gradient Solid Cards Matching Reference — 100% Original Data) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: จำนวนพนักงานทั้งหมด (Royal Indigo-Blue Gradient) */}
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('training-status-table');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            title="คลิกเพื่อดูรายชื่อพนักงานตามเงื่อนไขที่กรอง"
            className="group relative overflow-hidden text-left rounded-xl bg-gradient-to-br from-[#6282FA] to-[#4A68E6] text-white px-5 py-4 shadow-[0_6px_18px_-6px_rgba(74,104,230,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(74,104,230,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2.5"
          >
            {/* Subtle glossy decorative circle matching reference */}
            <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/10" />
            <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {totalUniqueEmployees.toLocaleString()}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">คน</span>
                </div>
                <p className="text-[16px] font-bold text-white mt-1.5 leading-snug">
                  จำนวนพนักงานทั้งหมด
                </p>
                <p className="text-[13.5px] text-white/80 mt-0.5 font-medium truncate">
                  {hasActiveFilters
                    ? `ตามตัวกรอง (จากทั้งหมด ${allUniqueEmployees.toLocaleString()} คน)`
                    : 'พนักงานที่ลงทะเบียนในระบบ'}
                </p>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 stroke-[2]" />
              </div>
            </div>

            <div className="relative z-10 pt-2 border-t border-white/20 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                รวม {filteredData.length.toLocaleString()} รายการอบรม
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-[13px] shrink-0 transition-all">
                ดูรายชื่อ →
              </span>
            </div>
          </button>

          {/* Card 2: จำนวนชั่วโมงการเรียนรวม (Bright Sky-Blue Gradient) */}
          <button
            type="button"
            onClick={() => setIsHoursModalOpen(true)}
            title="คลิกเพื่อดูรายละเอียดสรุปชั่วโมงเรียนสะสมตามตัวกรอง"
            className="group relative overflow-hidden text-left rounded-xl bg-gradient-to-br from-[#6CC7FB] to-[#47B2F5] text-white px-5 py-4 shadow-[0_6px_18px_-6px_rgba(71,178,245,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(71,178,245,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2.5"
          >
            <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
            <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {totalLearningHours.toLocaleString()}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">ชั่วโมง</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/25 text-white text-[13px] font-bold font-mono">
                    {hoursProgressPct}%
                  </span>
                </div>
                <p className="text-[16px] font-bold text-white mt-1.5 leading-snug">
                  จำนวนชั่วโมงการเรียนรวม
                </p>
                <div className="mt-1.5 w-full bg-white/30 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-white h-full rounded-full transition-all duration-500"
                    style={{ width: `${hoursProgressPct}%` }}
                  />
                </div>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <Clock className="w-8 h-8 stroke-[2]" />
              </div>
            </div>

            <div className="relative z-10 pt-2 border-t border-white/25 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                เฉลี่ย {totalUniqueEmployees > 0 ? (totalLearningHours / totalUniqueEmployees).toFixed(1) : '0.0'} ชม./คน
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-[13px] shrink-0 transition-all">
                เป้า {totalTargetHours.toLocaleString()} ชม. →
              </span>
            </div>
          </button>

          {/* Card 3: จำนวนหลักสูตรที่ยังไม่เรียน (Vibrant Aqua-Mint Teal Gradient) */}
          <button
            type="button"
            onClick={() => setIsUnstudiedCoursesModalOpen(true)}
            title="คลิกเพื่อดูรายการหลักสูตรที่ยังไม่มีผู้เข้าเรียนในกลุ่มที่กรอง"
            className="group relative overflow-hidden text-left rounded-xl bg-gradient-to-br from-[#2CD9C5] to-[#17BEA8] text-white px-5 py-4 shadow-[0_6px_18px_-6px_rgba(23,190,168,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(23,190,168,0.55)] hover:-translate-y-0.5 transition-all duration-200 cursor-pointer flex flex-col justify-between gap-2.5"
          >
            <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
            <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {unstudiedCourses.length.toLocaleString()}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">หลักสูตร</span>
                </div>
                <p className="text-[16px] font-bold text-white mt-1.5 leading-snug">
                  จำนวนหลักสูตรที่ยังไม่เรียน
                </p>
                <p className="text-[13.5px] text-white/80 mt-0.5 font-medium truncate">
                  {unstudiedCourses.length === 0
                    ? 'เข้าเรียนครบทุกวิชาในกลุ่มนี้แล้ว'
                    : `มี ${unstudiedCourses.length} หลักสูตรรอเข้าเรียน`}
                </p>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 stroke-[2]" />
              </div>
            </div>

            <div className="relative z-10 pt-2 border-t border-white/25 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                จากทั้งหมด {scopedCourses.length} หลักสูตร
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 hover:bg-white/30 text-white font-bold text-[13px] shrink-0 transition-all">
                คลิกดูรายชื่อ →
              </span>
            </div>
          </button>
        </div>

        {/* 4 & 5 & 6. WORLD-CLASS UNIFIED TRAINING STATUS TABLE CARD (Matching AdminRegistration) */}
        <div
          id="training-status-table"
          className="bg-white rounded-[22px] border border-[#E6EAF2] shadow-[0_8px_28px_-14px_rgba(15,23,42,0.10)] overflow-hidden"
        >
          {/* Integrated Underline Status Tabs & Live Count Bar */}
          <div className="px-5 sm:px-6 pt-4 border-b border-[#EEF2F6] flex flex-wrap items-center justify-between gap-4 bg-white">
            <div className="flex items-center gap-5 sm:gap-6 overflow-x-auto custom-scrollbar -mb-px">
              <button
                type="button"
                onClick={() => {
                  setStatusFilter('all');
                  setActiveKpiFilter('all');
                  setCurrentPage(1);
                }}
                className={`relative pb-3.5 text-[20px] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                  activeTabStatus === 'all'
                    ? 'text-[#1D74E8] font-bold'
                    : 'text-slate-500 hover:text-slate-900 font-semibold'
                }`}
              >
                <span>ทั้งหมด</span>
                <span
                  className={`inline-flex items-center justify-center min-w-[26px] h-[24px] px-2 rounded-full text-[15.5px] font-bold font-mono leading-none transition-colors ${
                    activeTabStatus === 'all' ? 'bg-[#1D74E8] text-white' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {data.length}
                </span>
                {activeTabStatus === 'all' && (
                  <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-t-full bg-[#1D74E8]" />
                )}
              </button>

              {activeStatuses.map((st) => {
                const isActive = activeTabStatus === st.key;
                const count = statusEmployeeCounts[st.key] || 0;
                return (
                  <button
                    key={st.key}
                    type="button"
                    onClick={() => {
                      setStatusFilter(st.key);
                      setActiveKpiFilter(st.key);
                      setCurrentPage(1);
                    }}
                    className={`relative pb-3.5 text-[20px] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                      isActive
                        ? 'text-[#1D74E8] font-bold'
                        : 'text-slate-500 hover:text-slate-900 font-semibold'
                    }`}
                  >
                    <span>{st.label}</span>
                    <span
                      className={`inline-flex items-center justify-center min-w-[26px] h-[24px] px-2 rounded-full text-[15.5px] font-bold font-mono leading-none transition-colors ${
                        isActive ? 'bg-[#1D74E8] text-white' : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {count}
                    </span>
                    {isActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-t-full bg-[#1D74E8]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="pb-3 flex items-center gap-2.5 flex-wrap text-[17.5px] text-slate-500 font-medium">
              {regionalFilter !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-[15.5px] font-bold">
                  <span>เขต: {regionalFilter}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setRegionalFilter('all');
                      setCurrentPage(1);
                    }}
                    className="hover:text-[#DC2626] transition-colors cursor-pointer"
                    title="ล้างตัวกรอง Regional"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>
                  แสดง <strong className="text-slate-800 font-bold">{showingStart} – {showingEnd}</strong> จาก{' '}
                  <strong className="text-slate-800 font-bold">{totalItems.toLocaleString()}</strong> รายการ
                </span>
              </span>
            </div>
          </div>

          {/* Modern Enterprise Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1060px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E8EDF5] text-[#475569] font-bold text-[18.5px] select-none">
                  <th
                    onClick={() => handleSort('empId')}
                    className="py-3.5 pl-6 pr-4 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap"
                  >
                    <div className="inline-flex items-center gap-1.5">
                      <span>รหัสพนักงาน</span>
                      <ArrowUpDown className={`w-3.5 h-3.5 ${sortField === 'empId' ? 'text-[#1D74E8]' : 'text-slate-400'}`} />
                    </div>
                  </th>

                  <th
                    onClick={() => handleSort('name')}
                    className="py-3.5 px-5 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap min-w-[230px]"
                  >
                    <div className="inline-flex items-center gap-1.5">
                      <span>ชื่อ-นามสกุล</span>
                      <ArrowUpDown className={`w-3.5 h-3.5 ${sortField === 'name' ? 'text-[#1D74E8]' : 'text-slate-400'}`} />
                    </div>
                  </th>

                  <th
                    onClick={() => handleSort('courseName')}
                    className="py-3.5 px-5 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap min-w-[260px]"
                  >
                    <div className="inline-flex items-center gap-1.5">
                      <span>หลักสูตร / รายวิชา</span>
                      <ArrowUpDown className={`w-3.5 h-3.5 ${sortField === 'courseName' ? 'text-[#1D74E8]' : 'text-slate-400'}`} />
                    </div>
                  </th>

                  <th
                    onClick={() => handleSort('rawStartDate')}
                    className="py-3.5 px-4 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap"
                  >
                    <div className="inline-flex items-center gap-1.5">
                      <span>วันที่เริ่ม</span>
                      <ArrowUpDown className={`w-3.5 h-3.5 ${sortField === 'rawStartDate' ? 'text-[#1D74E8]' : 'text-slate-400'}`} />
                    </div>
                  </th>

                  <th
                    onClick={() => handleSort('progress')}
                    className="py-3.5 px-4 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap"
                  >
                    <div className="inline-flex items-center gap-1.5">
                      <span>ความคืบหน้า</span>
                      <ArrowUpDown className={`w-3.5 h-3.5 ${sortField === 'progress' ? 'text-[#1D74E8]' : 'text-slate-400'}`} />
                    </div>
                  </th>

                  <th className="py-3.5 px-4 text-center whitespace-nowrap">สถานะการอบรม</th>
                  <th className="py-3.5 pl-4 pr-6 text-center whitespace-nowrap w-[155px]">จัดการ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F1F5F9]">
                {isLoading ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center">
                      <TblLoadingSpinner size={48} label="กำลังโหลดประวัติการอบรม..." />
                    </td>
                  </tr>
                ) : paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center text-slate-400">
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center mx-auto mb-3">
                        <AlertCircle className="w-7 h-7 text-slate-400 stroke-[1.7]" />
                      </div>
                      <p className="text-[19px] font-bold text-slate-700">ไม่พบรายการอบรมที่ตรงกับเงื่อนไข</p>
                      <p className="text-[16px] text-slate-400 mt-1">
                        ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างค่า" เพื่อแสดงรายการทั้งหมด
                      </p>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EEF4FF] hover:bg-[#DBEAFE] text-[#1D74E8] border border-[#C7DCFF] text-[16px] font-bold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>ล้างตัวกรอง</span>
                      </button>
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((item) => {
                    const stDef = getStatusDef(item.status);
                    return (
                      <tr
                        key={item.id}
                        onClick={() => setHighlightedRowId(item.id)}
                        className="group transition-all duration-150 cursor-pointer bg-white hover:bg-[#F5F9FF]/80 border-l-[3px] border-l-transparent hover:border-l-[#1D74E8]"
                      >
                        {/* 1. รหัสพนักงาน */}
                        <td
                          onClick={() => setSelectedItem(item)}
                          className="py-4 pl-5 pr-4 whitespace-nowrap"
                        >
                          <span className="inline-flex items-center font-mono text-[17.5px] font-bold text-[#1D4ED8] bg-[#EFF6FF] group-hover:bg-[#DBEAFE] px-3 py-1 rounded-lg border border-[#DBEAFE] transition-colors">
                            {item.empId}
                          </span>
                        </td>

                        {/* 2. ข้อมูลพนักงาน */}
                        <td
                          onClick={() => setSelectedItem(item)}
                          className="py-4 px-5"
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div className="w-11 h-11 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0 ring-2 ring-white shadow-xs font-bold text-[18px] group-hover:bg-[#1D74E8] group-hover:text-white transition-colors">
                              <span>{item.initial}</span>
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-[20.5px] font-bold text-[#0F172A] leading-snug group-hover:text-[#1D74E8] transition-colors truncate">
                                {item.name}
                              </h4>
                              <p className="text-[16.5px] font-medium text-[#64748B] mt-0.5 leading-snug truncate">
                                {item.dept}
                                {item.regional ? ` • ${item.regional}` : ''}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* 3. หลักสูตร / รายวิชา */}
                        <td
                          onClick={() => setSelectedItem(item)}
                          className="py-4 px-5"
                        >
                          <div className="min-w-0 space-y-1">
                            <h4 className="text-[20px] font-bold text-[#0F172A] leading-snug truncate">
                              {item.courseName}
                            </h4>
                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[15.5px] font-medium leading-snug max-w-full truncate">
                              {item.courseCode ? `${item.courseCode} • ` : ''}
                              {item.courseBatch}
                            </span>
                          </div>
                        </td>

                        {/* 4. วันที่เริ่มเข้าร่วม */}
                        <td
                          onClick={() => setSelectedItem(item)}
                          className="py-4 px-4 whitespace-nowrap"
                        >
                          <div className="inline-flex items-center gap-2 text-[17.5px] font-semibold text-slate-700">
                            <span className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100/70 text-slate-500 group-hover:text-[#1D74E8] flex items-center justify-center transition-colors shrink-0">
                              <Calendar className="w-4 h-4" />
                            </span>
                            <span>{item.startDate}</span>
                          </div>
                        </td>

                        {/* 5. ความคืบหน้า */}
                        <td
                          onClick={() => setSelectedItem(item)}
                          className="py-4 px-4 whitespace-nowrap"
                        >
                          <div className="space-y-1.5 w-36">
                            <div className="flex items-baseline justify-between text-[17px] font-bold font-mono text-slate-800">
                              <span>{item.progress}%</span>
                              <span className="text-[15px] font-medium text-slate-500">
                                {item.hoursCompleted}/{item.totalHours} ชม.
                              </span>
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  item.progress === 100
                                    ? 'bg-emerald-500'
                                    : 'bg-gradient-to-r from-[#1D74E8] to-[#38BDF8]'
                                }`}
                                style={{ width: `${item.progress}%` }}
                              />
                            </div>
                          </div>
                        </td>

                        {/* 6. สถานะการอบรม */}
                        <td
                          onClick={() => setSelectedItem(item)}
                          className="py-4 px-4 text-center whitespace-nowrap"
                        >
                          <span
                            className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[16.5px] font-bold whitespace-nowrap ${stDef.badgeBg} ${stDef.badgeText}`}
                          >
                            {renderStatusIcon(stDef.iconName, `w-4 h-4 ${stDef.badgeText}`)}
                            <span>{item.statusLabel || stDef.label}</span>
                          </span>
                        </td>

                        {/* 7. จัดการ */}
                        <td className="py-4 pl-4 pr-6 text-center whitespace-nowrap">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setHighlightedRowId(item.id);
                              setSelectedItem(item);
                            }}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#1D74E8] border border-[#BFDBFE] hover:border-[#1D74E8] text-[#1D74E8] hover:text-white text-[16.5px] font-bold transition-all duration-150 cursor-pointer active:scale-[0.96] whitespace-nowrap"
                          >
                            <span>ดูรายละเอียด</span>
                            <ArrowRight className="w-4 h-4 stroke-[2.3] group-hover:translate-x-0.5 transition-transform" />
                          </button>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Integrated Footer Pagination Bar */}
          <div className="px-6 py-3.5 bg-[#FAFBFD] border-t border-[#EEF2F6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[17.5px] text-slate-600">
            <div>
              แสดง{' '}
              <span className="font-bold text-slate-800">
                {showingStart} – {showingEnd}
              </span>{' '}
              จากทั้งหมด{' '}
              <span className="font-bold text-slate-800">{totalItems.toLocaleString()}</span> รายการ
            </div>

            <div className="flex items-center gap-1.5 self-center sm:self-auto">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200/70 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าก่อนหน้า"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((page) => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                .map((page, idx, arr) => {
                  const prev = arr[idx - 1];
                  const showEllipsis = prev && page - prev > 1;
                  return (
                    <React.Fragment key={page}>
                      {showEllipsis && (
                        <span className="px-1 text-slate-400 font-bold select-none">...</span>
                      )}
                      <button
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`min-w-[32px] h-[32px] px-2.5 rounded-lg text-[17px] font-bold transition-colors cursor-pointer ${
                          currentPage === page
                            ? 'text-white bg-[#1D74E8] shadow-2xs'
                            : 'text-slate-600 hover:bg-slate-200/70'
                        }`}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200/70 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าถัดไป"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-slate-500">รายการต่อหน้า</span>
              <div className="relative">
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="appearance-none pl-3 pr-7 py-1 bg-white border border-slate-200 rounded-lg text-[17px] font-bold text-slate-800 focus:outline-none focus:border-[#1D74E8] cursor-pointer"
                >
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                  <option value={50}>50</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 6. หน้ารายละเอียดการอบรม (TRAINING DETAIL MODAL)                        */}
      {/* ===================================================================== */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150 font-thai">
          <div className="bg-[#F7F9FC] rounded-2xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#E2E8F0] overflow-hidden">
            {/* Modal Header (Navy #142B4A) */}
            <div className="bg-[#142B4A] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                  <GraduationCap className="w-6 h-6 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold tracking-tight leading-tight text-white">
                    รายละเอียดการอบรมของพนักงาน
                  </h3>
                  <p className="text-[22px] text-slate-300 font-normal mt-0.5">
                    รหัสหลักสูตร: <span className="font-mono font-semibold">{selectedItem.courseCode}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content - Modern Corporate Layout */}
            <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar flex-1">
              {/* 1. ข้อมูลพนักงาน */}
              <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-12 h-12 rounded-full bg-blue-50 border border-blue-200 text-[#2563EB] font-bold text-[20px] flex items-center justify-center shrink-0">
                    {selectedItem.initial}
                  </div>
                  <div className="min-w-0">
                    {/* ชื่อพนักงาน 24px Semi-bold */}
                    <h4 className="text-[24px] font-semibold text-[#142B4A] leading-tight truncate">
                      {selectedItem.name}
                    </h4>
                    {/* รหัสพนักงานและสังกัด 18px */}
                    <div className="text-[22px] text-[#64748B] flex items-center gap-2 flex-wrap mt-0.5">
                      <span>รหัสพนักงาน: <strong className="text-[#2563EB] font-semibold">{selectedItem.empId}</strong></span>
                      <span className="text-slate-300">•</span>
                      <span className="truncate">{selectedItem.dept}</span>
                      {selectedItem.regional && (
                        <>
                          <span className="text-slate-300">•</span>
                          <span className="text-blue-700 font-medium">{selectedItem.regional}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                {/* ป้ายสถานะการอบรม (เชื่อมโยงจากแหล่งข้อมูลกลาง) */}
                <div className="shrink-0 text-left sm:text-right">
                  {(() => {
                    const stDef = getStatusDef(selectedItem.status);
                    return (
                      <span
                        className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[22px] font-medium ${stDef.badgeBg} ${stDef.badgeText} border ${stDef.badgeBorder} shadow-2xs`}
                      >
                        {renderStatusIcon(stDef.iconName, `w-4.5 h-4.5 ${stDef.badgeText}`)}
                        <span>{selectedItem.statusLabel || stDef.label}</span>
                      </span>
                    );
                  })()}
                </div>
              </div>

              {/* 2. ภาพรวมผลการอบรม & ความคืบหน้า */}
              <div>
                <h5 className="text-[22px] font-bold text-[#142B4A] mb-2">
                  ภาพรวมผลการอบรม
                </h5>
                <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] shadow-2xs space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[22px] text-[#64748B] block">ความคืบหน้าการเรียนสะสม</span>
                      <span className="text-[32px] font-bold font-mono text-[#142B4A] leading-none mt-0.5 block">
                        {selectedItem.progress}%
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[22px] text-[#64748B] block">ชั่วโมงเรียน</span>
                      <strong className="text-[20px] font-semibold text-[#1E293B] block">
                        {selectedItem.hoursCompleted} / {selectedItem.totalHours} ชั่วโมง
                      </strong>
                    </div>
                  </div>

                  <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden border border-slate-200/60">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        selectedItem.progress === 100 ? 'bg-[#16A34A]' : 'bg-[#2563EB]'
                      }`}
                      style={{ width: `${selectedItem.progress}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* 3. คะแนนและผลการประเมิน */}
              <div>
                <h5 className="text-[22px] font-bold text-[#142B4A] mb-2">
                  คะแนนและผลการประเมิน
                </h5>
                <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] shadow-2xs flex items-center justify-between">
                  <div>
                    <span className="text-[20px] font-semibold text-[#142B4A] block leading-tight">
                      ผลการทดสอบประเมินความรู้
                    </span>
                    <span className="text-[22px] text-[#64748B] block mt-0.5">
                      เกณฑ์มาตรฐานผ่านการอบรม: 80 คะแนน
                    </span>
                  </div>
                  <div className="text-right">
                    {selectedItem.gradeScore !== null ? (
                      <div>
                        <span
                          className={`text-[32px] font-mono font-bold leading-none block ${
                            selectedItem.gradeScore >= 80 ? 'text-[#16A34A]' : 'text-[#DC2626]'
                          }`}
                        >
                          {selectedItem.gradeScore}
                        </span>
                        <span className="text-[22px] text-[#64748B] block mt-0.5">
                          / 100 คะแนน
                        </span>
                      </div>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-[22px] font-medium bg-amber-50 text-[#D97706] border border-amber-200">
                        อยู่ระหว่างรอประเมินผล
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* 4. รายละเอียดหลักสูตรและข้อมูลการเรียน */}
              <div>
                <h5 className="text-[22px] font-bold text-[#142B4A] mb-2">
                  รายละเอียดหลักสูตร
                </h5>
                <div className="bg-white rounded-xl p-4 border border-[#E2E8F0] shadow-2xs space-y-3">
                  {/* ชื่อหลักสูตร 20px Semi-bold */}
                  <div className="border-b border-slate-100 pb-2.5">
                    <span className="text-[21px] text-[#64748B] block">หลักสูตรที่เข้ารับการอบรม:</span>
                    <h6 className="text-[20px] font-semibold text-[#142B4A] leading-snug">
                      {selectedItem.courseName}
                    </h6>
                    <span className="text-[21px] text-[#64748B]">{selectedItem.courseBatch}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[22px]">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-slate-400 shrink-0" />
                      <div>
                        <span className="text-[#64748B] block text-[21px]">วันที่เริ่มเข้าร่วม</span>
                        <strong className="font-semibold text-[#1E293B]">{selectedItem.startDate}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Award className="w-5 h-5 text-slate-400 shrink-0" />
                      <div>
                        <span className="text-[#64748B] block text-[21px]">วิทยากร / ผู้สอน</span>
                        <strong className="font-semibold text-[#1E293B]">{selectedItem.instructor || '-'}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin className="w-5 h-5 text-slate-400 shrink-0" />
                      <div>
                        <span className="text-[#64748B] block text-[21px]">สถานที่อบรม</span>
                        <strong className="font-semibold text-[#1E293B]">{selectedItem.location || 'ศูนย์ฝึกอบรม TBL'}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Building2 className="w-5 h-5 text-slate-400 shrink-0" />
                      <div>
                        <span className="text-[#64748B] block text-[21px]">ศูนย์ / สังกัด</span>
                        <strong className="font-semibold text-[#1E293B]">{selectedItem.branch || 'สำนักงานใหญ่ TBL'}</strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                      <div>
                        <span className="text-[#64748B] block text-[21px]">วันที่เรียนเสร็จ</span>
                        <strong className="font-semibold text-[#1E293B]">
                          {selectedItem.completedDate || selectedItem.rawCompletedDate || '-'}
                        </strong>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Clock className="w-5 h-5 text-amber-500 shrink-0" />
                      <div>
                        <span className="text-[#64748B] block text-[21px]">วันหมดอายุ</span>
                        <strong className="font-semibold text-[#1E293B]">
                          {selectedItem.expiryDate || selectedItem.rawExpiryDate || '-'}
                        </strong>
                      </div>
                    </div>
                  </div>

                  {selectedItem.note && (
                    <div className="pt-2.5 border-t border-slate-100 text-[21px]">
                      <span className="text-[#64748B] block text-[19px]">หมายเหตุ</span>
                      <p className="text-[#1E293B] font-medium mt-0.5">{selectedItem.note}</p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-white border-t border-[#E2E8F0] px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    if (showToast) showToast(`พิมพ์วุฒิบัตรการอบรมของ ${selectedItem.name} แล้ว`);
                    setSelectedItem(null);
                  }}
                  disabled={selectedItem.status !== 'completed'}
                  className="px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#1E293B] font-semibold text-[22px] flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-2xs"
                >
                  <Printer className="w-4.5 h-4.5 text-slate-500" />
                  <span>พิมพ์วุฒิบัตร (Certificate)</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleOpenEdit(selectedItem);
                    setSelectedItem(null);
                  }}
                  className="px-3.5 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#2563EB] font-semibold text-[22px] flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                  title="แก้ไขผลความคืบหน้า"
                >
                  <Edit3 className="w-4.5 h-4.5" />
                  <span>แก้ไขผล</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-6 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white font-semibold text-[20px] transition-all shadow-xs cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 7. QUICK EDIT PROGRESS & STATUS MODAL (เชื่อมโยงสถานะและหลักสูตรใหม่)     */}
      {/* ===================================================================== */}
      {editItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150 font-thai">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#E2E8F0] overflow-hidden">
            <div className="bg-[#142B4A] text-white px-5 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Edit3 className="w-5 h-5 text-sky-300" />
                <h3 className="text-[20px] font-bold">บันทึกผลและกำหนดสถานะการอบรม</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
              <div>
                <p className="text-[21px] text-[#64748B]">พนักงาน:</p>
                <p className="text-[20px] font-bold text-[#142B4A]">{editItem.name} ({editItem.empId})</p>
                <p className="text-[21px] text-slate-600 mt-0.5">{editItem.dept}</p>
              </div>

              {/* Course Selector (เชื่อมโยง activeCourses) */}
              <div className="space-y-1.5">
                <label className="text-[22px] font-semibold text-[#1E293B]">หลักสูตรการอบรม:</label>
                <div className="relative">
                  <select
                    value={editCourseName}
                    onChange={(e) => setEditCourseName(e.target.value)}
                    className="w-full appearance-none pl-3.5 pr-8 py-2 rounded-xl border border-slate-300 bg-white text-[21px] font-semibold text-slate-800 cursor-pointer focus:outline-none focus:border-[#2563EB]"
                  >
                    {activeCourses.map((c) => (
                      <option key={c.code} value={c.name}>
                        {c.code} - {c.name} ({c.totalHours} ชม.)
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              {/* Progress Slider */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-[22px] font-semibold text-[#1E293B]">เปอร์เซ็นต์ความคืบหน้า:</label>
                  <span className="text-[22px] font-bold font-mono text-[#16A34A]">{editProgress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  step="5"
                  value={editProgress}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setEditProgress(val);
                    if (val === 100) setEditStatus('completed');
                    else if (val === 0) setEditStatus('not_started');
                    else if (val > 0 && editStatus === 'not_started') setEditStatus('in_progress');
                  }}
                  className="w-full accent-[#2563EB] cursor-pointer"
                />
              </div>

              {/* Status Selector (เชื่อมโยง activeStatuses ทั้งหมด) */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-[22px] font-semibold text-[#1E293B]">สถานะการอบรม:</label>
                  <span className="text-[19px] text-slate-500">เลือกจากสถานะที่เปิดใช้งาน</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {activeStatuses.map((st) => {
                    const isSelected = editStatus === st.key;
                    const col = STATUS_COLORS[st.colorKey] || STATUS_COLORS.blue;
                    return (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => {
                          setEditStatus(st.key);
                          if (st.key === 'completed') setEditProgress(100);
                          else if (st.key === 'not_started') setEditProgress(0);
                        }}
                        className={`py-2 px-2 rounded-xl border text-[21px] font-bold transition-all cursor-pointer flex flex-col items-center gap-1 ${
                          isSelected
                            ? `${col.badgeBg} border-current ${col.badgeText} shadow-xs ring-1 ring-current`
                            : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {renderStatusIcon(st.iconName, `w-4.5 h-4.5 ${isSelected ? col.badgeText : 'text-slate-500'}`)}
                        <span className="truncate max-w-full text-center">{st.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hours Completed & Score */}
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="text-[21px] font-semibold text-slate-700 block mb-1">ชั่วโมงเรียนสะสม (ชม.)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={editHours}
                    onChange={(e) => setEditHours(Number(e.target.value))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-300 font-mono text-[21px] font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[21px] font-semibold text-slate-700 block mb-1">คะแนนผลสอบ (ถ้ามี)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    placeholder="ยังไม่มีผลคะแนน"
                    value={editGradeScore}
                    onChange={(e) => setEditGradeScore(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-300 font-mono text-[21px] font-bold text-slate-800"
                  />
                </div>
              </div>
            </div>

            <div className="bg-[#FAFBFD] border-t border-[#E2E8F0] px-5 py-3.5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="px-4 py-2 rounded-xl border border-[#CBD5E1] hover:bg-slate-50 text-[#1E293B] font-semibold text-[21px] cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleSaveProgress}
                className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[21px] shadow-xs cursor-pointer"
              >
                บันทึกการเปลี่ยนแปลง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 8. MODAL: + เพิ่มสถานะใหม่ (SECTION 2)                                 */}
      {/* ===================================================================== */}
      {isNewStatusModalOpen && (
        <div className="font-thai fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-[520px] w-full shadow-2xl border border-slate-200/90 overflow-visible animate-in zoom-in-95 duration-150">
            {/* Header แบบไล่เฉดกรมท่า-น้ำเงิน ดูทันสมัยและเป็นมิตร */}
            <div className="bg-gradient-to-r from-[#142B4A] via-[#1B3A63] to-[#1D4ED8] px-5 py-4 rounded-t-2xl flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9.5 h-9.5 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0 shadow-2xs">
                  <Tag className="w-4.5 h-4.5 text-sky-300" />
                </div>
                <div className="min-w-0">
                  <h3
                    className="text-[20px] font-bold tracking-tight leading-snug truncate"
                    style={{ color: '#FFFFFF' }}
                  >
                    เพิ่มสถานะหลักสูตรใหม่
                  </h3>
                  <div
                    className="text-[21px] font-normal leading-tight mt-0.5 truncate"
                    style={{ color: 'rgba(226, 232, 240, 0.9)' }}
                  >
                    เชื่อมโยงข้อมูลพนักงาน หลักสูตรในระบบ และสถานะการเรียนรู้
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsNewStatusModalOpen(false)}
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/90 hover:text-white cursor-pointer transition-colors shrink-0"
                title="ปิดหน้าต่าง"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewStatus}>
              <div className="p-5 space-y-4 max-h-[74vh] overflow-y-auto">
                {/* ========================================================= */}
                {/* ส่วนที่ 1: ค้นหาและเลือกพนักงาน (Autocomplete Dropdown)     */}
                {/* ========================================================= */}
                <div className="bg-slate-50/85 rounded-xl border border-slate-200/80 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[22px] font-bold text-[#142B4A]">
                      <span className="w-6 h-6 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center shrink-0">
                        <UserCheck className="w-3.5 h-3.5" />
                      </span>
                      <span>
                        1. ค้นหาพนักงาน <span className="text-rose-500">*</span>
                      </span>
                    </div>
                    {isLoadingModalRefs && (
                      <span className="text-[21px] text-slate-400 inline-flex items-center gap-1">
                        <Loader2 className="w-3 h-3 animate-spin" />
                        กำลังโหลดข้อมูล...
                      </span>
                    )}
                  </div>

                  {/* แสดงการ์ดพนักงานที่เลือกแล้วชัดเจน หรือแสดงช่องค้นหา Autocomplete */}
                  {newStatusForm.selectedEmployee ? (
                    <div className="flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl bg-blue-50/90 border border-blue-200 shadow-2xs">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8.5 h-8.5 rounded-full bg-[#2563EB] text-white text-[21px] font-bold flex items-center justify-center shrink-0">
                          {newStatusForm.selectedEmployee.initial ||
                            newStatusForm.selectedEmployee.name?.slice(0, 2) ||
                            'พ'}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="text-[22px] font-bold text-[#142B4A] truncate">
                              {newStatusForm.selectedEmployee.name}
                            </span>
                            <span className="text-[21px] font-bold px-2 py-0.2 rounded-md bg-white text-[#2563EB] border border-blue-200">
                              {newStatusForm.selectedEmployee.empId}
                            </span>
                          </div>
                          <div className="text-[21px] font-normal text-slate-500 truncate mt-0.5">
                            {newStatusForm.selectedEmployee.dept} • {newStatusForm.selectedEmployee.regional}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={handleClearSelectedEmployee}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-rose-50 text-slate-500 hover:text-rose-600 border border-slate-200 hover:border-rose-200 text-[21px] font-bold transition-colors cursor-pointer shrink-0"
                        title="เปลี่ยนพนักงาน"
                      >
                        เปลี่ยน
                      </button>
                    </div>
                  ) : (
                    <div className="relative">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="course-status-employee"
                        type="text"
                        autoComplete="off"
                        placeholder="พิมพ์ชื่อผู้ใช้ หรือรหัสพนักงาน (เช่น EMP001)..."
                        value={empSearchQuery}
                        onFocus={() => setIsEmpDropdownOpen(true)}
                        onChange={(e) => {
                          setNewStatusError('');
                          setEmpSearchQuery(e.target.value);
                          setIsEmpDropdownOpen(true);
                        }}
                        className="w-full h-10 pl-9.5 pr-8 rounded-xl border border-slate-300 bg-white text-[22px] font-normal text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all"
                      />
                      {empSearchQuery && (
                        <button
                          type="button"
                          onClick={() => {
                            setEmpSearchQuery('');
                            setIsEmpDropdownOpen(true);
                          }}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer p-0.5"
                          title="ล้างคำค้นหา"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {/* Autocomplete Dropdown รายชื่อพนักงานจากฐานข้อมูลจริง */}
                      {isEmpDropdownOpen && (
                        <div className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white shadow-lg max-h-48 overflow-y-auto divide-y divide-slate-100">
                          {filteredEmployeesForModal.length > 0 ? (
                            filteredEmployeesForModal.map((emp) => (
                              <button
                                key={emp.empId}
                                type="button"
                                onClick={() => handleSelectEmployeeForStatus(emp)}
                                className="w-full px-3.5 py-2.5 text-left hover:bg-blue-50/80 transition-colors cursor-pointer flex items-center justify-between gap-2"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <span className="w-7.5 h-7.5 rounded-full bg-slate-100 text-[#142B4A] text-[21px] font-bold flex items-center justify-center shrink-0">
                                    {emp.initial || emp.name?.slice(0, 2) || 'พ'}
                                  </span>
                                  <div className="min-w-0">
                                    <div className="text-[22px] font-bold text-slate-800 truncate">
                                      {emp.name}
                                    </div>
                                    <div className="text-[21px] font-normal text-slate-500 truncate">
                                      {emp.dept}
                                    </div>
                                  </div>
                                </div>
                                <span className="text-[21px] font-bold px-2 py-0.5 rounded-md bg-blue-50 text-[#2563EB] border border-blue-200/70 shrink-0">
                                  {emp.empId}
                                </span>
                              </button>
                            ))
                          ) : (
                            <div className="px-3.5 py-3 text-center text-[21px] font-normal text-slate-400">
                              ไม่พบข้อมูลพนักงานที่ตรงกับ "{empSearchQuery}"
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ========================================================= */}
                {/* ส่วนที่ 2: เลือกรหัสและชื่อหลักสูตร (Searchable Dropdown)  */}
                {/* ========================================================= */}
                <div className="bg-slate-50/85 rounded-xl border border-slate-200/80 p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[22px] font-bold text-[#142B4A]">
                      <span className="w-6 h-6 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                        <BookOpen className="w-3.5 h-3.5" />
                      </span>
                      <span>
                        2. เลือกหลักสูตร <span className="text-rose-500">*</span>
                      </span>
                    </div>

                    {/* ปุ่มเพิ่มหลักสูตรใหม่ในหน้านี้เลย */}
                    <button
                      type="button"
                      onClick={handleOpenNewCourseFromStatusModal}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#2563EB] border border-blue-200/90 text-[21px] font-bold transition-all cursor-pointer shadow-2xs active:scale-[0.98]"
                      title="เปิดฟอร์มเพิ่มหลักสูตรใหม่เข้าสู่ระบบ"
                    >
                      <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
                      <span>เพิ่มหลักสูตรใหม่</span>
                    </button>
                  </div>

                  {/* หากยังไม่ได้เลือกพนักงาน ให้ปิดใช้งาน Dropdown และแจ้งให้เลือกพนักงานก่อน */}
                  {!newStatusForm.selectedEmployee ? (
                    <div className="space-y-1.5">
                      <button
                        type="button"
                        disabled
                        className="w-full h-10 px-3.5 rounded-xl border border-slate-200 bg-slate-100/90 text-slate-400 text-[22px] font-normal flex items-center justify-between cursor-not-allowed"
                      >
                        <span className="truncate">เลือกหลักสูตร (รหัส | ชื่อหลักสูตร)</span>
                        <ChevronDown className="w-4 h-4 shrink-0 text-slate-300" />
                      </button>
                      <div className="flex items-center gap-1.5 text-[21px] font-normal text-amber-700 bg-amber-50/90 border border-amber-200/80 rounded-lg px-2.5 py-1.5">
                        <Info className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                        <span>กรุณาค้นหาและเลือกพนักงานก่อน จึงจะสามารถเลือกหลักสูตรได้</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {/* ปุ่มเปิด Searchable Course Dropdown */}
                      <button
                        type="button"
                        onClick={() => setIsCourseDropdownOpen((prev) => !prev)}
                        className={`w-full min-h-10 px-3.5 py-2 rounded-xl border text-left flex items-center justify-between gap-2 transition-all cursor-pointer ${
                          isCourseDropdownOpen
                            ? 'border-[#2563EB] ring-2 ring-[#2563EB]/20 bg-white'
                            : newStatusForm.selectedCourse
                            ? 'border-indigo-200 bg-white text-slate-800 hover:border-indigo-300'
                            : 'border-slate-300 bg-white text-slate-400 hover:border-slate-400'
                        }`}
                      >
                        {newStatusForm.selectedCourse ? (
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="text-[21px] font-bold px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-700 border border-indigo-200 shrink-0">
                              {newStatusForm.selectedCourse.code}
                            </span>
                            <span className="text-slate-300 shrink-0">|</span>
                            <span className="text-[22px] font-normal text-slate-800 truncate">
                              {newStatusForm.selectedCourse.name}
                            </span>
                          </div>
                        ) : (
                          <span className="text-[22px] font-normal truncate">
                            คลิกเพื่อค้นหาและเลือกหลักสูตร ({availableCoursesForModal.length} หลักสูตร)
                          </span>
                        )}
                        <ChevronDown
                          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                            isCourseDropdownOpen ? 'rotate-180 text-[#2563EB]' : ''
                          }`}
                        />
                      </button>

                      {/* Searchable Dropdown รายการหลักสูตรจริงจากระบบ */}
                      {isCourseDropdownOpen && (
                        <div className="rounded-xl border border-slate-200 bg-white shadow-lg overflow-hidden">
                          {/* ช่องค้นหาหลักสูตรจากรหัสหรือชื่อ */}
                          <div className="p-2 border-b border-slate-100 bg-slate-50/70">
                            <div className="relative">
                              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                type="text"
                                autoFocus
                                placeholder="ค้นหาจากรหัสหลักสูตร หรือชื่อหลักสูตร..."
                                value={courseSearchQuery}
                                onChange={(e) => setCourseSearchQuery(e.target.value)}
                                className="w-full h-9 pl-8.5 pr-7 rounded-lg border border-slate-300 bg-white text-[22px] font-normal text-slate-800 placeholder-slate-400 focus:outline-none focus:border-[#2563EB]"
                              />
                              {courseSearchQuery && (
                                <button
                                  type="button"
                                  onClick={() => setCourseSearchQuery('')}
                                  className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </div>

                          <div className="max-h-48 overflow-y-auto divide-y divide-slate-100">
                            {filteredCoursesForModal.length > 0 ? (
                              filteredCoursesForModal.map((course) => {
                                const isSelected =
                                  newStatusForm.selectedCourse?.code === course.code;
                                const alreadyAssigned = isEmployeeCourseDuplicate(
                                  newStatusForm.selectedEmployee.empId,
                                  course.code,
                                  course.name
                                );
                                return (
                                  <button
                                    key={course.code}
                                    type="button"
                                    onClick={() => handleSelectCourseForStatus(course)}
                                    className={`w-full px-3.5 py-2.5 text-left transition-colors cursor-pointer flex items-center justify-between gap-2 ${
                                      isSelected
                                        ? 'bg-blue-50/90'
                                        : 'hover:bg-slate-50'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2 min-w-0">
                                      <span className="text-[21px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-[#142B4A] shrink-0">
                                        {course.code}
                                      </span>
                                      <span className="text-slate-300 shrink-0">|</span>
                                      <span className="text-[22px] font-normal text-slate-800 truncate">
                                        {course.name}
                                      </span>
                                    </div>
                                    <div className="flex items-center gap-1.5 shrink-0">
                                      {alreadyAssigned && (
                                        <span className="text-[19px] px-1.5 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-200 font-bold">
                                          มีข้อมูลแล้ว
                                        </span>
                                      )}
                                      {isSelected && (
                                        <Check className="w-4 h-4 text-[#2563EB]" />
                                      )}
                                    </div>
                                  </button>
                                );
                              })
                            ) : (
                              <div className="px-3.5 py-3 text-center text-[21px] font-normal text-slate-400">
                                ไม่พบหลักสูตรที่ตรงกับ "{courseSearchQuery}"
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* ========================================================= */}
                {/* ส่วนที่ 3: เลือกสถานะจาก Checkbox ที่ระบบกำหนด (4 รายการ) */}
                {/* ========================================================= */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[22px] font-bold text-[#142B4A]">
                      <span className="w-6 h-6 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                        <CheckSquare className="w-3.5 h-3.5" />
                      </span>
                      <span>
                        3. เลือกสถานะการเรียนรู้ <span className="text-rose-500">*</span>
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[21px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-bold">
                        {newStatusForm.selectedStatuses.length}/{COURSE_STATUS_PRESETS.length}
                      </span>
                      <button
                        type="button"
                        onClick={handleToggleAllPresetStatuses}
                        className="text-[21px] font-bold text-[#2563EB] hover:text-[#1D4ED8] hover:underline cursor-pointer"
                      >
                        {newStatusForm.selectedStatuses.length === COURSE_STATUS_PRESETS.length
                          ? 'ล้างที่เลือก'
                          : 'เลือกทั้งหมด'}
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {COURSE_STATUS_PRESETS.map((preset) => {
                      const col = STATUS_COLORS[preset.colorKey] || STATUS_COLORS.blue;
                      const isChecked = newStatusForm.selectedStatuses.includes(preset.key);
                      return (
                        <label
                          key={preset.key}
                          className={`group flex items-center gap-3 px-3.5 py-2.5 rounded-xl border cursor-pointer transition-all select-none ${
                            isChecked
                              ? `${col.badgeBg} ${col.badgeBorder} shadow-2xs`
                              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => handleTogglePresetStatus(preset.key)}
                            className="sr-only"
                          />
                          <span
                            className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${
                              isChecked
                                ? `${col.chipBg} border-transparent text-white shadow-2xs`
                                : 'bg-white border-slate-300 group-hover:border-slate-400'
                            }`}
                          >
                            {isChecked && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                          </span>

                          <div className="flex items-center gap-2 min-w-0 flex-1">
                            <span className={`w-2.5 h-2.5 rounded-full shrink-0 ${col.dot}`} />
                            <span
                              className={`text-[22px] font-normal truncate ${
                                isChecked ? col.badgeText : 'text-slate-700'
                              }`}
                            >
                              {preset.label}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>

                {/* ข้อความแจ้งเตือนกรณีกรอกไม่ครบหรือข้อมูลซ้ำ */}
                {newStatusError && (
                  <div className="px-3.5 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[21px] font-normal flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
                    <span>{newStatusError}</span>
                  </div>
                )}
              </div>

              {/* Footer Action Bar */}
              <div className="bg-slate-50/90 border-t border-slate-200/80 rounded-b-2xl px-5 py-3.5 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsNewStatusModalOpen(false)}
                  className="h-9.5 px-4 rounded-xl border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 text-[22px] font-bold cursor-pointer transition-colors"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={isSavingNewStatus}
                  className="h-9.5 px-5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] hover:from-[#1D4ED8] hover:to-[#1E40AF] disabled:opacity-60 text-white text-[22px] font-bold shadow-sm shadow-blue-500/20 cursor-pointer transition-all inline-flex items-center gap-1.5 active:scale-[0.98]"
                >
                  {isSavingNewStatus ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4 stroke-[2.5]" />
                  )}
                  <span>{isSavingNewStatus ? 'กำลังบันทึก...' : 'บันทึกสถานะ'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 9. MODAL: + เพิ่มหลักสูตรใหม่ (SECTION 3)                                */}
      {/* ===================================================================== */}
      {isNewCourseModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150 font-thai">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-[#E2E8F0] overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="bg-[#142B4A] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-5 h-5 text-sky-400" />
                <h3 className="text-[22px] font-bold">เพิ่มหลักสูตรการเรียนรู้ใหม่</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsNewCourseModalOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewCourse} className="p-6 space-y-4 max-h-[82vh] overflow-y-auto">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* รหัสหลักสูตร */}
                <div>
                  <label className="text-[21px] font-semibold text-[#142B4A] block mb-1">
                    รหัสหลักสูตร *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น TRN-109"
                    value={newCourseForm.code}
                    onChange={(e) => setNewCourseForm((p) => ({ ...p, code: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 font-mono font-bold text-[22px] text-[#2563EB] focus:outline-none focus:border-[#2563EB]"
                  />
                </div>

                {/* ชื่อหลักสูตร */}
                <div className="sm:col-span-2">
                  <label className="text-[21px] font-semibold text-[#142B4A] block mb-1">
                    ชื่อหลักสูตร *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="เช่น การขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง..."
                    value={newCourseForm.name}
                    onChange={(e) => setNewCourseForm((p) => ({ ...p, name: e.target.value }))}
                    className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-[22px] text-slate-800 focus:outline-none focus:border-[#2563EB]"
                  />
                </div>
              </div>

              {/* รายละเอียดหลักสูตร */}
              <div>
                <label className="text-[21px] font-semibold text-[#142B4A] block mb-1">
                  รายละเอียดหลักสูตร
                </label>
                <textarea
                  rows={2}
                  placeholder="อธิบายเนื้อหา วัตถุประสงค์ หรือกลุ่มเป้าหมายของหลักสูตร..."
                  value={newCourseForm.description}
                  onChange={(e) => setNewCourseForm((p) => ({ ...p, description: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-[21px] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* หน่วยงานหรือผู้รับผิดชอบ */}
              <div>
                <label className="text-[21px] font-semibold text-[#142B4A] block mb-1">
                  หน่วยงานหรือผู้รับผิดชอบ
                </label>
                <input
                  type="text"
                  placeholder="เช่น ฝ่ายปฏิบัติการขนส่ง Fleet, ฝ่ายความปลอดภัย..."
                  value={newCourseForm.department}
                  onChange={(e) => setNewCourseForm((p) => ({ ...p, department: e.target.value }))}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-[21px] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {/* จำนวนชั่วโมงเรียน & เกณฑ์คะแนนผ่าน */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[21px] font-semibold text-[#142B4A] block mb-1">
                    จำนวนชั่วโมงเรียน (ชม.) *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max="200"
                    required
                    value={newCourseForm.totalHours}
                    onChange={(e) => setNewCourseForm((p) => ({ ...p, totalHours: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-[22px] font-bold text-slate-800"
                  />
                </div>
                <div>
                  <label className="text-[21px] font-semibold text-[#142B4A] block mb-1">
                    เกณฑ์คะแนนผ่าน (เต็ม 100)
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    value={newCourseForm.passScore}
                    onChange={(e) => setNewCourseForm((p) => ({ ...p, passScore: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-[22px] font-bold text-slate-800"
                  />
                </div>
              </div>

              {/* สถานะหลักสูตร (เปิดใช้งาน / ปิดใช้งาน) */}
              <div className="pt-1 flex items-center justify-between border-t border-slate-100">
                <div>
                  <span className="text-[21px] font-semibold text-[#142B4A] block">เปิดใช้งานหลักสูตรนี้ทันที</span>
                  <span className="text-[19px] text-[#64748B]">หลักสูตรที่เปิดใช้งานจะแสดงในตัวกรองและเมนูกำหนดหลักสูตร</span>
                </div>
                <button
                  type="button"
                  onClick={() => setNewCourseForm((p) => ({ ...p, isActive: !p.isActive }))}
                  className={`w-12 h-6.5 rounded-full transition-colors relative cursor-pointer ${
                    newCourseForm.isActive ? 'bg-[#2563EB]' : 'bg-slate-300'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform absolute top-0.5 ${
                      newCourseForm.isActive ? 'right-0.5' : 'left-0.5'
                    }`}
                  />
                </button>
              </div>

              {/* Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsNewCourseModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[22px] font-medium cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[22px] font-bold shadow-xs cursor-pointer"
                >
                  บันทึกหลักสูตร
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 10. MODAL: จัดการข้อมูลที่บันทึกไว้ (SECTION 4)                         */}
      {/* ===================================================================== */}
      {isManageModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150 font-thai">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#E2E8F0] overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="bg-[#142B4A] text-white px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                  <Layers className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-white leading-tight">
                    ศูนย์จัดการสถานะและหลักสูตรการอบรม
                  </h3>
                  <p className="text-[21px] text-slate-300 mt-0.5">
                    ดูรายการ แก้ไข และควบคุมการเปิด/ปิดใช้งานสถานะและหลักสูตรทั้งหมด
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingStatusTarget(null);
                  setEditingCourseTarget(null);
                  setIsManageModalOpen(false);
                }}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Sub-Tabs */}
            <div className="bg-[#FAFBFD] border-b border-slate-200 px-6 pt-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setEditingStatusTarget(null);
                    setEditingCourseTarget(null);
                    setManageTab('statuses');
                  }}
                  className={`px-4 py-2 font-bold text-[22px] border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                    manageTab === 'statuses'
                      ? 'border-[#2563EB] text-[#2563EB]'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <Tag className="w-4 h-4" />
                  <span>สถานะการอบรมทั้งหมด</span>
                  <span className="px-2 py-0.2 rounded-full text-[18px] bg-slate-200 text-slate-700">
                    {statuses.length}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setEditingStatusTarget(null);
                    setEditingCourseTarget(null);
                    setManageTab('courses');
                  }}
                  className={`px-4 py-2 font-bold text-[22px] border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
                    manageTab === 'courses'
                      ? 'border-[#2563EB] text-[#2563EB]'
                      : 'border-transparent text-slate-500 hover:text-slate-800'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  <span>หลักสูตรการอบรมทั้งหมด</span>
                  <span className="px-2 py-0.2 rounded-full text-[18px] bg-slate-200 text-slate-700">
                    {courses.length}
                  </span>
                </button>
              </div>

              {manageTab === 'statuses' && !editingStatusTarget && (
                <button
                  type="button"
                  onClick={handleOpenNewStatusModal}
                  className="mb-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563EB] font-bold text-[21px] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>+ เพิ่มสถานะใหม่</span>
                </button>
              )}

              {manageTab === 'courses' && !editingCourseTarget && (
                <button
                  type="button"
                  onClick={handleOpenNewCourseModal}
                  className="mb-1.5 px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-[#2563EB] font-bold text-[21px] transition-colors flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4 stroke-[2.5]" />
                  <span>+ เพิ่มหลักสูตรใหม่</span>
                </button>
              )}
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-4">
              {/* TAB 1: STATUSES */}
              {manageTab === 'statuses' && (
                <>
                  {editingStatusTarget ? (
                    /* Inline Edit Form for Status */
                    <form onSubmit={handleSaveEditStatus} className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                          <Edit3 className="w-5 h-5 text-[#2563EB]" />
                          <h4 className="text-[20px] font-bold text-[#142B4A]">
                            แก้ไขสถานะการอบรม: {editingStatusTarget.label}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingStatusTarget(null)}
                          className="text-slate-500 hover:text-slate-800 text-[21px] cursor-pointer"
                        >
                          ยกเลิกการแก้ไข
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                          <label className="text-[21px] font-semibold text-slate-700 block mb-1">ชื่อสถานะ *</label>
                          <input
                            type="text"
                            required
                            value={editingStatusTarget.label}
                            onChange={(e) => setEditingStatusTarget((p) => ({ ...p, label: e.target.value }))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-[21px] bg-white font-semibold"
                          />
                        </div>
                        <div>
                          <label className="text-[21px] font-semibold text-slate-700 block mb-1">คำอธิบาย</label>
                          <input
                            type="text"
                            value={editingStatusTarget.description}
                            onChange={(e) => setEditingStatusTarget((p) => ({ ...p, description: e.target.value }))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-[21px] bg-white"
                          />
                        </div>
                      </div>

                      {/* Color Palette */}
                      <div>
                        <label className="text-[21px] font-semibold text-slate-700 block mb-1.5">เปลี่ยนสีประจำสถานะ</label>
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {Object.values(STATUS_COLORS).map((col) => {
                            const isSel = editingStatusTarget.colorKey === col.key;
                            return (
                              <button
                                key={col.key}
                                type="button"
                                onClick={() => setEditingStatusTarget((p) => ({ ...p, colorKey: col.key }))}
                                className={`p-2 rounded-xl border text-[18px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer ${
                                  isSel ? 'border-[#2563EB] bg-blue-50/80 ring-2 ring-[#2563EB]/20 font-bold' : 'bg-white border-slate-200'
                                }`}
                              >
                                <span className={`w-3.5 h-3.5 rounded-full ${col.chipBg}`} />
                                <span className="truncate">{col.name.split(' ')[0]}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Icon Palette */}
                      <div>
                        <label className="text-[21px] font-semibold text-slate-700 block mb-1.5">เปลี่ยนไอคอน</label>
                        <div className="grid grid-cols-3 sm:grid-cols-9 gap-1.5">
                          {STATUS_ICONS.map((ic) => {
                            const isSel = editingStatusTarget.iconName === ic.name;
                            return (
                              <button
                                key={ic.name}
                                type="button"
                                onClick={() => setEditingStatusTarget((p) => ({ ...p, iconName: ic.name }))}
                                className={`p-2 rounded-xl border flex flex-col items-center justify-center cursor-pointer ${
                                  isSel ? 'border-[#2563EB] bg-blue-50/80 text-[#2563EB] ring-2 ring-[#2563EB]/20' : 'bg-white border-slate-200 text-slate-600'
                                }`}
                                title={ic.label}
                              >
                                {renderStatusIcon(ic.name, 'w-4.5 h-4.5')}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Active toggle */}
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-[21px] font-semibold text-slate-700">สถานะการเปิดใช้งาน</span>
                        <button
                          type="button"
                          onClick={() => setEditingStatusTarget((p) => ({ ...p, isActive: !p.isActive }))}
                          className={`w-12 h-6.5 rounded-full transition-colors relative cursor-pointer ${
                            editingStatusTarget.isActive ? 'bg-[#2563EB]' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform absolute top-0.5 ${
                              editingStatusTarget.isActive ? 'right-0.5' : 'left-0.5'
                            }`}
                          />
                        </button>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                        <button
                          type="button"
                          onClick={() => setEditingStatusTarget(null)}
                          className="px-4 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-[21px] font-medium"
                        >
                          ยกเลิก
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[21px] font-bold shadow-xs cursor-pointer"
                        >
                          บันทึกการแก้ไข
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Status List Table */
                    <div className="space-y-3">
                      <div className="p-3 bg-blue-50/60 rounded-xl border border-blue-200/80 flex items-start gap-2.5 text-[21px] text-blue-900">
                        <Info className="w-5 h-5 text-[#2563EB] shrink-0 mt-0.5" />
                        <div>
                          <strong>ระบบป้องกันประวัติการอบรมสูญหาย:</strong> หากมีข้อมูลพนักงานใช้งานสถานะนั้นอยู่ จะไม่สามารถลบสถานะออกจากระบบได้ แต่สามารถ <strong>ปิดใช้งาน</strong> เพื่อป้องกันไม่ให้เลือกใช้ใหม่ได้
                        </div>
                      </div>

                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <table className="w-full text-left text-[21px]">
                          <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                            <tr>
                              <th className="py-2.5 px-4">ป้ายสถานะ & ไอคอน</th>
                              <th className="py-2.5 px-3">คำอธิบาย</th>
                              <th className="py-2.5 px-3 text-center">พนักงานใช้งาน</th>
                              <th className="py-2.5 px-3 text-center">สถานะใช้งาน</th>
                              <th className="py-2.5 px-3 text-right">จัดการ</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {statuses.map((st) => {
                              const col = STATUS_COLORS[st.colorKey] || STATUS_COLORS.blue;
                              const inUseCount = statusEmployeeCounts[st.key] || 0;
                              return (
                                <tr key={st.key} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="py-3 px-4 whitespace-nowrap">
                                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[21px] font-medium ${col.badgeBg} ${col.badgeText} border ${col.badgeBorder} shadow-2xs`}>
                                      {renderStatusIcon(st.iconName, `w-4 h-4 ${col.badgeText}`)}
                                      <span>{st.label}</span>
                                    </span>
                                  </td>
                                  <td className="py-3 px-3 text-slate-600 text-[21px]">
                                    {st.description}
                                  </td>
                                  <td className="py-3 px-3 text-center whitespace-nowrap">
                                    {inUseCount > 0 ? (
                                      <span className="px-2.5 py-0.5 rounded-full text-[18px] font-bold bg-blue-100 text-[#2563EB]">
                                        {inUseCount} คน
                                      </span>
                                    ) : (
                                      <span className="text-[18px] text-slate-400">ยังไม่มี</span>
                                    )}
                                  </td>
                                  <td className="py-3 px-3 text-center whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleStatusActive(st.key)}
                                      className={`px-3 py-0.5 rounded-full text-[18px] font-bold cursor-pointer transition-all ${
                                        st.isActive
                                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                          : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                                      }`}
                                      title={st.isActive ? 'คลิกเพื่อปิดใช้งาน' : 'คลิกเพื่อเปิดใช้งาน'}
                                    >
                                      {st.isActive ? '● เปิดใช้งาน' : '○ ปิดใช้งาน'}
                                    </button>
                                  </td>
                                  <td className="py-3 px-3 text-right whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => setEditingStatusTarget({ ...st })}
                                      className="p-1.5 rounded-lg text-slate-500 hover:text-[#2563EB] hover:bg-blue-50 transition-colors cursor-pointer inline-flex items-center gap-1 text-[21px] font-semibold"
                                    >
                                      <Edit3 className="w-4 h-4" />
                                      <span>แก้ไข</span>
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              )}

              {/* TAB 2: COURSES */}
              {manageTab === 'courses' && (
                <>
                  {editingCourseTarget ? (
                    /* Inline Edit Form for Course */
                    <form onSubmit={handleSaveEditCourse} className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4">
                      <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                        <div className="flex items-center gap-2">
                          <Edit3 className="w-5 h-5 text-[#2563EB]" />
                          <h4 className="text-[20px] font-bold text-[#142B4A]">
                            แก้ไขหลักสูตร: {editingCourseTarget.code}
                          </h4>
                        </div>
                        <button
                          type="button"
                          onClick={() => setEditingCourseTarget(null)}
                          className="text-slate-500 hover:text-slate-800 text-[21px] cursor-pointer"
                        >
                          ยกเลิกการแก้ไข
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[21px] font-semibold text-slate-700 block mb-1">รหัสหลักสูตร</label>
                          <input
                            type="text"
                            readOnly
                            value={editingCourseTarget.code}
                            className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-100 font-mono font-bold text-slate-600"
                          />
                        </div>
                        <div className="sm:col-span-2">
                          <label className="text-[21px] font-semibold text-slate-700 block mb-1">ชื่อหลักสูตร *</label>
                          <input
                            type="text"
                            required
                            value={editingCourseTarget.name}
                            onChange={(e) => setEditingCourseTarget((p) => ({ ...p, name: e.target.value }))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-[21px] bg-white font-semibold"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[21px] font-semibold text-slate-700 block mb-1">รายละเอียดหลักสูตร</label>
                        <textarea
                          rows={2}
                          value={editingCourseTarget.description}
                          onChange={(e) => setEditingCourseTarget((p) => ({ ...p, description: e.target.value }))}
                          className="w-full px-3 py-2 rounded-xl border border-slate-300 text-[21px] bg-white"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[21px] font-semibold text-slate-700 block mb-1">หน่วยงาน / ผู้รับผิดชอบ</label>
                          <input
                            type="text"
                            value={editingCourseTarget.department}
                            onChange={(e) => setEditingCourseTarget((p) => ({ ...p, department: e.target.value }))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-[21px] bg-white"
                          />
                        </div>
                        <div>
                          <label className="text-[21px] font-semibold text-slate-700 block mb-1">จำนวนชั่วโมงเรียน</label>
                          <input
                            type="number"
                            min="1"
                            max="200"
                            value={editingCourseTarget.totalHours}
                            onChange={(e) => setEditingCourseTarget((p) => ({ ...p, totalHours: Number(e.target.value) }))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-[21px] bg-white font-bold"
                          />
                        </div>
                        <div>
                          <label className="text-[21px] font-semibold text-slate-700 block mb-1">เกณฑ์ผ่าน (คะแนน)</label>
                          <input
                            type="number"
                            min="0"
                            max="100"
                            value={editingCourseTarget.passScore}
                            onChange={(e) => setEditingCourseTarget((p) => ({ ...p, passScore: Number(e.target.value) }))}
                            className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono text-[21px] bg-white font-bold"
                          />
                        </div>
                      </div>

                      {/* Active toggle */}
                      <div className="flex items-center justify-between pt-2">
                        <span className="text-[21px] font-semibold text-slate-700">สถานะการเปิดใช้งาน</span>
                        <button
                          type="button"
                          onClick={() => setEditingCourseTarget((p) => ({ ...p, isActive: !p.isActive }))}
                          className={`w-12 h-6.5 rounded-full transition-colors relative cursor-pointer ${
                            editingCourseTarget.isActive ? 'bg-[#2563EB]' : 'bg-slate-300'
                          }`}
                        >
                          <span
                            className={`block w-5 h-5 rounded-full bg-white shadow-xs transition-transform transform absolute top-0.5 ${
                              editingCourseTarget.isActive ? 'right-0.5' : 'left-0.5'
                            }`}
                          />
                        </button>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-200">
                        <button
                          type="button"
                          onClick={() => setEditingCourseTarget(null)}
                          className="px-4 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-[21px] font-medium"
                        >
                          ยกเลิก
                        </button>
                        <button
                          type="submit"
                          className="px-5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[21px] font-bold shadow-xs cursor-pointer"
                        >
                          บันทึกการแก้ไข
                        </button>
                      </div>
                    </form>
                  ) : (
                    /* Course List Table */
                    <div className="space-y-3">
                      <div className="p-3 bg-indigo-50/60 rounded-xl border border-indigo-200/80 flex items-start gap-2.5 text-[21px] text-indigo-900">
                        <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
                        <div>
                          <strong>การรักษาประวัติการเรียนรู้:</strong> เมื่อปิดใช้งานหลักสูตร รายวิชานั้นจะไม่ปรากฏให้เลือกใหม่ในฟอร์ม แต่ข้อมูลประวัติการอบรมของพนักงานในอดีตจะยังคงถูกบันทึกไว้อย่างปลอดภัย
                        </div>
                      </div>

                      <div className="border border-slate-200 rounded-xl overflow-hidden">
                        <table className="w-full text-left text-[21px]">
                          <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                            <tr>
                              <th className="py-2.5 px-4 w-28">รหัส</th>
                              <th className="py-2.5 px-3 min-w-[220px]">ชื่อหลักสูตร</th>
                              <th className="py-2.5 px-3">หน่วยงาน</th>
                              <th className="py-2.5 px-2 text-center w-20">ชม.</th>
                              <th className="py-2.5 px-2 text-center w-24">เกณฑ์ผ่าน</th>
                              <th className="py-2.5 px-3 text-center w-28">สถานะ</th>
                              <th className="py-2.5 px-3 text-right w-24">จัดการ</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-100">
                            {courses.map((c) => {
                              const enrolledCount = courseEmployeeCounts[c.name] || 0;
                              return (
                                <tr key={c.code} className="hover:bg-slate-50/80 transition-colors">
                                  <td className="py-3 px-4 font-mono font-bold text-[#2563EB] whitespace-nowrap">
                                    {c.code}
                                  </td>
                                  <td className="py-3 px-3">
                                    <div className="font-semibold text-slate-900 leading-snug">{c.name}</div>
                                    <div className="text-[19px] text-slate-500 line-clamp-1">{c.description}</div>
                                  </td>
                                  <td className="py-3 px-3 text-slate-600 text-[21px] whitespace-nowrap">
                                    {c.department}
                                  </td>
                                  <td className="py-3 px-2 text-center font-mono font-bold text-slate-800">
                                    {c.totalHours}
                                  </td>
                                  <td className="py-3 px-2 text-center font-mono text-[21px] text-emerald-700 font-bold">
                                    {c.passScore} คะแนน
                                  </td>
                                  <td className="py-3 px-3 text-center whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => handleToggleCourseActive(c.code)}
                                      className={`px-3 py-0.5 rounded-full text-[18px] font-bold cursor-pointer transition-all ${
                                        c.isActive
                                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                                          : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
                                      }`}
                                      title={c.isActive ? 'คลิกเพื่อปิดใช้งาน' : 'คลิกเพื่อเปิดใช้งาน'}
                                    >
                                      {c.isActive ? '● เปิดใช้งาน' : '○ ปิดใช้งาน'}
                                    </button>
                                  </td>
                                  <td className="py-3 px-3 text-right whitespace-nowrap">
                                    <button
                                      type="button"
                                      onClick={() => setEditingCourseTarget({ ...c })}
                                      className="p-1.5 rounded-lg text-slate-500 hover:text-[#2563EB] hover:bg-blue-50 transition-colors cursor-pointer inline-flex items-center gap-1 text-[21px] font-semibold"
                                    >
                                      <Edit3 className="w-4 h-4" />
                                      <span>แก้ไข</span>
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-[#FAFBFD] border-t border-slate-200 px-6 py-3 flex items-center justify-between shrink-0">
              <span className="text-[19px] text-slate-500">
                ข้อมูลสถานะและหลักสูตรจะถูกบันทึกและเชื่อมโยงกับฐานข้อมูล TBL REG อัตโนมัติ
              </span>
              <button
                type="button"
                onClick={() => {
                  setEditingStatusTarget(null);
                  setEditingCourseTarget(null);
                  setIsManageModalOpen(false);
                }}
                className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[21px] shadow-xs cursor-pointer"
              >
                เสร็จสิ้น
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* MODAL 11: รายการหลักสูตรที่ยังไม่เรียน (Section 1 ข้อ 3)                  */}
      {/* ===================================================================== */}
      {isUnstudiedCoursesModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in zoom-in-95 duration-150 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="px-6 py-4.5 bg-white border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
                  <BookOpen className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-[#142B4A]">
                    หลักสูตรที่ยังไม่มีประวัติการเข้าเรียน
                  </h3>
                  <p className="text-[21px] text-slate-500">
                    รายการหลักสูตรที่เปิดสอนในระบบ TBL REG แต่ยังไม่มีพนักงานลงทะเบียนเรียน ({unstudiedCourses.length} หลักสูตร)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsUnstudiedCoursesModalOpen(false)}
                className="w-9 h-9 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 overflow-y-auto space-y-4">
              {unstudiedCourses.length === 0 ? (
                <div className="py-12 text-center text-slate-500 space-y-2">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <p className="text-[20px] font-bold text-slate-700">
                    ยอดเยี่ยม! บุคลากรเข้าเรียนครบทุกหลักสูตรในระบบแล้ว
                  </p>
                  <p className="text-[21px] text-slate-400">
                    ไม่มีหลักสูตรที่ค้างอยู่โดยไม่มีผู้ลงทะเบียนเรียน
                  </p>
                </div>
              ) : (
                <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
                  <table className="w-full text-left text-[21px]">
                    <thead className="bg-[#F8FAFC] text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4 w-28">รหัสหลักสูตร</th>
                        <th className="py-2.5 px-3 min-w-[200px]">ชื่อหลักสูตร</th>
                        <th className="py-2.5 px-3">หน่วยงาน</th>
                        <th className="py-2.5 px-2 text-center w-20">ชม.</th>
                        <th className="py-2.5 px-2 text-center w-24">เกณฑ์ผ่าน</th>
                        <th className="py-2.5 px-3 text-center w-28">สถานะ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {unstudiedCourses.map((c) => (
                        <tr key={c.code} className="hover:bg-amber-50/40 transition-colors">
                          <td className="py-3 px-4 font-mono font-bold text-[#2563EB] whitespace-nowrap">
                            {c.code}
                          </td>
                          <td className="py-3 px-3">
                            <div className="font-semibold text-slate-900 leading-snug">{c.name}</div>
                            <div className="text-[19px] text-slate-500 line-clamp-1">{c.description}</div>
                          </td>
                          <td className="py-3 px-3 text-slate-600 text-[21px] whitespace-nowrap">
                            {c.department}
                          </td>
                          <td className="py-3 px-2 text-center font-mono font-bold text-slate-800">
                            {c.totalHours}
                          </td>
                          <td className="py-3 px-2 text-center font-mono text-[21px] text-emerald-700 font-bold">
                            {c.passScore} คะแนน
                          </td>
                          <td className="py-3 px-3 text-center whitespace-nowrap">
                            <span className="px-2.5 py-0.5 rounded-full text-[18px] font-bold bg-amber-100 text-amber-800">
                              ยังไม่มีผู้เรียน
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="bg-[#FAFBFD] border-t border-slate-200 px-6 py-3.5 flex items-center justify-between">
              <span className="text-[19px] text-slate-500">
                ข้อมูลคำนวณจากประวัติการลงทะเบียนจริงในระบบ
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsUnstudiedCoursesModalOpen(false);
                    handleOpenNewCourseModal();
                  }}
                  className="px-4 py-2 rounded-xl border border-blue-200 bg-blue-50 text-[#2563EB] hover:bg-blue-100 font-semibold text-[21px] cursor-pointer"
                >
                  + เพิ่มหลักสูตรใหม่
                </button>
                <button
                  type="button"
                  onClick={() => setIsUnstudiedCoursesModalOpen(false)}
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[21px] shadow-xs cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        </div>
      )}



      {/* ===================================================================== */}
      {/* MODAL 13: รายละเอียดชั่วโมงการเรียนรวม (Section 1 ข้อ 2)                 */}
      {/* ===================================================================== */}
      {isHoursModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-6 py-4.5 bg-white border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-[#16A34A]">
                  <Clock className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-[#142B4A]">
                    สรุปชั่วโมงการเรียนรู้สะสม
                  </h3>
                  <p className="text-[21px] text-slate-500">
                    วิเคราะห์สัดส่วนชั่วโมงการเรียนรู้ของพนักงานในระบบ TBL REG
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsHoursModalOpen(false)}
                className="w-9 h-9 rounded-xl hover:bg-slate-100 text-slate-400 hover:text-slate-700 flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200/80">
                  <div className="text-[19px] text-emerald-800 font-semibold">ชั่วโมงที่สำเร็จแล้ว</div>
                  <div className="text-[26px] font-bold text-[#16A34A]">{totalLearningHours.toLocaleString()} ชม.</div>
                </div>
                <div className="p-3 bg-blue-50 rounded-xl border border-blue-200/80">
                  <div className="text-[19px] text-blue-800 font-semibold">ชั่วโมงเป้าหมายรวม</div>
                  <div className="text-[26px] font-bold text-[#2563EB]">{totalTargetHours.toLocaleString()} ชม.</div>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                  <div className="text-[19px] text-slate-600 font-semibold">เฉลี่ยต่อพนักงาน</div>
                  <div className="text-[26px] font-bold text-slate-800">
                    {(totalLearningHours / (totalUniqueEmployees || 1)).toFixed(1)} ชม.
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-[22px] font-bold text-[#142B4A] mb-2">สรุปตามฝ่าย / แผนก:</h4>
                <div className="border border-slate-200 rounded-xl overflow-hidden">
                  <table className="w-full text-left text-[21px]">
                    <thead className="bg-slate-50 text-slate-700 font-bold border-b border-slate-200">
                      <tr>
                        <th className="py-2.5 px-4">ฝ่าย / หน่วยงาน</th>
                        <th className="py-2.5 px-3 text-center">พนักงาน</th>
                        <th className="py-2.5 px-3 text-center">ชม. สำเร็จ</th>
                        <th className="py-2.5 px-3 text-right">สัดส่วน</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {hoursByDept.map((row) => {
                        const pct = totalLearningHours > 0 ? Math.round((row.completedHours / totalLearningHours) * 100) : 0;
                        return (
                          <tr key={row.dept} className="hover:bg-slate-50/80">
                            <td className="py-2.5 px-4 font-semibold text-slate-800">{row.dept}</td>
                            <td className="py-2.5 px-3 text-center">{row.employeeCount} คน</td>
                            <td className="py-2.5 px-3 text-center font-bold text-[#16A34A]">{row.completedHours} ชม.</td>
                            <td className="py-2.5 px-3 text-right font-mono text-slate-600">{pct}%</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-[#FAFBFD] border-t border-slate-200 px-6 py-3.5 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setIsHoursModalOpen(false)}
                className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[21px] shadow-xs cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* SHARED EXCEL IMPORT MODAL (Single Shared Template - Training Status)  */}
      {/* ===================================================================== */}
      <SharedRegStatusExcelImportModal
        isOpen={isSharedImportModalOpen}
        onClose={() => setIsSharedImportModalOpen(false)}
        scope="training_status"
        onImportSuccess={handleSharedImportSuccess}
        showToast={showToast}
      />

      <UploadedExcelFilesModal
        isOpen={isUploadedFilesOpen}
        onClose={() => setIsUploadedFilesOpen(false)}
        scope="training_status"
        onFilesCountChange={setUploadedFilesCount}
        showToast={showToast}
      />
    </div>
  );
}
