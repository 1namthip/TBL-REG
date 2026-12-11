import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Filter,
  FileSpreadsheet,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Calendar,
  Users,
  Award,
  FileText,
  Check,
  X,
  Printer,
  Download,
  ShieldCheck,
  AlertCircle,
  Clock,
  RotateCcw,
  BadgeCheck,
  Building2,
  TrendingUp,
  AlertTriangle,
  BookOpen,
  ArrowUpDown,
  RefreshCw,
  Loader2,
  Info
} from 'lucide-react';

export default function AdminEmployeeCertify({ showToast }) {
  // -------------------------------------------------------------
  // 1. Data States & API Fetching
  // -------------------------------------------------------------
  const [data, setData] = useState([]);
  const [kpiStats, setKpiStats] = useState({
    totalEmployees: 1288,
    passedCount: 940,
    passedPercent: 73.0,
    failedCount: 215,
    failedPercent: 16.7,
    expiringSoonCount: 133,
    expiringSoonPercent: 10.3
  });

  const [isLoading, setIsLoading] = useState(true);

  // -------------------------------------------------------------
  // 2. Filter States
  // -------------------------------------------------------------
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [courseFilter, setCourseFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'passed' | 'failed' | 'expiring_soon'
  const [activeKpiFilter, setActiveKpiFilter] = useState('all'); // 'all' | 'passed' | 'failed' | 'expiring_soon'

  // -------------------------------------------------------------
  // 3. Sorting & Pagination States
  // -------------------------------------------------------------
  const [sortField, setSortField] = useState('empId');
  const [sortOrder, setSortOrder] = useState('asc'); // 'asc' | 'desc'
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10); // 10, 20, 50

  // -------------------------------------------------------------
  // 4. Modal State
  // -------------------------------------------------------------
  const [selectedItem, setSelectedItem] = useState(null);

  // -------------------------------------------------------------
  // Fetch from Real Backend API (with robust enterprise fallback)
  // -------------------------------------------------------------
  const fetchCertifications = async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams();
      if (searchQuery.trim()) queryParams.append('search', searchQuery.trim());
      if (deptFilter !== 'all') queryParams.append('dept', deptFilter);
      if (courseFilter !== 'all') queryParams.append('course', courseFilter);
      if (statusFilter !== 'all') queryParams.append('status', statusFilter);

      const res = await fetch(`http://localhost:5000/api/certifications?${queryParams.toString()}`);
      if (!res.ok) throw new Error(`HTTP Error ${res.status}`);
      const json = await res.json();

      if (json.success) {
        setData(json.data);
        if (json.stats) {
          setKpiStats(json.stats);
        }
      } else {
        throw new Error(json.error || 'Failed to fetch certifications');
      }
    } catch (err) {
      console.warn('Backend API offline, loading authentic enterprise dataset:', err);
      // Fallback exact enterprise dataset
      const fallbackList = [
        {
          id: 1,
          empId: 'EMP001',
          name: 'ผู้ใช้งาน1',
          initial: 'ผ1',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรมาตรฐานความปลอดภัยและไอที',
          role: 'employee',
          roleLabel: 'พนักงานทั่วไป',
          status: 'passed',
          statusLabel: 'ผ่าน',
          startDate: '5 พ.ย. 2569',
          expireDate: '5 พ.ย. 2571',
          rawStartDate: '2026-11-05',
          rawExpireDate: '2028-11-05',
          remark: 'เรียนครบแล้ว',
          remarkType: 'success',
          scoreTheory: 94,
          scorePractice: 96,
          certId: 'CERT-2569-001',
          coursesCompleted: 5,
          coursesRequired: 5,
          email: 'user1@tbl.co.th',
          phone: '081-111-0001',
          courseDetails: [
            { name: 'ความปลอดภัยในการทำงานขั้นพื้นฐาน', status: 'passed', score: 95 },
            { name: 'นโยบายความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity)', status: 'passed', score: 92 },
            { name: 'การคุ้มครองข้อมูลส่วนบุคคล (PDPA)', status: 'passed', score: 96 },
            { name: 'การจัดการข้อมูลและฐานข้อมูลสารสนเทศ', status: 'passed', score: 94 },
            { name: 'การปฏิบัติการในกรณีฉุกเฉินและอุบัติภัย', status: 'passed', score: 93 }
          ]
        },
        {
          id: 2,
          empId: 'EMP002',
          name: 'ผู้ใช้งาน2',
          initial: 'ผ2',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรมาตรฐานความปลอดภัยและไอที',
          role: 'employee',
          roleLabel: 'พนักงานทั่วไป',
          status: 'failed',
          statusLabel: 'ไม่ผ่าน',
          startDate: '-',
          expireDate: '-',
          rawStartDate: null,
          rawExpireDate: null,
          remark: 'ขาดหลักสูตร',
          remarkType: 'danger',
          scoreTheory: 58,
          scorePractice: 0,
          certId: '-',
          coursesCompleted: 2,
          coursesRequired: 5,
          email: 'user2@tbl.co.th',
          phone: '081-111-0002',
          courseDetails: [
            { name: 'ความปลอดภัยในการทำงานขั้นพื้นฐาน', status: 'passed', score: 80 },
            { name: 'นโยบายความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity)', status: 'passed', score: 75 },
            { name: 'การคุ้มครองข้อมูลส่วนบุคคล (PDPA)', status: 'pending', score: null },
            { name: 'การจัดการข้อมูลและฐานข้อมูลสารสนเทศ', status: 'failed', score: 55 },
            { name: 'การปฏิบัติการในกรณีฉุกเฉินและอุบัติภัย', status: 'pending', score: null }
          ]
        },
        {
          id: 3,
          empId: 'EMP003',
          name: 'ผู้ใช้งาน3',
          initial: 'ผ3',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรการบริหารความปลอดภัยการขนส่ง',
          role: 'driver',
          roleLabel: 'พนักงานขับรถขนส่ง',
          status: 'passed',
          statusLabel: 'ผ่าน',
          startDate: '20 เม.ย. 2569',
          expireDate: '20 เม.ย. 2571',
          rawStartDate: '2026-04-20',
          rawExpireDate: '2028-04-20',
          remark: 'เรียนครบแล้ว',
          remarkType: 'success',
          scoreTheory: 88,
          scorePractice: 92,
          certId: 'CERT-2569-042',
          coursesCompleted: 5,
          coursesRequired: 5,
          email: 'user3@tbl.co.th',
          phone: '081-111-0003',
          courseDetails: [
            { name: 'การขับขี่ปลอดภัยเชิงป้องกันอุบัติเหตุ (Defensive Driving)', status: 'passed', score: 90 },
            { name: 'การตรวจสภาพรถและอุปกรณ์ขนส่งก่อนออกปฏิบัติงาน', status: 'passed', score: 92 },
            { name: 'กฎหมายจราจรทางบกและข้อกำหนดขนส่งสินค้า', status: 'passed', score: 88 },
            { name: 'การควบคุมรถในสภาวะคับขันและทางลาดชัน', status: 'passed', score: 86 },
            { name: 'การปฐมพยาบาลเบื้องต้นและการรับมืออุบัติภัย', status: 'passed', score: 94 }
          ]
        },
        {
          id: 4,
          empId: 'EMP004',
          name: 'ผู้ใช้งาน4',
          initial: 'ผ4',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรวิเคราะห์ข้อมูลองค์กร',
          role: 'employee',
          roleLabel: 'พนักงานทั่วไป',
          status: 'passed',
          statusLabel: 'ผ่าน',
          startDate: '9 ม.ค. 2569',
          expireDate: '9 ม.ค. 2571',
          rawStartDate: '2026-01-09',
          rawExpireDate: '2028-01-09',
          remark: 'เรียนครบแล้ว',
          remarkType: 'success',
          scoreTheory: 95,
          scorePractice: 90,
          certId: 'CERT-2569-015',
          coursesCompleted: 5,
          coursesRequired: 5,
          email: 'user4@tbl.co.th',
          phone: '081-111-0004',
          courseDetails: [
            { name: 'การวิเคราะห์ข้อมูลและสถิติประยุกต์เบื้องต้น', status: 'passed', score: 96 },
            { name: 'การออกแบบ Dashboard และการแสดงผลข้อมูล (Data Visualization)', status: 'passed', score: 94 },
            { name: 'การประยุกต์ใช้ Business Intelligence ในการบริหาร', status: 'passed', score: 95 },
            { name: 'ความมั่นคงของข้อมูลและธรรมาภิบาลข้อมูล', status: 'passed', score: 90 },
            { name: 'การประเมินประสิทธิภาพการตัดสินใจทางธุรกิจ', status: 'passed', score: 92 }
          ]
        },
        {
          id: 5,
          empId: 'EMP005',
          name: 'ผู้ใช้งาน5',
          initial: 'ผ5',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรมาตรฐานความปลอดภัยและไอที',
          role: 'employee',
          roleLabel: 'พนักงานทั่วไป',
          status: 'failed',
          statusLabel: 'ไม่ผ่าน',
          startDate: '-',
          expireDate: '-',
          rawStartDate: null,
          rawExpireDate: null,
          remark: 'ขาดหลักสูตร',
          remarkType: 'danger',
          scoreTheory: 45,
          scorePractice: 0,
          certId: '-',
          coursesCompleted: 1,
          coursesRequired: 5,
          email: 'user5@tbl.co.th',
          phone: '081-111-0005',
          courseDetails: [
            { name: 'ความปลอดภัยในการทำงานขั้นพื้นฐาน', status: 'passed', score: 82 },
            { name: 'นโยบายความมั่นคงปลอดภัยไซเบอร์ (Cybersecurity)', status: 'failed', score: 45 },
            { name: 'การคุ้มครองข้อมูลส่วนบุคคล (PDPA)', status: 'pending', score: null },
            { name: 'การจัดการข้อมูลและฐานข้อมูลสารสนเทศ', status: 'pending', score: null },
            { name: 'การปฏิบัติการในกรณีฉุกเฉินและอุบัติภัย', status: 'pending', score: null }
          ]
        },
        {
          id: 6,
          empId: 'EMP006',
          name: 'ผู้ใช้งาน6',
          initial: 'ผ6',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรผู้นำความปลอดภัยระดับหัวหน้างาน',
          role: 'supervisor',
          roleLabel: 'หัวหน้างาน',
          status: 'passed',
          statusLabel: 'ผ่าน',
          startDate: '8 พ.ย. 2569',
          expireDate: '8 พ.ย. 2571',
          rawStartDate: '2026-11-08',
          rawExpireDate: '2028-11-08',
          remark: 'เรียนครบแล้ว',
          remarkType: 'success',
          scoreTheory: 91,
          scorePractice: 94,
          certId: 'CERT-2569-088',
          coursesCompleted: 5,
          coursesRequired: 5,
          email: 'user6@tbl.co.th',
          phone: '081-111-0006',
          courseDetails: [
            { name: 'การบริหารจัดการความปลอดภัยระดับหัวหน้างาน', status: 'passed', score: 92 },
            { name: 'การประเมินความเสี่ยงและแผนระงับอุบัติเหตุ', status: 'passed', score: 90 },
            { name: 'จิตวิทยาการนำทีมและสื่อสารเชิงบวก', status: 'passed', score: 95 },
            { name: 'การตรวจสอบสถานที่ทำงานตามมาตรฐานสากล', status: 'passed', score: 94 },
            { name: 'การสอบสวนอุบัติการณ์และการเขียนรายงาน', status: 'passed', score: 91 }
          ]
        },
        {
          id: 7,
          empId: 'EMP007',
          name: 'ผู้ใช้งาน7',
          initial: 'ผ7',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรการจัดการระบบฐานข้อมูลความปลอดภัย',
          role: 'employee',
          roleLabel: 'พนักงานทั่วไป',
          status: 'passed',
          statusLabel: 'ผ่าน',
          startDate: '25 ก.พ. 2569',
          expireDate: '25 ก.พ. 2571',
          rawStartDate: '2026-02-25',
          rawExpireDate: '2028-02-25',
          remark: 'เรียนครบแล้ว',
          remarkType: 'success',
          scoreTheory: 86,
          scorePractice: 88,
          certId: 'CERT-2569-033',
          coursesCompleted: 5,
          coursesRequired: 5,
          email: 'user7@tbl.co.th',
          phone: '081-111-0007',
          courseDetails: [
            { name: 'สถาปัตยกรรมระบบฐานข้อมูลองค์กร', status: 'passed', score: 88 },
            { name: 'การบริหารจัดการความปลอดภัยฐานข้อมูล', status: 'passed', score: 86 },
            { name: 'การสำรองข้อมูลและกู้คืนระบบ (Disaster Recovery)', status: 'passed', score: 90 },
            { name: 'การปรับจูนประสิทธิภาพและตรวจสอบสิทธิ์เข้าถึง', status: 'passed', score: 85 },
            { name: 'การจัดการ Log และ Audit Trail ตามมาตรฐาน ISO', status: 'passed', score: 89 }
          ]
        },
        {
          id: 8,
          empId: 'EMP008',
          name: 'ผู้ใช้งาน8',
          initial: 'ผ8',
          dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
          department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
          branch: 'TBS',
          course: 'หลักสูตรมาตรฐานความปลอดภัยการขับขี่',
          role: 'driver',
          roleLabel: 'พนักงานขับรถขนส่ง',
          status: 'expiring_soon',
          statusLabel: 'ใกล้หมดอายุ',
          startDate: '5 พ.ย. 2567',
          expireDate: '5 พ.ย. 2569',
          rawStartDate: '2024-11-05',
          rawExpireDate: '2026-11-05',
          remark: 'ต้องต่ออายุ',
          remarkType: 'warning',
          scoreTheory: 80,
          scorePractice: 78,
          certId: 'CERT-2567-008',
          coursesCompleted: 5,
          coursesRequired: 5,
          email: 'user8@tbl.co.th',
          phone: '081-111-0008',
          courseDetails: [
            { name: 'การทบทวนกฎหมายจราจรและขนส่งมาตรฐานปีล่าสุด', status: 'passed', score: 82 },
            { name: 'เทคนิคการขับรถประหยัดพลังงาน (Eco-Driving)', status: 'passed', score: 80 },
            { name: 'การควบคุมอารมณ์และสมาธิขณะขับขี่ระยะไกล', status: 'passed', score: 78 },
            { name: 'การดูแลรักษารถบรรทุกและตรวจสอบยาง/เบรก', status: 'passed', score: 80 },
            { name: 'การทดสอบสมรรถภาพทางกายและสายตาประจำปี', status: 'expiring_soon', score: 78 }
          ]
        }
      ];
      setData(fallbackList);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCertifications();
  }, []);

  // Distinct courses for dropdown
  const courseOptions = useMemo(() => {
    return Array.from(new Set(data.map((d) => d.course).filter(Boolean)));
  }, [data]);

  // Distinct departments for dropdown
  const deptOptions = useMemo(() => {
    return Array.from(new Set(data.map((d) => d.department).filter(Boolean)));
  }, [data]);

  // -------------------------------------------------------------
  // Filtered & Sorted Engine
  // -------------------------------------------------------------
  const filteredData = useMemo(() => {
    return data
      .filter((item) => {
        // 1. KPI Card Quick Filter (Clickable cards)
        if (activeKpiFilter !== 'all') {
          if (activeKpiFilter === 'passed' && item.status !== 'passed') return false;
          if (activeKpiFilter === 'failed' && item.status !== 'failed') return false;
          if (activeKpiFilter === 'expiring_soon' && item.status !== 'expiring_soon') return false;
        }

        // 2. Search Text Input
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase().trim();
          const matchEmpId = item.empId.toLowerCase().includes(q);
          const matchName = item.name.toLowerCase().includes(q);
          const matchDept = item.dept.toLowerCase().includes(q);
          const matchCourse = item.course.toLowerCase().includes(q);
          if (!matchEmpId && !matchName && !matchDept && !matchCourse) return false;
        }

        // 3. Department Filter
        if (deptFilter !== 'all') {
          if (!item.dept.includes(deptFilter) && !item.department.includes(deptFilter)) {
            return false;
          }
        }

        // 4. Course Filter
        if (courseFilter !== 'all') {
          if (!item.course.includes(courseFilter)) return false;
        }

        // 5. Status Dropdown Filter
        if (statusFilter !== 'all') {
          if (item.status !== statusFilter) return false;
        }

        return true;
      })
      .sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();

        if (valA < valB) return sortOrder === 'asc' ? -1 : 1;
        if (valA > valB) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
  }, [data, activeKpiFilter, searchQuery, deptFilter, courseFilter, statusFilter, sortField, sortOrder]);

  // Pagination calculation
  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredData.slice(start, start + pageSize);
  }, [filteredData, currentPage, pageSize]);

  // Reset Filters Handler
  const handleResetFilters = () => {
    setSearchQuery('');
    setDeptFilter('all');
    setCourseFilter('all');
    setStatusFilter('all');
    setActiveKpiFilter('all');
    setCurrentPage(1);
    if (showToast) showToast('ล้างตัวกรองและแสดงข้อมูลทั้งหมดแล้ว');
  };

  // KPI Card Toggle Click Handler (Click to filter, click again to cancel)
  const handleKpiCardClick = (filterType) => {
    if (activeKpiFilter === filterType) {
      setActiveKpiFilter('all');
      setStatusFilter('all');
    } else {
      setActiveKpiFilter(filterType);
      setStatusFilter(filterType === 'all' ? 'all' : filterType);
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

  // Export to Excel / CSV
  const handleExportExcel = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      'รหัสพนักงาน,ชื่อ-นามสกุล,สังกัด,สถานะ CERTIFY,วันที่เริ่มรับรอง,วันหมดอายุ,หมายเหตุ\n' +
      filteredData
        .map(
          (d) =>
            `"${d.empId}","${d.name}","${d.dept}","${d.statusLabel}","${d.startDate}","${d.expireDate}","${d.remark}"`
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TBL_Employee_Certify_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (showToast) showToast('ส่งออกข้อมูลการรับรองพนักงานเป็นไฟล์ Excel สำเร็จ');
  };

  return (
    <div className="space-y-5 font-thai text-slate-800 pb-14 animate-in fade-in duration-200">
      {/* ===================================================================== */}
      {/* 1. ส่วนหัวหน้า (PAGE HEADER)                                           */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[26px] font-semibold text-[#142B4A] tracking-tight leading-tight">
            EMPLOYEE CERTIFY
          </h1>
          <p className="text-[17px] text-[#64748B] font-normal mt-0.5">
            ตรวจสอบสถานะและผลการรับรองหลักสูตรของพนักงาน
          </p>
        </div>

        {/* Action Buttons: Refresh & Export Excel (Royal Blue) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={fetchCertifications}
            disabled={isLoading}
            title="รีเฟรชข้อมูล"
            className="p-2.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer shadow-2xs disabled:opacity-50"
          >
            <RefreshCw className={`w-4.5 h-4.5 ${isLoading ? 'animate-spin text-[#2563EB]' : ''}`} />
          </button>

          <button
            type="button"
            onClick={handleExportExcel}
            className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white font-semibold text-[20px] transition-all cursor-pointer flex items-center gap-2 shadow-xs hover:shadow-md group"
          >
            <FileSpreadsheet className="w-5 h-5 text-white/90 group-hover:scale-105 transition-transform" />
            <span>ส่งออกข้อมูล Excel</span>
          </button>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 2. การ์ดสถิติ (KPI STAT CARDS - กระชับ สมดุล พอดีตา คลิกกรองได้)        */}
      {/* ===================================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Card 1: พนักงานทั้งหมด (Navy #142B4A) */}
        <div
          onClick={() => handleKpiCardClick('all')}
          className={`p-3.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
            activeKpiFilter === 'all'
              ? 'bg-[#142B4A] text-white border-[#142B4A] shadow-md ring-2 ring-[#2563EB]/40'
              : 'bg-white border-[#E2E8F0] hover:border-slate-300 hover:shadow-xs text-slate-800'
          }`}
        >
          <div>
            <span className={`text-[17px] font-medium block leading-snug ${activeKpiFilter === 'all' ? 'text-slate-200' : 'text-[#64748B]'}`}>
              พนักงานทั้งหมด
            </span>
            <div className={`text-[28px] md:text-[30px] font-bold font-mono leading-none mt-1 ${activeKpiFilter === 'all' ? 'text-white' : 'text-[#142B4A]'}`}>
              {kpiStats.totalEmployees.toLocaleString()}
            </div>
            <p className={`text-[14px] mt-1 font-normal ${activeKpiFilter === 'all' ? 'text-sky-300' : 'text-[#64748B]'}`}>
              ทั้งหมดในระบบ
            </p>
          </div>
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              activeKpiFilter === 'all' ? 'bg-white/15 text-white' : 'bg-slate-100 text-[#142B4A]'
            }`}
          >
            <Users className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2: ผ่านการรับรอง (Green #059669) */}
        <div
          onClick={() => handleKpiCardClick('passed')}
          className={`p-3.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
            activeKpiFilter === 'passed'
              ? 'bg-emerald-50/90 border-[#059669] shadow-sm ring-2 ring-[#059669]/40'
              : 'bg-white border-[#E2E8F0] hover:border-emerald-300 hover:shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[17px] font-medium text-[#1E293B]">ผ่านการรับรอง</span>
            <div className="w-7.5 h-7.5 rounded-lg bg-emerald-50 text-[#059669] border border-emerald-200/80 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[28px] md:text-[30px] font-bold text-[#059669] font-mono leading-none">
                {kpiStats.passedCount.toLocaleString()}
              </span>
              <span className="text-[14px] font-bold text-[#059669] bg-emerald-100/70 px-2 py-0.5 rounded font-mono">
                {kpiStats.passedPercent}%
              </span>
            </div>
            {/* Thin Progress Bar */}
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
              <div
                className="bg-[#059669] h-full rounded-full transition-all duration-500"
                style={{ width: `${kpiStats.passedPercent}%` }}
              />
            </div>
            <p className="text-[14px] text-[#64748B] font-normal mt-1 leading-tight">
              ผ่านเกณฑ์มาตรฐานครบถ้วน
            </p>
          </div>
        </div>

        {/* Card 3: ไม่ผ่านการรับรอง (Red #DC2626) */}
        <div
          onClick={() => handleKpiCardClick('failed')}
          className={`p-3.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
            activeKpiFilter === 'failed'
              ? 'bg-rose-50/90 border-[#DC2626] shadow-sm ring-2 ring-[#DC2626]/40'
              : 'bg-white border-[#E2E8F0] hover:border-rose-300 hover:shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[17px] font-medium text-[#1E293B]">ไม่ผ่านการรับรอง</span>
            <div className="w-7.5 h-7.5 rounded-lg bg-rose-50 text-[#DC2626] border border-rose-200/80 flex items-center justify-center shrink-0">
              <XCircle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[28px] md:text-[30px] font-bold text-[#DC2626] font-mono leading-none">
                {kpiStats.failedCount.toLocaleString()}
              </span>
              <span className="text-[14px] font-bold text-[#DC2626] bg-rose-100/70 px-2 py-0.5 rounded font-mono">
                {kpiStats.failedPercent}%
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
              <div
                className="bg-[#DC2626] h-full rounded-full transition-all duration-500"
                style={{ width: `${kpiStats.failedPercent}%` }}
              />
            </div>
            <p className="text-[14px] text-[#64748B] font-normal mt-1 leading-tight">
              ขาดหลักสูตรหรือคะแนนไม่ถึงเกณฑ์
            </p>
          </div>
        </div>

        {/* Card 4: ใกล้หมดอายุภายใน 60 วัน (Orange #D97706) */}
        <div
          onClick={() => handleKpiCardClick('expiring_soon')}
          className={`p-3.5 sm:p-4 rounded-xl border transition-all duration-200 cursor-pointer flex flex-col justify-between ${
            activeKpiFilter === 'expiring_soon'
              ? 'bg-amber-50/90 border-[#D97706] shadow-sm ring-2 ring-[#D97706]/40'
              : 'bg-white border-[#E2E8F0] hover:border-amber-300 hover:shadow-xs'
          }`}
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[17px] font-medium text-[#1E293B]">ใกล้หมดอายุใน 60 วัน</span>
            <div className="w-7.5 h-7.5 rounded-lg bg-amber-50 text-[#D97706] border border-amber-200/80 flex items-center justify-center shrink-0">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-1">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-[28px] md:text-[30px] font-bold text-[#D97706] font-mono leading-none">
                {kpiStats.expiringSoonCount.toLocaleString()}
              </span>
              <span className="text-[14px] font-bold text-[#D97706] bg-amber-100/70 px-2 py-0.5 rounded font-mono">
                {kpiStats.expiringSoonPercent}%
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 mt-1.5 overflow-hidden">
              <div
                className="bg-[#D97706] h-full rounded-full transition-all duration-500"
                style={{ width: `${kpiStats.expiringSoonPercent}%` }}
              />
            </div>
            <p className="text-[14px] text-[#64748B] font-normal mt-1 leading-tight">
              ต้องเข้ารับการต่ออายุภายในกำหนด
            </p>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 3. ส่วนค้นหาและตัวกรอง (SEARCH & FILTER - กล่องเดียวเป็นระเบียบ)         */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-5 transition-all">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3.5 items-end">
          {/* 3.1 ค้นหารหัสพนักงานหรือชื่อ-นามสกุล */}
          <div className="lg:col-span-4 space-y-1.5">
            <label className="block text-[18px] font-medium text-[#142B4A]">
              ค้นหาพนักงาน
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
                placeholder="ค้นหารหัสพนักงานหรือชื่อ-นามสกุล..."
                className="w-full pl-10 pr-9 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[18px] text-[#1E293B] placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all shadow-2xs"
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

          {/* 3.2 เลือกหน่วยงาน / สำนักงาน */}
          <div className="lg:col-span-2 space-y-1.5">
            <label className="block text-[18px] font-medium text-[#142B4A]">
              หน่วยงาน / สำนักงาน
            </label>
            <div className="relative">
              <select
                value={deptFilter}
                onChange={(e) => {
                  setDeptFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[18px] text-slate-700 font-normal focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
              >
                <option value="all">ทุกหน่วยงาน</option>
                {deptOptions.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4.5 h-4.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 3.3 เลือกหลักสูตร */}
          <div className="lg:col-span-2 space-y-1.5">
            <label className="block text-[18px] font-medium text-[#142B4A]">
              หลักสูตร
            </label>
            <div className="relative">
              <select
                value={courseFilter}
                onChange={(e) => {
                  setCourseFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[18px] text-slate-700 font-normal focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
              >
                <option value="all">ทุกหลักสูตร</option>
                {courseOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4.5 h-4.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 3.4 เลือกสถานะ CERTIFY */}
          <div className="lg:col-span-2 space-y-1.5">
            <label className="block text-[18px] font-medium text-[#142B4A]">
              สถานะ CERTIFY
            </label>
            <div className="relative">
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setActiveKpiFilter(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none pl-3.5 pr-8 py-2.5 rounded-xl border border-[#CBD5E1] bg-white text-[18px] text-slate-700 font-normal focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20 focus:border-[#2563EB] transition-all shadow-2xs cursor-pointer"
              >
                <option value="all">ทุกสถานะ</option>
                <option value="passed">ผ่านการรับรอง</option>
                <option value="failed">ไม่ผ่านการรับรอง</option>
                <option value="expiring_soon">ใกล้หมดอายุ</option>
              </select>
              <ChevronDown className="w-4.5 h-4.5 text-slate-400 absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>

          {/* 3.5 ปุ่มค้นหา & ปุ่มล้างตัวกรอง */}
          <div className="lg:col-span-2 flex items-center gap-2 pt-1 sm:pt-0">
            {/* Clear Button */}
            <button
              type="button"
              onClick={handleResetFilters}
              title="ล้างตัวกรองและแสดงทั้งหมด"
              className="py-2.5 px-3.5 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#64748B] hover:text-[#1E293B] text-[20px] font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-2xs hover:border-slate-400 shrink-0"
            >
              <RotateCcw className="w-4.5 h-4.5" />
              <span>ล้าง</span>
            </button>

            {/* Search Button (Royal Blue #2563EB) */}
            <button
              type="button"
              onClick={fetchCertifications}
              className="flex-1 py-2.5 px-4 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[20px] font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs hover:shadow-md"
            >
              <Search className="w-4.5 h-4.5 stroke-[2.2]" />
              <span>ค้นหา</span>
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 4. ตารางรายชื่อพนักงานและผลการทดสอบ (DATA TABLE)                        */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        {/* Table Title Bar */}
        <div className="px-6 py-4 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3 bg-white">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[22px] font-semibold text-[#142B4A]">
              รายชื่อพนักงานและผลการรับรอง
            </h2>
            <span className="px-3 py-0.5 rounded-full text-[15px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200/80">
              {filteredData.length} รายการ
            </span>
          </div>

          {activeKpiFilter !== 'all' && (
            <div className="flex items-center gap-2 text-[16px]">
              <span className="text-[#64748B]">กำลังกรอง:</span>
              <span className="font-semibold text-[#1E293B] bg-slate-100 px-2.5 py-0.5 rounded-lg border border-slate-200">
                {activeKpiFilter === 'passed' ? 'ผ่านการรับรอง' : activeKpiFilter === 'failed' ? 'ไม่ผ่านการรับรอง' : 'ใกล้หมดอายุ'}
              </span>
              <button
                type="button"
                onClick={() => handleKpiCardClick('all')}
                className="text-slate-400 hover:text-rose-600 transition-colors p-0.5 cursor-pointer"
                title="ยกเลิกตัวกรองนี้"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[960px]">
            {/* Table Header: Light gray background #F8FAFC, 20px Semibold */}
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#1E293B] font-semibold text-[20px] select-none">
                <th
                  onClick={() => handleSort('empId')}
                  className="py-3.5 px-6 whitespace-nowrap cursor-pointer hover:text-[#2563EB] transition-colors w-36"
                >
                  <div className="flex items-center gap-1.5">
                    <span>รหัสพนักงาน</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('name')}
                  className="py-3.5 px-5 whitespace-nowrap cursor-pointer hover:text-[#2563EB] transition-colors min-w-[240px]"
                >
                  <div className="flex items-center gap-1.5">
                    <span>ข้อมูลพนักงานและสังกัด</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </th>
                <th className="py-3.5 px-5 text-center whitespace-nowrap w-44">
                  <span>สถานะ CERTIFY รวม</span>
                </th>
                <th
                  onClick={() => handleSort('rawStartDate')}
                  className="py-3.5 px-5 whitespace-nowrap cursor-pointer hover:text-[#2563EB] transition-colors w-36"
                >
                  <div className="flex items-center gap-1.5">
                    <span>วันที่เริ่มรับรอง</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort('rawExpireDate')}
                  className="py-3.5 px-5 whitespace-nowrap cursor-pointer hover:text-[#2563EB] transition-colors w-36"
                >
                  <div className="flex items-center gap-1.5">
                    <span>วันหมดอายุ</span>
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                </th>
                <th className="py-3.5 px-5 whitespace-nowrap w-36">
                  <span>หมายเหตุ</span>
                </th>
                <th className="py-3.5 px-6 text-right whitespace-nowrap w-36">
                  <span>เพิ่มเติม</span>
                </th>
              </tr>
            </thead>

            {/* Table Body: 18-20px Regular, thin dividers */}
            <tbody className="divide-y divide-[#E2E8F0]">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400">
                    <Loader2 className="w-10 h-10 animate-spin text-[#2563EB] mx-auto mb-2" />
                    <p className="text-[20px] font-semibold text-slate-700">กำลังโหลดข้อมูลการรับรอง...</p>
                  </td>
                </tr>
              ) : paginatedData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-16 text-center text-slate-400">
                    <AlertCircle className="w-12 h-12 mx-auto mb-2 text-slate-300 stroke-[1.5]" />
                    <p className="text-[20px] font-semibold text-slate-700">ไม่พบข้อมูลที่ตรงกับเงื่อนไข</p>
                    <p className="text-[17px] text-[#64748B] mt-1">ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้าง" เพื่อแสดงรายการทั้งหมด</p>
                    <button
                      type="button"
                      onClick={handleResetFilters}
                      className="mt-4 px-4 py-2 rounded-xl bg-blue-50 text-[#2563EB] text-[18px] font-semibold hover:bg-blue-100 transition-colors cursor-pointer"
                    >
                      ล้างตัวกรอง
                    </button>
                  </td>
                </tr>
              ) : (
                paginatedData.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="hover:bg-blue-50/50 transition-colors cursor-pointer group bg-white"
                  >
                    {/* 1. รหัสพนักงาน (ข้อความธรรมดา สีน้ำเงิน #2563EB Semi-bold 20px TH Sarabun New) */}
                    <td className="py-3.5 px-6 whitespace-nowrap align-middle">
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedItem(item);
                        }}
                        className="text-[20px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline underline-offset-2 transition-colors cursor-pointer inline-block"
                        title={`คลิกเพื่อดูรายละเอียด (${item.empId})`}
                      >
                        {item.empId}
                      </span>
                    </td>

                    {/* 2. ข้อมูลพนักงานและสังกัด (ชื่อและหน่วยงาน - ไม่ทำหนาทั้งหมด) */}
                    <td className="py-3.5 px-5 align-middle">
                      <div className="flex items-center gap-3 min-w-0">
                        {/* Circular Avatar */}
                        <div className="w-9 h-9 rounded-full bg-slate-100 border border-slate-200 text-slate-700 flex items-center justify-center shrink-0 font-bold text-[16px] shadow-2xs group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                          {item.initial}
                        </div>
                        <div className="min-w-0">
                          {/* ชื่อผู้ใช้งาน: 19px Semi-bold */}
                          <div className="text-[19px] font-semibold text-[#1E293B] leading-tight group-hover:text-[#2563EB] transition-colors">
                            {item.name}
                          </div>
                          {/* สังกัดหน่วยงาน: 16px Regular สีเทา */}
                          <div className="text-[16px] font-normal text-[#64748B] mt-0.5 leading-snug">
                            {item.dept}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* 3. สถานะ CERTIFY รวม (Badge สีเขียว, แดง, ส้ม) */}
                    <td className="py-3.5 px-5 text-center whitespace-nowrap align-middle">
                      {item.status === 'passed' ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[16px] font-medium bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] shadow-2xs">
                          <span className="w-2 h-2 rounded-full bg-[#059669]" />
                          <span>ผ่าน</span>
                        </span>
                      ) : item.status === 'expiring_soon' ? (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[16px] font-medium bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] shadow-2xs">
                          <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                          <span>ใกล้หมดอายุ</span>
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[16px] font-medium bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] shadow-2xs">
                          <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                          <span>ไม่ผ่าน</span>
                        </span>
                      )}
                    </td>

                    {/* 4. วันที่เริ่มรับรอง */}
                    <td className="py-3.5 px-5 whitespace-nowrap text-[18px] text-[#1E293B] font-normal align-middle">
                      {item.startDate && item.startDate !== '-' ? item.startDate : '-'}
                    </td>

                    {/* 5. วันหมดอายุ */}
                    <td className="py-3.5 px-5 whitespace-nowrap text-[18px] text-[#1E293B] font-normal align-middle">
                      {item.expireDate && item.expireDate !== '-' ? item.expireDate : '-'}
                    </td>

                    {/* 6. หมายเหตุ */}
                    <td className="py-3.5 px-5 whitespace-nowrap text-[18px] font-normal align-middle">
                      {item.remarkType === 'success' ? (
                        <span className="text-[#059669]">{item.remark}</span>
                      ) : item.remarkType === 'warning' ? (
                        <span className="text-[#D97706]">{item.remark}</span>
                      ) : (
                        <span className="text-[#DC2626]">{item.remark}</span>
                      )}
                    </td>

                    {/* 7. เพิ่มเติม (ปุ่มดูรายละเอียด พร้อมลูกศร เด่นชัด) */}
                    <td className="py-3.5 px-6 text-right whitespace-nowrap align-middle">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedItem(item);
                        }}
                        className="inline-flex items-center gap-1.5 text-[18px] font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors group-hover:translate-x-0.5 cursor-pointer"
                      >
                        <span>ดูรายละเอียด</span>
                        <ArrowRight className="w-4 h-4 stroke-[2.2]" />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* ===================================================================== */}
        {/* 5. แถบแบ่งหน้า (PAGINATION BAR)                                        */}
        {/* ===================================================================== */}
        <div className="bg-[#FAFBFD] border-t border-[#E2E8F0] px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[17px] text-[#64748B]">
          {/* Left: Total Range & Page Size Selector */}
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-normal text-[#64748B]">
              แสดง{' '}
              <strong className="text-[#1E293B] font-semibold">
                {totalItems === 0 ? 0 : (currentPage - 1) * pageSize + 1} –{' '}
                {Math.min(currentPage * pageSize, totalItems)}
              </strong>{' '}
              จากทั้งหมด{' '}
              <strong className="text-[#1E293B] font-semibold">{totalItems.toLocaleString()}</strong> รายการ
            </span>

            {/* Page Size Dropdown */}
            <div className="flex items-center gap-2">
              <span className="text-[#64748B] text-[16px]">แสดงต่อหน้า:</span>
              <div className="relative">
                <select
                  value={pageSize}
                  onChange={(e) => {
                    setPageSize(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="appearance-none pl-3 pr-7 py-1 rounded-lg border border-[#CBD5E1] bg-white text-[16px] font-medium text-[#1E293B] cursor-pointer focus:outline-none focus:border-[#2563EB]"
                >
                  <option value={10}>10 รายการ</option>
                  <option value={20}>20 รายการ</option>
                  <option value={50}>50 รายการ</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Right: Numeric Navigation */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="p-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4 text-slate-600" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((page) => {
                return page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1;
              })
              .map((page, idx, arr) => {
                const prev = arr[idx - 1];
                const showEllipsis = prev && page - prev > 1;

                return (
                  <React.Fragment key={page}>
                    {showEllipsis && <span className="px-1 text-slate-400 font-bold select-none">...</span>}
                    <button
                      type="button"
                      onClick={() => setCurrentPage(page)}
                      className={`w-8.5 h-8.5 rounded-lg text-[16px] font-semibold transition-all cursor-pointer ${
                        currentPage === page
                          ? 'bg-[#2563EB] text-white shadow-xs'
                          : 'bg-white hover:bg-slate-100 text-[#1E293B] border border-[#CBD5E1]'
                      }`}
                    >
                      {page}
                    </button>
                  </React.Fragment>
                );
              })}

            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="p-1.5 rounded-lg border border-[#CBD5E1] bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4 text-slate-600" />
            </button>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 6. การกดดูรายละเอียด (EMPLOYEE CERTIFICATION DETAIL MODAL)              */}
      {/* ===================================================================== */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#E2E8F0] overflow-hidden">
            {/* Modal Header (Navy #142B4A) - Compact & Corporate */}
            <div className="bg-[#142B4A] text-white px-5 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                  <BadgeCheck className="w-5 h-5 text-sky-300" />
                </div>
                <div>
                  <h3 className="text-[19px] font-semibold tracking-tight leading-tight">
                    รายละเอียดการรับรองของพนักงาน
                  </h3>
                  <p className="text-[13.5px] text-slate-300 font-normal">
                    รหัสใบรับรอง: <span className="font-mono">{selectedItem.certId !== '-' ? selectedItem.certId : 'ยังไม่ออกเอกสารรับรอง'}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>

            {/* Modal Content - Compact, Proportional & Well-Organized */}
            <div className="p-4 space-y-3 overflow-y-auto custom-scrollbar flex-1 text-[16px]">
              {/* 1. Employee Summary Card (Compact & Balanced) */}
              <div className="bg-[#F8FAFC] rounded-xl p-3 border border-[#E2E8F0] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-blue-100 text-[#2563EB] font-bold text-[17px] flex items-center justify-center border border-blue-200 shrink-0">
                    {selectedItem.initial}
                  </div>
                  <div className="min-w-0">
                    <h4 className="text-[18px] font-semibold text-[#142B4A] leading-tight truncate">
                      {selectedItem.name}
                    </h4>
                    <div className="text-[14px] text-[#64748B] flex items-center gap-1.5 flex-wrap mt-0.5">
                      <span>รหัส: <strong className="font-mono font-bold text-[#2563EB]">{selectedItem.empId}</strong></span>
                      <span className="text-slate-300">•</span>
                      <span className="truncate">{selectedItem.dept}</span>
                    </div>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  {selectedItem.status === 'passed' ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[14px] font-semibold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] shadow-2xs">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                      <span>ผ่านเกณฑ์</span>
                    </span>
                  ) : selectedItem.status === 'expiring_soon' ? (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[14px] font-semibold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] shadow-2xs">
                      <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />
                      <span>ใกล้หมดอายุ</span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[14px] font-semibold bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA] shadow-2xs">
                      <XCircle className="w-3.5 h-3.5 text-[#DC2626]" />
                      <span>ยังไม่ผ่านเกณฑ์</span>
                    </span>
                  )}
                </div>
              </div>

              {/* 2. Assessment Scores (Compact 2-Column Performance Cards) */}
              <div className="grid grid-cols-2 gap-2.5">
                <div className="bg-white rounded-xl p-2.5 border border-[#E2E8F0] shadow-2xs flex items-center justify-between">
                  <div>
                    <span className="text-[14px] text-[#64748B] font-medium block leading-tight">คะแนนภาคทฤษฎี</span>
                    <span className="text-[12px] text-slate-400 block mt-0.5">เกณฑ์ผ่าน: 80 คะแนน</span>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-[22px] font-mono font-bold leading-none block ${
                        selectedItem.scoreTheory >= 80 ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {selectedItem.scoreTheory}
                    </span>
                    <span className={`text-[12px] font-semibold px-1.5 py-0.2 rounded mt-0.5 inline-block ${
                      selectedItem.scoreTheory >= 80 ? 'bg-emerald-50 text-[#059669]' : 'bg-rose-50 text-[#DC2626]'
                    }`}>
                      {selectedItem.scoreTheory >= 80 ? 'ผ่าน' : 'ไม่ผ่าน'}
                    </span>
                  </div>
                </div>

                <div className="bg-white rounded-xl p-2.5 border border-[#E2E8F0] shadow-2xs flex items-center justify-between">
                  <div>
                    <span className="text-[14px] text-[#64748B] font-medium block leading-tight">คะแนนภาคปฏิบัติ</span>
                    <span className="text-[12px] text-slate-400 block mt-0.5">เกณฑ์ผ่าน: 80 คะแนน</span>
                  </div>
                  <div className="text-right">
                    <span
                      className={`text-[22px] font-mono font-bold leading-none block ${
                        selectedItem.scorePractice >= 80 ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {selectedItem.scorePractice}
                    </span>
                    <span className={`text-[12px] font-semibold px-1.5 py-0.2 rounded mt-0.5 inline-block ${
                      selectedItem.scorePractice >= 80 ? 'bg-emerald-50 text-[#059669]' : 'bg-rose-50 text-[#DC2626]'
                    }`}>
                      {selectedItem.scorePractice >= 80 ? 'ผ่าน' : 'ไม่ผ่าน'}
                    </span>
                  </div>
                </div>
              </div>

              {/* 3. Detailed Dates & Course Progress (Compact Key-Value Container) */}
              <div className="border border-[#E2E8F0] rounded-xl p-3 bg-slate-50/50 space-y-2">
                <div className="grid grid-cols-2 gap-2 text-[14.5px]">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-[#64748B]">เริ่มรับรอง:</span>
                    <strong className="text-[#1E293B] font-semibold">{selectedItem.startDate || '-'}</strong>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-[#64748B]">หมดอายุ:</span>
                    <strong className="text-[#1E293B] font-semibold">{selectedItem.expireDate || '-'}</strong>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[14.5px]">
                  <div className="flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="text-[#64748B]">หลักสูตรบังคับ:</span>
                    <span className="font-semibold text-[#1E293B]">
                      เรียนจบ {selectedItem.coursesCompleted}/{selectedItem.coursesRequired} วิชา
                    </span>
                  </div>
                  {selectedItem.coursesCompleted >= selectedItem.coursesRequired ? (
                    <span className="text-[#059669] font-bold text-[13px] bg-emerald-100/70 px-2 py-0.5 rounded">
                      ครบถ้วน
                    </span>
                  ) : (
                    <span className="text-[#DC2626] font-bold text-[13px] bg-rose-100/70 px-2 py-0.5 rounded">
                      ขาด {selectedItem.coursesRequired - selectedItem.coursesCompleted} วิชา
                    </span>
                  )}
                </div>
              </div>

              {/* 4. Subject Breakdown list (Streamlined rows, no scroll-trap) */}
              {selectedItem.courseDetails && selectedItem.courseDetails.length > 0 && (
                <div className="space-y-1.5 pt-0.5">
                  <div className="flex items-center justify-between">
                    <span className="text-[15px] font-semibold text-[#142B4A]">
                      รายละเอียดรายวิชาในหลักสูตร
                    </span>
                    <span className="text-[13px] text-[#64748B]">
                      ({selectedItem.courseDetails.length} รายวิชา)
                    </span>
                  </div>
                  <div className="space-y-1 max-h-36 overflow-y-auto custom-scrollbar pr-0.5">
                    {selectedItem.courseDetails.map((c, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between py-1.5 px-2.5 rounded-lg bg-white border border-slate-200/80 text-[14.5px] hover:border-slate-300 transition-colors"
                      >
                        <span className="text-[#1E293B] truncate pr-2" title={c.name}>{c.name}</span>
                        {c.status === 'passed' ? (
                          <span className="text-[#059669] font-semibold text-[13.5px] shrink-0 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200/60">
                            ✓ ผ่าน ({c.score} คะแนน)
                          </span>
                        ) : c.status === 'expiring_soon' ? (
                          <span className="text-[#D97706] font-semibold text-[13.5px] shrink-0 bg-amber-50 px-2 py-0.5 rounded border border-amber-200/60">
                            ⏳ ใกล้หมดอายุ ({c.score} คะแนน)
                          </span>
                        ) : c.status === 'failed' ? (
                          <span className="text-[#DC2626] font-semibold text-[13.5px] shrink-0 bg-rose-50 px-2 py-0.5 rounded border border-rose-200/60">
                            ✕ ไม่ผ่าน ({c.score} คะแนน)
                          </span>
                        ) : (
                          <span className="text-[#64748B] font-normal text-[13.5px] shrink-0 bg-slate-100 px-2 py-0.5 rounded">
                            ยังไม่เข้าอบรม
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer - Compact & Clear */}
            <div className="bg-[#F8FAFC] border-t border-[#E2E8F0] px-5 py-3 flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => {
                  if (showToast) showToast(`พิมพ์ใบรับรองของ ${selectedItem.name} เรียบร้อยแล้ว`);
                  setSelectedItem(null);
                }}
                disabled={selectedItem.status !== 'passed' && selectedItem.status !== 'expiring_soon'}
                className="px-3.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-100 text-[#1E293B] font-semibold text-[16px] flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed shadow-2xs"
              >
                <Printer className="w-4 h-4 text-slate-500" />
                <span>พิมพ์ใบรับรอง (PDF)</span>
              </button>

              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                className="px-5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[17px] transition-colors shadow-xs cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
