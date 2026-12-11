import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  LayoutDashboard,
  Users,
  BookOpen,
  CalendarDays,
  CalendarCheck,
  CalendarX,
  BookMarked,
  Newspaper,
  ClipboardCheck,
  Award,
  CheckCircle2,
  Briefcase,
  Bell,
  FileSpreadsheet,
  ShieldCheck,
  History,
  FileText,
  FileCheck,
  Settings,
  Search,
  Plus,
  Download,
  Upload,
  Edit,
  Trash2,
  Eye,
  Filter,
  RotateCcw,
  Clock,
  MapPin,
  Check,
  X,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  Shield,
  Key,
  Database,
  Lock,
  Mail,
  Phone,
  Building,
  TrendingUp,
  AlertCircle,
  ArrowLeft,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Link2,
  ImageIcon,
  Save,
  Send,
  SlidersHorizontal,
  Calendar,
  Info,
  Table,
  Redo2,
  Pin,
  LayoutGrid,
  Smartphone,
  Monitor,
  Sparkles,
  Star,
  Copy,
  Tag
} from 'lucide-react';

import warehouseBannerImg from '../assets/warehouse-banner.jpg';
import newsBannerImg from '../assets/news-banner.jpg';
import login3dImg from '../assets/login-3d-transparent.png';
import tblRegLogo from '../assets/tbl-reg-logo.png';
import AdminRegistration from './AdminRegistration';
import AdminEmployeeCertify from './AdminEmployeeCertify';
import AdminTrainingStatus from './AdminTrainingStatus';
import AdminGrades from './AdminGrades';

export default function AdminModules({ activeMenu, onNavigate }) {
  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  // Modals for Floating Card interactive details
  const [selectedActivityDetail, setSelectedActivityDetail] = useState(null);
  const [selectedCourseDetail, setSelectedCourseDetail] = useState(null);

  // Data for Recent Activities with full interactive details
  const ACTIVITIES_DATA = [
    {
      id: 'ACT-01',
      title: 'ลงทะเบียนหลักสูตร ความปลอดภัยในการทำงาน',
      user: 'ผู้ใช้งาน1',
      userRole: 'เจ้าหน้าที่ฝ่ายทรัพยากรบุคคล',
      time: '5 ม.ค. 2569 09:41 น.',
      refId: 'REG-2569-0941',
      moduleName: 'จัดการการลงทะเบียน',
      targetModule: 'manage-reg',
      icon: 'file',
      desc: 'อนุมัติการลงทะเบียนของพนักงานฝ่ายคลังสินค้าจำนวน 15 คน เข้าร่วมอบรมหลักสูตรความปลอดภัยภาคบังคับ (Zero Accident Standard)'
    },
    {
      id: 'ACT-02',
      title: 'อนุมัติโครงงาน การลดต้นทุนกระบวนการผลิต',
      user: 'ผู้ใช้งาน2',
      userRole: 'ผู้จัดการฝ่ายวางแผนและพัฒนา',
      time: '5 ม.ค. 2569 09:30 น.',
      refId: 'PRJ-2569-0930',
      moduleName: 'จัดการผลงาน / โครงงาน',
      targetModule: 'manage-projects',
      icon: 'check',
      desc: 'ตรวจประเมินและอนุมัติผ่านเกณฑ์โครงงานปรับปรุงประสิทธิภาพการใช้พลังงานในคลังสินค้าและสายการผลิตประจำไตรมาสที่ 1'
    },
    {
      id: 'ACT-03',
      title: 'บันทึกผลการเรียน การจัดการคลังสินค้าเบื้องต้น',
      user: 'ผู้ใช้งาน3',
      userRole: 'อาจารย์ผู้สอน / วิทยากร',
      time: '5 ม.ค. 2569 09:15 น.',
      refId: 'GRD-2569-0915',
      moduleName: 'จัดการผลการเรียน',
      targetModule: 'manage-grades',
      icon: 'book',
      desc: 'นำเข้าผลคะแนนสอบประเมินผลสัมฤทธิ์ปลายภาคของกลุ่มเรียน Sec 01 ผ่านระบบ e-Grading เรียบร้อยแล้ว'
    },
    {
      id: 'ACT-04',
      title: 'เพิ่มข้อมูลพนักงานใหม่ ฝ่ายปฏิบัติการ 3 คน',
      user: 'ผู้ใช้งาน4',
      userRole: 'เจ้าหน้าที่ทะเบียนบุคลากร',
      time: '5 ม.ค. 2569 08:45 น.',
      refId: 'EMP-2569-0845',
      moduleName: 'จัดการข้อมูลพนักงาน',
      targetModule: 'manage-employees',
      icon: 'users',
      desc: 'สร้างโปรไฟล์และกำหนดสิทธิ์เข้าใช้งานระบบการเรียนรู้สำหรับพนักงานใหม่สายปฏิบัติการขนส่งและกระจายสินค้า'
    }
  ];

  // Data for Upcoming Training Courses with full interactive details
  const COURSES_DATA = [
    {
      id: 'TRN-01',
      code: 'SAF-101',
      title: 'ความปลอดภัยในการทำงาน',
      category: 'ความปลอดภัย',
      categoryColor: 'sky',
      date: '12 ม.ค. 2569',
      time: '09:00–16:00 น.',
      room: 'ห้องอบรม 1 อาคารสำนักงานใหญ่',
      instructor: 'ทีมวิทยากรฝ่ายความปลอดภัยและชีวอนามัย TBL',
      capacity: '50 ที่นั่ง (ลงทะเบียนแล้ว 35 คน)',
      progress: '70%',
      image: warehouseBannerImg,
      targetModule: 'manage-training',
      desc: 'หลักสูตรภาคบังคับเพื่อสร้างมาตรฐาน Zero Accident เสริมสร้างความปลอดภัยในการปฏิบัติงานคลังสินค้าและการใช้อุปกรณ์คุ้มครองความปลอดภัยส่วนบุคคล'
    },
    {
      id: 'TRN-02',
      code: 'MGT-201',
      title: 'ทักษะการเป็นหัวหน้างานยุคใหม่',
      category: 'พัฒนาบุคลากร',
      categoryColor: 'indigo',
      date: '15 ม.ค. 2569',
      time: '09:00–16:00 น.',
      room: 'ห้องประชุม Learning Center ชั้น 2',
      instructor: 'ดร.สมชาย วงศ์วิริยะ (ที่ปรึกษาด้านการพัฒนาภาวะผู้นำ)',
      capacity: '30 ที่นั่ง (ลงทะเบียนแล้ว 28 คน)',
      progress: '93%',
      image: newsBannerImg,
      targetModule: 'manage-training',
      desc: 'การพัฒนาทักษะ Coaching, การสื่อสารในทีมงาน, การตั้งเป้าหมาย OKRs และการบริหารจัดการความขัดแย้งเชิงสร้างสรรค์เพื่อขับเคลื่อนองค์กร'
    }
  ];

  /* =========================================================================
     1. OVERVIEW (หน้า Dashboard ภาพรวมของ Admin: Floating Interactive Cards)
     ========================================================================= */
  if (activeMenu === 'overview') {
    return (
      <div className="space-y-4.5 font-thai text-[#1E293B]">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0D233F] text-white text-[18px] shadow-lg border border-slate-700 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* 1. Top Header Row: ภาพรวมระบบ & Date Pill */}
        <div className="flex items-center justify-between pb-0.5">
          <h1 className="text-[26px] md:text-[28px] font-bold text-slate-900 tracking-tight">
            ภาพรวมระบบ
          </h1>
          <div className="px-3.5 py-1 rounded-lg bg-[#A7F3D0]/60 text-[#065F46] font-semibold text-[17px] border border-[#6EE7B7]/50 shadow-2xs">
            5 มกราคม 2569
          </div>
        </div>

        {/* 2. Welcome Banner (Floating Depth Banner) */}
        <div className="relative overflow-hidden rounded-[18px] bg-[#0B213F] border border-[#16345C] p-6 md:p-7 shadow-[0_6px_22px_rgba(11,33,63,0.18)] text-white">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
            {/* Left Texts */}
            <div className="max-w-xl space-y-1">
              <span className="text-[14px] font-bold tracking-widest text-[#38BDF8] uppercase">
                TBL REG
              </span>
              <h2 className="text-[24px] md:text-[28px] font-bold text-white tracking-tight leading-snug">
                ยินดีต้อนรับสู่ระบบ TBL REG
              </h2>
              <p className="text-[18px] text-slate-300 font-normal leading-relaxed pt-0.5">
                ดูแลทุกการเรียนรู้ เชื่อมต่อทุกการพัฒนา พร้อมขับเคลื่อนบุคลากรไปด้วยกัน
              </p>
            </div>

            {/* Right Graphics: 3D Books with Cap + White Logo Card */}
            <div className="flex items-center gap-4 self-center md:self-auto shrink-0">
              <img
                src={login3dImg}
                alt="3D Learning"
                className="h-20 md:h-24 w-auto object-contain drop-shadow-md"
              />
              <div className="w-20 h-20 md:w-22 md:h-22 rounded-2xl bg-white p-2.5 shadow-md flex items-center justify-center shrink-0 border border-slate-100">
                <img
                  src={tblRegLogo}
                  alt="TBL REG"
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>

                {/* 3. Four Metric Modern Visual Cards (Compact & Consistent with Newsroom) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {/* Card 1: จำนวนพนักงานทั้งหมด */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => onNavigate && onNavigate('manage-employees')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (onNavigate) onNavigate('manage-employees');
              }
            }}
            className="group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 hover:border-blue-400 transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between shadow-2xs hover:-translate-y-1 hover:shadow-md select-none"
            title="คลิกเพื่อเปิดหน้าจัดการข้อมูลพนักงาน"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400" />

            <div className="flex items-center justify-between gap-2">
              <span className="text-[16px] font-bold text-slate-700 truncate">จำนวนพนักงานทั้งหมด</span>
              <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-500 text-white shadow-xs shadow-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <Users className="w-4.5 h-4.5" />
              </div>
            </div>

            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                  1,248
                </span>
                <span className="text-[14px] text-slate-400 font-medium">คน</span>
              </div>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[13px] font-bold bg-blue-50 text-blue-700 border border-blue-200/70">
                +12 เดือนนี้
              </span>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px]">
              <span className="text-slate-400">พนักงานในระบบทั้งหมด</span>
              <span className="text-blue-600 font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                จัดการข้อมูล →
              </span>
            </div>
          </div>

          {/* Card 2: จำนวนวิชาและหลักสูตร */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => onNavigate && onNavigate('manage-courses')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (onNavigate) onNavigate('manage-courses');
              }
            }}
            className="group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 hover:border-indigo-400 transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between shadow-2xs hover:-translate-y-1 hover:shadow-md select-none"
            title="คลิกเพื่อเปิดหน้าจัดการวิชาที่เปิดสอน / สอบ"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-600 via-blue-500 to-indigo-400" />

            <div className="flex items-center justify-between gap-2">
              <span className="text-[16px] font-bold text-slate-700 truncate">จำนวนวิชาและหลักสูตร</span>
              <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-indigo-600 to-blue-500 text-white shadow-xs shadow-indigo-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <BookOpen className="w-4.5 h-4.5" />
              </div>
            </div>

            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                  48
                </span>
                <span className="text-[14px] text-slate-400 font-medium">รายการ</span>
              </div>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[13px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/70">
                30 วิชา • 18 หลักสูตร
              </span>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px]">
              <span className="text-slate-400">เปิดสอนภาคเรียน 2/2569</span>
              <span className="text-indigo-600 font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                เปิดดูรายวิชา →
              </span>
            </div>
          </div>

          {/* Card 3: สถานะการเรียนรู้ */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => onNavigate && onNavigate('manage-training')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (onNavigate) onNavigate('manage-training');
              }
            }}
            className="group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 hover:border-emerald-400 transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between shadow-2xs hover:-translate-y-1 hover:shadow-md select-none"
            title="คลิกเพื่อเปิดหน้าจัดการสถานะการเรียนรู้ / อบรม"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400" />

            <div className="flex items-center justify-between gap-2">
              <span className="text-[16px] font-bold text-slate-700 truncate">สถานะการเรียนรู้</span>
              <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-xs shadow-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <Award className="w-4.5 h-4.5" />
              </div>
            </div>

            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                  70.0%
                </span>
                <span className="text-[14px] text-slate-400 font-medium">สำเร็จ</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[13px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                สำเร็จ 1,288 คน
              </span>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px]">
              <span className="text-slate-400">กำลังเรียน 414 • รอเรียน 138</span>
              <span className="text-emerald-700 font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                ดูสถานะอบรม →
              </span>
            </div>
          </div>

          {/* Card 4: สถานะโครงงาน */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => onNavigate && onNavigate('manage-projects')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (onNavigate) onNavigate('manage-projects');
              }
            }}
            className="group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 hover:border-amber-400 transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between shadow-2xs hover:-translate-y-1 hover:shadow-md select-none"
            title="คลิกเพื่อเปิดหน้าจัดการผลงาน / โครงงาน"
          >
            {/* Top Accent Gradient Bar */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400" />

            <div className="flex items-center justify-between gap-2">
              <span className="text-[16px] font-bold text-slate-700 truncate">สถานะโครงงาน</span>
              <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-xs shadow-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                <ClipboardCheck className="w-4.5 h-4.5" />
              </div>
            </div>

            <div className="mt-1.5 flex items-baseline justify-between gap-2">
              <div className="flex items-baseline gap-1">
                <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                  100
                </span>
                <span className="text-[14px] text-slate-400 font-medium">โครงงาน</span>
              </div>
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[13px] font-bold bg-amber-50 text-amber-800 border border-amber-200/70">
                ✓ อนุมัติแล้ว 68%
              </span>
            </div>

            <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px]">
              <span className="text-slate-400">รอตรวจ 20 • ดำเนินการ 12</span>
              <span className="text-amber-700 font-semibold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                ดูโครงงาน →
              </span>
            </div>
          </div>
        </div>

        {/* 4. Sub-footer & System Status Indicator */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[14px] text-slate-500 pt-1 pb-1 gap-1">
        
         

        {/* 5. Bottom Two Columns: กิจกรรมล่าสุด (Left) & หลักสูตรที่กำลังจะเปิดอบรม (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4.5">
          {/* Left Column: กิจกรรมล่าสุด (Floating Card with Clickable Rows) */}
          <div className="bg-white rounded-[16px] border border-slate-200/90 p-5 shadow-[0_4px_16px_rgba(15,23,42,0.05),0_1px_3px_rgba(15,23,42,0.03)] space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-[20px] font-bold text-slate-900">กิจกรรมล่าสุด</h3>
                <span className="px-2 py-0.5 rounded text-[13px] bg-slate-100 text-slate-600 font-medium">
                  วันนี้
                </span>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onNavigate) onNavigate('audit-log');
                }}
                className="text-[15px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-0.5 cursor-pointer hover:underline"
              >
                <span>ดูทั้งหมด</span>
                <span>→</span>
              </button>
            </div>

            {/* Table Header */}
            <div className="flex items-center justify-between text-[13.5px] text-slate-400 border-b border-slate-100 pb-2 font-medium">
              <div className="flex-1">กิจกรรม</div>
              <div className="w-24 text-left">ผู้ดำเนินการ</div>
              <div className="w-32 text-right">วันและเวลา</div>
            </div>

            {/* Activity Rows (Clickable & Floating Lift on Hover) */}
            <div className="space-y-1.5">
              {ACTIVITIES_DATA.map((act) => (
                <div
                  key={act.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedActivityDetail(act)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedActivityDetail(act);
                    }
                  }}
                  className="group/row flex items-center justify-between py-2 px-2.5 rounded-xl border border-transparent hover:border-blue-200 hover:bg-blue-50/40 hover:-translate-y-0.5 hover:shadow-xs transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 select-none"
                  title="คลิกเพื่อดูรายละเอียดกิจกรรม"
                >
                  <div className="flex items-center gap-2.5 flex-1 min-w-0 pr-2">
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                      act.icon === 'file'
                        ? 'bg-blue-50 text-blue-600 border-blue-200/50'
                        : act.icon === 'check'
                        ? 'bg-emerald-50 text-emerald-600 border-emerald-200/50'
                        : act.icon === 'book'
                        ? 'bg-teal-50 text-teal-600 border-teal-200/50'
                        : 'bg-purple-50 text-purple-600 border-purple-200/50'
                    }`}>
                      {act.icon === 'file' ? (
                        <FileText className="w-4 h-4" />
                      ) : act.icon === 'check' ? (
                        <FileCheck className="w-4 h-4" />
                      ) : act.icon === 'book' ? (
                        <BookOpen className="w-4 h-4" />
                      ) : (
                        <Users className="w-4 h-4" />
                      )}
                    </div>
                    <span className="text-[16px] text-slate-800 font-medium truncate group-hover/row:text-blue-700 transition-colors">
                      {act.title}
                    </span>
                  </div>
                  <div className="w-24 text-left text-[14px] text-slate-500 truncate">
                    {act.user}
                  </div>
                  <div className="w-32 text-right text-[13px] text-slate-400 font-mono flex items-center justify-end gap-1.5">
                    <div>
                      {act.time.split(' ')[0]} {act.time.split(' ')[1]} {act.time.split(' ')[2]}
                      <span className="block text-[12px]">{act.time.split(' ')[3]} {act.time.split(' ')[4]}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-blue-500 opacity-0 group-hover/row:opacity-100 transition-opacity shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: หลักสูตรที่กำลังจะเปิดอบรม (Floating Card with Interactive Course Items) */}
          <div className="bg-white rounded-[16px] border border-slate-200/90 p-5 shadow-[0_4px_16px_rgba(15,23,42,0.05),0_1px_3px_rgba(15,23,42,0.03)] space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-[20px] font-bold text-slate-900">หลักสูตรที่กำลังจะเปิดอบรม</h3>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onNavigate) onNavigate('manage-training');
                }}
                className="text-[15px] text-blue-600 hover:text-blue-800 font-semibold flex items-center gap-0.5 cursor-pointer hover:underline"
              >
                <span>ดูทั้งหมด</span>
                <span>→</span>
              </button>
            </div>

            <div className="space-y-3.5">
              {COURSES_DATA.map((course) => (
                <div
                  key={course.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedCourseDetail(course)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCourseDetail(course);
                    }
                  }}
                  className="group/course flex items-center justify-between gap-3.5 p-3 rounded-[14px] border border-slate-200/70 bg-slate-50/30 hover:bg-white hover:border-blue-300 hover:-translate-y-1 hover:shadow-[0_8px_20px_-4px_rgba(15,23,42,0.08)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 select-none"
                  title="คลิกเพื่อดูรายละเอียดหลักสูตรอบรม"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-28 h-20 sm:w-32 sm:h-22 rounded-xl object-cover shrink-0 shadow-2xs border border-slate-100 group-hover/course:brightness-95 transition-all"
                    />
                    <div className="min-w-0 space-y-1">
                      <span className={`px-2 py-0.5 rounded text-[12px] font-semibold inline-block border ${
                        course.categoryColor === 'sky'
                          ? 'bg-sky-50 text-sky-700 border-sky-200'
                          : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                      }`}>
                        {course.category}
                      </span>
                      <h4 className="text-[18px] font-bold text-slate-900 leading-snug truncate group-hover/course:text-blue-700 transition-colors">
                        {course.title}
                      </h4>
                      <div className="text-[14px] text-slate-500 flex items-center gap-1.5 flex-wrap">
                        <span>📅 {course.date}</span>
                        <span>•</span>
                        <span>{course.time}</span>
                      </div>
                      <div className="text-[14px] text-slate-500 truncate">
                        📍 {course.room}
                      </div>
                    </div>
                  </div>
                  {course.progress && (
                    <div className="text-right shrink-0 pr-1">
                      <div className="text-[18px] font-bold text-emerald-600">{course.progress}</div>
                      <div className="text-[12px] text-slate-400">สำเร็จ</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* =========================================================================
           MODAL 1: รายละเอียดกิจกรรมในระบบ (เมื่อคลิกแถวกิจกรรมล่าสุด)
           ========================================================================= */}
        {selectedActivityDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95 duration-200 font-thai">
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-md font-bold font-mono text-[14px] bg-blue-50 text-blue-700 border border-blue-200">
                      {selectedActivityDetail.refId}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[13px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      ดำเนินการสำเร็จ
                    </span>
                  </div>
                  <h3 className="text-[20px] font-bold text-slate-900 leading-snug">
                    {selectedActivityDetail.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedActivityDetail(null)}
                  className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                  title="ปิด"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Structured Details Card */}
              <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-4 space-y-3 text-[16px]">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-400 text-[14px] block">ผู้ดำเนินการ:</span>
                    <span className="font-bold text-slate-800">{selectedActivityDetail.user}</span>
                    <span className="text-slate-500 text-[13px] block">{selectedActivityDetail.userRole}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[14px] block">วันและเวลา:</span>
                    <span className="font-bold text-slate-800 font-mono">{selectedActivityDetail.time}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[14px] block">โมดูลระบบ:</span>
                    <span className="font-bold text-slate-800">{selectedActivityDetail.moduleName}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[14px] block">รหัสอ้างอิง:</span>
                    <span className="font-bold text-slate-800 font-mono">{selectedActivityDetail.refId}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60">
                  <span className="text-slate-400 text-[14px] block mb-1">รายละเอียดการบันทึก:</span>
                  <p className="text-slate-700 text-[15px] leading-relaxed">
                    {selectedActivityDetail.desc}
                  </p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedActivityDetail(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[16px] font-medium transition-colors cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const target = selectedActivityDetail.targetModule;
                    setSelectedActivityDetail(null);
                    if (onNavigate && target) onNavigate(target);
                  }}
                  className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[16px] font-semibold shadow-xs transition-all cursor-pointer"
                >
                  <span>ไปยังหน้า {selectedActivityDetail.moduleName}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
           MODAL 2: รายละเอียดหลักสูตรอบรม (เมื่อคลิกการ์ดหลักสูตร)
           ========================================================================= */}
        {selectedCourseDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95 duration-200 font-thai">
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2.5 py-0.5 rounded-md font-bold font-mono text-[14px] bg-slate-100 text-slate-800 border border-slate-200">
                      {selectedCourseDetail.code}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[13px] font-semibold border ${
                      selectedCourseDetail.categoryColor === 'sky'
                        ? 'bg-sky-50 text-sky-700 border-sky-200'
                        : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    }`}>
                      {selectedCourseDetail.category}
                    </span>
                  </div>
                  <h3 className="text-[21px] font-bold text-slate-900 leading-snug">
                    {selectedCourseDetail.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCourseDetail(null)}
                  className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                  title="ปิด"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Course Image Preview */}
              <div className="w-full h-36 rounded-xl overflow-hidden border border-slate-200/80 shadow-2xs relative">
                <img
                  src={selectedCourseDetail.image}
                  alt={selectedCourseDetail.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-xs text-white text-[13px] font-semibold flex items-center gap-1.5">
                  <span>ความคืบหน้า:</span>
                  <span className="text-emerald-400 font-bold">{selectedCourseDetail.progress}</span>
                </div>
              </div>

              {/* Structured Details Card */}
              <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-4 space-y-2.5 text-[16px]">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-400 text-[14px] block">กำหนดการอบรม:</span>
                    <span className="font-bold text-slate-800">{selectedCourseDetail.date}</span>
                    <span className="text-slate-600 text-[13px] block">{selectedCourseDetail.time}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[14px] block">สถานที่อบรม:</span>
                    <span className="font-bold text-slate-800">{selectedCourseDetail.room}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[14px] block">วิทยากร:</span>
                    <span className="font-semibold text-slate-800 text-[15px]">{selectedCourseDetail.instructor}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 text-[14px] block">จำนวนผู้เข้าอบรม:</span>
                    <span className="font-semibold text-slate-800 text-[15px]">{selectedCourseDetail.capacity}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60">
                  <span className="text-slate-400 text-[14px] block mb-1">วัตถุประสงค์และรายละเอียด:</span>
                  <p className="text-slate-700 text-[15px] leading-relaxed">
                    {selectedCourseDetail.desc}
                  </p>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedCourseDetail(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[16px] font-medium transition-colors cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCourseDetail(null);
                    if (onNavigate) onNavigate('manage-training');
                  }}
                  className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[16px] font-semibold shadow-xs transition-all cursor-pointer"
                >
                  <span>ไปที่หน้าจัดการสถานะอบรม</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  /* =========================================================================
     2. MANAGE EMPLOYEES (หน้าจัดการข้อมูลพนักงาน)
     ========================================================================= */
  if (activeMenu === 'manage-employees') {
    return <EmployeeManagementModule showToast={showToast} />;
  }

  /* =========================================================================
     3. MANAGE NEWS (หน้าจัดการข่าวสาร)
     ========================================================================= */
  if (activeMenu === 'manage-news') {
    return <NewsManagementModule showToast={showToast} />;
  }

  /* =========================================================================
     4. MANAGE REGISTRATION (หน้าจัดการการลงทะเบียน)
     ========================================================================= */
  if (activeMenu === 'manage-reg') {
    return <AdminRegistration showToast={showToast} />;
  }

  /* =========================================================================
     4.1 EMPLOYEE CERTIFY (หน้า Employee Certify)
     ========================================================================= */
  if (activeMenu === 'employee-certify') {
    return <AdminEmployeeCertify showToast={showToast} />;
  }

  /* =========================================================================
     5. MANAGE GRADES (หน้าจัดการผลการเรียน)
     ========================================================================= */
  if (activeMenu === 'manage-grades') {
    return <AdminGrades showToast={showToast} />;
  }

  /* =========================================================================
     6. MANAGE TRAINING (หน้าจัดการสถานะการอบรม)
     ========================================================================= */
  if (activeMenu === 'manage-training') {
    return <AdminTrainingStatus showToast={showToast} />;
  }

  /* =========================================================================
     7. MANAGE PROJECTS (หน้าจัดการผลงานและโครงงาน)
     ========================================================================= */
  if (activeMenu === 'manage-projects') {
    return <ProjectsManagementModule showToast={showToast} />;
  }

  /* =========================================================================
     8. NOTIFICATIONS (หน้าการแจ้งเตือน)
     ========================================================================= */
  if (activeMenu === 'notifications') {
    return <NotificationsModule showToast={showToast} />;
  }

  /* =========================================================================
     9. REPORTS (หน้ารายงานและส่งออกข้อมูล)
     ========================================================================= */
  if (activeMenu === 'reports') {
    return <ReportsModule showToast={showToast} />;
  }

  /* =========================================================================
     10. USERS & PERMISSIONS (หน้าจัดการผู้ใช้และสิทธิ์)
     ========================================================================= */
  if (activeMenu === 'users-permissions') {
    return <UsersPermissionsModule showToast={showToast} />;
  }

  /* =========================================================================
     11. AUDIT LOG (หน้าประวัติการใช้งาน)
     ========================================================================= */
  if (activeMenu === 'audit-log') {
    return <AuditLogModule showToast={showToast} />;
  }

  /* =========================================================================
     12. TERMS (หน้าจัดการข้อตกลงและเงื่อนไข)
     ========================================================================= */
  if (activeMenu === 'terms') {
    return <TermsModule showToast={showToast} />;
  }

  /* =========================================================================
     13. SETTINGS (หน้าตั้งค่าระบบ)
     ========================================================================= */
  if (activeMenu === 'settings') {
    return <SettingsModule showToast={showToast} />;
  }

  return null;
}

/* =========================================================================
   SUB-MODULE: EMPLOYEE MANAGEMENT (จัดการข้อมูลพนักงาน)
   Modern Corporate HR Dashboard, Clean Enterprise UI
   ========================================================================= */

// Compact Circular Gauge Widget for 176x142px cards (matching Image 2)
function CircularGaugeWidget({ percent = 42, label = '+ 42%', strokeColor = '#142B4A', dotColor = '#2563EB', textColor = 'text-slate-800' }) {
  const r = 13.5;
  const circumference = 2 * Math.PI * r; // ~84.82
  const clampedPercent = Math.max(0, Math.min(100, Math.abs(percent)));
  const strokeDashoffset = circumference - (clampedPercent / 100) * circumference;

  // Calculate tip dot: 0% at 12 o'clock (-90 deg)
  const angleRad = -Math.PI / 2 + (clampedPercent / 100) * (2 * Math.PI);
  const dotX = 18 + r * Math.cos(angleRad);
  const dotY = 18 + r * Math.sin(angleRad);

  return (
    <div className="relative w-9 h-9 shrink-0 flex items-center justify-center">
      <svg className="w-full h-full" viewBox="0 0 36 36">
        <circle cx="18" cy="18" r={r} fill="transparent" stroke="#EEF2F6" strokeWidth="2.8" />
        <circle
          cx="18"
          cy="18"
          r={r}
          fill="transparent"
          stroke={strokeColor}
          strokeWidth="2.8"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="-rotate-90 origin-center transition-all duration-500"
        />
        {clampedPercent > 0 && (
          <circle cx={dotX} cy={dotY} r="2.5" fill={dotColor || strokeColor} className="transition-all duration-500" />
        )}
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className={`text-[8.5px] font-bold tracking-tight leading-none ${textColor}`}>
          {label}
        </span>
      </div>
    </div>
  );
}

function EmployeeManagementModule({ showToast }) {
  // Sample 16 employees (matches 8 per page, page 1 matching EMP001-EMP008)
  const initialEmployees = [
    {
      id: 'EMP001',
      name: 'ผู้ใช้งาน1',
      dept: 'ฝ่ายปฏิบัติการ',
      pos: 'เจ้าหน้าที่ปฏิบัติการ',
      email: 'user1.j@tbl.co.th',
      phone: '081-234-5678',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      hours: 48,
      coursesCount: 4
    },
    {
      id: 'EMP002',
      name: 'ผู้ใช้งาน2',
      dept: 'ทรัพยากรบุคคล',
      pos: 'เจ้าหน้าที่ HR',
      email: 'user2@tbl.co.th',
      phone: '089-456-7890',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      hours: 40,
      coursesCount: 3
    },
    {
      id: 'EMP003',
      name: 'ผู้ใช้งาน3',
      dept: 'เทคโนโลยีสารสนเทศ',
      pos: 'นักพัฒนาระบบ',
      email: 'user3@tbl.co.th',
      phone: '086-345-6789',
      regional: 'ภาคกลาง',
      status: 'active',
      hours: 32,
      coursesCount: 3
    },
    {
      id: 'EMP004',
      name: 'ผู้ใช้งาน4',
      dept: 'การเงินและบัญชี',
      pos: 'นักบัญชี',
      email: 'user4@tbl.co.th',
      phone: '092-678-9012',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      hours: 48,
      coursesCount: 4
    },
    {
      id: 'EMP005',
      name: 'ผู้ใช้งาน5',
      dept: 'ฝ่ายปฏิบัติการ',
      pos: 'หัวหน้างาน',
      email: 'user5@tbl.co.th',
      phone: '083-567-8901',
      regional: 'ภาคเหนือ',
      status: 'active',
      hours: 44,
      coursesCount: 4
    },
    {
      id: 'EMP006',
      name: 'ผู้ใช้งาน6',
      dept: 'การตลาดและพัฒนาธุรกิจ',
      pos: 'เจ้าหน้าที่การตลาด',
      email: 'user6@tbl.co.th',
      phone: '087-678-9012',
      regional: 'ภาคตะวันออกเฉียงเหนือ',
      status: 'active',
      hours: 28,
      coursesCount: 2
    },
    {
      id: 'EMP007',
      name: 'ผู้ใช้งาน7',
      dept: 'ทรัพยากรบุคคล',
      pos: 'ผู้จัดการฝ่ายบุคคล',
      email: 'user7@tbl.co.th',
      phone: '082-789-0123',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      hours: 48,
      coursesCount: 5
    },
    {
      id: 'EMP008',
      name: 'ผู้ใช้งาน8',
      dept: 'เทคโนโลยีสารสนเทศ',
      pos: 'ผู้เชี่ยวชาญความปลอดภัย',
      email: 'user8@tbl.co.th',
      phone: '085-890-1234',
      regional: 'ภาคใต้',
      status: 'inactive', // ระงับการใช้งาน
      hours: 12,
      coursesCount: 1
    },
    {
      id: 'EMP009',
      name: 'ผู้ใช้งาน9',
      dept: 'การเงินและบัญชี',
      pos: 'ผู้จัดการฝ่ายการเงิน',
      email: 'user9@tbl.co.th',
      phone: '089-901-2345',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      hours: 48,
      coursesCount: 4
    },
    {
      id: 'EMP010',
      name: 'ผู้ใช้งาน10',
      dept: 'ฝ่ายปฏิบัติการ',
      pos: 'ผู้ควบคุมยานพาหนะ',
      email: 'user10@tbl.co.th',
      phone: '081-012-3456',
      regional: 'ภาคกลาง',
      status: 'active',
      hours: 24,
      coursesCount: 2
    },
    {
      id: 'EMP011',
      name: 'ผู้ใช้งาน11',
      dept: 'ทรัพยากรบุคคล',
      pos: 'เจ้าหน้าที่สรรหาบุคลากร',
      email: 'user11@tbl.co.th',
      phone: '084-123-4567',
      regional: 'ภาคกลาง',
      status: 'active',
      hours: 36,
      coursesCount: 3
    },
    {
      id: 'EMP012',
      name: 'ผู้ใช้งาน12',
      dept: 'เทคโนโลยีสารสนเทศ',
      pos: 'วิศวกรเครือข่าย',
      email: 'user12@tbl.co.th',
      phone: '086-234-5678',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      hours: 30,
      coursesCount: 3
    },
    {
      id: 'EMP013',
      name: 'ผู้ใช้งาน13',
      dept: 'การตลาดและพัฒนาธุรกิจ',
      pos: 'ผู้ประสานงานลูกค้าสัมพันธ์',
      email: 'user13@tbl.co.th',
      phone: '088-345-6789',
      regional: 'ภาคเหนือ',
      status: 'active',
      hours: 42,
      coursesCount: 4
    },
    {
      id: 'EMP014',
      name: 'ผู้ใช้งาน14',
      dept: 'ฝ่ายปฏิบัติการ',
      pos: 'ผู้จัดการคลังสินค้า',
      email: 'user14@tbl.co.th',
      phone: '083-456-7890',
      regional: 'ภาคตะวันออกเฉียงเหนือ',
      status: 'active',
      hours: 48,
      coursesCount: 5
    },
    {
      id: 'EMP015',
      name: 'ผู้ใช้งาน15',
      dept: 'การเงินและบัญชี',
      pos: 'เจ้าหน้าที่การเงิน',
      email: 'user15@tbl.co.th',
      phone: '091-567-8901',
      regional: 'ภาคใต้',
      status: 'inactive', // ระงับการใช้งาน
      hours: 16,
      coursesCount: 1
    },
    {
      id: 'EMP016',
      name: 'ผู้ใช้งาน16',
      dept: 'ทรัพยากรบุคคล',
      pos: 'ที่ปรึกษาด้านการฝึกอบรม',
      email: 'user16@tbl.co.th',
      phone: '095-678-9012',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      hours: 48,
      coursesCount: 4
    }
  ];

  const [employees, setEmployees] = useState(initialEmployees);

  // Search & Filter state
  const [searchKeyword, setSearchKeyword] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');
  const [regionalFilter, setRegionalFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  // Active filter state used for filtering table
  const [activeSearch, setActiveSearch] = useState('');
  const [activeDept, setActiveDept] = useState('all');
  const [activeRegional, setActiveRegional] = useState('all');
  const [activeStatus, setActiveStatus] = useState('all');

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Modals state
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedViewEmp, setSelectedViewEmp] = useState(null);
  const [selectedEditEmp, setSelectedEditEmp] = useState(null);
  const [selectedDeleteEmp, setSelectedDeleteEmp] = useState(null);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // New Employee Form State
  const [newEmpForm, setNewEmpForm] = useState({
    id: `EMP0${initialEmployees.length + 1}`,
    name: '',
    dept: 'ฝ่ายปฏิบัติการ',
    pos: '',
    email: '',
    phone: '',
    regional: 'สำนักงานใหญ่',
    status: 'active'
  });

  // Edit Employee Form State
  const [editEmpForm, setEditEmpForm] = useState(null);

  // Trigger search
  const handleSearch = () => {
    setActiveSearch(searchKeyword);
    setActiveDept(deptFilter);
    setActiveRegional(regionalFilter);
    setActiveStatus(statusFilter);
    setCurrentPage(1);
    showToast('กรองและค้นหาข้อมูลพนักงานเรียบร้อย');
  };

  // Reset all filters
  const handleResetFilters = () => {
    setSearchKeyword('');
    setDeptFilter('all');
    setRegionalFilter('all');
    setStatusFilter('all');
    setActiveSearch('');
    setActiveDept('all');
    setActiveRegional('all');
    setActiveStatus('all');
    setCurrentPage(1);
    showToast('ล้างตัวกรองการค้นหาเรียบร้อยแล้ว');
  };

  // Filtered list
  const filteredEmployees = useMemo(() => {
    return employees.filter((emp) => {
      if (activeSearch.trim()) {
        const q = activeSearch.toLowerCase().trim();
        const matchesQuery =
          emp.id.toLowerCase().includes(q) ||
          emp.name.toLowerCase().includes(q) ||
          emp.pos.toLowerCase().includes(q) ||
          emp.email.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }
      if (activeDept !== 'all' && emp.dept !== activeDept) return false;
      if (activeRegional !== 'all' && emp.regional !== activeRegional) return false;
      if (activeStatus !== 'all' && emp.status !== activeStatus) return false;
      return true;
    });
  }, [employees, activeSearch, activeDept, activeRegional, activeStatus]);

  // Paginated slice
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedEmployees = filteredEmployees.slice(startIndex, startIndex + itemsPerPage);

  // Total count for badges & headers (simulating 1,248 base or filtered count)
  const isFiltering = activeSearch.trim() || activeDept !== 'all' || activeRegional !== 'all' || activeStatus !== 'all';
  const totalEmployeesCount = isFiltering ? filteredEmployees.length : 1248 + (employees.length - initialEmployees.length);

  // Calculate active and inactive counts
  const activeEmployeesCount = isFiltering
    ? filteredEmployees.filter((e) => e.status === 'active').length
    : 1216 + (employees.filter((e) => e.status === 'active').length - initialEmployees.filter((e) => e.status === 'active').length);

  const inactiveEmployeesCount = isFiltering
    ? filteredEmployees.filter((e) => e.status === 'inactive').length
    : 32 + (employees.filter((e) => e.status === 'inactive').length - initialEmployees.filter((e) => e.status === 'inactive').length);

  // Handle Add Employee
  const handleSaveNewEmp = (e) => {
    e.preventDefault();
    if (!newEmpForm.name.trim() || !newEmpForm.pos.trim()) {
      alert('กรุณากรอกชื่อ-นามสกุล และตำแหน่งให้ครบถ้วน');
      return;
    }
    const createdEmp = {
      ...newEmpForm,
      id: newEmpForm.id.trim() || `EMP0${employees.length + 1}`,
      email: newEmpForm.email.trim() || `${newEmpForm.name.replace(/\s+/g, '').toLowerCase()}@tbl.co.th`,
      phone: newEmpForm.phone.trim() || '081-000-0000',
      status: newEmpForm.status || 'active',
      hours: 48,
      coursesCount: 3
    };
    setEmployees([createdEmp, ...employees]);
    setIsAddModalOpen(false);
    showToast(`เพิ่มพนักงาน ${createdEmp.name} (${createdEmp.id}) สำเร็จแล้ว`);
    // Reset form
    setNewEmpForm({
      id: `EMP0${employees.length + 2}`,
      name: '',
      dept: 'ฝ่ายปฏิบัติการ',
      pos: '',
      email: '',
      phone: '',
      regional: 'สำนักงานใหญ่',
      status: 'active'
    });
  };

  // Handle Edit Employee
  const handleOpenEdit = (emp) => {
    setEditEmpForm({ ...emp });
    setSelectedEditEmp(emp);
  };

  const handleSaveEditEmp = (e) => {
    e.preventDefault();
    if (!editEmpForm.name.trim() || !editEmpForm.pos.trim()) {
      alert('กรุณากรอกชื่อ-นามสกุล และตำแหน่งให้ครบถ้วน');
      return;
    }
    setEmployees(employees.map((emp) => (emp.id === editEmpForm.id ? editEmpForm : emp)));
    setSelectedEditEmp(null);
    setEditEmpForm(null);
    showToast(`บันทึกการแก้ไขข้อมูล ${editEmpForm.name} สำเร็จแล้ว`);
  };

  // Handle Delete Employee
  const handleConfirmDelete = () => {
    if (!selectedDeleteEmp) return;
    setEmployees(employees.filter((emp) => emp.id !== selectedDeleteEmp.id));
    showToast(`ลบข้อมูลพนักงาน ${selectedDeleteEmp.name} (${selectedDeleteEmp.id}) เรียบร้อยแล้ว`);
    setSelectedDeleteEmp(null);
  };

  // Export to Excel / CSV with UTF-8 BOM
  const handleExportExcel = () => {
    const header = 'รหัสพนักงาน,ชื่อ-นามสกุล,แผนก,ตำแหน่ง,อีเมล,เบอร์โทรศัพท์,ภูมิภาค,สถานะการใช้งาน\n';
    const rows = employees
      .map(
        (e) =>
          `"${e.id}","${e.name}","${e.dept}","${e.pos}","${e.email}","${e.phone}","${e.regional}","${
            e.status === 'active' ? 'ใช้งาน' : 'ระงับการใช้งาน'
          }"`
      )
      .join('\n');
    const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `TBL_Employee_List_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`ส่งออกข้อมูลพนักงาน ${totalEmployeesCount.toLocaleString()} รายการ เป็นไฟล์ Excel สำเร็จ`);
  };

  return (
    <div className="space-y-4 font-thai text-slate-800 pb-10">
      {/* 1. ส่วนหัวหน้า (Page Header) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[25px] font-semibold text-slate-900 tracking-tight">
            จัดการข้อมูลพนักงาน
          </h1>
          
        </div>
        <button
          type="button"
          onClick={() => {
            setNewEmpForm({
              id: `EMP0${employees.length + 1}`,
              name: '',
              dept: 'ฝ่ายปฏิบัติการ',
              pos: '',
              email: '',
              phone: '',
              regional: 'สำนักงานใหญ่',
              status: 'active'
            });
            setIsAddModalOpen(true);
          }}
          className="tbl-btn-primary"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>+ เพิ่มพนักงาน</span>
        </button>
      </div>

      {/* 2. ส่วนค้นหาและตัวกรอง (Search & Filter Section - Above Cards) */}
      <div className="bg-white rounded-xl border border-slate-200/90 p-3.5 shadow-2xs space-y-2.5">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-2.5 items-end">
          {/* ช่องค้นหารหัสพนักงานหรือชื่อ-นามสกุล */}
          <div className="lg:col-span-4">
            <label className="block text-[13px] font-medium text-slate-600 mb-1">
              จำนวนพนักงาน
            </label>
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchKeyword}
                onChange={(e) => setSearchKeyword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="จำนวนพนักงาน ชื่อ-นามสกุล..."
                className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border border-slate-200 rounded-lg pl-9 pr-3 py-1.5 text-[14px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs h-[36px]"
              />
            </div>
          </div>

          {/* Dropdown แผนก */}
          <div className="lg:col-span-2">
            <label className="block text-[13px] font-medium text-slate-600 mb-1">
              แผนก
            </label>
            <select
              value={deptFilter}
              onChange={(e) => setDeptFilter(e.target.value)}
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[14px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs cursor-pointer h-[36px]"
            >
              <option value="all">ทุกแผนก</option>
              <option value="ฝ่ายปฏิบัติการ">ฝ่ายปฏิบัติการ</option>
              <option value="ทรัพยากรบุคคล">ทรัพยากรบุคคล</option>
              <option value="เทคโนโลยีสารสนเทศ">เทคโนโลยีสารสนเทศ</option>
              <option value="การเงินและบัญชี">การเงินและบัญชี</option>
              <option value="การตลาดและพัฒนาธุรกิจ">การตลาดและพัฒนาธุรกิจ</option>
            </select>
          </div>

          {/* Dropdown Regional */}
          <div className="lg:col-span-2">
            <label className="block text-[13px] font-medium text-slate-600 mb-1">
              Regional
            </label>
            <select
              value={regionalFilter}
              onChange={(e) => setRegionalFilter(e.target.value)}
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[14px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs cursor-pointer h-[36px]"
            >
              <option value="all">ทุก Regional</option>
              <option value="สำนักงานใหญ่">สำนักงานใหญ่</option>
              <option value="ภาคกลาง">ภาคกลาง</option>
              <option value="ภาคเหนือ">ภาคเหนือ</option>
              <option value="ภาคตะวันออกเฉียงเหนือ">ภาคตะวันออกเฉียงเหนือ</option>
              <option value="ภาคใต้">ภาคใต้</option>
            </select>
          </div>

          {/* Dropdown สถานะการเรียนรู้ */}
          <div className="lg:col-span-2">
            <label className="block text-[13px] font-medium text-slate-600 mb-1">
              สถานะการเรียนรู้
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border border-slate-200 rounded-lg px-2.5 py-1.5 text-[14px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs cursor-pointer h-[36px]"
            >
              <option value="all">ทุกสถานะ</option>
              <option value="active">ใช้งาน</option>
              <option value="inactive">ระงับการใช้งาน</option>
            </select>
          </div>

          {/* ปุ่มค้นหา & ปุ่มล้าง */}
          <div className="lg:col-span-2 flex items-center gap-1.5">
            <button
              onClick={handleResetFilters}
              className="border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 font-medium rounded-lg px-2.5 py-1.5 text-[13px] flex items-center justify-center gap-1 transition-colors cursor-pointer h-[36px] shadow-2xs shrink-0"
              title="ล้างตัวกรองทั้งหมด"
            >
              <RotateCcw className="w-3.5 h-3.5 text-slate-400" />
              <span>ล้าง</span>
            </button>
            <button
              onClick={handleSearch}
              className="flex-1 bg-[#2563EB] hover:bg-blue-700 text-white font-medium rounded-lg px-3 py-1.5 text-[13px] flex items-center justify-center gap-1.5 shadow-2xs hover:shadow-xs transition-all duration-200 cursor-pointer h-[36px]"
            >
              <Search className="w-3.5 h-3.5" />
              <span>ค้นหา</span>
            </button>
          </div>
        </div>
      </div>

      {/* 3. การ์ดสถิติ (3 Sleek Floating Cards: Navy, White Donut, Navy) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 sm:gap-4 font-sarabun">
        {/* Card 1: จำนวนพนักงานทั้งหมด (Navy #142B4A Floating Card) */}
        <div className="bg-[#142B4A] rounded-2xl p-4 text-white shadow-[0_4px_16px_rgba(20,43,74,0.22)] border border-[#1E3E68] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(20,43,74,0.3)]">
          <div className="flex items-center justify-between">
            <span className="text-slate-200 text-[14px] sm:text-[15px] font-medium leading-none">จำนวนพนักงานทั้งหมด</span>
            <div className="w-7 h-7 rounded-xl bg-sky-400/20 text-sky-300 flex items-center justify-center shrink-0">
              <Users className="w-4 h-4 text-sky-300" />
            </div>
          </div>
          <div className="my-auto py-2">
            <div className="flex items-baseline leading-none">
              <span className="text-[28px] sm:text-[30px] font-bold text-white tracking-tight leading-none font-sarabun">
                {totalEmployeesCount.toLocaleString()}
              </span>
              <span className="text-[14px] text-slate-300 ml-1.5 font-normal">คน</span>
            </div>
            <p className="text-[12px] text-slate-400 mt-2 leading-none">พนักงานในระบบทั้งหมด</p>
          </div>
        </div>

        {/* Card 2: สถานะการเรียนรู้ (White Card with Donut Chart - Matching Uploaded Image Exactly) */}
        <div className="bg-white rounded-2xl p-4 border border-slate-200/90 shadow-[0_4px_16px_rgba(0,0,0,0.04)] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
          {/* Header Row: Title & Award Icon Badge */}
          <div className="flex items-center justify-between">
            <span className="text-slate-800 text-[14px] sm:text-[15px] font-semibold leading-none">สถานะการเรียนรู้</span>
            <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/50 flex items-center justify-center shrink-0">
              <Award className="w-4 h-4 text-[#10B981]" />
            </div>
          </div>

          {/* Middle Row: Donut Chart & Legend Breakdown */}
          <div className="flex items-center justify-between gap-3.5 my-1.5">
            {/* Donut Chart */}
            <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                {/* Background Track */}
                <circle
                  cx="40"
                  cy="40"
                  r="28"
                  fill="transparent"
                  stroke="#F1F5F9"
                  strokeWidth="8"
                />
                {/* Green Segment (70% = 123.15 of 175.93) */}
                <circle
                  cx="40"
                  cy="40"
                  r="28"
                  fill="transparent"
                  stroke="#10B981"
                  strokeWidth="8"
                  strokeDasharray="123.15 175.93"
                  strokeDashoffset="0"
                />
                {/* Gray Segment (7.5% = 13.20 of 175.93) */}
                <circle
                  cx="40"
                  cy="40"
                  r="28"
                  fill="transparent"
                  stroke="#CBD5E1"
                  strokeWidth="8"
                  strokeDasharray="13.20 175.93"
                  strokeDashoffset="-123.15"
                />
                {/* Blue Segment (22.5% = 39.58 of 175.93) */}
                <circle
                  cx="40"
                  cy="40"
                  r="28"
                  fill="transparent"
                  stroke="#2563EB"
                  strokeWidth="8"
                  strokeDasharray="39.58 175.93"
                  strokeDashoffset="-136.35"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-[14px] font-bold text-slate-800 leading-none">70%</span>
                <span className="text-[10px] text-[#10B981] font-semibold mt-0.5 leading-none">สำเร็จ</span>
              </div>
            </div>

            {/* Legend List */}
            <div className="flex-1 space-y-1.5 text-[12.5px] sm:text-[13px]">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0" />
                  <span className="text-slate-600">เรียนรู้สำเร็จ</span>
                </div>
                <span className="font-bold text-slate-800">1,288</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB] shrink-0" />
                  <span className="text-slate-600">กำลังเรียน</span>
                </div>
                <span className="font-bold text-slate-800">414</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-slate-300 shrink-0" />
                  <span className="text-slate-600">ยังไม่เริ่มเรียน</span>
                </div>
                <span className="font-bold text-slate-800">138</span>
              </div>
            </div>
          </div>

          {/* Footer: Success Rate */}
          <div className="text-right text-[11.5px] sm:text-[12px] text-slate-500 pt-1.5 border-t border-slate-100 flex items-center justify-end gap-1.5 leading-none">
            <span>อัตราความสำเร็จ</span>
            <span className="font-bold text-[#10B981] text-[13px]">70.0%</span>
          </div>
        </div>

        {/* Card 3: จำนวนชั่วโมงเรียนทั้งหมด (Navy #142B4A Floating Card) */}
        <div className="bg-[#142B4A] rounded-2xl p-4 text-white shadow-[0_4px_16px_rgba(20,43,74,0.22)] border border-[#1E3E68] flex flex-col justify-between transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(20,43,74,0.3)]">
          <div className="flex items-center justify-between">
            <span className="text-slate-200 text-[14px] sm:text-[15px] font-medium leading-none">จำนวนชั่วโมงเรียนทั้งหมด</span>
            <div className="w-7 h-7 rounded-xl bg-sky-400/20 text-sky-300 flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 text-sky-300" />
            </div>
          </div>
          <div className="my-auto py-2">
            <div className="flex items-baseline leading-none">
              <span className="text-[28px] sm:text-[30px] font-bold text-white tracking-tight leading-none font-sarabun">
                48
              </span>
              <span className="text-[14px] text-slate-300 ml-1.5 font-normal">ชั่วโมง</span>
            </div>
            <p className="text-[12px] text-slate-400 mt-2 leading-none">ชั่วโมงการเรียนรู้สะสมเฉลี่ย</p>
          </div>
        </div>
      </div>

      {/* 4. ตารางรายชื่อพนักงาน (Sleek Compact Enterprise Table) */}
      <div className="bg-white rounded-xl border border-slate-200/90 shadow-2xs overflow-hidden">
        {/* Table Top Header */}
        <div className="p-3.5 sm:px-4 sm:py-3 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <h2 className="text-[15px] sm:text-[16px] font-bold text-slate-800">รายชื่อพนักงาน</h2>
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[12px] font-medium bg-blue-50 text-blue-600 border border-blue-100/60">
              {totalEmployeesCount.toLocaleString()} คน
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsImportModalOpen(true)}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-[13px] font-medium shadow-2xs transition-colors cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5 text-slate-500" />
              <span>นำเข้า Excel</span>
            </button>
            <button
              onClick={handleExportExcel}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 text-[13px] font-medium shadow-2xs transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-slate-500" />
              <span>ส่งออก Excel</span>
            </button>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[1050px]">
            <thead>
              <tr className="bg-slate-50/70 border-b border-slate-200/80 text-slate-600 text-[13.5px] font-semibold">
                <th className="py-2.5 px-4 w-[110px] whitespace-nowrap">รหัสพนักงาน</th>
                <th className="py-2.5 px-4 min-w-[160px]">ชื่อ-นามสกุล</th>
                <th className="py-2.5 px-4 min-w-[160px]">แผนก</th>
                <th className="py-2.5 px-4 min-w-[160px]">ตำแหน่ง</th>
                <th className="py-2.5 px-4 min-w-[200px]">อีเมล</th>
                <th className="py-2.5 px-4 min-w-[130px]">เบอร์โทรศัพท์</th>
                <th className="py-2.5 px-4 text-center min-w-[120px] whitespace-nowrap">สถานะการเรียน</th>
                <th className="py-2.5 px-4 text-center w-[100px] whitespace-nowrap">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-[14px]">
              {displayedEmployees.length === 0 ? (
                <tr>
                  <td colSpan="8" className="py-10 text-center text-slate-400 text-[14px]">
                    ไม่พบข้อมูลพนักงานที่ตรงกับเงื่อนไขการค้นหา
                  </td>
                </tr>
              ) : (
                displayedEmployees.map((emp) => (
                  <tr
                    key={emp.id}
                    className="even:bg-slate-50/30 hover:bg-[#F0F7FF]/60 transition-colors"
                  >
                    {/* รหัสพนักงาน */}
                    <td className="py-2.5 px-4 font-bold text-[#2563EB] whitespace-nowrap font-mono text-[14px]">
                      {emp.id}
                    </td>

                    {/* ชื่อ-นามสกุล */}
                    <td className="py-2.5 px-4 font-semibold text-slate-800 whitespace-nowrap">
                      {emp.name}
                    </td>

                    {/* แผนก */}
                    <td className="py-2.5 px-4 text-slate-600">
                      {emp.dept}
                    </td>

                    {/* ตำแหน่ง */}
                    <td className="py-2.5 px-4 text-slate-600">
                      {emp.pos}
                    </td>

                    {/* อีเมล (whitespace-nowrap prevents line wrapping) */}
                    <td className="py-2.5 px-4 text-slate-500 font-mono text-[13px] whitespace-nowrap">
                      {emp.email}
                    </td>

                    {/* เบอร์โทรศัพท์ */}
                    <td className="py-2.5 px-4 text-slate-600 whitespace-nowrap font-mono text-[13.5px]">
                      {emp.phone}
                    </td>

                    {/* สถานะการเรียน */}
                    <td className="py-2.5 px-4 text-center whitespace-nowrap">
                      {emp.status === 'active' ? (
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/60">
                          ใช้งาน
                        </span>
                      ) : (
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-amber-50 text-amber-700 border border-amber-200/60">
                          ระงับการใช้งาน
                        </span>
                      )}
                    </td>

                    {/* จัดการ (Eye, Edit, Trash2) */}
                    <td className="py-2.5 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => setSelectedViewEmp(emp)}
                          className="p-1 rounded-md text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          title="ดูรายละเอียด"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleOpenEdit(emp)}
                          className="p-1 rounded-md text-slate-400 hover:text-[#2563EB] hover:bg-blue-50 transition-colors cursor-pointer"
                          title="แก้ไขข้อมูล"
                        >
                          <Edit className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => setSelectedDeleteEmp(emp)}
                          className="p-1 rounded-md text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="ลบข้อมูล"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Table Footer: Pagination */}
        <div className="px-4 py-2.5 border-t border-slate-100 bg-slate-50/50 flex flex-col sm:flex-row items-center justify-between text-[13px] text-slate-500 gap-2">
          <div>
            แสดง {filteredEmployees.length === 0 ? 0 : startIndex + 1}–{Math.min(startIndex + itemsPerPage, filteredEmployees.length)} จาก {totalEmployeesCount.toLocaleString()} คน
          </div>

          <div className="flex items-center gap-1">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className={`w-7 h-7 rounded-md flex items-center justify-center text-[12px] transition-colors ${
                currentPage === 1
                  ? 'text-slate-300 cursor-not-allowed'
                  : 'text-slate-600 hover:bg-slate-200/70 cursor-pointer'
              }`}
              title="ก่อนหน้า"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>

            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`min-w-[28px] h-7 px-1.5 rounded-md flex items-center justify-center text-[12.5px] font-medium transition-colors cursor-pointer ${
                  currentPage === page
                    ? 'bg-[#2563EB] text-white shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`w-7 h-7 rounded-md flex items-center justify-center text-[12px] transition-colors ${
                currentPage === totalPages
                  ? 'text-slate-300 cursor-not-allowed'
                  : 'text-slate-600 hover:bg-slate-200/70 cursor-pointer'
              }`}
              title="ถัดไป"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MODAL: เพิ่มพนักงานใหม่
          ===================================================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Plus className="w-5 h-5" />
                </div>
                <h3 className="text-[20px] font-bold text-slate-800">เพิ่มพนักงานใหม่</h3>
              </div>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewEmp} className="space-y-3.5 text-[18px]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">รหัสพนักงาน <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={newEmpForm.id}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, id: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="เช่น EMP017"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">ชื่อ-นามสกุล <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={newEmpForm.name}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, name: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="เช่น นาย สมชาย ใจดี"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">แผนก</label>
                  <select
                    value={newEmpForm.dept}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, dept: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                  >
                    <option value="ฝ่ายปฏิบัติการ">ฝ่ายปฏิบัติการ</option>
                    <option value="ทรัพยากรบุคคล">ทรัพยากรบุคคล</option>
                    <option value="เทคโนโลยีสารสนเทศ">เทคโนโลยีสารสนเทศ</option>
                    <option value="การเงินและบัญชี">การเงินและบัญชี</option>
                    <option value="การตลาดและพัฒนาธุรกิจ">การตลาดและพัฒนาธุรกิจ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">ตำแหน่ง <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={newEmpForm.pos}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, pos: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="เช่น เจ้าหน้าที่ปฏิบัติการ"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">ภูมิภาค (Regional)</label>
                  <select
                    value={newEmpForm.regional}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, regional: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                  >
                    <option value="สำนักงานใหญ่">สำนักงานใหญ่</option>
                    <option value="ภาคกลาง">ภาคกลาง</option>
                    <option value="ภาคเหนือ">ภาคเหนือ</option>
                    <option value="ภาคตะวันออกเฉียงเหนือ">ภาคตะวันออกเฉียงเหนือ</option>
                    <option value="ภาคใต้">ภาคใต้</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">สถานะการใช้งาน</label>
                  <select
                    value={newEmpForm.status}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, status: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                  >
                    <option value="active">ใช้งาน</option>
                    <option value="inactive">ระงับการใช้งาน</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">อีเมล</label>
                  <input
                    type="email"
                    value={newEmpForm.email}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, email: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="user@tbl.co.th"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">เบอร์โทรศัพท์</label>
                  <input
                    type="tel"
                    value={newEmpForm.phone}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, phone: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                    placeholder="08x-xxx-xxxx"
                  />
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors cursor-pointer text-[18px]"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold shadow-xs transition-colors cursor-pointer text-[18px]"
                >
                  บันทึกข้อมูล
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: ดูรายละเอียดพนักงาน
          ===================================================================== */}
      {selectedViewEmp && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="text-[20px] font-bold text-slate-800">ข้อมูลรายละเอียดพนักงาน</h3>
              <button
                onClick={() => setSelectedViewEmp(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Avatar Card */}
            <div className="flex items-center gap-3.5 p-3.5 bg-slate-50/80 rounded-xl border border-slate-100 mb-4">
              <div className="w-12 h-12 rounded-full bg-[#142B4A] text-white flex items-center justify-center font-bold text-[18px] shadow-xs">
                {selectedViewEmp.name.slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-[20px] truncate">{selectedViewEmp.name}</h4>
                <p className="text-[18px] text-slate-500">{selectedViewEmp.pos} • {selectedViewEmp.dept}</p>
              </div>
              {selectedViewEmp.status === 'active' ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[18px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>ใช้งาน</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[18px] font-medium bg-rose-50 text-rose-700 border border-rose-200">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>ระงับ</span>
                </span>
              )}
            </div>

            {/* Details Grid */}
            <div className="space-y-2.5 text-[18px]">
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">รหัสพนักงาน</span>
                <span className="font-bold text-[#2563EB]">{selectedViewEmp.id}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">แผนก / สังกัด</span>
                <span className="font-medium text-slate-800">{selectedViewEmp.dept}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">ตำแหน่ง</span>
                <span className="font-medium text-slate-800">{selectedViewEmp.pos}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">ภูมิภาค (Regional)</span>
                <span className="font-medium text-slate-800">{selectedViewEmp.regional || 'สำนักงานใหญ่'}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">อีเมล</span>
                <span className="text-slate-700 font-mono text-[17px]">{selectedViewEmp.email}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">เบอร์โทรศัพท์</span>
                <span className="text-slate-700">{selectedViewEmp.phone}</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-slate-500">สถานะการใช้งาน</span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[18px] font-medium ${
                  selectedViewEmp.status === 'active'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${selectedViewEmp.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  <span>{selectedViewEmp.status === 'active' ? 'กำลังปฏิบัติงานปกติ' : 'ระงับการใช้งาน'}</span>
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 text-[18px]">
              <button
                onClick={() => {
                  const emp = selectedViewEmp;
                  setSelectedViewEmp(null);
                  handleOpenEdit(emp);
                }}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-50 font-medium transition-colors cursor-pointer"
              >
                แก้ไขข้อมูล
              </button>
              <button
                onClick={() => setSelectedViewEmp(null)}
                className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold transition-colors cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: แก้ไขข้อมูลพนักงาน
          ===================================================================== */}
      {selectedEditEmp && editEmpForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-slate-200 p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Edit className="w-5 h-5" />
                </div>
                <h3 className="text-[20px] font-bold text-slate-800">แก้ไขข้อมูลพนักงาน</h3>
              </div>
              <button
                onClick={() => setSelectedEditEmp(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditEmp} className="space-y-3.5 text-[18px]">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">รหัสพนักงาน</label>
                  <input
                    type="text"
                    disabled
                    value={editEmpForm.id}
                    className="w-full bg-slate-100 border border-slate-200 rounded-xl px-3 py-2 text-slate-500 font-bold cursor-not-allowed"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">ชื่อ-นามสกุล <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={editEmpForm.name}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, name: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">แผนก</label>
                  <select
                    value={editEmpForm.dept}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, dept: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                  >
                    <option value="ฝ่ายปฏิบัติการ">ฝ่ายปฏิบัติการ</option>
                    <option value="ทรัพยากรบุคคล">ทรัพยากรบุคคล</option>
                    <option value="เทคโนโลยีสารสนเทศ">เทคโนโลยีสารสนเทศ</option>
                    <option value="การเงินและบัญชี">การเงินและบัญชี</option>
                    <option value="การตลาดและพัฒนาธุรกิจ">การตลาดและพัฒนาธุรกิจ</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">ตำแหน่ง <span className="text-red-500">*</span></label>
                  <input
                    type="text"
                    required
                    value={editEmpForm.pos}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, pos: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">ภูมิภาค (Regional)</label>
                  <select
                    value={editEmpForm.regional || 'สำนักงานใหญ่'}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, regional: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                  >
                    <option value="สำนักงานใหญ่">สำนักงานใหญ่</option>
                    <option value="ภาคกลาง">ภาคกลาง</option>
                    <option value="ภาคเหนือ">ภาคเหนือ</option>
                    <option value="ภาคตะวันออกเฉียงเหนือ">ภาคตะวันออกเฉียงเหนือ</option>
                    <option value="ภาคใต้">ภาคใต้</option>
                  </select>
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">สถานะการใช้งาน</label>
                  <select
                    value={editEmpForm.status}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, status: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 cursor-pointer"
                  >
                    <option value="active">ใช้งาน</option>
                    <option value="inactive">ระงับการใช้งาน</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-700 font-medium mb-1">อีเมล</label>
                  <input
                    type="email"
                    value={editEmpForm.email}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, email: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-slate-700 font-medium mb-1">เบอร์โทรศัพท์</label>
                  <input
                    type="tel"
                    value={editEmpForm.phone}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, phone: e.target.value })}
                    className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl px-3 py-2 text-slate-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedEditEmp(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors cursor-pointer text-[18px]"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold shadow-xs transition-colors cursor-pointer text-[18px]"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: ยืนยันการลบข้อมูลพนักงาน
          ===================================================================== */}
      {selectedDeleteEmp && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-[20px] font-bold text-slate-900">ยืนยันการลบข้อมูลพนักงาน</h3>
                <p className="text-[18px] text-slate-500">การดำเนินการนี้ไม่สามารถย้อนกลับได้</p>
              </div>
            </div>

            <p className="text-[18px] text-slate-600 leading-relaxed mb-5">
              คุณต้องการลบข้อมูลพนักงาน <strong className="text-slate-800 font-semibold">{selectedDeleteEmp.name}</strong> ({selectedDeleteEmp.id}) สังกัด {selectedDeleteEmp.dept} ออกจากระบบอย่างถาวรหรือไม่?
            </p>

            <div className="flex items-center justify-end gap-2.5 text-[18px]">
              <button
                onClick={() => setSelectedDeleteEmp(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold shadow-xs transition-colors cursor-pointer"
              >
                ยืนยันการลบ
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL: นำเข้าไฟล์ Excel
          ===================================================================== */}
      {isImportModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <Upload className="w-5 h-5" />
                </div>
                <h3 className="text-[20px] font-bold text-slate-800">นำเข้าข้อมูลพนักงานจาก Excel</h3>
              </div>
              <button
                onClick={() => setIsImportModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-blue-400 transition-colors cursor-pointer bg-slate-50/50">
              <FileSpreadsheet className="w-10 h-10 text-slate-400 mx-auto mb-2" />
              <p className="text-[18px] font-medium text-slate-700">คลิกเพื่อเลือกไฟล์ หรือลากไฟล์มาวางที่นี่</p>
              <p className="text-[16px] text-slate-400 mt-1">รองรับไฟล์ .xlsx, .xls และ .csv (ขนาดไม่เกิน 10MB)</p>
            </div>

            <div className="mt-5 flex items-center justify-between text-[18px]">
              <a
                href="#download-template"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('ดาวน์โหลดแม่แบบ Excel เรียบร้อยแล้ว');
                }}
                className="text-[18px] text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>ดาวน์โหลดแม่แบบไฟล์</span>
              </a>

              <div className="flex gap-2">
                <button
                  onClick={() => setIsImportModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  onClick={() => {
                    setIsImportModalOpen(false);
                    showToast('นำเข้าข้อมูลพนักงานจากไฟล์ Excel สำเร็จแล้ว');
                  }}
                  className="px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  เริ่มนำเข้า
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: NEWS MANAGEMENT (สตูดิโอจัดการข่าวสารและประกาศ TBL)
   Modern Editorial CMS Studio - Inspiring, Engaging, and Delightful UX/UI
   ========================================================================= */
function NewsManagementModule({ showToast }) {
  // Rich Initial News Items
  const INITIAL_NEWS_ITEMS = [
    {
      id: 1,
      newsId: 'NEWS-2569-041',
      title: 'เปิดลงทะเบียนอบรม ความปลอดภัยในการทำงาน (Safety First 2026)',
      subtitle: 'แสดงในหน้า TBL Announcement และ Mobile App',
      date: '5 ม.ค. 2569',
      publishDate: '2026-01-05',
      displayDate: '05/01/2569',
      category: 'ข่าวอบรม',
      targetGroup: 'พนักงานทุกคนในเครือ TBL',
      status: 'published', // 'published' | 'scheduled' | 'draft'
      image: warehouseBannerImg,
      imageName: 'safety-training-cover.jpg',
      imageSize: '1.2 MB',
      readTime: '3 นาที',
      views: 1840,
      readRate: 94,
      summary: 'เสริมความรู้ด้านความปลอดภัย เรียนรู้การประเมินความเสี่ยงและการป้องกันอุบัติเหตุ เพื่อสร้างสภาพแวดล้อมการทำงานที่ปลอดภัยไปด้วยกัน',
      content: `TBL REG ขอเชิญพนักงานที่สนใจเข้าร่วมอบรม "ความปลอดภัยในการทำงาน" เพื่อทบทวนแนวปฏิบัติที่ถูกต้อง และเตรียมความพร้อมในการดูแลตนเองและเพื่อนร่วมงานอย่างปลอดภัย

เนื้อหาครอบคลุมการสังเกตจุดเสี่ยง การใช้อุปกรณ์ป้องกันส่วนบุคคล และการรับมือเมื่อเกิดเหตุฉุกเฉิน พร้อมฝึกวิเคราะห์สถานการณ์ใกล้ตัวและแลกเปลี่ยนแนวทางป้องกันอุบัติเหตุร่วมกับวิทยากร

ผู้สนใจสามารถเลือกเมนู "การลงทะเบียน" และค้นหาหลักสูตรความปลอดภัยในการทำงาน เพื่อสมัครเข้าร่วมภายในวันที่ 9 มกราคม 2569 หลังลงทะเบียน กรุณาตรวจสอบสถานะและเตรียมอุปกรณ์จดบันทึกให้พร้อม หากมีข้อสงสัย ติดต่อฝ่ายพัฒนาบุคลากร`,
      author: 'ฝ่ายพัฒนาทรัพยากรบุคคล',
      authorRole: 'ผู้สร้างข่าว • ปรับปรุงเมื่อวาน 09:15',
      lastEditedBy: 'ผู้ดูแลระบบ TBL (Admin)',
      isPinned: true,
      isNotifyApp: true,
      isSuspended: false,
      lastEdited: '5 ม.ค. 2569 เวลา 09:20 น. • ผู้ดูแลระบบ'
    },
    {
      id: 2,
      newsId: 'NEWS-2569-040',
      title: 'พัฒนาทักษะหัวหน้างาน สู่ผู้นำยุคใหม่ (Modern Leadership 2026)',
      subtitle: 'แสดงในหน้า TBL Announcement และ Mobile App',
      date: '3 ม.ค. 2569',
      publishDate: '2026-01-03',
      displayDate: '03/01/2569',
      category: 'พัฒนาบุคลากร',
      targetGroup: 'หัวหน้างานและผู้จัดการทุกแผนก',
      status: 'published',
      image: newsBannerImg,
      imageName: 'leadership-cover.jpg',
      imageSize: '1.1 MB',
      readTime: '4 นาที',
      views: 1210,
      readRate: 88,
      summary: 'เสริมสร้างภาวะผู้นำ การสื่อสารเชิงบวก และการบริหารทีมอย่างมีประสิทธิภาพเพื่อขับเคลื่อนองค์กรสู่ความสำเร็จในยุคดิจิทัล',
      content: `หลักสูตรพัฒนาภาวะผู้นำสำหรับหัวหน้างานและผู้จัดการยุคใหม่ เน้นการโค้ชชิ่ง การสื่อสารในทีมงาน การตั้งเป้าหมาย OKRs และการบริหารจัดการความขัดแย้งเชิงสร้างสรรค์เพื่อขับเคลื่อนองค์กร

วิทยากรผู้เชี่ยวชาญด้าน People Management จะมาถ่ายทอดเทคนิคการสร้างแรงบันดาลใจ และการฟีดแบ็กที่สร้างการเติบโต เหมาะสำหรับผู้บริหารทุกระดับที่ต้องการเพิ่มประสิทธิภาพทีม`,
      author: 'ฝ่ายพัฒนาทรัพยากรบุคคล',
      authorRole: 'ผู้สร้างข่าว • 3 ม.ค. 2569',
      lastEditedBy: 'ผู้ดูแลระบบ TBL (Admin)',
      isPinned: true,
      isNotifyApp: false,
      isSuspended: false,
      lastEdited: '3 ม.ค. 2569 เวลา 14:15 น. • ผู้ดูแลระบบ'
    },
    {
      id: 3,
      newsId: 'NEWS-2569-039',
      title: 'เริ่มต้นการเรียนรู้กับ TBL REG แพลตฟอร์มศูนย์รวมคอร์สออนไลน์ใหม่',
      subtitle: 'แสดงในหน้า TBL Announcement และ Mobile App',
      date: '2 ม.ค. 2569',
      publishDate: '2026-01-02',
      displayDate: '02/01/2569',
      category: 'ข่าวสารองค์กร',
      targetGroup: 'พนักงานทุกคนในเครือ TBL',
      status: 'published',
      image: login3dImg,
      imageName: 'welcome-tbl-reg.png',
      imageSize: '950 KB',
      readTime: '2 นาที',
      views: 2450,
      readRate: 96,
      summary: 'แนะนำฟังก์ชันการใช้งานระบบ TBL REG แพลตฟอร์มการเรียนรู้และจัดการหลักสูตรแบบครบวงจร พร้อมรับเกียรติบัตรออนไลน์ทันทีเมื่อเรียนจบ',
      content: `ยินดีต้อนรับสู่ TBL REG แพลตฟอร์มศูนย์กลางสำหรับการจัดการเรียนรู้ การลงทะเบียนอบรม ตรวจสอบผลการเรียน และการติดตามชั่วโมงการเรียนรู้สะสมของบุคลากร TBL ทุกท่าน

พบกับฟังก์ชันใหม่ เช่น แดชบอร์ดติดตามทักษะส่วนตัว การดาวน์โหลดเกียรติบัตรอิเล็กทรอนิกส์ และระบบแจ้งเตือนตารางเรียนอัตโนมัติผ่านสมาร์ตโฟน`,
      author: 'ฝ่ายสื่อสารองค์กร',
      authorRole: 'ผู้สร้างข่าว • 2 ม.ค. 2569',
      lastEditedBy: 'ผู้ดูแลระบบ TBL (Admin)',
      isPinned: false,
      isNotifyApp: true,
      isSuspended: false,
      lastEdited: '2 ม.ค. 2569 เวลา 10:00 น. • ผู้ดูแลระบบ'
    },
    {
      id: 4,
      newsId: 'NEWS-2569-038',
      title: 'เตรียมพร้อมทักษะดิจิทัลและการใช้ Generative AI สำหรับงานประจำ',
      subtitle: 'ตั้งเวลาเผยแพร่วันที่ 08/01/2569 เวลา 09:00 น.',
      date: '8 ม.ค. 2569 (ตั้งเวลา)',
      publishDate: '2026-01-08',
      displayDate: '08/01/2569',
      scheduleTime: '09:00',
      category: 'ข่าวอบรม',
      targetGroup: 'พนักงานทุกคนในเครือ TBL',
      status: 'scheduled', // ตั้งเวลา
      image: login3dImg,
      imageName: 'digital-skills-cover.png',
      imageSize: '1.2 MB',
      readTime: '3 นาที',
      views: 0,
      readRate: 0,
      summary: 'พัฒนาทักษะการใช้เครื่องมือดิจิทัลและ AI อย่างปลอดภัย เพื่อลดเวลาทำงานซ้ำซ้อนและเพิ่มประสิทธิภาพการทำงานร่วมกัน',
      content: `TBL REG เตรียมเปิดหลักสูตรทักษะดิจิทัลและการประยุกต์ใช้ AI ในการทำงานประจำ เพื่อให้พนักงานเข้าใจหลักการ Prompting การสรุปเอกสาร และการวิเคราะห์ข้อมูลเบื้องต้นอย่างมั่นใจ

เปิดรับสมัครตั้งแต่วันที่ 8 มกราคม 2569 เป็นต้นไป ผ่านเมนูการลงทะเบียนในระบบ TBL REG`,
      author: 'ฝ่ายพัฒนาทรัพยากรบุคคล',
      authorRole: 'ผู้สร้างข่าว • 4 ม.ค. 2569',
      lastEditedBy: 'ผู้ดูแลระบบ TBL (Admin)',
      isPinned: false,
      isNotifyApp: true,
      isSuspended: false,
      lastEdited: '4 ม.ค. 2569 เวลา 16:30 น. • ผู้ดูแลระบบ'
    },
    {
      id: 5,
      newsId: 'NEWS-2569-037',
      title: 'ร่วมแบ่งปันไอเดีย พัฒนางานให้ดียิ่งขึ้น (TBL Idea Sharing 2026)',
      subtitle: 'ยังไม่แสดงในหน้าผู้ใช้งาน (ฉบับร่าง)',
      date: '10 ม.ค. 2569 (ฉบับร่าง)',
      publishDate: '2026-01-10',
      displayDate: '10/01/2569',
      category: 'ประชาสัมพันธ์',
      targetGroup: 'พนักงานทุกคนในเครือ TBL',
      status: 'draft', // ฉบับร่าง
      image: newsBannerImg,
      imageName: 'idea-sharing-cover.jpg',
      imageSize: '1.4 MB',
      readTime: '2 นาที',
      views: 0,
      readRate: 0,
      summary: 'เปิดรับข้อเสนอแนะและไอเดียสร้างสรรค์ในการปรับปรุงกระบวนการทำงานเพื่อพัฒนาการบริการและนวัตกรรมองค์กร พร้อมลุ้นรับรางวัลพิเศษ',
      content: `โครงการ TBL Idea Sharing เปิดรับฟังความคิดเห็นและข้อเสนอแนะจากพนักงานทุกแผนก เพื่อร่วมกันพัฒนากระบวนการทำงานและสร้างสรรค์นวัตกรรมใหม่ภายในองค์กร`,
      author: 'คณะกรรมการนวัตกรรม TBL',
      authorRole: 'ผู้สร้างข่าว • 4 ม.ค. 2569',
      lastEditedBy: 'ผู้ดูแลระบบ TBL (Admin)',
      isPinned: false,
      isNotifyApp: false,
      isSuspended: false,
      lastEdited: '4 ม.ค. 2569 เวลา 11:20 น. • ผู้ดูแลระบบ'
    },
    {
      id: 6,
      newsId: 'NEWS-2569-036',
      title: 'สรุปผลสัมฤทธิ์หลักสูตรประจำปี 2568 และแนวทางการเติบโตของบุคลากร',
      subtitle: 'แสดงในหน้า TBL Announcement และ Mobile App',
      date: '28 ธ.ค. 2568',
      publishDate: '2025-12-28',
      displayDate: '28/12/2568',
      category: 'พัฒนาบุคลากร',
      targetGroup: 'พนักงานทุกคนในเครือ TBL',
      status: 'published',
      image: warehouseBannerImg,
      imageName: 'annual-report-cover.jpg',
      imageSize: '1.5 MB',
      readTime: '5 นาที',
      views: 980,
      readRate: 85,
      summary: 'รายงานสรุปสถิติชั่วโมงการฝึกอบรมประจำปี 2568 ความพึงพอใจ และทิศทางการยกระดับสมรรถนะบุคลากร TBL ในปี 2569',
      content: `ฝ่ายพัฒนาทรัพยากรบุคคลขอสรุปภาพรวมการอบรมและการพัฒนาตนเองของพนักงานประจำปี 2568 โดยมีพนักงานผ่านเกณฑ์มาตรฐานกว่า 96% พร้อมเปิดเผยแผนการอบรมประจำปี 2569`,
      author: 'ฝ่ายพัฒนาทรัพยากรบุคคล',
      authorRole: 'ผู้สร้างข่าว • 28 ธ.ค. 2568',
      lastEditedBy: 'ผู้ดูแลระบบ TBL (Admin)',
      isPinned: false,
      isNotifyApp: false,
      isSuspended: false,
      lastEdited: '28 ธ.ค. 2568 เวลา 16:00 น. • ผู้ดูแลระบบ'
    }
  ];

  const [newsList, setNewsList] = useState(INITIAL_NEWS_ITEMS);
  const [currentView, setCurrentView] = useState('list'); // 'list' | 'create' | 'edit'
  const [viewMode, setViewMode] = useState('grid'); // 'grid' (Magazine Cards) | 'table' (Data Table)
  const [selectedNews, setSelectedNews] = useState(null);
  const [previewNews, setPreviewNews] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop'); // 'desktop' | 'mobile'
  const [deleteModalNews, setDeleteModalNews] = useState(null);

  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | 'pinned' | 'ข่าวอบรม' | ...
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'published' | 'scheduled' | 'draft'
  const [sortBy, setSortBy] = useState('newest'); // 'newest' | 'popular' | 'title'

  // Form State for Create & Edit view
  const initialFormState = {
    id: null,
    newsId: 'NEWS-2569-042',
    title: '',
    category: 'ข่าวอบรม',
    targetGroup: 'พนักงานทุกคนในเครือ TBL',
    summary: '',
    content: '',
    image: warehouseBannerImg,
    imageName: 'training-cover.jpg',
    imageSize: '1.2 MB',
    readTime: '3 นาที',
    publishDate: '2026-01-05',
    displayDate: '05/01/2569',
    scheduleTime: '09:00',
    date: '5 ม.ค. 2569',
    status: 'published', // 'published' | 'scheduled' | 'draft'
    author: 'ฝ่ายพัฒนาทรัพยากรบุคคล',
    authorRole: 'ผู้สร้างข่าว • วันนี้ 09:30',
    lastEditedBy: 'ผู้ดูแลระบบ TBL (Admin)',
    isPinned: false,
    isNotifyApp: true,
    isSuspended: false,
    lastEdited: '5 ม.ค. 2569 เวลา 09:30 น. • ผู้ดูแลระบบ'
  };
  const [formData, setFormData] = useState(initialFormState);

  // Calendar Date Picker popup state & logic
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [calMonth, setCalMonth] = useState(0); // 0 = Jan (มกราคม)
  const [calYear, setCalYear] = useState(2026); // 2026 = 2569 BE
  const calendarRef = useRef(null);
  const dateInputContainerRef = useRef(null);

  const THAI_MONTH_NAMES_FULL = [
    'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
    'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
  ];

  const THAI_MONTH_NAMES_SHORT = [
    'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
    'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
  ];

  // Parse existing date into calendar month/year
  useEffect(() => {
    if (formData.displayDate) {
      const parts = formData.displayDate.split('/');
      if (parts.length === 3) {
        const m = parseInt(parts[1], 10) - 1;
        let y = parseInt(parts[2], 10);
        if (y > 2400) y = y - 543;
        if (!isNaN(m) && m >= 0 && m < 12) setCalMonth(m);
        if (!isNaN(y) && y > 1900) setCalYear(y);
      }
    }
  }, [formData.displayDate]);

  // Click outside to close calendar popover
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        calendarRef.current &&
        !calendarRef.current.contains(event.target) &&
        dateInputContainerRef.current &&
        !dateInputContainerRef.current.contains(event.target)
      ) {
        setShowDatePicker(false);
      }
    }
    if (showDatePicker) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [showDatePicker]);

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear(prev => prev - 1);
    } else {
      setCalMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear(prev => prev + 1);
    } else {
      setCalMonth(prev => prev + 1);
    }
  };

  const daysInMonth = useMemo(() => {
    return new Date(calYear, calMonth + 1, 0).getDate();
  }, [calYear, calMonth]);

  const firstDayIndex = useMemo(() => {
    return new Date(calYear, calMonth, 1).getDay(); // 0 = Sunday
  }, [calYear, calMonth]);

  const parsedCurrentDay = useMemo(() => {
    if (!formData.displayDate) return null;
    const parts = formData.displayDate.split('/');
    if (parts.length === 3) {
      const d = parseInt(parts[0], 10);
      const m = parseInt(parts[1], 10) - 1;
      let y = parseInt(parts[2], 10);
      if (y > 2400) y = y - 543;
      if (m === calMonth && y === calYear) return d;
    }
    return null;
  }, [formData.displayDate, calMonth, calYear]);

  const handleSelectDate = (dayNum) => {
    const dStr = String(dayNum).padStart(2, '0');
    const mStr = String(calMonth + 1).padStart(2, '0');
    const yBE = calYear + 543;
    const newDisplayDate = `${dStr}/${mStr}/${yBE}`;
    const newPublishDate = `${calYear}-${mStr}-${dStr}`;
    const newThaiDate = `${dayNum} ${THAI_MONTH_NAMES_SHORT[calMonth]} ${yBE}`;

    setFormData(prev => ({
      ...prev,
      displayDate: newDisplayDate,
      publishDate: newPublishDate,
      date: newThaiDate
    }));
    setShowDatePicker(false);
  };

  const handleSelectToday = () => {
    const today = new Date();
    const d = today.getDate();
    const m = today.getMonth();
    const y = today.getFullYear();
    setCalMonth(m);
    setCalYear(y);

    const dStr = String(d).padStart(2, '0');
    const mStr = String(m + 1).padStart(2, '0');
    const yBE = y + 543;
    setFormData(prev => ({
      ...prev,
      displayDate: `${dStr}/${mStr}/${yBE}`,
      publishDate: `${y}-${mStr}-${dStr}`,
      date: `${d} ${THAI_MONTH_NAMES_SHORT[m]} ${yBE}`
    }));
    setShowDatePicker(false);
  };

  // Rich Text Editor formatting state
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);
  const [headingStyle, setHeadingStyle] = useState('ย่อหน้าปกติ');

  // Toggle Pinned status immediately
  const handleTogglePin = (e, item) => {
    e.stopPropagation();
    const newStatus = !item.isPinned;
    setNewsList(prev => prev.map(n => n.id === item.id ? { ...n, isPinned: newStatus } : n));
    showToast(newStatus ? `ปักหมุดข่าว "${item.title}" ขึ้นหน้าแรกแล้ว` : `ยกเลิกการปักหมุดข่าว "${item.title}" เรียบร้อย`);
  };

  // Filtered & Sorted List
  const filteredNews = useMemo(() => {
    let result = newsList.filter((item) => {
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchCat = (item.category || '').toLowerCase().includes(q);
        const matchSummary = (item.summary || '').toLowerCase().includes(q);
        if (!matchTitle && !matchCat && !matchSummary) return false;
      }
      if (categoryFilter === 'pinned') {
        if (!item.isPinned) return false;
      } else if (categoryFilter !== 'all') {
        if (!item.category.includes(categoryFilter) && item.category !== categoryFilter) return false;
      }
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      return true;
    });

    if (sortBy === 'popular') {
      result.sort((a, b) => (b.views || 0) - (a.views || 0));
    } else if (sortBy === 'title') {
      result.sort((a, b) => a.title.localeCompare(b.title, 'th'));
    } else {
      // Default: newest by ID desc
      result.sort((a, b) => b.id - a.id);
    }

    return result;
  }, [newsList, searchQuery, categoryFilter, statusFilter, sortBy]);

  // Featured Spotlight news (First pinned published news, or first published news)
  const featuredNews = useMemo(() => {
    return newsList.find(n => n.isPinned && n.status === 'published') || newsList[0];
  }, [newsList]);

  // Statistics counts
  const totalCount = newsList.length;
  const publishedCount = newsList.filter((n) => n.status === 'published').length;
  const scheduledCount = newsList.filter((n) => n.status === 'scheduled').length;
  const draftCount = newsList.filter((n) => n.status === 'draft').length;
  const totalViews = useMemo(() => newsList.reduce((acc, curr) => acc + (curr.views || 0), 0), [newsList]);

  // Category counts
  const countAll = newsList.length;
  const countPinned = newsList.filter(n => n.isPinned).length;
  const countTraining = newsList.filter(n => n.category.includes('ข่าวอบรม')).length;
  const countHR = newsList.filter(n => n.category.includes('พัฒนาบุคลากร')).length;
  const countPR = newsList.filter(n => n.category.includes('ประชาสัมพันธ์')).length;
  const countOrg = newsList.filter(n => n.category.includes('ข่าวสารองค์กร')).length;

  // Open Create View
  const handleOpenCreate = () => {
    setFormData({
      ...initialFormState,
      id: Date.now(),
      newsId: `NEWS-2569-${String(newsList.length + 1).padStart(3, '0')}`,
      title: '',
      category: 'ข่าวอบรม',
      targetGroup: 'พนักงานทุกคนในเครือ TBL',
      summary: '',
      content: '',
      image: warehouseBannerImg,
      imageName: 'new-course-cover.jpg',
      imageSize: '1.2 MB',
      readTime: '3 นาที',
      publishDate: '2026-01-05',
      displayDate: '05/01/2569',
      scheduleTime: '09:00',
      date: '5 ม.ค. 2569',
      status: 'published',
      isPinned: false,
      isNotifyApp: true,
      isSuspended: false
    });
    setShowDatePicker(false);
    setCurrentView('create');
  };

  // Open Edit View
  const handleOpenEdit = (item) => {
    setSelectedNews(item);
    setFormData({
      id: item.id,
      newsId: item.newsId || 'NEWS-2569-041',
      title: item.title,
      category: item.category || 'ข่าวอบรม',
      targetGroup: item.targetGroup || 'พนักงานทุกคนในเครือ TBL',
      summary: item.summary || '',
      content: item.content || '',
      image: item.image,
      imageName: item.imageName || 'cover.jpg',
      imageSize: item.imageSize || '1.2 MB',
      readTime: item.readTime || '3 นาที',
      publishDate: item.publishDate || '2026-01-05',
      displayDate: item.displayDate || '05/01/2569',
      scheduleTime: item.scheduleTime || '09:00',
      date: item.date || '5 ม.ค. 2569',
      status: item.status || 'published',
      author: item.author || 'ฝ่ายพัฒนาทรัพยากรบุคคล',
      authorRole: item.authorRole || 'ผู้สร้างข่าว',
      lastEditedBy: item.lastEditedBy || 'ผู้ดูแลระบบ TBL (Admin)',
      isPinned: Boolean(item.isPinned),
      isNotifyApp: Boolean(item.isNotifyApp),
      isSuspended: Boolean(item.isSuspended),
      lastEdited: item.lastEdited || '5 ม.ค. 2569 • ผู้ดูแลระบบ'
    });
    setShowDatePicker(false);
    setCurrentView('edit');
  };

  // Save as Draft
  const handleSaveAsDraft = () => {
    if (!formData.title.trim()) {
      showToast('กรุณากรอกหัวข้อข่าวก่อนบันทึก');
      return;
    }
    const draftItem = {
      ...formData,
      status: 'draft',
      subtitle: 'ยังไม่แสดงในหน้าผู้ใช้งาน (ฉบับร่าง)',
      date: `${formData.date} (ฉบับร่าง)`,
      lastEdited: `แก้ไขล่าสุด ${new Date().toLocaleDateString('th-TH')} เวลา 09:20 น. • ผู้ดูแลระบบ`
    };
    if (currentView === 'create') {
      setNewsList([draftItem, ...newsList]);
      showToast(`บันทึกข่าว "${draftItem.title}" เป็นฉบับร่างเรียบร้อยแล้ว`);
    } else {
      setNewsList(newsList.map((n) => (n.id === draftItem.id ? draftItem : n)));
      showToast(`บันทึกการแก้ไขเป็นฉบับร่างเรียบร้อยแล้ว`);
    }
    setCurrentView('list');
  };

  // Save / Publish / Schedule
  const handleSaveEdit = () => {
    if (!formData.title.trim()) {
      showToast('กรุณากรอกหัวข้อข่าว');
      return;
    }
    const isScheduled = formData.status === 'scheduled';
    const isPublished = formData.status === 'published';

    const updatedItem = {
      ...formData,
      views: formData.views || (isPublished ? 120 : 0),
      readRate: formData.readRate || (isPublished ? 92 : 0),
      subtitle: isPublished
        ? 'แสดงในหน้า TBL Announcement และ Mobile App'
        : isScheduled
        ? `ตั้งเวลาเผยแพร่วันที่ ${formData.displayDate || '05/01/2569'} เวลา ${formData.scheduleTime || '09:00'} น.`
        : 'ยังไม่แสดงในหน้าผู้ใช้งาน (ฉบับร่าง)',
      date: isPublished
        ? (formData.publishDate ? formatThaiDate(formData.publishDate) : formData.date)
        : isScheduled
        ? `${formData.displayDate || '05/01/2569'} (ตั้งเวลา)`
        : `${formData.publishDate ? formatThaiDate(formData.publishDate) : formData.date} (ฉบับร่าง)`,
      lastEdited: `แก้ไขล่าสุด ${new Date().toLocaleDateString('th-TH')} เวลา 09:20 น. • ผู้ดูแลระบบ`
    };

    if (currentView === 'create') {
      setNewsList([updatedItem, ...newsList]);
      if (isScheduled) {
        showToast(`ตั้งเวลาเผยแพร่ข่าว "${updatedItem.title}" วันที่ ${formData.displayDate} เวลา ${formData.scheduleTime || '09:00'} น. เรียบร้อยแล้ว`);
      } else if (isPublished) {
        showToast(`เผยแพร่ข่าว "${updatedItem.title}" ขึ้นระบบเรียบร้อยแล้ว`);
      } else {
        showToast(`สร้างข่าว "${updatedItem.title}" เป็นฉบับร่างเรียบร้อยแล้ว`);
      }
    } else {
      setNewsList(newsList.map((n) => (n.id === updatedItem.id ? updatedItem : n)));
      if (isScheduled) {
        showToast(`ตั้งเวลาเผยแพร่ข่าว "${updatedItem.title}" เรียบร้อยแล้ว`);
      } else if (isPublished) {
        showToast(`บันทึกการแก้ไขและเผยแพร่ข่าว "${updatedItem.title}" สำเร็จ`);
      } else {
        showToast(`บันทึกการแก้ไขเป็นฉบับร่างเรียบร้อยแล้ว`);
      }
    }
    setCurrentView('list');
  };

  // Handle Delete
  const handleConfirmDelete = () => {
    if (!deleteModalNews) return;
    setNewsList(newsList.filter((n) => n.id !== deleteModalNews.id));
    showToast(`ลบข่าว "${deleteModalNews.title}" เรียบร้อยแล้ว`);
    setDeleteModalNews(null);
  };

  // Helper date formatter
  function formatThaiDate(isoDateStr) {
    if (!isoDateStr) return '5 ม.ค. 2569';
    try {
      const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
      const [y, m, d] = isoDateStr.split('-');
      const thaiYear = parseInt(y, 10) + 543;
      const monthName = months[parseInt(m, 10) - 1];
      return `${parseInt(d, 10)} ${monthName} ${thaiYear}`;
    } catch {
      return '5 ม.ค. 2569';
    }
  }

  // Handle Cover Image upload change
  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setFormData({
        ...formData,
        image: url,
        imageName: file.name,
        imageSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
      });
      showToast(`อัปโหลดรูปภาพ ${file.name} สำเร็จ`);
    }
  };

  // Copy shareable link
  const handleCopyLink = (item) => {
    navigator.clipboard?.writeText(`https://tbl-reg.co.th/announcement/${item.newsId || item.id}`);
    showToast(`คัดลอกลิงก์ข่าว "${item.title}" แล้ว`);
  };

  /* =========================================================================
     VIEW 2 & 3: FORM VIEW (เพิ่มข่าวใหม่ / แก้ไขข่าว)
     ========================================================================= */
  if (currentView === 'create' || currentView === 'edit') {
    const isEdit = currentView === 'edit';
    return (
      <div className="space-y-4 font-sarabun text-[18px] text-slate-800 pb-12 animate-in fade-in duration-150">
        {/* Navigation Breadcrumb */}
        <button
          type="button"
          onClick={() => setCurrentView('list')}
          className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-[18px] font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>กลับไปหน้าสตูดิโอจัดการข่าวสาร</span>
        </button>

        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-[28px] font-bold text-slate-900 tracking-tight leading-tight">
                {isEdit ? 'แก้ไขเนื้อหาข่าวสาร' : 'สร้างข่าวสารและประชาสัมพันธ์ใหม่'}
              </h1>
              <span className="px-2.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 text-[15px] font-mono font-medium">
                ID: {formData.newsId || 'NEWS-2569-042'}
              </span>
            </div>
            <p className="text-[18px] text-slate-500 mt-1">
              {isEdit
                ? 'ปรับปรุงเนื้อหาข่าว จัดรูปแบบรายละเอียด และตั้งเวลาการมองเห็นสำหรับพนักงาน'
                : 'สร้างสรรค์บทความ ข่าวอบรม และประกาศสำคัญเพื่อสื่อสารกับบุคลากร TBL ทั่วประเทศ'}
            </p>
          </div>

          {/* Quick Preview Button */}
          <button
            type="button"
            onClick={() => setPreviewNews({ ...formData, subtitle: 'ตัวอย่างก่อนเผยแพร่' })}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 text-[17px] font-semibold transition-all shadow-2xs cursor-pointer self-start sm:self-auto"
          >
            <Eye className="w-4.5 h-4.5 text-blue-600" />
            <span>ดูตัวอย่างเสมือนจริง</span>
          </button>
        </div>

        {/* 2-Column Form Layout: Left Column (Article Inputs) & Right Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* =====================================================================
              LEFT COLUMN: Main Article Inputs & Rich Text Editor
              ===================================================================== */}
          <div className="lg:col-span-8 space-y-4.5">
            {/* CARD 1: Basic Information */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5.5 shadow-2xs space-y-4">
              {/* Row 1: หมวดหมู่ข่าว & กลุ่มเป้าหมายผู้อ่าน */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[18px] font-bold text-slate-800 mb-1">
                    หมวดหมู่ข่าว <span className="text-rose-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] text-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors cursor-pointer shadow-2xs h-[46px]"
                  >
                    <option value="ข่าวอบรม">ข่าวอบรม (Training)</option>
                    <option value="พัฒนาบุคลากร">พัฒนาบุคลากร (HR Development)</option>
                    <option value="ประชาสัมพันธ์">ประชาสัมพันธ์ (Public Relations)</option>
                    <option value="ข่าวสารองค์กร">ข่าวสารองค์กร (Corporate News)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[18px] font-bold text-slate-800 mb-1">
                    กลุ่มเป้าหมายผู้อ่าน
                  </label>
                  <select
                    value={formData.targetGroup}
                    onChange={(e) => setFormData({ ...formData, targetGroup: e.target.value })}
                    className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] text-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors cursor-pointer shadow-2xs h-[46px]"
                  >
                    <option value="พนักงานทุกคนในเครือ TBL">พนักงานทุกคนในเครือ TBL</option>
                    <option value="หัวหน้างานและผู้จัดการทุกแผนก">หัวหน้างานและผู้จัดการทุกแผนก</option>
                    <option value="ฝ่ายปฏิบัติการและคลังสินค้า">ฝ่ายปฏิบัติการและคลังสินค้า</option>
                    <option value="พนักงานบรรจุใหม่ (Onboarding)">พนักงานบรรจุใหม่ (Onboarding)</option>
                  </select>
                </div>
              </div>

              {/* Row 2: หัวข้อข่าว */}
              <div>
                <label className="block text-[18px] font-bold text-slate-800 mb-1">
                  หัวข้อข่าว <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="เช่น เปิดลงทะเบียนอบรม ความปลอดภัยในการทำงาน..."
                  className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[19px] font-semibold text-slate-900 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs"
                />
              </div>

              {/* Row 3: บทคัดย่อ (Summary) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[18px] font-bold text-slate-800">
                    ข้อความเกริ่นนำ / บทคัดย่อ (Excerpt)
                  </label>
                  <span className="text-[15px] text-slate-400">
                    แสดงในการ์ดหน้าแรกและการแจ้งเตือน
                  </span>
                </div>
                <textarea
                  rows={2}
                  value={formData.summary}
                  onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                  placeholder="เขียนสรุปสั้น ๆ 1-2 ประโยค เพื่อดึงดูดความสนใจของผู้อ่าน..."
                  className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] text-slate-800 px-4 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs leading-relaxed"
                />
              </div>
            </div>

            {/* CARD 2: Rich Text Editor (เนื้อหาข่าวแบบละเอียด) */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5.5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <label className="block text-[18px] font-bold text-slate-800">
                  เนื้อหาข่าวฉบับเต็ม (Article Body) <span className="text-rose-500">*</span>
                </label>
                <div className="flex items-center gap-2 text-[15px] text-slate-400">
                  <span>ประมาณ {formData.content ? Math.ceil(formData.content.length / 300) : 1} นาทีอ่าน</span>
                  <span>•</span>
                  <span>{formData.content.length} ตัวอักษร</span>
                </div>
              </div>

              {/* Formatting Toolbar */}
              <div className="flex flex-wrap items-center gap-1.5 p-2 rounded-xl bg-slate-50 border border-slate-200/90 text-slate-700">
                <button
                  type="button"
                  onClick={() => setIsBold(!isBold)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    isBold ? 'bg-blue-100 text-blue-700 font-bold' : 'hover:bg-slate-200 text-slate-600'
                  }`}
                  title="ตัวหนา (Ctrl+B)"
                >
                  <Bold className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsItalic(!isItalic)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    isItalic ? 'bg-blue-100 text-blue-700 font-bold' : 'hover:bg-slate-200 text-slate-600'
                  }`}
                  title="ตัวเอียง (Ctrl+I)"
                >
                  <Italic className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsUnderline(!isUnderline)}
                  className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                    isUnderline ? 'bg-blue-100 text-blue-700 font-bold' : 'hover:bg-slate-200 text-slate-600'
                  }`}
                  title="ขีดเส้นใต้ (Ctrl+U)"
                >
                  <Underline className="w-4.5 h-4.5" />
                </button>

                <div className="h-5 w-px bg-slate-300 mx-1" />

                <button
                  type="button"
                  onClick={() => showToast('แทรกรายการแบบจุด')}
                  className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                  title="รายการแบบจุด"
                >
                  <List className="w-4.5 h-4.5" />
                </button>
                <button
                  type="button"
                  onClick={() => showToast('แทรกรายการแบบตัวเลข')}
                  className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                  title="รายการแบบตัวเลข"
                >
                  <ListOrdered className="w-4.5 h-4.5" />
                </button>

                <div className="h-5 w-px bg-slate-300 mx-1" />

                <select
                  value={headingStyle}
                  onChange={(e) => setHeadingStyle(e.target.value)}
                  className="bg-white text-[16px] text-slate-700 px-3 py-1 rounded-lg border border-slate-200 cursor-pointer h-8"
                >
                  <option value="ย่อหน้าปกติ">ย่อหน้าปกติ (Paragraph)</option>
                  <option value="หัวข้อย่อย (H2)">หัวข้อย่อย (Heading 2)</option>
                  <option value="หัวข้อส่วน (H3)">หัวข้อส่วน (Heading 3)</option>
                  <option value="กล่องข้อความเด่น">กล่องข้อความเด่น (Callout)</option>
                </select>

                <div className="h-5 w-px bg-slate-300 mx-1" />

                <button
                  type="button"
                  onClick={() => showToast('เพิ่มลิงก์เชื่อมโยง')}
                  className="w-9 h-9 rounded-lg flex items-center justify-center hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
                  title="แทรกลิงก์"
                >
                  <Link2 className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Textarea for Body */}
              <textarea
                rows={9}
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                placeholder="พิมพ์เนื้อหาข่าวสาร รายละเอียดกำหนดการ เงื่อนไข และข้อมูลติดต่ออย่างครบถ้วน..."
                className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white text-[18px] text-slate-800 p-4 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs leading-relaxed resize-y"
              />
            </div>
          </div>

          {/* =====================================================================
              RIGHT SIDEBAR: Publishing Settings & Cover Image
              ===================================================================== */}
          <div className="lg:col-span-4 space-y-4.5">
            {/* SIDEBAR CARD 1: Cover Image Upload */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-3.5">
              <div className="flex items-center justify-between">
                <label className="block text-[18px] font-bold text-slate-800">
                  รูปภาพหน้าปก (Cover Image)
                </label>
                <span className="text-[14px] text-slate-400">อัตราส่วน 16:9</span>
              </div>

              {/* Cover Preview Container */}
              <div className="relative group rounded-xl overflow-hidden border border-slate-200 bg-slate-50 aspect-video shadow-2xs">
                <img
                  src={formData.image || warehouseBannerImg}
                  alt="Cover Preview"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <label className="px-3.5 py-1.5 rounded-lg bg-white/95 text-slate-800 text-[16px] font-bold cursor-pointer hover:bg-white transition-colors shadow-xs">
                    เปลี่ยนรูปภาพ
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageFileChange}
                      className="hidden"
                    />
                  </label>
                </div>
              </div>

              <div className="flex items-center justify-between text-[14px] text-slate-500 px-1">
                <span className="truncate max-w-[180px]">{formData.imageName || 'cover-photo.jpg'}</span>
                <span>{formData.imageSize || '1.2 MB'}</span>
              </div>
            </div>

            {/* SIDEBAR CARD 2: Publishing & Schedule Settings */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-2xs space-y-4">
              <h3 className="text-[18px] font-bold text-slate-900 border-b border-slate-100 pb-2.5">
                การตั้งค่าการเผยแพร่ (Publishing)
              </h3>

              {/* Radio Group for Status */}
              <div className="space-y-2.5">
                {/* 1. เผยแพร่ทันที */}
                <label className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  formData.status === 'published'
                    ? 'bg-blue-50/50 border-blue-400 shadow-2xs'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}>
                  <input
                    type="radio"
                    name="status"
                    checked={formData.status === 'published'}
                    onChange={() => setFormData({ ...formData, status: 'published' })}
                    className="mt-1 w-4.5 h-4.5 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <span className="block text-[17px] font-bold text-slate-900 leading-tight">
                      เผยแพร่ทันที (Publish Now)
                    </span>
                    <span className="block text-[15px] text-slate-500 mt-0.5 leading-snug">
                      แสดงผลบนหน้าจอ TBL Announcement และแอปพลิเคชันพนักงานทันที
                    </span>
                  </div>
                </label>

                {/* 2. ตั้งเวลาเผยแพร่ */}
                <label className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  formData.status === 'scheduled'
                    ? 'bg-blue-50/50 border-blue-400 shadow-2xs'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}>
                  <input
                    type="radio"
                    name="status"
                    checked={formData.status === 'scheduled'}
                    onChange={() => setFormData({ ...formData, status: 'scheduled' })}
                    className="mt-1 w-4.5 h-4.5 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <span className="block text-[17px] font-bold text-slate-900 leading-tight">
                      ตั้งเวลาเผยแพร่อัตโนมัติ (Schedule)
                    </span>
                    <span className="block text-[15px] text-slate-500 mt-0.5 leading-snug">
                      กำหนดวันและเวลาที่ระบบจะปล่อยข่าวสู่ผู้ใช้งาน
                    </span>
                  </div>
                </label>

                {/* 3. ฉบับร่าง */}
                <label className={`flex items-start gap-3 p-3 rounded-xl border transition-all cursor-pointer ${
                  formData.status === 'draft'
                    ? 'bg-blue-50/50 border-blue-400 shadow-2xs'
                    : 'bg-white border-slate-200 hover:bg-slate-50'
                }`}>
                  <input
                    type="radio"
                    name="status"
                    checked={formData.status === 'draft'}
                    onChange={() => setFormData({ ...formData, status: 'draft' })}
                    className="mt-1 w-4.5 h-4.5 text-blue-600 focus:ring-blue-500"
                  />
                  <div>
                    <span className="block text-[17px] font-bold text-slate-900 leading-tight">
                      บันทึกเป็นฉบับร่าง (Save Draft)
                    </span>
                    <span className="block text-[15px] text-slate-500 mt-0.5 leading-snug">
                      ยังไม่แสดงผลสำหรับพนักงาน เก็บไว้แก้ไขต่อภายหลัง
                    </span>
                  </div>
                </label>
              </div>

              {/* Schedule Date & Time Selectors */}
              {formData.status === 'scheduled' && (
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3 animate-in fade-in duration-150">
                  {/* Date Selector with Popover Calendar */}
                  <div className="relative" ref={dateInputContainerRef}>
                    <label className="block text-[16px] font-bold text-slate-700 mb-1">
                      วันที่เผยแพร่ (วว/ดด/ปปปป)
                    </label>
                    <div
                      onClick={() => setShowDatePicker(!showDatePicker)}
                      className="flex items-center justify-between w-full bg-white text-[17px] text-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 cursor-pointer shadow-2xs hover:border-blue-400 transition-colors"
                    >
                      <span>{formData.displayDate || '08/01/2569'}</span>
                      <Calendar className="w-4.5 h-4.5 text-blue-600" />
                    </div>

                    {/* Popover Calendar */}
                    {showDatePicker && (
                      <div
                        ref={calendarRef}
                        className="absolute left-0 top-full mt-2 z-50 bg-white rounded-2xl shadow-xl border border-slate-200 p-4 w-[280px] space-y-3"
                      >
                        <div className="flex items-center justify-between">
                          <button
                            type="button"
                            onClick={handlePrevMonth}
                            className="p-1 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <span className="font-bold text-[16px] text-slate-800">
                            {THAI_MONTH_NAMES_FULL[calMonth]} {calYear + 543}
                          </span>
                          <button
                            type="button"
                            onClick={handleNextMonth}
                            className="p-1 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Calendar Grid */}
                        <div className="grid grid-cols-7 gap-1 text-center font-bold text-[14px] text-slate-400">
                          <span className="text-rose-500">อา</span>
                          <span>จ</span>
                          <span>อ</span>
                          <span>พ</span>
                          <span>พฤ</span>
                          <span>ศ</span>
                          <span className="text-blue-500">ส</span>
                        </div>
                        <div className="grid grid-cols-7 gap-1 text-center">
                          {Array.from({ length: firstDayIndex }).map((_, idx) => (
                            <span key={`blank-${idx}`} className="w-7 h-7" />
                          ))}
                          {Array.from({ length: daysInMonth }).map((_, idx) => {
                            const dayNum = idx + 1;
                            const isSelected = parsedCurrentDay === dayNum;
                            return (
                              <button
                                key={`day-${dayNum}`}
                                type="button"
                                onClick={() => handleSelectDate(dayNum)}
                                className={`w-7 h-7 mx-auto rounded-lg flex items-center justify-center text-[15px] transition-all cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#2563EB] text-white font-bold shadow-xs'
                                    : 'text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                                }`}
                              >
                                {dayNum}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Time Selector */}
                  <div>
                    <label className="block text-[16px] font-bold text-slate-700 mb-1">
                      เวลาที่ต้องการเผยแพร่
                    </label>
                    <input
                      type="time"
                      value={formData.scheduleTime || '09:00'}
                      onChange={(e) => setFormData({ ...formData, scheduleTime: e.target.value })}
                      className="w-full bg-white text-[17px] text-slate-800 px-3.5 py-2 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    />
                  </div>
                </div>
              )}

              {/* Pin & App Notification Options */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2.5 text-[17px] text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.isPinned}
                    onChange={(e) => setFormData({ ...formData, isPinned: e.target.checked })}
                    className="w-4.5 h-4.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <span className="flex items-center gap-1.5 font-medium">
                    <Star className="w-4 h-4 text-amber-500 fill-amber-400" />
                    ปักหมุดไว้บนสุดของหน้าหลัก (Pinned Spotlight)
                  </span>
                </label>

                <label className="flex items-center gap-2.5 text-[17px] text-slate-700 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.isNotifyApp}
                    onChange={(e) => setFormData({ ...formData, isNotifyApp: e.target.checked })}
                    className="w-4.5 h-4.5 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
                  />
                  <span className="flex items-center gap-1.5 font-medium">
                    <Bell className="w-4 h-4 text-blue-600" />
                    ส่งการแจ้งเตือนแบบพุชไปยังแอปพลิเคชันพนักงาน
                  </span>
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM ACTION BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-200">
          <div className="text-[17px] text-slate-500">
            ระบบจะตรวจสอบรูปภาพและเนื้อหาให้เหมาะสมกับการแสดงผลบนมือถือโดยอัตโนมัติ
          </div>

          <div className="flex items-center gap-2.5 self-end sm:self-auto">
            {/* Cancel Button */}
            <button
              type="button"
              onClick={() => setCurrentView('list')}
              className="px-5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-[17px] font-medium transition-colors cursor-pointer h-[44px]"
            >
              ยกเลิก
            </button>

            {/* Save Draft Button */}
            <button
              type="button"
              onClick={handleSaveAsDraft}
              className="flex items-center gap-2 px-5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-[17px] font-semibold transition-colors cursor-pointer shadow-2xs h-[44px]"
            >
              <Save className="w-4.5 h-4.5 text-slate-600" />
              <span>บันทึกฉบับร่าง</span>
            </button>

            {/* Save / Schedule / Publish Button */}
            <button
              type="button"
              onClick={handleSaveEdit}
              className="flex items-center gap-2 px-6 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-[17px] font-semibold shadow-xs hover:shadow transition-all cursor-pointer h-[44px]"
            >
              {formData.status === 'scheduled' ? (
                <>
                  <Clock className="w-5 h-5" />
                  <span>บันทึกการตั้งเวลา</span>
                </>
              ) : formData.status === 'published' ? (
                <>
                  <Check className="w-5 h-5" />
                  <span>เผยแพร่ข่าวสู่ระบบ</span>
                </>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  <span>บันทึกฉบับร่าง</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    );
  }

  /* =========================================================================
     VIEW 1: LIST VIEW (สตูดิโอจัดการข่าวสารหน้าหลัก)
     ========================================================================= */
  return (
    <div className="space-y-6 font-sarabun text-[18px] text-slate-800 pb-12">
      {/* 1. TOP HEADER STUDIO BANNER */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-gradient-to-r from-[#0F2744] via-[#16365C] to-[#1E4B82] rounded-3xl p-6 text-white shadow-[0_8px_30px_rgba(15,39,68,0.25)] border border-white/10 relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-blue-500/10 blur-2xl pointer-events-none" />
        <div className="absolute right-40 top-0 w-40 h-40 rounded-full bg-sky-400/10 blur-xl pointer-events-none" />

        <div className="relative z-10 space-y-1.5 max-w-2xl">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-blue-500/20 text-sky-200 border border-blue-400/30 text-[15px] font-medium tracking-wide">
              <Sparkles className="w-4 h-4 text-sky-300" />
              TBL News 
            </span>
            <span className="inline-flex items-center gap-1.5 text-[15px] text-emerald-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              พร้อมเผยแพร่แบบเรียลไทม์
            </span>
          </div>

          <h1 className="text-[30px] font-bold text-white tracking-tight leading-tight">
            จัดการข่าวสารและประกาศองค์กร
          </h1>
          <p className="text-[18px] text-sky-100/90 leading-relaxed">
            สร้างสรรค์เนื้อหา จัดตารางเวลาเผยแพร่ 
          </p>
        </div>

        {/* Header Actions */}
        <div className="relative z-10 flex items-center gap-3 shrink-0 self-start md:self-center">
          {/* Live Portal Shortcut Button */}
          <button
            type="button"
            onClick={() => setPreviewNews(newsList[0])}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-[17px] border border-white/20 backdrop-blur-sm transition-all cursor-pointer shadow-xs"
            title="ดูตัวอย่างมุมมองพนักงาน"
          >
            <ExternalLink className="w-4.5 h-4.5 text-sky-200" />
            <span>ดูหน้าประกาศจริง</span>
          </button>

          {/* Primary Create Button */}
          <button
            type="button"
            onClick={handleOpenCreate}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 hover:from-blue-500 hover:to-sky-400 text-white font-bold text-[18px] shadow-[0_4px_16px_rgba(37,99,235,0.4)] hover:shadow-[0_6px_20px_rgba(37,99,235,0.5)] transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
          >
            <Plus className="w-5 h-5 stroke-[2.5]" />
            <span>เขียนข่าวใหม่</span>
          </button>
        </div>
      </div>

                  {/* 2. STAT METRIC CARDS (Compact & Modern Visual Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {/* Card 1: ข่าวทั้งหมด */}
        <div
          onClick={() => { setStatusFilter('all'); setCategoryFilter('all'); }}
          className={`group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-md ${
            statusFilter === 'all' && categoryFilter === 'all'
              ? 'border-blue-500 ring-2 ring-blue-500/20 shadow-xs'
              : 'border-slate-200/90 hover:border-blue-300 shadow-2xs'
          }`}
        >
          {/* Top Accent Gradient Bar */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-600 via-sky-500 to-blue-400" />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[16px] font-bold text-slate-600 truncate">ข่าวสารทั้งหมด</span>
            <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-blue-600 to-sky-500 text-white shadow-xs shadow-blue-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <Newspaper className="w-4.5 h-4.5" />
            </div>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                {totalCount}
              </span>
              <span className="text-[14px] text-slate-400 font-medium">ฉบับ</span>
            </div>
            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-md text-[13px] font-bold bg-blue-50 text-blue-700 border border-blue-200/70">
              +2 เดือนนี้
            </span>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px] text-slate-400">
            <span>4 หมวดหมู่ในระบบ</span>
            {statusFilter === 'all' && categoryFilter === 'all' ? (
              <span className="text-blue-600 font-bold">✓ กรองอยู่</span>
            ) : (
              <span className="text-slate-400 group-hover:text-blue-600 transition-colors">คลิกดูทั้งหมด</span>
            )}
          </div>
        </div>

        {/* Card 2: เผยแพร่ออนไลน์ */}
        <div
          onClick={() => { setStatusFilter('published'); setCategoryFilter('all'); }}
          className={`group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-md ${
            statusFilter === 'published'
              ? 'border-emerald-500 ring-2 ring-emerald-500/20 shadow-xs'
              : 'border-slate-200/90 hover:border-emerald-300 shadow-2xs'
          }`}
        >
          {/* Top Accent Gradient Bar */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400" />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[16px] font-bold text-slate-600 truncate">เผยแพร่ออนไลน์</span>
            <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-emerald-600 to-teal-500 text-white shadow-xs shadow-emerald-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <CheckCircle2 className="w-4.5 h-4.5" />
            </div>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                {publishedCount}
              </span>
              <span className="text-[14px] text-slate-400 font-medium">เรื่อง</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[13px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/70">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              สดบนระบบ
            </span>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px] text-slate-400">
            <span>เข้าถึงพนักงาน 1,248 คน</span>
            {statusFilter === 'published' ? (
              <span className="text-emerald-700 font-bold">✓ กรองอยู่</span>
            ) : (
              <span className="text-emerald-600 font-medium">67% ออนไลน์</span>
            )}
          </div>
        </div>

        {/* Card 3: ตั้งเวลาอัตโนมัติ */}
        <div
          onClick={() => { setStatusFilter('scheduled'); setCategoryFilter('all'); }}
          className={`group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between hover:-translate-y-1 hover:shadow-md ${
            statusFilter === 'scheduled'
              ? 'border-indigo-500 ring-2 ring-indigo-500/20 shadow-xs'
              : 'border-slate-200/90 hover:border-indigo-300 shadow-2xs'
          }`}
        >
          {/* Top Accent Gradient Bar */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-indigo-600 via-violet-500 to-indigo-400" />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[16px] font-bold text-slate-600 truncate">ตั้งเวลาอัตโนมัติ</span>
            <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-indigo-600 to-violet-500 text-white shadow-xs shadow-indigo-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <Clock className="w-4.5 h-4.5" />
            </div>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                {scheduledCount}
              </span>
              <span className="text-[14px] text-slate-400 font-medium">รายการ</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[13px] font-bold bg-indigo-50 text-indigo-700 border border-indigo-200/70">
              <Sparkles className="w-3 h-3 text-indigo-600" />
              รอปล่อย
            </span>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px] text-slate-400">
            <span>ฉบับถัดไป: 8 ม.ค. (09:00)</span>
            {statusFilter === 'scheduled' ? (
              <span className="text-indigo-700 font-bold">✓ กรองอยู่</span>
            ) : (
              <span className="text-indigo-600 font-medium">อีก 3 วัน</span>
            )}
          </div>
        </div>

        {/* Card 4: ยอดการเข้าชมสะสม */}
        <div
          onClick={() => { setSortBy('popular'); showToast('เรียงตามยอดเข้าชมสูงสุด'); }}
          className="group relative p-3.5 sm:p-4 rounded-xl sm:rounded-2xl bg-white border border-slate-200/90 hover:border-amber-300 transition-all duration-200 cursor-pointer overflow-hidden flex flex-col justify-between shadow-2xs hover:-translate-y-1 hover:shadow-md"
        >
          {/* Top Accent Gradient Bar */}
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500 via-orange-500 to-amber-400" />

          <div className="flex items-center justify-between gap-2">
            <span className="text-[16px] font-bold text-slate-600 truncate">ยอดการเข้าชมรวม</span>
            <div className="w-8.5 h-8.5 rounded-lg bg-gradient-to-tr from-amber-500 to-orange-500 text-white shadow-xs shadow-amber-500/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              <TrendingUp className="w-4.5 h-4.5" />
            </div>
          </div>

          <div className="mt-1.5 flex items-baseline justify-between gap-2">
            <div className="flex items-baseline gap-1">
              <span className="text-[28px] sm:text-[30px] font-bold text-slate-900 leading-none font-mono tracking-tight">
                {totalViews.toLocaleString()}
              </span>
              <span className="text-[14px] text-slate-400 font-medium">วิว</span>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[13px] font-bold bg-amber-50 text-amber-800 border border-amber-200/70">
              🔥 94% อ่านจบ
            </span>
          </div>

          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-[13px] text-slate-400">
            <span>ความสนใจสูงมาก</span>
            {sortBy === 'popular' ? (
              <span className="text-amber-800 font-bold">✓ ยอดนิยม</span>
            ) : (
              <span className="text-amber-600 font-medium group-hover:underline">คลิกจัดอันดับ</span>
            )}
          </div>
        </div>
      </div>

      {/* 3. FILTER CONTROLS & VIEW SWITCHER TOOLBAR */}

      <div className="bg-white rounded-2xl border border-slate-200/90 p-4.5 shadow-2xs space-y-3.5">
        {/* Row 1: Category Chips & View Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          {/* Category Chips Bar */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0 scrollbar-none">
            <button
              type="button"
              onClick={() => setCategoryFilter('all')}
              className={`px-3.5 py-1.5 rounded-xl font-bold text-[17px] whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === 'all'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              ทั้งหมด ({countAll})
            </button>

            <button
              type="button"
              onClick={() => setCategoryFilter('pinned')}
              className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold text-[17px] whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === 'pinned'
                  ? 'bg-amber-500 text-white shadow-2xs'
                  : 'bg-amber-50 text-amber-700 hover:bg-amber-100'
              }`}
            >
              <Star className="w-4 h-4 fill-current" />
              <span>ปักหมุด ({countPinned})</span>
            </button>

            <button
              type="button"
              onClick={() => setCategoryFilter('ข่าวอบรม')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[17px] whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === 'ข่าวอบรม'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              ข่าวอบรม ({countTraining})
            </button>

            <button
              type="button"
              onClick={() => setCategoryFilter('พัฒนาบุคลากร')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[17px] whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === 'พัฒนาบุคลากร'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              พัฒนาบุคลากร ({countHR})
            </button>

            <button
              type="button"
              onClick={() => setCategoryFilter('ประชาสัมพันธ์')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[17px] whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === 'ประชาสัมพันธ์'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              ประชาสัมพันธ์ ({countPR})
            </button>

            <button
              type="button"
              onClick={() => setCategoryFilter('ข่าวสารองค์กร')}
              className={`px-3 py-1.5 rounded-xl font-bold text-[17px] whitespace-nowrap transition-all cursor-pointer ${
                categoryFilter === 'ข่าวสารองค์กร'
                  ? 'bg-blue-600 text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              ข่าวสารองค์กร ({countOrg})
            </button>
          </div>

          {/* View Mode Switcher (Grid / Table) */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl shrink-0 self-end lg:self-auto border border-slate-200/80">
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[16px] font-bold transition-all cursor-pointer ${
                viewMode === 'grid'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="มุมมองการ์ดบทความ (Magazine Grid)"
            >
              <LayoutGrid className="w-4 h-4" />
              <span>การ์ดข่าว</span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[16px] font-bold transition-all cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-white text-blue-600 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              title="มุมมองตารางรายการ (Data Table)"
            >
              <Table className="w-4 h-4" />
              <span>ตารางข้อมูล</span>
            </button>
          </div>
        </div>

        {/* Row 2: Search Bar, Status Filter, and Sort By */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-1">
          {/* Search Input */}
          <div className="sm:col-span-6 relative">
            <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อข่าวสาร, หมวดหมู่, หรือเนื้อหา..."
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border border-slate-200 rounded-xl pl-10.5 pr-8 py-2 text-[18px] text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs h-[44px]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Status Filter */}
          <div className="sm:col-span-3">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-[18px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs cursor-pointer h-[44px]"
            >
              <option value="all">ทุกสถานะการเผยแพร่</option>
              <option value="published">เผยแพร่ออนไลน์แล้ว</option>
              <option value="scheduled">ตั้งเวลาเผยแพร่</option>
              <option value="draft">ฉบับร่าง (ยังไม่เผยแพร่)</option>
            </select>
          </div>

          {/* Sort By */}
          <div className="sm:col-span-3">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full bg-[#F8FAFC] hover:bg-white focus:bg-white border border-slate-200 rounded-xl px-3.5 py-2 text-[18px] text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-colors shadow-2xs cursor-pointer h-[44px]"
            >
              <option value="newest">เรียงตาม: วันที่ล่าสุด</option>
              <option value="popular">เรียงตาม: ยอดเข้าชมสูงสุด</option>
              <option value="title">เรียงตาม: ชื่อหัวข้อ (ก-ฮ)</option>
            </select>
          </div>
        </div>
      </div>

      {/* 5. NEWS CONTENT (GRID VIEW or TABLE VIEW) */}
      {viewMode === 'grid' ? (
        /* ===================================================================
           VIEW MODE A: MAGAZINE VISUAL CARDS GRID
           =================================================================== */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNews.length > 0 ? (
            filteredNews.map((item) => {
              const isPublished = item.status === 'published';
              const isScheduled = item.status === 'scheduled';
              return (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden group hover:-translate-y-1"
                >
                  {/* Card Cover Image Header */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Gradient Overlay for contrast */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-80" />

                    {/* Top Left: Category Badge */}
                    <div className="absolute top-3 left-3">
                      <span className="px-3 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-slate-900 font-bold text-[15px] shadow-sm">
                        {item.category}
                      </span>
                    </div>

                    {/* Top Right: Pin Toggle Button */}
                    <div className="absolute top-3 right-3">
                      <button
                        type="button"
                        onClick={(e) => handleTogglePin(e, item)}
                        className={`w-8 h-8 rounded-lg flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer shadow-sm ${
                          item.isPinned
                            ? 'bg-amber-400 text-slate-950 scale-105'
                            : 'bg-white/80 hover:bg-white text-slate-600'
                        }`}
                        title={item.isPinned ? 'คลิกเพื่อยกเลิกการปักหมุด' : 'คลิกเพื่อปักหมุดข่าวนี้'}
                      >
                        <Star className={`w-4 h-4 ${item.isPinned ? 'fill-slate-950' : ''}`} />
                      </button>
                    </div>

                    {/* Bottom Floating Stats & Status */}
                    <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-[15px]">
                      {/* Status Pill */}
                      {isPublished ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/90 text-white font-medium text-[14px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          เผยแพร่แล้ว
                        </span>
                      ) : isScheduled ? (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-blue-600/90 text-white font-medium text-[14px]">
                          <Clock className="w-3.5 h-3.5" />
                          {item.displayDate}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/90 text-white font-medium text-[14px]">
                          <span className="w-1.5 h-1.5 rounded-full bg-white" />
                          ฉบับร่าง
                        </span>
                      )}

                      {/* Views & Read Time */}
                      <span className="flex items-center gap-1 text-slate-100 font-medium text-[14px]">
                        <Eye className="w-3.5 h-3.5 text-sky-200" />
                        {item.views ? item.views.toLocaleString() : '0'} วิว
                      </span>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                    <div className="space-y-2">
                      <div className="text-[15px] text-slate-400 flex items-center justify-between">
                        <span>{item.date}</span>
                        <span>{item.readTime || '3 นาทีอ่าน'}</span>
                      </div>

                      <h3
                        onClick={() => setPreviewNews(item)}
                        className="text-[20px] font-bold text-slate-900 group-hover:text-blue-600 transition-colors leading-snug cursor-pointer line-clamp-2"
                        title={item.title}
                      >
                        {item.title}
                      </h3>

                      <p className="text-[17px] text-slate-500 leading-relaxed line-clamp-2">
                        {item.summary}
                      </p>
                    </div>

                    {/* Author & Actions Footer */}
                    <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-[13px] shrink-0">
                          {item.author ? item.author.charAt(0) : 'T'}
                        </div>
                        <span className="text-[15px] text-slate-600 truncate font-medium">
                          {item.author || 'ฝ่ายพัฒนาบุคลากร'}
                        </span>
                      </div>

                      {/* Action Icon Buttons */}
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => setPreviewNews(item)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          title="ดูตัวอย่างข่าว"
                        >
                          <Eye className="w-4.5 h-4.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleOpenEdit(item)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                          title="แก้ไขเนื้อหาข่าว"
                        >
                          <Edit className="w-4.5 h-4.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteModalNews(item)}
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                          title="ลบข่าว"
                        >
                          <Trash2 className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="col-span-full py-12 text-center bg-white rounded-2xl border border-slate-200 p-8 space-y-2">
              <Newspaper className="w-12 h-12 mx-auto text-slate-300" />
              <p className="text-[20px] font-bold text-slate-700">ไม่พบข่าวสารที่ตรงกับเงื่อนไขการค้นหา</p>
              <p className="text-[17px] text-slate-400">ลองเปลี่ยนคำค้นหา หรือรีเซ็ตตัวกรองด้านบน</p>
              <button
                type="button"
                onClick={() => { setSearchQuery(''); setCategoryFilter('all'); setStatusFilter('all'); }}
                className="mt-3 px-4 py-1.5 rounded-lg bg-blue-50 text-blue-600 font-semibold text-[16px] hover:bg-blue-100 transition-colors cursor-pointer"
              >
                ล้างการค้นหาทั้งหมด
              </button>
            </div>
          )}
        </div>
      ) : (
        /* ===================================================================
           VIEW MODE B: STRUCTURED CORPORATE DATA TABLE
           =================================================================== */
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-2xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-slate-200/90 text-slate-700 text-[18px] font-bold">
                  <th className="py-3.5 px-4 w-12 text-center">หมุด</th>
                  <th className="py-3.5 px-4 min-w-[300px]">หัวข้อข่าว / รูปหน้าปก</th>
                  <th className="py-3.5 px-4 w-[160px] whitespace-nowrap">วันที่เผยแพร่</th>
                  <th className="py-3.5 px-4 w-[150px] whitespace-nowrap">หมวดหมู่</th>
                  <th className="py-3.5 px-4 text-center w-[120px] whitespace-nowrap">การเข้าชม</th>
                  <th className="py-3.5 px-4 text-center w-[140px] whitespace-nowrap">สถานะ</th>
                  <th className="py-3.5 px-4 text-center w-[130px] whitespace-nowrap">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-[18px]">
                {filteredNews.length > 0 ? (
                  filteredNews.map((item) => (
                    <tr key={item.id} className="even:bg-slate-50/30 hover:bg-[#F0F7FF]/50 transition-colors duration-150 group">
                      {/* Pin Star */}
                      <td className="py-3.5 px-4 text-center align-middle">
                        <button
                          type="button"
                          onClick={(e) => handleTogglePin(e, item)}
                          className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                            item.isPinned ? 'text-amber-500 hover:bg-amber-50' : 'text-slate-300 hover:text-amber-400 hover:bg-slate-100'
                          }`}
                          title={item.isPinned ? 'คลิกเพื่อยกเลิกการปักหมุด' : 'คลิกเพื่อปักหมุดข่าวนี้'}
                        >
                          <Star className={`w-4.5 h-4.5 ${item.isPinned ? 'fill-amber-400' : ''}`} />
                        </button>
                      </td>

                      {/* Cover & Title */}
                      <td className="py-3.5 px-4 align-middle">
                        <div className="flex items-center gap-3.5">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="w-18 h-12 rounded-lg object-cover shrink-0 border border-slate-200 shadow-2xs"
                          />
                          <div className="min-w-0">
                            <p
                              onClick={() => setPreviewNews(item)}
                              className="font-bold text-[18px] text-slate-800 leading-snug group-hover:text-blue-600 transition-colors cursor-pointer truncate max-w-[360px]"
                              title={item.title}
                            >
                              {item.title}
                            </p>
                            <p className="text-[15px] text-slate-500 mt-0.5 leading-none">
                              {item.subtitle}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Date */}
                      <td className="py-3.5 px-4 text-slate-700 text-[18px] align-middle whitespace-nowrap">
                        {item.date}
                      </td>

                      {/* Category */}
                      <td className="py-3.5 px-4 text-slate-700 text-[18px] align-middle whitespace-nowrap">
                        <span className="px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 font-medium text-[16px]">
                          {item.category}
                        </span>
                      </td>

                      {/* Views */}
                      <td className="py-3.5 px-4 text-center text-slate-700 text-[18px] align-middle whitespace-nowrap font-mono font-medium">
                        {item.views ? item.views.toLocaleString() : '0'}
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4 text-center align-middle whitespace-nowrap">
                        {item.status === 'published' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[16px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                            <span className="w-2 h-2 rounded-full bg-emerald-500" />
                            เผยแพร่แล้ว
                          </span>
                        ) : item.status === 'scheduled' ? (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[16px] font-medium bg-blue-50 text-blue-700 border border-blue-200/80">
                            <Clock className="w-4 h-4 text-blue-600" />
                            ตั้งเวลา
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[16px] font-medium bg-amber-50 text-amber-700 border border-amber-200/80">
                            <span className="w-2 h-2 rounded-full bg-amber-500" />
                            ฉบับร่าง
                          </span>
                        )}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-center align-middle whitespace-nowrap">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            type="button"
                            onClick={() => setPreviewNews(item)}
                            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                            title="ดูตัวอย่างข่าว"
                          >
                            <Eye className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleOpenEdit(item)}
                            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                            title="แก้ไขข่าว"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteModalNews(item)}
                            className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                            title="ลบข่าว"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="py-10 text-center text-slate-500">
                      <FileText className="w-9 h-9 mx-auto mb-2 text-slate-300" />
                      <p className="text-[18px] font-bold text-slate-700">ไม่พบข่าวสารที่ตรงกับเงื่อนไขการค้นหา</p>
                      <p className="text-[16px] text-slate-400 mt-0.5">ลองเปลี่ยนคำค้นหา หรือรีเซ็ตตัวกรอง</p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Table Footer */}
          <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/60 flex flex-col sm:flex-row items-center justify-between gap-2.5 text-[17px] text-slate-600">
            <div>
              แสดง 1–{filteredNews.length} จากทั้งหมด {filteredNews.length} รายการ
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[16px] text-slate-500 mr-2">หน้า 1 จาก 1</span>
              <button disabled className="px-3 py-1 rounded-md border border-slate-200 bg-white text-slate-400 text-[16px] cursor-not-allowed">
                ก่อนหน้า
              </button>
              <button className="min-w-[34px] h-8 px-2.5 rounded-md bg-[#2563EB] text-white font-semibold text-[16px] shadow-2xs">
                1
              </button>
              <button disabled className="px-3 py-1 rounded-md border border-slate-200 bg-white text-slate-400 text-[16px] cursor-not-allowed">
                ถัดไป
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: REALISTIC PORTAL PREVIEW (DESKTOP & MOBILE SIMULATOR)
          ========================================================================= */}
      {previewNews && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-150 overflow-y-auto"
          onClick={() => setPreviewNews(null)}
        >
          <div
            className={`bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden font-sarabun text-[18px] animate-in zoom-in-95 duration-150 transition-all max-h-[92vh] ${
              previewDevice === 'mobile' ? 'w-full max-w-sm' : 'w-full max-w-3xl'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Top Bar with Device Switcher */}
            <div className="px-5 py-3.5 border-b border-slate-100 bg-slate-50/90 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="font-bold text-[18px] text-slate-800">ตัวอย่างการแสดงผล</span>
                <span className="px-2 py-0.5 rounded-md bg-blue-100 text-blue-700 text-[14px] font-mono">
                  {previewNews.newsId || 'PREVIEW'}
                </span>
              </div>

              {/* Device Toggle Pills */}
              <div className="flex items-center gap-1 bg-white border border-slate-200 p-0.5 rounded-xl">
                <button
                  type="button"
                  onClick={() => setPreviewDevice('desktop')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[15px] font-bold transition-all cursor-pointer ${
                    previewDevice === 'desktop' ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Monitor className="w-4 h-4" />
                  <span>เว็บ (Desktop)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPreviewDevice('mobile')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-[15px] font-bold transition-all cursor-pointer ${
                    previewDevice === 'mobile' ? 'bg-blue-600 text-white shadow-2xs' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-4 h-4" />
                  <span>แอปมือถือ</span>
                </button>
              </div>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setPreviewNews(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-700 hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Container */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-4">
              {/* If Mobile Simulator: Wrap in a realistic mobile smartphone frame */}
              {previewDevice === 'mobile' ? (
                <div className="space-y-3.5">
                  {/* Smartphone Top Notch simulation */}
                  <div className="w-28 h-4 bg-slate-900 rounded-full mx-auto mb-2 opacity-20" />
                  
                  {/* Mobile Cover Image */}
                  <div className="rounded-2xl overflow-hidden aspect-video bg-slate-100 shadow-sm border border-slate-200">
                    <img
                      src={previewNews.image || warehouseBannerImg}
                      alt={previewNews.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold text-[14px]">
                      {previewNews.category}
                    </span>
                    <span className="text-[14px] text-slate-400">• {previewNews.date}</span>
                  </div>

                  <h2 className="text-[22px] font-bold text-slate-900 leading-snug">
                    {previewNews.title}
                  </h2>

                  {previewNews.summary && (
                    <div className="p-3 rounded-xl bg-blue-50/70 border-l-3 border-blue-600 text-[17px] text-slate-700 leading-relaxed font-medium">
                      {previewNews.summary}
                    </div>
                  )}

                  <div className="text-[17px] text-slate-700 leading-relaxed whitespace-pre-line space-y-2 pt-1 border-t border-slate-100">
                    {previewNews.content}
                  </div>
                </div>
              ) : (
                /* Desktop Web Article Experience */
                <div className="space-y-4">
                  {/* Cover Photo */}
                  <div className="w-full rounded-2xl overflow-hidden aspect-[21/9] bg-slate-100 shadow-2xs border border-slate-200">
                    <img
                      src={previewNews.image || warehouseBannerImg}
                      alt={previewNews.title}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Header Meta */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-b border-slate-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-700 font-bold text-[15px]">
                        {previewNews.category}
                      </span>
                      {previewNews.isPinned && (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-50 text-amber-800 font-bold text-[15px]">
                          <Star className="w-3.5 h-3.5 fill-amber-500" />
                          ปักหมุด
                        </span>
                      )}
                      <span className="text-[16px] text-slate-500">• {previewNews.targetGroup || 'พนักงานทุกคน'}</span>
                    </div>

                    <div className="flex items-center gap-3 text-[15px] text-slate-400">
                      <span>เผยแพร่: {previewNews.date}</span>
                      <span>•</span>
                      <span>{previewNews.readTime || '3 นาทีอ่าน'}</span>
                    </div>
                  </div>

                  {/* Article Title */}
                  <h2 className="text-[26px] font-bold text-slate-900 leading-snug">
                    {previewNews.title}
                  </h2>

                  {/* Excerpt Box */}
                  {previewNews.summary && (
                    <div className="p-4 rounded-xl bg-blue-50/60 border-l-4 border-blue-600 text-[18px] text-slate-700 leading-relaxed font-medium">
                      {previewNews.summary}
                    </div>
                  )}

                  {/* Full Body Text */}
                  <div className="text-[18px] text-slate-700 leading-relaxed whitespace-pre-line space-y-3 pt-2">
                    {previewNews.content}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-slate-100 bg-slate-50 flex items-center justify-between text-[16px] shrink-0">
              <button
                type="button"
                onClick={() => handleCopyLink(previewNews)}
                className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 font-medium cursor-pointer"
              >
                <Copy className="w-4 h-4" />
                <span>คัดลอกลิงก์ข่าว</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setPreviewNews(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[16px] font-medium transition-colors cursor-pointer"
                >
                  ปิด
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const item = previewNews;
                    setPreviewNews(null);
                    handleOpenEdit(item);
                  }}
                  className="flex items-center gap-1.5 px-4.5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-[16px] font-semibold transition-colors cursor-pointer shadow-2xs"
                >
                  <Edit className="w-4 h-4" />
                  <span>แก้ไขข่าวนี้</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODAL: DELETE CONFIRMATION
          ========================================================================= */}
      {deleteModalNews && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setDeleteModalNews(null)}
        >
          <div
            className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 p-5.5 space-y-4 animate-in zoom-in-95 duration-150 font-sarabun text-[18px] text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-13 h-13 rounded-full bg-rose-50 border border-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <Trash2 className="w-6.5 h-6.5" />
            </div>
            <div>
              <h3 className="text-[22px] font-bold text-slate-900">ยืนยันการลบข่าวสาร</h3>
              <p className="text-[17px] text-slate-500 mt-1.5 leading-relaxed">
                คุณต้องการลบข่าว <span className="font-bold text-slate-800">"{deleteModalNews.title}"</span> ใช่หรือไม่? การกระทำนี้ไม่สามารถย้อนกลับได้
              </p>
            </div>
            <div className="flex items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModalNews(null)}
                className="flex-1 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-[17px] font-medium transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="flex-1 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-[17px] font-semibold shadow-2xs hover:shadow-xs transition-all cursor-pointer"
              >
                ลบข่าว
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
/* =========================================================================
   SUB-MODULE: REGISTRATION MANAGEMENT
   ========================================================================= */
function RegistrationManagementModule({ showToast }) {
  const [requests, setRequests] = useState([
    { id: 'REG-6801', empId: 'EMP-640821', name: 'นาย สุทธิพงษ์ วิริยะสกุล', course: '002211-3 แนวคิดและทฤษฎีการบริหารท้องถิ่น', sec: 'Sec 01', date: '12 มิ.ย. 2568', status: 'approved' },
    { id: 'REG-6802', empId: 'EMP-640822', name: 'นางสาว พรพิมล จันทรเกษม', course: '002212-1 การคลังและการงบประมาณภาครัฐ', sec: 'Sec 01', date: '12 มิ.ย. 2568', status: 'approved' },
    { id: 'REG-6803', empId: 'EMP-640825', name: 'นาย ธนกฤต ศิริโรจน์', course: '002105-1 เทคโนโลยีดิจิทัลสำหรับการบริหาร', sec: 'Sec 01', date: '13 มิ.ย. 2568', status: 'pending' },
    { id: 'REG-6804', empId: 'EMP-640823', name: 'นาย วิศรุต ธรรมรักษ์', course: '002401-4 ภาวะผู้นำและการจัดการความขัดแย้ง', sec: 'Sec 02', date: '13 มิ.ย. 2568', status: 'pending' }
  ]);

  const handleApprove = (id) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status: 'approved' } : r));
    showToast(`อนุมัติคำขอลงทะเบียน ${id} เรียบร้อยแล้ว`);
  };

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[25px] font-semibold text-[#1E293B]">จัดการการลงทะเบียนเรียน</h1>
          <p className="text-[17px] text-[#64748B] mt-0.5">ตรวจสอบและอนุมัติคำขอลงทะเบียนรายวิชาของพนักงานประจำภาคเรียน</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setRequests(requests.map(r => ({ ...r, status: 'approved' })));
              showToast('อนุมัติคำขอลงทะเบียนที่ค้างทั้งหมดเรียบร้อยแล้ว');
            }}
            className="tbl-btn-primary"
          >
            <CheckCircle2 className="w-4.5 h-4.5" />
            <span>อนุมัติคำขอทั้งหมด</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        <table className="w-full text-left border-collapse text-[17.5px]">
          <thead>
            <tr className="bg-slate-50 border-b border-[#E2E8F0] text-slate-700 font-semibold text-[17px]">
              <th className="py-3.5 px-4">เลขที่คำขอ</th>
              <th className="py-3.5 px-4">รหัสพนักงาน</th>
              <th className="py-3.5 px-4">ชื่อ - นามสกุล</th>
              <th className="py-3.5 px-4">รายวิชาที่ขอลงทะเบียน</th>
              <th className="py-3.5 px-3 text-center">สถานะ</th>
              <th className="py-3.5 px-4 text-center">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {requests.map((r) => (
              <tr key={r.id} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-3.5 px-4 font-semibold text-[#2563EB] font-mono">{r.id}</td>
                <td className="py-3.5 px-4 text-[#1E293B] font-mono">{r.empId}</td>
                <td className="py-3.5 px-4 font-medium text-[#1E293B]">{r.name}</td>
                <td className="py-3.5 px-4 text-[#1E293B]">{r.course}</td>
                <td className="py-3.5 px-3 text-center">
                  {r.status === 'approved' ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[14px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                      อนุมัติแล้ว
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[14px] font-medium bg-amber-50 text-amber-800 border border-amber-200/80">
                      รอตรวจสอบ
                    </span>
                  )}
                </td>
                <td className="py-3.5 px-4 text-center">
                  {r.status === 'pending' ? (
                    <button
                      type="button"
                      onClick={() => handleApprove(r.id)}
                      className="tbl-btn-primary py-1 px-3 text-[15px]"
                    >
                      อนุมัติ
                    </button>
                  ) : (
                    <span className="text-[15px] text-[#64748B] font-medium">เรียบร้อย</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: GRADES MANAGEMENT
   ========================================================================= */
function GradesManagementModule({ showToast }) {
  const grades = [
    { empId: 'EMP-640821', name: 'นาย สุทธิพงษ์ วิริยะสกุล', course: '002211-3', midterm: 28, final: 36, total: 64, grade: 'B', status: 'passed' },
    { empId: 'EMP-640822', name: 'นางสาว พรพิมล จันทรเกษม', course: '002211-3', midterm: 38, final: 46, total: 84, grade: 'A', status: 'passed' },
    { empId: 'EMP-640823', name: 'นาย วิศรุต ธรรมรักษ์', course: '002211-3', midterm: 32, final: 40, total: 72, grade: 'B+', status: 'passed' },
    { empId: 'EMP-640824', name: 'นาง สุพัตรา เจริญวิทย์', course: '002211-3', midterm: 35, final: 45, total: 80, grade: 'A', status: 'passed' }
  ];

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[25px] font-semibold text-[#1E293B]">จัดการผลการเรียนและคะแนนสอบ</h1>
          <p className="text-[17px] text-[#64748B] mt-0.5">บันทึกคะแนนสอบ ตัดเกรด และออกใบรับรองผลการเรียนรู้</p>
        </div>
        <button
          type="button"
          onClick={() => showToast('ส่งออกตารางคะแนนผลการเรียนเป็นไฟล์ Excel สำเร็จ')}
          className="tbl-btn-secondary"
        >
          <Download className="w-4.5 h-4.5" />
          <span>ส่งออกใบตัดเกรด Excel</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        <table className="w-full text-left border-collapse text-[17.5px]">
          <thead>
            <tr className="bg-slate-50 border-b border-[#E2E8F0] text-slate-700 font-semibold text-[17px]">
              <th className="py-3.5 px-4">รหัสพนักงาน</th>
              <th className="py-3.5 px-4">ชื่อ - นามสกุล</th>
              <th className="py-3.5 px-3 text-center">กลางภาค (40)</th>
              <th className="py-3.5 px-3 text-center">ปลายภาค (60)</th>
              <th className="py-3.5 px-3 text-center">รวม (100)</th>
              <th className="py-3.5 px-3 text-center">เกรด</th>
              <th className="py-3.5 px-3 text-center">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {grades.map((g) => (
              <tr key={g.empId} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-3.5 px-4 font-semibold text-[#2563EB] font-mono">{g.empId}</td>
                <td className="py-3.5 px-4 font-medium text-[#1E293B]">{g.name}</td>
                <td className="py-3.5 px-3 text-center text-[#1E293B] font-mono">{g.midterm}</td>
                <td className="py-3.5 px-3 text-center text-[#1E293B] font-mono">{g.final}</td>
                <td className="py-3.5 px-3 text-center font-bold text-[#1E293B] font-mono">{g.total}</td>
                <td className="py-3.5 px-3 text-center font-bold text-[#2563EB] font-mono">{g.grade}</td>
                <td className="py-3.5 px-3 text-center">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[14px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                    ผ่านเกณฑ์
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: TRAINING MANAGEMENT
   ========================================================================= */
function TrainingManagementModule({ showToast }) {
  const modules = [
    { title: 'ความปลอดภัยในการปฏิบัติงานและขนส่ง (Zero Accident)', target: 'พนักงานขับขี่และฝ่ายขนส่ง', passed: '98.5%', status: 'active' },
    { title: 'การควบคุมคลังสินค้าและมาตรฐาน AS/RS & Forklift', target: 'ฝ่ายบริหารคลังสินค้า', passed: '96.2%', status: 'active' },
    { title: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) & Cyber Security', target: 'พนักงานทุกระดับ', passed: '94.0%', status: 'active' },
    { title: 'การขับขี่เชิงอนุรักษ์พลังงาน (Eco-Driving)', target: 'พนักงานขับขี่', passed: '91.8%', status: 'active' }
  ];

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div>
        <h1 className="text-[25px] font-semibold text-[#1E293B]">จัดการสถานะการอบรมองค์กร</h1>
        <p className="text-[17px] text-[#64748B] mt-0.5">ติดตามผลการฝึกอบรมหลักสูตรมาตรฐานภาคบังคับและพัฒนาวิชาชีพ TBL</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {modules.map((m, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-xs space-y-2.5">
            <div className="flex items-start justify-between gap-3">
              <h3 className="text-[18.5px] font-medium text-[#1E293B] leading-snug">{m.title}</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[14px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 shrink-0">
                {m.passed}
              </span>
            </div>
            <div className="text-[16px] text-[#64748B]">กลุ่มเป้าหมาย: {m.target}</div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => showToast(`ส่งออกรายชื่อผู้ผ่านการอบรม ${m.title}`)}
                className="tbl-btn-text"
              >
                <span>ดูรายชื่อผู้ผ่านเกณฑ์</span>
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: PROJECTS MANAGEMENT
   ========================================================================= */
function ProjectsManagementModule({ showToast }) {
  const projects = [
    { code: 'PJ-01', name: 'ระบบบริหารจัดการตารางเดินรถอัจฉริยะ (AI Route Optimization)', lead: 'นาย สุทธิพงษ์ วิริยะสกุล', progress: 100, status: 'สำเร็จแล้ว' },
    { code: 'PJ-02', name: 'ระบบเชื่อมต่อข้อมูล Telematics และ IoT Fleet Tracking', lead: 'ทีมพัฒนาระบบ IoT TBL', progress: 100, status: 'สำเร็จแล้ว' },
    { code: 'PJ-03', name: 'โครงการติดตั้งพลังงานสะอาด Solar Rooftop ศูนย์กระจายสินค้า', lead: 'ฝ่ายวิศวกรรมอาคาร', progress: 85, status: 'กำลังดำเนินการ' }
  ];

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-[25px] font-semibold text-[#1E293B]">จัดการผลงานและโครงงาน</h1>
          <p className="text-[17px] text-[#64748B] mt-0.5">ติดตามความคืบหน้าโครงงานนวัตกรรมและการพัฒนาคุณภาพงาน TBL</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
        <table className="w-full text-left border-collapse text-[17.5px]">
          <thead>
            <tr className="bg-slate-50 border-b border-[#E2E8F0] text-slate-700 font-semibold text-[17px]">
              <th className="py-3.5 px-4 w-[120px]">รหัสโครงงาน</th>
              <th className="py-3.5 px-4">ชื่อโครงงาน</th>
              <th className="py-3.5 px-4">ผู้รับผิดชอบ</th>
              <th className="py-3.5 px-4 w-[160px]">ความคืบหน้า</th>
              <th className="py-3.5 px-3 text-center w-[120px]">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {projects.map((p) => (
              <tr key={p.code} className="hover:bg-slate-50/70 transition-colors">
                <td className="py-3.5 px-4 font-semibold text-[#2563EB] font-mono">{p.code}</td>
                <td className="py-3.5 px-4 font-medium text-[#1E293B]">{p.name}</td>
                <td className="py-3.5 px-4 text-[#64748B]">{p.lead}</td>
                <td className="py-3.5 px-4">
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full bg-[#2B65B6] rounded-full" style={{ width: `${p.progress}%` }} />
                    </div>
                    <span className="text-[15px] font-bold text-[#1E293B]">{p.progress}%</span>
                  </div>
                </td>
                <td className="py-3.5 px-3 text-center">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[15px] font-medium ${p.progress === 100 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-blue-50 text-[#2B65B6] border border-blue-200'}`}>
                    {p.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: NOTIFICATIONS MODULE
   ========================================================================= */
function NotificationsModule({ showToast }) {
  const [notes] = useState([
    { id: 1, title: 'แจ้งเปิดระบบลงทะเบียนเรียน ภาคเรียนที่ 1/2568', time: '10 นาทีที่แล้ว', type: 'system' },
    { id: 2, title: 'กำหนดการส่งผลการเรียนกลางภาค ประจำปีการศึกษา 2568', time: '1 ชั่วโมงที่แล้ว', type: 'academic' },
    { id: 3, title: 'แจ้งปิดปรับปรุงเซิร์ฟเวอร์ประจำเดือน (วันเสาร์ 23:00 - 02:00 น.)', time: '1 วันที่แล้ว', type: 'maintenance' }
  ]);

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[25px] font-semibold text-[#1E293B]">การแจ้งเตือนระบบ </h1>
          <p className="text-[17px] text-[#64748B] mt-0.5">ส่งข่าวสารและการแจ้งเตือนอัตโนมัติถึงบุคลากรในระบบ</p>
        </div>
        <button
          type="button"
          onClick={() => showToast('เปิดแบบฟอร์มส่งข้อความแจ้งเตือนใหม่')}
          className="tbl-btn-primary"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>สร้างการแจ้งเตือนใหม่</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl border border-[#E2E8F0] divide-y divide-[#E2E8F0] shadow-xs">
        {notes.map(n => (
          <div key={n.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 text-[#2563EB] flex items-center justify-center font-bold shrink-0">
                <Bell className="w-4.5 h-4.5" />
              </div>
              <div>
                <div className="font-medium text-[18px] text-[#1E293B]">{n.title}</div>
                <div className="text-[15px] text-[#64748B]">{n.time}</div>
              </div>
            </div>
            <span className="text-[14px] font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full">
              เผยแพร่แล้ว
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: REPORTS MODULE
   ========================================================================= */
function ReportsModule({ showToast }) {
  const reports = [
    { title: 'รายงานสรุปการลงทะเบียนเรียนประจำภาคเรียน', format: 'Excel (.xlsx)', desc: 'รายชื่อนักศึกษา แยกตามวิชาและกลุ่มเรียน' },
    { title: 'รายงานสถิติการเข้าชั้นเรียนและเวลาสอน', format: 'Excel (.xlsx)', desc: 'บันทึกเวลาเรียนภาคปกติและภาคค่ำ' },
    { title: 'รายงานผลสัมฤทธิ์การฝึกอบรมความปลอดภัย', format: 'PDF / Excel', desc: 'ข้อมูลใบรับรองและการสอบผ่านเกณฑ์' },
    { title: 'รายงานการใช้งานห้องเรียนและห้องปฏิบัติการ', format: 'Excel (.xlsx)', desc: 'อัตราการใช้งานห้อง COLA และ IT-Lab' }
  ];

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div>
        <h1 className="text-[25px] font-semibold text-[#1E293B]">รายงานและส่งออกข้อมูล (Reports & Export)</h1>
        <p className="text-[17px] text-[#64748B] mt-0.5">ดาวน์โหลดรายงานเชิงสถิติและการวิเคราะห์ข้อมูลระบบการศึกษา TBL</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {reports.map((r, i) => (
          <div key={i} className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <h3 className="text-[18.5px] font-medium text-[#1E293B]">{r.title}</h3>
              <span className="px-2.5 py-0.5 rounded-full text-[13.5px] bg-slate-100 text-[#1E293B] font-mono">{r.format}</span>
            </div>
            <p className="text-[16px] text-[#64748B]">{r.desc}</p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => showToast(`ส่งออก ${r.title} สำเร็จ`)}
                className="tbl-btn-secondary"
              >
                <Download className="w-4 h-4 text-slate-500" />
                <span>ดาวน์โหลดรายงาน</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: USERS & PERMISSIONS MODULE
   ========================================================================= */
function UsersPermissionsModule({ showToast }) {
  const users = [
    { username: 'admin.tbl', name: 'ผู้ดูแลระบบ TBL', role: 'ผู้ดูแลระบบสูงสุด (Super Admin)', email: 'admin-reg@thaibev.com' },
    { username: 'registrar.01', name: 'นายทะเบียน 1', role: 'นายทะเบียน (Registrar)', email: 'reg01@tbl.co.th' },
    { username: 'teacher.a01', name: 'ผศ.ดร. ภาณุเดช วงศ์สว่าง', role: 'อาจารย์ผู้สอน (Instructor)', email: 'panudech.w@tbl.co.th' },
    { username: 'emp.640821', name: 'นาย สุทธิพงษ์ วิริยะสกุล', role: 'พนักงาน / ผู้เรียน (Employee)', email: 'suttipong.v@tbl.co.th' }
  ];

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div>
        <h1 className="text-[20px] font-bold text-[#1E293B]">จัดการผู้ใช้และสิทธิ์การใช้งาน (User & RBAC)</h1>
        <p className="text-[18px] text-[#64748B] mt-0.5">กำหนดสิทธิ์การเข้าถึงข้อมูลตามบทบาทหน้าที่ในระบบ TBL REG</p>
      </div>

      <div className="bg-white rounded-xl border border-[#E5EAF1] shadow-2xs overflow-hidden">
        <table className="w-full text-left border-collapse text-[18px]">
          <thead>
            <tr className="bg-[#F7F9FC] border-b border-[#E5EAF1] text-[#1E293B] font-bold">
              <th className="py-3.5 px-4">ชื่อผู้ใช้ (Username)</th>
              <th className="py-3.5 px-4">ชื่อ - นามสกุล</th>
              <th className="py-3.5 px-4">บทบาท (Role)</th>
              <th className="py-3.5 px-4">อีเมล</th>
              <th className="py-3.5 px-4 text-center">จัดการ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1]">
            {users.map((u) => (
              <tr key={u.username} className="hover:bg-slate-50/70">
                <td className="py-3.5 px-4 font-semibold text-[#2B65B6]">{u.username}</td>
                <td className="py-3.5 px-4 font-medium text-[#1E293B]">{u.name}</td>
                <td className="py-3.5 px-4 text-[#1E293B]">{u.role}</td>
                <td className="py-3.5 px-4 text-[#64748B]">{u.email}</td>
                <td className="py-3.5 px-4 text-center">
                  <button onClick={() => showToast(`แก้ไขสิทธิ์ผู้ใช้ ${u.username}`)} className="text-[16px] text-[#2B65B6] hover:underline font-semibold cursor-pointer">
                    แก้ไขสิทธิ์
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: AUDIT LOG MODULE
   ========================================================================= */
function AuditLogModule({ showToast }) {
  const logs = [
    { time: '13/11/2568 13:00 น.', user: 'admin.tbl', action: 'แก้ไขตารางสอนภาคปกติและภาคค่ำ', ip: '192.168.1.104', status: 'success' },
    { time: '13/11/2568 12:45 น.', user: 'admin.tbl', action: 'ส่งออกข้อมูลรายวิชา (Excel)', ip: '192.168.1.104', status: 'success' },
    { time: '13/11/2568 11:30 น.', user: 'emp.640821', action: 'เข้าสู่ระบบ (Login) สำเร็จ', ip: '172.16.20.15', status: 'success' },
    { time: '13/11/2568 09:15 น.', user: 'registrar.01', action: 'อนุมัติคำขอลงทะเบียน REG-6801', ip: '192.168.1.112', status: 'success' }
  ];

  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div>
        <h1 className="text-[20px] font-bold text-[#1E293B]">ประวัติการใช้งานระบบ (Security Audit Log)</h1>
        <p className="text-[18px] text-[#64748B] mt-0.5">บันทึกเหตุการณ์ความปลอดภัยและการเปลี่ยนแปลงข้อมูลสำคัญในระบบ</p>
      </div>

      <div className="bg-white rounded-xl border border-[#E5EAF1] shadow-2xs overflow-hidden">
        <table className="w-full text-left border-collapse text-[18px]">
          <thead>
            <tr className="bg-[#F7F9FC] border-b border-[#E5EAF1] text-[#1E293B] font-bold">
              <th className="py-3.5 px-4">วันและเวลา</th>
              <th className="py-3.5 px-4">ผู้ใช้งาน</th>
              <th className="py-3.5 px-4">กิจกรรมที่ทำ</th>
              <th className="py-3.5 px-4">IP Address</th>
              <th className="py-3.5 px-3 text-center">สถานะ</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E5EAF1]">
            {logs.map((l, i) => (
              <tr key={i} className="hover:bg-slate-50/70">
                <td className="py-3.5 px-4 font-mono text-[16px] text-[#64748B]">{l.time}</td>
                <td className="py-3.5 px-4 font-semibold text-[#1E293B]">{l.user}</td>
                <td className="py-3.5 px-4 text-[#1E293B]">{l.action}</td>
                <td className="py-3.5 px-4 font-mono text-[15px] text-[#64748B]">{l.ip}</td>
                <td className="py-3.5 px-3 text-center">
                  <span className="inline-flex items-center px-2 py-0.5 rounded text-[14px] font-semibold bg-emerald-50 text-emerald-700">
                    สำเร็จ
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: TERMS MODULE
   ========================================================================= */
function TermsModule({ showToast }) {
  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div>
        <h1 className="text-[20px] font-bold text-[#1E293B]">ข้อตกลงและเงื่อนไขการใช้งานระบบ (Terms & PDPA)</h1>
        <p className="text-[18px] text-[#64748B] mt-0.5">ประกาศนโยบายการคุ้มครองข้อมูลส่วนบุคคลและระเบียบการใช้งานระบบสารสนเทศ</p>
      </div>

      <div className="bg-white rounded-xl border border-[#E5EAF1] p-6 shadow-2xs space-y-4 text-[18px] leading-relaxed">
        <h3 className="text-[20px] font-bold text-[#1E293B]">1. นโยบายการคุ้มครองข้อมูลส่วนบุคคล (PDPA Consent)</h3>
        <p className="text-[#64748B]">
          บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด ให้ความสำคัญอย่างยิ่งต่อการคุ้มครองข้อมูลส่วนบุคคลของบุคลากร ข้อมูลการลงทะเบียน ประวัติการเรียนรู้ ผลการทดสอบ และประวัติการฝึกอบรมจะถูกจัดเก็บและใช้เพื่อวัตถุประสงค์ในการพัฒนาศักยภาพและบริหารงานบุคคลเท่านั้น
        </p>
        <h3 className="text-[20px] font-bold text-[#1E293B] pt-2">2. จรรยาบรรณและการเข้าถึงระบบ</h3>
        <p className="text-[#64748B]">
          ผู้ใช้งานทุกคนต้องเก็บรักษารหัสผ่านเป็นความลับ และห้ามมิให้เปิดเผยต่อบุคคลอื่น การกระทำใดๆ ภายใต้บัญชีผู้ใช้งานจะถือเป็นความรับผิดชอบของผู้ถือครองบัญชีตามระเบียบองค์กร
        </p>
        <div className="pt-3">
          <button onClick={() => showToast('บันทึกการแก้ไขข้อตกลงเรียบร้อย')} className="px-4 py-2 bg-[#2B65B6] text-white font-semibold rounded-lg">
            บันทึกการแก้ไขข้อกำหนด
          </button>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   SUB-MODULE: SETTINGS MODULE
   ========================================================================= */
function SettingsModule({ showToast }) {
  return (
    <div className="space-y-4 font-thai text-[#1E293B]">
      <div>
        <h1 className="text-[20px] font-bold text-[#1E293B]">ตั้งค่าระบบ (System Configuration)</h1>
        <p className="text-[18px] text-[#64748B] mt-0.5">กำหนดค่าพารามิเตอร์การทำงาน ปีการศึกษา และการเชื่อมต่อระบบ</p>
      </div>

      <div className="bg-white rounded-xl border border-[#E5EAF1] p-6 shadow-2xs space-y-4 text-[18px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-[18px] font-semibold text-[#1E293B] mb-1">ปีการศึกษาปัจจุบัน</label>
            <input defaultValue="2568" className="w-full p-2 border border-[#E5EAF1] rounded-lg bg-[#F7F9FC]" />
          </div>
          <div>
            <label className="block text-[18px] font-semibold text-[#1E293B] mb-1">ภาคเรียนปัจจุบัน</label>
            <input defaultValue="ภาคเรียนที่ 1 / ภาคต้น" className="w-full p-2 border border-[#E5EAF1] rounded-lg bg-[#F7F9FC]" />
          </div>
          <div>
            <label className="block text-[18px] font-semibold text-[#1E293B] mb-1">เวลาเริ่มคาบเรียนเช้า</label>
            <input defaultValue="08:30" className="w-full p-2 border border-[#E5EAF1] rounded-lg bg-[#F7F9FC]" />
          </div>
          <div>
            <label className="block text-[18px] font-semibold text-[#1E293B] mb-1">เวลาสิ้นสุดคาบเรียนค่ำ</label>
            <input defaultValue="20:30" className="w-full p-2 border border-[#E5EAF1] rounded-lg bg-[#F7F9FC]" />
          </div>
        </div>

        <div className="pt-4 border-t border-[#E5EAF1] flex justify-end">
          <button
            onClick={() => showToast('บันทึกการตั้งค่าระบบเรียบร้อยแล้ว')}
            className="px-5 py-2 rounded-lg bg-[#2B65B6] text-white font-semibold hover:bg-blue-700 cursor-pointer"
          >
            บันทึกการตั้งค่า
          </button>
        </div>
      </div>
    </div>
  );
}

