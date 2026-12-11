import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  Bell,
  Calendar,
  CalendarDays,
  ChevronDown,
  ChevronUp,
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
  Download,
  Printer,
  Smartphone,
  Laptop,
  Save,
  Lock,
  Globe,
  PieChart,
  EyeOff,
  CheckSquare,
  FileSpreadsheet,
  RotateCcw,
  BadgeCheck,
  XCircle,
  AlertTriangle,
  Info
} from 'lucide-react';

import heroWarehouseFleetImg from '../assets/hero-warehouse-fleet.jpg';
import userAvatarFemaleImg from '../assets/user-avatar-female.jpg';
import employeeProfileService from '../services/employeeProfileService';
import employeeAuthService from '../services/employeeAuthService';
import warehouseBannerImg from '../assets/warehouse-banner.jpg';
import newsBannerImg from '../assets/news-banner.jpg';
import tblLogo from '../assets/tbl-logo.png';
import tblRegLogo from '../assets/tbl-reg-white-logo.png';
import FontSizeControl from './FontSizeControl';
import UserScheduleCalendar from './UserScheduleCalendar';
import UserProjectsView from './UserProjectsView';
import UserOpenCoursesView from './UserOpenCoursesView';
import UserLearningCard from './UserLearningCard';
import {
  DEFAULT_TERMS_DOCUMENTS,
  TERMS_UPDATED_EVENT,
  fetchTermsStore,
  acceptTermsDocument,
  getUserAcceptedMap,
  resolveTermsFileUrl,
  formatFileSize,
  pickActiveTermsDoc
} from '../services/termsService';

export default function Dashboard({ onLogout, currentUser, onNavigateToAdmin }) {
  // Navigation & Dropdowns
  // activeMenu: 'home' | 'profile' | 'reg-results' | 'schedule' | 'grades' | 'projects' | 'courses-search' | 'user-audit' | 'user-terms' | 'user-settings' | 'learning-history' | 'news'
  const [activeMenu, setActiveMenu] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  // Navbar blends into the home hero (transparent) and turns solid once the page is scrolled
  const [navScrolled, setNavScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setNavScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  // Close sidebar on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && sidebarOpen) {
        setSidebarOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sidebarOpen]);

  // Announcement Carousel with Auto-play
  const [announcementIndex, setAnnouncementIndex] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);

  // Modals: 'announcement' | 'competency'
  const [activeModal, setActiveModal] = useState(null);
  const [projectFilter, setProjectFilter] = useState('all');

  // Sidebar Accordion State (mockup matches open accordion)
  const [openGroups, setOpenGroups] = useState({
    learning: true,
    search: true,
    other: true
  });

  const toggleGroup = (groupKey) => {
    setOpenGroups((prev) => ({ ...prev, [groupKey]: !prev[groupKey] }));
  };

  // Distribution Card Collapsed State
  const [distributionCollapsed, setDistributionCollapsed] = useState(false);

  // Search & Filter in Courses Search
  const [courseSearchQuery, setCourseSearchQuery] = useState('');
  const [courseCategoryFilter, setCourseCategoryFilter] = useState('all');

  // Registration Results View Controls (Year, Term, Sub-tab)
  const [regYear, setRegYear] = useState('2568');
  const [regTerm, setRegTerm] = useState('1');
  const [regSubTab, setRegSubTab] = useState('courses'); // 'courses' | 'history' | 'scores'

  // User Settings State
  const [userSettings, setUserSettings] = useState({
    notifySystem: true,
    notifyEmail: true,
    notify24h: true,
    twoFactor: true,
    language: 'th'
  });
  const [settingsSavedAlert, setSettingsSavedAlert] = useState(false);

  // Live PDPA & Terms Documents synced from AdminTerms (Backend + localStorage)
  const [pdpaDocuments, setPdpaDocuments] = useState(() =>
    DEFAULT_TERMS_DOCUMENTS.filter((d) => d.status === 'published')
  );
  const [selectedPdpaId, setSelectedPdpaId] = useState(null);
  const [acceptedPdpaMap, setAcceptedPdpaMap] = useState(() => getUserAcceptedMap());
  const [isAcceptingPdpa, setIsAcceptingPdpa] = useState(false);

  useEffect(() => {
    let active = true;
    const syncPdpaDocs = async () => {
      try {
        const store = await fetchTermsStore();
        if (!active) return;
        const published = (store.documents || []).filter((d) => d.status === 'published');
        setPdpaDocuments(published);
        setAcceptedPdpaMap(getUserAcceptedMap());
      } catch {
        // keep current fallback state
      }
    };

    syncPdpaDocs();
    window.addEventListener(TERMS_UPDATED_EVENT, syncPdpaDocs);
    window.addEventListener('storage', syncPdpaDocs);
    return () => {
      active = false;
      window.removeEventListener(TERMS_UPDATED_EVENT, syncPdpaDocs);
      window.removeEventListener('storage', syncPdpaDocs);
    };
  }, [activeMenu]);

  const activePdpaDoc = useMemo(() => {
    if (selectedPdpaId) {
      const picked = pdpaDocuments.find((d) => String(d.id) === String(selectedPdpaId));
      if (picked) return picked;
    }
    return pickActiveTermsDoc(pdpaDocuments);
  }, [pdpaDocuments, selectedPdpaId]);

  const handleAcceptActivePdpa = async (doc) => {
    if (!doc || isAcceptingPdpa) return;
    setIsAcceptingPdpa(true);
    try {
      await acceptTermsDocument(doc.id, {
        name: empInfo.name,
        code: empInfo.id,
        dept: empInfo.dept
      });
      setAcceptedPdpaMap(getUserAcceptedMap());
    } finally {
      setIsAcceptingPdpa(false);
    }
  };

  // Employee Information (auto-synced with shared Admin employee directory & credentials store)
  const [liveEmpProfile, setLiveEmpProfile] = useState(() => {
    const id = (currentUser && currentUser.employeeId) || 'EMP-640821';
    return employeeAuthService.getEmployeeCredential(id);
  });

  useEffect(() => {
    const targetId = String((currentUser && currentUser.employeeId) || 'EMP-640821').trim().toUpperCase();
    let active = true;
    employeeAuthService
      .fetchSharedStore()
      .then((store) => {
        if (!active || !store) return;
        const fromCred = store.credentials?.[targetId];
        if (fromCred) {
          setLiveEmpProfile(fromCred);
          return;
        }
        const fromDir = (store.employees || []).find(
          (e) => String(e.id || '').trim().toUpperCase() === targetId
        );
        if (fromDir) {
          setLiveEmpProfile({
            employeeId: targetId,
            name: fromDir.name,
            department: fromDir.dept,
            position: fromDir.pos,
            email: fromDir.email,
            phone: fromDir.phone,
            regional: fromDir.regional,
            status: fromDir.status
          });
        }
      })
      .catch(() => null);
    return () => {
      active = false;
    };
  }, [currentUser]);

  const storedEmpCred = liveEmpProfile || employeeAuthService.getEmployeeCredential(
    (currentUser && currentUser.employeeId) || 'EMP-640821'
  );
  const empInfo = {
    id: (currentUser && currentUser.employeeId) || 'EMP-640821',
    name: storedEmpCred?.name || (currentUser && currentUser.name) || 'นาย สุทธิพงษ์ วิริยะสกุล',
    dept: storedEmpCred?.department || (currentUser && currentUser.department) || 'สายปฏิบัติการขนส่งและกระจายสินค้า',
    role: storedEmpCred?.position || (currentUser && currentUser.position) || 'เจ้าหน้าที่บริหารงานขนส่งอาวุโส',
    hub: storedEmpCred?.regional || (currentUser && currentUser.regional) || 'สำนักงานใหญ่',
    email: storedEmpCred?.email || (currentUser && currentUser.email) || 'suttipong.v@tbl.co.th',
    phone: storedEmpCred?.phone || (currentUser && currentUser.phone) || '02-785-5555 ต่อ 4082',
    status: storedEmpCred?.status === 'inactive' ? 'ระงับการใช้งาน' : 'ใช้งาน'
  };

  // Change Password Modal & First-Login Prompt State
  const [isChangePasswordModalOpen, setIsChangePasswordModalOpen] = useState(false);
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [showPassFields, setShowPassFields] = useState({
    current: false,
    next: false,
    confirm: false
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  const [mustChangePasswordBanner, setMustChangePasswordBanner] = useState(() => {
    const storedCred = employeeAuthService.getEmployeeCredential(empInfo.id);
    return Boolean(storedCred?.mustChangePassword || currentUser?.mustChangePassword);
  });

  const openChangePasswordModal = () => {
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    setShowPassFields({ current: false, next: false, confirm: false });
    setPasswordError('');
    setPasswordSuccess('');
    setIsChangePasswordModalOpen(true);
  };

  const handleSubmitChangePassword = (e) => {
    e.preventDefault();
    setPasswordError('');
    setPasswordSuccess('');

    if (!passwordForm.currentPassword.trim()) {
      setPasswordError('กรุณากรอกรหัสผ่านปัจจุบัน');
      return;
    }
    if (passwordForm.newPassword.trim().length < 4) {
      setPasswordError('รหัสผ่านใหม่ต้องมีอย่างน้อย 4 ตัวอักษร');
      return;
    }
    if (passwordForm.newPassword.trim() !== passwordForm.confirmPassword.trim()) {
      setPasswordError('รหัสผ่านใหม่และการยืนยันรหัสผ่านไม่ตรงกัน');
      return;
    }

    const res = employeeAuthService.changeEmployeePassword(
      empInfo.id,
      passwordForm.currentPassword,
      passwordForm.newPassword,
      {
        name: empInfo.name,
        department: empInfo.dept,
        position: empInfo.role,
        email: empInfo.email,
        phone: empInfo.phone,
        regional: empInfo.hub
      }
    );

    if (!res.success) {
      setPasswordError(res.error || 'ไม่สามารถเปลี่ยนรหัสผ่านได้');
      return;
    }

    setMustChangePasswordBanner(false);
    try {
      const savedUserRaw = localStorage.getItem('tbl_auth_user');
      if (savedUserRaw) {
        const parsedUser = JSON.parse(savedUserRaw);
        localStorage.setItem(
          'tbl_auth_user',
          JSON.stringify({ ...parsedUser, mustChangePassword: false })
        );
      }
    } catch {
      // ignore storage errors
    }

    setPasswordSuccess('เปลี่ยนรหัสผ่านสำเร็จแล้ว! สามารถใช้รหัสผ่านใหม่ในการเข้าสู่ระบบครั้งถัดไปได้ทันที');
    setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
  };

  // Real-time Employee Profile Image synced from central employeeProfileService
  const [profilePhoto, setProfilePhoto] = useState(() => {
    return employeeProfileService.getProfileImage(empInfo.id) || userAvatarFemaleImg;
  });

  useEffect(() => {
    setProfilePhoto(employeeProfileService.getProfileImage(empInfo.id) || userAvatarFemaleImg);

    // Subscribe to live profile updates from Admin changes
    const unsubscribe = employeeProfileService.subscribe((updatedEmpId, newImg) => {
      if (updatedEmpId === empInfo.id) {
        setProfilePhoto(newImg || userAvatarFemaleImg);
      }
    });
    return unsubscribe;
  }, [empInfo.id]);

  // Default Announcements Data (Fallback when Admin has not saved custom news yet)
  const DEFAULT_ANNOUNCEMENTS = [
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

  const loadSyncedAnnouncements = () => {
    try {
      const raw = localStorage.getItem('tbl_reg_news_items_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const published = parsed
            .filter((n) => n.status === 'published' && !n.isSuspended)
            .sort((a, b) => {
              const pinDiff = Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned));
              if (pinDiff !== 0) return pinDiff;
              return Number(b.updatedAt || 0) - Number(a.updatedAt || 0);
            })
            .slice(0, 10);
          if (published.length > 0) {
            return published.map((n, idx) => ({
              id: n.id || idx + 1,
              badge: n.category || 'ข่าวสารองค์กร',
              date: n.date || 'วันนี้',
              division: n.author || n.targetGroup || 'ฝ่ายสื่อสารองค์กร TBL',
              titleLine1: n.title || 'ประกาศข่าวสารองค์กร TBL',
              titleLine2: '',
              subtitle: n.summary || n.subtitle || '',
              image: n.image || (idx % 2 === 0 ? warehouseBannerImg : newsBannerImg),
              fullContent: n.content || n.summary || n.title || ''
            }));
          }
        }
      }
    } catch (e) {
      console.warn('Could not read synced news from localStorage:', e);
    }
    return DEFAULT_ANNOUNCEMENTS;
  };

  const [announcements, setAnnouncements] = useState(loadSyncedAnnouncements);

  useEffect(() => {
    const applyNewsItems = (parsed) => {
      if (!Array.isArray(parsed) || parsed.length === 0) return;
      const published = parsed
        .filter((n) => n.status === 'published' && !n.isSuspended)
        .sort((a, b) => {
          const pinDiff = Number(Boolean(b.isPinned)) - Number(Boolean(a.isPinned));
          if (pinDiff !== 0) return pinDiff;
          return Number(b.updatedAt || 0) - Number(a.updatedAt || 0);
        })
        .slice(0, 10);
      if (published.length > 0) {
        setAnnouncements(
          published.map((n, idx) => ({
            id: n.id || idx + 1,
            badge: n.category || 'ข่าวสารองค์กร',
            date: n.date || 'วันนี้',
            division: n.author || n.targetGroup || 'ฝ่ายสื่อสารองค์กร TBL',
            titleLine1: n.title || 'ประกาศข่าวสารองค์กร TBL',
            titleLine2: '',
            subtitle: n.summary || n.subtitle || '',
            image: n.image || (idx % 2 === 0 ? warehouseBannerImg : newsBannerImg),
            fullContent: n.content || n.summary || n.title || ''
          }))
        );
        setAnnouncementIndex(0);
      }
    };

    const syncNews = async () => {
      const next = loadSyncedAnnouncements();
      setAnnouncements(next);
      setAnnouncementIndex(0);
      for (const url of ['/__tbl_news_sync', 'http://localhost:5000/api/news']) {
        try {
          const res = await fetch(url);
          if (!res.ok) continue;
          const json = await res.json();
          if (json?.success && Array.isArray(json.items) && json.items.length > 0) {
            applyNewsItems(json.items);
            return;
          }
        } catch {
          // try next endpoint
        }
      }
    };

    syncNews();
    window.addEventListener('tbl-news-updated', syncNews);
    window.addEventListener('storage', syncNews);
    window.addEventListener('focus', syncNews);
    return () => {
      window.removeEventListener('tbl-news-updated', syncNews);
      window.removeEventListener('storage', syncNews);
      window.removeEventListener('focus', syncNews);
    };
  }, []);

  const currentAnnouncement = announcements[announcementIndex] || announcements[0];

  // Auto-slide effect
  useEffect(() => {
    if (isCarouselHovered || announcements.length <= 1) return;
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
      status: 'อนุมัติแล้ว'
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
      status: 'อนุมัติแล้ว'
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
      status: 'อนุมัติแล้ว'
    },
    {
      code: 'TBL-101',
      name: 'มาตรฐานความปลอดภัยในการปฏิบัติงานและขนส่ง (Zero Accident)',
      credits: '3 (3-0-6)',
      section: 'Sec 01',
      day: 'วันจันทร์',
      time: '09:00 - 12:00 น.',
      room: 'ห้องอบรม 3 ศูนย์ฝึกอบรม TBL',
      instructor: 'ทีมวิศวกรรมความปลอดภัย',
      grade: 'A',
      status: 'อนุมัติแล้ว'
    }
  ];

  // Available Courses for Search & Registration
  const availableCourses = [
    {
      code: 'TBL-101',
      name: 'มาตรฐานความปลอดภัยในการปฏิบัติงานและขนส่ง (Zero Accident)',
      credits: '3 หน่วยกิต',
      category: 'safety',
      categoryLabel: 'ความปลอดภัย',
      schedule: 'วันจันทร์ 09:00 - 12:00 น.',
      room: 'ศูนย์ฝึกอบรม TBL',
      instructor: 'ทีมวิศวกรรมความปลอดภัย',
      seats: 'เต็ม (30/30)',
      enrolled: true
    },
    {
      code: 'CP-401',
      name: 'ปัญญาประดิษฐ์และวิทยาการข้อมูลเพื่องานโลจิสติกส์',
      credits: '3 หน่วยกิต',
      category: 'technology',
      categoryLabel: 'เทคโนโลยีและ AI',
      schedule: 'วันอังคาร 17:00 - 20:00 น. (ภาคค่ำ)',
      room: 'ห้อง IT-301',
      instructor: 'ผศ.B234',
      seats: 'ว่าง 5 ที่นั่ง (25/30)',
      enrolled: true
    },
    {
      code: '002211-3',
      name: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
      credits: '3 หน่วยกิต',
      category: 'management',
      categoryLabel: 'การบริหารจัดการ',
      schedule: 'วันศุกร์ 09:00 - 12:00 น.',
      room: 'ห้อง COLA 209',
      instructor: 'ผศ.ดร.A0123',
      seats: 'ว่าง 2 ที่นั่ง (28/30)',
      enrolled: true
    },
    {
      code: '002212-1',
      name: 'การคลังและการงบประมาณภาครัฐ',
      credits: '3 หน่วยกิต',
      category: 'management',
      categoryLabel: 'การบริหารจัดการ',
      schedule: 'วันอังคาร 13:00 - 16:00 น.',
      room: 'ห้อง COLA 305',
      instructor: 'รศ.ดร.A321',
      seats: 'ว่าง 4 ที่นั่ง (26/30)',
      enrolled: true
    },
    {
      code: 'SCM-302',
      name: 'การจัดการห่วงโซ่อุปทานสีเขียว (Green Logistics & Sustainability)',
      credits: '3 หน่วยกิต',
      category: 'logistics',
      categoryLabel: 'โลจิสติกส์',
      schedule: 'วันพุธ 09:00 - 12:00 น.',
      room: 'ห้อง Green-102',
      instructor: 'ดร.กิตติพงษ์ ส.',
      seats: 'ว่าง 12 ที่นั่ง (18/30)',
      enrolled: false
    },
    {
      code: 'WMS-204',
      name: 'เทคโนโลยีระบบคลังสินค้าอัตโนมัติ (Automated Storage & Retrieval System: AS/RS)',
      credits: '3 หน่วยกิต',
      category: 'technology',
      categoryLabel: 'เทคโนโลยีและ AI',
      schedule: 'วันพฤหัสบดี 13:00 - 16:00 น.',
      room: 'คลังสินค้าสาธิต วังน้อย',
      instructor: 'ทีมวิศวกรรมคลังสินค้า',
      seats: 'ว่าง 8 ที่นั่ง (22/30)',
      enrolled: false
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

  // User Audit Logs
  const userAuditLogs = [
    { id: 1, date: '5 พ.ย. 2569 • 09:45 น.', ip: '10.20.1.15', device: 'Chrome 122 / Windows 11', action: 'เข้าสู่ระบบ (Login)', details: 'เข้าสู่ระบบบุคลากรด้วย SSO สำเร็จ', status: 'สำเร็จ' },
    { id: 2, date: '5 พ.ย. 2569 • 09:42 น.', ip: '10.20.1.15', device: 'Chrome 122 / Windows 11', action: 'ลงทะเบียนเรียน', details: 'ยืนยันผลการลงทะเบียนเรียน ภาคเรียนที่ 1/2568 (4 วิชา)', status: 'สำเร็จ' },
    { id: 3, date: '4 พ.ย. 2569 • 16:18 น.', ip: '10.20.3.18', device: 'Mobile Safari / iOS 17', action: 'ตรวจสอบตารางเรียน/สอบ', details: 'ดูรายละเอียดตารางเรียนและสถานที่สอบภาคปกติ', status: 'สำเร็จ' },
    { id: 4, date: '3 พ.ย. 2569 • 14:20 น.', ip: '10.20.1.15', device: 'Chrome 122 / Windows 11', action: 'ดาวน์โหลดเอกสาร', details: 'ดาวน์โหลดเอกสารประกอบการสอนวิชา TBL-101', status: 'สำเร็จ' },
    { id: 5, date: '1 พ.ย. 2569 • 08:30 น.', ip: '10.20.1.15', device: 'Chrome 122 / Windows 11', action: 'ยอมรับข้อตกลง', details: 'ยอมรับข้อตกลงและยินยอมเงื่อนไขการใช้งานระบบฉบับ 2569', status: 'สำเร็จ' }
  ];

  // (Live notifications are computed dynamically below from real courses, grades, projects & admin broadcasts)

  // =========================================================================
  // EMPLOYEE CERTIFY & PERSONAL GRADES DATA (ข้อมูลผลการเรียนเฉพาะบุคคล)
  // =========================================================================
  // ตารางที่ 1 : Employee Certify
  const [employeeCertifyList, setEmployeeCertifyList] = useState([
    {
      id: 1,
      criteria: 'ใบอนุญาตขับขี่รถบรรทุก/ยานพาหนะขนส่งประเภทที่ 2 (ท.2)',
      status: 'passed',
      statusLabel: 'ผ่าน',
      examDate: '10 ม.ค. 2568',
      expireDate: '10 ม.ค. 2570',
      isoDate: '2025-01-10'
    },
    {
      id: 2,
      criteria: 'การฝึกอบรมมาตรฐานความปลอดภัย Zero Accident และการขับขี่เชิงป้องกัน',
      status: 'passed',
      statusLabel: 'ผ่าน',
      examDate: '15 ม.ค. 2568',
      expireDate: '15 ม.ค. 2569',
      isoDate: '2025-01-15'
    },
    {
      id: 3,
      criteria: 'การทดสอบภาคทฤษฎีกฎหมายจราจรและความปลอดภัยขนส่ง (Pre/Post Test)',
      status: 'passed',
      statusLabel: 'ผ่าน',
      examDate: '20 ม.ค. 2568',
      expireDate: '20 ม.ค. 2570',
      isoDate: '2025-01-20'
    },
    {
      id: 4,
      criteria: 'การทดสอบภาคปฏิบัติการขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
      status: 'passed',
      statusLabel: 'ผ่าน',
      examDate: '22 ม.ค. 2568',
      expireDate: '22 ม.ค. 2570',
      isoDate: '2025-01-22'
    },
    {
      id: 5,
      criteria: 'การตรวจสุขภาพและทดสอบสมรรถภาพทางกายประจำปี (Medical Screening)',
      status: 'passed',
      statusLabel: 'ผ่าน',
      examDate: '5 ก.พ. 2568',
      expireDate: '5 ก.พ. 2569',
      isoDate: '2025-02-05'
    },
    {
      id: 6,
      criteria: 'การรับรองมาตรฐานการขนส่งวัตถุอันตราย (Dangerous Goods: DG Class 3)',
      status: 'failed',
      statusLabel: 'ไม่ผ่าน',
      examDate: '-',
      expireDate: '-',
      isoDate: ''
    }
  ]);

  // ตารางที่ 2 : หลักสูตรและผลการเรียน
  const [userCourseGrades, setUserCourseGrades] = useState([
    {
      id: 1,
      code: 'TBL-101',
      name: 'ความปลอดภัย Zero Accident และการขับขี่เชิงป้องกัน',
      category: 'ความปลอดภัยและโลจิสติกส์',
      description: 'หลักสูตรมาตรฐานความปลอดภัยภาคบังคับ เพื่อสร้างจิตสำนึกความปลอดภัยและการขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง',
      preTest: 62,
      postTest: 94,
      passCriteria: 80,
      status: 'passed',
      statusLabel: 'ผ่าน',
      startDate: '12 ม.ค. 2568',
      completedDate: '15 ม.ค. 2568',
      expireDate: '15 ม.ค. 2570',
      isoCompletedDate: '2025-01-15',
      instructor: 'อ.ประสิทธิ์ มุ่งมั่นความปลอดภัย',
      hours: 18,
      certNo: 'TBL-CERT-6801-089',
      history: [
        { module: 'โมดูล 1: กฎหมายจราจรและมาตรฐานขนส่งสากล', date: '12 ม.ค. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 2: การคาดการณ์ความเสี่ยงและจุดบอดของรถบรรทุก', date: '13 ม.ค. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 3: เทคนิคการควบคุมรถในสภาวะฉุกเฉินและฝนตก', date: '14 ม.ค. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 4: การประเมินและสอบวัดผล Post-Test', date: '15 ม.ค. 2568', status: 'เสร็จสิ้น (94 คะแนน)' }
      ]
    },
    {
      id: 2,
      code: '002212-1',
      name: 'การคลังและการงบประมาณภาครัฐและธุรกิจขนส่ง',
      category: 'การบริหารจัดการและธุรกิจ',
      description: 'การบริหารต้นทุนโลจิสติกส์ การวิเคราะห์งบประมาณการเดินรถ และการวางแผนทางการเงินสำหรับผู้บริหารงานขนส่ง',
      preTest: 58,
      postTest: 88,
      passCriteria: 80,
      status: 'passed',
      statusLabel: 'ผ่าน',
      startDate: '20 ม.ค. 2568',
      completedDate: '28 ม.ค. 2568',
      expireDate: '28 ม.ค. 2570',
      isoCompletedDate: '2025-01-28',
      instructor: 'รศ.ดร. A321',
      hours: 15,
      certNo: 'TBL-CERT-6801-142',
      history: [
        { module: 'โมดูล 1: โครงสร้างต้นทุนในธุรกิจขนส่งสินค้า', date: '20 ม.ค. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 2: การควบคุมต้นทุนเชื้อเพลิงและการซ่อมบำรุง', date: '24 ม.ค. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 3: การประเมินผลสัมฤทธิ์ทางการเงิน Post-Test', date: '28 ม.ค. 2568', status: 'เสร็จสิ้น (88 คะแนน)' }
      ]
    },
    {
      id: 3,
      code: 'CP-401',
      name: 'ปัญญาประดิษฐ์เพื่องานโลจิสติกส์และคลังสินค้าอัตโนมัติ',
      category: 'เทคโนโลยีและ AI',
      description: 'การประยุกต์ใช้ AI ในการคำนวณเส้นทางเดินรถอัตโนมัติ (Route Optimization) และการเชื่อมต่อ Telematics',
      preTest: 70,
      postTest: 96,
      passCriteria: 80,
      status: 'passed',
      statusLabel: 'ผ่าน',
      startDate: '5 ก.พ. 2568',
      completedDate: '12 ก.พ. 2568',
      expireDate: '12 ก.พ. 2570',
      isoCompletedDate: '2025-02-12',
      instructor: 'ผศ. B234',
      hours: 24,
      certNo: 'TBL-CERT-6802-021',
      history: [
        { module: 'โมดูล 1: พื้นฐาน AI และ Big Data ในโลจิสติกส์', date: '5 ก.พ. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 2: ระบบ AI Route Planning & Optimization', date: '8 ก.พ. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 3: ปฏิบัติการทดสอบระบบและ Post-Test', date: '12 ก.พ. 2568', status: 'เสร็จสิ้น (96 คะแนน)' }
      ]
    },
    {
      id: 4,
      code: '002211-3',
      name: 'แนวคิดและทฤษฎีการบริหารท้องถิ่นและองค์กร',
      category: 'การบริหารจัดการ',
      description: 'หลักการประสานงานระหว่างหน่วยงาน การจัดการความสัมพันธ์ในห่วงโซ่อุปทาน และกฎระเบียบองค์กร',
      preTest: 65,
      postTest: 86,
      passCriteria: 80,
      status: 'passed',
      statusLabel: 'ผ่าน',
      startDate: '18 ก.พ. 2568',
      completedDate: '25 ก.พ. 2568',
      expireDate: '25 ก.พ. 2570',
      isoCompletedDate: '2025-02-25',
      instructor: 'ผศ.ดร. A0123',
      hours: 12,
      certNo: 'TBL-CERT-6802-094',
      history: [
        { module: 'โมดูล 1: โครงสร้างการบริหารและการติดต่อสื่อสาร', date: '18 ก.พ. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 2: การวัดผลสัมฤทธิ์ Post-Test', date: '25 ก.พ. 2568', status: 'เสร็จสิ้น (86 คะแนน)' }
      ]
    },
    {
      id: 5,
      code: 'DG-201',
      name: 'การจัดการขนส่งสารเคมีและวัตถุอันตรายตามมาตรฐานสากล',
      category: 'ความปลอดภัยเฉพาะทาง',
      description: 'ข้อกำหนดความปลอดภัย ADR สำหรับการขนย้ายและการรับมืออุบัติภัยจากสารเคมีอันตรายประเภท 3',
      preTest: 48,
      postTest: 72,
      passCriteria: 80,
      status: 'failed',
      statusLabel: 'ไม่ผ่าน',
      startDate: '5 มี.ค. 2568',
      completedDate: '-',
      expireDate: '-',
      isoCompletedDate: '',
      instructor: 'ทีมวิศวกรความปลอดภัยเคมีภัณฑ์ TBL',
      hours: 16,
      certNo: '-',
      history: [
        { module: 'โมดูล 1: การจำแนกสารเคมีและป้ายสัญลักษณ์ ADR', date: '5 มี.ค. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 2: การตอบสนองภาวะฉุกเฉินสารเคมีรั่วไหล', date: '8 มี.ค. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 3: สอบวัดผล Post-Test', date: '12 มี.ค. 2568', status: 'ไม่ผ่านเกณฑ์ (72/80 คะแนน - รอสอบซ่อม)' }
      ]
    },
    {
      id: 6,
      code: 'LOG-305',
      name: 'การบริหารคลังสินค้าอัจฉริยะ Smart Warehouse & RFID Tracking',
      category: 'การจัดการซัพพลายเชน',
      description: 'การประยุกต์ใช้เทคโนโลยี RFID และระบบ WMS ในการจัดเก็บ ค้นหา และจ่ายสินค้าอย่างแม่นยำ',
      preTest: '-',
      postTest: '-',
      passCriteria: 80,
      status: 'pending',
      statusLabel: 'ยังไม่ได้เรียน',
      startDate: '-',
      completedDate: '-',
      expireDate: '-',
      isoCompletedDate: '',
      instructor: 'อ.วิบูลย์ นวัตกรรมคลังสินค้า',
      hours: 16,
      certNo: '-',
      history: [
        { module: 'ลงทะเบียนเรียนเรียบร้อย รอเปิดภาคเรียน/เริ่มบทเรียน', date: '-', status: 'รอการเข้าเรียน' }
      ]
    },
    {
      id: 7,
      code: 'DRV-301',
      name: 'เทคนิคการขับขี่ประหยัดพลังงานและการลดคาร์บอน (Eco-Driving)',
      category: 'สิ่งแวดล้อมและความปลอดภัย',
      description: 'หลักการปรับพฤติกรรมการขับรถเพื่อลดการสิ้นเปลืองน้ำมันเชื้อเพลิงและลดการปล่อยก๊าซเรือนกระจก',
      preTest: '-',
      postTest: '-',
      passCriteria: 80,
      status: 'pending',
      statusLabel: 'ยังไม่ได้เรียน',
      startDate: '-',
      completedDate: '-',
      expireDate: '-',
      isoCompletedDate: '',
      instructor: 'วิศวกรฝ่ายเทคนิคยานยนต์ TBL',
      hours: 8,
      certNo: '-',
      history: [
        { module: 'หลักสูตรตามแผนการฝึกอบรมประจำปี 2568', date: '-', status: 'รอการเข้าเรียน' }
      ]
    },
    {
      id: 8,
      code: 'ENG-102',
      name: 'ภาษาอังกฤษเพื่อการสื่อสารในงานโลจิสติกส์ข้ามแดน',
      category: 'ทักษะภาษาและการสื่อสาร',
      description: 'คำศัพท์และบทสนทนาภาษาอังกฤษที่จำเป็นสำหรับการติดต่อกับคู่ค้าและด่านศุลกากรขนส่งข้ามแดน',
      preTest: 75,
      postTest: 89,
      passCriteria: 80,
      status: 'passed',
      statusLabel: 'ผ่าน',
      startDate: '1 เม.ย. 2568',
      completedDate: '18 เม.ย. 2568',
      expireDate: '18 เม.ย. 2570',
      isoCompletedDate: '2025-04-18',
      instructor: 'อ.แคทเธอรีน มิลเลอร์',
      hours: 20,
      certNo: 'TBL-CERT-6804-055',
      history: [
        { module: 'โมดูล 1: Basic Customs & Logistics Vocabulary', date: '1 เม.ย. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 2: Communication in Emergency & Delivery', date: '10 เม.ย. 2568', status: 'เสร็จสิ้น' },
        { module: 'โมดูล 3: Post-Test Assessment', date: '18 เม.ย. 2568', status: 'เสร็จสิ้น (89 คะแนน)' }
      ]
    }
  ]);

  // =========================================================================
  // LIVE REAL USER NOTIFICATIONS (Synced with Courses, Grades, Projects & Admin)
  // =========================================================================
  const [adminBroadcasts, setAdminBroadcasts] = useState(() => {
    try {
      const raw = localStorage.getItem('tbl_admin_notifications_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [liveAdminNews, setLiveAdminNews] = useState(() => {
    try {
      const raw = localStorage.getItem('tbl_reg_news_items_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [liveNewsPushFeed, setLiveNewsPushFeed] = useState(() => {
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

  const [liveUserProjects, setLiveUserProjects] = useState(() => {
    try {
      const raw = localStorage.getItem('tbl_user_wig_projects_v2');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [readNotificationIds, setReadNotificationIds] = useState(() => {
    try {
      const raw = localStorage.getItem('tbl_user_read_notifications_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    const syncLiveSources = () => {
      try {
        const rawAdmin = localStorage.getItem('tbl_admin_notifications_v1');
        if (rawAdmin) {
          const parsed = JSON.parse(rawAdmin);
          if (Array.isArray(parsed)) setAdminBroadcasts(parsed);
        }
        const rawProj = localStorage.getItem('tbl_user_wig_projects_v2');
        if (rawProj) {
          const parsedProj = JSON.parse(rawProj);
          if (Array.isArray(parsedProj)) setLiveUserProjects(parsedProj);
        }
        const rawNews = localStorage.getItem('tbl_reg_news_items_v1');
        if (rawNews) {
          const parsedNews = JSON.parse(rawNews);
          if (Array.isArray(parsedNews)) setLiveAdminNews(parsedNews);
        }
        const rawPushFeed = localStorage.getItem('tbl_news_push_feed_v1');
        if (rawPushFeed) {
          const parsedPush = JSON.parse(rawPushFeed);
          if (Array.isArray(parsedPush)) setLiveNewsPushFeed(parsedPush);
        }
      } catch {
        // ignore storage errors
      }

      // Sync from same-origin Vite disk store first, then Backend API (works across Incognito / all browsers)
      (async () => {
        for (const url of ['/__tbl_news_sync', 'http://localhost:5000/api/news']) {
          try {
            const res = await fetch(url);
            if (!res.ok) continue;
            const json = await res.json();
            if (!json?.success) continue;
            if (Array.isArray(json.items) && json.items.length > 0) {
              setLiveAdminNews(json.items);
            }
            if (Array.isArray(json.pushFeed) && json.pushFeed.length > 0) {
              setLiveNewsPushFeed(json.pushFeed);
            }
            return;
          } catch {
            // try next endpoint
          }
        }
      })();
    };

    syncLiveSources();
    const pollTimer = setInterval(syncLiveSources, 5000);
    window.addEventListener('tbl-notifications-updated', syncLiveSources);
    window.addEventListener('tbl-news-updated', syncLiveSources);
    window.addEventListener('storage', syncLiveSources);
    window.addEventListener('focus', syncLiveSources);
    return () => {
      clearInterval(pollTimer);
      window.removeEventListener('tbl-notifications-updated', syncLiveSources);
      window.removeEventListener('tbl-news-updated', syncLiveSources);
      window.removeEventListener('storage', syncLiveSources);
      window.removeEventListener('focus', syncLiveSources);
    };
  }, [notificationsOpen]);

  useEffect(() => {
    try {
      localStorage.setItem('tbl_user_read_notifications_v1', JSON.stringify(readNotificationIds));
    } catch {
      // ignore storage errors
    }
  }, [readNotificationIds]);

  const notifications = useMemo(() => {
    const items = [];
    const seenNewsKeys = new Set();

    // 0A. Guaranteed Lightweight Push News Feed (created/updated immediately when Admin publishes news)
    liveNewsPushFeed.slice(0, 6).forEach((entry) => {
      const key = String(entry.newsIdKey || entry.id);
      seenNewsKeys.add(key);
      items.push({
        id: entry.id,
        type: 'news',
        title: entry.title || 'ประกาศข่าวสารองค์กร TBL',
        message: entry.message || 'มีประกาศข่าวสารใหม่จากผู้ดูแลระบบ',
        time: entry.time || 'อัปเดตล่าสุด',
        badge: entry.actionKind === 'updated' ? 'อัปเดตข่าวสาร' : 'ข่าวสารใหม่',
        actionLabel: 'อ่านข่าวสาร',
        targetMenu: 'news'
      });
    });

    // 0B. Fallback: Live Published / Updated News from Admin News Management (จัดการข่าวสาร)
    const publishedNews = liveAdminNews
      .filter((n) => n.status === 'published' && !n.isSuspended && !seenNewsKeys.has(String(n.id)))
      .sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0))
      .slice(0, 5);

    publishedNews.forEach((n) => {
      const versionStamp = n.updatedAt || n.date || 'v1';
      items.push({
        id: `admin-news-${n.id}-${versionStamp}`,
        type: 'news',
        title: n.title || 'ประกาศข่าวสารองค์กร TBL',
        message: n.summary || n.content || n.subtitle || 'มีประกาศข่าวสารใหม่จากผู้ดูแลระบบ',
        time: n.date || n.lastEdited || 'อัปเดตล่าสุด',
        badge: n.actionKind === 'updated' ? 'อัปเดตข่าวสาร' : 'ข่าวสารใหม่',
        actionLabel: 'อ่านข่าวสาร',
        targetMenu: 'news'
      });
    });

    // 1. Real Schedule / Registered Course Notification
    const primaryCourse = registeredCourses.find((c) => c.code === 'CP-401') || registeredCourses[0];
    if (primaryCourse) {
      items.push({
        id: `course-schedule-${primaryCourse.code}`,
        type: 'schedule',
        title: 'ตารางเรียน / ตารางสอบยืนยันแล้ว',
        message: `วิชา ${primaryCourse.code} ${primaryCourse.name} เรียน${primaryCourse.day} เวลา ${primaryCourse.time} (${primaryCourse.room})`,
        time: `ภาคเรียนที่ ${regTerm}/${regYear}`,
        badge: '',
        actionLabel: 'ดูตารางเรียน',
        targetMenu: 'schedule'
      });
    }

    // 2. Real Pre-test / Post-test Grade Notification
    const latestGradedCourse =
      userCourseGrades.find((g) => g.status === 'passed' && typeof g.postTest === 'number') ||
      userCourseGrades[0];
    if (latestGradedCourse) {
      items.push({
        id: `grade-result-${latestGradedCourse.code}`,
        type: 'grade',
        title: 'ผล Pre-test / Post-test อัปเดต',
        message: `หลักสูตร ${latestGradedCourse.code} ${latestGradedCourse.name} คะแนน Post-test ${latestGradedCourse.postTest}/100 (${latestGradedCourse.statusLabel}เกณฑ์ประเมิน)`,
        time: latestGradedCourse.completedDate || 'อัปเดตล่าสุด',
        badge: '',
        actionLabel: 'ดูผลคะแนน',
        targetMenu: 'grades'
      });
    }

    // 3. Real Active Project Progress Deadline Notification
    const activeProject = liveUserProjects.find((p) => Number(p.progress) < 100);
    const activeProjectName = activeProject?.name || activeProject?.title || 'ระบบบริหารจัดการตารางเดินรถอัจฉริยะ (AI Route Optimization)';
    const activeProjectDue = activeProject?.dueLabel || activeProject?.deadline || 'กำหนดส่งมอบ: 28 ก.พ. 2569';
    items.push({
      id: `project-progress-${activeProject ? activeProject.code || activeProject.id : 'PRJ-01'}`,
      type: 'project-due',
      title: 'กำหนดส่ง Progress โครงงาน',
      message: `${activeProjectName} ความคืบหน้าปัจจุบัน ${activeProject ? activeProject.progress : 60}% • ${activeProjectDue}`,
      time: activeProjectDue,
      badge: 'ใกล้ครบกำหนด',
      actionLabel: 'อัปเดต Progress',
      targetMenu: 'projects'
    });

    // 4. Real Employee Certify Alert (if any criteria failed/needs retest)
    const failedCert = employeeCertifyList.find((c) => c.status === 'failed');
    if (failedCert) {
      items.push({
        id: `certify-alert-${failedCert.id}`,
        type: 'certify-alert',
        title: 'แจ้งเตือนผลการประเมิน Employee Certify',
        message: `${failedCert.criteria} สถานะ: ${failedCert.statusLabel} (รอลงทะเบียนสอบซ่อมรอบถัดไป)`,
        time: failedCert.examDate || 'อัปเดตล่าสุด',
        badge: 'ต้องดำเนินการ',
        actionLabel: 'ดูผลการเรียน',
        targetMenu: 'grades'
      });
    }

    // 5. Real Completed Project Review Notification
    const completedProject = liveUserProjects.find((p) => Number(p.progress) >= 100);
    const completedProjectName = completedProject?.name || completedProject?.title || 'หลักสูตรอบรมการขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง (Defensive Driving Master)';
    const completedProjectDue = completedProject?.dueLabel || completedProject?.deadline || 'ตรวจรับแล้ว: 2 ก.พ. 2569';
    items.push({
      id: `project-done-${completedProject ? completedProject.code || completedProject.id : 'PRJ-03'}`,
      type: 'project-done',
      title: 'การตรวจรับเอกสารโครงงานสำเร็จ',
      message: `${completedProjectName} ความคืบหน้า 100% ได้รับการตรวจรับผ่านเกณฑ์เรียบร้อยแล้ว`,
      time: completedProjectDue,
      badge: '',
      actionLabel: 'ดูผลงาน',
      targetMenu: 'projects'
    });

    // 6. Real Published Admin Notifications from AdminNotifications.jsx
    const publishedAdmin = adminBroadcasts.filter((n) => n.status === 'published').slice(0, 4);
    publishedAdmin.forEach((n) => {
      items.push({
        id: `admin-notif-${n.id}`,
        type: n.category === 'ประกาศด่วน' ? 'urgent' : 'admin',
        title: n.title,
        message: n.content,
        time: `${n.publishDate || ''}${n.publishTime && n.publishTime !== '-' ? ` (${n.publishTime})` : ''}`.trim() || 'ประกาศระบบ',
        badge: n.category === 'ประกาศด่วน' ? 'ประกาศด่วน' : '',
        actionLabel: 'ดูรายละเอียด',
        targetMenu: 'home'
      });
    });

    return items;
  }, [registeredCourses, userCourseGrades, employeeCertifyList, liveUserProjects, adminBroadcasts, liveAdminNews, liveNewsPushFeed, regTerm, regYear]);

  const unreadNotificationCount = useMemo(
    () => notifications.filter((n) => !readNotificationIds.includes(n.id)).length,
    [notifications, readNotificationIds]
  );

  const markNotificationRead = (id) => {
    setReadNotificationIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const markAllNotificationsRead = () => {
    setReadNotificationIds(notifications.map((n) => n.id));
  };

  // Filter & Pagination States for User Grades
  const [gradeStatusFilter, setGradeStatusFilter] = useState('all');
  const [gradeStartDate, setGradeStartDate] = useState('');
  const [gradeEndDate, setGradeEndDate] = useState('');
  const [gradePage, setGradePage] = useState(1);
  const [gradePageSize, setGradePageSize] = useState(5);
  const [selectedGradeDetail, setSelectedGradeDetail] = useState(null);

  // Filtered Course Grades
  const filteredUserGrades = useMemo(() => {
    return userCourseGrades.filter((item) => {
      if (gradeStatusFilter !== 'all' && item.status !== gradeStatusFilter) {
        return false;
      }
      if (gradeStartDate && item.isoCompletedDate && item.isoCompletedDate < gradeStartDate) {
        return false;
      }
      if (gradeEndDate && item.isoCompletedDate && item.isoCompletedDate > gradeEndDate) {
        return false;
      }
      return true;
    });
  }, [userCourseGrades, gradeStatusFilter, gradeStartDate, gradeEndDate]);

  // Paginated Course Grades
  const totalGradePages = Math.ceil(filteredUserGrades.length / gradePageSize) || 1;
  const paginatedGrades = useMemo(() => {
    const startIndex = (gradePage - 1) * gradePageSize;
    return filteredUserGrades.slice(startIndex, startIndex + gradePageSize);
  }, [filteredUserGrades, gradePage, gradePageSize]);

  // Reset Filters
  const handleResetGradeFilters = () => {
    setGradeStatusFilter('all');
    setGradeStartDate('');
    setGradeEndDate('');
    setGradePage(1);
  };

  // Export User Grades to CSV
  const handleExportUserGrades = () => {
    try {
      const csvHeader = 'รายวิชา / หลักสูตร,หมวดหมู่,คะแนน PRE-TEST,คะแนน POST-TEST,เกณฑ์ผ่าน,สถานะการเรียน,วันที่เรียนจบ,วันหมดอายุ,รหัสใบรับรอง\n';
      const csvRows = filteredUserGrades
        .map((g) => `"${g.code} ${g.name}","${g.category}","${g.preTest}","${g.postTest}","${g.passCriteria}","${g.statusLabel}","${g.completedDate}","${g.expireDate}","${g.certNo}"`)
        .join('\n');
      const blob = new Blob(['\uFEFF' + csvHeader + csvRows], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.setAttribute('href', url);
      link.setAttribute('download', `ผลการเรียน_${empInfo.name}_${empInfo.id}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      alert('ดาวน์โหลดข้อมูลผลการเรียนเรียบร้อยแล้ว');
    } catch {
      alert('ดาวน์โหลดข้อมูลผลการเรียนเรียบร้อยแล้ว');
    }
  };

  // Helper function to render sidebar menu items (Vibrant Royal-Blue to Sky-Blue Theme)
  const renderSidebarContent = () => {
    const handleNav = (menuKey) => {
      setActiveMenu(menuKey);
      setSidebarOpen(false);
    };

    const topItemClass = (isActive) =>
      `group relative w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[23px] leading-snug transition-all duration-150 cursor-pointer text-left ${isActive
        ? 'bg-[#EFF6FF] text-[#1D74E8] font-bold shadow-[inset_0_0_0_1px_rgba(29,116,232,0.14)] before:content-[""] before:absolute before:left-0 before:top-2 before:bottom-2 before:w-[3.5px] before:rounded-r-full before:bg-[#1D74E8]'
        : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A] font-semibold'
      }`;

    const subItemClass = (isActive) =>
      `group w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-[21.5px] leading-snug transition-all duration-150 cursor-pointer text-left ${isActive
        ? 'bg-[#EFF6FF] text-[#1D74E8] font-bold shadow-[inset_0_0_0_1px_rgba(29,116,232,0.12)]'
        : 'text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0F172A] font-semibold'
      }`;

    return (
      <div className="flex flex-col h-full justify-between font-thai">
        <div className="space-y-4">
          {/* Live Learning Card (Smart Driver Passport) Synced with Admin Settings & Real User Data */}
          <UserLearningCard
            empInfo={empInfo}
            profilePhoto={profilePhoto}
            variant="sidebar"
            onClick={() => handleNav('profile')}
          />

          {/* Primary Menu Section */}
          <div className="space-y-1">
            <div className="px-3.5 pb-1 text-[15.5px] font-bold uppercase tracking-[0.08em] text-[#94A3B8]">
              เมนูหลัก
            </div>

            {/* 1. หน้าหลัก */}
            <button
              type="button"
              onClick={() => handleNav('home')}
              className={topItemClass(activeMenu === 'home')}
            >
              <Home size={21} className={activeMenu === 'home' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
              <span>หน้าหลัก</span>
            </button>

            {/* 2. ข้อมูลส่วนตัว */}
            <button
              type="button"
              onClick={() => handleNav('profile')}
              className={topItemClass(activeMenu === 'profile')}
            >
              <User size={21} className={activeMenu === 'profile' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
              <span>ข้อมูลส่วนตัว</span>
            </button>
          </div>

          {/* 3. Group: การเรียน */}
          <div className="space-y-1 pt-3 border-t border-[#F1F5F9]">
            <button
              type="button"
              onClick={() => toggleGroup('learning')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[#1E293B] hover:bg-[#F8FAFC] transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8.5 h-8.5 rounded-xl bg-[#EFF6FF] text-[#1D74E8] border border-[#DBEAFE]/80 flex items-center justify-center shrink-0">
                  <GraduationCap size={19} />
                </span>
                <span className="text-[22px] font-bold tracking-tight text-[#0F172A]">การเรียน</span>
              </div>
              {openGroups.learning ? (
                <ChevronUp size={18} className="text-[#94A3B8]" />
              ) : (
                <ChevronDown size={18} className="text-[#94A3B8]" />
              )}
            </button>

            {openGroups.learning && (
              <div className="ml-5 pl-3 border-l-2 border-[#E2E8F0] space-y-1 mt-1">
                <button
                  type="button"
                  onClick={() => handleNav('reg-results')}
                  className={subItemClass(activeMenu === 'reg-results' || activeMenu === 'learning-history')}
                >
                  <CheckSquare size={18} className={activeMenu === 'reg-results' || activeMenu === 'learning-history' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>ผลการลงทะเบียน</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('schedule')}
                  className={subItemClass(activeMenu === 'schedule')}
                >
                  <Calendar size={18} className={activeMenu === 'schedule' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>ตารางเรียน/สอบ</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('grades')}
                  className={subItemClass(activeMenu === 'grades')}
                >
                  <Award size={18} className={activeMenu === 'grades' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>ผลการเรียน</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('projects')}
                  className={subItemClass(activeMenu === 'projects')}
                >
                  <Folder size={18} className={activeMenu === 'projects' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>ผลงาน/โครงงาน</span>
                </button>
              </div>
            )}
          </div>

          {/* 4. Group: ค้นหา */}
          <div className="space-y-1 pt-3 border-t border-[#F1F5F9]">
            <button
              type="button"
              onClick={() => toggleGroup('search')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[#1E293B] hover:bg-[#F8FAFC] transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8.5 h-8.5 rounded-xl bg-[#F0F9FF] text-[#0284C7] border border-[#BAE6FD]/80 flex items-center justify-center shrink-0">
                  <Search size={19} />
                </span>
                <span className="text-[22px] font-bold tracking-tight text-[#0F172A]">ค้นหา</span>
              </div>
              {openGroups.search ? (
                <ChevronUp size={18} className="text-[#94A3B8]" />
              ) : (
                <ChevronDown size={18} className="text-[#94A3B8]" />
              )}
            </button>

            {openGroups.search && (
              <div className="ml-5 pl-3 border-l-2 border-[#E2E8F0] space-y-1 mt-1">
                <button
                  type="button"
                  onClick={() => handleNav('courses-search')}
                  className={subItemClass(activeMenu === 'courses-search')}
                >
                  <BookOpen size={18} className={activeMenu === 'courses-search' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>วิชาที่เปิดสอน / สอบ</span>
                </button>
              </div>
            )}
          </div>

          {/* 5. Group: อื่นๆ */}
          <div className="space-y-1 pt-3 border-t border-[#F1F5F9]">
            <button
              type="button"
              onClick={() => toggleGroup('other')}
              className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-[#1E293B] hover:bg-[#F8FAFC] transition-colors cursor-pointer text-left"
            >
              <div className="flex items-center gap-2.5">
                <span className="w-8.5 h-8.5 rounded-xl bg-[#F5F3FF] text-[#7C3AED] border border-[#DDD6FE]/80 flex items-center justify-center shrink-0">
                  <LayoutGrid size={19} />
                </span>
                <span className="text-[22px] font-bold tracking-tight text-[#0F172A]">อื่นๆ</span>
              </div>
              {openGroups.other ? (
                <ChevronUp size={18} className="text-[#94A3B8]" />
              ) : (
                <ChevronDown size={18} className="text-[#94A3B8]" />
              )}
            </button>

            {openGroups.other && (
              <div className="ml-5 pl-3 border-l-2 border-[#E2E8F0] space-y-1 mt-1">
                <button
                  type="button"
                  onClick={() => handleNav('user-audit')}
                  className={subItemClass(activeMenu === 'user-audit')}
                >
                  <Clock size={18} className={activeMenu === 'user-audit' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>ประวัติการเข้าใช้ระบบ</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('user-terms')}
                  className={subItemClass(activeMenu === 'user-terms')}
                >
                  <ShieldCheck size={18} className={activeMenu === 'user-terms' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>ข้อตกลงและยินยอมเงื่อนไข</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleNav('user-settings')}
                  className={subItemClass(activeMenu === 'user-settings')}
                >
                  <Lock size={18} className={activeMenu === 'user-settings' ? 'text-[#1D74E8] shrink-0' : 'text-[#64748B] group-hover:text-[#1D74E8] transition-colors shrink-0'} />
                  <span>ตั้งค่าระบบ</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* 6. ออกจากระบบ (Bottom Pinned) */}
        <div className="pt-4 border-t border-[#F1F5F9] mt-5">
          <button
            type="button"
            onClick={() => {
              setSidebarOpen(false);
              onLogout();
            }}
            className="w-full flex items-center justify-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#FFF1F2]/75 hover:bg-[#E11D48] border border-[#FECDD3] hover:border-[#E11D48] text-[#BE123C] hover:text-white shadow-2xs transition-all duration-150 cursor-pointer font-bold text-[21.5px]"
          >
            <LogOut size={19} className="shrink-0" />
            <span>ออกจากระบบ</span>
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="tbl-user-portal min-h-screen bg-[#F4F7FB] font-thai text-[#1E293B] flex flex-col antialiased">
      {/* =========================================================================
          TOP CORPORATE NAVIGATION BAR: TWO-TONE DIAGONAL BLUE & WHITE TBL REG HEADER
          ========================================================================= */}
      <header className="sticky top-0 z-50 h-[76px] bg-white border-b border-slate-200/90 shadow-[0_2px_10px_rgba(15,23,42,0.06)]">
        {/* Decorative Background Layer (Overflow-hidden only on shapes so dropdowns never clip) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Top full-width bright azure-blue strip */}
          <div className="absolute top-0 left-0 right-0 h-[24px] bg-[#1D74E8]" />
          {/* Left diagonal trapezoid bright azure-blue brand block */}
          <div
            className="absolute top-0 left-0 bottom-0 w-[235px] sm:w-[290px] md:w-[320px] bg-[#1D74E8] drop-shadow-[4px_0_6px_rgba(29,116,232,0.22)]"
            style={{
              clipPath: 'polygon(0 0, 100% 0, calc(100% - 48px) 100%, 0 100%)'
            }}
          />
        </div>

        {/* Interactive Foreground Layer */}
        <div className="relative z-10 h-full flex flex-col">
          {/* Top Utility Blue Strip */}
          <div className="h-[24px] px-4 sm:px-6 flex items-center justify-end pl-[210px] sm:pl-[275px] md:pl-[310px]" />

          {/* Lower Main White Row + Left Brand Overlap */}
          <div className="flex-1 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Left: Hamburger Toggle & Crisp White TBL REG Logo (Centered on blue block) */}
            <div className="flex items-center gap-2.5 sm:gap-3 -mt-[24px] pr-10 shrink-0">
              <button
                type="button"
                onClick={() => setSidebarOpen((prev) => !prev)}
                className="p-2 -ml-1 text-white hover:bg-white/15 active:bg-white/25 rounded-xl transition-all cursor-pointer flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-white/40"
                title={sidebarOpen ? 'ปิดเมนู (X)' : 'เปิดเมนูนำทาง (☰)'}
                aria-label={sidebarOpen ? 'ปิดเมนู' : 'เปิดเมนูนำทาง'}
                aria-expanded={sidebarOpen}
              >
                {sidebarOpen ? (
                  <X size={23} className="transition-transform duration-200 stroke-[2.3]" />
                ) : (
                  <Menu size={23} className="transition-transform duration-200 stroke-[2.3]" />
                )}
              </button>

              <div
                className="flex items-center gap-2.5 cursor-pointer select-none"
                onClick={() => {
                  setActiveMenu('home');
                  setSidebarOpen(false);
                }}
                title="กลับสู่หน้าหลัก TBL REG"
              >
                <img
                  src={tblRegLogo}
                  alt="TBL REG Logo"
                  className="h-7 sm:h-8.5 w-auto object-contain drop-shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
                />
              </div>
            </div>

            {/* Right: Font Size, Notifications, Profile & Admin Pill (100% Original User Navbar Data) */}
            <div className="flex items-center gap-2 sm:gap-3 text-[20px] shrink-0">
              {/* Global Modern Font Size Adjuster */}
              <FontSizeControl variant="light" />

              {/* Notification Bell */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotificationsOpen(!notificationsOpen)}
                  className="relative w-10 h-10 rounded-full bg-[#F5F9FF] hover:bg-[#EAF3FF] border border-[#D8E7FA] hover:border-[#93C5FD] text-[#1D74E8] shadow-[0_2px_10px_-6px_rgba(29,116,232,0.28)] flex items-center justify-center transition-all duration-200 cursor-pointer"
                  title="การแจ้งเตือน"
                >
                  <Bell size={19} />
                  {unreadNotificationCount > 0 && (
                    <span className="absolute -top-0.5 -right-0.5 min-w-[19px] h-[19px] px-1 bg-rose-500 text-white font-bold text-[12px] rounded-full flex items-center justify-center ring-2 ring-white shadow-xs">
                      {unreadNotificationCount}
                    </span>
                  )}
                </button>

                {/* Modern Real-Data Notification Card Dropdown (Compact Proportioned) */}
                {notificationsOpen && (
                  <div className="absolute right-0 mt-2 w-[340px] sm:w-[385px] max-w-[92vw] bg-white rounded-[20px] shadow-[0_18px_46px_-12px_rgba(15,23,42,0.22)] border border-[#E2EBF8] text-[#1E293B] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* Card Header */}
                    <div className="px-4 py-3 bg-gradient-to-r from-[#F5F9FF] via-white to-[#F4FDF9] border-b border-[#EBF2FA] flex items-center justify-between gap-2.5">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-8.5 h-8.5 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D74E8] flex items-center justify-center shrink-0">
                          <Bell className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-[18px] text-[#0F172A] leading-tight">
                              การแจ้งเตือนทั้งหมด
                            </span>
                            {unreadNotificationCount > 0 ? (
                              <span className="px-2 py-0.5 rounded-full text-[13px] font-bold bg-[#FFF1F2] text-[#E11D48] border border-[#FECDD3] leading-none">
                                {unreadNotificationCount} ใหม่
                              </span>
                            ) : (
                              <span className="px-2 py-0.5 rounded-full text-[13px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] leading-none">
                                อ่านครบแล้ว
                              </span>
                            )}
                          </div>
                          <div className="text-[13.5px] text-[#64748B] font-normal leading-tight mt-0.5">
                            ข้อความแจ้งเตือนล่าสุดในระบบ TBL REG
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => setNotificationsOpen(false)}
                        className="w-7 h-7 rounded-full hover:bg-[#F1F5F9] text-[#94A3B8] hover:text-[#475569] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        title="ปิดหน้าต่างแจ้งเตือน"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Notification Items List */}
                    <div className="divide-y divide-[#F1F5F9] max-h-[380px] overflow-y-auto">
                      {notifications.map((n) => {
                        const isUnread = !readNotificationIds.includes(n.id);

                        const styleMap = {
                          news: {
                            icon: Megaphone,
                            iconBox: 'bg-[#EFF6FF] text-[#1D74E8] border-[#BFDBFE]',
                            dot: 'bg-[#1D74E8]',
                            btn: 'bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8]'
                          },
                          schedule: {
                            icon: Calendar,
                            iconBox: 'bg-[#EFF6FF] text-[#1D74E8] border-[#DBEAFE]',
                            dot: 'bg-[#2563EB]',
                            btn: 'bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8]'
                          },
                          grade: {
                            icon: CheckSquare,
                            iconBox: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
                            dot: 'bg-[#10B981]',
                            btn: 'bg-[#ECFDF5] hover:bg-[#D1FAE5] text-[#047857]'
                          },
                          'project-due': {
                            icon: FileCheck,
                            iconBox: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
                            dot: 'bg-[#F59E0B]',
                            btn: 'bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#92400E]'
                          },
                          'certify-alert': {
                            icon: AlertCircle,
                            iconBox: 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]',
                            dot: 'bg-[#F43F5E]',
                            btn: 'bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#BE123C]'
                          },
                          'project-done': {
                            icon: BadgeCheck,
                            iconBox: 'bg-[#F0F9FF] text-[#0284C7] border-[#BAE6FD]',
                            dot: 'bg-[#0284C7]',
                            btn: 'bg-[#F0F9FF] hover:bg-[#E0F2FE] text-[#0369A1]'
                          },
                          urgent: {
                            icon: Megaphone,
                            iconBox: 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]',
                            dot: 'bg-[#F43F5E]',
                            btn: 'bg-[#FFF1F2] hover:bg-[#FFE4E6] text-[#BE123C]'
                          },
                          admin: {
                            icon: ShieldCheck,
                            iconBox: 'bg-[#EFF6FF] text-[#1D74E8] border-[#DBEAFE]',
                            dot: 'bg-[#2563EB]',
                            btn: 'bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155]'
                          }
                        };

                        const cfg = styleMap[n.type] || styleMap.admin;
                        const RowIcon = cfg.icon;

                        return (
                          <div
                            key={n.id}
                            onClick={() => {
                              markNotificationRead(n.id);
                              if (n.targetMenu) setActiveMenu(n.targetMenu);
                              setNotificationsOpen(false);
                            }}
                            className={`px-4 py-3 transition-colors cursor-pointer flex items-start gap-3 ${isUnread ? 'bg-white hover:bg-[#F8FBFF]' : 'bg-[#FAFCFF]/60 hover:bg-[#F8FAFC]'
                              }`}
                          >
                            {/* Left Category Icon */}
                            <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 ${cfg.iconBox}`}>
                              <RowIcon className="w-4 h-4" />
                            </div>

                            {/* Content Body */}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex items-center gap-1.5 flex-wrap min-w-0">
                                  <span className={`text-[16px] leading-snug ${isUnread ? 'font-bold text-[#0F172A]' : 'font-bold text-[#475569]'}`}>
                                    {n.title}
                                  </span>
                                  {n.badge && (
                                    <span
                                      className={`px-2 py-0.5 rounded-full text-[12px] font-bold border leading-none ${n.badge === 'ประกาศด่วน' || n.badge === 'ต้องดำเนินการ'
                                        ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
                                        : n.badge === 'ข่าวสารใหม่' || n.badge === 'อัปเดตข่าวสาร'
                                          ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
                                          : 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]'
                                        }`}
                                    >
                                      {n.badge}
                                    </span>
                                  )}
                                </div>
                                {isUnread && (
                                  <span className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${cfg.dot}`} />
                                )}
                              </div>

                              <div className="text-[14.5px] text-[#475569] font-normal leading-snug mt-0.5 line-clamp-2">
                                {n.message}
                              </div>

                              <div className="flex items-center justify-between gap-2 mt-2">
                                <span className="inline-flex items-center gap-1 text-[13.5px] text-[#94A3B8] font-normal">
                                  <Clock className="w-3 h-3" />
                                  <span>{n.time}</span>
                                </span>
                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    markNotificationRead(n.id);
                                    if (n.targetMenu) setActiveMenu(n.targetMenu);
                                    setNotificationsOpen(false);
                                  }}
                                  className={`px-2.5 py-0.5 rounded-lg text-[14px] font-bold transition-colors cursor-pointer shrink-0 ${cfg.btn}`}
                                >
                                  {n.actionLabel}
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer */}
                    <div className="px-4 py-2.5 bg-[#F8FAFC] border-t border-[#EBF2FA] flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={markAllNotificationsRead}
                        disabled={unreadNotificationCount === 0}
                        className="inline-flex items-center gap-1.5 text-[14.5px] font-bold text-[#1D74E8] hover:text-[#1D4ED8] hover:underline disabled:opacity-45 disabled:no-underline disabled:cursor-default cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>ทำเครื่องหมายว่าอ่านทั้งหมดแล้ว</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setNotificationsOpen(false)}
                        className="px-3.5 py-1 rounded-lg bg-[#E2E8F0]/80 hover:bg-[#CBD5E1] text-[#334155] text-[14.5px] font-bold transition-colors cursor-pointer"
                      >
                        ปิด
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Employee ID & Avatar (Soft Pastel Pill Trigger + Friendly Dropdown) */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="group/btn flex items-center gap-2.5 pl-3 pr-1.5 py-1 rounded-full bg-[#F5F9FF] hover:bg-[#EAF3FF] border border-[#D8E7FA] hover:border-[#93C5FD] shadow-[0_2px_10px_-6px_rgba(29,116,232,0.28)] transition-all duration-200 cursor-pointer select-none"
                >
                  <div className="hidden md:block text-right leading-tight">
                    <div className="font-bold text-[#0F172A] text-[17.5px] group-hover/btn:text-[#1D4ED8] transition-colors">
                      {empInfo.name}
                    </div>
                    <div className="text-[13.5px] text-[#0284C7] font-mono font-bold">
                      {empInfo.id}
                    </div>
                  </div>
                  <div className="relative shrink-0">
                    <div className="w-9 h-9 rounded-full overflow-hidden ring-2 ring-white border border-[#BFDBFE] shadow-xs">
                      <img
                        src={profilePhoto}
                        alt={empInfo.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-[#10B981] ring-2 ring-white" />
                  </div>
                </button>

                {/* Modern Friendly User Dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2.5 w-76 max-w-[92vw] bg-white rounded-[22px] shadow-[0_18px_44px_-14px_rgba(15,23,42,0.22)] border border-[#DCE8F8] text-[#1E293B] overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* Soft Pastel Identity Header */}
                    <div className="px-4 py-4 bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-b border-[#E4EEF9] flex items-center gap-3.5">
                      <div className="relative shrink-0">
                        <div className="w-12 h-12 rounded-full overflow-hidden ring-2 ring-white border border-[#BFDBFE] shadow-sm bg-white">
                          <img
                            src={profilePhoto}
                            alt={empInfo.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-[#10B981] ring-2 ring-white" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-[19px] font-bold text-[#0F172A] truncate leading-snug">
                          {empInfo.name}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5 flex-wrap">
                          <span className="px-2 py-0.5 rounded-full text-[13px] font-mono font-bold bg-white text-[#1D4ED8] border border-[#BFDBFE] leading-none">
                            {empInfo.id}
                          </span>
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[12.5px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] leading-none">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                            ใช้งานปกติ
                          </span>
                        </div>
                        <div className="text-[14.5px] text-[#475569] font-normal truncate mt-1">
                          {empInfo.dept}
                        </div>
                      </div>
                    </div>

                    {/* Friendly Action Links */}
                    <div className="p-2 space-y-1">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMenu('profile');
                          setUserMenuOpen(false);
                        }}
                        className="group w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2.5 cursor-pointer text-[#1E293B] hover:bg-[#F5F9FF] transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#1D74E8] flex items-center justify-center shrink-0">
                            <User size={16} />
                          </span>
                          <span className="text-[17.5px] font-bold">ข้อมูลส่วนตัว</span>
                        </span>
                        <ChevronRight size={15} className="text-[#CBD5E1] group-hover:text-[#1D74E8] group-hover:translate-x-0.5 transition-all" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal('competency');
                          setUserMenuOpen(false);
                        }}
                        className="group w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2.5 cursor-pointer text-[#1E293B] hover:bg-[#FFFDF5] transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-xl bg-[#FFFBEB] text-[#D97706] flex items-center justify-center shrink-0">
                            <Award size={16} />
                          </span>
                          <span className="text-[17.5px] font-bold">Competency Matrix</span>
                        </span>
                        <ChevronRight size={15} className="text-[#CBD5E1] group-hover:text-[#D97706] group-hover:translate-x-0.5 transition-all" />
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          openChangePasswordModal();
                        }}
                        className="group w-full text-left px-3 py-2 rounded-xl flex items-center justify-between gap-2.5 cursor-pointer text-[#1E293B] hover:bg-[#F2FDF7] transition-colors"
                      >
                        <span className="flex items-center gap-3">
                          <span className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
                            <Lock size={16} />
                          </span>
                          <span className="text-[17.5px] font-bold">เปลี่ยนรหัสผ่าน</span>
                        </span>
                        <ChevronRight size={15} className="text-[#CBD5E1] group-hover:text-[#059669] group-hover:translate-x-0.5 transition-all" />
                      </button>
                    </div>

                    {/* Footer Actions */}
                    <div className="border-t border-[#EEF2F7] p-2 space-y-1">
                      {onNavigateToAdmin && (
                        <button
                          type="button"
                          onClick={() => {
                            setUserMenuOpen(false);
                            onNavigateToAdmin();
                          }}
                          className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-3 cursor-pointer text-[#1D4ED8] hover:bg-[#EFF6FF] transition-colors"
                        >
                          <span className="w-8 h-8 rounded-xl bg-[#F0F9FF] text-[#0284C7] flex items-center justify-center shrink-0">
                            <Eye size={16} />
                          </span>
                          <span className="text-[17.5px] font-bold">กลับสู่มุมมอง Admin</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setUserMenuOpen(false);
                          onLogout();
                        }}
                        className="w-full text-left px-3 py-2 rounded-xl flex items-center gap-3 cursor-pointer text-[#E11D48] hover:bg-[#FFF1F2] transition-colors"
                      >
                        <span className="w-8 h-8 rounded-xl bg-[#FFF1F2] text-[#E11D48] flex items-center justify-center shrink-0">
                          <LogOut size={16} />
                        </span>
                        <span className="text-[17.5px] font-bold">ออกจากระบบ</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Clean Blue CTA Pill on White Navbar */}
              {onNavigateToAdmin && (
                <button
                  type="button"
                  onClick={onNavigateToAdmin}
                  className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] border border-[#BFDBFE] text-[#1D4ED8] text-[19px] font-bold transition-all cursor-pointer active:scale-[0.98]"
                  title="สลับกลับสู่มุมมองผู้ดูแลระบบ"
                >
                  <Eye size={15} />
                  <span>มุมมอง Admin</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* =========================================================================
          COLLAPSIBLE OVERLAY SIDEBAR & BACKDROP
          ========================================================================= */}
      {/* Backdrop overlay: fades in smoothly when sidebar is open, click outside to close */}
      <div
        className={`fixed inset-0 top-[76px] bg-slate-900/30 backdrop-blur-[2px] z-40 transition-opacity duration-300 ease-in-out ${sidebarOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
        onClick={() => setSidebarOpen(false)}
        aria-hidden="true"
      />

      {/* Crisp World-Class White Overlay Sidebar */}
      <aside
        className={`fixed top-[76px] left-0 bottom-0 z-40 w-[310px] sm:w-[335px] bg-white border-r border-[#E2E8F0] shadow-[10px_0_32px_-12px_rgba(15,23,42,0.12)] flex flex-col transition-transform duration-300 ease-in-out select-none ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        aria-label="เมนูหลัก"
      >
        <div className="flex-1 overflow-y-auto p-4 flex flex-col justify-between">
          {renderSidebarContent()}
        </div>
      </aside>

      {/* =========================================================================
          MAIN CONTAINER: FULL-WIDTH BODY CONTENT
          ========================================================================= */}
      <div className="flex-1 flex w-full">
        {/* Right Main Body Content - Expands full width when sidebar is collapsed */}
        <div className="flex-1 min-w-0 flex flex-col bg-[#F4F7FB] overflow-x-hidden">
          {/* First-Login Change Password Prompt Banner (Shown when Admin set initial password) */}
          {mustChangePasswordBanner && (
            <div className="bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-b border-[#BFDBFE] px-4 sm:px-6 py-3">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                <div className="flex items-center gap-2.5 text-[#1E3A8A] text-[18.5px]">
                  <span className="w-8 h-8 rounded-xl bg-[#1D74E8] text-white flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </span>
                  <span>
                    <strong className="font-bold">แนะนำเพื่อความปลอดภัย:</strong> คุณเข้าสู่ระบบด้วยรหัสผ่านเริ่มต้นจากผู้ดูแลระบบ สามารถเปลี่ยนเป็นรหัสผ่านส่วนตัวของคุณได้ทันที
                  </span>
                </div>
                <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={openChangePasswordModal}
                    className="px-4 py-1.5 rounded-full bg-[#1D74E8] hover:bg-[#165EC4] text-white font-bold text-[17px] transition-colors cursor-pointer shadow-xs"
                  >
                    เปลี่ยนรหัสผ่านตอนนี้
                  </button>
                  <button
                    type="button"
                    onClick={() => setMustChangePasswordBanner(false)}
                    className="p-1.5 rounded-full text-[#64748B] hover:bg-white/80 cursor-pointer"
                    title="ซ่อนแถบแจ้งเตือนนี้ชั่วคราว"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
          {/* =========================================================================
              VIEW: HOME (หน้าหลัก — Modern Deep Navy Tech Hero + Crisp White Cards)
              ========================================================================= */}
          {activeMenu === 'home' && (
            <>
              {/* 1. FULL-BLEED DEEP NAVY GLOWING HERO BANNER */}
              <section
                className="relative w-full overflow-hidden bg-[#040E23] text-white"
                onMouseEnter={() => setIsCarouselHovered(true)}
                onMouseLeave={() => setIsCarouselHovered(false)}
              >
                {/* Crisp Full-Clarity Hero Image (No Blur / No Fog) */}
                <div className="absolute inset-0 pointer-events-none">
                  <img
                    src={currentAnnouncement.image || heroWarehouseFleetImg}
                    alt=""
                    aria-hidden="true"
                    onError={(e) => {
                      if (e.currentTarget.src !== heroWarehouseFleetImg) {
                        e.currentTarget.src = heroWarehouseFleetImg;
                      }
                    }}
                    className="absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-all duration-700"
                  />
                  {/* Clean subtle left-only readability gradient so image stays crystal clear */}
                  <div className="absolute inset-0 bg-gradient-to-r from-[#040E23]/75 via-[#040E23]/30 to-transparent" />
                  {/* Soft top fade so the transparent navbar blends into the hero and stays readable */}
                  <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#040E23]/70 via-[#040E23]/25 to-transparent" />
                </div>

                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-8 sm:pt-9 sm:pb-9 lg:pt-10 lg:pb-10">
                  <div className="max-w-xl space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-sky-300/25 backdrop-blur-md text-sky-200 text-[17px] font-bold">
                      <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-pulse" />
                      <span>{currentAnnouncement.badge}</span>
                      <span className="text-white/30">•</span>
                      <span className="text-slate-300 font-medium">{currentAnnouncement.date}</span>
                    </div>

                    <div className="space-y-1">
                      <h1 className="text-[28px] sm:text-[30px] lg:text-[34px] font-extrabold tracking-tight leading-[1.2] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
                        {currentAnnouncement.titleLine1}
                      </h1>
                      <h2 className="text-[28px] sm:text-[30px] lg:text-[34px] font-extrabold tracking-tight leading-[1.2] text-white drop-shadow-[0_4px_18px_rgba(0,0,0,0.45)]">
                        {currentAnnouncement.titleLine2}
                      </h2>
                    </div>

                    <p className="text-[20px] sm:text-[20px] text-slate-200 font-normal leading-relaxed max-w-lg drop-shadow-xs">
                      {currentAnnouncement.subtitle}
                    </p>

                    {/* Primary Clean Blue CTA Button */}
                    <div className="pt-0.5 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setActiveModal('announcement')}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D74E8] hover:bg-[#165EC4] text-white font-bold text-[20px] shadow-md transition-all hover:-translate-y-0.5 cursor-pointer active:scale-[0.98]"
                      >
                        <span>อ่านรายละเอียดข่าว</span>
                        <ArrowRight size={16} />
                      </button>

                      <button
                        type="button"
                        onClick={() => setActiveMenu('schedule')}
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/20 text-white font-bold text-[20px] backdrop-blur-md transition-all cursor-pointer"
                      >
                        <Calendar size={16} className="text-sky-300" />
                        <span>ดูตารางเรียน</span>
                      </button>
                    </div>

                    {/* Sleek Carousel Controls */}
                    <div className="pt-1 flex items-center gap-2.5">
                      <button
                        type="button"
                        onClick={handlePrevAnnouncement}
                        className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
                        title="ข่าวก่อนหน้า"
                      >
                        <ChevronLeft size={16} />
                      </button>

                      <div className="flex items-center gap-1.5">
                        {announcements.map((_, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setAnnouncementIndex(idx)}
                            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${announcementIndex === idx
                              ? 'w-7 bg-[#38BDF8] shadow-[0_0_10px_rgba(56,189,248,0.85)]'
                              : 'w-2 bg-white/40 hover:bg-white/75'
                              }`}
                            title={`ข่าวสารที่ ${idx + 1}`}
                          />
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={handleNextAnnouncement}
                        className="w-8 h-8 rounded-full bg-white/12 hover:bg-white/22 border border-white/20 text-white flex items-center justify-center transition-all cursor-pointer backdrop-blur-md"
                        title="ข่าวถัดไป"
                      >
                        <ChevronRight size={16} />
                      </button>

                      <span className="text-[17px] text-slate-300 font-medium ml-1">
                        ข่าวที่ {announcementIndex + 1} / {announcements.length}
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* =====================================================================
                  2. CRISP WHITE SURFACE WITH 3 ELEVATED FEATURE CARDS (Matching Reference)
                  ===================================================================== */}
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 space-y-7">
                {/* 3 Signature Crisp White Horizontal Cards (Core Daily Actions — 100% Original Data) */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {/* Card 1: ผลการลงทะเบียน */}
                  <div
                    onClick={() => setActiveMenu('reg-results')}
                    className="bg-white rounded-2xl border border-[#E5ECF6] hover:border-[#93C5FD] p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_36px_rgba(29,116,232,0.12)] hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0B3A82] to-[#1D74E8] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(29,116,232,0.28)] shrink-0 group-hover:scale-105 transition-transform">
                        <CheckSquare className="w-7 h-7" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-[24px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-tight">
                            ผลการลงทะเบียน
                          </h3>
                          <span className="text-[17px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                            อนุมัติ 4 วิชา
                          </span>
                        </div>
                        <p className="text-[20px] font-normal text-[#64748B] mt-1 leading-snug">
                          ตรวจสอบรายวิชาที่ลงทะเบียน
                        </p>
                      </div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#F1F5F9] group-hover:bg-[#1D74E8] text-[#475569] group-hover:text-white flex items-center justify-center shrink-0 transition-all group-hover:translate-x-0.5">
                      <ArrowRight size={17} />
                    </div>
                  </div>

                  {/* Card 2: ตารางเรียน */}
                  <div
                    onClick={() => setActiveMenu('schedule')}
                    className="bg-white rounded-2xl border border-[#E5ECF6] hover:border-[#93C5FD] p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_36px_rgba(29,116,232,0.12)] hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#165EC4] to-[#348EF5] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(52,142,245,0.28)] shrink-0 group-hover:scale-105 transition-transform">
                        <Calendar className="w-7 h-7" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-[24px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-tight">
                            ตารางเรียน
                          </h3>
                          <span className="text-[17px] font-bold px-2.5 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                            ศุกร์นี้มีเรียน
                          </span>
                        </div>
                        <p className="text-[20px] font-normal text-[#64748B] mt-1 leading-snug">
                          ดูตารางเรียนและตารางสอบ
                        </p>
                      </div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#F1F5F9] group-hover:bg-[#1D74E8] text-[#475569] group-hover:text-white flex items-center justify-center shrink-0 transition-all group-hover:translate-x-0.5">
                      <ArrowRight size={17} />
                    </div>
                  </div>

                  {/* Card 3: ผลการศึกษา */}
                  <div
                    onClick={() => setActiveMenu('grades')}
                    className="bg-white rounded-2xl border border-[#E5ECF6] hover:border-[#93C5FD] p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer shadow-[0_8px_28px_rgba(15,23,42,0.05)] hover:shadow-[0_14px_36px_rgba(29,116,232,0.12)] hover:-translate-y-1 transition-all duration-200 group"
                  >
                    <div className="flex items-center gap-4 min-w-0">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#60A5FA] text-white flex items-center justify-center shadow-[0_8px_18px_rgba(37,99,235,0.26)] shrink-0 group-hover:scale-105 transition-transform">
                        <GraduationCap className="w-7 h-7" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <h3 className="text-[24px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-tight">
                            ผลการศึกษา
                          </h3>
                          <span className="text-[17px] font-bold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                            GPA 3.82 ดีเลิศ
                          </span>
                        </div>
                        <p className="text-[20px] font-normal text-[#64748B] mt-1 leading-snug">
                          GPA และผลการเรียน
                        </p>
                      </div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#F1F5F9] group-hover:bg-[#1D74E8] text-[#475569] group-hover:text-white flex items-center justify-center shrink-0 transition-all group-hover:translate-x-0.5">
                      <ArrowRight size={17} />
                    </div>
                  </div>
                </div>

                {/* 3. Project ภาพรวมโครงงาน (Preserved 100% Original Data — Harmonized Crisp White Enterprise Cards) */}
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-1">
                    <div className="flex items-center gap-3 flex-wrap">
                      <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D74E8] flex items-center justify-center">
                        <Folder className="w-5 h-5" />
                      </div>
                      <h2 className="text-[28px] sm:text-[28px] font-bold text-[#0F172A]">
                        Project
                      </h2>
                      <span className="text-[20px] font-bold text-[#1D4ED8] bg-[#EFF6FF] px-3 py-0.5 rounded-full border border-[#BFDBFE]">
                        ภาพรวมโครงงาน
                      </span>
                    </div>
                    <span className="text-[20px] font-medium text-[#64748B]">
                      สรุปสถานะและความคืบหน้าโครงงานทั้งหมด
                    </span>
                  </div>

                  {/* 3 Soft Pastel 3D Folder Cards (Matching Reference Image 2 — 100% Original Data) */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {[
                      {
                        id: 'total',
                        category: 'TOTAL PROJECTS',
                        statusText: 'ทั้งหมด',
                        count: '5',
                        unit: 'โครงงาน',
                        trend: '↑ 12.5%',
                        icon: <FileText size={17} className="text-[#3B5998]" />,
                        backColor: '#DCE3F9',
                        frontFrom: '#F5F7FF',
                        frontTo: '#ECEFFE',
                        trendClass: 'bg-white/80 text-[#3B5998] border-[#D5DDF8]',
                        accentText: 'text-[#2B4C8C]',
                        badgeColor: 'bg-[#3B5998]'
                      },
                      {
                        id: 'completed',
                        category: 'COMPLETED',
                        statusText: 'สำเร็จแล้ว',
                        count: '1',
                        unit: 'โครงงาน (20%)',
                        trend: '↑ 8.3%',
                        icon: <CheckCircle2 size={17} className="text-[#0E7490]" />,
                        backColor: '#CDE8F6',
                        frontFrom: '#F2FAFF',
                        frontTo: '#E4F4FD',
                        trendClass: 'bg-white/80 text-[#0E7490] border-[#C2E3F4]',
                        accentText: 'text-[#0E7490]',
                        badgeColor: 'bg-[#0E7490]'
                      },
                      {
                        id: 'in-progress',
                        category: 'IN PROGRESS',
                        statusText: 'กำลังดำเนินการ',
                        count: '3',
                        unit: 'โครงงาน (60% เฉลี่ย)',
                        trend: '↑ 10.2%',
                        icon: <Clock size={17} className="text-[#B45E2A]" />,
                        backColor: '#F6E1CE',
                        frontFrom: '#FFF8F2',
                        frontTo: '#FDEEE0',
                        trendClass: 'bg-white/80 text-[#B45E2A] border-[#F0D5BC]',
                        accentText: 'text-[#B45E2A]',
                        badgeColor: 'bg-[#C4703A]'
                      }
                    ].map((card) => (
                      <div
                        key={card.id}
                        onClick={() => setActiveMenu('projects')}
                        className="group relative text-left w-full pt-10 pb-5 px-6 cursor-pointer transition-all duration-200 hover:-translate-y-1 flex flex-col justify-between min-h-[196px]"
                      >
                        {/* 2-Layer Soft Pastel 3D Folder SVG Silhouette */}
                        <svg
                          viewBox="0 0 360 196"
                          preserveAspectRatio="none"
                          className="absolute inset-0 w-full h-full pointer-events-none drop-shadow-[0_6px_18px_rgba(15,23,42,0.05)] group-hover:drop-shadow-[0_12px_26px_rgba(15,23,42,0.09)] transition-all"
                          aria-hidden="true"
                        >
                          <defs>
                            <linearGradient id={`user-proj-folder-${card.id}`} x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor={card.frontFrom} />
                              <stop offset="100%" stopColor={card.frontTo} />
                            </linearGradient>
                          </defs>
                          {/* Back Peeking Folder Layer */}
                          <path
                            d="M24,2 L126,2 C146,2 150,26 172,26 L340,26 Q358,26 358,44 L358,176 Q358,194 340,194 L24,194 Q6,194 6,176 L6,20 Q6,2 24,2 Z"
                            fill={card.backColor}
                          />
                          {/* Front Soft Milky-Pastel Folder Layer */}
                          <path
                            d="M18,12 L120,12 C140,12 144,36 166,36 L332,36 Q350,36 350,54 L350,178 Q350,196 332,196 L18,196 Q0,196 0,178 L0,30 Q0,12 18,12 Z"
                            fill={`url(#user-proj-folder-${card.id})`}
                          />
                        </svg>

                        {/* Top-Right Subtle Circular Icon Badge (Matching Reference Circle) */}
                        <div className="absolute right-6 top-11 z-10 w-9 h-9 rounded-full bg-white/75 border border-slate-900/6 flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform">
                          {card.icon}
                        </div>

                        {/* Folder Body Content */}
                        <div className="relative z-10 pr-12 mt-1">
                          <div className="flex items-center gap-1.5 text-[16px] font-semibold text-[#64748B]">
                            <span className="uppercase tracking-wide font-bold text-[#475569]">
                              {card.category}
                            </span>
                            <span className="text-slate-400">•</span>
                            <span>{card.statusText}</span>
                          </div>

                          <div className="mt-1 flex items-baseline gap-2 flex-wrap">
                            <span className="text-[32px] font-black text-[#0F172A] leading-none tracking-tight">
                              {card.count}
                            </span>
                            <span className="text-[20px] font-bold text-[#1E293B] leading-snug">
                              {card.unit}
                            </span>
                          </div>
                        </div>

                        {/* Subtle Divider + Bottom Avatars & Action Row */}
                        <div className="relative z-10 mt-4 pt-3 border-t border-slate-900/6 flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <div className="flex items-center -space-x-1.5">
                              <img
                                src={profilePhoto}
                                alt={empInfo.name}
                                className="w-7 h-7 rounded-full object-cover ring-2 ring-white/90 shadow-2xs"
                              />
                              <span
                                className={`w-7 h-7 rounded-full ${card.badgeColor} text-white text-[15px] font-bold flex items-center justify-center ring-2 ring-white/90 shadow-2xs`}
                              >
                                {card.count}
                              </span>
                            </div>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[15px] font-bold border ${card.trendClass}`}>
                              {card.trend}
                            </span>
                          </div>

                          <span className={`${card.accentText} group-hover:translate-x-0.5 font-bold text-[19px] flex items-center gap-1 transition-transform whitespace-nowrap`}>
                            <span>ดูรายละเอียด</span>
                            <span>→</span>
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 4. สัดส่วนสถานะโครงงาน (Project Status Distribution — Stacked Friendly Layout) */}
                <div className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_10px_30px_-14px_rgba(29,116,232,0.14)] overflow-hidden">
                  {/* Soft Pastel Card Header */}
                  <div className="px-5 sm:px-7 py-5 bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-b border-[#E2ECF9] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start sm:items-center gap-3.5">
                      <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#1D74E8] to-[#0EA5E9] text-white flex items-center justify-center shadow-md shadow-blue-500/20 shrink-0">
                        <PieChart className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h2 className="text-[26px] sm:text-[28px] font-bold text-[#0F172A] leading-tight">
                            สัดส่วนสถานะโครงงาน
                          </h2>
                          <span className="text-[18px] font-bold text-[#1D4ED8] bg-white px-3 py-0.5 rounded-full border border-[#BFDBFE] shadow-2xs">
                            ปีการศึกษา 2568
                          </span>
                        </div>
                        <p className="text-[19px] font-normal text-[#475569] mt-0.5">
                          ภาพรวมการจำแนกสถานะโครงงานทั้งหมดตามเกณฑ์การดำเนินงานและการตรวจรับ
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setDistributionCollapsed(!distributionCollapsed)}
                      className="px-4 py-2 rounded-full border border-[#D6E7FF] bg-white hover:bg-[#F5F9FF] text-[#1E3A8A] text-[18px] font-bold flex items-center gap-2 cursor-pointer transition-all self-start lg:self-center shrink-0 shadow-xs"
                    >
                      {distributionCollapsed ? (
                        <EyeOff size={16} className="text-[#64748B]" />
                      ) : (
                        <Eye size={16} className="text-[#1D74E8]" />
                      )}
                      <span>{distributionCollapsed ? 'แสดงสัดส่วนสถานะโครงงาน' : 'ซ่อนสัดส่วนสถานะโครงงาน'}</span>
                      {distributionCollapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
                    </button>
                  </div>

                  {/* Card Body (Collapsible) */}
                  {!distributionCollapsed && (
                    <div className="p-5 sm:p-7 space-y-5">
                      {/* TOP: Donut Chart & Friendly Breakdown Showcase */}
                      <div className="rounded-[22px] bg-gradient-to-r from-[#F7FBFF] via-white to-[#F3FDF8] border border-[#E2ECF9] p-5 sm:p-6 flex flex-col md:flex-row items-center gap-6 sm:gap-8">
                        {/* Donut Chart */}
                        <div className="relative w-44 h-44 sm:w-48 sm:h-48 flex items-center justify-center shrink-0">
                          <svg viewBox="0 0 160 160" className="w-full h-full transform -rotate-90 drop-shadow-[0_4px_12px_rgba(29,116,232,0.12)]">
                            <circle cx="80" cy="80" r="58" fill="transparent" stroke="#E2E8F0" strokeWidth="18" />
                            <circle
                              cx="80"
                              cy="80"
                              r="58"
                              fill="transparent"
                              stroke="#1D74E8"
                              strokeWidth="18"
                              strokeDasharray={`${0.6 * 364.4} 364.4`}
                              strokeDashoffset="0"
                            />
                            <circle
                              cx="80"
                              cy="80"
                              r="58"
                              fill="transparent"
                              stroke="#F59E0B"
                              strokeWidth="18"
                              strokeDasharray={`${0.2 * 364.4} 364.4`}
                              strokeDashoffset={`${-0.6 * 364.4}`}
                            />
                            <circle
                              cx="80"
                              cy="80"
                              r="58"
                              fill="transparent"
                              stroke="#10B981"
                              strokeWidth="18"
                              strokeDasharray={`${0.2 * 364.4} 364.4`}
                              strokeDashoffset={`${-0.8 * 364.4}`}
                            />
                          </svg>

                          <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none">
                            <span className="text-[42px] font-black text-[#0F172A] leading-none">5</span>
                            <span className="text-[15.5px] font-bold text-[#64748B] uppercase tracking-wider mt-1">
                              Total Projects
                            </span>
                          </div>
                        </div>

                        {/* Right Side of Donut: Summary Pills & Clean Breakdown Bars */}
                        <div className="flex-1 w-full space-y-4">
                          <div className="flex flex-wrap items-center justify-between gap-2.5">
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#1E293B] text-[18px] font-bold">
                                <Folder size={15} className="text-[#1D74E8]" />
                                <span>รวมทั้งหมด 5 โครงงาน</span>
                              </span>
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-[18px] font-bold">
                                <ShieldCheck size={15} className="text-[#10B981]" />
                                <span>อัตราสำเร็จ 80%</span>
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1.5 text-[16.5px] text-[#64748B] font-normal">
                              <Clock size={14} className="text-[#94A3B8]" />
                              อัปเดตข้อมูลล่าสุด 28 ก.พ. 2568
                            </span>
                          </div>

                          {/* 3 Clean Interactive Progress Breakdown Rows */}
                          <div className="space-y-2">
                            <div
                              onClick={() => setActiveMenu('projects')}
                              className="group p-2.5 -mx-2.5 rounded-xl hover:bg-[#EFF6FF]/70 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-2 text-[18.5px] mb-1.5">
                                <span className="inline-flex items-center gap-2 font-bold text-[#1E293B] group-hover:text-[#1D4ED8] transition-colors">
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#1D74E8]" />
                                  กำลังดำเนินการ (กำลังทำ)
                                </span>
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[14.5px] font-bold">
                                    ↑ 10.2%
                                  </span>
                                  <span className="font-bold text-[#1D4ED8]">3 โครงงาน • 60%</span>
                                  <ArrowRight size={15} className="text-[#1D74E8] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                                </div>
                              </div>
                              <div className="w-full h-2.5 rounded-full bg-[#E2E8F0]/75 overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-[#1D74E8] to-[#38BDF8]" style={{ width: '60%' }} />
                              </div>
                            </div>

                            <div
                              onClick={() => setActiveMenu('projects')}
                              className="group p-2.5 -mx-2.5 rounded-xl hover:bg-[#ECFDF5]/70 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-2 text-[18.5px] mb-1.5">
                                <span className="inline-flex items-center gap-2 font-bold text-[#1E293B] group-hover:text-[#047857] transition-colors">
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                                  เสร็จสมบูรณ์ (สำเร็จ)
                                </span>
                                <div className="flex items-center gap-2">
                                  <span className="px-2 py-0.5 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-[14.5px] font-bold">
                                    ↑ 8.3%
                                  </span>
                                  <span className="font-bold text-[#047857]">1 โครงงาน • 20%</span>
                                  <ArrowRight size={15} className="text-[#059669] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                                </div>
                              </div>
                              <div className="w-full h-2.5 rounded-full bg-[#E2E8F0]/75 overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-[#10B981] to-[#34D399]" style={{ width: '20%' }} />
                              </div>
                            </div>

                            <div
                              onClick={() => setActiveMenu('projects')}
                              className="group p-2.5 -mx-2.5 rounded-xl hover:bg-[#FFFBEB]/80 transition-colors cursor-pointer"
                            >
                              <div className="flex items-center justify-between gap-2 text-[18.5px] mb-1.5">
                                <span className="inline-flex items-center gap-2 font-bold text-[#1E293B] group-hover:text-[#B45309] transition-colors">
                                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                                  รอตรวจรับ (รอตรวจ)
                                </span>
                                <div className="flex items-center gap-2">
                                  <span className="font-bold text-[#B45309]">1 โครงงาน • 20%</span>
                                  <ArrowRight size={15} className="text-[#D97706] opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
                                </div>
                              </div>
                              <div className="w-full h-2.5 rounded-full bg-[#E2E8F0]/75 overflow-hidden">
                                <div className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FBBF24]" style={{ width: '20%' }} />
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Bottom Bar */}
                  <div className="px-5 sm:px-7 py-4 bg-[#F8FAFC]/80 border-t border-[#E5EEF9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 text-[19px] text-[#334155] font-normal">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#1D74E8] inline-block shrink-0" />
                      <span>เป้าหมาย WIG ภาพรวมดำเนินงานตามเกณฑ์มาตรฐานสถาบัน</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveMenu('projects')}
                      className="px-5 py-2 rounded-full bg-gradient-to-r from-[#1D74E8] to-[#2563EB] hover:from-[#2563EB] hover:to-[#1D4ED8] text-white font-bold text-[19px] cursor-pointer flex items-center gap-2 transition-all shadow-[0_6px_16px_rgba(29,116,232,0.24)] hover:shadow-[0_8px_22px_rgba(29,116,232,0.34)]"
                    >
                      <span>เปิดดูผลงาน/โครงงานทั้งหมด</span>
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </main>
            </>
          )}

          {/* =========================================================================
              VIEW: PROFILE (ข้อมูลส่วนตัว)
              ========================================================================= */}
          {activeMenu === 'profile' && (
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
              {/* Unified Hero Profile Card (Clean Header + Identity + Change Password Action) */}
              <div className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_10px_30px_-14px_rgba(29,116,232,0.14)] overflow-hidden">
                {/* Soft Pastel Top Header Strip */}
                <div className="relative overflow-hidden px-6 py-4 bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-b border-[#E2ECF9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveMenu('home')}
                      title="กลับหน้าหลัก"
                      aria-label="กลับหน้าหลัก"
                      className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
                    </button>
                    <div className="w-11 h-11 shrink-0 rounded-2xl bg-gradient-to-br from-[#1D74E8] to-[#0EA5E9] text-white flex items-center justify-center shadow-sm">
                      <User className="w-5.5 h-5.5" />
                    </div>
                    <div>
                      <h1 className="text-[26px] font-bold text-[#0F172A] leading-tight">
                        ข้อมูลส่วนตัว
                      </h1>
                      <div className="text-[17.5px] text-[#475569] font-normal">
                        รายละเอียดประวัติการทำงาน ข้อมูลสังกัด และความปลอดภัยบัญชี
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 self-end sm:self-center">
                    <button
                      type="button"
                      onClick={openChangePasswordModal}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1D74E8] hover:bg-[#165EC4] text-white shadow-xs transition-all cursor-pointer text-[18px] font-bold"
                    >
                      <Lock className="w-4 h-4" />
                      <span>เปลี่ยนรหัสผ่าน</span>
                    </button>
                  </div>
                </div>

                {/* Main Identity Body (Clean & Spacious) */}
                <div className="p-6 flex flex-col sm:flex-row items-center sm:items-center gap-5">
                  <div className="relative shrink-0">
                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden ring-4 ring-[#EFF6FF] border-2 border-[#93C5FD] shadow-md bg-white">
                      <img src={profilePhoto} alt={empInfo.name} className="w-full h-full object-cover" />
                    </div>
                    <span
                      title="สถานะใช้งานปกติ"
                      className="absolute bottom-1.5 right-1.5 w-5 h-5 rounded-full bg-[#10B981] ring-3 ring-white"
                    />
                  </div>

                  <div className="flex-1 text-center sm:text-left space-y-2 min-w-0">
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
                      <h2 className="text-[28px] sm:text-[30px] font-bold text-[#0F172A] leading-tight">
                        {empInfo.name}
                      </h2>
                      <span className="text-[17px] font-bold px-3 py-0.5 rounded-full bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] font-mono">
                        {empInfo.id}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-[17px] font-bold px-3 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        {empInfo.status}
                      </span>
                    </div>

                    <div className="text-[21px] text-[#1E3A8A] font-bold leading-snug">
                      {empInfo.role}
                    </div>

                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-0.5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[17.5px] text-[#475569] font-normal">
                        <BadgeCheck className="w-4 h-4 text-[#1D74E8]" />
                        {empInfo.dept}
                      </span>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F0F9FF] border border-[#BAE6FD] text-[17.5px] text-[#0369A1] font-normal">
                        <MapPin className="w-4 h-4 text-[#0284C7]" />
                        {empInfo.hub}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2-Column Real Admin-Entered Employee Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {/* Card 1: ข้อมูลสังกัดและตำแหน่งงาน */}
                <div className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_8px_24px_-12px_rgba(29,116,232,0.12)] overflow-hidden">
                  <div className="px-5 py-4 bg-gradient-to-r from-[#EFF6FF] to-[#F8FBFF] border-b border-[#E5EEF9] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] text-[#1D74E8] flex items-center justify-center shrink-0">
                      <BadgeCheck className="w-5 h-5" />
                    </div>
                    <h3 className="text-[22px] font-bold text-[#0F172A]">
                      ข้อมูลสังกัดและตำแหน่งงาน
                    </h3>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#F0F7FF] border border-[#EEF2F7] transition-colors text-[20px]">
                      <span className="inline-flex items-center gap-2 text-[#64748B] font-normal">
                        <User className="w-4 h-4 text-[#1D74E8]" />
                        รหัสพนักงาน
                      </span>
                      <span className="font-mono font-bold text-[#1D4ED8]">{empInfo.id}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#F0F7FF] border border-[#EEF2F7] transition-colors text-[20px]">
                      <span className="inline-flex items-center gap-2 text-[#64748B] font-normal">
                        <BadgeCheck className="w-4 h-4 text-[#0284C7]" />
                        แผนก
                      </span>
                      <span className="font-bold text-[#0F172A]">{empInfo.dept}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#F0F7FF] border border-[#EEF2F7] transition-colors text-[20px]">
                      <span className="inline-flex items-center gap-2 text-[#64748B] font-normal">
                        <Award className="w-4 h-4 text-[#059669]" />
                        ตำแหน่ง
                      </span>
                      <span className="font-bold text-[#0F172A]">{empInfo.role}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#F0F7FF] border border-[#EEF2F7] transition-colors text-[20px]">
                      <span className="inline-flex items-center gap-2 text-[#64748B] font-normal">
                        <MapPin className="w-4 h-4 text-[#0284C7]" />
                        ภูมิภาค (Regional)
                      </span>
                      <span className="font-bold text-[#0F172A]">{empInfo.hub}</span>
                    </div>
                  </div>
                </div>

                {/* Card 2: ข้อมูลการติดต่อและสถานะการใช้งาน */}
                <div className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_8px_24px_-12px_rgba(16,185,129,0.12)] overflow-hidden">
                  <div className="px-5 py-4 bg-gradient-to-r from-[#ECFDF5] to-[#F7FEFA] border-b border-[#D1FAE5] flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#D1FAE5] text-[#059669] flex items-center justify-center shrink-0">
                      <Globe className="w-5 h-5" />
                    </div>
                    <h3 className="text-[22px] font-bold text-[#0F172A]">
                      ข้อมูลการติดต่อและสถานะการใช้งาน
                    </h3>
                  </div>

                  <div className="p-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#F0F7FF] border border-[#EEF2F7] transition-colors text-[20px]">
                      <span className="inline-flex items-center gap-2 text-[#64748B] font-normal">
                        <Globe className="w-4 h-4 text-[#1D74E8]" />
                        อีเมล
                      </span>
                      <span className="font-bold text-[#1D4ED8]">{empInfo.email || '-'}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#F0F7FF] border border-[#EEF2F7] transition-colors text-[20px]">
                      <span className="inline-flex items-center gap-2 text-[#64748B] font-normal">
                        <Smartphone className="w-4 h-4 text-[#0284C7]" />
                        เบอร์โทรศัพท์
                      </span>
                      <span className="font-bold text-[#0F172A]">{empInfo.phone || '-'}</span>
                    </div>

                    <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl bg-[#F8FAFC] hover:bg-[#F0FDF4] border border-[#EEF2F7] transition-colors text-[20px]">
                      <span className="inline-flex items-center gap-2 text-[#64748B] font-normal">
                        <ShieldCheck className="w-4 h-4 text-[#10B981]" />
                        สถานะการใช้งาน
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full font-bold text-[18px] border ${empInfo.status === 'ใช้งาน'
                            ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                            : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3]'
                          }`}
                      >
                        <span
                          className={`w-2 h-2 rounded-full ${empInfo.status === 'ใช้งาน' ? 'bg-[#10B981]' : 'bg-[#F43F5E]'
                            }`}
                        />
                        {empInfo.status}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </main>
          )}

          {/* =========================================================================
              VIEW: REGISTRATION RESULTS (ผลการลงทะเบียน — Matching Reference Layout)
              ========================================================================= */}
          {(activeMenu === 'reg-results' || activeMenu === 'learning-history') && (() => {
            const totalCredits = registeredCourses.reduce((sum, c) => {
              const m = String(c.credits || '3').match(/\d+/);
              return sum + (m ? parseInt(m[0], 10) : 3);
            }, 0);

            const regHistoryLogs = [
              { id: 'REG-01', date: '5 พ.ย. 2568 • 09:42 น.', action: 'ยืนยันผลการลงทะเบียนเรียน', detail: `ลงทะเบียนครบ ${registeredCourses.length} รายวิชา (${totalCredits} หน่วยกิต)`, by: empInfo.name, status: 'อนุมัติแล้ว' },
              { id: 'REG-02', date: '5 พ.ย. 2568 • 09:40 น.', action: 'เพิ่มรายวิชา CP-401', detail: 'ปัญญาประดิษฐ์และวิทยาการข้อมูลเพื่องานโลจิสติกส์ (Sec 01)', by: empInfo.name, status: 'สำเร็จ' },
              { id: 'REG-03', date: '4 พ.ย. 2568 • 14:15 น.', action: 'อนุมัติทุนสนับสนุนการศึกษา 100%', detail: 'ค่าธรรมเนียมที่ต้องชำระ 0.00 บาท โดยฝ่ายทรัพยากรบุคคล TBL', by: 'ฝ่ายทรัพยากรบุคคล TBL', status: 'อนุมัติแล้ว' }
            ];

            const handleDownloadRegReport = () => {
              const header = 'รหัสวิชา,ชื่อรายวิชา,หน่วยกิต,กลุ่ม,ผู้สอน,วันและเวลาเรียน,ห้องเรียน,เกรด,สถานะ\n';
              const rows = registeredCourses
                .map((c) => `"${c.code}","${c.name}","${c.credits}","${c.section || '01'}","${c.instructor}","${c.day} ${c.time}","${c.room}","${c.grade || '-'}","${c.status}"`)
                .join('\n');
              const blob = new Blob(['\uFEFF' + header + rows], { type: 'text/csv;charset=utf-8;' });
              const url = URL.createObjectURL(blob);
              const link = document.createElement('a');
              link.href = url;
              link.download = `ผลการลงทะเบียน_${regTerm}_${regYear}_${empInfo.id}.csv`;
              document.body.appendChild(link);
              link.click();
              document.body.removeChild(link);
              URL.revokeObjectURL(url);
            };

            return (
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-4">
                {/* 1. Top Control Bar: ปีการศึกษา + ภาคที่ (1 2 3 4) + ดาวน์โหลด PDF / พิมพ์รายงาน */}
                <div className="bg-white rounded-2xl border border-[#E5ECF6] px-5 py-4 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex flex-wrap items-end gap-5">
                    {/* ปีการศึกษา */}
                    <div className="space-y-1.5">
                      <label className="text-[17px] font-bold text-[#475569] block">
                        ปีการศึกษา
                      </label>
                      <div className="relative">
                        <select
                          value={regYear}
                          onChange={(e) => setRegYear(e.target.value)}
                          className="appearance-none pl-4 pr-9 py-2 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[20px] font-bold text-[#0F172A] focus:outline-none focus:border-[#1D63EB] cursor-pointer"
                        >
                          <option value="2569">2569</option>
                          <option value="2568">2568</option>
                          <option value="2567">2567</option>
                        </select>
                        <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      </div>
                    </div>

                    {/* ภาคที่: 1 2 3 4 */}
                    <div className="space-y-1.5">
                      <label className="text-[17px] font-bold text-[#475569] block">
                        ภาคที่
                      </label>
                      <div className="flex items-center gap-2">
                        {['1', '2', '3', '4'].map((t) => {
                          const active = regTerm === t;
                          return (
                            <button
                              key={t}
                              type="button"
                              onClick={() => setRegTerm(t)}
                              className={`w-10 h-10 rounded-xl font-bold text-[20px] transition-all cursor-pointer flex items-center justify-center ${active
                                ? 'bg-[#1D63EB] text-white shadow-[0_4px_12px_rgba(29,99,235,0.3)]'
                                : 'bg-[#F8FAFC] hover:bg-[#EFF6FF] text-[#334155] border border-[#E2E8F0] hover:border-[#BFDBFE]'
                                }`}
                            >
                              {t}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Right Actions: ดาวน์โหลด PDF & พิมพ์รายงาน */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={handleDownloadRegReport}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#334155] font-bold text-[20px] transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4 text-[#64748B]" />
                      <span>ดาวน์โหลด PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => window.print()}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#1D63EB] hover:bg-[#1550C4] text-white font-bold text-[20px] shadow-xs transition-colors cursor-pointer"
                    >
                      <Printer className="w-4 h-4" />
                      <span>พิมพ์รายงาน</span>
                    </button>
                  </div>
                </div>

                {/* 2. Sub-Navigation Pill Tabs + Front Back Home Icon */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveMenu('home')}
                      title="กลับหน้าหลัก"
                      aria-label="กลับหน้าหลัก"
                      className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                    >
                      <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegSubTab('courses')}
                      className={`inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl font-bold text-[20px] transition-all cursor-pointer ${regSubTab === 'courses'
                        ? 'bg-[#1D63EB] text-white shadow-[0_6px_16px_rgba(29,99,235,0.28)]'
                        : 'bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E5ECF6]'
                        }`}
                    >
                      <CheckSquare className="w-4.5 h-4.5" />
                      <span>รายวิชาที่ลงทะเบียนทั้งหมด</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegSubTab('history')}
                      className={`inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl font-bold text-[20px] transition-all cursor-pointer ${regSubTab === 'history'
                        ? 'bg-[#1D63EB] text-white shadow-[0_6px_16px_rgba(29,99,235,0.28)]'
                        : 'bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E5ECF6]'
                        }`}
                    >
                      <FileText className="w-4.5 h-4.5" />
                      <span>ประวัติการทำรายการลงทะเบียน</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRegSubTab('scores')}
                      className={`inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl font-bold text-[20px] transition-all cursor-pointer ${regSubTab === 'scores'
                        ? 'bg-[#1D63EB] text-white shadow-[0_6px_16px_rgba(29,99,235,0.28)]'
                        : 'bg-white hover:bg-[#F8FAFC] text-[#334155] border border-[#E5ECF6]'
                        }`}
                    >
                      <Award className="w-4.5 h-4.5" />
                      <span>คะแนน</span>
                    </button>
                  </div>
                </div>

                {/* 3. Modern Friendly Light Table Card (Airy, Clean, Color-Coded Badges) */}
                <div className="bg-white rounded-[24px] border border-[#E5ECF6] shadow-[0_6px_24px_rgba(15,23,42,0.04)] overflow-hidden">
                  {/* Friendly Light Title Header */}
                  <div className="px-6 pt-5 pb-4 border-b border-[#F1F5F9] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D74E8] flex items-center justify-center shrink-0">
                        <BadgeCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h2 className="text-[23px] font-bold tracking-tight text-[#0F172A] leading-tight">
                            {regSubTab === 'courses'
                              ? 'รายวิชาที่ลงทะเบียนไว้แล้ว'
                              : regSubTab === 'history'
                                ? 'ประวัติการทำรายการลงทะเบียน'
                                : 'คะแนนและผลการประเมินรายวิชาที่ลงทะเบียน'}
                          </h2>
                          <span className="px-2.5 py-0.5 rounded-full bg-[#F1F5F9] text-[#475569] text-[16px] font-bold">
                            {regSubTab === 'history' ? `${regHistoryLogs.length} รายการ` : `${registeredCourses.length} รายวิชา`}
                          </span>
                        </div>
                      </div>
                    </div>

                    <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F0F7FF] border border-[#BFDBFE] text-[#1D4ED8] text-[17.5px] font-bold">
                      <Calendar className="w-4 h-4 text-[#2563EB]" />
                      <span>ภาคการศึกษาที่ {regTerm}/{regYear}</span>
                    </span>
                  </div>

                  {/* TAB 1: รายวิชาที่ลงทะเบียนทั้งหมด */}
                  {regSubTab === 'courses' && (
                    <div className="overflow-x-auto px-4 py-3">
                      <table className="w-full text-left border-separate border-spacing-y-2 min-w-[780px] [&_thead_th:first-child]:rounded-l-xl [&_thead_th:last-child]:rounded-r-xl [&_tbody_td:first-child]:rounded-l-2xl [&_tbody_td:last-child]:rounded-r-2xl">
                        <thead>
                          <tr className="text-[#475569] font-bold text-[19px] [&>th]:bg-[#F4F6FA]">
                            <th className="py-3 px-5 text-center w-[155px]">รหัสวิชา</th>
                            <th className="py-3 px-4">ชื่อรายวิชา / รายละเอียดเวลาเรียน</th>
                            <th className="py-3 px-4 text-center w-[125px]">หน่วยกิต</th>
                            <th className="py-3 px-4 text-center w-[115px]">กลุ่มเรียน</th>
                            <th className="py-3 px-5 text-center w-[115px]">เกรด</th>
                          </tr>
                        </thead>
                        <tbody className="text-[20px]">
                          {registeredCourses.map((c) => {
                            const creditNum = String(c.credits || '3').match(/\d+/)?.[0] || '3';
                            const secNum = String(c.section || '01').replace(/Sec\s*/i, '').replace(/^0+/, '') || '1';
                            const isGradeA = String(c.grade || '').startsWith('A');
                            const isGradeB = String(c.grade || '').startsWith('B');
                            return (
                              <tr
                                key={c.code}
                                className="group bg-white hover:bg-[#F5F9FF] transition-all duration-150 [&>td]:border-y [&>td]:border-[#EEF2F6] [&>td:first-child]:border-l [&>td:last-child]:border-r hover:[&>td]:border-[#BFDBFE]"
                              >
                                <td className="py-4 px-5 text-center">
                                  <span className="inline-block px-3 py-1 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] font-bold font-mono text-[18.5px]">
                                    {c.code}
                                  </span>
                                </td>
                                <td className="py-4 px-4">
                                  <div className="font-bold text-[#0F172A] text-[20.5px] leading-snug group-hover:text-[#1D4ED8] transition-colors">
                                    {c.name}
                                  </div>
                                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[17px] text-[#64748B] font-normal mt-1">
                                    <span className="inline-flex items-center gap-1">
                                      <User className="w-3.5 h-3.5 text-[#94A3B8]" />
                                      <span>{c.instructor}</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1">
                                      <Clock className="w-3.5 h-3.5 text-[#94A3B8]" />
                                      <span>{c.day} {c.time}</span>
                                    </span>
                                    <span className="inline-flex items-center gap-1 text-[#475569]">
                                      <span>📍 {c.room}</span>
                                    </span>
                                  </div>
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <span className="inline-flex items-center justify-center px-3 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] font-bold text-[#1E293B] text-[18.5px]">
                                    {creditNum} นก.
                                  </span>
                                </td>
                                <td className="py-4 px-4 text-center">
                                  <span className="inline-flex items-center justify-center px-3 py-0.5 rounded-full bg-[#F8FAFC] border border-[#E2E8F0] font-bold text-[#475569] text-[18px]">
                                    กลุ่ม {secNum}
                                  </span>
                                </td>
                                <td className="py-4 px-5 text-center">
                                  <span
                                    className={`inline-flex items-center justify-center min-w-[46px] px-3 py-0.5 rounded-xl border font-bold text-[19px] ${isGradeA
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                      : isGradeB
                                        ? 'bg-sky-50 border-sky-200 text-sky-700'
                                        : 'bg-slate-50 border-slate-200 text-slate-600'
                                      }`}
                                  >
                                    {c.grade || '-'}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* TAB 2: ประวัติการทำรายการลงทะเบียน */}
                  {regSubTab === 'history' && (
                    <div className="overflow-x-auto px-4 py-3">
                      <table className="w-full text-left border-separate border-spacing-y-2 min-w-[700px] [&_thead_th:first-child]:rounded-l-xl [&_thead_th:last-child]:rounded-r-xl [&_tbody_td:first-child]:rounded-l-2xl [&_tbody_td:last-child]:rounded-r-2xl">
                        <thead>
                          <tr className="text-[#475569] font-bold text-[19px] [&>th]:bg-[#F4F6FA]">
                            <th className="py-3 px-5 w-[210px]">วันและเวลา</th>
                            <th className="py-3 px-4">รายการดำเนินการ</th>
                            <th className="py-3 px-4 w-[190px]">ผู้ดำเนินการ</th>
                            <th className="py-3 px-5 text-center w-[140px]">สถานะ</th>
                          </tr>
                        </thead>
                        <tbody className="text-[20px]">
                          {regHistoryLogs.map((log) => (
                            <tr
                              key={log.id}
                              className="bg-white hover:bg-[#F5F9FF] transition-all duration-150 [&>td]:border-y [&>td]:border-[#EEF2F6] [&>td:first-child]:border-l [&>td:last-child]:border-r hover:[&>td]:border-[#BFDBFE]"
                            >
                              <td className="py-4 px-5 font-semibold text-[#475569] whitespace-nowrap">
                                {log.date}
                              </td>
                              <td className="py-4 px-4">
                                <div className="font-bold text-[#0F172A]">{log.action}</div>
                                <div className="text-[17.5px] text-[#64748B] font-normal mt-0.5">{log.detail}</div>
                              </td>
                              <td className="py-4 px-4 text-[#334155] font-medium">{log.by}</td>
                              <td className="py-4 px-5 text-center">
                                <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[17px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700">
                                  {log.status}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* TAB 3: คะแนน */}
                  {regSubTab === 'scores' && (
                    <div className="overflow-x-auto px-4 py-3">
                      <table className="w-full text-left border-separate border-spacing-y-2 min-w-[700px] [&_thead_th:first-child]:rounded-l-xl [&_thead_th:last-child]:rounded-r-xl [&_tbody_td:first-child]:rounded-l-2xl [&_tbody_td:last-child]:rounded-r-2xl">
                        <thead>
                          <tr className="text-[#475569] font-bold text-[19px] [&>th]:bg-[#F4F6FA]">
                            <th className="py-3 px-5 text-center w-[155px]">รหัสวิชา</th>
                            <th className="py-3 px-4">ชื่อรายวิชา</th>
                            <th className="py-3 px-4 text-center w-[120px]">หน่วยกิต</th>
                            <th className="py-3 px-4 text-center w-[125px]">เกรดที่ได้</th>
                            <th className="py-3 px-5 text-center w-[150px]">สถานะ</th>
                          </tr>
                        </thead>
                        <tbody className="text-[20px]">
                          {registeredCourses.map((c) => {
                            const creditNum = String(c.credits || '3').match(/\d+/)?.[0] || '3';
                            const isGradeA = String(c.grade || '').startsWith('A');
                            return (
                              <tr
                                key={c.code}
                                className="bg-white hover:bg-[#F5F9FF] transition-all duration-150 [&>td]:border-y [&>td]:border-[#EEF2F6] [&>td:first-child]:border-l [&>td:last-child]:border-r hover:[&>td]:border-[#BFDBFE]"
                              >
                                <td className="py-4 px-5 text-center">
                                  <span className="inline-block px-3 py-1 rounded-lg bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D4ED8] font-bold font-mono text-[18.5px]">
                                    {c.code}
                                  </span>
                                </td>
                                <td className="py-4 px-4">
                                  <div className="font-bold text-[#0F172A]">{c.name}</div>
                                  <div className="text-[17.5px] text-[#64748B] font-normal mt-0.5">ผู้สอน: {c.instructor}</div>
                                </td>
                                <td className="py-4 px-4 text-center font-bold text-[#1E293B]">{creditNum} นก.</td>
                                <td className="py-4 px-4 text-center">
                                  <span
                                    className={`inline-flex items-center justify-center min-w-[46px] px-3 py-0.5 rounded-xl border font-bold text-[19px] ${isGradeA
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                      : 'bg-sky-50 border-sky-200 text-sky-700'
                                      }`}
                                  >
                                    {c.grade || '-'}
                                  </span>
                                </td>
                                <td className="py-4 px-5 text-center">
                                  <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[17px] font-bold bg-emerald-50 border border-emerald-200 text-emerald-700">
                                    {c.status}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Friendly Soft Footer Summary Strip */}
                  <div className="px-6 py-4 border-t border-[#EEF2F6] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[19px]">
                    <div className="flex items-center gap-2.5 flex-wrap">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 font-bold text-[17.5px]">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>สถานะการลงทะเบียนเสร็จสมบูรณ์</span>
                      </span>
                      <span className="text-[17.5px] text-[#64748B] font-normal">
                        องค์กรสนับสนุนทุนการศึกษา 100% (ค่าธรรมเนียม 0.00 บาท)
                      </span>
                    </div>

                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-white border border-[#DBEAFE] text-[#334155] font-semibold self-start sm:self-auto shrink-0">
                      <span>จำนวนหน่วยกิตรวม</span>
                      <strong className="text-[#1D4ED8] font-black text-[22px] font-mono">
                        {totalCredits}
                      </strong>
                      <span>หน่วยกิต</span>
                    </div>
                  </div>
                </div>
              </main>
            );
          })()}

          {/* =========================================================================
              VIEW: SCHEDULE (ตารางเรียน/สอบ — ซิงก์เรียลไทม์จากหน้าจัดการตารางเรียนแอดมิน)
              ========================================================================= */}
          {activeMenu === 'schedule' && (
            <UserScheduleCalendar onBackHome={() => setActiveMenu('home')} />
          )}

          {/* =========================================================================
              VIEW: GRADES (ผลการเรียน และ Employee Certify เฉพาะบุคคล)
              ========================================================================= */}
          {activeMenu === 'grades' && (() => {
            const passedCertCount = employeeCertifyList.filter((c) => c.status === 'passed').length;
            const passedCourseCount = filteredUserGrades.filter((c) => c.status === 'passed').length;
            return (
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
                {/* 1. Friendly Soft-Tinted Header + Filter Hub */}
                <div className="bg-white rounded-[24px] border border-[#D8E7FA] shadow-[0_6px_24px_rgba(29,116,232,0.06)] overflow-hidden">
                  {/* Soft Pastel Blue-to-Mint Top Greeting Strip */}
                  <div className="bg-gradient-to-r from-[#EFF6FF] via-[#F2F8FF] to-[#ECFDF5] px-6 py-4 border-b border-[#DCEAFE] flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveMenu('home')}
                        title="กลับหน้าหลัก"
                        aria-label="กลับหน้าหลัก"
                        className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                      >
                        <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
                      </button>
                      <div className="w-11 h-11 rounded-2xl bg-[#1D74E8] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(29,116,232,0.28)] shrink-0">
                        <Award className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h1 className="text-[24px] sm:text-[26px] font-bold text-[#0F172A] leading-tight">
                            ผลการเรียนและใบรับรองบุคลากร
                          </h1>
                          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-emerald-100/90 border border-emerald-200 text-emerald-800 text-[16px] font-bold">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                            <span>ผ่านแล้ว {passedCourseCount} หลักสูตร</span>
                          </span>
                          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-white/90 border border-[#BFDBFE] text-[#1D4ED8] text-[16px] font-bold">
                            <ShieldCheck className="w-4 h-4 text-[#1D74E8]" />
                            <span>Certify {passedCertCount}/{employeeCertifyList.length}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Filter Controls Row */}
                  <div className="px-6 py-4">
                    <div className="flex flex-col xl:flex-row xl:items-end gap-3.5">
                      {/* Filter 1: สถานะการเรียน */}
                      <div className="w-full xl:w-52 space-y-1">
                        <label className="text-[19px] font-bold text-[#334155] block">
                          สถานะการเรียน
                        </label>
                        <div className="relative">
                          <select
                            value={gradeStatusFilter}
                            onChange={(e) => {
                              setGradeStatusFilter(e.target.value);
                              setGradePage(1);
                            }}
                            className="w-full appearance-none pl-3.5 pr-9 py-2 text-[19px] bg-[#F8FAFC] hover:bg-white focus:bg-white border border-[#DBEAFE] rounded-xl text-[#1E293B] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-[#1D74E8] cursor-pointer transition-colors"
                          >
                            <option value="all">ทุกสถานะ</option>
                            <option value="passed">ผ่าน</option>
                            <option value="failed">ไม่ผ่าน</option>
                            <option value="pending">ยังไม่ได้เรียน</option>
                          </select>
                          <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                        </div>
                      </div>

                      {/* Filter 2: วันที่รับรอง */}
                      <div className="flex-1 min-w-[180px] space-y-1">
                        <label className="text-[19px] font-bold text-[#334155] block">
                          วันที่รับรอง
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={gradeStartDate}
                            onChange={(e) => {
                              setGradeStartDate(e.target.value);
                              setGradePage(1);
                            }}
                            className="w-full px-3.5 py-2 text-[19px] bg-[#F8FAFC] hover:bg-white focus:bg-white border border-[#DBEAFE] rounded-xl text-[#1E293B] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-[#1D74E8] cursor-pointer transition-colors"
                          />
                        </div>
                      </div>

                      {/* Filter 3: วันหมดอายุ */}
                      <div className="flex-1 min-w-[180px] space-y-1">
                        <label className="text-[19px] font-bold text-[#334155] block">
                          วันหมดอายุ
                        </label>
                        <div className="relative">
                          <input
                            type="date"
                            value={gradeEndDate}
                            onChange={(e) => {
                              setGradeEndDate(e.target.value);
                              setGradePage(1);
                            }}
                            className="w-full px-3.5 py-2 text-[19px] bg-[#F8FAFC] hover:bg-white focus:bg-white border border-[#DBEAFE] rounded-xl text-[#1E293B] font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-[#1D74E8] cursor-pointer transition-colors"
                          />
                        </div>
                      </div>

                      {/* Action Buttons: ค้นหา | ล้างตัวกรอง | Export */}
                      <div className="flex flex-wrap items-center gap-2.5 pt-1 xl:pt-0 shrink-0">
                        <button
                          type="button"
                          onClick={() => setGradePage(1)}
                          className="px-5 py-2 rounded-xl bg-[#1D74E8] hover:bg-[#165EC4] text-white font-bold text-[19px] inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                        >
                          <Search className="w-4 h-4 stroke-[2.3]" />
                          <span>ค้นหา</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleResetGradeFilters}
                          className="px-4 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] hover:text-[#0F172A] font-semibold text-[19px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-4 h-4 text-[#64748B]" />
                          <span>ล้างตัวกรอง</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleExportUserGrades}
                          title="ดาวน์โหลดข้อมูลผลการเรียนของตนเอง (CSV)"
                          className="px-4 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold text-[19px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          <span>Export</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 2. ตาราง Employee Certify (Soft Emerald-Teal Friendly Accent Theme) */}
                <div className="bg-white rounded-[24px] border border-emerald-200/75 shadow-[0_6px_22px_rgba(16,185,129,0.06)] overflow-hidden">
                  <div className="bg-gradient-to-r from-[#ECFDF5] via-[#F0FDF9] to-[#F0F9FF] px-6 py-4 border-b border-emerald-100 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <h2 className="text-[23px] font-bold tracking-tight text-[#064E3B]">
                        Employee Certify
                      </h2>
                      <span className="px-3 py-0.5 rounded-full bg-white/90 border border-emerald-200 text-emerald-700 text-[16px] font-bold">
                        ผ่าน {passedCertCount} / {employeeCertifyList.length} เงื่อนไข
                      </span>
                    </div>
                    <span className="text-[17px] font-semibold text-emerald-800/80">
                      การรับรองมาตรฐานบุคลากร
                    </span>
                  </div>

                  <div className="overflow-x-auto px-4 py-3">
                    <table className="w-full text-left border-separate border-spacing-y-2 min-w-[760px] [&_thead_th:first-child]:rounded-l-xl [&_thead_th:last-child]:rounded-r-xl [&_tbody_td:first-child]:rounded-l-2xl [&_tbody_td:last-child]:rounded-r-2xl">
                      <thead>
                        <tr className="text-[#065F46] font-bold text-[19px] [&>th]:bg-[#ECFDF5]">
                          <th className="py-3 px-5 w-24 text-center">ลำดับ</th>
                          <th className="py-3 px-4">เงื่อนไขการตรวจสอบ</th>
                          <th className="py-3 px-4 text-center w-36">สถานะ</th>
                          <th className="py-3 px-4 text-center w-44">วันที่รับรอง</th>
                          <th className="py-3 px-5 text-right w-44">วันหมดอายุ</th>
                        </tr>
                      </thead>
                      <tbody className="text-[20px]">
                        {employeeCertifyList.map((cert, index) => {
                          const isPassed = cert.status === 'passed';
                          return (
                            <tr
                              key={cert.id}
                              className="bg-white hover:bg-[#F0FDF4]/70 transition-all [&>td]:border-y [&>td]:border-[#EEF2F6] [&>td:first-child]:border-l [&>td:last-child]:border-r hover:[&>td]:border-emerald-200"
                            >
                              <td className="py-3.5 px-5 text-center">
                                <span
                                  className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-[18px] border ${isPassed
                                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                    : 'bg-rose-50 border-rose-200 text-rose-600'
                                    }`}
                                >
                                  {index + 1}
                                </span>
                              </td>
                              <td className="py-3.5 px-4 font-bold text-[#0F172A]">
                                {cert.criteria}
                              </td>
                              <td className="py-3.5 px-4 text-center">
                                {isPassed ? (
                                  <span className="inline-flex items-center gap-1 min-w-[68px] justify-center px-3 py-0.5 rounded-full text-[18px] font-bold bg-[#DCFCE7] border border-emerald-200 text-[#15803D]">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>ผ่าน</span>
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 min-w-[78px] justify-center px-3 py-0.5 rounded-full text-[18px] font-bold bg-[#FEE2E2] border border-rose-200 text-[#DC2626]">
                                    <XCircle className="w-4 h-4" />
                                    <span>ไม่ผ่าน</span>
                                  </span>
                                )}
                              </td>
                              <td className="py-3.5 px-4 text-center text-[#334155] font-medium">
                                {isPassed ? cert.examDate || '-' : '-'}
                              </td>
                              <td className="py-3.5 px-5 text-right text-[#0F172A] font-bold">
                                {isPassed ? cert.expireDate || '-' : '-'}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 3. ตาราง หลักสูตร (Soft Azure-Blue Friendly Accent Theme) */}
                <div className="bg-white rounded-[24px] border border-[#D8E7FA] shadow-[0_6px_22px_rgba(29,116,232,0.06)] overflow-hidden">
                  <div className="bg-gradient-to-r from-[#EFF6FF] via-[#F2F8FF] to-[#F0F9FF] px-6 py-4 border-b border-[#DCEAFE] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-[#1D74E8] text-white flex items-center justify-center shadow-2xs shrink-0">
                        <BookOpen className="w-5 h-5" />
                      </div>
                      <h2 className="text-[23px] font-bold tracking-tight text-[#0F2A56]">
                        หลักสูตร
                      </h2>
                      <span className="px-3 py-0.5 rounded-full bg-white/90 border border-[#BFDBFE] text-[#1D4ED8] text-[16px] font-bold">
                        ทั้งหมด {filteredUserGrades.length} รายวิชา
                      </span>
                    </div>
                    <span className="text-[17px] font-semibold text-[#1D4ED8]/80">
                      คะแนนสอบ Pre-Test / Post-Test
                    </span>
                  </div>

                  <div className="overflow-x-auto px-4 py-3">
                    <table className="w-full text-left border-separate border-spacing-y-2 min-w-[880px] [&_thead_th:first-child]:rounded-l-xl [&_thead_th:last-child]:rounded-r-xl [&_tbody_td:first-child]:rounded-l-2xl [&_tbody_td:last-child]:rounded-r-2xl">
                      <thead>
                        <tr className="text-[#1E40AF] font-bold text-[19px] [&>th]:bg-[#EFF6FF]">
                          <th className="py-3 px-5">รายวิชา</th>
                          <th className="py-3 px-3 text-center w-32">PRE-TEST</th>
                          <th className="py-3 px-3 text-center w-32">POST-TEST</th>
                          <th className="py-3 px-3 text-center w-36">สถานะการเรียน</th>
                          <th className="py-3 px-3 text-center w-36">วันที่รับรอง</th>
                          <th className="py-3 px-3 text-center w-36">วันหมดอายุ</th>
                          <th className="py-3 px-5 text-right w-36">จัดการ</th>
                        </tr>
                      </thead>
                      <tbody className="text-[20px]">
                        {paginatedGrades.length > 0 ? (
                          paginatedGrades.map((course) => {
                            const isPassed = course.status === 'passed';
                            const isFailed = course.status === 'failed';
                            const isPending = course.status === 'pending';

                            return (
                              <tr
                                key={course.id}
                                className="group bg-white hover:bg-[#F5F9FF] transition-all [&>td]:border-y [&>td]:border-[#EEF2F6] [&>td:first-child]:border-l [&>td:last-child]:border-r hover:[&>td]:border-[#BFDBFE]"
                              >
                                {/* รายวิชา */}
                                <td className="py-4 px-5">
                                  <div className="font-bold text-[#0F172A] text-[20.5px] leading-snug group-hover:text-[#1D4ED8] transition-colors">
                                    {course.name}
                                  </div>
                                  <div className="flex items-center gap-2 flex-wrap text-[17px] text-[#64748B] font-normal mt-1">
                                    <span className="px-2 py-0.5 rounded-md bg-[#EFF6FF] border border-[#DBEAFE] font-mono font-bold text-[#1D4ED8] text-[16px]">
                                      {course.code}
                                    </span>
                                    <span>{course.category}</span>
                                    <span className="text-slate-300">•</span>
                                    <span>{course.hours} ชม.</span>
                                  </div>
                                </td>

                                {/* PRE-TEST */}
                                <td className="py-4 px-3 text-center">
                                  <span className="inline-block px-2.5 py-0.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] font-mono font-bold text-[#475569] text-[18.5px]">
                                    {course.preTest !== '-' ? `${course.preTest}/100` : '-'}
                                  </span>
                                </td>

                                {/* POST-TEST */}
                                <td className="py-4 px-3 text-center">
                                  <span
                                    className={`inline-block px-2.5 py-0.5 rounded-lg border font-mono font-bold text-[18.5px] ${isPassed
                                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                                      : isFailed
                                        ? 'bg-rose-50 border-rose-200 text-rose-600'
                                        : 'bg-slate-50 border-slate-200 text-slate-500'
                                      }`}
                                  >
                                    {course.postTest !== '-' ? `${course.postTest}/100` : '-'}
                                  </span>
                                </td>

                                {/* สถานะการเรียน */}
                                <td className="py-4 px-3 text-center">
                                  {isPassed && (
                                    <span className="inline-flex items-center gap-1 min-w-[66px] justify-center px-3 py-0.5 rounded-full text-[18px] font-bold bg-[#DCFCE7] border border-emerald-200 text-[#15803D]">
                                      <CheckCircle2 className="w-4 h-4" />
                                      <span>ผ่าน</span>
                                    </span>
                                  )}
                                  {isFailed && (
                                    <span className="inline-flex items-center gap-1 min-w-[76px] justify-center px-3 py-0.5 rounded-full text-[18px] font-bold bg-[#FEE2E2] border border-rose-200 text-[#DC2626]">
                                      <XCircle className="w-4 h-4" />
                                      <span>ไม่ผ่าน</span>
                                    </span>
                                  )}
                                  {isPending && (
                                    <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[18px] font-bold bg-amber-50 border border-amber-200 text-amber-700">
                                      <Clock className="w-4 h-4" />
                                      <span>ยังไม่ได้เรียน</span>
                                    </span>
                                  )}
                                </td>

                                {/* วันที่รับรอง */}
                                <td className="py-4 px-3 text-center text-[#475569] font-medium whitespace-nowrap">
                                  {isPassed ? course.completedDate || '-' : '-'}
                                </td>

                                {/* วันหมดอายุ */}
                                <td className="py-4 px-3 text-center text-[#0F172A] font-bold whitespace-nowrap">
                                  {isPassed ? course.expireDate || '-' : '-'}
                                </td>

                                {/* จัดการ */}
                                <td className="py-4 px-5 text-right whitespace-nowrap">
                                  <button
                                    type="button"
                                    onClick={() => setSelectedGradeDetail(course)}
                                    className="inline-flex items-center px-3.5 py-1.5 rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] hover:bg-[#1D74E8] text-[#1D4ED8] hover:text-white font-bold text-[18.5px] transition-all cursor-pointer"
                                  >
                                    ดูรายละเอียด
                                  </button>
                                </td>
                              </tr>
                            );
                          })
                        ) : (
                          <tr>
                            <td colSpan={7} className="py-12 text-center text-slate-400 text-[20px]">
                              ไม่พบข้อมูลผลการเรียนตามเงื่อนไขตัวกรองที่ระบุ
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>

                  {/* Pagination Footer */}
                  <div className="px-6 py-3.5 border-t border-[#E5ECF6] bg-[#F8FAFC] flex flex-col sm:flex-row items-center justify-between gap-3 text-[19px] text-[#64748B] select-none">
                    <div>
                      แสดง {filteredUserGrades.length === 0 ? 0 : (gradePage - 1) * gradePageSize + 1} -{' '}
                      {Math.min(gradePage * gradePageSize, filteredUserGrades.length)} จากทั้งหมด{' '}
                      {filteredUserGrades.length} รายการ
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="text-[23px] text-[#64748B] mr-1">
                        หน้า {gradePage} จาก {totalGradePages}
                      </span>

                      <button
                        type="button"
                        disabled={gradePage === 1}
                        onClick={() => setGradePage((p) => Math.max(1, p - 1))}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${gradePage === 1
                          ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#CBD5E1] cursor-not-allowed'
                          : 'bg-white border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#475569] cursor-pointer'
                          }`}
                        title="หน้าก่อนหน้า"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>

                      {Array.from({ length: totalGradePages }, (_, idx) => idx + 1).map((pg) => (
                        <button
                          key={pg}
                          type="button"
                          onClick={() => setGradePage(pg)}
                          className={`w-8 h-8 rounded-lg font-bold text-[20px] transition-colors cursor-pointer flex items-center justify-center ${gradePage === pg
                            ? 'bg-[#EFF6FF] text-[#1D4ED8]'
                            : 'bg-transparent hover:bg-[#F8FAFC] text-[#64748B]'
                            }`}
                        >
                          {pg}
                        </button>
                      ))}

                      <button
                        type="button"
                        disabled={gradePage === totalGradePages || totalGradePages === 0}
                        onClick={() => setGradePage((p) => Math.min(totalGradePages, p + 1))}
                        className={`w-8 h-8 rounded-lg border flex items-center justify-center transition-colors ${gradePage === totalGradePages || totalGradePages === 0
                          ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#CBD5E1] cursor-not-allowed'
                          : 'bg-white border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#475569] cursor-pointer'
                          }`}
                        title="หน้าถัดไป"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Course Detail Modal (เมื่อกดปุ่ม "รายละเอียด" ในตารางที่ 2) */}
                {selectedGradeDetail && (
                  <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-150">
                    <div className="bg-white rounded-2xl max-w-xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-[#E2E8F0] overflow-hidden animate-in zoom-in-95 duration-150">
                      {/* Modal Header (Navy #142B4A) */}
                      <div className="bg-[#142B4A] text-white px-5 py-3.5 flex items-center justify-between shrink-0">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center shrink-0">
                            <BookOpen className="w-5 h-5 text-sky-300" />
                          </div>
                          <div>
                            <h3 className="text-[25px] font-bold tracking-tight leading-tight">
                              รายละเอียดหลักสูตรและผลการเรียน
                            </h3>
                            <p className="text-[20px] text-slate-300 font-normal">
                              รหัสวิชา: <span className="font-mono font-bold text-sky-200">{selectedGradeDetail.code}</span>
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setSelectedGradeDetail(null)}
                          className="w-7 h-7 rounded-lg hover:bg-white/10 flex items-center justify-center text-white/80 hover:text-white transition-colors cursor-pointer"
                          title="ปิด"
                        >
                          <X className="w-4.5 h-4.5" />
                        </button>
                      </div>

                      {/* Modal Body */}
                      <div className="p-5 space-y-4 overflow-y-auto custom-scrollbar flex-1 text-[23px]">
                        {/* Course Overview Card */}
                        <div className="bg-[#F8FAFC] rounded-xl p-3.5 border border-[#E2E8F0] space-y-1.5">
                          <div className="flex items-center justify-between gap-2 flex-wrap">
                            <span className="font-mono font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-md border border-blue-200 text-[20px]">
                              {selectedGradeDetail.code}
                            </span>
                            <span className="text-[20px] font-semibold text-slate-500">
                              {selectedGradeDetail.category} • {selectedGradeDetail.hours} ชั่วโมงเรียน
                            </span>
                          </div>
                          <h4 className="text-[23px] font-bold text-[#142B4A] leading-snug">
                            {selectedGradeDetail.name}
                          </h4>
                          <p className="text-[20px] text-slate-600 font-normal leading-relaxed">
                            {selectedGradeDetail.description}
                          </p>
                        </div>

                        {/* Scores & Assessment */}
                        <div className="grid grid-cols-3 gap-2.5">
                          <div className="bg-white rounded-xl p-3 border border-[#E2E8F0] shadow-2xs text-center">
                            <span className="text-[20px] text-slate-500 block font-medium">คะแนน PRE-TEST</span>
                            <span className="text-[27px] font-mono font-bold text-slate-700 block mt-0.5">
                              {selectedGradeDetail.preTest !== '-' ? `${selectedGradeDetail.preTest}/100` : '-'}
                            </span>
                            <span className="text-[18px] text-slate-400 block mt-0.5">วัดผลก่อนเรียน</span>
                          </div>

                          <div className="bg-white rounded-xl p-3 border border-[#E2E8F0] shadow-2xs text-center">
                            <span className="text-[20px] text-slate-500 block font-medium">คะแนน POST-TEST</span>
                            <span
                              className={`text-[27px] font-mono font-extrabold block mt-0.5 ${selectedGradeDetail.postTest !== '-' && Number(selectedGradeDetail.postTest) >= 80
                                ? 'text-[#059669]'
                                : selectedGradeDetail.postTest !== '-'
                                  ? 'text-[#DC2626]'
                                  : 'text-slate-400'
                                }`}
                            >
                              {selectedGradeDetail.postTest !== '-' ? `${selectedGradeDetail.postTest}/100` : '-'}
                            </span>
                            <span className="text-[18px] text-slate-400 block mt-0.5">วัดผลหลังเรียน</span>
                          </div>

                          <div className="bg-white rounded-xl p-3 border border-[#E2E8F0] shadow-2xs text-center">
                            <span className="text-[20px] text-slate-500 block font-medium">สถานะผลการเรียน</span>
                            <div className="mt-1">
                              {selectedGradeDetail.status === 'passed' && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[20px] font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>ผ่านเกณฑ์</span>
                                </span>
                              )}
                              {selectedGradeDetail.status === 'failed' && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[20px] font-bold bg-[#FEF2F2] text-[#DC2626] border border-[#FECACA]">
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>ไม่ผ่าน</span>
                                </span>
                              )}
                              {selectedGradeDetail.status === 'pending' && (
                                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[20px] font-bold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]">
                                  <Clock className="w-3.5 h-3.5" />
                                  <span>ยังไม่ได้เรียน</span>
                                </span>
                              )}
                            </div>
                            <span className="text-[18px] text-slate-400 block mt-1">เกณฑ์ผ่าน: {selectedGradeDetail.passCriteria} คะแนน</span>
                          </div>
                        </div>

                        {/* Training Dates & Info */}
                        <div className="border border-[#E2E8F0] rounded-xl p-3.5 bg-slate-50/50 space-y-2 text-[20px]">
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <span className="text-slate-500 font-medium">วันที่เข้าเรียน:</span>{' '}
                              <strong className="text-slate-800">{selectedGradeDetail.startDate || '-'}</strong>
                            </div>
                            <div>
                              <span className="text-slate-500 font-medium">วันที่เรียนจบ:</span>{' '}
                              <strong className="text-slate-800">{selectedGradeDetail.completedDate || '-'}</strong>
                            </div>
                            <div>
                              <span className="text-slate-500 font-medium">วันหมดอายุใบรับรอง:</span>{' '}
                              <strong className="text-slate-800">{selectedGradeDetail.expireDate || '-'}</strong>
                            </div>
                            <div>
                              <span className="text-slate-500 font-medium">อาจารย์ผู้สอน:</span>{' '}
                              <strong className="text-slate-800">{selectedGradeDetail.instructor}</strong>
                            </div>
                          </div>

                          {selectedGradeDetail.certNo && selectedGradeDetail.certNo !== '-' && (
                            <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[20px]">
                              <span className="text-slate-500 font-medium">รหัสใบรับรอง (Certificate No.):</span>
                              <span className="font-mono font-bold text-blue-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                                {selectedGradeDetail.certNo}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Learning History */}
                        <div className="space-y-2">
                          <div className="text-[23px] font-bold text-[#142B4A] flex items-center gap-1.5">
                            <Clock className="w-4 h-4 text-blue-600" />
                            <span>ประวัติการเรียน (Learning History)</span>
                          </div>
                          <div className="border border-[#E2E8F0] rounded-xl overflow-hidden divide-y divide-[#E2E8F0]">
                            {selectedGradeDetail.history.map((hist, idx) => (
                              <div key={idx} className="p-3 bg-white flex items-center justify-between gap-3 text-[20px]">
                                <div className="space-y-0.5 min-w-0">
                                  <div className="font-semibold text-slate-800 truncate">{hist.module}</div>
                                  {hist.date !== '-' && (
                                    <div className="text-[18px] text-slate-400 font-normal">วันที่: {hist.date}</div>
                                  )}
                                </div>
                                <span
                                  className={`px-2 py-0.5 rounded-full text-[18px] font-bold shrink-0 ${hist.status.includes('เสร็จสิ้น')
                                    ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                    : hist.status.includes('ไม่ผ่าน')
                                      ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                      : 'bg-amber-50 text-amber-800 border border-amber-200'
                                    }`}
                                >
                                  {hist.status}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Modal Footer */}
                      <div className="p-4 border-t border-slate-100 bg-[#F8FAFC] flex justify-end">
                        <button
                          type="button"
                          onClick={() => setSelectedGradeDetail(null)}
                          className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold text-[20px] transition-colors cursor-pointer"
                        >
                          ปิดหน้าต่าง
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </main>
            );
          })()}

          {/* =========================================================================
              VIEW: PROJECTS (ผลงานและโครงการ — WIG Tracking & Monthly Actual Update)
              ========================================================================= */}
          {activeMenu === 'projects' && (
            <UserProjectsView
              onBackHome={() => setActiveMenu('home')}
              empInfo={empInfo}
            />
          )}

          {/* =========================================================================
              VIEW: COURSES SEARCH (วิชาที่เปิดสอน / สอบ)
              ========================================================================= */}
          {activeMenu === 'courses-search' && (
            <UserOpenCoursesView onBackHome={() => setActiveMenu('home')} />
          )}

          {/* =========================================================================
              VIEW: USER AUDIT (ประวัติการเข้าใช้ระบบ)
              ========================================================================= */}
          {activeMenu === 'user-audit' && (
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
              {/* Soft Pastel Header Banner */}
              <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-r from-[#EFF6FF] via-[#F2F8FF] to-[#ECFDF5] border border-[#D6E7FF] p-5 sm:p-6 shadow-[0_8px_24px_-12px_rgba(29,116,232,0.16)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="pointer-events-none absolute -right-10 -top-12 w-44 h-44 rounded-full bg-[#BAE6FD]/35 blur-2xl" />
                <div className="pointer-events-none absolute right-32 -bottom-14 w-36 h-36 rounded-full bg-[#A7F3D0]/30 blur-2xl" />

                <div className="relative flex items-start sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveMenu('home')}
                    title="กลับหน้าหลัก"
                    aria-label="กลับหน้าหลัก"
                    className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer mt-1 sm:mt-0"
                  >
                    <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
                  </button>
                  <div className="w-14 h-14 shrink-0 rounded-2xl bg-gradient-to-br from-[#1D74E8] to-[#0EA5E9] text-white flex items-center justify-center shadow-md shadow-blue-500/20">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h1 className="text-[28px] font-bold text-[#0F172A] leading-tight">
                        ประวัติการเข้าใช้ระบบ (Login &amp; Security History)
                      </h1>
                    </div>
                    <p className="text-[20px] text-[#475569] mt-1 font-normal">
                      บันทึกประวัติการเข้าสู่ระบบและกิจกรรมความปลอดภัยของบัญชีผู้ใช้
                    </p>
                  </div>
                </div>

                <div className="relative flex flex-wrap items-center gap-2.5 self-end md:self-center">
                  <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[18px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                    <Lock className="w-4 h-4 text-[#059669]" />
                    ความปลอดภัยระดับสูง (2FA Active)
                  </span>
                </div>
              </div>

              {/* Friendly Audit Table Card */}
              <div className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_10px_30px_-14px_rgba(29,116,232,0.14)] overflow-hidden">
                <div className="px-6 py-4 border-b border-[#E5EEF9] bg-gradient-to-r from-[#F5F9FF] via-[#F9FBFF] to-[#F2FDF9] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#E0EEFF] text-[#1D74E8] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="text-[22px] font-bold text-[#0F172A]">
                        ประวัติกิจกรรมล่าสุด
                      </span>
                      <span className="inline-flex items-center px-3 py-0.5 rounded-full text-[17px] font-bold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                        {userAuditLogs.length} รายการ
                      </span>
                    </div>
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-[18px] text-[#475569] font-normal">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                    <span>ตรวจสอบและบันทึกความปลอดภัยอัตโนมัติ</span>
                  </div>
                </div>

                <div className="px-4 sm:px-5 py-3 overflow-x-auto">
                  <table className="w-full text-left border-separate border-spacing-y-2.5 text-[20px]">
                    <thead>
                      <tr className="text-[#1E40AF] font-bold">
                        <th className="py-3 px-4 bg-[#EFF6FF] rounded-l-xl">วันและเวลา</th>
                        <th className="py-3 px-4 bg-[#EFF6FF]">IP Address</th>
                        <th className="py-3 px-4 bg-[#EFF6FF]">อุปกรณ์ / เบราว์เซอร์</th>
                        <th className="py-3 px-4 bg-[#EFF6FF]">กิจกรรม</th>
                        <th className="py-3 px-4 bg-[#EFF6FF] rounded-r-xl text-center">สถานะ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {userAuditLogs.map((log) => {
                        const isMobile = /mobile|ios|android|iphone|ipad/i.test(log.device || '');
                        const actionText = String(log.action || '');
                        const actionBadgeClass = actionText.includes('เข้าสู่ระบบ')
                          ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0]'
                          : actionText.includes('ลงทะเบียน')
                            ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]'
                            : actionText.includes('ดาวน์โหลด')
                              ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
                              : actionText.includes('ข้อตกลง')
                                ? 'bg-[#F0FDFA] text-[#0F766E] border-[#99F6E4]'
                                : 'bg-[#F0F9FF] text-[#0369A1] border-[#BAE6FD]';

                        return (
                          <tr
                            key={log.id}
                            className="group transition-all duration-150"
                          >
                            <td className="py-3.5 px-4 bg-white group-hover:bg-[#F5F9FF] border-y border-l border-[#E6EEF8] group-hover:border-[#BFDBFE] rounded-l-2xl whitespace-nowrap transition-colors">
                              <div className="inline-flex items-center gap-2.5">
                                <span className="w-8 h-8 rounded-lg bg-[#EFF6FF] text-[#1D74E8] flex items-center justify-center shrink-0">
                                  <Clock className="w-4 h-4" />
                                </span>
                                <span className="font-bold text-[#0F172A]">{log.date}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 bg-white group-hover:bg-[#F5F9FF] border-y border-[#E6EEF8] group-hover:border-[#BFDBFE] whitespace-nowrap transition-colors">
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] font-mono text-[18px] text-[#334155]">
                                <Globe className="w-3.5 h-3.5 text-[#64748B]" />
                                {log.ip}
                              </span>
                            </td>
                            <td className="py-3.5 px-4 bg-white group-hover:bg-[#F5F9FF] border-y border-[#E6EEF8] group-hover:border-[#BFDBFE] whitespace-nowrap transition-colors">
                              <div className="inline-flex items-center gap-2 text-[#334155]">
                                <span
                                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${isMobile
                                    ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                                    : 'bg-[#F0F9FF] text-[#0284C7] border-[#BAE6FD]'
                                    }`}
                                >
                                  {isMobile ? (
                                    <Smartphone className="w-4 h-4" />
                                  ) : (
                                    <Laptop className="w-4 h-4" />
                                  )}
                                </span>
                                <span className="font-normal text-[#334155]">{log.device}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 bg-white group-hover:bg-[#F5F9FF] border-y border-[#E6EEF8] group-hover:border-[#BFDBFE] transition-colors">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className={`inline-flex items-center px-2.5 py-0.5 rounded-lg text-[17px] font-bold border ${actionBadgeClass}`}
                                >
                                  {log.action}
                                </span>
                                <span className="text-[#475569] font-normal">{log.details}</span>
                              </div>
                            </td>
                            <td className="py-3.5 px-4 bg-white group-hover:bg-[#F5F9FF] border-y border-r border-[#E6EEF8] group-hover:border-[#BFDBFE] rounded-r-2xl text-center whitespace-nowrap transition-colors">
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[17px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                                {log.status}
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            </main>
          )}

          {/* =========================================================================
              VIEW: USER TERMS (ข้อตกลงและยินยอมเงื่อนไข / เอกสาร PDPA)
              ========================================================================= */}
          {activeMenu === 'user-terms' && (() => {
            const currentDoc = activePdpaDoc;
            const fileUrl = currentDoc?.hasFile ? resolveTermsFileUrl(currentDoc) : '';
            const downloadUrl = currentDoc?.hasFile ? resolveTermsFileUrl(currentDoc, { download: true }) : '';
            const ext = String(currentDoc?.fileExt || '').toLowerCase();
            const isPdf = ext === 'pdf';
            const isImage = ['png', 'jpg', 'jpeg', 'webp'].includes(ext);
            const acceptedRecord = currentDoc ? acceptedPdpaMap[String(currentDoc.id)] : null;

            return (
              <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
                {/* Page Header */}
                <div className="bg-white rounded-[22px] border border-[#EAECEF] p-5 sm:p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] flex items-start sm:items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setActiveMenu('home')}
                    title="กลับหน้าหลัก"
                    aria-label="กลับหน้าหลัก"
                    className="w-10 h-10 shrink-0 rounded-xl bg-[#F8FAFC] hover:bg-[#EFF6FF] border border-[#E2E8F0] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-2xs transition-all cursor-pointer mt-0.5 sm:mt-0"
                  >
                    <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
                  </button>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <h1 className="text-[28px] sm:text-[28px] font-bold text-[#0F172A]">
                        ข้อตกลงและนโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)
                      </h1>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[17px] font-bold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                        <ShieldCheck size={14} />
                        <span>เอกสารทางการของระบบ</span>
                      </span>
                    </div>
                    <p className="text-[20px] text-[#64748B] mt-0.5 font-normal">
                      เอกสารข้อกำหนดการใช้งานและนโยบาย PDPA ล่าสุดที่เผยแพร่โดยผู้ดูแลระบบ TBL REG
                    </p>
                  </div>
                </div>

                {/* Published Documents Switcher (if multiple published docs exist) */}
                {pdpaDocuments.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto pb-1">
                    {pdpaDocuments.map((doc) => {
                      const isSelected = currentDoc && String(currentDoc.id) === String(doc.id);
                      return (
                        <button
                          key={doc.id}
                          type="button"
                          onClick={() => setSelectedPdpaId(doc.id)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-[20px] font-bold whitespace-nowrap transition-all cursor-pointer ${isSelected
                            ? 'bg-[#1D74E8] text-white border-[#1D74E8] shadow-[0_4px_12px_rgba(29,116,232,0.22)]'
                            : 'bg-white text-[#334155] border-[#E2E8F0] hover:border-[#1D74E8] hover:text-[#1D74E8]'
                            }`}
                        >
                          <FileText size={16} />
                          <span>{doc.title}</span>
                          {doc.isCurrentActive && (
                            <span className={`px-2 py-0.5 rounded-full text-[15px] font-bold ${isSelected ? 'bg-white/20 text-white' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}>
                              ฉบับปัจจุบัน
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                )}

                {!currentDoc ? (
                  <div className="bg-white rounded-2xl border border-[#EAECEF] p-12 text-center space-y-2">
                    <FileText size={38} className="mx-auto text-slate-300" />
                    <h3 className="text-[24px] font-bold text-slate-700">ยังไม่มีเอกสาร PDPA ที่เผยแพร่ในขณะนี้</h3>
                    <p className="text-[20px] text-slate-500">กรุณาติดต่อผู้ดูแลระบบเพื่ออัปโหลดเอกสารนโยบาย PDPA</p>
                  </div>
                ) : (
                  <>
                    {/* Acceptance Status Banner */}
                    {acceptedRecord ? (
                      <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start sm:items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                            <ShieldCheck size={22} />
                          </div>
                          <div>
                            <h3 className="text-[22px] font-bold text-emerald-950">
                              คุณได้ยอมรับเอกสาร PDPA ฉบับนี้เรียบร้อยแล้ว
                            </h3>
                            <p className="text-[20px] text-emerald-800 font-normal">
                              บันทึกความยินยอมเมื่อ: {acceptedRecord.acceptedAt} • รหัสพนักงาน {empInfo.id}
                            </p>
                          </div>
                        </div>
                        <span className="inline-flex items-center gap-1.5 bg-emerald-600 text-white font-bold text-[17px] px-3.5 py-1.5 rounded-xl self-start sm:self-auto whitespace-nowrap">
                          <Check size={16} />
                          <span>ยืนยันความยินยอมแล้ว</span>
                        </span>
                      </div>
                    ) : (
                      <div className="p-4 sm:p-5 rounded-2xl bg-[#F0F7FF] border border-[#BFDBFE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <div className="flex items-start sm:items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-[#1D74E8] text-white flex items-center justify-center shrink-0">
                            <ShieldCheck size={22} />
                          </div>
                          <div>
                            <h3 className="text-[22px] font-bold text-[#0F172A]">
                              กรุณาตรวจสอบและยืนยันความยินยอมเอกสาร PDPA ฉบับปัจจุบัน
                            </h3>
                            <p className="text-[20px] text-[#475569] font-normal">
                              มีผลบังคับใช้ตั้งแต่ {currentDoc.effectiveDate} • กรุณาอ่านเอกสารด้านล่างก่อนกดยืนยันความยินยอม
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          disabled={isAcceptingPdpa}
                          onClick={() => handleAcceptActivePdpa(currentDoc)}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#1D74E8] hover:bg-[#155CC0] disabled:opacity-60 text-white rounded-xl text-[20px] font-bold shadow-[0_6px_16px_rgba(29,116,232,0.25)] transition-all cursor-pointer whitespace-nowrap"
                        >
                          <CheckCircle2 size={18} />
                          <span>{isAcceptingPdpa ? 'กำลังบันทึก...' : 'ยอมรับเอกสาร PDPA ฉบับนี้'}</span>
                        </button>
                      </div>
                    )}

                    {/* Main Document Display Card */}
                    <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_12px_rgba(15,23,42,0.03)] overflow-hidden">
                      {/* Document Meta Header */}
                      <div className="p-5 sm:p-6 border-b border-[#EAECEF] bg-[#F8FAFC] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                        <div className="space-y-1.5">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="px-2.5 py-0.5 rounded-md text-[17px] font-bold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                              {currentDoc.category}
                            </span>
                            {currentDoc.isCurrentActive && (
                              <span className="px-2.5 py-0.5 rounded-full text-[17px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                                ฉบับมีผลบังคับใช้ปัจจุบัน
                              </span>
                            )}
                            <span className="text-[17px] text-[#64748B]">
                              มีผลตั้งแต่ <strong className="text-[#0F172A]">{currentDoc.effectiveDate}</strong>
                            </span>
                          </div>
                          <h2 className="text-[24px] sm:text-[28px] font-bold text-[#0F172A] leading-snug">
                            {currentDoc.title}
                          </h2>
                          {currentDoc.subtitle && (
                            <p className="text-[20px] text-[#64748B] font-normal">
                              {currentDoc.subtitle}
                            </p>
                          )}
                        </div>

                        {currentDoc.hasFile && fileUrl && (
                          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
                            <a
                              href={fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#CBD5E1] hover:border-[#1D74E8] hover:text-[#1D74E8] text-[#1E293B] rounded-xl text-[20px] font-bold transition-all"
                            >
                              <ExternalLink size={17} />
                              <span>เปิดดูเต็มจอ</span>
                            </a>
                            <a
                              href={downloadUrl}
                              download={currentDoc.fileName || 'PDPA_Document'}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#1D74E8] hover:bg-[#155CC0] text-white rounded-xl text-[20px] font-bold shadow-xs transition-all"
                            >
                              <Download size={17} />
                              <span>ดาวน์โหลดเอกสาร PDPA</span>
                            </a>
                          </div>
                        )}
                      </div>

                      {/* Document Body: Embedded Viewer + Notes */}
                      <div className="p-5 sm:p-6 space-y-5">
                        {/* Uploaded File Viewer */}
                        {currentDoc.hasFile && fileUrl && (
                          <div className="space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[20px]">
                              <div className="flex items-center gap-2.5 min-w-0">
                                <FileText size={19} className="text-[#1D74E8] shrink-0" />
                                <span className="font-bold text-[#0F172A] truncate">{currentDoc.fileName}</span>
                                <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] text-[15px] font-bold uppercase">
                                  {ext || 'FILE'}
                                </span>
                                <span className="text-[#64748B] text-[17px]">({formatFileSize(currentDoc.fileSize)})</span>
                              </div>
                              <span className="text-[17px] text-[#64748B]">อัปเดตล่าสุด: {currentDoc.lastEdited}</span>
                            </div>

                            {isPdf ? (
                              <div className="rounded-2xl overflow-hidden border border-[#CBD5E1] bg-slate-100 shadow-inner">
                                <iframe
                                  src={fileUrl}
                                  title={currentDoc.title}
                                  className="w-full h-[640px] bg-white"
                                />
                              </div>
                            ) : isImage ? (
                              <div className="rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC] p-4 flex justify-center">
                                <img
                                  src={fileUrl}
                                  alt={currentDoc.title}
                                  className="max-h-[680px] w-auto object-contain rounded-xl shadow-xs"
                                />
                              </div>
                            ) : (
                              <div className="rounded-2xl border border-[#BFDBFE] bg-[#F0F7FF] p-6 sm:p-8 text-center space-y-3">
                                <div className="w-14 h-14 rounded-2xl bg-white border border-[#BFDBFE] text-[#1D74E8] flex items-center justify-center mx-auto shadow-2xs">
                                  <FileText size={28} />
                                </div>
                                <h3 className="text-[24px] font-bold text-[#0F172A]">
                                  ไฟล์เอกสารแนบ: {currentDoc.fileName}
                                </h3>
                                <p className="text-[20px] text-[#475569]">
                                  เอกสารรูปแบบ .{ext.toUpperCase()} ({formatFileSize(currentDoc.fileSize)}) กรุณากดดาวน์โหลดเพื่อเปิดอ่านเอกสารฉบับเต็ม
                                </p>
                                <div className="pt-1">
                                  <a
                                    href={downloadUrl}
                                    download={currentDoc.fileName || 'PDPA_Document'}
                                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#1D74E8] hover:bg-[#155CC0] text-white rounded-xl text-[20px] font-bold shadow-xs transition-all"
                                  >
                                    <Download size={18} />
                                    <span>ดาวน์โหลดเอกสารฉบับเต็ม</span>
                                  </a>
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Text Clauses / Summary */}
                        {currentDoc.content && (
                          <div className="space-y-2">
                            {currentDoc.hasFile && (
                              <h3 className="text-[22px] font-bold text-[#0F172A]">
                                สรุปสาระสำคัญและหมายเหตุเพิ่มเติม
                              </h3>
                            )}
                            <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-2xl p-5 sm:p-6 whitespace-pre-line text-[20px] text-[#334155] leading-relaxed font-normal">
                              {currentDoc.content}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  </>
                )}
              </main>
            );
          })()}

          {/* =========================================================================
              VIEW: USER SETTINGS (ตั้งค่าระบบ — Friendly Modern Toggle Cards)
              ========================================================================= */}
          {activeMenu === 'user-settings' && (() => {
            const activeNotifyCount = [
              userSettings.notifySystem,
              userSettings.notifyEmail,
              userSettings.notify24h
            ].filter(Boolean).length;

            return (
              <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
                {/* 1. Soft Pastel Header Banner */}
                <div className="bg-white rounded-[24px] border border-[#D8E7FA] shadow-[0_6px_22px_rgba(29,116,232,0.06)] overflow-hidden">
                  <div className="bg-gradient-to-r from-[#EFF6FF] via-[#F2F8FF] to-[#ECFDF5] px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setActiveMenu('home')}
                        title="กลับหน้าหลัก"
                        aria-label="กลับหน้าหลัก"
                        className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                      >
                        <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
                      </button>
                      <div className="w-12 h-12 rounded-2xl bg-[#1D74E8] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(29,116,232,0.28)] shrink-0">
                        <Lock className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <h1 className="text-[25px] sm:text-[27px] font-bold text-[#0F172A] leading-tight">
                            ตั้งค่าระบบ
                          </h1>
                          <span className="px-3 py-0.5 rounded-full bg-white/90 border border-[#BFDBFE] text-[#1D4ED8] text-[16px] font-bold">
                            แจ้งเตือนเปิด {activeNotifyCount}/3
                          </span>
                          {userSettings.twoFactor && (
                            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-emerald-100/90 border border-emerald-200 text-emerald-800 text-[16px] font-bold">
                              <ShieldCheck className="w-4 h-4 text-emerald-600" />
                              <span>2FA เปิดใช้งาน</span>
                            </span>
                          )}
                        </div>
                        <p className="text-[18.5px] text-[#64748B] mt-0.5 font-normal">
                          กำหนดค่าการแจ้งเตือน ภาษา และความปลอดภัยของบัญชีผู้ใช้ส่วนบุคคล
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {settingsSavedAlert && (
                  <div className="px-5 py-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold text-[19px] flex items-center gap-2.5 shadow-2xs animate-in fade-in duration-150">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span>บันทึกการตั้งค่าระบบเรียบร้อยแล้ว</span>
                  </div>
                )}

                {/* 2. Two Soft-Header Modern Settings Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {/* Left Card: Notifications Settings */}
                  <div className="bg-white rounded-[24px] border border-[#D8E7FA] shadow-[0_6px_22px_rgba(29,116,232,0.05)] overflow-hidden flex flex-col">
                    <div className="bg-gradient-to-r from-[#EFF6FF] to-[#F0F9FF] px-6 py-4 border-b border-[#DCEAFE] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9.5 h-9.5 rounded-xl bg-[#1D74E8] text-white flex items-center justify-center shadow-2xs shrink-0">
                          <Bell className="w-5 h-5" />
                        </div>
                        <div>
                          <h3 className="text-[22px] font-bold text-[#0F2A56] leading-tight">
                            การแจ้งเตือน (Notifications)
                          </h3>
                        </div>
                      </div>
                      <span className="px-2.5 py-0.5 rounded-full bg-white/90 border border-[#BFDBFE] text-[#1D4ED8] text-[15.5px] font-bold">
                        {activeNotifyCount} รายการเปิดอยู่
                      </span>
                    </div>

                    <div className="p-5 space-y-3 flex-1">
                      {[
                        {
                          key: 'notifySystem',
                          icon: Bell,
                          title: 'แจ้งเตือนในระบบ',
                          desc: 'แสดงป้ายแจ้งเตือนเมื่อมีการอัปเดตตารางเรียนหรือผลการเรียน'
                        },
                        {
                          key: 'notifyEmail',
                          icon: Megaphone,
                          title: 'แจ้งเตือนทางอีเมลองค์กร',
                          desc: 'ส่งอีเมลสรุปกำหนดการสอบและการอนุมัติวิชาเรียน'
                        },
                        {
                          key: 'notify24h',
                          icon: Clock,
                          title: 'แจ้งเตือนล่วงหน้า 24 ชม.',
                          desc: 'แจ้งเตือนก่อนเริ่มการอบรมหรือสอบจริง 24 ชั่วโมง'
                        }
                      ].map(({ key, icon: RowIcon, title, desc }) => {
                        const isOn = Boolean(userSettings[key]);
                        return (
                          <button
                            key={key}
                            type="button"
                            role="switch"
                            aria-checked={isOn}
                            onClick={() => setUserSettings({ ...userSettings, [key]: !isOn })}
                            className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${isOn
                              ? 'bg-[#F5F9FF] border-[#BFDBFE] shadow-2xs'
                              : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white'
                              }`}
                          >
                            <div className="flex items-start gap-3.5 min-w-0">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${isOn
                                  ? 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D74E8]'
                                  : 'bg-white border-[#E2E8F0] text-[#94A3B8]'
                                  }`}
                              >
                                <RowIcon className="w-5 h-5" />
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-[#0F172A] text-[20px] leading-snug">
                                  {title}
                                </div>
                                <div className="text-[17px] text-[#64748B] font-normal mt-0.5 leading-snug">
                                  {desc}
                                </div>
                              </div>
                            </div>

                            {/* Smooth Modern Toggle Switch */}
                            <span
                              className={`relative inline-flex h-7 w-12.5 shrink-0 items-center rounded-full transition-colors duration-200 ${isOn ? 'bg-[#1D74E8]' : 'bg-[#CBD5E1]'
                                }`}
                            >
                              <span
                                className={`inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${isOn ? 'translate-x-6' : 'translate-x-1'
                                  }`}
                              />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Right Card: Security & Language */}
                  <div className="bg-white rounded-[24px] border border-emerald-200/80 shadow-[0_6px_22px_rgba(16,185,129,0.05)] overflow-hidden flex flex-col">
                    <div className="bg-gradient-to-r from-[#ECFDF5] to-[#F0F9FF] px-6 py-4 border-b border-emerald-100 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <div className="w-9.5 h-9.5 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-2xs shrink-0">
                          <ShieldCheck className="w-5 h-5" />
                        </div>
                        <h3 className="text-[22px] font-bold text-[#064E3B] leading-tight">
                          ความปลอดภัยและการแสดงผล
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 space-y-4 flex-1">
                      {/* 2FA Smooth Toggle Row */}
                      <button
                        type="button"
                        role="switch"
                        aria-checked={userSettings.twoFactor}
                        onClick={() =>
                          setUserSettings({ ...userSettings, twoFactor: !userSettings.twoFactor })
                        }
                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 flex items-center justify-between gap-4 cursor-pointer ${userSettings.twoFactor
                          ? 'bg-[#F0FDF4] border-emerald-200 shadow-2xs'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-white'
                          }`}
                      >
                        <div className="flex items-start gap-3.5 min-w-0">
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${userSettings.twoFactor
                              ? 'bg-emerald-100/80 border-emerald-200 text-emerald-700'
                              : 'bg-white border-[#E2E8F0] text-[#94A3B8]'
                              }`}
                          >
                            <Smartphone className="w-5 h-5" />
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-[#0F172A] text-[20px] leading-snug">
                                ยืนยันตัวตนสองขั้นตอน (2FA)
                              </span>
                              {userSettings.twoFactor && (
                                <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 text-[14.5px] font-bold">
                                  ปลอดภัยสูง
                                </span>
                              )}
                            </div>
                            <div className="text-[17px] text-[#64748B] font-normal mt-0.5 leading-snug">
                              เปิดใช้งาน OTP หรือแอป Authenticator ในการเข้าสู่ระบบ
                            </div>
                          </div>
                        </div>

                        <span
                          className={`relative inline-flex h-7 w-12.5 shrink-0 items-center rounded-full transition-colors duration-200 ${userSettings.twoFactor ? 'bg-emerald-600' : 'bg-[#CBD5E1]'
                            }`}
                        >
                          <span
                            className={`inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${userSettings.twoFactor ? 'translate-x-6' : 'translate-x-1'
                              }`}
                          />
                        </span>
                      </button>

                      {/* Change Account Password Card */}
                      <div className="p-4 rounded-2xl bg-[#F5F9FF] border border-[#DBEAFE] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start sm:items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-white border border-[#BFDBFE] text-[#1D74E8] flex items-center justify-center shrink-0">
                            <Lock className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <div className="font-bold text-[#0F172A] text-[20px] leading-tight">
                              รหัสผ่านเข้าสู่ระบบ (Account Password)
                            </div>
                            <div className="text-[16.5px] text-[#475569] font-normal">
                              เปลี่ยนรหัสผ่านส่วนตัวของคุณเพื่อความปลอดภัยของบัญชี
                            </div>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={openChangePasswordModal}
                          className="px-4 py-2 rounded-xl bg-[#1D74E8] hover:bg-[#165EC4] text-white font-bold text-[18px] transition-colors cursor-pointer shrink-0 self-start sm:self-center shadow-xs"
                        >
                          เปลี่ยนรหัสผ่าน
                        </button>
                      </div>

                      {/* Interactive Language Selection Cards */}
                      <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D74E8] flex items-center justify-center shrink-0">
                            <Globe className="w-4.5 h-4.5" />
                          </div>
                          <div>
                            <div className="font-bold text-[#0F172A] text-[20px] leading-tight">
                              ภาษาของระบบ (Language)
                            </div>
                            <div className="text-[16.5px] text-[#64748B] font-normal">
                              ภาษาหลักที่ใช้ในการแสดงผลเมนูและรายงาน
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {[
                            { id: 'th', badge: 'TH', title: 'ภาษาไทย', sub: 'TH Sarabun New' },
                            { id: 'en', badge: 'EN', title: 'English', sub: 'International UI' }
                          ].map((lang) => {
                            const selected = userSettings.language === lang.id;
                            return (
                              <button
                                key={lang.id}
                                type="button"
                                onClick={() => setUserSettings({ ...userSettings, language: lang.id })}
                                className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${selected
                                  ? 'bg-white border-[#1D74E8] ring-2 ring-blue-500/15 shadow-2xs'
                                  : 'bg-white/70 border-[#E2E8F0] hover:bg-white hover:border-[#CBD5E1]'
                                  }`}
                              >
                                <div className="flex items-center gap-2.5">
                                  <span
                                    className={`w-8 h-8 rounded-lg font-mono font-bold text-[15px] flex items-center justify-center ${selected
                                      ? 'bg-[#1D74E8] text-white'
                                      : 'bg-[#F1F5F9] text-[#475569]'
                                      }`}
                                  >
                                    {lang.badge}
                                  </span>
                                  <div>
                                    <div className="font-bold text-[#0F172A] text-[19px] leading-tight">
                                      {lang.title}
                                    </div>
                                    <div className="text-[15.5px] text-[#64748B] font-normal">
                                      {lang.sub}
                                    </div>
                                  </div>
                                </div>
                                {selected && (
                                  <span className="w-6 h-6 rounded-full bg-[#EFF6FF] text-[#1D74E8] flex items-center justify-center shrink-0">
                                    <Check className="w-4 h-4 stroke-[2.6]" />
                                  </span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Friendly Bottom Action Bar */}
                <div className="bg-white rounded-2xl border border-[#E5ECF6] px-6 py-4 shadow-[0_4px_16px_rgba(15,23,42,0.03)] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setUserSettings({
                        notifySystem: true,
                        notifyEmail: true,
                        notify24h: true,
                        twoFactor: true,
                        language: 'th'
                      })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] text-[#475569] font-bold text-[19px] transition-colors cursor-pointer self-start sm:self-auto"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>คืนค่าเริ่มต้น</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSettingsSavedAlert(true);
                      setTimeout(() => setSettingsSavedAlert(false), 3000);
                    }}
                    className="px-7 py-2.5 rounded-xl bg-[#1D74E8] hover:bg-[#165EC4] text-white font-bold text-[20px] transition-all cursor-pointer inline-flex items-center justify-center gap-2 shadow-[0_6px_16px_rgba(29,116,232,0.28)] active:scale-[0.98]"
                  >
                    <Save className="w-5 h-5" />
                    <span>บันทึกการตั้งค่า</span>
                  </button>
                </div>
              </main>
            );
          })()}

          {/* =========================================================================
              VIEW: NEWS (ข่าวสารองค์กร)
              ========================================================================= */}
          {activeMenu === 'news' && (
            <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5">
              <div className="bg-white rounded-[22px] border border-[#E2EBF8] p-5 shadow-xs flex items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setActiveMenu('home')}
                  title="กลับหน้าหลัก"
                  aria-label="กลับหน้าหลัก"
                  className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
                </button>
                <div>
                  <h1 className="text-[24px] font-bold text-[#1E293B]">ข่าวสารและประกาศองค์กร TBL</h1>
                  <p className="text-[20px] text-[#64748B] mt-0.5 font-normal">รวมข่าวสารประชาสัมพันธ์ กิจกรรม และกำหนดการสำคัญ</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {announcements.map((a) => (
                  <div key={a.id} className="bg-white rounded-xl border border-[#E5EAF1] shadow-2xs overflow-hidden flex flex-col">
                    <div className="aspect-[16/9] w-full overflow-hidden bg-slate-900">
                      <img src={a.image} alt={a.titleLine1} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
                    </div>
                    <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                      <div>
                        <span className="inline-block px-2.5 py-0.5 rounded-md text-[17px] font-bold bg-blue-50 text-[#2B65B6] border border-blue-200">
                          {a.badge}
                        </span>
                        <h3 className="text-[22px] font-bold text-[#1E293B] mt-2 leading-snug">
                          {a.titleLine1} {a.titleLine2}
                        </h3>
                        <p className="text-[20px] text-[#64748B] mt-1 line-clamp-2 font-normal">
                          {a.subtitle}
                        </p>
                      </div>
                      <div className="pt-2 border-t border-[#E5EAF1] flex items-center justify-between text-[20px] text-[#64748B]">
                        <span className="font-normal">{a.date}</span>
                        <button
                          type="button"
                          onClick={() => {
                            setAnnouncementIndex(announcements.findIndex((item) => item.id === a.id));
                            setActiveModal('announcement');
                          }}
                          className="text-[#2B65B6] font-bold hover:underline cursor-pointer"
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
              FOOTER (Exact Two-Tone Diagonal Blue & White Shape — No Logo / No Bars)
              ========================================================================= */}
          <footer className="mt-auto relative h-[68px] bg-white border-t border-slate-200/80 shadow-[0_-2px_10px_rgba(15,23,42,0.05)] overflow-hidden">
            {/* Decorative Two-Tone Background Layer */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 left-0 right-0 h-[20px] bg-[#1D74E8]" />
              <div
                className="absolute top-0 left-0 bottom-0 w-[200px] sm:w-[260px] md:w-[300px] bg-[#1D74E8] drop-shadow-[4px_0_6px_rgba(29,116,232,0.18)]"
                style={{
                  clipPath: 'polygon(0 0, 100% 0, calc(100% - 44px) 100%, 0 100%)'
                }}
              />
            </div>

            {/* Footer Content on Crisp White Lower-Right Area */}
            <div className="relative z-10 h-full pt-[20px] pl-[185px] sm:pl-[250px] md:pl-[295px] pr-6 flex items-center justify-between text-[18px] text-[#64748B]">
              <div className="truncate">© บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL) • สงวนลิขสิทธิ์</div>
            </div>
          </footer>
        </div>
      </div>

      {/* =========================================================================
          MODALS FOR EMPLOYEE
          ========================================================================= */}
      {/* 1. Announcement Detail Modal */}
      {activeModal === 'announcement' && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" onClick={() => setActiveModal(null)}>
          <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl border border-[#E5EAF1] max-h-[90vh] flex flex-col overflow-hidden text-[22px]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[#E5EAF1] flex items-center justify-between bg-[#142B4A] text-white">
              <div className="flex items-center gap-2">
                <Megaphone size={18} className="text-amber-400" />
                <h3 className="font-bold text-[22px]">รายละเอียดข่าวสารองค์กร TBL</h3>
              </div>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-white cursor-pointer">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="aspect-[21/9] rounded-xl overflow-hidden border border-[#E5EAF1]">
                <img src={currentAnnouncement.image} alt={currentAnnouncement.titleLine1} className="w-full h-full object-cover" />
              </div>
              <span className="inline-block px-2.5 py-0.5 rounded-md text-[17px] font-bold bg-blue-50 text-[#2B65B6] border border-blue-200">
                {currentAnnouncement.badge} • {currentAnnouncement.date}
              </span>
              <h2 className="text-[24px] font-bold text-[#1E293B]">
                {currentAnnouncement.titleLine1} {currentAnnouncement.titleLine2}
              </h2>
              <div className="p-4 rounded-xl bg-slate-50 border border-[#E5EAF1] text-[#1E293B] leading-relaxed whitespace-pre-line text-[20px] font-normal">
                {currentAnnouncement.fullContent}
              </div>
            </div>
            <div className="px-6 py-3.5 border-t border-[#E5EAF1] bg-[#F7F9FC] flex justify-end">
              <button type="button" onClick={() => setActiveModal(null)} className="px-5 py-1.5 rounded-lg bg-[#142B4A] text-white font-bold cursor-pointer">
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Competency Modal */}
      {activeModal === 'competency' && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center z-50 p-4" onClick={() => setActiveModal(null)}>
          <div className="w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-[#E5EAF1] max-h-[90vh] flex flex-col overflow-hidden text-[22px]" onClick={(e) => e.stopPropagation()}>
            <div className="px-6 py-4 border-b border-[#E5EAF1] flex items-center justify-between bg-[#142B4A] text-white">
              <div className="flex items-center gap-2">
                <Award size={18} className="text-amber-400" />
                <h3 className="font-bold text-[22px]">ตารางประเมินสมรรถนะ (Competency Matrix)</h3>
              </div>
              <button type="button" onClick={() => setActiveModal(null)} className="p-1 rounded-lg hover:bg-white/10 text-white cursor-pointer">
                <X size={20} />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-4">
              <div className="p-4 rounded-xl bg-blue-50/60 border border-blue-200/60 flex items-center justify-between">
                <div>
                  <div className="text-[20px] font-bold text-[#2B65B6] uppercase">ระดับสมรรถนะรวม (Overall Rating)</div>
                  <div className="text-[30px] font-bold text-[#1E293B]">Level 4 (Advanced)</div>
                  <div className="text-[20px] text-emerald-600 font-bold">คะแนนเฉลี่ย: 89.2% • ผ่านเกณฑ์ระดับดีเลิศ</div>
                </div>
                <span className="bg-emerald-500 text-white font-bold px-3 py-1 rounded-lg text-[20px]">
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
                    <div className="flex justify-between text-[20px]">
                      <span className="font-bold text-[#1E293B]">{s.name}</span>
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
              <button type="button" onClick={() => setActiveModal(null)} className="px-5 py-1.5 rounded-lg bg-[#142B4A] text-white font-bold cursor-pointer">
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: EMPLOYEE CHANGE PASSWORD (เปลี่ยนรหัสผ่านส่วนตัว) */}
      {isChangePasswordModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
          onClick={() => setIsChangePasswordModalOpen(false)}
        >
          <div
            className="bg-white rounded-[24px] max-w-md w-full shadow-2xl border border-[#DCE8F8] overflow-hidden animate-in zoom-in-95 duration-150"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Soft Pastel Modal Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-b border-[#E2ECF9] flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#1D74E8] to-[#0EA5E9] text-white flex items-center justify-center shadow-sm shrink-0">
                  <Lock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[22px] font-bold text-[#0F172A] leading-tight">
                    เปลี่ยนรหัสผ่าน
                  </h3>
                  <div className="text-[15.5px] text-[#475569] font-normal">
                    บัญชี {empInfo.name} ({empInfo.id})
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsChangePasswordModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-white/80 text-[#64748B] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitChangePassword} className="p-6 space-y-4">
              {passwordError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[17px] font-bold flex items-center gap-2">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{passwordError}</span>
                </div>
              )}

              {passwordSuccess && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-[17px] font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4.5 h-4.5 shrink-0" />
                  <span>{passwordSuccess}</span>
                </div>
              )}

              {/* Current Password */}
              <div>
                <label className="block text-[18px] font-bold text-[#1E293B] mb-1">
                  รหัสผ่านปัจจุบัน <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassFields.current ? 'text' : 'password'}
                    required
                    value={passwordForm.currentPassword}
                    onChange={(e) => {
                      setPasswordForm((prev) => ({ ...prev, currentPassword: e.target.value }));
                      if (passwordError) setPasswordError('');
                    }}
                    placeholder="กรอกรหัสผ่านปัจจุบันที่ได้รับ"
                    className="w-full bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#1D74E8] rounded-xl pl-3.5 pr-11 py-2.5 text-[19px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassFields((prev) => ({ ...prev, current: !prev.current }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1D74E8] cursor-pointer"
                  >
                    {showPassFields.current ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              {/* New Password */}
              <div>
                <label className="block text-[18px] font-bold text-[#1E293B] mb-1">
                  รหัสผ่านใหม่ <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassFields.next ? 'text' : 'password'}
                    required
                    minLength={4}
                    value={passwordForm.newPassword}
                    onChange={(e) => {
                      setPasswordForm((prev) => ({ ...prev, newPassword: e.target.value }));
                      if (passwordError) setPasswordError('');
                    }}
                    placeholder="กำหนดรหัสผ่านใหม่ (อย่างน้อย 4 ตัวอักษร)"
                    className="w-full bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#1D74E8] rounded-xl pl-3.5 pr-11 py-2.5 text-[19px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassFields((prev) => ({ ...prev, next: !prev.next }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1D74E8] cursor-pointer"
                  >
                    {showPassFields.next ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              {/* Confirm New Password */}
              <div>
                <label className="block text-[18px] font-bold text-[#1E293B] mb-1">
                  ยืนยันรหัสผ่านใหม่ <span className="text-rose-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type={showPassFields.confirm ? 'text' : 'password'}
                    required
                    minLength={4}
                    value={passwordForm.confirmPassword}
                    onChange={(e) => {
                      setPasswordForm((prev) => ({ ...prev, confirmPassword: e.target.value }));
                      if (passwordError) setPasswordError('');
                    }}
                    placeholder="กรอกรหัสผ่านใหม่อีกครั้ง"
                    className="w-full bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#1D74E8] rounded-xl pl-3.5 pr-11 py-2.5 text-[19px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassFields((prev) => ({ ...prev, confirm: !prev.confirm }))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#1D74E8] cursor-pointer"
                  >
                    {showPassFields.confirm ? <EyeOff className="w-4.5 h-4.5" /> : <Eye className="w-4.5 h-4.5" />}
                  </button>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-end gap-2.5 border-t border-[#F1F5F9]">
                <button
                  type="button"
                  onClick={() => setIsChangePasswordModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F8FAFC] text-[#475569] font-bold text-[18px] cursor-pointer"
                >
                  ปิด
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#1D74E8] hover:bg-[#165EC4] text-white font-bold text-[18px] shadow-xs cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>บันทึกรหัสผ่านใหม่</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
