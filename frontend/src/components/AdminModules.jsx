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
  EyeOff,
  Filter,
  RotateCcw,
  Clock,
  MapPin,
  Check,
  X,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  ChevronsUpDown,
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
import AdminProjects from './AdminProjects';
import AdminNotifications from './AdminNotifications';
import AdminReports from './AdminReports';
import employeeAuthService from '../services/employeeAuthService';
import AdminUsersPermissions from './AdminUsersPermissions';
import AdminAuditLog from './AdminAuditLog';
import AdminTerms from './AdminTerms';
import AdminSettings from './AdminSettings';
import AdminRibbonHeader from './AdminRibbonHeader';
import AdminFolderCard from './AdminFolderCard';
import EmployeeProfileImageManager from './EmployeeProfileImageManager';
import employeeProfileService from '../services/employeeProfileService';

export default function AdminModules({ activeMenu, onNavigate, showToast: propShowToast, currentUser }) {
  // Toast state
  const [toastMessage, setToastMessage] = useState('');
  const showToast = propShowToast || ((msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  });

  // Modals for Floating Card interactive details
  const [selectedActivityDetail, setSelectedActivityDetail] = useState(null);
  const [selectedCourseDetail, setSelectedCourseDetail] = useState(null);

  // Activity Feed date states
  const [activityDateFilter, setActivityDateFilter] = useState('วันนี้');
  const [isActivityDateDropdownOpen, setIsActivityDateDropdownOpen] = useState(false);

  // Data for Recent Activities with full interactive details
  const ACTIVITIES_DATA = [
    {
      id: 'ACT-01',
      title: 'ลงทะเบียนหลักสูตร ความปลอดภัยในการทำงานบนที่สูง',
      user: 'ผู้ใช้งาน1',
      userAvatar: 'ผ1',
      userRole: 'เจ้าหน้าที่ฝ่ายทรัพยากรบุคคล',
      time: '5 ม.ค. 2569 09:41 น.',
      timeOnly: '09:41 น.',
      dateOnly: '5 ม.ค. 2569',
      isRecent: true,
      categoryKey: 'reg',
      categoryLabel: 'การลงทะเบียน',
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
      userAvatar: 'ผ2',
      userRole: 'ผู้จัดการฝ่ายวางแผนและพัฒนา',
      time: '5 ม.ค. 2569 09:30 น.',
      timeOnly: '09:30 น.',
      dateOnly: '5 ม.ค. 2569',
      isRecent: false,
      categoryKey: 'approve',
      categoryLabel: 'อนุมัติ',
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
      userAvatar: 'ผ3',
      userRole: 'อาจารย์ผู้สอน / วิทยากร',
      time: '5 ม.ค. 2569 09:15 น.',
      timeOnly: '09:15 น.',
      dateOnly: '5 ม.ค. 2569',
      isRecent: false,
      categoryKey: 'learn',
      categoryLabel: 'การเรียน',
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
      userAvatar: 'ผ4',
      userRole: 'เจ้าหน้าที่ทะเบียนบุคลากร',
      time: '5 ม.ค. 2569 08:45 น.',
      timeOnly: '08:45 น.',
      dateOnly: '5 ม.ค. 2569',
      isRecent: false,
      categoryKey: 'personnel',
      categoryLabel: 'บุคลากร',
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
      <div className="space-y-5 font-thai text-[18px] text-[#111827] pb-12 animate-in fade-in duration-150">
        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#0D233F] text-white text-[18px] shadow-lg border border-slate-700 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

        {/* =====================================================================
            1. TOP EXECUTIVE CANVAS: HEADER + QUICK ACTIONS + 4 BLUE GRADIENT KPI CARDS
            ===================================================================== */}
        <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
          {/* Header Row */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Ribbon-Bookmark Title Card */}
            <AdminRibbonHeader
              icon={LayoutDashboard}
              title="ภาพรวมระบบ"
              badge="ภาคเรียนที่ 2 / 2569"
            />
          </div>

          {/* 2. Four Metric Soft Pastel 3D Folder Cards (Matching Reference Mockup — 100% Original Data) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Card 1: จำนวนพนักงานทั้งหมด (Royal Indigo-Blue Gradient) */}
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
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-[#6282FA] to-[#4A68E6] text-white px-5 py-4.5 shadow-[0_6px_18px_-6px_rgba(74,104,230,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(74,104,230,0.58)] transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 select-none min-h-[186px]"
              title="คลิกเพื่อเปิดหน้าจัดการข้อมูลพนักงาน"
            >
              <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
              <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[36px] sm:text-[38px] font-bold text-white leading-none font-mono tracking-tight">
                      1,248
                    </span>
                    <span className="text-[17.5px] text-white/90 font-semibold">คน</span>
                  </div>
                  <div className="text-[19px] font-bold text-white mt-1.5 truncate">จำนวนพนักงานทั้งหมด</div>
                  <p className="text-[15.5px] text-white/80 mt-0.5 font-medium">พนักงานในระบบทั้งหมด</p>
                </div>
                <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform duration-200">
                  <Users className="w-8 h-8 stroke-[2]" />
                </div>
              </div>

              <div className="relative z-10 mt-3 pt-2.5 border-t border-white/20 flex items-center justify-between gap-2 text-[15px] text-white/90">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>อัปเดตล่าสุดวันนี้</span>
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white/20 group-hover:bg-white group-hover:text-[#4A68E6] text-white font-bold flex items-center gap-0.5 shrink-0 transition-all">
                  จัดการข้อมูล →
                </span>
              </div>
            </div>

            {/* Card 2: จำนวนวิชาและหลักสูตร (Bright Sky-Blue Gradient) */}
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
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-[#6CC7FB] to-[#47B2F5] text-white px-5 py-4.5 shadow-[0_6px_18px_-6px_rgba(71,178,245,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(71,178,245,0.58)] transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 select-none min-h-[186px]"
              title="คลิกเพื่อเปิดหน้าจัดการวิชาที่เปิดสอน / สอบ"
            >
              <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
              <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-[36px] sm:text-[38px] font-bold text-white leading-none font-mono tracking-tight">
                      48
                    </span>
                    <span className="text-[17.5px] text-white/90 font-semibold">รายการ</span>
                  </div>
                  <div className="text-[19px] font-bold text-white mt-1.5 truncate">จำนวนวิชาและหลักสูตร</div>
                  <p className="text-[15.5px] text-white/85 mt-0.5 font-semibold">30 วิชา • 18 หลักสูตร</p>
                </div>
                <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform duration-200">
                  <BookOpen className="w-8 h-8 stroke-[2]" />
                </div>
              </div>

              <div className="relative z-10 mt-3 pt-2.5 border-t border-white/25 flex items-center justify-between gap-2 text-[15px] text-white/90">
                <span className="inline-flex items-center gap-1.5 truncate">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>เปิดสอนภาคเรียนนี้</span>
                </span>
                <span className="px-3 py-0.5 rounded-full bg-white/20 group-hover:bg-white group-hover:text-[#1D74E8] text-white font-bold flex items-center gap-0.5 shrink-0 transition-all">
                  เปิดดูรายวิชา →
                </span>
              </div>
            </div>

            {/* Card 3: สถานะการเรียนรู้ (Vibrant Aqua-Cyan Gradient + Donut Chart) */}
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
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-[#25DCE0] to-[#12C4CE] text-white px-5 py-4.5 shadow-[0_6px_18px_-6px_rgba(18,196,206,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(18,196,206,0.58)] transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 select-none min-h-[186px]"
              title="คลิกเพื่อเปิดหน้าจัดการสถานะการเรียนรู้ / อบรม"
            >
              <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
              <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="text-[19px] font-bold text-white truncate">สถานะการเรียนรู้</span>
                <Award className="w-7 h-7 text-white/95 stroke-[2] shrink-0 group-hover:scale-110 transition-transform duration-200" />
              </div>

              {/* Middle Row: Donut Chart & Legend Breakdown */}
              <div className="relative z-10 flex items-center justify-between gap-2.5 my-auto py-1">
                <div className="relative w-15 h-15 shrink-0 flex items-center justify-center">
                  <svg className="w-full h-full -rotate-90" viewBox="0 0 80 80">
                    <circle cx="40" cy="40" r="28" fill="transparent" stroke="rgba(255,255,255,0.28)" strokeWidth="8" />
                    <circle
                      cx="40"
                      cy="40"
                      r="28"
                      fill="transparent"
                      stroke="#FFFFFF"
                      strokeWidth="8"
                      strokeDasharray="123.15 175.93"
                      strokeDashoffset="0"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="28"
                      fill="transparent"
                      stroke="rgba(255,255,255,0.55)"
                      strokeWidth="8"
                      strokeDasharray="13.20 175.93"
                      strokeDashoffset="-123.15"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="28"
                      fill="transparent"
                      stroke="#FDE047"
                      strokeWidth="8"
                      strokeDasharray="39.58 175.93"
                      strokeDashoffset="-136.35"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                    <span className="text-[15.5px] font-bold text-white leading-none">70%</span>
                    <span className="text-[11.5px] text-white/90 font-bold mt-0.5 leading-none">สำเร็จ</span>
                  </div>
                </div>

                <div className="flex-1 space-y-1 text-[15.5px] min-w-0 leading-tight">
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                      <span className="text-white/90 truncate">เรียนรู้สำเร็จ</span>
                    </div>
                    <span className="font-bold text-white font-mono">1,288</span>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="w-2 h-2 rounded-full bg-[#FDE047] shrink-0" />
                      <span className="text-white/90 truncate">กำลังเรียน</span>
                    </div>
                    <span className="font-bold text-white font-mono">414</span>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="w-2 h-2 rounded-full bg-white/55 shrink-0" />
                      <span className="text-white/90 truncate">ยังไม่เริ่มเรียน</span>
                    </div>
                    <span className="font-bold text-white font-mono">138</span>
                  </div>
                </div>
              </div>

              <div className="relative z-10 mt-2 pt-2.5 border-t border-white/25 flex items-center justify-between text-[15px] text-white/90">
                <span>อัตราความสำเร็จ</span>
                <span className="px-3 py-0.5 rounded-full bg-white/20 group-hover:bg-white group-hover:text-[#0E9AA7] font-bold text-white font-mono transition-all">
                  70.0%
                </span>
              </div>
            </div>

            {/* Card 4: สถานะโครงงาน (Vibrant Mint-Teal Gradient + Progress Bar) */}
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
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-[#2CD9B8] to-[#17BEA0] text-white px-5 py-4.5 shadow-[0_6px_18px_-6px_rgba(23,190,160,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(23,190,160,0.58)] transition-all duration-200 cursor-pointer flex flex-col justify-between hover:-translate-y-0.5 select-none min-h-[186px]"
              title="คลิกเพื่อเปิดหน้าจัดการผลงาน / โครงงาน"
            >
              <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
              <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

              <div className="relative z-10 flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-[32px] font-bold text-white leading-none font-mono tracking-tight">
                      100
                    </span>
                    <span className="text-[16.5px] text-white/90 font-semibold">โครงงาน</span>
                    <span className="px-2 py-0.5 rounded-full bg-white/25 text-[13.5px] font-bold text-white">
                      68% อนุมัติ
                    </span>
                  </div>
                  <div className="text-[19px] font-bold text-white mt-1 truncate">สถานะโครงงาน</div>
                </div>
                <ClipboardCheck className="w-7.5 h-7.5 text-white/95 stroke-[2] shrink-0 group-hover:scale-110 transition-transform duration-200" />
              </div>

              {/* Multi-segment Progress Bar */}
              <div className="relative z-10 w-full h-2 rounded-full bg-white/25 overflow-hidden flex my-1.5">
                <div style={{ width: '68%' }} className="bg-white h-full" title="อนุมัติแล้ว 68%" />
                <div style={{ width: '20%' }} className="bg-[#FDE047] h-full" title="รอตรวจสอบ 20%" />
                <div style={{ width: '12%' }} className="bg-[#93C5FD] h-full" title="กำลังดำเนินการ 12%" />
              </div>

              <div className="relative z-10 flex items-center justify-between text-[14px] text-white/90 gap-1 flex-nowrap whitespace-nowrap font-medium">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                  <span>อนุมัติ (68)</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#FDE047] shrink-0" />
                  <span>รอตรวจ (20)</span>
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-[#93C5FD] shrink-0" />
                  <span>ดำเนินการ (12)</span>
                </span>
              </div>

              <div className="relative z-10 mt-2 pt-2.5 border-t border-white/25 flex items-center justify-between text-[15px] text-white/90">
                <span className="truncate">อัปเดต 10 นาทีที่แล้ว</span>
                <span className="px-3 py-0.5 rounded-full bg-white/20 group-hover:bg-white group-hover:text-[#129982] text-white font-bold shrink-0 transition-all">
                  ดูโครงงาน →
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================================
            2. BOTTOM TWO COLUMNS: กิจกรรมล่าสุด (Left) & หลักสูตรที่กำลังจะเปิดอบรม (Right)
            ===================================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Left Column: กิจกรรมล่าสุด */}
          <div className="bg-white rounded-[22px] border border-[#EAECEF] p-5 sm:p-6 shadow-[0_2px_18px_rgba(15,23,42,0.04)] space-y-4">
            <div className="flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2.5">
                <h3 className="text-[25px] font-bold text-[#111827] tracking-tight">กิจกรรมล่าสุด</h3>

                {/* Date Dropdown Pill */}
                <div className="relative">
                  <button
                    type="button"
                    onClick={() => setIsActivityDateDropdownOpen(!isActivityDateDropdownOpen)}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#F4F5F7] hover:bg-[#EAECEF] text-[#374151] text-[16.5px] font-bold transition-colors cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-[#6B7280]" />
                    <span>{activityDateFilter}</span>
                    <ChevronDown className="w-4 h-4 text-[#6B7280]" />
                  </button>
                  {isActivityDateDropdownOpen && (
                    <div className="absolute left-0 mt-1.5 w-40 bg-white rounded-xl shadow-lg border border-[#EAECEF] py-1.5 z-20 text-[16.5px]">
                      {['วันนี้', 'เมื่อวาน', '7 วันล่าสุด', 'ทั้งหมด'].map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setActivityDateFilter(opt);
                            setIsActivityDateDropdownOpen(false);
                          }}
                          className={`w-full text-left px-3.5 py-1.5 hover:bg-[#F9FAFB] transition-colors cursor-pointer ${
                            activityDateFilter === opt ? 'font-bold text-[#2563EB] bg-[#EFF6FF]' : 'text-[#374151]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onNavigate) onNavigate('audit-log');
                }}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-[16.5px] font-bold transition-colors cursor-pointer"
              >
                <span>ดูทั้งหมด</span>
                <span>→</span>
              </button>
            </div>

            {/* Activity List Rows */}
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
                  className="group/act flex items-center justify-between p-3 rounded-[14px] bg-white hover:bg-[#F9FAFB] border border-transparent hover:border-[#EAECEF] hover:shadow-[0_4px_14px_rgba(15,23,42,0.04)] transition-all duration-150 cursor-pointer select-none"
                  title="คลิกเพื่อดูรายละเอียดกิจกรรม"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0 pr-2">
                    <div
                      className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/act:scale-105 ${
                        act.categoryKey === 'reg'
                          ? 'bg-[#EFF6FF] text-[#1D74E8]'
                          : act.categoryKey === 'approve'
                          ? 'bg-[#D1FAE5] text-[#059669]'
                          : act.categoryKey === 'learn'
                          ? 'bg-[#E0F2FE] text-[#0284C7]'
                          : 'bg-[#FEF3C7] text-[#D97706]'
                      }`}
                    >
                      {act.categoryKey === 'reg' ? (
                        <FileText className="w-5 h-5" />
                      ) : act.categoryKey === 'approve' ? (
                        <FileCheck className="w-5 h-5" />
                      ) : act.categoryKey === 'learn' ? (
                        <BookOpen className="w-5 h-5" />
                      ) : (
                        <Users className="w-5 h-5" />
                      )}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="text-[19px] font-bold text-[#111827] truncate leading-snug group-hover/act:text-[#2563EB] transition-colors">
                        {act.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1 flex-wrap">
                        <span
                          className={`w-6.5 h-6.5 rounded-full text-[13px] font-bold flex items-center justify-center shrink-0 ${
                            act.categoryKey === 'reg'
                              ? 'bg-[#DBEAFE] text-[#1D4ED8]'
                              : act.categoryKey === 'approve'
                              ? 'bg-[#D1FAE5] text-[#059669]'
                              : act.categoryKey === 'learn'
                              ? 'bg-[#E0F2FE] text-[#0369A1]'
                              : 'bg-[#FEF3C7] text-[#B45309]'
                          }`}
                        >
                          {act.userAvatar}
                        </span>
                        <span className="text-[16.5px] text-[#374151] font-semibold">{act.user}</span>
                        <span className="text-[#D1D5DB]">•</span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[15px] font-bold ${
                            act.categoryKey === 'reg'
                              ? 'bg-[#EFF6FF] text-[#2563EB]'
                              : act.categoryKey === 'approve'
                              ? 'bg-[#D1FAE5] text-[#059669]'
                              : act.categoryKey === 'learn'
                              ? 'bg-[#E0F2FE] text-[#0284C7]'
                              : 'bg-[#FEF3C7] text-[#D97706]'
                          }`}
                        >
                          {act.categoryLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 shrink-0 ml-2">
                    {act.isRecent && (
                      <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[14.5px] font-bold bg-[#EFF6FF] text-[#2563EB]">
                        เมื่อสักครู่
                      </span>
                    )}
                    <div className="text-right">
                      <div className="text-[16.5px] font-bold text-[#111827] leading-tight">{act.timeOnly}</div>
                      <div className="text-[14.5px] text-[#6B7280] mt-0.5">{act.dateOnly}</div>
                    </div>
                    <ChevronRight className="w-4.5 h-4.5 text-[#CBD5E1] group-hover/act:text-[#2563EB] group-hover/act:translate-x-0.5 transition-all shrink-0" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: หลักสูตรที่กำลังจะเปิดอบรม */}
          <div className="bg-white rounded-[22px] border border-[#EAECEF] p-5 sm:p-6 shadow-[0_2px_18px_rgba(15,23,42,0.04)] space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="text-[25px] font-bold text-[#111827] tracking-tight">หลักสูตรที่กำลังจะเปิดอบรม</h3>
              </div>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  if (onNavigate) onNavigate('manage-training');
                }}
                className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-[16.5px] font-bold transition-colors cursor-pointer shrink-0"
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
                  className="group/course flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 p-3.5 rounded-[16px] border border-[#EAECEF] bg-[#FAFBFD] hover:bg-white hover:border-[#93C5FD] hover:-translate-y-0.5 hover:shadow-[0_8px_22px_rgba(15,23,42,0.06)] transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] select-none"
                  title="คลิกเพื่อดูรายละเอียดหลักสูตรอบรม"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-28 h-21 sm:w-32 sm:h-24 rounded-xl object-cover shrink-0 border border-[#EAECEF] group-hover/course:brightness-95 transition-all"
                    />
                    <div className="min-w-0 flex-1 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-md bg-[#EFF6FF] text-[#1D74E8] text-[15px] font-bold font-mono">
                          {course.code}
                        </span>
                        <span
                          className={`px-3 py-0.5 rounded-full text-[15px] font-bold inline-block ${
                            course.categoryColor === 'sky'
                              ? 'bg-[#E0F2FE] text-[#0369A1]'
                              : 'bg-[#DBEAFE] text-[#1D4ED8]'
                          }`}
                        >
                          {course.category}
                        </span>
                      </div>
                      <h4 className="text-[21px] font-bold text-[#111827] leading-snug truncate group-hover/course:text-[#2563EB] transition-colors">
                        {course.title}
                      </h4>
                      <div className="text-[16.5px] text-[#4B5563] flex items-center gap-1.5 flex-wrap font-medium">
                        <Calendar className="w-4 h-4 text-[#1D74E8] shrink-0" />
                        <span>{course.date}</span>
                        <span className="text-[#D1D5DB]">•</span>
                        <span>{course.time}</span>
                      </div>
                      <div className="text-[16.5px] text-[#6B7280] flex items-center gap-1.5 truncate font-medium">
                        <MapPin className="w-4 h-4 text-[#6B7280] shrink-0" />
                        <span className="truncate">{course.room}</span>
                      </div>
                    </div>
                  </div>

                  {course.progress && (
                    <div className="sm:text-right shrink-0 sm:pl-2 flex sm:flex-col items-center sm:items-end justify-between gap-1.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#EAECEF]">
                      <div className="text-[25px] font-bold font-mono text-[#059669] leading-none">
                        {course.progress}
                      </div>
                      <div className="w-22 h-2 rounded-full bg-[#E5E7EB] overflow-hidden">
                        <div
                          style={{ width: course.progress }}
                          className="h-full rounded-full bg-gradient-to-r from-[#165EC4] to-[#10B981]"
                        />
                      </div>
                      <div className="text-[15.5px] font-semibold text-[#6B7280]">ลงทะเบียนแล้ว</div>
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
                    <span className="px-2.5 py-0.5 rounded-md font-bold font-mono text-[15px] bg-blue-50 text-blue-700 border border-blue-200">
                      {selectedActivityDetail.refId}
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[14px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      ดำเนินการสำเร็จ
                    </span>
                  </div>
                  <h3 className="text-[22px] font-bold text-slate-900 leading-snug">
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
              <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-4 space-y-3 text-[17px]">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">ผู้ดำเนินการ:</span>
                    <span className="font-bold text-slate-800 text-[17px]">{selectedActivityDetail.user}</span>
                    <span className="text-slate-500 text-[14px] block">{selectedActivityDetail.userRole}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">วันและเวลา:</span>
                    <span className="font-bold text-slate-800 text-[16px]">{selectedActivityDetail.time}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">โมดูลระบบ:</span>
                    <span className="font-bold text-slate-800 text-[17px]">{selectedActivityDetail.moduleName}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">รหัสอ้างอิง:</span>
                    <span className="font-bold text-slate-800 font-mono text-[16px]">{selectedActivityDetail.refId}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60">
                  <span className="text-slate-500 text-[15px] block mb-1 font-medium">รายละเอียดการบันทึก:</span>
                  <p className="text-slate-700 text-[16px] leading-relaxed">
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
                    <span className="px-2.5 py-0.5 rounded-md font-bold font-mono text-[15px] bg-slate-100 text-slate-800 border border-slate-200">
                      {selectedCourseDetail.code}
                    </span>
                    <span className={`px-2.5 py-0.5 rounded-full text-[14px] font-semibold border ${
                      selectedCourseDetail.categoryColor === 'sky'
                        ? 'bg-sky-50 text-sky-700 border-sky-200'
                        : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                    }`}>
                      {selectedCourseDetail.category}
                    </span>
                  </div>
                  <h3 className="text-[22px] font-bold text-slate-900 leading-snug">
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
                <div className="absolute bottom-2 right-2 px-2.5 py-1 rounded-lg bg-black/60 backdrop-blur-xs text-white text-[14px] font-semibold flex items-center gap-1.5">
                  <span>ความคืบหน้า:</span>
                  <span className="text-emerald-400 font-bold">{selectedCourseDetail.progress}</span>
                </div>
              </div>

              {/* Structured Details Card */}
              <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-4 space-y-2.5 text-[17px]">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">กำหนดการอบรม:</span>
                    <span className="font-bold text-slate-800 text-[17px]">{selectedCourseDetail.date}</span>
                    <span className="text-slate-600 text-[14px] block">{selectedCourseDetail.time}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">สถานที่อบรม:</span>
                    <span className="font-bold text-slate-800 text-[17px]">{selectedCourseDetail.room}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">วิทยากร:</span>
                    <span className="font-semibold text-slate-800 text-[16px]">{selectedCourseDetail.instructor}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 text-[15px] block font-medium">จำนวนผู้เข้าอบรม:</span>
                    <span className="font-semibold text-slate-800 text-[16px]">{selectedCourseDetail.capacity}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-200/60">
                  <span className="text-slate-500 text-[15px] block mb-1 font-medium">วัตถุประสงค์และรายละเอียด:</span>
                  <p className="text-slate-700 text-[16px] leading-relaxed">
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
    return <EmployeeManagementModule showToast={showToast} currentUser={currentUser} />;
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
    return <AdminProjects showToast={showToast} currentUser={currentUser} />;
  }

  /* =========================================================================
     8. NOTIFICATIONS (หน้าการแจ้งเตือน)
     ========================================================================= */
  if (activeMenu === 'notifications') {
    return <AdminNotifications showToast={showToast} currentUser={currentUser} />;
  }

  /* =========================================================================
     9. REPORTS (หน้ารายงานและส่งออกข้อมูล)
     ========================================================================= */
  if (activeMenu === 'reports') {
    return <AdminReports showToast={showToast} currentUser={currentUser} />;
  }

  /* =========================================================================
     10. USERS & PERMISSIONS (หน้าจัดการผู้ใช้และสิทธิ์)
     ========================================================================= */
  if (activeMenu === 'users-permissions') {
    return <AdminUsersPermissions showToast={showToast} currentUser={currentUser} />;
  }

  /* =========================================================================
     11. AUDIT LOG (หน้าประวัติการใช้งาน)
     ========================================================================= */
  if (activeMenu === 'audit-log') {
    return <AdminAuditLog showToast={showToast} currentUser={currentUser} />;
  }

  /* =========================================================================
     12. TERMS (หน้าจัดการข้อตกลงและเงื่อนไข)
     ========================================================================= */
  if (activeMenu === 'terms') {
    return <AdminTerms showToast={showToast} currentUser={currentUser} />;
  }

  /* =========================================================================
     13. SETTINGS (หน้าตั้งค่าระบบ)
     ========================================================================= */
  if (activeMenu === 'settings') {
    return <AdminSettings showToast={showToast} currentUser={currentUser} />;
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

function EmployeeManagementModule({ showToast, currentUser }) {
  // Role authorization: Admin can manage; Employee can view only
  const isAdmin = currentUser?.role === 'admin' || !currentUser;

  // Sample 17 employees (including the logged-in demo employee EMP-640821)
  const initialEmployees = [
    {
      id: 'EMP-640821',
      name: 'นาย สุทธิพงษ์ วิริยะสกุล',
      dept: 'ฝ่ายปฏิบัติการ',
      pos: 'เจ้าหน้าที่บริหารงานขนส่งอาวุโส',
      email: 'suttipong.v@tbl.co.th',
      phone: '02-785-5555 ต่อ 4082',
      regional: 'ภาคกลาง',
      status: 'active',
      hours: 48,
      coursesCount: 5
    },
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

  const [employees, setEmployees] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_admin_employees_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return initialEmployees;
  });

  useEffect(() => {
    let active = true;
    employeeAuthService.fetchSharedStore().then((store) => {
      if (!active) return;
      if (Array.isArray(store.employees) && store.employees.length > 0) {
        setEmployees(store.employees);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    employeeAuthService.syncEmployeesDirectory(employees);
  }, [employees]);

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

  // Pagination & Table Interaction (Row Highlight & Column Sorting)
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [selectedRowId, setSelectedRowId] = useState('EMP01');
  const [empSortKey, setEmpSortKey] = useState('');
  const [empSortDir, setEmpSortDir] = useState('asc');

  const handleToggleEmpSort = (key) => {
    if (empSortKey === key) {
      setEmpSortDir((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setEmpSortKey(key);
      setEmpSortDir('asc');
    }
    setCurrentPage(1);
  };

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
    status: 'active',
    password: ''
  });
  const [showNewEmpPassword, setShowNewEmpPassword] = useState(false);

  // Edit Employee Form State
  const [editEmpForm, setEditEmpForm] = useState(null);
  const [showEditEmpPassword, setShowEditEmpPassword] = useState(false);

  // Profile image pending states for Edit / Add forms
  const [pendingProfileImage, setPendingProfileImage] = useState(undefined);
  const [newEmpProfileImage, setNewEmpProfileImage] = useState(undefined);

  // Re-render when employee profile image changes across the system
  const [, setProfileVersion] = useState(0);
  useEffect(() => {
    const unsubscribe = employeeProfileService.subscribe(() => {
      setProfileVersion((v) => v + 1);
    });
    return unsubscribe;
  }, []);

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

  // Filtered & sorted list
  const filteredEmployees = useMemo(() => {
    const filtered = employees.filter((emp) => {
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

    if (!empSortKey) return filtered;
    return [...filtered].sort((a, b) => {
      const valA = String(a[empSortKey] || '').toLowerCase();
      const valB = String(b[empSortKey] || '').toLowerCase();
      const cmp = valA.localeCompare(valB, 'th');
      return empSortDir === 'asc' ? cmp : -cmp;
    });
  }, [employees, activeSearch, activeDept, activeRegional, activeStatus, empSortKey, empSortDir]);

  // Paginated slice
  const totalPages = Math.ceil(filteredEmployees.length / itemsPerPage) || 1;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedEmployees = filteredEmployees.slice(startIndex, startIndex + itemsPerPage);

  // Total count for badges & headers (matches actual real employee count)
  const isFiltering = activeSearch.trim() || activeDept !== 'all' || activeRegional !== 'all' || activeStatus !== 'all';
  const totalEmployeesCount = filteredEmployees.length;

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
    const cleanPassword = (newEmpForm.password || '').trim();
    if (!cleanPassword || cleanPassword.length < 4) {
      alert('กรุณากำหนดรหัสผ่านเริ่มต้นสำหรับพนักงานอย่างน้อย 4 ตัวอักษร');
      return;
    }
    const empId = (newEmpForm.id.trim() || `EMP0${employees.length + 1}`).toUpperCase();
    
    // Save image if selected
    let finalProfileImage = null;
    if (newEmpProfileImage) {
      employeeProfileService.saveProfileImage(empId, newEmpProfileImage, currentUser?.role || 'admin');
      finalProfileImage = newEmpProfileImage;
    }

    const finalEmail = newEmpForm.email.trim() || `${newEmpForm.name.replace(/\s+/g, '').toLowerCase()}@tbl.co.th`;
    const finalPhone = newEmpForm.phone.trim() || '081-000-0000';
    const finalStatus = newEmpForm.status || 'active';

    // Save employee login credentials (so employee can sign in & change password later)
    employeeAuthService.saveEmployeeCredential({
      employeeId: empId,
      password: cleanPassword,
      mustChangePassword: true,
      name: newEmpForm.name.trim(),
      department: newEmpForm.dept,
      position: newEmpForm.pos.trim(),
      email: finalEmail,
      phone: finalPhone,
      regional: newEmpForm.regional || 'สำนักงานใหญ่',
      status: finalStatus
    });

    const createdEmp = {
      id: empId,
      name: newEmpForm.name.trim(),
      dept: newEmpForm.dept,
      pos: newEmpForm.pos.trim(),
      email: finalEmail,
      phone: finalPhone,
      regional: newEmpForm.regional || 'สำนักงานใหญ่',
      status: finalStatus,
      hours: 48,
      coursesCount: 3,
      profileImage: finalProfileImage,
      hasPassword: true
    };
    setEmployees([createdEmp, ...employees]);
    setIsAddModalOpen(false);
    setNewEmpProfileImage(undefined);
    setShowNewEmpPassword(false);
    showToast(`เพิ่มพนักงาน ${createdEmp.name} (${createdEmp.id}) และตั้งรหัสผ่านเข้าสู่ระบบสำเร็จแล้ว`);
    // Reset form
    setNewEmpForm({
      id: `EMP0${employees.length + 2}`,
      name: '',
      dept: 'ฝ่ายปฏิบัติการ',
      pos: '',
      email: '',
      phone: '',
      regional: 'สำนักงานใหญ่',
      status: 'active',
      password: ''
    });
  };

  // Handle Edit Employee
  const handleOpenEdit = (emp) => {
    setEditEmpForm({
      ...emp,
      profileImage: employeeProfileService.getProfileImage(emp.id),
      newPassword: ''
    });
    setShowEditEmpPassword(false);
    setPendingProfileImage(undefined);
    setSelectedEditEmp(emp);
  };

  const handleSaveEditEmp = (e) => {
    e.preventDefault();
    if (!editEmpForm.name.trim() || !editEmpForm.pos.trim()) {
      alert('กรุณากรอกชื่อ-นามสกุล และตำแหน่งให้ครบถ้วน');
      return;
    }

    const cleanResetPassword = (editEmpForm.newPassword || '').trim();
    if (cleanResetPassword && cleanResetPassword.length < 4) {
      alert('รหัสผ่านใหม่ต้องมีอย่างน้อย 4 ตัวอักษร');
      return;
    }

    // Process profile image changes
    let finalProfileImage = editEmpForm.profileImage;
    if (pendingProfileImage !== undefined) {
      if (pendingProfileImage === null) {
        // Delete image
        employeeProfileService.deleteProfileImage(editEmpForm.id, currentUser?.role || 'admin');
        finalProfileImage = null;
      } else {
        // Save new image
        employeeProfileService.saveProfileImage(editEmpForm.id, pendingProfileImage, currentUser?.role || 'admin');
        finalProfileImage = pendingProfileImage;
      }
    }

    // Update or reset employee login credentials
    employeeAuthService.saveEmployeeCredential({
      employeeId: editEmpForm.id,
      password: cleanResetPassword || undefined,
      mustChangePassword: Boolean(cleanResetPassword),
      name: editEmpForm.name.trim(),
      department: editEmpForm.dept,
      position: editEmpForm.pos.trim(),
      email: editEmpForm.email,
      phone: editEmpForm.phone,
      regional: editEmpForm.regional,
      status: editEmpForm.status
    });

    const { newPassword: _unusedNewPassword, ...cleanEmpData } = editEmpForm;
    const updatedEmp = {
      ...cleanEmpData,
      profileImage: finalProfileImage,
      hasPassword: cleanEmpData.hasPassword || Boolean(cleanResetPassword)
    };

    setEmployees(employees.map((emp) => (emp.id === editEmpForm.id ? updatedEmp : emp)));
    setSelectedEditEmp(null);
    setEditEmpForm(null);
    setPendingProfileImage(undefined);
    setShowEditEmpPassword(false);
    showToast(
      cleanResetPassword
        ? `บันทึกข้อมูลและตั้งรหัสผ่านใหม่ให้ ${updatedEmp.name} สำเร็จแล้ว`
        : `บันทึกข้อมูลและรูปโปรไฟล์ของ ${updatedEmp.name} สำเร็จแล้ว`
    );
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

  const showingStart = filteredEmployees.length === 0 ? 0 : startIndex + 1;
  const showingEnd = Math.min(startIndex + itemsPerPage, filteredEmployees.length);
  const tabAllCount = employees.length;
  const tabActiveCount = employees.filter((e) => e.status === 'active').length;
  const tabInactiveCount = employees.filter((e) => e.status === 'inactive').length;

  return (
    <div className="tbl-admin-grades font-thai text-[22px] text-[#111827] pb-12 animate-in fade-in duration-150">
      {/* =====================================================================
          MAIN CLEAN WHITE ENTERPRISE CANVAS
          ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
        {/* 1. TOP HEADER ROW */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <AdminRibbonHeader
            icon={Users}
            title="จัดการข้อมูลพนักงาน"
            badge={`ทั้งหมด ${tabAllCount} คน`}
          />

          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
            <button
              type="button"
              onClick={handleResetFilters}
              title="ล้างตัวกรองทั้งหมด"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-[18px] font-bold shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <RotateCcw className="w-4.5 h-4.5 text-slate-500" />
              <span>ล้างค่า</span>
            </button>

            <button
              type="button"
              onClick={() => setIsImportModalOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] text-[18px] font-bold shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <Upload className="w-4.5 h-4.5 text-[#1D74E8]" />
              <span>นำเข้า Excel</span>
            </button>

            <button
              type="button"
              onClick={handleExportExcel}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] hover:border-[#6EE7B7] text-[#047857] text-[18px] font-bold shadow-[0_2px_10px_-4px_rgba(5,150,105,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <Download className="w-4.5 h-4.5 text-[#059669]" />
              <span>ส่งออก Excel</span>
            </button>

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
                  status: 'active',
                  password: ''
                });
                setShowNewEmpPassword(false);
                setIsAddModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[19px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <Plus className="w-4.5 h-4.5 text-white shrink-0" />
              <span>เพิ่มพนักงาน</span>
            </button>
          </div>
        </div>

        {/* 2. SOFT GRAY SEARCH & FILTER PILL STRIP */}
        <div className="bg-[#F6F7F9] rounded-[16px] p-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Left: Clean White Search Input (fills available width evenly) */}
          <div className="relative w-full xl:flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchKeyword}
              onChange={(e) => {
                setSearchKeyword(e.target.value);
                setActiveSearch(e.target.value);
                setCurrentPage(1);
              }}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="ค้นหารหัสพนักงาน, ชื่อ-นามสกุล, ตำแหน่ง..."
              className="w-full pl-10 pr-9 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[19px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
            />
            {searchKeyword ? (
              <button
                type="button"
                onClick={() => {
                  setSearchKeyword('');
                  setActiveSearch('');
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

          {/* Right: Compact Pill Filter Dropdowns + Search Button */}
          <div className="flex items-center gap-2 flex-wrap xl:justify-end">
            {/* แผนก */}
            <div className="relative">
              <Building className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={deptFilter}
                onChange={(e) => {
                  setDeptFilter(e.target.value);
                  setActiveDept(e.target.value);
                  setCurrentPage(1);
                }}
                title="แผนก"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[195px] truncate"
              >
                <option value="all">ทุกแผนก</option>
                <option value="ฝ่ายปฏิบัติการ">ฝ่ายปฏิบัติการ</option>
                <option value="ทรัพยากรบุคคล">ทรัพยากรบุคคล</option>
                <option value="เทคโนโลยีสารสนเทศ">เทคโนโลยีสารสนเทศ</option>
                <option value="การเงินและบัญชี">การเงินและบัญชี</option>
                <option value="การตลาดและพัฒนาธุรกิจ">การตลาดและพัฒนาธุรกิจ</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Regional */}
            <div className="relative">
              <MapPin className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={regionalFilter}
                onChange={(e) => {
                  setRegionalFilter(e.target.value);
                  setActiveRegional(e.target.value);
                  setCurrentPage(1);
                }}
                title="Regional"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[185px] truncate"
              >
                <option value="all">ทุก Regional</option>
                <option value="สำนักงานใหญ่">สำนักงานใหญ่</option>
                <option value="ภาคกลาง">ภาคกลาง</option>
                <option value="ภาคเหนือ">ภาคเหนือ</option>
                <option value="ภาคตะวันออกเฉียงเหนือ">ภาคตะวันออกเฉียงเหนือ</option>
                <option value="ภาคใต้">ภาคใต้</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* สถานะการเรียนรู้ / การใช้งาน */}
            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setActiveStatus(e.target.value);
                  setCurrentPage(1);
                }}
                title="สถานะการใช้งาน"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[165px] truncate"
              >
                <option value="all">ทุกสถานะ</option>
                <option value="active">ใช้งาน</option>
                <option value="inactive">ระงับการใช้งาน</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* ปุ่มค้นหา */}
            <button
              type="button"
              onClick={handleSearch}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[19px] font-bold transition-colors cursor-pointer active:scale-[0.98] shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>ค้นหา</span>
            </button>
          </div>
        </div>

        {/* 3. UNDERLINE STATUS TABS WITH ORANGE / GRAY COUNT BADGES (Clean Direct Flow Matching Reports Page) */}
        <div className="border-b border-[#EAECF0] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
            {[
              { id: 'all', label: 'ทั้งหมด', count: tabAllCount },
              { id: 'active', label: 'ใช้งาน', count: tabActiveCount },
              { id: 'inactive', label: 'ระงับการใช้งาน', count: tabInactiveCount }
            ].map((tab) => {
              const isActive = activeStatus === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setStatusFilter(tab.id);
                    setActiveStatus(tab.id);
                    setCurrentPage(1);
                  }}
                  className={`relative pb-3 text-[21px] font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                    isActive ? 'text-[#2563EB]' : 'text-[#374151] hover:text-[#111827]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[24px] h-[22px] px-1.5 rounded-md text-[18px] font-bold leading-none ${
                      isActive ? 'bg-[#F97316] text-white' : 'bg-[#9CA3AF] text-white'
                    }`}
                  >
                    {tab.count}
                  </span>
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#2563EB]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pb-2.5 flex-wrap">
            {activeDept !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-[18px] font-semibold">
                <span>{activeDept}</span>
                <button
                  type="button"
                  onClick={() => {
                    setDeptFilter('all');
                    setActiveDept('all');
                    setCurrentPage(1);
                  }}
                  className="hover:text-[#DC2626] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            {activeRegional !== 'all' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-[18px] font-semibold">
                <span>เขต: {activeRegional}</span>
                <button
                  type="button"
                  onClick={() => {
                    setRegionalFilter('all');
                    setActiveRegional('all');
                    setCurrentPage(1);
                  }}
                  className="hover:text-[#DC2626] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            <span className="text-[19px] text-[#9CA3AF]">
              รายชื่อพนักงาน ({totalEmployeesCount.toLocaleString()} คน)
            </span>
          </div>
        </div>

        {/* 5. RESULTS SUMMARY, NUMBERED PAGINATION & ITEMS-PER-PAGE BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[19px] text-[#6B7280]">
          <div>
            แสดง{' '}
            <span className="font-bold text-[#374151]">
              {showingStart} – {showingEnd}
            </span>{' '}
            จากทั้งหมด{' '}
            <span className="font-bold text-[#374151]">{totalEmployeesCount.toLocaleString()}</span> คน
          </div>

          {/* Center Page Numbers */}
          <div className="flex items-center gap-1.5 self-center sm:self-auto">
            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="p-1.5 rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              aria-label="หน้าก่อนหน้า"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                type="button"
                onClick={() => setCurrentPage(page)}
                className={`min-w-[28px] h-[28px] px-2 rounded-lg text-[19px] font-bold transition-colors cursor-pointer ${
                  currentPage === page
                    ? 'text-[#2563EB] bg-[#EFF6FF]'
                    : 'text-[#374151] hover:bg-[#F3F4F6]'
                }`}
              >
                {page}
              </button>
            ))}

            <button
              type="button"
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="p-1.5 rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              aria-label="หน้าถัดไป"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Right Items Per Page */}
          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-[#9CA3AF]">รายการต่อหน้า</span>
            <div className="relative">
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="appearance-none pl-3 pr-7 py-1 bg-white border border-[#E5E7EB] rounded-lg text-[19px] font-bold text-[#111827] focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value={8}>8</option>
                <option value={15}>15</option>
                <option value={30}>30</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#4B5563] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* 6. AIRY MODERN ENTERPRISE GRID TABLE (NO CHECKBOX COLUMN) */}
        <div className="overflow-x-auto custom-scrollbar -mx-2 px-2 pb-2">
          <div className="min-w-[1060px] space-y-1.5">
            {/* Soft Rounded Gray Header Strip */}
            <div
              className="grid items-center px-5 py-3 bg-[#F6F7F9] rounded-[12px] text-[19px] font-semibold text-[#6B7280] select-none"
              style={{
                gridTemplateColumns:
                  '104px minmax(185px, 1.5fr) 142px 152px minmax(175px, 1.3fr) 122px 128px 136px'
              }}
            >
              <button
                type="button"
                onClick={() => handleToggleEmpSort('id')}
                className="flex items-center gap-1 hover:text-[#111827] transition-colors cursor-pointer text-left"
              >
                <span>รหัสพนักงาน</span>
                <ChevronsUpDown className={`w-3.5 h-3.5 ${empSortKey === 'id' ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
              </button>

              <button
                type="button"
                onClick={() => handleToggleEmpSort('name')}
                className="flex items-center gap-1 hover:text-[#111827] transition-colors cursor-pointer text-left"
              >
                <span>ชื่อ-นามสกุล</span>
                <ChevronsUpDown className={`w-3.5 h-3.5 ${empSortKey === 'name' ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
              </button>

              <button
                type="button"
                onClick={() => handleToggleEmpSort('dept')}
                className="flex items-center gap-1 hover:text-[#111827] transition-colors cursor-pointer text-left"
              >
                <span>แผนก</span>
                <ChevronsUpDown className={`w-3.5 h-3.5 ${empSortKey === 'dept' ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
              </button>

              <button
                type="button"
                onClick={() => handleToggleEmpSort('pos')}
                className="flex items-center gap-1 hover:text-[#111827] transition-colors cursor-pointer text-left"
              >
                <span>ตำแหน่ง</span>
                <ChevronsUpDown className={`w-3.5 h-3.5 ${empSortKey === 'pos' ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
              </button>

              <button
                type="button"
                onClick={() => handleToggleEmpSort('email')}
                className="flex items-center gap-1 hover:text-[#111827] transition-colors cursor-pointer text-left"
              >
                <span>อีเมล</span>
                <ChevronsUpDown className={`w-3.5 h-3.5 ${empSortKey === 'email' ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
              </button>

              <button
                type="button"
                onClick={() => handleToggleEmpSort('phone')}
                className="flex items-center gap-1 hover:text-[#111827] transition-colors cursor-pointer text-left"
              >
                <span>เบอร์โทรศัพท์</span>
                <ChevronsUpDown className={`w-3.5 h-3.5 ${empSortKey === 'phone' ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
              </button>

              <button
                type="button"
                onClick={() => handleToggleEmpSort('status')}
                className="flex items-center justify-center gap-1 hover:text-[#111827] transition-colors cursor-pointer"
              >
                <span>สถานะการใช้งาน</span>
                <ChevronsUpDown className={`w-3.5 h-3.5 ${empSortKey === 'status' ? 'text-[#2563EB]' : 'text-[#9CA3AF]'}`} />
              </button>

              <div className="text-right pr-1">จัดการ</div>
            </div>

            {/* Table Rows */}
            {displayedEmployees.length === 0 ? (
              <div className="py-16 text-center space-y-2">
                <Users className="w-10 h-10 text-slate-300 mx-auto stroke-[1.5]" />
                <p className="text-[22px] font-bold text-[#374151]">
                  ไม่พบข้อมูลพนักงานที่ตรงกับเงื่อนไขการค้นหา
                </p>
                <p className="text-[19px] text-[#9CA3AF]">
                  ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างค่า" เพื่อแสดงรายชื่อทั้งหมด
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-2 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-[19px] font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>ล้างตัวกรองทั้งหมด</span>
                </button>
              </div>
            ) : (
              displayedEmployees.map((emp) => {
                const isRowSelected = selectedRowId === emp.id;

                return (
                  <div
                    key={emp.id}
                    onClick={() => setSelectedRowId(emp.id)}
                    style={{
                      gridTemplateColumns:
                        '104px minmax(185px, 1.5fr) 142px 152px minmax(175px, 1.3fr) 122px 128px 136px'
                    }}
                    className={`grid items-center px-5 py-3.5 transition-all duration-150 cursor-pointer group ${
                      isRowSelected
                        ? 'bg-white rounded-[14px] shadow-[0_6px_24px_rgba(15,23,42,0.08)] ring-1 ring-[#E5E7EB] relative z-10 my-1'
                        : 'bg-white hover:bg-[#F9FAFB] border-b border-[#F3F4F6] rounded-[10px]'
                    }`}
                  >
                    {/* 1. รหัสพนักงาน */}
                    <div className="pr-2 truncate">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedRowId(emp.id);
                          setSelectedViewEmp(emp);
                        }}
                        className="text-[19px] font-bold font-mono text-[#2563EB] hover:text-[#1D4ED8] hover:underline underline-offset-2 transition-colors cursor-pointer"
                        title={`ดูข้อมูล ${emp.id}`}
                      >
                        {emp.id}
                      </button>
                    </div>

                    {/* 2. ชื่อ-นามสกุล พร้อมรูปโปรไฟล์วงกลม */}
                    <div className="flex items-center gap-3 min-w-0 pr-3">
                      <div
                        className={`w-9 h-9 rounded-full overflow-hidden bg-[#F3F4F6] shrink-0 flex items-center justify-center transition-all ${
                          isRowSelected ? 'ring-2 ring-[#2563EB]/60' : 'ring-1 ring-[#E5E7EB]'
                        }`}
                      >
                        <img
                          src={employeeProfileService.getProfileImage(emp.id)}
                          alt={emp.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[21px] font-bold text-[#111827] leading-tight truncate group-hover:text-[#2563EB] transition-colors">
                          {emp.name}
                        </div>
                        {emp.regional && (
                          <div className="text-[18px] text-[#6B7280] mt-0.5 truncate">
                            {emp.regional}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* 3. แผนก */}
                    <div className="text-[19px] font-medium text-[#374151] pr-2 truncate">
                      {emp.dept}
                    </div>

                    {/* 4. ตำแหน่ง */}
                    <div className="text-[19px] text-[#4B5563] pr-2 truncate">
                      {emp.pos}
                    </div>

                    {/* 5. อีเมล */}
                    <div className="text-[19px] text-[#6B7280] pr-2 truncate font-mono">
                      {emp.email}
                    </div>

                    {/* 6. เบอร์โทรศัพท์ */}
                    <div className="text-[19px] text-[#374151] pr-2 whitespace-nowrap font-mono">
                      {emp.phone}
                    </div>

                    {/* 7. สถานะการเรียน (Pastel Pill) */}
                    <div className="flex justify-center pr-2">
                      {emp.status === 'active' ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[18px] font-bold bg-[#D1FAE5] text-[#059669] whitespace-nowrap">
                          ใช้งาน
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[18px] font-bold bg-[#F3F4F6] text-[#4B5563] whitespace-nowrap">
                          ระงับการใช้งาน
                        </span>
                      )}
                    </div>

                    {/* 8. จัดการ (ดู / แก้ไข / ลบ) */}
                    <div className="flex items-center justify-end gap-1.5" onClick={(e) => e.stopPropagation()}>
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRowId(emp.id);
                          setSelectedViewEmp(emp);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-[19px] font-bold transition-colors cursor-pointer"
                        title="ดูรายละเอียด"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>ดู</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRowId(emp.id);
                          handleOpenEdit(emp);
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D97706] bg-[#FFFBEB] hover:bg-[#FEF3C7] transition-colors cursor-pointer"
                        title="แก้ไขข้อมูล"
                      >
                        <Edit className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedRowId(emp.id);
                          setSelectedDeleteEmp(emp);
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-[#DC2626] bg-[#FEF2F2] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                        title="ลบข้อมูล"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 6. BOTTOM PAGINATION BAR (Convenient after scanning down the table) */}
        {filteredEmployees.length > 0 && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#EAECF0] text-[18px] text-[#6B7280]">
            <div>
              แสดง{' '}
              <span className="font-bold text-[#374151]">
                {showingStart} – {showingEnd}
              </span>{' '}
              จากทั้งหมด{' '}
              <span className="font-bold text-[#374151]">{totalEmployeesCount.toLocaleString()}</span> คน
            </div>
            <div className="flex items-center gap-1.5 self-center sm:self-auto">
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                disabled={currentPage === 1}
                className="p-1.5 rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าก่อนหน้า"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: Math.min(totalPages, 5) }, (_, i) => i + 1).map((page) => (
                <button
                  key={`bottom-page-${page}`}
                  type="button"
                  onClick={() => setCurrentPage(page)}
                  className={`min-w-[30px] h-[30px] px-2 rounded-lg text-[18px] font-bold transition-colors cursor-pointer ${
                    currentPage === page
                      ? 'text-white bg-[#1D74E8] shadow-2xs'
                      : 'text-[#374151] hover:bg-[#F3F4F6]'
                  }`}
                >
                  {page}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="p-1.5 rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าถัดไป"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          MODAL: เพิ่มพนักงานใหม่
          ===================================================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-5 sm:p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8.5 h-8.5 rounded-xl bg-blue-50 text-[#2563EB] border border-blue-200 flex items-center justify-center shadow-2xs">
                  <Plus className="w-5 h-5" />
                </div>
                <h3 className="text-[21px] font-bold text-slate-800">เพิ่มพนักงานใหม่</h3>
              </div>
              <button
                onClick={() => {
                  setIsAddModalOpen(false);
                  setNewEmpProfileImage(undefined);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveNewEmp} className="space-y-4 text-[22px]">
              {/* ส่วนจัดการรูปโปรไฟล์พนักงาน */}
              <EmployeeProfileImageManager
                employeeId={newEmpForm.id || 'EMP-NEW'}
                employeeName={newEmpForm.name || 'พนักงานใหม่'}
                currentImage={null}
                onImageChange={(newImg) => setNewEmpProfileImage(newImg)}
                isAdmin={isAdmin}
                showToast={showToast}
              />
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

              {/* Password Field for New Employee Login */}
              <div className="p-3.5 rounded-2xl bg-[#F5F9FF] border border-[#DBEAFE] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-1.5 text-[#1E3A8A] font-bold text-[19px]">
                    <Key className="w-4 h-4 text-[#1D74E8]" />
                    <span>รหัสผ่านเริ่มต้นสำหรับเข้าสู่ระบบ <span className="text-red-500">*</span></span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setNewEmpForm((prev) => ({
                        ...prev,
                        password: employeeAuthService.generateRandomPassword()
                      }));
                      setShowNewEmpPassword(true);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[15px] font-bold transition-colors cursor-pointer"
                  >
                    สุ่มรหัสผ่าน
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showNewEmpPassword ? 'text' : 'password'}
                    required
                    minLength={4}
                    value={newEmpForm.password || ''}
                    onChange={(e) => setNewEmpForm({ ...newEmpForm, password: e.target.value })}
                    className="w-full bg-white border border-[#BFDBFE] rounded-xl pl-3.5 pr-11 py-2 text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D74E8]"
                    placeholder="กำหนดรหัสผ่านอย่างน้อย 4 ตัวอักษร (เช่น TBL@1234)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowNewEmpPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1D74E8] cursor-pointer"
                    title={showNewEmpPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                  >
                    {showNewEmpPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
                <div className="text-[15.5px] text-[#475569] font-normal">
                  พนักงานสามารถใช้รหัสพนักงาน <span className="font-mono font-bold text-[#1D4ED8]">{newEmpForm.id || 'EMP'}</span> คู่กับรหัสผ่านนี้เข้าสู่ระบบ และเปลี่ยนรหัสผ่านเองได้ภายหลัง
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors cursor-pointer text-[22px]"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold shadow-xs transition-colors cursor-pointer text-[22px]"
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
              <div className="w-14 h-14 rounded-2xl overflow-hidden border-2 border-white shadow-xs ring-2 ring-[#2563EB]/20 bg-slate-100 shrink-0 flex items-center justify-center">
                <img
                  src={employeeProfileService.getProfileImage(selectedViewEmp.id)}
                  alt={selectedViewEmp.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-bold text-slate-900 text-[20px] truncate">{selectedViewEmp.name}</h4>
                <p className="text-[21px] text-slate-500">{selectedViewEmp.pos} • {selectedViewEmp.dept}</p>
              </div>
              {selectedViewEmp.status === 'active' ? (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[22px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>ใช้งาน</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[22px] font-medium bg-rose-50 text-rose-700 border border-rose-200">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  <span>ระงับ</span>
                </span>
              )}
            </div>

            {/* Details Grid */}
            <div className="space-y-2.5 text-[22px]">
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
                <span className="text-slate-700 font-mono text-[21px]">{selectedViewEmp.email}</span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-slate-100">
                <span className="text-slate-500">เบอร์โทรศัพท์</span>
                <span className="text-slate-700">{selectedViewEmp.phone}</span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-slate-500">สถานะการใช้งาน</span>
                <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[22px] font-medium ${
                  selectedViewEmp.status === 'active'
                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    : 'bg-rose-50 text-rose-700 border border-rose-200'
                }`}>
                  <span className={`w-2 h-2 rounded-full ${selectedViewEmp.status === 'active' ? 'bg-emerald-500' : 'bg-rose-500'}`} />
                  <span>{selectedViewEmp.status === 'active' ? 'กำลังปฏิบัติงานปกติ' : 'ระงับการใช้งาน'}</span>
                </span>
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-2 text-[22px]">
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
          MODAL: แก้ไขข้อมูลพนักงาน (พร้อมส่วนจัดการรูปโปรไฟล์พนักงานด้านบน)
          ===================================================================== */}
      {selectedEditEmp && editEmpForm && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="w-full max-w-xl max-h-[92vh] overflow-y-auto bg-white rounded-2xl shadow-xl border border-slate-200 p-5 sm:p-6 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8.5 h-8.5 rounded-xl bg-amber-50 text-amber-600 border border-amber-200 flex items-center justify-center shadow-2xs">
                  <Edit className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-[21px] font-bold text-slate-800">แก้ไขข้อมูลพนักงาน</h3>
              </div>
              <button
                onClick={() => {
                  setSelectedEditEmp(null);
                  setPendingProfileImage(undefined);
                }}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditEmp} className="space-y-4 text-[22px]">
              {/* ส่วนรูปโปรไฟล์พนักงาน (ด้านบนสุดของฟอร์มแก้ไขข้อมูลเดิม) */}
              <EmployeeProfileImageManager
                employeeId={editEmpForm.id}
                employeeName={editEmpForm.name}
                currentImage={employeeProfileService.getProfileImage(editEmpForm.id)}
                onImageChange={(newImg) => setPendingProfileImage(newImg)}
                isAdmin={isAdmin}
                showToast={showToast}
              />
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

              {/* Optional Reset / Set Password in Edit Modal */}
              <div className="p-3.5 rounded-2xl bg-[#F5F9FF] border border-[#DBEAFE] space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <label className="flex items-center gap-1.5 text-[#1E3A8A] font-bold text-[19px]">
                    <Key className="w-4 h-4 text-[#1D74E8]" />
                    <span>ตั้งรหัสผ่านใหม่ / รีเซ็ตรหัสผ่าน (ไม่บังคับ)</span>
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setEditEmpForm((prev) => ({
                        ...prev,
                        newPassword: employeeAuthService.generateRandomPassword()
                      }));
                      setShowEditEmpPassword(true);
                    }}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[15px] font-bold transition-colors cursor-pointer"
                  >
                    สุ่มรหัสผ่าน
                  </button>
                </div>
                <div className="relative">
                  <input
                    type={showEditEmpPassword ? 'text' : 'password'}
                    value={editEmpForm.newPassword || ''}
                    onChange={(e) => setEditEmpForm({ ...editEmpForm, newPassword: e.target.value })}
                    className="w-full bg-white border border-[#BFDBFE] rounded-xl pl-3.5 pr-11 py-2 text-slate-800 font-mono focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-[#1D74E8]"
                    placeholder="เว้นว่างไว้หากไม่ต้องการเปลี่ยนรหัสผ่าน"
                  />
                  <button
                    type="button"
                    onClick={() => setShowEditEmpPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1D74E8] cursor-pointer"
                    title={showEditEmpPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                  >
                    {showEditEmpPassword ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setSelectedEditEmp(null)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium transition-colors cursor-pointer text-[22px]"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-semibold shadow-xs transition-colors cursor-pointer text-[22px]"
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
                <p className="text-[22px] text-slate-500">การดำเนินการนี้ไม่สามารถย้อนกลับได้</p>
              </div>
            </div>

            <p className="text-[22px] text-slate-600 leading-relaxed mb-5">
              คุณต้องการลบข้อมูลพนักงาน <strong className="text-slate-800 font-semibold">{selectedDeleteEmp.name}</strong> ({selectedDeleteEmp.id}) สังกัด {selectedDeleteEmp.dept} ออกจากระบบอย่างถาวรหรือไม่?
            </p>

            <div className="flex items-center justify-end gap-2.5 text-[22px]">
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
              <p className="text-[22px] font-medium text-slate-700">คลิกเพื่อเลือกไฟล์ หรือลากไฟล์มาวางที่นี่</p>
              <p className="text-[21px] text-slate-400 mt-1">รองรับไฟล์ .xlsx, .xls และ .csv (ขนาดไม่เกิน 10MB)</p>
            </div>

            <div className="mt-5 flex items-center justify-between text-[22px]">
              <a
                href="#download-template"
                onClick={(e) => {
                  e.preventDefault();
                  showToast('ดาวน์โหลดแม่แบบ Excel เรียบร้อยแล้ว');
                }}
                className="text-[22px] text-blue-600 hover:underline flex items-center gap-1 cursor-pointer"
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

  const MAX_NEWS_ITEMS = 10;
  const NEWS_STORAGE_KEY = 'tbl_reg_news_items_v1';

  const [newsList, setNewsList] = useState(() => {
    try {
      const saved = localStorage.getItem(NEWS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.slice(0, MAX_NEWS_ITEMS).map((item, idx) => ({
            ...item,
            image:
              typeof item.image === 'string' && item.image.startsWith('blob:')
                ? idx % 2 === 0
                  ? warehouseBannerImg
                  : newsBannerImg
                : item.image
          }));
        }
      }
    } catch (e) {
      console.warn('Could not load news list from localStorage:', e);
    }
    return INITIAL_NEWS_ITEMS.slice(0, MAX_NEWS_ITEMS);
  });

  const persistNewsListSafely = (list) => {
    const trimmed = list.slice(0, MAX_NEWS_ITEMS);
    try {
      localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(trimmed));
      window.dispatchEvent(new Event('tbl-news-updated'));
      return true;
    } catch {
      // Fallback 1: keep custom base64 images only on the 2 most recently updated/pinned items
      try {
        const sortedIds = [...trimmed]
          .sort((a, b) => Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned)) || Number(b.updatedAt || 0) - Number(a.updatedAt || 0))
          .slice(0, 2)
          .map((x) => x.id);
        const keepImgSet = new Set(sortedIds);
        const lighter = trimmed.map((item, idx) => ({
          ...item,
          image:
            typeof item.image === 'string' && item.image.startsWith('data:image') && !keepImgSet.has(item.id)
              ? idx % 2 === 0
                ? warehouseBannerImg
                : newsBannerImg
              : item.image
        }));
        localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(lighter));
        window.dispatchEvent(new Event('tbl-news-updated'));
        return true;
      } catch {
        // Fallback 2: strip base64 images so text/title/pin always saves
        try {
          const textOnly = trimmed.map((item, idx) => ({
            ...item,
            image:
              typeof item.image === 'string' && item.image.startsWith('data:image')
                ? idx % 2 === 0
                  ? warehouseBannerImg
                  : newsBannerImg
                : item.image
          }));
          localStorage.setItem(NEWS_STORAGE_KEY, JSON.stringify(textOnly));
          window.dispatchEvent(new Event('tbl-news-updated'));
          return true;
        } catch (err) {
          console.warn('Could not save news list to localStorage:', err);
          return false;
        }
      }
    }
  };

  const [newsPushFeed, setNewsPushFeed] = useState(() => {
    try {
      const raw = localStorage.getItem('tbl_news_push_feed_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const syncNewsToBackend = (itemsList, pushFeedList) => {
    const payload = {};
    if (Array.isArray(itemsList)) payload.items = itemsList.slice(0, MAX_NEWS_ITEMS);
    if (Array.isArray(pushFeedList)) payload.pushFeed = pushFeedList.slice(0, 20);
    const bodyStr = JSON.stringify(payload);

    // 1. Primary: Vite same-origin disk sync middleware (works even without restarting backend)
    fetch('/__tbl_news_sync', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: bodyStr
    }).catch(() => null);

    // 2. Secondary: Backend Express/Node API
    fetch('http://localhost:5000/api/news', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: bodyStr
    }).catch(() => null);
  };

  useEffect(() => {
    let active = true;
    const loadFromServer = async () => {
      for (const url of ['/__tbl_news_sync', 'http://localhost:5000/api/news']) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const json = await res.json();
          if (!active || !json?.success) continue;
          if (Array.isArray(json.items) && json.items.length > 0) {
            setNewsList(json.items.slice(0, MAX_NEWS_ITEMS));
          }
          if (Array.isArray(json.pushFeed) && json.pushFeed.length > 0) {
            setNewsPushFeed(json.pushFeed);
          }
          return;
        } catch {
          // try next endpoint
        }
      }
    };
    loadFromServer();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    persistNewsListSafely(newsList);
  }, [newsList]);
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
    const nextList = newsList.map((n) =>
      n.id === item.id ? { ...n, isPinned: newStatus, updatedAt: Date.now() } : n
    );
    setNewsList(nextList);
    persistNewsListSafely(nextList);
    syncNewsToBackend(nextList, null);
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
  const isNewsLimitReached = totalCount >= MAX_NEWS_ITEMS;
  const remainingNewsSlots = Math.max(0, MAX_NEWS_ITEMS - totalCount);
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

  // Open Create View (จำกัดสูงสุด 10 ข่าวเท่านั้น)
  const handleOpenCreate = () => {
    if (newsList.length >= MAX_NEWS_ITEMS) {
      showToast(`ไม่สามารถเพิ่มข่าวใหม่ได้ เนื่องจากครบจำนวนสูงสุด ${MAX_NEWS_ITEMS} ข่าวแล้ว กรุณาลบข่าวเดิมก่อนเพิ่มข่าวใหม่`);
      return;
    }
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
      if (newsList.length >= MAX_NEWS_ITEMS) {
        showToast(`ไม่สามารถเพิ่มข่าวได้ เนื่องจากครบจำนวนสูงสุด ${MAX_NEWS_ITEMS} ข่าวแล้ว กรุณาลบข่าวเดิมก่อน`);
        setCurrentView('list');
        return;
      }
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
    if (currentView === 'create' && newsList.length >= MAX_NEWS_ITEMS) {
      showToast(`ไม่สามารถเพิ่มข่าวได้ เนื่องจากครบจำนวนสูงสุด ${MAX_NEWS_ITEMS} ข่าวแล้ว กรุณาลบข่าวเดิมก่อน`);
      setCurrentView('list');
      return;
    }
    const isScheduled = formData.status === 'scheduled';
    const isPublished = formData.status === 'published';

    const nowTime = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    const nowStamp = Date.now();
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
      lastEdited: `แก้ไขล่าสุด ${new Date().toLocaleDateString('th-TH')} เวลา ${nowTime} น. • ผู้ดูแลระบบ`,
      updatedAt: nowStamp,
      actionKind: currentView === 'create' ? 'created' : 'updated'
    };

    const nextNewsList =
      currentView === 'create'
        ? [updatedItem, ...newsList]
        : newsList.map((n) => (n.id === updatedItem.id ? updatedItem : n));

    setNewsList(nextNewsList);
    persistNewsListSafely(nextNewsList);

    // Always push lightweight notification entry to both disk sync + localStorage (never blocked by quota)
    if (isPublished && !updatedItem.isSuspended) {
      const cleanFeed = (Array.isArray(newsPushFeed) ? newsPushFeed : []).filter(
        (item) => String(item.newsIdKey) !== String(updatedItem.id)
      );
      const pushEntry = {
        id: `news-push-${updatedItem.id}-${nowStamp}`,
        newsIdKey: updatedItem.id,
        title: updatedItem.title,
        message:
          updatedItem.summary?.trim() ||
          updatedItem.content?.trim() ||
          'มีประกาศข่าวสารใหม่จากผู้ดูแลระบบ TBL REG',
        category: updatedItem.category || 'ข่าวสารองค์กร',
        time: `${updatedItem.date || new Date().toLocaleDateString('th-TH')} (${nowTime} น.)`,
        updatedAt: nowStamp,
        actionKind: updatedItem.actionKind
      };
      const nextPushFeed = [pushEntry, ...cleanFeed].slice(0, 15);
      setNewsPushFeed(nextPushFeed);
      syncNewsToBackend(nextNewsList, nextPushFeed);
      try {
        localStorage.setItem('tbl_news_push_feed_v1', JSON.stringify(nextPushFeed));
      } catch (e) {
        console.warn('Could not cache news push feed in localStorage:', e);
      }
      window.dispatchEvent(new Event('tbl-news-updated'));
      window.dispatchEvent(new Event('tbl-notifications-updated'));
    } else {
      syncNewsToBackend(nextNewsList, null);
    }

    if (currentView === 'create') {
      if (isScheduled) {
        showToast(`ตั้งเวลาเผยแพร่ข่าว "${updatedItem.title}" วันที่ ${formData.displayDate} เวลา ${formData.scheduleTime || '09:00'} น. เรียบร้อยแล้ว`);
      } else if (isPublished) {
        showToast(`เผยแพร่ข่าว "${updatedItem.title}" และส่งแจ้งเตือนไปยังผู้ใช้เรียบร้อยแล้ว`);
      } else {
        showToast(`สร้างข่าว "${updatedItem.title}" เป็นฉบับร่างเรียบร้อยแล้ว`);
      }
    } else {
      if (isScheduled) {
        showToast(`ตั้งเวลาเผยแพร่ข่าว "${updatedItem.title}" เรียบร้อยแล้ว`);
      } else if (isPublished) {
        showToast(`บันทึกการแก้ไขข่าว "${updatedItem.title}" และส่งแจ้งเตือนไปยังผู้ใช้สำเร็จ`);
      } else {
        showToast(`บันทึกการแก้ไขเป็นฉบับร่างเรียบร้อยแล้ว`);
      }
    }
    setCurrentView('list');
  };

  // Handle Delete
  const handleConfirmDelete = () => {
    if (!deleteModalNews) return;
    const deletedId = deleteModalNews.id;
    const deletedTitle = deleteModalNews.title;
    const nextList = newsList.filter((n) => String(n.id) !== String(deletedId));
    const nextPushFeed = (Array.isArray(newsPushFeed) ? newsPushFeed : []).filter(
      (p) => String(p.newsIdKey) !== String(deletedId) && p.title !== deletedTitle
    );

    setNewsList(nextList);
    setNewsPushFeed(nextPushFeed);
    syncNewsToBackend(nextList, nextPushFeed);
    persistNewsListSafely(nextList);
    try {
      localStorage.setItem('tbl_news_push_feed_v1', JSON.stringify(nextPushFeed));
      window.dispatchEvent(new Event('tbl-news-updated'));
    } catch {
      // ignore quota error
    }

    if (selectedNews?.id === deletedId) setSelectedNews(null);
    if (previewNews?.id === deletedId) setPreviewNews(null);
    showToast(`ลบข่าว "${deletedTitle}" เรียบร้อยแล้ว`);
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

  // Handle Cover Image upload change (converts & compresses to persistent Data URL for localStorage)
  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';

    const reader = new FileReader();
    reader.onload = (ev) => {
      const rawDataUrl = ev.target?.result;
      if (typeof rawDataUrl !== 'string') return;

      const img = new Image();
      img.onload = () => {
        try {
          const MAX_WIDTH = 960;
          const MAX_HEIGHT = 540;
          let { width, height } = img;
          const ratio = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height, 1);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.72);
          const approxKB = Math.round((compressedDataUrl.length * 3) / 4 / 1024);

          setFormData((prev) => ({
            ...prev,
            image: compressedDataUrl,
            imageName: file.name,
            imageSize: approxKB >= 1024 ? `${(approxKB / 1024).toFixed(1)} MB` : `${approxKB} KB`
          }));
          showToast(`อัปโหลดและบีบอัดรูปภาพ ${file.name} สำเร็จ (พร้อมบันทึกถาวร)`);
        } catch {
          setFormData((prev) => ({
            ...prev,
            image: rawDataUrl,
            imageName: file.name,
            imageSize: `${(file.size / (1024 * 1024)).toFixed(1)} MB`
          }));
          showToast(`อัปโหลดรูปภาพ ${file.name} สำเร็จ`);
        }
      };
      img.onerror = () => {
        showToast('ไม่สามารถอ่านไฟล์รูปภาพนี้ได้ กรุณาเลือกไฟล์ JPG, PNG หรือ WebP');
      };
      img.src = rawDataUrl;
    };
    reader.readAsDataURL(file);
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
      <div className="space-y-4 font-thai text-[18px] text-slate-800 pb-12 animate-in fade-in duration-150">
        {/* Navigation Breadcrumb */}
        <button
          type="button"
          onClick={() => setCurrentView('list')}
          className="inline-flex items-center gap-1.5 text-blue-600 hover:text-blue-800 text-[14px] font-medium transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>กลับไปหน้าสตูดิโอจัดการข่าวสาร</span>
        </button>

        {/* Top Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <AdminRibbonHeader
            icon={Newspaper}
            title={isEdit ? 'แก้ไขเนื้อหาข่าวสาร' : 'สร้างข่าวสารและประชาสัมพันธ์ใหม่'}
            badge={`ID: ${formData.newsId || 'NEWS-2569-042'}`}
          />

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
    <div className="space-y-6 font-thai text-[18px] text-slate-800 pb-12">
      {/* 1. TOP HEADER (Clean Open Header — No Dark Blue Card) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
        <AdminRibbonHeader
          icon={Newspaper}
          title="จัดการข่าวสารและประกาศองค์กร"
        />

        {/* Header Actions */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start md:self-center">
          {/* Quota Badge แสดงจำนวนข่าวปัจจุบัน / สูงสุด 10 ข่าว */}
          <span
            className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-[15.5px] font-bold ${
              isNewsLimitReached
                ? 'bg-amber-50 text-amber-800 border-amber-200'
                : 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
            }`}
            title="จำนวนข่าวที่สามารถแสดงผลไปยังหน้าผู้ใช้งานได้สูงสุด 10 ข่าว"
          >
            <Newspaper className="w-4 h-4 shrink-0" />
            <span>
              {totalCount} / {MAX_NEWS_ITEMS} ข่าว
            </span>
          </span>

          {/* Live Portal Shortcut Button */}
          <button
            type="button"
            onClick={() => setPreviewNews(newsList[0])}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] font-bold text-[16px] shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            title="ดูตัวอย่างมุมมองพนักงาน"
          >
            <ExternalLink className="w-4 h-4 text-[#1D74E8]" />
            <span>ดูหน้าประกาศจริง</span>
          </button>

          {/* Primary Create Button (ปิดการใช้งานเมื่อครบ 10 ข่าว) */}
          <button
            type="button"
            onClick={handleOpenCreate}
            disabled={isNewsLimitReached}
            title={
              isNewsLimitReached
                ? `ครบจำนวนสูงสุด ${MAX_NEWS_ITEMS} ข่าวแล้ว กรุณาลบข่าวเดิมก่อนเพิ่มข่าวใหม่`
                : `เขียนข่าวใหม่ (เพิ่มได้อีก ${remainingNewsSlots} ข่าว)`
            }
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-[16.5px] transition-all duration-150 ${
              isNewsLimitReached
                ? 'bg-slate-200 text-slate-500 border border-slate-300 cursor-not-allowed'
                : 'bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 cursor-pointer active:scale-[0.98]'
            }`}
          >
            <Plus className="w-4.5 h-4.5 stroke-[2.5]" />
            <span>{isNewsLimitReached ? `ครบ ${MAX_NEWS_ITEMS} ข่าวแล้ว` : 'เขียนข่าวใหม่'}</span>
          </button>
        </div>
      </div>

      {/* แถบแจ้งเตือนเมื่อครบจำนวนสูงสุด 10 ข่าว */}
      {isNewsLimitReached && (
        <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-amber-900 shadow-2xs">
          <div className="flex items-start sm:items-center gap-2.5">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <div className="text-[17px] leading-snug">
              <span className="font-bold">ไม่สามารถเพิ่มข่าวใหม่ได้ (ครบจำนวนสูงสุด {MAX_NEWS_ITEMS}/{MAX_NEWS_ITEMS} ข่าว)</span>
              <span className="text-amber-800"> — ข่าวสารทั้งหมดจะนำไปแสดงที่หน้าผู้ใช้งาน กรุณาลบข่าวเดิมอย่างน้อย 1 ข่าวก่อนเพิ่มข่าวใหม่</span>
            </div>
          </div>
        </div>
      )}

      {/* 2. STAT METRIC CARDS (Vibrant Gradient Solid Cards — Matching Reference Style) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            id: 'all',
            title: 'ข่าวสารทั้งหมด',
            value: totalCount,
            unit: `/ ${MAX_NEWS_ITEMS} ฉบับ`,
            pillText: isNewsLimitReached ? 'เต็มโควตาแล้ว' : `เพิ่มได้อีก ${remainingNewsSlots}`,
            footerRight: statusFilter === 'all' && categoryFilter === 'all' ? '✓ กรองอยู่' : '4 หมวดหมู่ในระบบ',
            isActive: statusFilter === 'all' && categoryFilter === 'all',
            onClick: () => { setStatusFilter('all'); setCategoryFilter('all'); },
            icon: <Newspaper className="w-7.5 h-7.5 stroke-[2] text-white/95" />,
            gradient: 'from-[#6282FA] to-[#4A68E6]',
            shadow: 'shadow-[0_6px_18px_-6px_rgba(74,104,230,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(74,104,230,0.58)]',
            activeRing: 'ring-2 ring-offset-2 ring-[#4A68E6]/60'
          },
          {
            id: 'published',
            title: 'เผยแพร่ออนไลน์',
            value: publishedCount,
            unit: 'เรื่อง',
            pillText: 'สดบนระบบ',
            pillDot: true,
            footerRight: statusFilter === 'published' ? '✓ กรองอยู่' : `${totalCount > 0 ? Math.round((publishedCount / totalCount) * 100) : 0}% ออนไลน์`,
            isActive: statusFilter === 'published',
            onClick: () => { setStatusFilter('published'); setCategoryFilter('all'); },
            icon: <CheckCircle2 className="w-7.5 h-7.5 stroke-[2] text-white/95" />,
            gradient: 'from-[#6CC7FB] to-[#47B2F5]',
            shadow: 'shadow-[0_6px_18px_-6px_rgba(71,178,245,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(71,178,245,0.58)]',
            activeRing: 'ring-2 ring-offset-2 ring-[#47B2F5]/60'
          },
          {
            id: 'scheduled',
            title: 'ตั้งเวลาอัตโนมัติ',
            value: scheduledCount,
            unit: 'รายการ',
            pillText: 'รอปล่อย',
            footerRight: statusFilter === 'scheduled' ? '✓ กรองอยู่' : 'ฉบับถัดไป 8 ม.ค.',
            isActive: statusFilter === 'scheduled',
            onClick: () => { setStatusFilter('scheduled'); setCategoryFilter('all'); },
            icon: <Clock className="w-7.5 h-7.5 stroke-[2] text-white/95" />,
            gradient: 'from-[#25DCE0] to-[#12C4CE]',
            shadow: 'shadow-[0_6px_18px_-6px_rgba(18,196,206,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(18,196,206,0.58)]',
            activeRing: 'ring-2 ring-offset-2 ring-[#12C4CE]/60'
          },
          {
            id: 'popular',
            title: 'ยอดการเข้าชมรวม',
            value: totalViews.toLocaleString(),
            unit: 'วิว',
            pillText: '94% อ่านจบ',
            footerRight: sortBy === 'popular' ? '✓ ยอดนิยม' : 'คลิกจัดอันดับ',
            isActive: sortBy === 'popular',
            onClick: () => { setSortBy('popular'); showToast('เรียงตามยอดเข้าชมสูงสุด'); },
            icon: <TrendingUp className="w-7.5 h-7.5 stroke-[2] text-white/95" />,
            gradient: 'from-[#2CD9B8] to-[#17BEA0]',
            shadow: 'shadow-[0_6px_18px_-6px_rgba(23,190,160,0.45)] hover:shadow-[0_12px_26px_-8px_rgba(23,190,160,0.58)]',
            activeRing: 'ring-2 ring-offset-2 ring-[#17BEA0]/60'
          }
        ].map((card) => (
          <button
            key={card.id}
            type="button"
            onClick={card.onClick}
            className={`group relative overflow-hidden text-left w-full rounded-xl bg-gradient-to-br ${card.gradient} text-white px-5 py-4 cursor-pointer transition-all duration-200 hover:-translate-y-0.5 focus:outline-none ${card.shadow} ${
              card.isActive ? `${card.activeRing} -translate-y-0.5` : ''
            }`}
          >
            <span className="pointer-events-none absolute -top-10 -left-10 w-36 h-36 rounded-full bg-white/12" />
            <span className="pointer-events-none absolute -bottom-12 -right-8 w-36 h-36 rounded-full bg-black/8" />

            <div className="relative z-10 flex flex-col justify-between h-full gap-3">
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex items-baseline gap-1.5 flex-wrap">
                    <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                      {card.value}
                    </span>
                    <span className="text-[15px] text-white/90 font-semibold">
                      {card.unit}
                    </span>
                  </div>
                  <div className="text-[16.5px] font-bold text-white leading-snug mt-1.5 truncate">
                    {card.title}
                  </div>
                </div>
                <div className="shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
              </div>

              <div className="pt-2 border-t border-white/25 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[13px] font-bold bg-white/20 text-white">
                  {card.pillDot && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  )}
                  <span>{card.pillText}</span>
                </span>

                <span className="text-[13.5px] font-semibold text-white/90 truncate">
                  {card.footerRight}
                </span>
              </div>
            </div>
          </button>
        ))}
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
           VIEW MODE A: CLEAN MODERN COURSE/NEWS CARDS GRID (Matching Reference)
           =================================================================== */
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4.5">
          {filteredNews.length > 0 ? (
            filteredNews.map((item) => {
              const isPublished = item.status === 'published';
              const isScheduled = item.status === 'scheduled';

              const catIconBg =
                item.category === 'ข่าวอบรม'
                  ? 'bg-[#1D74E8]'
                  : item.category === 'พัฒนาบุคลากร'
                  ? 'bg-emerald-500'
                  : item.category === 'ประชาสัมพันธ์'
                  ? 'bg-amber-500'
                  : 'bg-sky-500';

              return (
                <div
                  key={item.id}
                  className="bg-white rounded-[20px] border border-[#EAECEF] shadow-[0_2px_10px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] hover:-translate-y-0.5 transition-all duration-200 p-3 flex flex-col justify-between group"
                >
                  <div>
                    {/* 1. Inset Rounded Cover Image (Matching Reference Card Header) */}
                    <div
                      onClick={() => setPreviewNews(item)}
                      className="relative h-36 rounded-[14px] overflow-hidden bg-slate-100 cursor-pointer"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Top-Left Dark Translucent Pill Badge (like "20 Question" / "12 Chapters") */}
                      <div className="absolute top-2.5 left-2.5">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1E293B]/75 backdrop-blur-xs text-white font-semibold text-[12.5px]">
                          <Eye className="w-3.5 h-3.5 text-sky-200" />
                          <span>{item.views ? item.views.toLocaleString() : '0'} วิว</span>
                        </span>
                      </div>

                      {/* Top-Right Pin Toggle Button */}
                      <div className="absolute top-2.5 right-2.5">
                        <button
                          type="button"
                          onClick={(e) => handleTogglePin(e, item)}
                          className={`w-7.5 h-7.5 rounded-lg flex items-center justify-center backdrop-blur-xs transition-all cursor-pointer shadow-xs ${
                            item.isPinned
                              ? 'bg-amber-400 text-slate-950'
                              : 'bg-white/85 hover:bg-white text-slate-600'
                          }`}
                          title={item.isPinned ? 'คลิกเพื่อยกเลิกการปักหมุด' : 'คลิกเพื่อปักหมุดข่าวนี้'}
                        >
                          <Star className={`w-3.5 h-3.5 ${item.isPinned ? 'fill-slate-950' : ''}`} />
                        </button>
                      </div>
                    </div>

                    {/* 2. Card Body */}
                    <div className="px-1 pt-3.5 space-y-2.5">
                      {/* Meta Type Line (like "[icon] Quiz • Certified") */}
                      <div className="flex items-center gap-2 text-[14px] flex-wrap">
                        <span className={`w-5 h-5 rounded-md ${catIconBg} text-white flex items-center justify-center shrink-0`}>
                          <Newspaper className="w-3 h-3" />
                        </span>
                        <span className="font-semibold text-[#64748B] truncate">
                          {item.category}
                        </span>
                        <span className="text-slate-300">•</span>
                        {isPublished ? (
                          <span className="inline-flex items-center gap-1 font-bold text-emerald-700 text-[13.5px]">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                            <span>เผยแพร่แล้ว</span>
                          </span>
                        ) : isScheduled ? (
                          <span className="inline-flex items-center gap-1 font-bold text-[#1D74E8] text-[13.5px]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>ตั้งเวลา</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 font-bold text-amber-700 text-[13.5px]">
                            <Clock className="w-3.5 h-3.5" />
                            <span>ฉบับร่าง</span>
                          </span>
                        )}
                      </div>

                      {/* Bold 2-Line Title */}
                      <h3
                        onClick={() => setPreviewNews(item)}
                        className="text-[18px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-snug cursor-pointer line-clamp-2 min-h-[46px]"
                        title={item.title}
                      >
                        {item.title}
                      </h3>

                      {/* Subtle 1-Line Summary */}
                      <p className="text-[14.5px] text-[#64748B] leading-snug line-clamp-1">
                        {item.summary}
                      </p>

                      {/* Soft Gray Pill Chips (Matching Reference "[UI/UX Design] [Urgent]") */}
                      <div className="flex items-center gap-1.5 flex-wrap pt-0.5">
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#F3F4F6] text-[#4B5563] text-[13px] font-semibold">
                          {item.date}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-lg bg-[#F3F4F6] text-[#4B5563] text-[13px] font-semibold truncate max-w-[140px]">
                          {item.readTime || '3 นาทีอ่าน'}
                        </span>
                        {item.isPinned && (
                          <span className="px-2.5 py-0.5 rounded-lg bg-amber-50 text-amber-700 text-[13px] font-bold">
                            ปักหมุด
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 3. Footer Row (Author + Friendly Soft-Pastel Action Buttons) */}
                  <div className="px-1 pt-3 mt-3 border-t border-[#F1F5F9] space-y-2.5">
                    <div className="text-[13.5px] font-semibold text-[#64748B] truncate">
                      {item.author || 'ฝ่ายพัฒนาบุคลากร'}
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleOpenEdit(item);
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A]/80 text-[#B45309] text-[13.5px] font-bold transition-all cursor-pointer active:scale-[0.97]"
                          title="แก้ไขเนื้อหาข่าว"
                        >
                          <Edit className="w-3.5 h-3.5 shrink-0" />
                          <span>แก้ไข</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeleteModalNews(item);
                          }}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#FEF2F2] hover:bg-[#FEE2E2] border border-[#FECACA]/80 text-[#DC2626] text-[13.5px] font-bold transition-all cursor-pointer active:scale-[0.97]"
                          title="ลบข่าว"
                        >
                          <Trash2 className="w-3.5 h-3.5 shrink-0" />
                          <span>ลบ</span>
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => setPreviewNews(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#1D74E8] border border-[#BFDBFE] hover:border-[#1D74E8] text-[#1D74E8] hover:text-white font-bold text-[14px] shadow-2xs transition-all cursor-pointer shrink-0 active:scale-[0.97]"
                      >
                        <Eye className="w-4 h-4 shrink-0" />
                        <span>ดูข่าว</span>
                      </button>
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
                            onClick={(e) => {
                              e.stopPropagation();
                              setDeleteModalNews(item);
                            }}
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
            className={`bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden font-thai text-[18px] animate-in zoom-in-95 duration-150 transition-all max-h-[92vh] ${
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
            className="w-full max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-200 p-5.5 space-y-4 animate-in zoom-in-95 duration-150 font-thai text-[18px] text-center"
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
          <h1 className="text-[25px] font-semibold text-[#1E293B]">การแจ้งเตือนระบบ</h1>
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
  return <AdminReports showToast={showToast} />;
}

/* =========================================================================
   SUB-MODULE: USERS & PERMISSIONS MODULE
   ========================================================================= */
function UsersPermissionsModule({ showToast }) {
  return <AdminUsersPermissions showToast={showToast} />;
}

/* =========================================================================
   SUB-MODULE: AUDIT LOG MODULE
   ========================================================================= */
function AuditLogModule({ showToast }) {
  return <AdminAuditLog showToast={showToast} />;
}

/* =========================================================================
   SUB-MODULE: TERMS MODULE
   ========================================================================= */
function TermsModule({ showToast, currentUser }) {
  return <AdminTerms showToast={showToast} currentUser={currentUser} />;
}

/* =========================================================================
   SUB-MODULE: SETTINGS MODULE
   ========================================================================= */
function SettingsModule({ showToast, currentUser }) {
  return <AdminSettings showToast={showToast} currentUser={currentUser} />;
}

