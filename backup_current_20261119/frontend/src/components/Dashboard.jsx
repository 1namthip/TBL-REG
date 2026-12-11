import React, { useState, useEffect } from 'react';
import {
  Bell,
  Calendar,
  CalendarDays,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  User,
  GraduationCap,
  Search,
  LayoutGrid,
  LogOut,
  Megaphone,
  ShieldCheck,
  ArrowRight,
  FileCheck,
  Folder,
  CheckCircle2,
  Clock,
  Eye,
  Award,
  BookOpen,
  Filter,
  X,
  Menu,
  TrendingUp,
  Check,
  AlertCircle,
  FileText,
  BarChart3,
  Trophy,
  ExternalLink,
  MapPin,
  Download
} from 'lucide-react';

import heroWarehouseFleetImg from '../assets/hero-warehouse-fleet.jpg';
import userAvatarFemaleImg from '../assets/user-avatar-female.jpg';
import warehouseBannerImg from '../assets/warehouse-banner.jpg';
import newsBannerImg from '../assets/news-banner.jpg';
import tblLogo from '../assets/tbl-logo.png';
import tblRegLogo from '../assets/tbl-reg-logo.png';

export default function Dashboard({ onLogout, currentUser, onNavigateToAdmin }) {
  // Navigation & Dropdowns
  // activeMenu: 'home' | 'learning-history' | 'schedule' | 'grades' | 'projects' | 'news'
  const [activeMenu, setActiveMenu] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [learningDropdownOpen, setLearningDropdownOpen] = useState(false);
  const [otherDropdownOpen, setOtherDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Announcement Carousel with Auto-play
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);

  // Modals: 'announcement' | 'registration' | 'schedule' | 'grades' | 'projects' | 'profile' | 'competency'
  const [activeModal, setActiveModal] = useState(null);
  const [projectFilter, setProjectFilter] = useState('all');

  // Employee Information
  const empInfo = {
    id: (currentUser && currentUser.employeeId) || 'EMP-640821',
    name: (currentUser && currentUser.name) || 'นาย สุทธิพงษ์ วิริยะสกุล',
    dept: (currentUser && currentUser.department) || 'สายปฏิบัติการขนส่งและกระจายสินค้า',
    role: 'เจ้าหน้าที่บริหารงานขนส่งอาวุโส',
    email: 'suttipong.v@tbl.co.th',
    phone: '02-785-5555 ต่อ 4082'
  };

  // Announcements Data
  const announcements = [
    {
      id: 1,
      badge: 'ข่าวสารองค์กร',
      date: '20 ตุลาคม 2568',
      division: 'กิจกรรมองค์กร',
      titleLine1: 'TBL มุ่งสู่การเติบโต',
      titleLine2: 'อย่างยั่งยืน',
      subtitle: 'พร้อมพัฒนาศักยภาพบุคลากร สู่องค์กรการศึกษาและการขนส่งชั้นนำ',
      image: heroWarehouseFleetImg,
      fullContent: `บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL) มุ่งมั่นขับเคลื่อนองค์กรสู่การเติบโตอย่างยั่งยืน (Sustainable Logistics Growth 2026) โดยผนวกแนวคิดเศรษฐกิจสีเขียวและนวัตกรรมดิจิทัลเข้ากับกระบวนการทำงานในทุกมิติ

คณะผู้บริหารพร้อมด้วยทีมงานวิศวกรรมขนส่งและคลังสินค้า ได้ร่วมกันเปิดโครงการยกระดับมาตรฐานคุณภาพชีวิตและศักยภาพบุคลากร TBL ทั่วประเทศ จัดหลักสูตรฝึกอบรมทักษะยุคใหม่ เสริมสร้างความปลอดภัย Zero Accident และการบริหารจัดการพลังงานสะอาด เพื่อก้าวสู่องค์กรโลจิสติกส์ชั้นนำระดับภูมิภาคอย่างมั่นคง`
    },
    {
      id: 2,
      badge: 'ความปลอดภัย & มาตรฐาน',
      date: '15 พฤศจิกายน 2568',
      division: 'มาตรฐานความปลอดภัย',
      titleLine1: 'ยกระดับความปลอดภัย',
      titleLine2: 'มาตรฐานระดับสากล',
      subtitle: 'พิธีปล่อยขบวนรถขนส่งใหม่และกิจกรรมส่งเสริมมาตรฐานความปลอดภัย TBL',
      image: newsBannerImg,
      fullContent: `TBL จัดพิธีปล่อยขบวนรถขนส่งล็อตใหม่ที่ติดตั้งระบบ Telematics และกล้องตรวจจับพฤติกรรมการขับขี่ AI รอบคัน เพื่อเป้าหมายอุบัติเหตุเป็นศูนย์ (Zero Accident) บนทุกเส้นทางการขนส่งทั่วประเทศ พร้อมมอบรางวัลพนักงานขับขี่ดีเด่นประจำปี`
    },
    {
      id: 3,
      badge: 'นวัตกรรมองค์กร',
      date: '1 มกราคม 2568',
      division: 'คลังสินค้าและโลจิสติกส์',
      titleLine1: 'เปิดศูนย์กระจายสินค้าอัจฉริยะ',
      titleLine2: 'Smart Logistics Center',
      subtitle: 'ผสานเทคโนโลยีคลังสินค้าอัตโนมัติ AS/RS และพลังงานสะอาด Solar Rooftop',
      image: warehouseBannerImg,
      fullContent: `เปิดศูนย์กระจายสินค้าอัจฉริยะแห่งใหม่ เพิ่มขีดความสามารถในการจัดเก็บและกระจายสินค้าด้วยระบบอัตโนมัติ รองรับขบวนรถบรรทุกขนส่ง TBL ได้พร้อมกันกว่า 50 คัน ลดระยะเวลาการขนถ่ายสินค้าลง 35%`
    }
  ];

  const currentAnnouncement = announcements[announcementIndex];

  // Auto-slide effect
  useEffect(() => {
    if (isCarouselHovered) return;
    const timer = setInterval(() => {
      setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [isCarouselHovered, announcements.length]);

  const handlePrevAnnouncement = () => {
    setAnnouncementIndex((prev) => (prev === 0 ? announcements.length - 1 : prev - 1));
  };

  const handleNextAnnouncement = () => {
    setAnnouncementIndex((prev) => (prev + 1) % announcements.length);
  };

  // Registered Courses Data
  const registeredCourses = [
    {
      code: '002211-3',
      name: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
      credits: '3 (3-0-6)',
      section: 'Sec 01',
      day: 'วันศุกร์',
      time: '09:00 - 12:00 น.',
      room: 'ห้อง COLA 209',
      instructor: 'ผศ.ดร.A0123',
      grade: 'B+',
      status: 'ลงทะเบียนแล้ว'
    },
    {
      code: '002212-1',
      name: 'การคลังและการงบประมาณภาครัฐ',
      credits: '3 (3-0-6)',
      section: 'Sec 01',
      day: 'วันอังคาร',
      time: '13:00 - 16:00 น.',
      room: 'ห้อง COLA 305',
      instructor: 'รศ.ดร.A321',
      grade: 'A',
      status: 'ลงทะเบียนแล้ว'
    },
    {
      code: 'CP-401',
      name: 'ปัญญาประดิษฐ์และวิทยาการข้อมูลเพื่องานโลจิสติกส์',
      credits: '3 (2-2-5)',
      section: 'Sec 01',
      day: 'วันอังคาร',
      time: '17:00 - 20:00 น. (ภาคค่ำ)',
      room: 'ห้อง IT-301',
      instructor: 'ผศ.B234',
      grade: 'A',
      status: 'ลงทะเบียนแล้ว'
    },
    {
      code: 'TBL-101',
      name: 'มาตรฐานความปลอดภัยในการปฏิบัติงานและขนส่ง (Zero Accident)',
      credits: '3 หน่วยกิต',
      section: 'Sec 01',
      day: 'วันจันทร์',
      time: '09:00 - 12:00 น.',
      room: 'ห้องอบรม 3 TBL',
      instructor: 'ทีมวิศวกรรมความปลอดภัย',
      grade: 'A',
      status: 'ผ่านการอบรม 100%'
    }
  ];

  // Projects Data
  const projectsData = [
    {
      id: 'PJ-01',
      name: 'ระบบบริหารจัดการตารางเดินรถอัจฉริยะ (AI Route Optimization)',
      dept: 'สายปฏิบัติการขนส่ง & กองยานพาหนะ',
      status: 'completed',
      statusLabel: 'สำเร็จแล้ว (Completed)',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      progress: 100,
      lead: empInfo.name,
      dueDate: '31 ม.ค. 2568'
    },
    {
      id: 'PJ-02',
      name: 'ระบบเชื่อมต่อข้อมูล Telematics และ IoT Fleet Tracking',
      dept: 'ฝ่ายเทคโนโลยีสารสนเทศ',
      status: 'completed',
      statusLabel: 'สำเร็จแล้ว (Completed)',
      statusColor: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      progress: 100,
      lead: 'ทีมพัฒนาระบบ IoT TBL',
      dueDate: '28 ก.พ. 2568'
    },
    {
      id: 'PJ-03',
      name: 'โครงการติดตั้งพลังงานสะอาด Solar Rooftop ศูนย์กระจายสินค้า',
      dept: 'ฝ่ายวิศวกรรมอาคารและคลังสินค้า',
      status: 'in_progress',
      statusLabel: 'กำลังดำเนินการ (In Progress)',
      statusColor: 'bg-blue-50 text-[#2B65B6] border-blue-200',
      progress: 85,
      lead: 'ฝ่ายวิศวกรรมคลังสินค้า',
      dueDate: '30 เม.ย. 2568'
    }
  ];

  const filteredProjects = projectsData.filter((p) => {
    if (projectFilter === 'all') return true;
    return p.status === projectFilter;
  });

  // Notifications
  const notifications = [
    { id: 1, title: 'ตารางเรียนภาคค่ำวิชา CP-401 ยืนยันเวลา 17:00-20:00 น.', time: '10 นาทีที่แล้ว' },
    { id: 2, title: 'ผลการลงทะเบียนเรียนประจำภาคเรียนที่ 1/2568 ได้รับการอนุมัติแล้ว', time: '1 ชั่วโมงที่แล้ว' },
    { id: 3, title: 'ใบรับรองการฝึกอบรมความปลอดภัย Zero Accident พร้อมให้ดาวน์โหลด', time: '1 วันที่แล้ว' }
  ];

  return (
    <div className="min-h-screen bg-[#F7F9FC] font-thai text-[#1E293B] flex flex-col antialiased">
      {/* =========================================================================
          TOP CORPORATE NAVIGATION BAR (Navy Blue: #142B4A, Royal Blue: #2B65B6)
          ========================================================================= */}
      <header className="bg-[#142B4A] text-white sticky top-0 z-40 shadow-xs border-b border-[#1D3D66]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Left: Brand Logo & Navigation Links */}
          <div className="flex items-center gap-6">
            {/* Logo (Transparent) */}
            <div
              className="flex items-center gap-3 cursor-pointer select-none"
              onClick={() => setActiveMenu('home')}
            >
              <img src={tblRegLogo} alt="TBL REG Logo" className="h-8.5 w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]" />
              <div className="flex items-center">
                <span className="hidden sm:inline-block text-[15px] text-blue-200/90 font-medium ml-2 border-l border-white/20 pl-3">
                  ระบบบริหารการศึกษาและทะเบียนพนักงาน
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1.5 text-[17px]">
              {/* 1. หน้าหลัก */}
              <button
                onClick={() => setActiveMenu('home')}
                className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-semibold transition-colors cursor-pointer ${
                  activeMenu === 'home'
                    ? 'bg-[#2B65B6] text-white shadow-2xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <span>หน้าหลัก</span>
              </button>

              {/* 2. ตรวจสอบประวัติการเรียนรู้ (Full Page View) */}
              <button
                onClick={() => setActiveMenu('learning-history')}
                className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                  activeMenu === 'learning-history'
                    ? 'bg-[#2B65B6] text-white font-semibold shadow-2xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <GraduationCap size={16} className="text-blue-300" />
                <span>ตรวจสอบประวัติการเรียนรู้</span>
              </button>

              {/* 3. ตารางเรียน/สอบ */}
              <button
                onClick={() => setActiveMenu('schedule')}
                className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                  activeMenu === 'schedule'
                    ? 'bg-[#2B65B6] text-white font-semibold shadow-2xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <BookOpen size={16} className="text-blue-300" />
                <span>ตารางเรียน/สอบ</span>
              </button>

              {/* 4. ผลการเรียน */}
              <button
                onClick={() => setActiveMenu('grades')}
                className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                  activeMenu === 'grades'
                    ? 'bg-[#2B65B6] text-white font-semibold shadow-2xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <Award size={16} className="text-blue-300" />
                <span>ผลการเรียน (GPA)</span>
              </button>

              {/* 5. ข่าวสารองค์กร */}
              <button
                onClick={() => setActiveMenu('news')}
                className={`px-3.5 py-1.5 rounded-lg flex items-center gap-1.5 font-medium transition-colors cursor-pointer ${
                  activeMenu === 'news'
                    ? 'bg-[#2B65B6] text-white font-semibold shadow-2xs'
                    : 'text-slate-200 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                <Megaphone size={16} className="text-blue-300" />
                <span>ข่าวสารองค์กร</span>
              </button>
            </nav>
          </div>

          {/* Right: Date, Notifications, Profile */}
          <div className="flex items-center gap-3 sm:gap-4 text-[16px]">
            {onNavigateToAdmin && (
              <button
                onClick={onNavigateToAdmin}
                className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600/30 hover:bg-blue-600/50 text-blue-200 hover:text-white text-[15px] font-semibold transition-colors cursor-pointer border border-blue-400/40"
                title="สลับกลับสู่มุมมองผู้ดูแลระบบ"
              >
                <Eye size={15} />
                <span>มุมมองผู้ดูแลระบบ (Admin)</span>
              </button>
            )}

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setNotificationsOpen(!notificationsOpen)}
                className="p-2 text-white/90 hover:text-white hover:bg-white/10 rounded-full transition-colors relative cursor-pointer"
                title="การแจ้งเตือน"
              >
                <Bell size={18} />
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white font-bold text-[11px] rounded-full flex items-center justify-center ring-2 ring-[#142B4A]">
                  3
                </span>
              </button>

              {/* Notification Dropdown */}
              {notificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-[#E5EAF1] text-[#1E293B] p-3 z-50 animate-in fade-in duration-150">
                  <div className="flex items-center justify-between pb-2 border-b border-[#E5EAF1] px-1">
                    <span className="font-bold text-[18px] text-[#1E293B]">การแจ้งเตือน</span>
                    <span className="text-[13px] font-bold text-[#2B65B6] bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">
                      ใหม่ 3 รายการ
                    </span>
                  </div>
                  <div className="divide-y divide-[#E5EAF1] my-1 max-h-72 overflow-y-auto">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="py-2.5 px-2 rounded-lg transition-colors cursor-pointer hover:bg-slate-50"
                      >
                        <p className="text-[16px] text-[#1E293B] leading-snug">{n.title}</p>
                        <span className="text-[13px] text-[#64748B] mt-0.5 block">{n.time}</span>
                      </div>
                    ))}
                  </div>
                  <div className="pt-2 border-t border-[#E5EAF1] text-center">
                    <button
                      onClick={() => setNotificationsOpen(false)}
                      className="text-[15px] font-semibold text-[#2B65B6] hover:underline cursor-pointer"
                    >
                      ทำเครื่องหมายว่าอ่านแล้วทั้งหมด
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Employee ID & Avatar */}
            <div className="relative">
              <button
                onClick={() => setUserMenuOpen(!userMenuOpen)}
                className="flex items-center gap-2.5 pl-2 cursor-pointer group"
              >
                <div className="hidden sm:block text-right leading-tight">
                  <div className="font-bold text-white text-[16px] group-hover:text-blue-200 transition-colors">
                    {empInfo.name}
                  </div>
                  <div className="text-[13px] text-blue-200/80 font-mono">
                    {empInfo.id}
                  </div>
                </div>
                <div className="w-9 h-9 rounded-full overflow-hidden border-2 border-white/80 shadow-xs shrink-0">
                  <img
                    src={userAvatarFemaleImg}
                    alt={empInfo.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </button>

              {/* User Dropdown */}
              {userMenuOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-[#E5EAF1] text-[#1E293B] p-2 z-50">
                  <div className="px-3 py-2 border-b border-[#E5EAF1]">
                    <p className="text-[17px] font-bold text-[#1E293B]">{empInfo.name}</p>
                    <p className="text-[14px] font-semibold text-[#2B65B6] font-mono">{empInfo.id}</p>
                    <p className="text-[13px] text-[#64748B] mt-0.5">{empInfo.dept}</p>
                  </div>
                  <div className="py-1 text-[16px]">
                    <button
                      onClick={() => {
                        setActiveModal('profile');
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer text-slate-700 hover:bg-slate-50"
                    >
                      <User size={16} className="text-slate-500" />
                      <span>ข้อมูลส่วนตัวบุคลากร</span>
                    </button>
                    <button
                      onClick={() => {
                        setActiveModal('competency');
                        setUserMenuOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 rounded-lg flex items-center gap-2 cursor-pointer text-slate-700 hover:bg-slate-50"
                    >
                      <Award size={16} className="text-amber-500" />
                      <span>Competency Matrix</span>
                    </button>
                  </div>
                  <div className="pt-1 border-t border-[#E5EAF1] space-y-1">
                    {onNavigateToAdmin && (
                      <button
                        onClick={onNavigateToAdmin}
                        className="w-full text-left px-3 py-2 text-[16px] text-blue-600 hover:bg-blue-50 rounded-lg flex items-center gap-2 font-bold cursor-pointer"
                      >
                        <Eye size={16} className="text-blue-500" />
                        <span>กลับสู่มุมมอง Admin</span>
                      </button>
                    )}
                    <button
                      onClick={onLogout}
                      className="w-full text-left px-3 py-2 text-[16px] text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 font-bold cursor-pointer"
                    >
                      <LogOut size={16} className="text-rose-500" />
                      <span>ออกจากระบบ</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-white hover:bg-white/10 rounded-lg cursor-pointer"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>

        {/* Mobile Submenu Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0F223D] px-4 py-3 space-y-1.5 border-t border-white/10 text-[17px]">
            <button
              onClick={() => { setActiveMenu('home'); setMobileMenuOpen(false); }}
              className={`w-full text-left py-2 px-3 rounded-lg ${activeMenu === 'home' ? 'bg-[#2B65B6] text-white font-bold' : 'text-slate-200'}`}
            >
              หน้าหลัก
            </button>
            <button
              onClick={() => { setActiveMenu('learning-history'); setMobileMenuOpen(false); }}
              className={`w-full text-left py-2 px-3 rounded-lg ${activeMenu === 'learning-history' ? 'bg-[#2B65B6] text-white font-bold' : 'text-slate-200'}`}
            >
              ตรวจสอบประวัติการเรียนรู้
            </button>
            <button
              onClick={() => { setActiveMenu('schedule'); setMobileMenuOpen(false); }}
              className={`w-full text-left py-2 px-3 rounded-lg ${activeMenu === 'schedule' ? 'bg-[#2B65B6] text-white font-bold' : 'text-slate-200'}`}
            >
              ตารางเรียน/สอบ
            </button>
            <button
              onClick={() => { setActiveMenu('grades'); setMobileMenuOpen(false); }}
              className={`w-full text-left py-2 px-3 rounded-lg ${activeMenu === 'grades' ? 'bg-[#2B65B6] text-white font-bold' : 'text-slate-200'}`}
            >
              ผลการเรียน (GPA)
            </button>
            <button
              onClick={() => { setActiveMenu('news'); setMobileMenuOpen(false); }}
              className={`w-full text-left py-2 px-3 rounded-lg ${activeMenu === 'news' ? 'bg-[#2B65B6] text-white font-bold' : 'text-slate-200'}`}
            >
              ข่าวสารองค์กร
            </button>
          </div>
        )}
      </header>

      {/* =========================================================================
          VIEW ROUTER FOR EMPLOYEE PORTAL
          ========================================================================= */}
      {activeMenu === 'home' && (
        <>
          {/* Hero Banner Carousel */}
          <section
            className="relative w-full overflow-hidden bg-slate-900 group"
            onMouseEnter={() => setIsCarouselHovered(true)}
            onMouseLeave={() => setIsCarouselHovered(false)}
          >
            <div className="relative w-full h-[280px] sm:h-[340px] md:h-[380px] lg:h-[400px]">
              <img
                src={currentAnnouncement.image}
                alt={currentAnnouncement.titleLine1}
                className="w-full h-full object-cover object-center transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/55 to-transparent" />

              <div className="absolute inset-0 max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 flex flex-col justify-center text-white">
                <div className="max-w-xl space-y-3.5">
                  <div className="inline-flex items-center gap-1.5 bg-[#2B65B6] text-white px-3.5 py-1 rounded-full text-[15px] font-bold shadow-md">
                    <span>📢 {currentAnnouncement.badge}</span>
                  </div>

                  <div className="space-y-0.5">
                    <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight">
                      {currentAnnouncement.titleLine1}
                    </h1>
                    <h2 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight text-white">
                      {currentAnnouncement.titleLine2}
                    </h2>
                  </div>

                  <p className="text-[17px] text-slate-200 font-normal leading-relaxed max-w-lg">
                    {currentAnnouncement.subtitle}
                  </p>

                  <div className="pt-2 flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveModal('announcement')}
                      className="bg-[#2B65B6] hover:bg-blue-700 active:bg-blue-800 text-white font-bold px-5 py-2.5 rounded-full text-[17px] shadow-lg flex items-center gap-2 transition-all cursor-pointer"
                    >
                      <span>อ่านรายละเอียดข่าว</span>
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Slider Arrows */}
              <button
                onClick={handlePrevAnnouncement}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/40 hover:bg-slate-950/70 text-white flex items-center justify-center transition-all cursor-pointer border border-white/20"
                title="ข่าวก่อนหน้า"
              >
                <ChevronLeft size={22} />
              </button>
              <button
                onClick={handleNextAnnouncement}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-slate-950/40 hover:bg-slate-950/70 text-white flex items-center justify-center transition-all cursor-pointer border border-white/20"
                title="ข่าวถัดไป"
              >
                <ChevronRight size={22} />
              </button>
            </div>
          </section>

          {/* Main Dashboard Cards */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-6">
            {/* Employee Learning Status Overview (Requirement 6: สิ่งที่พนักงานต้องทำและต้องรู้) */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 sm:p-6 shadow-xs space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#E2E8F0]">
                <div>
                  <h2 className="text-[22px] font-semibold text-[#1E293B]">
                    สถานะการเรียนรู้ประจำตัวพนักงาน
                  </h2>
                  <p className="text-[17px] text-[#64748B]">
                    หลักสูตรพัฒนาศักยภาพบุคลากร TBL ประจำปี 2568 • {empInfo.name} ({empInfo.id})
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full text-[15px] font-semibold bg-blue-50 text-[#2563EB] border border-blue-200">
                    ความก้าวหน้ารวม 50%
                  </span>
                </div>
              </div>

              {/* 4 Metric Cards: สิ่งที่ต้องเรียน, กำลังเรียน, เรียนครบ, GPA */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
                <div className="p-4 rounded-xl bg-[#F7F9FC] border border-[#E2E8F0]">
                  <span className="text-[16px] text-[#64748B] block">วิชาทั้งหมดในหลักสูตร</span>
                  <div className="text-[28px] font-bold text-[#1E293B] mt-1">8 <span className="text-[17px] font-normal text-[#64748B]">วิชา</span></div>
                  <span className="text-[14px] text-slate-500 mt-0.5 block">24 หน่วยกิตรวม</span>
                </div>

                <div className="p-4 rounded-xl bg-emerald-50/50 border border-emerald-200/70">
                  <span className="text-[16px] text-emerald-800 block">วิชาที่เรียนครบแล้ว</span>
                  <div className="text-[28px] font-bold text-emerald-700 mt-1">4 <span className="text-[17px] font-normal text-emerald-600">วิชา</span></div>
                  <span className="text-[14px] text-emerald-600 mt-0.5 block">ผ่านการประเมิน 100%</span>
                </div>

                <div className="p-4 rounded-xl bg-blue-50/50 border border-blue-200/70">
                  <span className="text-[16px] text-blue-800 block">วิชาที่กำลังศึกษา</span>
                  <div className="text-[28px] font-bold text-[#2563EB] mt-1">1 <span className="text-[17px] font-normal text-blue-600">วิชา</span></div>
                  <span className="text-[14px] text-blue-600 mt-0.5 block">ภาคเรียนที่ 1/2568</span>
                </div>

                <div className="p-4 rounded-xl bg-amber-50/50 border border-amber-200/70">
                  <span className="text-[16px] text-amber-800 block">เกรดเฉลี่ยสะสม (GPA)</span>
                  <div className="text-[28px] font-bold text-amber-700 mt-1">3.82</div>
                  <span className="text-[14px] text-amber-600 mt-0.5 block">ระดับผลการเรียนดีเลิศ</span>
                </div>
              </div>

              {/* Next Action Box: คำแนะนำที่ชัดเจนว่าต้องทำอะไรต่อ */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50/80 via-indigo-50/50 to-white border border-blue-200/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#2563EB] text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Clock size={20} />
                  </div>
                  <div>
                    <span className="text-[15px] font-semibold text-[#2563EB] uppercase tracking-wide">
                      กำหนดการเรียนถัดไปของคุณ
                    </span>
                    <h4 className="text-[18px] font-medium text-[#1E293B]">
                      002211-3 แนวคิดและทฤษฎีการบริหารท้องถิ่น • วันศุกร์นี้ 09:00 - 12:00 น.
                    </h4>
                    <span className="text-[15.5px] text-[#64748B]">
                      ห้อง COLA 209 • ผู้สอน: ผศ.ดร.A0123
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveMenu('schedule')}
                  className="tbl-btn-primary self-start sm:self-auto whitespace-nowrap"
                >
                  <Calendar size={17} />
                  <span>ดูตารางเรียนสัปดาห์นี้</span>
                </button>
              </div>
            </div>

            {/* Quick Service Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div
                onClick={() => setActiveMenu('learning-history')}
                className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-blue-50 text-[#2563EB] border border-blue-200/60 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <CalendarDays size={22} />
                  </div>
                  <div>
                    <h3 className="text-[19px] font-medium text-[#1E293B] group-hover:text-[#2563EB] transition-colors">
                      ตรวจสอบประวัติการเรียนรู้
                    </h3>
                    <p className="text-[16px] text-[#64748B] mt-0.5">
                      ดูวิชาที่ลงทะเบียนและประวัติการอบรม
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center shrink-0 group-hover:bg-[#2563EB] group-hover:text-white transition-all">
                  <ArrowRight size={15} />
                </div>
              </div>

              <div
                onClick={() => setActiveMenu('schedule')}
                className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200/60 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen size={22} />
                  </div>
                  <div>
                    <h3 className="text-[19px] font-medium text-[#1E293B] group-hover:text-[#2563EB] transition-colors">
                      ตารางเรียนประจำสัปดาห์
                    </h3>
                    <p className="text-[16px] text-[#64748B] mt-0.5">
                      ดูตารางเรียนภาคปกติและภาคค่ำ
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center shrink-0 group-hover:bg-emerald-600 group-hover:text-white transition-all">
                  <ArrowRight size={15} />
                </div>
              </div>

              <div
                onClick={() => setActiveMenu('grades')}
                className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs hover:shadow-md transition-all cursor-pointer group flex items-center justify-between"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                    <Trophy size={22} />
                  </div>
                  <div>
                    <h3 className="text-[19px] font-medium text-[#1E293B] group-hover:text-[#2563EB] transition-colors">
                      ผลการเรียนและคะแนนสะสม
                    </h3>
                    <p className="text-[16px] text-[#64748B] mt-0.5">
                      เกรดเฉลี่ย GPA 3.82 • 4 รายวิชา
                    </p>
                  </div>
                </div>
                <div className="w-8 h-8 rounded-full bg-slate-50 text-slate-400 flex items-center justify-center shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-all">
                  <ArrowRight size={15} />
                </div>
              </div>
            </div>

            {/* Current Enrolled Courses Snapshot */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between bg-slate-50/60">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-[#2563EB]" />
                  <h2 className="text-[20px] font-semibold text-[#1E293B]">
                    รายวิชาที่กำลังศึกษาในภาคเรียนที่ 1/2568
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveMenu('learning-history')}
                  className="tbl-btn-text"
                >
                  <span>ดูประวัติการเรียนรู้ทั้งหมด</span>
                  <ArrowRight size={15} />
                </button>
              </div>

              <div className="divide-y divide-[#E2E8F0]">
                {registeredCourses.map((c) => (
                  <div key={c.code} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50/70 transition-colors">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#2563EB] border border-blue-200/60 flex items-center justify-center font-bold shrink-0 mt-0.5">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[18px] text-[#1E293B]">
                          <span className="font-semibold text-[#2563EB] mr-2 font-mono">{c.code}</span>
                          <span className="font-medium">{c.name}</span>
                        </div>
                        <div className="text-[16px] text-[#64748B] mt-0.5 flex items-center gap-2 flex-wrap">
                          <span>{c.credits}</span>
                          <span>•</span>
                          <span>{c.day} {c.time}</span>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                            <span>{c.room}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 self-end sm:self-auto">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[14.5px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                        {c.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </>
      )}

      {/* =========================================================================
          VIEW: LEARNING HISTORY (หน้าตรวจสอบประวัติการเรียนรู้ของ Employee)
          ========================================================================= */}
      {activeMenu === 'learning-history' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
          <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h1 className="text-[24px] font-semibold text-[#1E293B]">
                ตรวจสอบประวัติการเรียนรู้และการฝึกอบรม
              </h1>
              <p className="text-[17px] text-[#64748B] mt-0.5">
                บุคลากร: {empInfo.name} ({empInfo.id}) • {empInfo.dept}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveMenu('home')}
              className="tbl-btn-secondary"
            >
              ← กลับหน้าหลัก
            </button>
          </div>

          <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs overflow-hidden">
            <div className="px-5 py-3 border-b border-[#E2E8F0] bg-slate-50/60 flex items-center justify-between">
              <span className="text-[18px] font-semibold text-[#1E293B]">รายการวิชาทั้งหมดในหลักสูตร (4 รายการ)</span>
              <span className="text-[15px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                สถานะ: ผ่านเกณฑ์ครบถ้วน
              </span>
            </div>
            <table className="w-full text-left border-collapse text-[18px]">
              <thead>
                <tr className="bg-slate-50 border-b border-[#E2E8F0] text-slate-700 font-semibold text-[17px]">
                  <th className="py-3 px-4 w-[120px]">รหัสวิชา</th>
                  <th className="py-3 px-4">ชื่อวิชา / ผู้สอน</th>
                  <th className="py-3 px-3 text-center w-[110px]">หน่วยกิต</th>
                  <th className="py-3 px-4">วันและเวลาเรียน</th>
                  <th className="py-3 px-3 text-center w-[90px]">เกรด</th>
                  <th className="py-3 px-3 text-center w-[130px]">สถานะ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {registeredCourses.map((c) => (
                  <tr key={c.code} className="hover:bg-slate-50/70 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-[#2563EB] font-mono">{c.code}</td>
                    <td className="py-3.5 px-4">
                      <div className="font-medium text-[#1E293B]">{c.name}</div>
                      <div className="text-[15px] text-[#64748B] mt-0.5">ผู้สอน: {c.instructor} • {c.room}</div>
                    </td>
                    <td className="py-3.5 px-3 text-center text-slate-700">{c.credits}</td>
                    <td className="py-3.5 px-4 text-slate-700">{c.day} {c.time}</td>
                    <td className="py-3.5 px-3 text-center font-bold text-[#2563EB] font-mono">{c.grade}</td>
                    <td className="py-3.5 px-3 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[14px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                        สำเร็จแล้ว
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      )}

      {/* =========================================================================
          VIEW: SCHEDULE (หน้าตารางเรียน/สอบของ Employee)
          ========================================================================= */}
      {activeMenu === 'schedule' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
          <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 shadow-2xs flex items-center justify-between">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E293B]">ตารางเรียนประจำสัปดาห์ (ภาคเรียนที่ 1/2568)</h1>
              <p className="text-[18px] text-[#64748B] mt-0.5">ตารางเรียนและเวลาสอบของ {empInfo.name}</p>
            </div>
            <button onClick={() => setActiveMenu('home')} className="px-4 py-1.5 rounded-lg border border-[#E5EAF1] bg-white text-[#1E293B] text-[17px] font-semibold hover:bg-slate-50 cursor-pointer">
              ← กลับหน้าหลัก
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 shadow-2xs space-y-3">
              <h2 className="text-[19px] font-bold text-[#1E293B] border-b border-[#E5EAF1] pb-2 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#2B65B6]" />
                <span>วันจันทร์ (Monday)</span>
              </h2>
              <div className="p-3.5 rounded-lg bg-blue-50/60 border border-blue-200/60 space-y-1">
                <div className="font-bold text-[#1E293B]">TBL-101 ความปลอดภัย Zero Accident (09:00 - 12:00 น.)</div>
                <div className="text-[16px] text-[#64748B]">ห้องอบรม 3 ศูนย์ฝึกอบรมบุคลากร TBL</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 shadow-2xs space-y-3">
              <h2 className="text-[19px] font-bold text-[#1E293B] border-b border-[#E5EAF1] pb-2 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#2B65B6]" />
                <span>วันอังคาร (Tuesday)</span>
              </h2>
              <div className="p-3.5 rounded-lg bg-blue-50/60 border border-blue-200/60 space-y-1">
                <div className="font-bold text-[#1E293B]">002212-1 การคลังและการงบประมาณภาครัฐ (13:00 - 16:00 น.)</div>
                <div className="text-[16px] text-[#64748B]">ห้อง COLA 305 • รศ.ดร.A321</div>
              </div>
              <div className="p-3.5 rounded-lg bg-indigo-50/60 border border-indigo-200/60 space-y-1">
                <div className="font-bold text-[#1E293B]">CP-401 ปัญญาประดิษฐ์เพื่องานโลจิสติกส์ (17:00 - 20:00 น. ภาคค่ำ)</div>
                <div className="text-[16px] text-[#64748B]">ห้อง IT-301 • ผศ.B234</div>
              </div>
            </div>

            <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 shadow-2xs space-y-3">
              <h2 className="text-[19px] font-bold text-[#1E293B] border-b border-[#E5EAF1] pb-2 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#2B65B6]" />
                <span>วันศุกร์ (Friday)</span>
              </h2>
              <div className="p-3.5 rounded-lg bg-blue-50/60 border border-blue-200/60 space-y-1">
                <div className="font-bold text-[#1E293B]">002211-3 แนวคิดและทฤษฎีการบริหารท้องถิ่น (09:00 - 12:00 น.)</div>
                <div className="text-[16px] text-[#64748B]">ห้อง COLA 209 • ผศ.ดร.A0123</div>
              </div>
            </div>
          </div>
        </main>
      )}

      {/* =========================================================================
          VIEW: GRADES (หน้าผลการเรียน GPA ของ Employee)
          ========================================================================= */}
      {activeMenu === 'grades' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
          <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 shadow-2xs flex items-center justify-between">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E293B]">ผลการเรียนและเกรดเฉลี่ยสะสม (GPA)</h1>
              <p className="text-[18px] text-[#64748B] mt-0.5">ระดับคะแนนผลสัมฤทธิ์ทางการศึกษาของ {empInfo.name}</p>
            </div>
            <button onClick={() => setActiveMenu('home')} className="px-4 py-1.5 rounded-lg border border-[#E5EAF1] bg-white text-[#1E293B] text-[17px] font-semibold hover:bg-slate-50 cursor-pointer">
              ← กลับหน้าหลัก
            </button>
          </div>

          <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 shadow-2xs flex items-center justify-between">
            <div>
              <div className="text-[16px] text-[#64748B]">เกรดเฉลี่ยสะสมรวม (Cumulative GPA)</div>
              <div className="text-[32px] font-black text-[#2B65B6] mt-0.5">3.82</div>
              <div className="text-[15px] text-emerald-600 font-semibold">ระดับผลการเรียนดีเลิศ (Distinction)</div>
            </div>
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-600 border border-amber-200/60 flex items-center justify-center font-bold">
              <Trophy size={28} />
            </div>
          </div>

          <div className="bg-white rounded-xl border border-[#E5EAF1] shadow-2xs overflow-hidden">
            <table className="w-full text-left border-collapse text-[18px]">
              <thead>
                <tr className="bg-[#F7F9FC] border-b border-[#E5EAF1] text-[#1E293B] font-bold">
                  <th className="py-3.5 px-4">รหัสวิชา</th>
                  <th className="py-3.5 px-4">ชื่อวิชา</th>
                  <th className="py-3.5 px-3 text-center">หน่วยกิต</th>
                  <th className="py-3.5 px-3 text-center">ระดับเกรด</th>
                  <th className="py-3.5 px-3 text-center">ผลการประเมิน</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5EAF1]">
                {registeredCourses.map((c) => (
                  <tr key={c.code} className="hover:bg-slate-50/70">
                    <td className="py-3.5 px-4 font-semibold text-[#2B65B6]">{c.code}</td>
                    <td className="py-3.5 px-4 font-medium text-[#1E293B]">{c.name}</td>
                    <td className="py-3.5 px-3 text-center">{c.credits}</td>
                    <td className="py-3.5 px-3 text-center font-bold text-[#2B65B6]">{c.grade}</td>
                    <td className="py-3.5 px-3 text-center">
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[15px] font-medium bg-emerald-50 text-emerald-700">
                        ผ่านเกณฑ์ (Pass)
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      )}

      {/* =========================================================================
          VIEW: NEWS (หน้ารายละเอียดข่าวสารองค์กร)
          ========================================================================= */}
      {activeMenu === 'news' && (
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
          <div className="bg-white rounded-xl border border-[#E5EAF1] p-5 shadow-2xs flex items-center justify-between">
            <div>
              <h1 className="text-[22px] font-bold text-[#1E293B]">ข่าวสารและประกาศองค์กร TBL</h1>
              <p className="text-[18px] text-[#64748B] mt-0.5">รวมข่าวสารประชาสัมพันธ์ กิจกรรม และกำหนดการสำคัญ</p>
            </div>
            <button onClick={() => setActiveMenu('home')} className="px-4 py-1.5 rounded-lg border border-[#E5EAF1] bg-white text-[#1E293B] text-[17px] font-semibold hover:bg-slate-50 cursor-pointer">
              ← กลับหน้าหลัก
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {announcements.map((a) => (
              <div key={a.id} className="bg-white rounded-xl border border-[#E5EAF1] shadow-2xs overflow-hidden flex flex-col">
                <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
                  <img src={a.image} alt={a.titleLine1} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-md text-[14px] font-semibold bg-blue-50 text-[#2B65B6] border border-blue-200">
                      {a.badge}
                    </span>
                    <h3 className="text-[19px] font-bold text-[#1E293B] mt-2 leading-snug">
                      {a.titleLine1} {a.titleLine2}
                    </h3>
                    <p className="text-[16px] text-[#64748B] mt-1 line-clamp-2">
                      {a.subtitle}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-[#E5EAF1] flex items-center justify-between text-[15px] text-[#64748B]">
                    <span>{a.date}</span>
                    <button
                      onClick={() => {
                        setAnnouncementIndex(announcements.findIndex(item => item.id === a.id));
                        setActiveModal('announcement');
                      }}
                      className="text-[#2B65B6] font-semibold hover:underline cursor-pointer"
                    >
                      อ่านต่อ →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </main>
      )}

      {/* =========================================================================
          MODALS FOR EMPLOYEE
          ========================================================================= */}
      {/* 1. Announcement Detail Modal */}
      {activeModal === 'announcement' && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" onClick={() => setActiveModal(null)}>
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E5EAF1] max-h-[90vh] flex flex-col overflow-hidden text-[18px]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[#E5EAF1] flex items-center justify-between bg-[#142B4A] text-white">
              <div className="flex items-center gap-2">
                <Megaphone size={18} className="text-amber-400" />
                <h3 className="font-bold text-[19px]">รายละเอียดข่าวสารองค์กร TBL</h3>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="aspect-[21/9] rounded-xl overflow-hidden border border-[#E5EAF1]">
                <img src={currentAnnouncement.image} alt={currentAnnouncement.titleLine1} className="w-full h-full object-cover" />
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-md text-[14px] font-semibold bg-blue-50 text-[#2B65B6] border border-blue-200">
                {currentAnnouncement.badge} • {currentAnnouncement.date}
              </span>
              <h2 className="text-[22px] font-bold text-[#1E293B]">
                {currentAnnouncement.titleLine1} {currentAnnouncement.titleLine2}
              </h2>
              <div className="p-4 rounded-xl bg-slate-50 border border-[#E5EAF1] text-[#1E293B] leading-relaxed whitespace-pre-line text-[17px]">
                {currentAnnouncement.fullContent}
              </div>
            </div>
            <div className="px-6 py-3.5 border-t border-[#E5EAF1] bg-[#F7F9FC] flex justify-end">
              <button onClick={() => setActiveModal(null)} className="px-5 py-1.5 rounded-lg bg-[#142B4A] text-white font-semibold">
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Profile Modal */}
      {activeModal === 'profile' && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" onClick={() => setActiveModal(null)}>
          <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-[#E5EAF1] max-h-[90vh] flex flex-col overflow-hidden text-[18px]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[#E5EAF1] flex items-center justify-between bg-[#142B4A] text-white">
              <div className="flex items-center gap-2">
                <User size={18} className="text-blue-300" />
                <h3 className="font-bold text-[19px]">ข้อมูลส่วนตัวบุคลากร (Profile)</h3>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-18 h-18 rounded-full overflow-hidden border-2 border-[#2B65B6] shadow-xs shrink-0">
                  <img src={userAvatarFemaleImg} alt={empInfo.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-[20px] font-bold text-[#1E293B]">{empInfo.name}</h3>
                  <div className="text-[14px] font-semibold px-2.5 py-0.5 rounded-full inline-block mt-0.5 border bg-blue-50 text-[#2B65B6] border-blue-200 font-mono">
                    {empInfo.id}
                  </div>
                  <p className="text-[15px] text-[#64748B] mt-0.5">{empInfo.dept}</p>
                </div>
              </div>
              <div className="p-4 rounded-xl border border-[#E5EAF1] bg-[#F7F9FC] space-y-2 text-[17px]">
                <div className="flex justify-between py-1 border-b border-[#E5EAF1]">
                  <span className="text-[#64748B]">ตำแหน่ง:</span>
                  <span className="font-semibold text-[#1E293B]">{empInfo.role}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#E5EAF1]">
                  <span className="text-[#64748B]">อีเมล:</span>
                  <span className="font-semibold text-[#2B65B6]">{empInfo.email}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-[#64748B]">โทรศัพท์:</span>
                  <span className="font-semibold text-[#1E293B]">{empInfo.phone}</span>
                </div>
              </div>
            </div>
            <div className="px-6 py-3.5 border-t border-[#E5EAF1] bg-[#F7F9FC] flex justify-end">
              <button onClick={() => setActiveModal(null)} className="px-5 py-1.5 rounded-lg bg-[#142B4A] text-white font-semibold">
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Competency Modal */}
      {activeModal === 'competency' && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" onClick={() => setActiveModal(null)}>
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E5EAF1] max-h-[90vh] flex flex-col overflow-hidden text-[18px]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[#E5EAF1] flex items-center justify-between bg-[#142B4A] text-white">
              <div className="flex items-center gap-2">
                <Award size={18} className="text-amber-400" />
                <h3 className="font-bold text-[19px]">ตารางประเมินสมรรถนะ (Competency Matrix)</h3>
              </div>
              <button onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-white">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/60 flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-bold text-[#2B65B6] uppercase">ระดับสมรรถนะรวม (Overall Rating)</div>
                  <div className="text-[28px] font-bold text-[#1E293B]">Level 4 (Advanced)</div>
                  <div className="text-[15px] text-emerald-600 font-semibold">คะแนนเฉลี่ย: 89.2% • ผ่านเกณฑ์ระดับดีเลิศ</div>
                </div>
                <span className="bg-emerald-500 text-white font-bold px-3 py-1 rounded-lg text-[15px]">
                  ✓ Promotable
                </span>
              </div>
              <div className="space-y-3">
                {[
                  { name: 'ความปลอดภัยในการปฏิบัติงานและขนส่ง (Zero Accident)', score: 98 },
                  { name: 'การบริหารจัดการตารางเดินรถและเส้นทาง (Routing)', score: 92 },
                  { name: 'เทคโนโลยีดิจิทัลและระบบไอทีองค์กร', score: 86 },
                  { name: 'การสื่อสารและการแก้ไขปัญหาความขัดแย้ง', score: 88 }
                ].map((s) => (
                  <div key={s.name} className="p-3 rounded-lg border border-[#E5EAF1] space-y-1.5">
                    <div className="flex justify-between text-[16px]">
                      <span className="font-semibold text-[#1E293B]">{s.name}</span>
                      <span className="font-bold text-[#2B65B6]">{s.score}%</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-[#2B65B6] rounded-full" style={{ width: `${s.score}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="px-6 py-3.5 border-t border-[#E5EAF1] bg-[#F7F9FC] flex justify-end">
              <button onClick={() => setActiveModal(null)} className="px-5 py-1.5 rounded-lg bg-[#142B4A] text-white font-semibold">
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-auto px-6 py-4 border-t border-[#E5EAF1] bg-white text-[16px] text-[#64748B] flex flex-col sm:flex-row items-center justify-between gap-2">
        <div>© 2568 บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL) • สงวนลิขสิทธิ์</div>
        <div className="flex items-center gap-3">
          <span>ระบบ TBL REG v2.4.0</span>
          <span>•</span>
          <span className="text-emerald-600 font-semibold">สถานะระบบ: พร้อมใช้งาน</span>
        </div>
      </footer>
    </div>
  );
}
