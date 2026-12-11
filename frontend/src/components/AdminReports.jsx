import React, { useState, useMemo } from 'react';
import {
  FileText,
  FileSpreadsheet,
  Calendar,
  Building,
  Clock,
  Download,
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Loader2,
  Plus,
  Printer,
  RotateCcw,
  SlidersHorizontal,
  ArrowUpDown,
  Check
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';

const INITIAL_REPORTS = [
  {
    id: 1,
    title: 'สรุปการลงทะเบียน ต.ค. 2569',
    code: 'RPT-069-128',
    dateRange: '1-31 ต.ค. 2569',
    department: 'ทุกแผนก',
    creator: 'ศิริพร วัฒนกุล',
    createdAt: '5 พ.ย. 2569',
    status: 'ready', // 'ready' | 'generating'
    format: 'excel' // 'excel' | 'pdf'
  },
  {
    id: 2,
    title: 'ผลการเรียนและคะแนนทดสอบ',
    code: 'RPT-069-127',
    dateRange: '1-31 ต.ค. 2569',
    department: 'ทรัพยากรบุคคล',
    creator: 'กมลชนก สุขสวัสดิ์',
    createdAt: '4 พ.ย. 2569',
    status: 'ready',
    format: 'pdf'
  },
  {
    id: 3,
    title: 'ประวัติการอบรมพนักงาน',
    code: 'RPT-069-126',
    dateRange: '1-31 ต.ค. 2569',
    department: 'ฝ่ายปฏิบัติการ',
    creator: 'ศิริพร วัฒนกุล',
    createdAt: '4 พ.ย. 2569',
    status: 'generating',
    format: 'excel'
  },
  {
    id: 4,
    title: 'สรุปผลงานและโครงงาน',
    code: 'RPT-069-125',
    dateRange: '1-31 ต.ค. 2569',
    department: 'ทุกแผนก',
    creator: 'ศิริพร วัฒนกุล',
    createdAt: '3 พ.ย. 2569',
    status: 'ready',
    format: 'pdf'
  },
  {
    id: 5,
    title: 'สถิติชั่วโมงการสอนและเวลาเข้าเรียน',
    code: 'RPT-069-124',
    dateRange: '1-31 ต.ค. 2569',
    department: 'ฝ่ายปฏิบัติการ',
    creator: 'กมลชนก สุขสวัสดิ์',
    createdAt: '2 พ.ย. 2569',
    status: 'ready',
    format: 'excel'
  },
  {
    id: 6,
    title: 'รายงานการออกใบรับรองพนักงาน (Certificates)',
    code: 'RPT-069-123',
    dateRange: '1-31 ต.ค. 2569',
    department: 'ทรัพยากรบุคคล',
    creator: 'ศิริพร วัฒนกุล',
    createdAt: '1 พ.ย. 2569',
    status: 'ready',
    format: 'pdf'
  }
];

export default function AdminReports({ showToast }) {
  // Form State (Preserved 100%)
  const [reportType, setReportType] = useState('สรุปการลงทะเบียน');
  const [dateRange, setDateRange] = useState('1 ต.ค. - 31 ต.ค. 2569');
  const [department, setDepartment] = useState('ทุกแผนก');
  const [fileFormat, setFileFormat] = useState('excel'); // 'excel' | 'pdf'

  // Filter & Search State (Preserved 100%)
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'ready' | 'generating'
  const [searchQuery, setSearchQuery] = useState('');

  // Reports List State (Preserved 100%)
  const [reportsList, setReportsList] = useState(INITIAL_REPORTS);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // UI Table Selection, Sort & Pagination State
  const [selectedIds, setSelectedIds] = useState([1]);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortAsc, setSortAsc] = useState(false);

  // Counts for Underline Tabs
  const readyCount = useMemo(
    () => reportsList.filter((r) => r.status === 'ready').length,
    [reportsList]
  );
  const generatingCount = useMemo(
    () => reportsList.filter((r) => r.status === 'generating').length,
    [reportsList]
  );

  // Filtered reports (Preserved 100%)
  const filteredReports = useMemo(() => {
    const list = reportsList.filter((item) => {
      // Tab filter
      if (activeTab === 'ready' && item.status !== 'ready') return false;
      if (activeTab === 'generating' && item.status !== 'generating') return false;

      // Search filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchCode = item.code.toLowerCase().includes(q);
        const matchCreator = item.creator.toLowerCase().includes(q);
        const matchDept = item.department.toLowerCase().includes(q);
        if (!matchTitle && !matchCode && !matchCreator && !matchDept) return false;
      }
      return true;
    });

    return sortAsc ? [...list].reverse() : list;
  }, [reportsList, activeTab, searchQuery, sortAsc]);

  // Pagination slice
  const totalPages = Math.max(1, Math.ceil(filteredReports.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * itemsPerPage;
  const paginatedReports = filteredReports.slice(startIdx, startIdx + itemsPerPage);
  const showingStart = filteredReports.length === 0 ? 0 : startIdx + 1;
  const showingEnd = Math.min(startIdx + itemsPerPage, filteredReports.length);

  // Selection helpers
  const allVisibleSelected =
    paginatedReports.length > 0 &&
    paginatedReports.every((item) => selectedIds.includes(item.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      const visibleSet = new Set(paginatedReports.map((i) => i.id));
      setSelectedIds((prev) => prev.filter((id) => !visibleSet.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...paginatedReports.map((i) => i.id)]);
      setSelectedIds(Array.from(merged));
    }
  };

  const toggleSelectRow = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  // Handle Generate Report (Preserved 100%)
  const handleGenerateReport = () => {
    setIsSubmitting(true);
    const newId = Date.now();
    const runningNumber = 129 + (reportsList.length - INITIAL_REPORTS.length);
    const newCode = `RPT-069-${runningNumber}`;

    const newReport = {
      id: newId,
      title: `${reportType} (${fileFormat.toUpperCase()})`,
      code: newCode,
      dateRange: dateRange,
      department: department,
      creator: 'ผู้ดูแลระบบ TBL',
      createdAt: 'วันนี้',
      status: 'generating',
      format: fileFormat
    };

    setReportsList((prev) => [newReport, ...prev]);
    setSelectedIds([newId]);
    setCurrentPage(1);
    if (showToast) {
      showToast(`เริ่มสร้างรายงาน "${newReport.title}" เรียบร้อยแล้ว`);
    }

    // Simulate server generation completing after 2.8s
    setTimeout(() => {
      setReportsList((prev) =>
        prev.map((r) => (r.id === newId ? { ...r, status: 'ready' } : r))
      );
      setIsSubmitting(false);
      if (showToast) {
        showToast(`รายงาน "${newReport.title}" สร้างเสร็จสมบูรณ์ พร้อมดาวน์โหลด`);
      }
    }, 2800);
  };

  // Handle Reset Form (Preserved 100%)
  const handleReset = () => {
    setReportType('สรุปการลงทะเบียน');
    setDateRange('1 ต.ค. - 31 ต.ค. 2569');
    setDepartment('ทุกแผนก');
    setFileFormat('excel');
    setSearchQuery('');
    setActiveTab('all');
    if (showToast) {
      showToast('ล้างค่าเงื่อนไขรายงานเรียบร้อยแล้ว');
    }
  };

  // Handle Download File (Preserved 100%)
  const handleDownload = (item) => {
    const ext = item.format === 'excel' ? 'xlsx' : 'pdf';
    if (showToast) {
      showToast(`กำลังดาวน์โหลดไฟล์ ${item.code}.${ext} (${item.title})`);
    }

    const dummyContent = `TBL REG Report: ${item.title}\nCode: ${item.code}\nPeriod: ${item.dateRange}\nDepartment: ${item.department}\nGenerated: ${item.createdAt}`;
    const blob = new Blob([dummyContent], {
      type: item.format === 'excel' ? 'application/vnd.ms-excel' : 'application/pdf'
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.code}_${item.title}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="font-thai text-[18px] text-[#111827] pb-12 animate-in fade-in duration-150">
      {/* Main Clean White Enterprise Canvas (Matches Modern SaaS Reference) */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
        {/* =====================================================================
            1. TOP HEADER ROW (Title Left + Export/Reset, Print, + Create Right)
            ===================================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <AdminRibbonHeader
            icon={FileSpreadsheet}
            title="รายงานและส่งออกข้อมูล"
          />

          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-[15.5px] font-bold shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="ล้างค่าเงื่อนไขรายงาน"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>ล้างค่า</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] text-[15.5px] font-bold shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="พิมพ์หน้ารายงาน"
            >
              <Printer className="w-4 h-4 text-[#1D74E8]" />
              <span>พิมพ์</span>
            </button>

            <button
              type="button"
              onClick={handleGenerateReport}
              disabled={isSubmitting}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[16px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <Loader2 className="w-4.5 h-4.5 text-white animate-spin shrink-0" />
              ) : (
                <Plus className="w-4.5 h-4.5 text-white shrink-0" />
              )}
              <span>สร้างรายงาน</span>
            </button>
          </div>
        </div>

        {/* =====================================================================
            2. SOFT GRAY SEARCH & FILTER PILL STRIP (Matches Reference Toolbar)
            ===================================================================== */}
        <div className="bg-[#F6F7F9] rounded-[16px] p-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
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
              placeholder="ค้นหารายงาน..."
              className="w-full pl-10 pr-9 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[15.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
            />
            <SlidersHorizontal className="w-4 h-4 text-[#6B7280] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Right: Pill Filter Dropdowns for Report Criteria (All 4 Original Fields Preserved) */}
          <div className="flex items-center gap-2 flex-wrap xl:justify-end">
            {/* Field 1: ประเภทรายงาน */}
            <div className="relative">
              <FileText className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                title="ประเภทรายงาน"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[15px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[215px] truncate"
              >
                <option value="สรุปการลงทะเบียน">สรุปการลงทะเบียน</option>
                <option value="ผลการเรียนและคะแนนทดสอบ">ผลการเรียนและคะแนนทดสอบ</option>
                <option value="ประวัติการอบรมพนักงาน">ประวัติการอบรมพนักงาน</option>
                <option value="สรุปผลงานและโครงงาน">สรุปผลงานและโครงงาน</option>
                <option value="สถิติชั่วโมงการสอนและเข้าเรียน">สถิติชั่วโมงการสอนและเข้าเรียน</option>
                <option value="รายงานการออกใบรับรองพนักงาน">รายงานการออกใบรับรองพนักงาน</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Field 2: ช่วงวันที่ */}
            <div className="relative">
              <Calendar className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={dateRange}
                onChange={(e) => setDateRange(e.target.value)}
                title="ช่วงวันที่"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[15px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[205px] truncate"
              >
                <option value="1 ต.ค. - 31 ต.ค. 2569">1 ต.ค. - 31 ต.ค. 2569</option>
                <option value="1 พ.ย. - 30 พ.ย. 2569">1 พ.ย. - 30 พ.ย. 2569</option>
                <option value="1 ก.ย. - 30 ก.ย. 2569">1 ก.ย. - 30 ก.ย. 2569</option>
                <option value="ไตรมาส 4/2569 (ต.ค. - ธ.ค. 2569)">ไตรมาส 4/2569 (ต.ค. - ธ.ค. 2569)</option>
                <option value="ไตรมาส 3/2569 (ก.ค. - ก.ย. 2569)">ไตรมาส 3/2569 (ก.ค. - ก.ย. 2569)</option>
                <option value="ปีงบประมาณ 2569 (ทั้งปี)">ปีงบประมาณ 2569 (ทั้งปี)</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Field 3: แผนก */}
            <div className="relative">
              <Building className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                title="แผนก"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[15px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[175px] truncate"
              >
                <option value="ทุกแผนก">ทุกแผนก</option>
                <option value="ฝ่ายปฏิบัติการ">ฝ่ายปฏิบัติการ</option>
                <option value="ทรัพยากรบุคคล">ทรัพยากรบุคคล</option>
                <option value="ฝ่ายคลังสินค้าและการขนส่ง">ฝ่ายคลังสินค้าและการขนส่ง</option>
                <option value="ฝ่ายความปลอดภัยและอาชีวอนามัย">ฝ่ายความปลอดภัยและอาชีวอนามัย</option>
                <option value="ฝ่ายเทคโนโลยีสารสนเทศ">ฝ่ายเทคโนโลยีสารสนเทศ</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Field 4: รูปแบบไฟล์ (Excel / PDF Toggle Pill) */}
            <div className="inline-flex items-center p-0.5 bg-white border border-[#E5E7EB] rounded-xl">
              <button
                type="button"
                onClick={() => setFileFormat('excel')}
                className={`px-3 py-1.5 rounded-[10px] text-[14.5px] flex items-center gap-1.5 transition-all cursor-pointer select-none ${
                  fileFormat === 'excel'
                    ? 'bg-[#ECFDF5] text-[#047857] font-bold shadow-2xs'
                    : 'text-[#6B7280] hover:text-[#111827] font-medium'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                <span>Excel</span>
              </button>
              <button
                type="button"
                onClick={() => setFileFormat('pdf')}
                className={`px-3 py-1.5 rounded-[10px] text-[14.5px] flex items-center gap-1.5 transition-all cursor-pointer select-none ${
                  fileFormat === 'pdf'
                    ? 'bg-[#FFF1F2] text-[#BE123C] font-bold shadow-2xs'
                    : 'text-[#6B7280] hover:text-[#111827] font-medium'
                }`}
              >
                <span className="w-2 h-2 rounded-full bg-[#F43F5E] shrink-0" />
                <span>PDF</span>
              </button>
            </div>
          </div>
        </div>

        {/* =====================================================================
            3. UNIFIED ENTERPRISE DATA TABLE CARD (Tabs + Table + Footer Pagination)
            ===================================================================== */}
        <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-10px_rgba(15,23,42,0.07)] overflow-hidden">
          {/* Integrated Underline Status Tabs + Live Summary */}
          <div className="px-5 sm:px-6 pt-3.5 bg-white border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
              {[
                { id: 'all', label: 'ทั้งหมด', count: reportsList.length },
                { id: 'ready', label: 'พร้อมโหลด', count: readyCount },
                { id: 'generating', label: 'กำลังสร้าง', count: generatingCount }
              ].map((tab) => {
                const isTabActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setCurrentPage(1);
                    }}
                    className={`relative pb-3.5 text-[18.5px] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                      isTabActive
                        ? 'font-bold text-[#1D74E8]'
                        : 'font-medium text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`inline-flex items-center justify-center min-w-[26px] h-[24px] px-2 rounded-full text-[14.5px] font-bold leading-none transition-colors ${
                        isTabActive
                          ? 'bg-[#1D74E8] text-white shadow-2xs'
                          : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {tab.count}
                    </span>
                    {isTabActive && (
                      <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-t-full bg-[#1D74E8]" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-4 pb-3 text-[16.5px] text-[#64748B]">
              <div className="hidden md:flex items-center gap-1.5 text-[15px] text-[#94A3B8]">
                <Clock className="w-4 h-4 shrink-0" />
                <span>เก็บไฟล์รายงานย้อนหลัง 90 วัน</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                <span>
                  แสดง <strong className="text-[#0F172A]">{paginatedReports.length}</strong> จาก{' '}
                  <strong className="text-[#0F172A]">{filteredReports.length}</strong> รายการ
                </span>
              </div>
            </div>
          </div>

          {/* Enterprise Table */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[980px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[17.5px] font-bold text-[#475569] select-none">
                  <th className="py-4 pl-6 pr-3 w-[160px]">รหัสรายงาน</th>
                  <th className="py-4 px-3">ชื่อรายงาน / แผนก</th>
                  <th className="py-4 px-3 w-[180px]">ช่วงวันที่</th>
                  <th className="py-4 px-3 w-[125px]">รูปแบบไฟล์</th>
                  <th className="py-4 px-3 w-[180px]">
                    <button
                      type="button"
                      onClick={() => setSortAsc((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 hover:text-[#1D74E8] transition-colors cursor-pointer"
                    >
                      <span>ผู้สร้าง & วันที่</span>
                      <ArrowUpDown className="w-4 h-4 text-[#1D74E8]" />
                    </button>
                  </th>
                  <th className="py-4 px-3 w-[175px] text-center">สถานะ</th>
                  <th className="py-4 pl-3 pr-6 w-[165px] text-center">จัดการ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F1F5F9]">
                {paginatedReports.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-3">
                        <FileText className="w-7 h-7 text-[#94A3B8]" />
                      </div>
                      <p className="text-[19px] font-bold text-[#334155]">ไม่พบรายงานที่ตรงกับเงื่อนไข</p>
                      <p className="text-[16px] text-[#64748B] mt-1">ลองปรับคำค้นหาหรือเลือกแท็บอื่น</p>
                    </td>
                  </tr>
                ) : (
                  paginatedReports.map((item) => {
                    const isExcel = item.format === 'excel';
                    const isReady = item.status === 'ready';
                    const isSelected = selectedIds.includes(item.id);

                    return (
                      <tr
                        key={item.id}
                        onClick={() => toggleSelectRow(item.id)}
                        className={`group transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#EFF6FF]/65'
                            : 'bg-white hover:bg-[#F5F9FF]/75'
                        }`}
                      >
                        {/* Col 1: Report Code Pill + Left Accent Bar */}
                        <td className="relative py-4.5 pl-6 pr-3 whitespace-nowrap before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-transparent group-hover:before:bg-[#1D74E8] before:transition-colors">
                          <span className="inline-flex items-center px-3 py-1.5 rounded-xl bg-[#EFF6FF] text-[#1D74E8] border border-[#DBEAFE] text-[15.5px] font-bold font-mono tracking-tight">
                            {item.code}
                          </span>
                        </td>

                        {/* Col 2: Report Title + Department Chip */}
                        <td className="py-4.5 px-3">
                          <div className="text-[19px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-snug">
                            {item.title}
                          </div>
                          <div className="mt-1.5 flex items-center gap-2">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-[#F1F5F9] text-[#475569] text-[15px] font-medium">
                              <Building className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                              <span>{item.department}</span>
                            </span>
                          </div>
                        </td>

                        {/* Col 3: Date Range */}
                        <td className="py-4.5 px-3 whitespace-nowrap">
                          <div className="inline-flex items-center gap-2 text-[17px] font-semibold text-[#334155]">
                            <span className="w-7 h-7 rounded-lg bg-[#F1F5F9] text-[#64748B] group-hover:bg-[#EFF6FF] group-hover:text-[#1D74E8] flex items-center justify-center transition-colors shrink-0">
                              <Calendar className="w-4 h-4" />
                            </span>
                            <span>{item.dateRange}</span>
                          </div>
                        </td>

                        {/* Col 4: Format Dot Badge */}
                        <td className="py-4.5 px-3 whitespace-nowrap">
                          {isExcel ? (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15.5px] font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                              <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                              <span>Excel</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15.5px] font-bold bg-[#FFF1F2] text-[#E11D48] border border-[#FECDD3]">
                              <span className="w-2 h-2 rounded-full bg-[#F43F5E] shrink-0" />
                              <span>PDF</span>
                            </span>
                          )}
                        </td>

                        {/* Col 5: Creator & Created Date */}
                        <td className="py-4.5 px-3 whitespace-nowrap">
                          <div className="text-[17.5px] font-bold text-[#1E293B] leading-snug">
                            {item.creator}
                          </div>
                          <div className="text-[15px] text-[#64748B] mt-0.5">
                            {item.createdAt}
                          </div>
                        </td>

                        {/* Col 6: Status Pill */}
                        <td className="py-4.5 px-3 text-center whitespace-nowrap">
                          {isReady ? (
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[16px] font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                              <span className="w-2 h-2 rounded-full bg-[#10B981] shrink-0" />
                              <span>พร้อมดาวน์โหลด</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[16px] font-bold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]">
                              <Loader2 className="w-4 h-4 animate-spin shrink-0" />
                              <span>กำลังสร้าง</span>
                            </span>
                          )}
                        </td>

                        {/* Col 7: Action Button */}
                        <td className="py-4.5 pl-3 pr-6 text-center whitespace-nowrap">
                          {isReady ? (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleDownload(item);
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[16px] font-bold text-[#1D74E8] bg-[#EFF6FF] border border-[#DBEAFE] hover:bg-[#1D74E8] hover:text-white hover:border-[#1D74E8] transition-all cursor-pointer active:scale-95"
                            >
                              <Download className="w-4 h-4 shrink-0" />
                              <span>ดาวน์โหลด</span>
                            </button>
                          ) : (
                            <span className="inline-flex items-center px-3.5 py-2 rounded-xl text-[15.5px] font-semibold text-[#94A3B8] bg-[#F8FAFC] border border-[#E2E8F0] select-none">
                              กำลังประมวลผล...
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>

          {/* Integrated Footer Pagination */}
          <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC]/80 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[16.5px] text-[#64748B]">
            <div>
              แสดง <span className="font-bold text-[#0F172A]">{showingStart} – {showingEnd}</span> จาก{' '}
              <span className="font-bold text-[#0F172A]">{filteredReports.length}</span> รายการ (รายงานที่สร้างแล้ว)
            </div>

            <div className="flex items-center gap-1.5 self-center sm:self-auto">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1D74E8] hover:border-[#BFDBFE] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าก่อนหน้า"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                <button
                  key={pg}
                  type="button"
                  onClick={() => setCurrentPage(pg)}
                  className={`min-w-[36px] h-[36px] px-2.5 rounded-xl text-[16px] font-bold transition-colors cursor-pointer ${
                    pg === safePage
                      ? 'bg-[#1D74E8] text-white shadow-2xs'
                      : 'bg-white border border-[#E2E8F0] text-[#334155] hover:bg-[#EFF6FF] hover:text-[#1D74E8]'
                  }`}
                >
                  {pg}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-9 h-9 flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1D74E8] hover:border-[#BFDBFE] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าถัดไป"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-[#64748B]">รายการต่อหน้า</span>
              <div className="relative">
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="appearance-none pl-3.5 pr-8 py-1.5 bg-white border border-[#E2E8F0] rounded-xl text-[16px] font-bold text-[#0F172A] focus:outline-none focus:border-[#1D74E8] cursor-pointer"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
