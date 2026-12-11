import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCcw,
  FileSpreadsheet,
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
  Award
} from 'lucide-react';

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

export default function AdminRegistration({ showToast }) {
  // Master data
  const [data, setData] = useState(INITIAL_REGISTRATION_DATA);

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'confirmed' | 'registered' | 'pending'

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

  // Distinct courses for dropdown
  const courseOptions = useMemo(() => {
    const list = Array.from(new Set(INITIAL_REGISTRATION_DATA.map((d) => d.courseName)));
    return list;
  }, []);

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

  // Status Counts matching the official counters in the screenshot
  const counts = useMemo(() => {
    return {
      all: '1,840',
      confirmed: '1,420',
      registered: '140',
      pending: '280'
    };
  }, []);

  return (
    <div className="space-y-5 font-thai text-slate-800 pb-12 animate-in fade-in duration-200">
      {/* ===================================================================== */}
      {/* 1. FILTER & SEARCH BOX (กล่องค้นหารายการลงทะเบียน)                       */}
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
                <option value="registered">ลงทะเบียนแล้ว</option>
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
      {/* 2. SUB-HEADER & STATUS TABS BAR (แถบหัวข้อและตัวกรองสถานะ)                 */}
      {/* ===================================================================== */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-1">
        {/* Left Side: Title & Counter Tabs */}
        <div className="flex flex-wrap items-center gap-3 md:gap-4">
          {/* Main Title: 26-28px Bold */}
          <div className="flex items-center gap-2.5">
            <h2 className="text-[25px] md:text-[27px] font-bold text-[#142B4A] tracking-tight">
              รายการลงทะเบียน
            </h2>
            <span className="px-3 py-0.5 rounded-full text-[14.5px] font-bold bg-blue-50 text-[#2563EB] border border-blue-200/80 shadow-2xs">
              1,840 รายการ
            </span>
          </div>

          {/* Status Tabs with Interactive Pills */}
          <div className="flex items-center bg-slate-100/90 p-1 rounded-xl border border-slate-200/70 text-[16.5px]">
            {/* Tab: ทั้งหมด */}
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={`px-3.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'all'
                  ? 'bg-white text-[#142B4A] font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              <span>ทั้งหมด</span>
              <span
                className={`text-[13.5px] px-1.5 py-0.2 rounded-md font-mono ${
                  activeTab === 'all'
                    ? 'bg-blue-100/80 text-[#2563EB] font-bold'
                    : 'bg-slate-200/70 text-slate-600'
                }`}
              >
                {counts.all}
              </span>
            </button>

            {/* Tab: ยืนยันแล้ว */}
            <button
              type="button"
              onClick={() => setActiveTab('confirmed')}
              className={`px-3.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'confirmed'
                  ? 'bg-white text-emerald-800 font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              <span>ยืนยันแล้ว</span>
              <span
                className={`text-[13.5px] px-1.5 py-0.2 rounded-md font-mono ${
                  activeTab === 'confirmed'
                    ? 'bg-emerald-100 text-emerald-700 font-bold'
                    : 'bg-slate-200/70 text-slate-600'
                }`}
              >
                {counts.confirmed}
              </span>
            </button>

            {/* Tab: ลงทะเบียนแล้ว */}
            <button
              type="button"
              onClick={() => setActiveTab('registered')}
              className={`px-3.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'registered'
                  ? 'bg-white text-blue-800 font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              <span>ลงทะเบียนแล้ว</span>
              <span
                className={`text-[13.5px] px-1.5 py-0.2 rounded-md font-mono ${
                  activeTab === 'registered'
                    ? 'bg-blue-100 text-blue-700 font-bold'
                    : 'bg-slate-200/70 text-slate-600'
                }`}
              >
                {counts.registered}
              </span>
            </button>

            {/* Tab: รออนุมัติ */}
            <button
              type="button"
              onClick={() => setActiveTab('pending')}
              className={`px-3.5 py-1 rounded-lg transition-all cursor-pointer flex items-center gap-1.5 ${
                activeTab === 'pending'
                  ? 'bg-white text-amber-900 font-bold shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 font-medium'
              }`}
            >
              <span>รออนุมัติ</span>
              <span
                className={`text-[13.5px] px-1.5 py-0.2 rounded-md font-mono ${
                  activeTab === 'pending'
                    ? 'bg-amber-100 text-amber-800 font-bold'
                    : 'bg-slate-200/70 text-slate-600'
                }`}
              >
                {counts.pending}
              </span>
            </button>
          </div>
        </div>

        {/* Right Side: ส่งออก Excel Button (Green Accent) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleExportExcel}
            className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100/90 text-emerald-700 border border-emerald-300 font-bold text-[17px] transition-all cursor-pointer flex items-center gap-2 shadow-2xs hover:shadow-xs group"
          >
            <FileSpreadsheet className="w-5 h-5 text-emerald-600 group-hover:scale-105 transition-transform" />
            <span>ส่งออก Excel</span>
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. MODERN REGISTRATION DATA TABLE (ตารางข้อมูลตามหลัก UX/UI)           */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[980px]">
            {/* ---------------- Table Header ---------------- */}
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-slate-700 font-semibold text-[17px] select-none">
                {/* Checkbox Header */}
                <th className="py-4 px-4 w-12 text-center">
                  <div
                    onClick={handleSelectAll}
                    className="w-5 h-5 rounded-md border-2 border-slate-300 hover:border-slate-400 flex items-center justify-center cursor-pointer transition-colors bg-white mx-auto"
                  >
                    {isAllSelected ? (
                      <Check className="w-3.5 h-3.5 stroke-[3] text-[#2563EB]" />
                    ) : isIndeterminate ? (
                      <div className="w-2.5 h-0.5 bg-[#2563EB] rounded-full" />
                    ) : null}
                  </div>
                </th>

                {/* รหัสพนักงาน */}
                <th
                  onClick={() => handleSort('empId')}
                  className="py-4 px-4 cursor-pointer hover:text-[#2563EB] transition-colors whitespace-nowrap"
                >
                  <div className="flex items-center gap-1.5">
                    <span>รหัสพนักงาน</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </th>

                {/* ชื่อ-นามสกุล */}
                <th
                  onClick={() => handleSort('name')}
                  className="py-4 px-5 cursor-pointer hover:text-[#2563EB] transition-colors whitespace-nowrap min-w-[220px]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>ชื่อ-นามสกุล</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </th>

                {/* หลักสูตร / รายวิชา */}
                <th className="py-4 px-5 whitespace-nowrap min-w-[280px]">
                  <span>หลักสูตร / รายวิชา</span>
                </th>

                {/* วันที่ลงทะเบียน */}
                <th
                  onClick={() => handleSort('rawDate')}
                  className="py-4 px-4 cursor-pointer hover:text-[#2563EB] transition-colors whitespace-nowrap"
                >
                  <div className="flex items-center gap-1.5">
                    <span>วันที่ลงทะเบียน</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </th>

                {/* สถานะ */}
                <th className="py-4 px-4 text-center whitespace-nowrap min-w-[130px]">
                  <span>สถานะ</span>
                </th>

                {/* จัดการ */}
                <th className="py-4 px-4 text-center whitespace-nowrap w-28">
                  <span>จัดการ</span>
                </th>
              </tr>
            </thead>

            {/* ---------------- Table Body ---------------- */}
            <tbody className="divide-y divide-[#E2E8F0]/80">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400">
                    <AlertCircle className="w-12 h-12 mx-auto mb-2 text-slate-300 stroke-[1.5]" />
                    <p className="text-[19px] font-semibold text-slate-600">ไม่พบรายการลงทะเบียนที่ตรงกับเงื่อนไข</p>
                    <p className="text-[16px] text-slate-400 mt-1">
                      ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างตัวกรอง" เพื่อแสดงรายการทั้งหมด
                    </p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 rounded-xl bg-blue-50 text-[#2563EB] text-[16px] font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
                    >
                      ล้างตัวกรอง
                    </button>
                  </td>
                </tr>
              ) : (
                filteredData.map((item) => {
                  const isSelected = selectedIds.includes(item.id);

                  return (
                    <tr
                      key={item.id}
                      className={`group transition-all duration-150 cursor-pointer ${
                        isSelected
                          ? 'bg-blue-50/60 hover:bg-blue-50/80'
                          : 'hover:bg-slate-50/80 bg-white'
                      }`}
                    >
                      {/* 1. Checkbox Column */}
                      <td
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleSelect(item.id);
                        }}
                        className="py-4 px-4 text-center"
                      >
                        <div
                          className={`w-5 h-5 rounded-md border-2 transition-all flex items-center justify-center mx-auto cursor-pointer ${
                            isSelected
                              ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-2xs'
                              : 'border-slate-300 group-hover:border-slate-400 bg-white'
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </div>
                      </td>

                      {/* 2. รหัสพนักงาน (EMP Code) */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-4 whitespace-nowrap"
                      >
                        <span className="font-mono text-[16px] font-bold text-[#1D4ED8] bg-blue-50/80 px-2.5 py-1 rounded-md border border-blue-200/70 shadow-2xs">
                          {item.empId}
                        </span>
                      </td>

                      {/* 3. ชื่อ-นามสกุล + Avatar + แผนก */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-5"
                      >
                        <div className="flex items-center gap-3.5 min-w-0">
                          {/* Round Avatar with Initial */}
                          <div
                            className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border border-slate-200 shadow-2xs font-bold text-[17px] ${item.avatarLight}`}
                          >
                            <span>{item.initial}</span>
                          </div>

                          <div className="min-w-0">
                            {/* ชื่อผู้ใช้งาน: 19px Bold */}
                            <h4 className="text-[19px] font-bold text-[#0F172A] leading-tight group-hover:text-[#2563EB] transition-colors">
                              {item.name}
                            </h4>
                            {/* แผนกสังกัด: 15.5px Slate-500 */}
                            <p className="text-[15.5px] font-normal text-slate-500 mt-0.5 leading-snug">
                              {item.dept}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* 4. หลักสูตร / รายวิชา + กลุ่มเรียน/รุ่น */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-5"
                      >
                        <div className="min-w-0">
                          {/* ชื่อวิชาหลัก: 18.5px Bold */}
                          <h4 className="text-[18.5px] font-bold text-[#0F172A] leading-snug">
                            {item.courseName}
                          </h4>
                          {/* ข้อมูลรอง รุ่น/กลุ่มเรียน: 15.5px Slate-500 */}
                          <p className="text-[15.5px] font-normal text-slate-500 mt-0.5 leading-snug">
                            {item.courseBatch}
                          </p>
                        </div>
                      </td>

                      {/* 5. วันที่ลงทะเบียน (Calendar Icon + Date) */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-4 whitespace-nowrap"
                      >
                        <div className="flex items-center gap-2 text-[16.5px] font-medium text-slate-700">
                          <Calendar className="w-4 h-4 text-slate-400 shrink-0" />
                          <span>{item.regDate}</span>
                        </div>
                      </td>

                      {/* 6. สถานะ (Pill Badge) */}
                      <td
                        onClick={() => setViewItem(item)}
                        className="py-4 px-4 text-center whitespace-nowrap"
                      >
                        <StatusBadge status={item.status} label={item.statusLabel} />
                      </td>

                      {/* 7. จัดการ (Actions: Eye, Edit, Trash) */}
                      <td className="py-4 px-4 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1">
                          {/* View Detail */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setViewItem(item);
                            }}
                            title="ดูรายละเอียดการลงทะเบียน"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors cursor-pointer"
                          >
                            <Eye className="w-4.5 h-4.5" />
                          </button>

                          {/* Quick Edit Status */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setEditItem(item);
                            }}
                            title="แก้ไขสถานะ"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors cursor-pointer"
                          >
                            <Edit3 className="w-4.5 h-4.5" />
                          </button>

                          {/* Delete Item */}
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteItem(item);
                            }}
                            title="ลบรายการลงทะเบียน"
                            className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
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
                  <div className="flex items-center gap-4 text-[15px] text-slate-600 pt-2">
                    <span className="px-2 py-0.5 rounded-md bg-blue-50 text-[#2563EB] font-semibold border border-blue-200">
                      {viewItem.type}
                    </span>
                    <span>จำนวนชั่วโมงเรียน: <strong>{viewItem.hours} ชั่วโมง</strong></span>
                  </div>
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
                    setData((prev) =>
                      prev.map((d) => (d.id === viewItem.id ? { ...d, status: 'confirmed', statusLabel: 'ยืนยันแล้ว' } : d))
                    );
                    if (showToast) showToast(`ยืนยันการลงทะเบียนของ ${viewItem.name} เรียบร้อยแล้ว`);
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
                      setData((prev) =>
                        prev.map((d) => (d.id === editItem.id ? { ...d, status: 'confirmed', statusLabel: 'ยืนยันแล้ว' } : d))
                      );
                      if (showToast) showToast('เปลี่ยนสถานะเป็น ยืนยันแล้ว เรียบร้อย');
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
                      setData((prev) =>
                        prev.map((d) => (d.id === editItem.id ? { ...d, status: 'registered', statusLabel: 'ลงทะเบียนแล้ว' } : d))
                      );
                      if (showToast) showToast('เปลี่ยนสถานะเป็น ลงทะเบียนแล้ว เรียบร้อย');
                      setEditItem(null);
                    }}
                    className="p-3 rounded-xl border border-blue-300 bg-blue-50/70 hover:bg-blue-100 text-blue-800 font-bold text-[16px] text-center transition-all cursor-pointer flex flex-col items-center gap-1"
                  >
                    <Clock className="w-5 h-5 text-blue-600" />
                    <span>ลงทะเบียนแล้ว</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setData((prev) =>
                        prev.map((d) => (d.id === editItem.id ? { ...d, status: 'pending', statusLabel: 'รออนุมัติ' } : d))
                      );
                      if (showToast) showToast('เปลี่ยนสถานะเป็น รออนุมัติ เรียบร้อย');
                      setEditItem(null);
                    }}
                    className="p-3 rounded-xl border border-amber-300 bg-amber-50/70 hover:bg-amber-100 text-amber-800 font-bold text-[16px] text-center transition-all cursor-pointer flex flex-col items-center gap-1"
                  >
                    <AlertCircle className="w-5 h-5 text-amber-600" />
                    <span>รออนุมัติ</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setData((prev) =>
                        prev.map((d) => (d.id === editItem.id ? { ...d, status: 'cancelled', statusLabel: 'ยกเลิก' } : d))
                      );
                      if (showToast) showToast('เปลี่ยนสถานะเป็น ยกเลิก เรียบร้อย');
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
                  setData((prev) => prev.filter((d) => d.id !== deleteItem.id));
                  if (showToast) showToast(`ลบรายการลงทะเบียนของ ${deleteItem.name} สำเร็จ`);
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
    </div>
  );
}
