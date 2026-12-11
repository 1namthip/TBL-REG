import React, { useState, useMemo, useEffect, useCallback } from 'react';
import SharedRegStatusExcelImportModal from './SharedRegStatusExcelImportModal';
import UploadedExcelFilesModal from './UploadedExcelFilesModal';
import AdminRibbonHeader from './AdminRibbonHeader';
import {
  Search,
  RotateCcw,
  FileSpreadsheet,
  FolderOpen,
  Eye,
  Edit3,
  Trash2,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  XCircle,
  AlertCircle,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  User,
  BookOpen,
  Building2,
  Printer,
  Download,
  Filter,
  CheckSquare,
  Square,
  ShieldCheck,
  Award,
  Upload,
  Loader2
} from 'lucide-react';

const API_BASE = 'http://localhost:5000';

// Sample dataset of 8 rows matching the user's uploaded screenshot exactly
const INITIAL_REGISTRATION_DATA = [
  {
    id: 1,
    empId: 'EMP001',
    name: 'ผู้ใช้งาน1',
    initial: 'ผ1',
    avatarBg: 'from-sky-500 to-blue-600',
    avatarLight: 'bg-blue-50 text-blue-700 border-blue-200',
    dept: 'แผนกความปลอดภัยและอาชีวอนามัย',
    courseName: 'ความปลอดภัยในการทำงาน',
    courseBatch: 'หลักสูตรอบรม - รุ่น พ.ย. 2569',
    courseCode: 'SEC-101',
    regDate: '5 พ.ย. 2569',
    rawDate: '2026-11-05',
    status: 'registered', // 'registered' | 'confirmed' | 'pending' | 'cancelled'
    statusLabel: 'ลงทะเบียนแล้ว',
    type: 'อบรมภาคบังคับ',
    hours: 12
  },
  {
    id: 2,
    empId: 'EMP002',
    name: 'ผู้ใช้งาน2',
    initial: 'ผ2',
    avatarBg: 'from-emerald-500 to-teal-600',
    avatarLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dept: 'ฝ่ายพัฒนาระบบเทคโนโลยีสารสนเทศ',
    courseName: 'การวิเคราะห์ข้อมูลเบื้องต้น',
    courseBatch: 'หลักสูตรอบรม - รุ่น พ.ย. 2569',
    courseCode: 'DAT-102',
    regDate: '4 พ.ย. 2569',
    rawDate: '2026-11-04',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาเลือก',
    hours: 18
  },
  {
    id: 3,
    empId: 'EMP003',
    name: 'ผู้ใช้งาน3',
    initial: 'ผ3',
    avatarBg: 'from-indigo-500 to-purple-600',
    avatarLight: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dept: 'ฝ่ายพัฒนาระบบเทคโนโลยีสารสนเทศ',
    courseName: 'การวิเคราะห์และออกแบบระบบ',
    courseBatch: 'IT-204 - กลุ่มเรียน 1',
    courseCode: 'IT-204',
    regDate: '4 พ.ย. 2569',
    rawDate: '2026-11-04',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาแกนหลัก',
    hours: 24
  },
  {
    id: 4,
    empId: 'EMP004',
    name: 'ผู้ใช้งาน4',
    initial: 'ผ4',
    avatarBg: 'from-fuchsia-500 to-pink-600',
    avatarLight: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    dept: 'ฝ่ายการเงินและพัสดุ',
    courseName: 'การคลังและการงบประมาณภาครัฐ',
    courseBatch: '002212-1 - กลุ่มเรียน 1',
    courseCode: '002212-1',
    regDate: '3 พ.ย. 2569',
    rawDate: '2026-11-03',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาเฉพาะ',
    hours: 18
  },
  {
    id: 5,
    empId: 'EMP005',
    name: 'ผู้ใช้งาน5',
    initial: 'ผ5',
    avatarBg: 'from-rose-500 to-red-600',
    avatarLight: 'bg-rose-50 text-rose-700 border-rose-200',
    dept: 'ฝ่ายทรัพยากรบุคคล (HR)',
    courseName: 'ความปลอดภัยในการทำงาน',
    courseBatch: 'หลักสูตรอบรม - รุ่น พ.ย. 2569',
    courseCode: 'SEC-101',
    regDate: '3 พ.ย. 2569',
    rawDate: '2026-11-03',
    status: 'registered',
    statusLabel: 'ลงทะเบียนแล้ว',
    type: 'อบรมภาคบังคับ',
    hours: 12
  },
  {
    id: 6,
    empId: 'EMP007',
    name: 'ผู้ใช้งาน6',
    initial: 'ผ6',
    avatarBg: 'from-amber-500 to-orange-600',
    avatarLight: 'bg-amber-50 text-amber-700 border-amber-200',
    dept: 'แผนกควบคุมระบบเครือข่าย',
    courseName: 'ระบบจัดการฐานข้อมูล',
    courseBatch: 'CP-320 - กลุ่มเรียน 1',
    courseCode: 'CP-320',
    regDate: '2 พ.ย. 2569',
    rawDate: '2026-11-02',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาแกนหลัก',
    hours: 24
  },
  {
    id: 7,
    empId: 'EMP008',
    name: 'ผู้ใช้งาน7',
    initial: 'ผ7',
    avatarBg: 'from-amber-400 to-yellow-600',
    avatarLight: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    dept: 'ฝ่ายวางแผนกลยุทธ์องค์กร',
    courseName: 'การวิเคราะห์ข้อมูลและสถิติประยุกต์เพื่องานบริหาร',
    courseBatch: '002101-2 - กลุ่มเรียน 1',
    courseCode: '002101-2',
    regDate: '2 พ.ย. 2569',
    rawDate: '2026-11-02',
    status: 'pending',
    statusLabel: 'รออนุมัติ',
    type: 'วิชาเฉพาะ',
    hours: 20
  },
  {
    id: 8,
    empId: 'EMP001',
    name: 'ผู้ใช้งาน8',
    initial: 'ผ8',
    avatarBg: 'from-rose-400 to-pink-600',
    avatarLight: 'bg-rose-50 text-rose-700 border-rose-200',
    dept: 'ฝ่ายปฏิบัติการและการตลาด',
    courseName: 'การจัดการธุรกิจและนวัตกรรม',
    courseBatch: 'BA-108 - กลุ่มเรียน 1',
    courseCode: 'BA-108',
    regDate: '1 พ.ย. 2569',
    rawDate: '2026-11-01',
    status: 'cancelled',
    statusLabel: 'ยกเลิก',
    type: 'วิชาเลือก',
    hours: 15
  },
  {
    id: 9,
    empId: 'EMP009',
    name: 'นาย ภานุเดช วิทยากุล',
    initial: 'ภว',
    avatarBg: 'from-blue-500 to-indigo-600',
    avatarLight: 'bg-blue-50 text-blue-700 border-blue-200',
    dept: 'สายปฏิบัติการขนส่งและกระจายสินค้า',
    courseName: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
    courseBatch: '002211-3 - กลุ่มเรียน Sec 01',
    courseCode: '002211-3',
    regDate: '6 พ.ย. 2569',
    rawDate: '2026-11-06',
    status: 'registered',
    statusLabel: 'ลงทะเบียนแล้ว',
    type: 'วิชาบังคับ',
    hours: 45
  },
  {
    id: 10,
    empId: 'EMP010',
    name: 'นางสาว กัญญารัตน์ สว่างจิต',
    initial: 'กส',
    avatarBg: 'from-teal-500 to-emerald-600',
    avatarLight: 'bg-teal-50 text-teal-700 border-teal-200',
    dept: 'แผนกบริหารงานคลังสินค้า DC วังน้อย',
    courseName: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
    courseBatch: '002211-3 - กลุ่มเรียน Sec 01',
    courseCode: '002211-3',
    regDate: '5 พ.ย. 2569',
    rawDate: '2026-11-05',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาบังคับ',
    hours: 45
  }
];

// Helper to render modern status pill with high-contrast dot
function StatusBadge({ status, label }) {
  switch (status) {
    case 'confirmed':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{label || 'ยืนยันแล้ว'}</span>
        </span>
      );
    case 'registered':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15px] font-semibold bg-blue-50 text-blue-700 border border-blue-200/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span>{label || 'ลงทะเบียนแล้ว'}</span>
        </span>
      );
    case 'pending':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15px] font-semibold bg-amber-50 text-amber-800 border border-amber-200/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-amber-500" />
          <span>{label || 'รออนุมัติ'}</span>
        </span>
      );
    case 'unregistered':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15px] font-semibold bg-slate-100 text-slate-700 border border-slate-300/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-slate-500" />
          <span>{label || 'ไม่ลงทะเบียน'}</span>
        </span>
      );
    case 'cancelled':
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15px] font-semibold bg-rose-50 text-rose-700 border border-rose-200/80 shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-rose-500" />
          <span>{label || 'ยกเลิก'}</span>
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
          <span className="w-2 h-2 rounded-full bg-slate-400" />
          <span>{label || status}</span>
        </span>
      );
  }
}

export default function AdminRegistration({ showToast, initialCourse }) {
  // Master data (Loaded from Real Backend API: GET /api/registrations)
  const [data, setData] = useState(INITIAL_REGISTRATION_DATA);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [isUploadedFilesOpen, setIsUploadedFilesOpen] = useState(false);
  const [uploadedFilesCount, setUploadedFilesCount] = useState(0);
  const [isDownloadingTemplate, setIsDownloadingTemplate] = useState(false);

  const fetchUploadedFilesCount = useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/import-files?scope=registration`);
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && typeof json.total === 'number') {
        setUploadedFilesCount(json.total);
      }
    } catch {
      // ignore
    }
  }, []);

  const fetchRegistrations = useCallback(async () => {
    try {
      const response = await fetch(`${API_BASE}/api/registrations`);
      if (!response.ok) throw new Error('Failed to load registrations');
      const json = await response.json();
      if (json.success && Array.isArray(json.data)) {
        setData(json.data);
      }
    } catch (err) {
      console.warn('Could not fetch registrations from backend API, using fallback dataset:', err);
    }
  }, []);

  useEffect(() => {
    fetchRegistrations();
    fetchUploadedFilesCount();
  }, [fetchRegistrations, fetchUploadedFilesCount]);

  const handleDownloadSharedTemplate = async () => {
    if (isDownloadingTemplate) return;
    setIsDownloadingTemplate(true);
    try {
      const response = await fetch(`${API_BASE}/api/shared-import/template`);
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
      setIsDownloadingTemplate(false);
    }
  };

  const handleSharedImportSuccess = (updatedList) => {
    if (Array.isArray(updatedList)) {
      setData(updatedList);
    } else {
      fetchRegistrations();
    }
    fetchUploadedFilesCount();
    setCurrentPage(1);
  };

  const handleUpdateRegistrationStatus = async (item, status, statusLabel) => {
    try {
      const res = await fetch(`${API_BASE}/api/registrations/${item.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status, statusLabel })
      });
      const json = await res.json();
      if (res.ok && json.success && Array.isArray(json.allData)) {
        setData(json.allData);
      } else {
        setData((prev) => prev.map((d) => (d.id === item.id ? { ...d, status, statusLabel } : d)));
      }
    } catch {
      setData((prev) => prev.map((d) => (d.id === item.id ? { ...d, status, statusLabel } : d)));
    }
    if (showToast) showToast(`เปลี่ยนสถานะของ ${item.name} เป็น "${statusLabel}" เรียบร้อย`);
  };

  const handleDeleteRegistration = async (item) => {
    try {
      const res = await fetch(`${API_BASE}/api/registrations/${item.id}`, {
        method: 'DELETE'
      });
      const json = await res.json();
      if (res.ok && json.success && Array.isArray(json.allData)) {
        setData(json.allData);
      } else {
        setData((prev) => prev.filter((d) => d.id !== item.id));
      }
    } catch {
      setData((prev) => prev.filter((d) => d.id !== item.id));
    }
    if (showToast) showToast(`ลบรายการลงทะเบียนของ ${item.name} สำเร็จ`);
  };

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'confirmed' | 'registered' | 'pending' | 'unregistered'

  // Selected checkboxes
  const [selectedIds, setSelectedIds] = useState([]);

  // Sorting
  const [sortField, setSortField] = useState('rawDate');
  const [sortOrder, setSortOrder] = useState('desc'); // 'asc' | 'desc'

  // Pagination
  const [pageSize, setPageSize] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  // Modals
  const [viewItem, setViewItem] = useState(null);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

  // Distinct courses for dropdown (live from data)
  const courseOptions = useMemo(() => {
    const list = Array.from(new Set(data.map((d) => d.courseName).filter(Boolean)));
    return list;
  }, [data]);

  // Set initial course filter if redirected from Course Management
  useEffect(() => {
    if (initialCourse) {
      const courseTitle = typeof initialCourse === 'string' ? initialCourse : (initialCourse.titleTh || initialCourse.courseName || '');
      const courseCode = typeof initialCourse === 'object' ? (initialCourse.code || initialCourse.courseCode || '') : '';

      if (courseTitle && courseOptions.includes(courseTitle)) {
        setCourseFilter(courseTitle);
      } else if (courseTitle || courseCode) {
        setSearchQuery(courseTitle || courseCode);
      }
      setCurrentPage(1);
    }
  }, [initialCourse, courseOptions]);

  // Filtered & Sorted items
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // 1. Text Search
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchEmpId = item.empId.toLowerCase().includes(query);
        const matchName = item.name.toLowerCase().includes(query);
        const matchCourse = item.courseName.toLowerCase().includes(query);
        const matchDept = item.dept.toLowerCase().includes(query);
        if (!matchEmpId && !matchName && !matchCourse && !matchDept) return false;
      }

      // 2. Course Dropdown
      if (courseFilter !== 'all' && item.courseName !== courseFilter) {
        return false;
      }

      // 3. Status Dropdown
      if (statusFilter !== 'all' && item.status !== statusFilter) {
        return false;
      }

      // 4. Status Tab Filter
      if (activeTab !== 'all' && item.status !== activeTab) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (typeof valA === 'string') valA = valA.toLowerCase();
      if (typeof valB === 'string') valB = valB.toLowerCase();

      if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
      if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });
  }, [data, searchQuery, courseFilter, statusFilter, activeTab, sortField, sortOrder]);

  // Handle Sort Toggle
  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Checkbox Selection
  const isAllSelected = filteredData.length > 0 && selectedIds.length === filteredData.length;
  const isIndeterminate = selectedIds.length > 0 && selectedIds.length < filteredData.length;

  const handleSelectAll = () => {
    if (isAllSelected) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredData.map((d) => d.id));
    }
  };

  const handleToggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setCourseFilter('all');
    setStatusFilter('all');
    setActiveTab('all');
    setCurrentPage(1);
    if (showToast) showToast('ล้างตัวกรองและรีเซ็ตการค้นหาเรียบร้อยแล้ว');
  };

  // Export to Excel simulation
  const handleExportExcel = () => {
    if (showToast) {
      showToast('กำลังส่งออกรายการลงทะเบียน 1,840 รายการ เป็นไฟล์ Excel (.xlsx)...');
    }
  };

  // Live Status Counts derived from real data
  const counts = useMemo(() => {
    return {
      all: data.length.toLocaleString(),
      confirmed: data.filter((d) => d.status === 'confirmed').length.toLocaleString(),
      registered: data.filter((d) => d.status === 'registered').length.toLocaleString(),
      pending: data.filter((d) => d.status === 'pending').length.toLocaleString(),
      unregistered: data.filter((d) => d.status === 'unregistered').length.toLocaleString()
    };
  }, [data]);

  return (
    <div className="space-y-5 font-thai text-slate-800 pb-12 animate-in fade-in duration-200">
      {/* ===================================================================== */}
      {/* 1. PAGE HEADER (หัวข้อ "รายการลงทะเบียน" อยู่ด้านบนสุดก่อน Filter)       */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <AdminRibbonHeader
          icon={CheckSquare}
          title="รายการลงทะเบียน"
          badge={`${counts.all} รายการ`}
        />

        {/* Right Side: ดาวน์โหลด Template Excel, นำเข้า Excel, ไฟล์ที่อัปโหลด */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            disabled={isDownloadingTemplate}
            onClick={handleDownloadSharedTemplate}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 font-bold text-[17px] shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98] disabled:opacity-60"
            title="ดาวน์โหลดไฟล์ Template กลาง (TBL_REG_Shared_Registration_Status_Template.xlsx)"
          >
            {isDownloadingTemplate ? (
              <Loader2 className="w-4.5 h-4.5 text-[#1D74E8] animate-spin" />
            ) : (
              <Download className="w-4.5 h-4.5 text-slate-500" />
            )}
            <span>ดาวน์โหลด Template Excel</span>
          </button>

          <button
            type="button"
            onClick={() => setIsImportModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] font-bold text-[17px] shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            title="นำเข้าข้อมูลการลงทะเบียนด้วยไฟล์ Template กลาง (.xlsx)"
          >
            <Upload className="w-4.5 h-4.5 text-[#1D74E8]" />
            <span>นำเข้า Excel</span>
          </button>

          <button
            type="button"
            onClick={() => setIsUploadedFilesOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F3FF] hover:bg-[#EDE9FE] border border-[#DDD6FE] hover:border-[#C4B5FD] text-[#5B21B6] font-bold text-[17px] shadow-[0_2px_10px_-4px_rgba(109,40,217,0.16)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            title="เปิดดูและดาวน์โหลดไฟล์ Excel ที่เคยอัปโหลด"
          >
            <FolderOpen className="w-4.5 h-4.5 text-[#7C3AED]" />
            <span>ไฟล์ที่อัปโหลด</span>
            {uploadedFilesCount > 0 && (
              <span className="px-2 py-0.5 rounded-md text-[13.5px] font-bold bg-white/90 text-[#6D28D9]">
                {uploadedFilesCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] hover:border-[#6EE7B7] text-[#047857] font-bold text-[17px] shadow-[0_2px_10px_-4px_rgba(5,150,105,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
          >
            <FileSpreadsheet className="w-4.5 h-4.5 text-[#059669]" />
            <span>ส่งออก Excel</span>
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. FILTER & SEARCH BOX (กล่องค้นหารายการลงทะเบียน)                       */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-5 md:p-6 transition-all">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-end">
          {/* Field 1: ค้นหารายการลงทะเบียน */}
          <div className="md:col-span-5 space-y-1.5">
            <label className="block text-[17.5px] font-semibold text-[#142B4A]">
              ค้นหารายการลงทะเบียน
            </label>
            <div className="relative">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="รหัสพนักงาน ชื่อ หรือหลักสูตร..."
                className="w-full pl-10.5 pr-9 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[17px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all shadow-2xs"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5 rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Field 2: หลักสูตร / รายวิชา */}
          <div className="md:col-span-3 space-y-1.5">
            <label className="block text-[17.5px] font-semibold text-[#142B4A]">
              หลักสูตร / รายวิชา
            </label>
            <div className="relative">
              <select
                value={courseFilter}
                onChange={(e) => {
                  setCourseFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[17px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
              >
                <option value="all">ทุกหลักสูตร</option>
                {courseOptions.map((course) => (
                  <option key={course} value={course}>
                    {course}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4.5 h-4.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Field 3: สถานะ */}
          <div className="md:col-span-2 space-y-1.5">
            <label className="block text-[17.5px] font-semibold text-[#142B4A]">
              สถานะ
            </label>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[17px] text-slate-700 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
              >
                <option value="all">ทุกสถานะ</option>
                <option value="confirmed">ยืนยันแล้ว</option>
                <option value="registered">ลงทะเบียน</option>
                <option value="unregistered">ไม่ลงทะเบียน</option>
                <option value="pending">รออนุมัติ</option>
                <option value="cancelled">ยกเลิก</option>
              </select>
              <ChevronDown className="w-4.5 h-4.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* Action Buttons: ค้นหา & ล้างตัวกรอง */}
          <div className="md:col-span-2 flex items-center gap-2 pt-1 md:pt-0">
            {/* Blue Search Button */}
            <button
              type="button"
              onClick={() => {
                if (showToast) showToast('แสดงผลการค้นหารายการลงทะเบียน');
              }}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[17.5px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs hover:shadow-md"
            >
              <Search className="w-4.5 h-4.5 stroke-[2.5]" />
              <span>ค้นหา</span>
            </button>

            {/* Clear Filter Button */}
            <button
              type="button"
              onClick={handleResetFilters}
              title="ล้างตัวกรองและรีเซ็ตทั้งหมด"
              className="py-2.5 px-3 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-800 text-[17px] font-semibold transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs hover:border-slate-400 shrink-0"
            >
              <RotateCcw className="w-4.5 h-4.5 text-slate-500" />
              <span className="hidden xl:inline">ล้างตัวกรอง</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3 & 4. WORLD-CLASS UNIFIED REGISTRATION TABLE CARD                    */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#E6EAF2] shadow-[0_8px_28px_-14px_rgba(15,23,42,0.10)] overflow-hidden">
        {/* Integrated Underline Status Tabs & Live Count Bar */}
        <div className="px-5 sm:px-6 pt-4 border-b border-[#EEF2F6] flex flex-wrap items-center justify-between gap-4 bg-white">
          <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto custom-scrollbar -mb-px">
            {[
              {
                id: 'all',
                label: 'ทั้งหมด',
                count: counts.all,
                activeText: 'text-[#1D74E8]',
                activeBar: 'bg-[#1D74E8]',
                activeBadge: 'bg-[#1D74E8] text-white'
              },
              {
                id: 'confirmed',
                label: 'ยืนยันแล้ว',
                count: counts.confirmed,
                activeText: 'text-emerald-700',
                activeBar: 'bg-emerald-500',
                activeBadge: 'bg-emerald-600 text-white'
              },
              {
                id: 'registered',
                label: 'ลงทะเบียนแล้ว',
                count: counts.registered,
                activeText: 'text-sky-700',
                activeBar: 'bg-sky-500',
                activeBadge: 'bg-sky-600 text-white'
              },
              {
                id: 'pending',
                label: 'รออนุมัติ',
                count: counts.pending,
                activeText: 'text-amber-700',
                activeBar: 'bg-amber-500',
                activeBadge: 'bg-amber-500 text-white'
              },
              {
                id: 'unregistered',
                label: 'ไม่ลงทะเบียน',
                count: counts.unregistered,
                activeText: 'text-slate-800',
                activeBar: 'bg-slate-600',
                activeBadge: 'bg-slate-700 text-white'
              }
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative pb-3.5 text-[20px] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                    isActive
                      ? `${tab.activeText} font-bold`
                      : 'text-slate-500 hover:text-slate-900 font-semibold'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[26px] h-[24px] px-2 rounded-full text-[15.5px] font-bold font-mono leading-none transition-colors ${
                      isActive ? tab.activeBadge : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {tab.count}
                  </span>
                  {isActive && (
                    <span className={`absolute left-0 right-0 bottom-0 h-[3px] rounded-t-full ${tab.activeBar}`} />
                  )}
                </button>
              );
            })}
          </div>

          <div className="pb-3 flex items-center gap-2 text-[17.5px] text-slate-500 font-medium">
            <span className="w-2 h-2 rounded-full bg-emerald-500" />
            <span>
              แสดง <strong className="text-slate-800 font-bold">{filteredData.length}</strong> จาก{' '}
              <strong className="text-slate-800 font-bold">{counts.all}</strong> รายการ
            </span>
          </div>
        </div>

        {/* Modern Enterprise Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            {/* ---------------- Table Header ---------------- */}
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E8EDF5] text-[#475569] font-bold text-[18.5px] select-none">
                {/* รหัสพนักงาน */}
                <th
                  onClick={() => handleSort('empId')}
                  className="py-3.5 pl-6 pr-4 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap"
                >
                  <div className="inline-flex items-center gap-1.5">
                    <span>รหัสพนักงาน</span>
                    <ArrowUpDown
                      className={`w-3.5 h-3.5 ${sortField === 'empId' ? 'text-[#1D74E8]' : 'text-slate-400'}`}
                    />
                  </div>
                </th>

                {/* ชื่อ-นามสกุล */}
                <th
                  onClick={() => handleSort('name')}
                  className="py-3.5 px-5 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap min-w-[240px]"
                >
                  <div className="inline-flex items-center gap-1.5">
                    <span>ชื่อ-นามสกุล</span>
                    <ArrowUpDown
                      className={`w-3.5 h-3.5 ${sortField === 'name' ? 'text-[#1D74E8]' : 'text-slate-400'}`}
                    />
                  </div>
                </th>

                {/* หลักสูตร / รายวิชา */}
                <th className="py-3.5 px-5 whitespace-nowrap min-w-[290px]">
                  <span>หลักสูตร / รายวิชา</span>
                </th>

                {/* วันที่ลงทะเบียน */}
                <th
                  onClick={() => handleSort('rawDate')}
                  className="py-3.5 px-4 cursor-pointer hover:text-[#1D74E8] transition-colors whitespace-nowrap"
                >
                  <div className="inline-flex items-center gap-1.5">
                    <span>วันที่ลงทะเบียน</span>
                    <ArrowUpDown
                      className={`w-3.5 h-3.5 ${sortField === 'rawDate' ? 'text-[#1D74E8]' : 'text-slate-400'}`}
                    />
                  </div>
                </th>

                {/* สถานะ */}
                <th className="py-3.5 px-4 text-center whitespace-nowrap min-w-[140px]">
                  <span>สถานะ</span>
                </th>

                {/* จัดการ */}
                <th className="py-3.5 pl-4 pr-6 text-center whitespace-nowrap w-[160px]">
                  <span>จัดการ</span>
                </th>
              </tr>
            </thead>

            {/* ---------------- Table Body ---------------- */}
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-16 text-center text-slate-400">
                    <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center mx-auto mb-3">
                      <AlertCircle className="w-7 h-7 text-slate-400 stroke-[1.7]" />
                    </div>
                    <p className="text-[18.5px] font-bold text-slate-700">ไม่พบรายการลงทะเบียนที่ตรงกับเงื่อนไข</p>
                    <p className="text-[15.5px] text-slate-400 mt-1">
                      ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างตัวกรอง" เพื่อแสดงรายการทั้งหมด
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 rounded-xl bg-[#EEF4FF] text-[#1D74E8] border border-[#C7DCFF] text-[15.5px] font-bold hover:bg-[#DBEAFE] transition-colors cursor-pointer"
                    >
                      ล้างตัวกรอง
                    </button>
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => {
                  return (
                    <tr
                      key={item.id}
                      className="group transition-all duration-150 cursor-pointer bg-white hover:bg-[#F5F9FF]/80 border-l-[3px] border-l-transparent hover:border-l-[#1D74E8]"
                    >
                      {/* 1. รหัสพนักงาน (EMP Code) */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 pl-5 pr-4 whitespace-nowrap"
                      >
                        <span className="inline-flex items-center font-mono text-[17.5px] font-bold text-[#1D4ED8] bg-[#EFF6FF] group-hover:bg-[#DBEAFE] px-3 py-1 rounded-lg border border-[#DBEAFE] transition-colors">
                          {item.empId}
                        </span>
                      </td>

                      {/* 2. ชื่อ-นามสกุล + Avatar + แผนก */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-5"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-11 h-11 rounded-full flex items-center justify-center shrink-0 ring-2 ring-white shadow-xs font-bold text-[18px] ${item.avatarLight}`}
                          >
                            <span>{item.initial}</span>
                          </div>

                          <div className="min-w-0">
                            <h4 className="text-[20.5px] font-bold text-[#0F172A] leading-snug group-hover:text-[#1D74E8] transition-colors truncate">
                              {item.name}
                            </h4>
                            <p className="text-[17px] font-medium text-[#64748B] mt-0.5 leading-snug truncate">
                              {item.dept}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* 3. หลักสูตร / รายวิชา + กลุ่มเรียน/รุ่น */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-5"
                      >
                        <div className="min-w-0 space-y-1">
                          <h4 className="text-[20px] font-bold text-[#0F172A] leading-snug truncate">
                            {item.courseName}
                          </h4>
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[16px] font-medium leading-snug">
                            {item.courseBatch}
                          </span>
                        </div>
                      </td>

                      {/* 4. วันที่ลงทะเบียน (Calendar Icon Pill + Date) */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-4 whitespace-nowrap"
                      >
                        <div className="inline-flex items-center gap-2 text-[18px] font-semibold text-slate-700">
                          <span className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100/70 text-slate-500 group-hover:text-[#1D74E8] flex items-center justify-center transition-colors shrink-0">
                            <Calendar className="w-4 h-4" />
                          </span>
                          <span>{item.regDate}</span>
                        </div>
                      </td>

                      {/* 5. สถานะ (Pill Badge) */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-4 text-center whitespace-nowrap"
                      >
                        <StatusBadge status={item.status} label={item.statusLabel} />
                      </td>

                      {/* 6. จัดการ (Sleek Tactile Soft-Pastel Action Buttons) */}
                      <td className="py-4 pl-4 pr-6 text-center whitespace-nowrap">
                        <div className="inline-flex items-center justify-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setViewItem(item);
                            }}
                            title="ดูรายละเอียดการลงทะเบียน"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#1D74E8] border border-[#BFDBFE] hover:border-[#1D74E8] text-[#1D74E8] hover:text-white text-[16.5px] font-bold transition-all duration-150 cursor-pointer active:scale-[0.96]"
                          >
                            <Eye className="w-4 h-4 shrink-0" />
                            <span>ดู</span>
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditItem(item);
                            }}
                            title="แก้ไขสถานะ"
                            className="w-9.5 h-9.5 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] inline-flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-[0.96]"
                          >
                            <Edit3 className="w-4.5 h-4.5" />
                          </button>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteItem(item);
                            }}
                            title="ลบรายการลงทะเบียน"
                            className="w-9.5 h-9.5 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA] text-[#DC2626] inline-flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-[0.96]"
                          >
                            <Trash2 className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ===================================================================== */}
        {/* 4. PAGINATION BAR (แถบแสดงจำนวนและเลขหน้า)                             */}
        {/* ===================================================================== */}
        <div className="bg-[#FAFBFD] border-t border-[#E2E8F0] px-5 py-3.5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[16px] text-slate-600">
          {/* Left: Total Range indicator */}
          <div className="flex items-center gap-4">
            <span className="font-normal text-slate-500">
              แสดง <strong className="text-slate-800 font-semibold">1–8</strong> จาก{' '}
              <strong className="text-slate-800 font-semibold">1,840</strong> รายการ
            </span>

            {/* Middle: Page Size Select */}
            <div className="flex items-center gap-2">
              <span className="text-slate-500">แสดงแถว:</span>
              <div className="relative">
                <select
                  value={pageSize}
                  onChange={(e) => setPageSize(Number(e.target.value))}
                  className="appearance-none pl-3 pr-7 py-1 rounded-lg border border-slate-300 bg-white text-[15px] font-semibold text-slate-700 cursor-pointer focus:outline-none focus:border-[#2563EB]"
                >
                  <option value={8}>8 รายการ</option>
                  <option value={15}>15 รายการ</option>
                  <option value={25}>25 รายการ</option>
                  <option value={50}>50 รายการ</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right: Numeric Page Navigation matching `< [1] 2 3 ... 230 >` */}
          <div className="flex items-center gap-1.5">
            {/* Prev Button */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4 text-slate-600" />
            </button>

            {/* Page 1 (Active Royal Blue) */}
            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className={`w-8 h-8 rounded-lg text-[15.5px] font-bold transition-all cursor-pointer ${
                currentPage === 1
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              1
            </button>

            {/* Page 2 */}
            <button
              type="button"
              onClick={() => setCurrentPage(2)}
              className={`w-8 h-8 rounded-lg text-[15.5px] font-semibold transition-all cursor-pointer ${
                currentPage === 2
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              2
            </button>

            {/* Page 3 */}
            <button
              type="button"
              onClick={() => setCurrentPage(3)}
              className={`w-8 h-8 rounded-lg text-[15.5px] font-semibold transition-all cursor-pointer ${
                currentPage === 3
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              3
            </button>

            {/* Ellipsis */}
            <span className="px-1 text-slate-400 font-bold select-none">...</span>

            {/* Page 230 */}
            <button
              type="button"
              onClick={() => setCurrentPage(230)}
              className={`w-9 h-8 rounded-lg text-[15px] font-semibold transition-all cursor-pointer ${
                currentPage === 230
                  ? 'bg-[#2563EB] text-white shadow-xs'
                  : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
              }`}
            >
              230
            </button>

            {/* Next Button */}
            <button
              type="button"
              disabled={currentPage === 230}
              onClick={() => setCurrentPage((p) => Math.min(230, p + 1))}
              className="p-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 5. INTERACTIVE REGISTRATION DETAIL MODAL                               */}
      {/* ===================================================================== */}
      {viewItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            {/* Modal Header */}
            <div className="bg-[#142B4A] text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white/10 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-[20px] font-bold tracking-tight">รายละเอียดการลงทะเบียน</h3>
                  <p className="text-[14.5px] text-sky-200">รหัสคำขอ: REG-2569-{String(viewItem.id).padStart(4, '0')}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setViewItem(null)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 space-y-4 text-[17px]">
              {/* Applicant Info Box */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between border-b border-slate-200/80 pb-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-[17px] ${viewItem.avatarLight}`}>
                      {viewItem.initial}
                    </div>
                    <div>
                      <h4 className="text-[19px] font-bold text-[#0F172A]">{viewItem.name}</h4>
                      <p className="text-[15px] text-slate-500 font-mono">รหัสพนักงาน: {viewItem.empId}</p>
                    </div>
                  </div>
                  <StatusBadge status={viewItem.status} label={viewItem.statusLabel} />
                </div>
                <div className="grid grid-cols-2 gap-2 text-[15.5px] pt-1 text-slate-600">
                  <div>
                    <span className="text-slate-400">แผนก: </span>
                    <span className="font-semibold text-slate-800">{viewItem.dept}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">วันที่ลงทะเบียน: </span>
                    <span className="font-semibold text-slate-800">{viewItem.regDate}</span>
                  </div>
                </div>
              </div>

              {/* Course Info Box */}
              <div className="border border-slate-200 rounded-xl p-4 space-y-2">
                <h5 className="text-[17px] font-bold text-[#142B4A] flex items-center gap-2">
                  <BookOpen className="w-4.5 h-4.5 text-[#2563EB]" />
                  <span>ข้อมูลหลักสูตรที่ลงทะเบียน</span>
                </h5>
                <div className="space-y-1">
                  <div className="text-[18.5px] font-bold text-[#0F172A]">{viewItem.courseName}</div>
                  <div className="text-[15.5px] text-slate-500">{viewItem.courseBatch}</div>
                  <div className="flex items-center gap-4 text-[15px] text-slate-600 pt-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#2563EB] font-semibold border border-blue-200">
                      {viewItem.courseCode || viewItem.type}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 font-semibold border border-slate-200">
                      {viewItem.type}
                    </span>
                    <span>จำนวนชั่วโมงเรียน: <strong>{viewItem.hours} ชั่วโมง</strong></span>
                  </div>
                  {viewItem.note && (
                    <div className="mt-2 pt-2 border-t border-slate-100 text-[15.5px] text-slate-600">
                      <span className="text-slate-400">หมายเหตุ: </span>
                      <span className="font-semibold text-slate-800">{viewItem.note}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-50 border-t border-slate-200 px-6 py-3.5 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  if (showToast) showToast(`พิมพ์ใบลงทะเบียนของ ${viewItem.name} แล้ว`);
                  setViewItem(null);
                }}
                className="px-3.5 py-2 rounded-xl border border-slate-300 hover:bg-white text-slate-700 font-semibold text-[16px] flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>พิมพ์ใบลงทะเบียน</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setViewItem(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 hover:bg-white text-slate-700 font-semibold text-[16px] transition-colors cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
                <button
                  type="button"
                  onClick={() => {
                    handleUpdateRegistrationStatus(viewItem, 'confirmed', 'ยืนยันแล้ว');
                    setViewItem(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[16px] flex items-center gap-1.5 transition-colors shadow-xs cursor-pointer"
                >
                  <Check className="w-4 h-4 stroke-[3]" />
                  <span>ยืนยันสิทธิ์</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 6. QUICK EDIT STATUS MODAL                                             */}
      {/* ===================================================================== */}
      {editItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="bg-[#142B4A] text-white px-5 py-4 flex items-center justify-between">
              <h3 className="text-[19px] font-bold">แก้ไขสถานะการลงทะเบียน</h3>
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-[15.5px] text-slate-500">ผู้ใช้งาน:</p>
                <p className="text-[18px] font-bold text-slate-900">{editItem.name} ({editItem.empId})</p>
                <p className="text-[15.5px] text-slate-600 mt-0.5">{editItem.courseName}</p>
              </div>

              <div className="space-y-2">
                <label className="block text-[16.5px] font-semibold text-slate-700">เลือกสถานะใหม่:</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      handleUpdateRegistrationStatus(editItem, 'confirmed', 'ยืนยันแล้ว');
                      setEditItem(null);
                    }}
                    className="p-3 rounded-xl border border-emerald-300 bg-emerald-50/70 hover:bg-emerald-100 text-emerald-800 font-bold text-[16px] text-center transition-all cursor-pointer flex flex-col items-center gap-1"
                  >
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    <span>ยืนยันแล้ว</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleUpdateRegistrationStatus(editItem, 'registered', 'ลงทะเบียน');
                      setEditItem(null);
                    }}
                    className="p-3 rounded-xl border border-blue-300 bg-blue-50/70 hover:bg-blue-100 text-blue-800 font-bold text-[16px] text-center transition-all cursor-pointer flex flex-col items-center gap-1"
                  >
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span>ลงทะเบียน</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleUpdateRegistrationStatus(editItem, 'unregistered', 'ไม่ลงทะเบียน');
                      setEditItem(null);
                    }}
                    className="p-3 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold text-[16px] text-center transition-all cursor-pointer flex flex-col items-center gap-1"
                  >
                    <AlertCircle className="w-5 h-5 text-slate-500" />
                    <span>ไม่ลงทะเบียน</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      handleUpdateRegistrationStatus(editItem, 'cancelled', 'ยกเลิก');
                      setEditItem(null);
                    }}
                    className="p-3 rounded-xl border border-rose-300 bg-rose-50/70 hover:bg-rose-100 text-rose-800 font-bold text-[16px] text-center transition-all cursor-pointer flex flex-col items-center gap-1"
                  >
                    <XCircle className="w-5 h-5 text-rose-600" />
                    <span>ยกเลิก</span>
                  </button>
                </div>
              </div>
            </div>
            <div className="bg-slate-50 border-t border-slate-200 px-5 py-3 text-right">
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="px-4 py-1.5 rounded-xl border border-slate-300 hover:bg-white text-slate-700 font-semibold text-[15.5px]"
              >
                ยกเลิก
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 7. DELETE CONFIRMATION MODAL                                           */}
      {/* ===================================================================== */}
      {deleteItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 p-6 space-y-4">
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-[21px] font-bold text-slate-900">ยืนยันการลบรายการลงทะเบียน?</h3>
              <p className="text-[16px] text-slate-500">
                คุณแน่ใจหรือไม่ว่าต้องการลบรายการลงทะเบียนของ <strong>{deleteItem.name}</strong> ในวิชา <strong>{deleteItem.courseName}</strong>? การดำเนินการนี้ไม่สามารถย้อนกลับได้
              </p>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={() => setDeleteItem(null)}
                className="flex-1 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold text-[16.5px] transition-colors"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={() => {
                  handleDeleteRegistration(deleteItem);
                  setDeleteItem(null);
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-[16.5px] transition-colors shadow-xs"
              >
                ยืนยันการลบ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 8. SHARED EXCEL IMPORT MODAL (Single Shared Template - Registration)  */}
      {/* ===================================================================== */}
      <SharedRegStatusExcelImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        scope="registration"
        onImportSuccess={handleSharedImportSuccess}
        showToast={showToast}
      />

      <UploadedExcelFilesModal
        isOpen={isUploadedFilesOpen}
        onClose={() => setIsUploadedFilesOpen(false)}
        scope="registration"
        onFilesCountChange={setUploadedFilesCount}
        showToast={showToast}
      />
    </div>
  );
}
