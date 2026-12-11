import React, { useState, useMemo, useEffect } from 'react';
import {
  Briefcase,
  Search,
  Filter,
  RotateCcw,
  Plus,
  Eye,
  Edit3,
  Trash2,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  SlidersHorizontal,
  AlertTriangle,
  Clock,
  User,
  Building2,
  Calendar,
  CheckCircle2,
  Layers,
  FileText,
  FileSpreadsheet,
  History,
  Tag,
  Download,
  ExternalLink,
  Paperclip,
  TrendingUp
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';
import AdminFolderCard from './AdminFolderCard';
import adminAlertsService from '../services/adminAlertsService';

// ============================================================================
// INITIAL MOCK DATA (โครงงานตัวอย่างในระบบ TBL REG)
// ============================================================================
const INITIAL_PROJECTS = [
  {
    id: 'PJ-01',
    code: 'PJ-2569-001',
    name: 'ระบบบริหารจัดการตารางเดินรถอัจฉริยะ (AI Route Optimization)',
    type: 'นวัตกรรมกระบวนการ',
    dept: 'ฝ่ายปฏิบัติการขนส่ง',
    ownerName: 'นายสุทธิพงษ์ วิริยะสกุล',
    ownerId: 'EMP-0142',
    reviewer: 'ดร.ปกรณ์ เก่งสุดยอด',
    reviewerDate: '18 ม.ค. 2569',
    status: 'approved',
    startDate: '2026-01-05',
    endDate: '2026-06-30',
    updatedAt: '18 ม.ค. 2569',
    description: 'พัฒนาระบบคำนวณเส้นทางการขนส่งอัตโนมัติด้วยอัลกอริทึม AI เพื่อลดระยะทางและประหยัดน้ำมันเชื้อเพลิงของกองรถขนส่งสินค้า TBL ลงไม่น้อยกว่า 12% ต่อเดือน',
    history: [
      { date: '18 ม.ค. 2569 14:30 น.', user: 'ดร.ปกรณ์ เก่งสุดยอด (ผู้ตรวจสอบ)', status: 'approved', note: 'ตรวจสอบผลการทดสอบระบบและเกณฑ์ประหยัดพลังงานแล้ว ผ่านเกณฑ์มาตรฐาน อนุมัติโครงการ' },
      { date: '14 ม.ค. 2569 11:20 น.', user: 'นายสุทธิพงษ์ วิริยะสกุล (ผู้รับผิดชอบ)', status: 'pending', note: 'ส่งมอบรายงานผลการทดสอบระบบเส้นทางจริงรอบที่ 1 และเอกสารประกอบการประเมิน' },
      { date: '05 ม.ค. 2569 09:00 น.', user: 'นายสุทธิพงษ์ วิริยะสกุล', status: 'in-progress', note: 'ลงทะเบียนเริ่มต้นโครงการในระบบ TBL REG' }
    ]
  },
  {
    id: 'PJ-02',
    code: 'PJ-2569-002',
    name: 'ระบบเชื่อมต่อข้อมูล Telematics และ IoT Fleet Tracking',
    type: 'เทคโนโลยีสารสนเทศ IT',
    dept: 'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT',
    ownerName: 'นายอัครเดช รัตนวุฒิ',
    ownerId: 'EMP-0123',
    reviewer: 'ดร.ปกรณ์ เก่งสุดยอด',
    reviewerDate: '17 ม.ค. 2569',
    status: 'approved',
    startDate: '2026-01-10',
    endDate: '2026-05-31',
    updatedAt: '17 ม.ค. 2569',
    description: 'บูรณาการระบบกล่องดำและเซนเซอร์ IoT ประจำหัวลาก เพื่อส่งข้อมูลพฤติกรรมการขับขี่ ความเร็ว และพิกัด GPS แบบ Real-time มายังศูนย์ควบคุม TBL Operation Center',
    history: [
      { date: '17 ม.ค. 2569 16:45 น.', user: 'ดร.ปกรณ์ เก่งสุดยอด (ผู้ตรวจสอบ)', status: 'approved', note: 'ตรวจสอบระบบเชื่อมต่อ API สำเร็จ สามารถดึงข้อมูลความเร็วและพิกัดได้ตามสเปก อนุมัติผลงาน' },
      { date: '12 ม.ค. 2569 10:00 น.', user: 'นายอัครเดช รัตนวุฒิ (ผู้รับผิดชอบ)', status: 'pending', note: 'ส่งตรวจสอบการเชื่อมต่อระบบเซิร์ฟเวอร์หลัก' }
    ]
  },
  {
    id: 'PJ-03',
    code: 'PJ-2569-003',
    name: 'โครงการติดตั้งพลังงานสะอาด Solar Rooftop ศูนย์กระจายสินค้า',
    type: 'มาตรฐานและสิ่งแวดล้อม',
    dept: 'ฝ่ายวิศวกรรมและซ่อมบำรุง',
    ownerName: 'นายธนกร ยอดสุด',
    ownerId: 'EMP-0204',
    reviewer: 'คุณศิริพร เก่งสุด',
    reviewerDate: null,
    status: 'in-progress',
    startDate: '2026-02-01',
    endDate: '2026-08-31',
    updatedAt: '16 ม.ค. 2569',
    description: 'ติดตั้งระบบผลิตไฟฟ้าพลังงานแสงอาทิตย์บนหลังคาคลังสินค้าหลัก TBL ขนาดกำลังการผลิต 250 kWp เพื่อลดต้นทุนค่าไฟฟ้าและลดการปล่อยก๊าซเรือนกระจก',
    history: [
      { date: '16 ม.ค. 2569 13:00 น.', user: 'นายธนกร ยอดสุด (ผู้รับผิดชอบ)', status: 'in-progress', note: 'จัดทำแบบโครงสร้างทางวิศวกรรมและเริ่มขั้นตอนคัดเลือกผู้รับเหมา' }
    ]
  },
  {
    id: 'PJ-04',
    code: 'PJ-2569-004',
    name: 'ระบบตรวจสอบสภาพความพร้อมรถขนส่งก่อนปฏิบัติงาน (e-Inspection)',
    type: 'การพัฒนาความปลอดภัย',
    dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    ownerName: 'นางสาวธิดารัตน์ เจริญสุข',
    ownerId: 'EMP-0315',
    reviewer: 'อ.ณภัทร สุขใจ',
    reviewerDate: null,
    status: 'pending',
    startDate: '2026-01-15',
    endDate: '2026-04-30',
    updatedAt: '18 ม.ค. 2569',
    description: 'แอปพลิเคชันตรวจเช็กสภาพรถยนต์ 24 จุดก่อนออกเดินทางด้วยสมาร์ตโฟน พร้อมระบบบันทึกรูปภาพและแจ้งเตือนแผนกซ่อมบำรุงทันทีหากพบจุดบกพร่อง',
    history: [
      { date: '18 ม.ค. 2569 09:30 น.', user: 'นางสาวธิดารัตน์ เจริญสุข (ผู้รับผิดชอบ)', status: 'pending', note: 'ส่งเอกสารรายงานสรุปผลการทดลองใช้งาน 100 เที่ยววิ่งให้ผู้ตรวจสอบ' }
    ]
  },
  {
    id: 'PJ-05',
    code: 'PJ-2569-005',
    name: 'หลักสูตรอบรมการขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง (Defensive Driving Master)',
    type: 'การพัฒนาความปลอดภัย',
    dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    ownerName: 'นายณัฐพล บุญส่ง',
    ownerId: 'EMP-0188',
    reviewer: 'ดร.ปกรณ์ เก่งสุดยอด',
    reviewerDate: '15 ม.ค. 2569',
    status: 'approved',
    startDate: '2025-11-01',
    endDate: '2026-01-15',
    updatedAt: '15 ม.ค. 2569',
    description: 'พัฒนาคู่มือและสื่อการสอนมัลติมีเดียสำหรับฝึกอบรมพนักงานขับรถบรรทุกหนัก มุ่งเน้นการอ่านสถานการณ์ฉุกเฉินและการควบคุมรถในสภาวะทัศนวิสัยจำกัด',
    history: [
      { date: '15 ม.ค. 2569 15:00 น.', user: 'ดร.ปกรณ์ เก่งสุดยอด', status: 'approved', note: 'หลักสูตรผ่านเกณฑ์มาตรฐานกรมการขนส่งทางบก อนุมัติให้นำไปใช้ฝึกอบรมบุคลากร' }
    ]
  },
  {
    id: 'PJ-06',
    code: 'PJ-2569-006',
    name: 'ระบบจัดการสินค้าคงคลังด้วยบาร์โค้ด QR และ RFID ในคลังสินค้าแช่เย็น',
    type: 'การลดต้นทุน & ประสิทธิภาพ',
    dept: 'ฝ่ายบริหารธุรกิจ & Logistics',
    ownerName: 'นายวรพจน์ มิ่งขวัญ',
    ownerId: 'EMP-0267',
    reviewer: 'ผศ.วิภาดา วิทยากร',
    reviewerDate: null,
    status: 'rejected',
    startDate: '2026-01-08',
    endDate: '2026-04-15',
    updatedAt: '14 ม.ค. 2569',
    description: 'ลดความผิดพลาดในการหยิบสินค้าคงคลัง Cold Chain ด้วยระบบสแกนอัตโนมัติ ลดระยะเวลาตรวจสอบสต๊อกรายสัปดาห์จาก 8 ชั่วโมงเหลือ 1.5 ชั่วโมง',
    history: [
      { date: '14 ม.ค. 2569 11:00 น.', user: 'ผศ.วิภาดา วิทยากร (ผู้ตรวจสอบ)', status: 'rejected', note: 'ให้ส่งกลับแก้ไข: ข้อมูลการทดสอบกับอุณหภูมิติดลบ -20 องศาเซลเซียสยังไม่ครบถ้วน ขอให้เพิ่มการทดสอบความทนทานของป้าย RFID ในสภาวะเย็นจัด' },
      { date: '10 ม.ค. 2569 14:00 น.', user: 'นายวรพจน์ มิ่งขวัญ', status: 'pending', note: 'ส่งเอกสารฉบับร่างรอบที่ 1' }
    ]
  },
  {
    id: 'PJ-07',
    code: 'PJ-2569-007',
    name: 'โครงการประเมินทักษะดิจิทัลของบุคลากรสายงานปฏิบัติการ (Digital Literacy)',
    type: 'นวัตกรรมกระบวนการ',
    dept: 'ฝ่ายทรัพยากรบุคคล HR',
    ownerName: 'นางสาวกานดา สุวรรณโชติ',
    ownerId: 'EMP-0105',
    reviewer: 'ดร.ปกรณ์ เก่งสุดยอด',
    reviewerDate: '16 ม.ค. 2569',
    status: 'approved',
    startDate: '2025-10-01',
    endDate: '2026-01-10',
    updatedAt: '16 ม.ค. 2569',
    description: 'จัดทำแบบทดสอบมาตรฐานสมรรถนะการใช้งานระบบสารสนเทศองค์กร ประเมินพนักงานรวม 1,248 คน พร้อมจัดกลุ่มเพื่อส่งต่อเข้าสู่โปรแกรม Upskill & Reskill',
    history: [
      { date: '16 ม.ค. 2569 14:00 น.', user: 'ดร.ปกรณ์ เก่งสุดยอด', status: 'approved', note: 'ผลการประเมินครอบคลุมพนักงาน 100% ตรงตามเป้าหมาย อนุมัติผลงาน' }
    ]
  },
  {
    id: 'PJ-08',
    code: 'PJ-2569-008',
    name: 'ระบบรับเรื่องร้องเรียนและประเมินความพึงพอใจลูกค้า TBL Voice of Customer',
    type: 'นวัตกรรมกระบวนการ',
    dept: 'ฝ่ายบริหารธุรกิจ & Logistics',
    ownerName: 'นายพงษ์ศักดิ์ ชัยชนะ',
    ownerId: 'EMP-0341',
    reviewer: 'คุณศิริพร เก่งสุด',
    reviewerDate: null,
    status: 'in-progress',
    startDate: '2026-01-12',
    endDate: '2026-07-31',
    updatedAt: '17 ม.ค. 2569',
    description: 'ช่องทางรับฟังความคิดเห็นของลูกค้าคู่ค้าแบบอัตโนมัติผ่าน QR Code ท้ายใบส่งสินค้า ส่งตรงถึงฝ่ายบริหารภายใน 5 นาที เพื่อแก้ไขปัญหาความล่าช้าได้อย่างทันท่วงที',
    history: [
      { date: '17 ม.ค. 2569 10:15 น.', user: 'นายพงษ์ศักดิ์ ชัยชนะ', status: 'in-progress', note: 'เริ่มทดลองระบบนำร่องกับลูกค้ากลุ่มธุรกิจค้าปลีก 5 รายแรก' }
    ]
  },
  {
    id: 'PJ-09',
    code: 'PJ-2569-009',
    name: 'การปรับปรุงกระบวนการเปลี่ยนถ่ายน้ำมันหล่อลื่นและยางเพื่อลดขยะอันตราย',
    type: 'มาตรฐานและสิ่งแวดล้อม',
    dept: 'ฝ่ายวิศวกรรมและซ่อมบำรุง',
    ownerName: 'นายอนุชา พลแสน',
    ownerId: 'EMP-0294',
    reviewer: 'อ.ณภัทร สุขใจ',
    reviewerDate: null,
    status: 'pending',
    startDate: '2026-01-02',
    endDate: '2026-05-15',
    updatedAt: '18 ม.ค. 2569',
    description: 'โครงการพัฒนาระบบคัดแยกและส่งต่อของเสียอันตรายจากโรงซ่อมบำรุงเข้าสู่กระบวนการรีไซเคิล 100% ตามมาตรฐาน ISO 14001',
    history: [
      { date: '18 ม.ค. 2569 11:30 น.', user: 'นายอนุชา พลแสน', status: 'pending', note: 'จัดทำคู่มือ SOP และส่งผลการตรวจวัดสารตกค้างเข้าสู่การตรวจสอบ' }
    ]
  },
  {
    id: 'PJ-10',
    code: 'PJ-2569-010',
    name: 'โครงการฝึกอบรมภาษาอังกฤษเพื่อการติดต่อสื่อสารขนส่งข้ามแดน (Cross-Border English)',
    type: 'การลดต้นทุน & ประสิทธิภาพ',
    dept: 'ฝ่ายทรัพยากรบุคคล HR',
    ownerName: 'นางสาวชลิตา วงศ์สว่าง',
    ownerId: 'EMP-0158',
    reviewer: 'ผศ.วิภาดา วิทยากร',
    reviewerDate: '13 ม.ค. 2569',
    status: 'approved',
    startDate: '2025-11-15',
    endDate: '2026-01-12',
    updatedAt: '13 ม.ค. 2569',
    description: 'จัดทำหลักสูตรภาษาอังกฤษสำหรับการตรวจผ่านด่านศุลกากรและเอกสารขนส่งระหว่างประเทศแก่พนักงานขับรถสายลาว-กัมพูชา',
    history: [
      { date: '13 ม.ค. 2569 16:00 น.', user: 'ผศ.วิภาดา วิทยากร', status: 'approved', note: 'พนักงานผ่านเกณฑ์การทดสอบสื่อสารขั้นพื้นฐานครบ 45 คน อนุมัติโครงการ' }
    ]
  }
];

// รายการแผนกทั้งหมด
const DEPARTMENTS = [
  'ทุกแผนก',
  'ฝ่ายปฏิบัติการขนส่ง',
  'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT',
  'ฝ่ายบริหารธุรกิจ & Logistics',
  'ฝ่ายความปลอดภัยและอาชีวอนามัย',
  'ฝ่ายทรัพยากรบุคคล HR',
  'ฝ่ายวิศวกรรมและซ่อมบำรุง'
];

// รายการประเภทโครงการ
const PROJECT_TYPES = [
  'นวัตกรรมกระบวนการ',
  'การพัฒนาความปลอดภัย',
  'การลดต้นทุน & ประสิทธิภาพ',
  'เทคโนโลยีสารสนเทศ IT',
  'มาตรฐานและสิ่งแวดล้อม'
];

// สถานะการอนุมัติ
const STATUS_CONFIG = {
  approved: {
    label: 'อนุมัติแล้ว',
    badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    dotClass: 'bg-emerald-500'
  },
  pending: {
    label: 'รอตรวจสอบ',
    badgeClass: 'bg-amber-50 text-amber-700 border border-amber-200',
    dotClass: 'bg-amber-500'
  },
  'in-progress': {
    label: 'กำลังดำเนินการ',
    badgeClass: 'bg-blue-50 text-blue-700 border border-blue-200',
    dotClass: 'bg-blue-500'
  },
  rejected: {
    label: 'ส่งกลับแก้ไข',
    badgeClass: 'bg-rose-50 text-rose-700 border border-rose-200',
    dotClass: 'bg-rose-500'
  }
};

const formatFileSize = (bytes = 0) => {
  const n = Number(bytes) || 0;
  if (n <= 0) return '';
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
};

const buildProjectFromAlert = (alert, existingProj = null) => {
  const newProg = Number(alert.newProgress ?? existingProj?.progress ?? 0);
  const prevProg = Number(alert.prevProgress ?? newProg);
  const mappedStatus =
    newProg >= 100
      ? 'approved'
      : alert.status === 'pending'
        ? 'pending'
        : 'in-progress';

  const progressSummary =
    prevProg !== newProg
      ? `อัปเดตความคืบหน้า ${prevProg}% → ${newProg}%`
      : `อัปเดตความคืบหน้า ${newProg}%`;
  const noteParts = [progressSummary];
  if (alert.period) noteParts.push(`งวด ${alert.period}`);
  if (alert.filesCount > 0) noteParts.push(`แนบไฟล์ ${alert.filesCount} ไฟล์`);
  if (alert.note) noteParts.push(`หมายเหตุ: ${alert.note}`);

  const newHistoryEntry = {
    id: alert.id,
    date: alert.time || 'ล่าสุด',
    user: `${alert.employeeName || 'พนักงาน'} (${alert.employeeId || 'EMP'})`,
    status: mappedStatus,
    note: noteParts.join(' • ')
  };

  const prevHistory = Array.isArray(existingProj?.history) ? existingProj.history : [];
  const mergedHistory = [
    newHistoryEntry,
    ...prevHistory.filter((h) => h.id !== alert.id && !(h.date === newHistoryEntry.date && h.note === newHistoryEntry.note))
  ];

  const mergedFiles =
    Array.isArray(alert.files) && alert.files.length > 0
      ? alert.files
      : Array.isArray(existingProj?.files)
        ? existingProj.files
        : [];

  return {
    ...(existingProj || {}),
    id: existingProj?.id || `SYNC-${alert.projectCode || alert.id}`,
    code: alert.projectCode || existingProj?.code || 'PRJ-USER',
    name: alert.projectName || existingProj?.name || 'โครงงานจากพนักงาน',
    type: existingProj?.type || 'ผลงาน / โครงการพนักงาน',
    dept: alert.dept || alert.department || existingProj?.dept || 'ฝ่ายปฏิบัติการ',
    ownerName: alert.employeeName || existingProj?.ownerName || 'พนักงาน',
    ownerId: alert.employeeId || existingProj?.ownerId || 'EMP',
    reviewer: alert.advisor || existingProj?.reviewer || 'ผู้ดูแลระบบ TBL',
    reviewerDate: mappedStatus === 'approved' ? alert.time : existingProj?.reviewerDate || null,
    status: mappedStatus,
    startDate: existingProj?.startDate || '2026-01-01',
    endDate: alert.dueLabel || existingProj?.endDate || '-',
    dueLabel: alert.dueLabel || existingProj?.dueLabel || '',
    updatedAt: alert.time || existingProj?.updatedAt || 'ล่าสุด',
    description: alert.description || existingProj?.description || '',
    updateTitle: alert.updateTitle || existingProj?.updateTitle || '',
    progress: newProg,
    prevProgress: prevProg,
    targetPercent: Number(alert.targetPercent) || existingProj?.targetPercent || 85,
    period: alert.period || existingProj?.period || '',
    periodTarget: Number(alert.periodTarget) || existingProj?.periodTarget || 85,
    latestNote: alert.note || existingProj?.latestNote || '',
    files: mergedFiles,
    history: mergedHistory,
    syncedFromUser: true
  };
};

export default function AdminProjects({ showToast, currentUser, focusAlert, onClearFocusAlert }) {
  // 1. Data State
  const [projects, setProjects] = useState(INITIAL_PROJECTS);

  // Sync employee project updates (progress, notes, uploaded files) from shared disk/local alerts store
  const syncAlertsIntoProjects = (alertsList) => {
    if (!Array.isArray(alertsList) || alertsList.length === 0) return;
    const projectAlerts = alertsList
      .filter((a) => a.type === 'project_update')
      .sort((a, b) => Number(a.createdAt || 0) - Number(b.createdAt || 0)); // oldest -> newest so latest wins

    if (projectAlerts.length === 0) return;

    setProjects((prev) => {
      const next = [...prev];
      projectAlerts.forEach((alert) => {
        const matchIdx = next.findIndex(
          (p) =>
            (alert.projectCode && String(p.code).toUpperCase() === String(alert.projectCode).toUpperCase()) ||
            (alert.projectName && String(p.name).trim() === String(alert.projectName).trim())
        );
        if (matchIdx >= 0) {
          next[matchIdx] = buildProjectFromAlert(alert, next[matchIdx]);
        } else {
          next.unshift(buildProjectFromAlert(alert, null));
        }
      });
      return next;
    });
  };

  useEffect(() => {
    let active = true;
    const load = async () => {
      const list = await adminAlertsService.fetchAlerts();
      if (active) syncAlertsIntoProjects(list);
    };
    load();
    const onUpdate = () => load();
    window.addEventListener(adminAlertsService.EVENT_NAME, onUpdate);
    window.addEventListener('storage', onUpdate);
    return () => {
      active = false;
      window.removeEventListener(adminAlertsService.EVENT_NAME, onUpdate);
      window.removeEventListener('storage', onUpdate);
    };
  }, []);

  // When Admin clicks "ดูโครงการ" from Notification Bell, open the exact synced project IMMEDIATELY (no async delay)
  useEffect(() => {
    if (!focusAlert) return;

    const findBase = (al) =>
      INITIAL_PROJECTS.find(
        (p) =>
          (al.projectCode && String(p.code).toUpperCase() === String(al.projectCode).toUpperCase()) ||
          (al.projectName && String(p.name).trim() === String(al.projectName).trim())
      ) || null;

    // 1. Open immediately & synchronously so clicking "ดูโครงการ" never gets cancelled or delayed
    const immediateProj = buildProjectFromAlert(focusAlert, findBase(focusAlert));
    setHighlightedRowId(immediateProj.id);
    setSelectedProject(immediateProj);
    setIsDetailModalOpen(true);

    // 2. Refresh from disk in background to hydrate any full file dataUrls
    let active = true;
    (async () => {
      try {
        const latestAlerts = await adminAlertsService.fetchAlerts();
        if (!active || !Array.isArray(latestAlerts)) return;
        syncAlertsIntoProjects(latestAlerts);
        const freshAlert = latestAlerts.find((a) => a.id === focusAlert.id);
        if (freshAlert) {
          const enrichedProj = buildProjectFromAlert(freshAlert, findBase(freshAlert));
          setSelectedProject(enrichedProj);
        }
      } catch {
        // already opened with focusAlert
      }
    })();

    return () => {
      active = false;
    };
  }, [focusAlert]);

  // 2. Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('ทุกแผนก');
  const [selectedStatus, setSelectedStatus] = useState('all');

  // 3. Pagination & Active Row State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);
  const [highlightedRowId, setHighlightedRowId] = useState('PJ-01');

  // 4. Modals State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [projectToDelete, setProjectToDelete] = useState(null);

  // 5. Form State
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    type: 'นวัตกรรมกระบวนการ',
    dept: 'ฝ่ายปฏิบัติการขนส่ง',
    ownerName: '',
    ownerId: '',
    reviewer: '',
    startDate: '',
    endDate: '',
    status: 'in-progress',
    description: ''
  });

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      // Keyword search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchCode = (p.code || '').toLowerCase().includes(q);
        const matchName = (p.name || '').toLowerCase().includes(q);
        const matchOwner = (p.ownerName || '').toLowerCase().includes(q);
        const matchOwnerId = (p.ownerId || '').toLowerCase().includes(q);
        if (!matchCode && !matchName && !matchOwner && !matchOwnerId) return false;
      }
      // Department filter
      if (selectedDept !== 'ทุกแผนก' && p.dept !== selectedDept) {
        return false;
      }
      // Status filter
      if (selectedStatus !== 'all' && p.status !== selectedStatus) {
        return false;
      }
      return true;
    });
  }, [projects, searchQuery, selectedDept, selectedStatus]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredProjects.length / itemsPerPage) || 1;
  const paginatedProjects = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProjects.slice(start, start + itemsPerPage);
  }, [filteredProjects, currentPage, itemsPerPage]);

  // Statistics count
  const stats = useMemo(() => {
    const total = projects.length;
    const approved = projects.filter((p) => p.status === 'approved').length;
    const pending = projects.filter((p) => p.status === 'pending').length;
    const inProgress = projects.filter((p) => p.status === 'in-progress').length;
    const rejected = projects.filter((p) => p.status === 'rejected').length;
    return { total, approved, pending, inProgress, rejected };
  }, [projects]);

  // Handlers
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDept('ทุกแผนก');
    setSelectedStatus('all');
    setCurrentPage(1);
  };

  const handleOpenAddModal = () => {
    const nextNum = projects.length + 1;
    const autoCode = `PJ-2569-${String(nextNum).padStart(3, '0')}`;
    setFormData({
      code: autoCode,
      name: '',
      type: 'นวัตกรรมกระบวนการ',
      dept: 'ฝ่ายปฏิบัติการขนส่ง',
      ownerName: currentUser?.name || '',
      ownerId: currentUser?.employeeId || 'EMP-0142',
      reviewer: 'ดร.ปกรณ์ เก่งสุดยอด',
      startDate: '2026-02-01',
      endDate: '2026-07-31',
      status: 'in-progress',
      description: ''
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (p) => {
    setSelectedProject(p);
    setFormData({
      code: p.code,
      name: p.name,
      type: p.type,
      dept: p.dept,
      ownerName: p.ownerName,
      ownerId: p.ownerId,
      reviewer: p.reviewer || '',
      startDate: p.startDate || '',
      endDate: p.endDate || '',
      status: p.status,
      description: p.description || ''
    });
    setIsEditModalOpen(true);
  };

  const handleOpenDetailModal = (p) => {
    setSelectedProject(p);
    setIsDetailModalOpen(true);
  };

  const handleSaveAdd = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('กรุณากรอกชื่อโครงงาน');
      return;
    }
    const newProject = {
      id: `PJ-${Date.now()}`,
      code: formData.code.trim() || `PJ-2569-${String(projects.length + 1).padStart(3, '0')}`,
      name: formData.name.trim(),
      type: formData.type,
      dept: formData.dept,
      ownerName: formData.ownerName.trim() || 'นายสุทธิพงษ์ วิริยะสกุล',
      ownerId: formData.ownerId.trim() || 'EMP-0142',
      reviewer: formData.reviewer.trim() || '-',
      reviewerDate: formData.status === 'approved' ? '18 ม.ค. 2569' : null,
      status: formData.status,
      startDate: formData.startDate,
      endDate: formData.endDate,
      updatedAt: 'วันนี้',
      description: formData.description.trim(),
      history: [
        {
          date: 'วันนี้ (สร้างโครงงาน)',
          user: formData.ownerName || 'ผู้ดูแลระบบ',
          status: formData.status,
          note: 'บันทึกโครงงานใหม่เข้าสู่ระบบ TBL REG'
        }
      ]
    };

    setProjects([newProject, ...projects]);
    setIsAddModalOpen(false);
    if (showToast) showToast(`เพิ่มโครงงาน "${newProject.name}" เรียบร้อยแล้ว`);
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      alert('กรุณากรอกชื่อโครงงาน');
      return;
    }

    setProjects(
      projects.map((p) => {
        if (p.id === selectedProject.id) {
          const statusChanged = p.status !== formData.status;
          const newHistory = statusChanged
            ? [
                {
                  date: 'วันนี้ (อัปเดตสถานะ)',
                  user: 'ผู้ดูแลระบบ TBL',
                  status: formData.status,
                  note: `ปรับปรุงสถานะเป็น "${STATUS_CONFIG[formData.status]?.label}"`
                },
                ...(p.history || [])
              ]
            : p.history || [];

          return {
            ...p,
            name: formData.name.trim(),
            type: formData.type,
            dept: formData.dept,
            ownerName: formData.ownerName.trim(),
            ownerId: formData.ownerId.trim(),
            reviewer: formData.reviewer.trim(),
            status: formData.status,
            startDate: formData.startDate,
            endDate: formData.endDate,
            description: formData.description.trim(),
            updatedAt: 'วันนี้',
            history: newHistory
          };
        }
        return p;
      })
    );

    setIsEditModalOpen(false);
    if (showToast) showToast(`แก้ไขข้อมูลโครงงาน "${formData.code}" เรียบร้อยแล้ว`);
  };

  const handleConfirmDelete = () => {
    if (!projectToDelete) return;
    setProjects(projects.filter((p) => p.id !== projectToDelete.id));
    const deletedName = projectToDelete.name;
    setProjectToDelete(null);
    if (showToast) showToast(`ลบโครงงาน "${deletedName}" เรียบร้อยแล้ว`);
  };

  const showingStart = filteredProjects.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const showingEnd = Math.min(currentPage * itemsPerPage, filteredProjects.length);

  const getPastelStatusPill = (status) => {
    switch (status) {
      case 'approved':
        return { label: 'อนุมัติแล้ว', cls: 'bg-[#D1FAE5] text-[#059669]' };
      case 'pending':
        return { label: 'รอตรวจสอบ', cls: 'bg-[#FEF3C7] text-[#D97706]' };
      case 'rejected':
        return { label: 'ส่งกลับแก้ไข', cls: 'bg-[#FEE2E2] text-[#DC2626]' };
      default:
        return { label: 'กำลังดำเนินการ', cls: 'bg-[#DBEAFE] text-[#2563EB]' };
    }
  };

  return (
    <div className="tbl-admin-grades font-thai text-[22px] text-[#111827] pb-12 animate-in fade-in duration-150">
      {/* =====================================================================
          MAIN CLEAN WHITE ENTERPRISE CANVAS
          ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
        {/* 1. TOP HEADER ROW */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <AdminRibbonHeader
            icon={Briefcase}
            title="จัดการผลงาน / โครงงาน"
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
              onClick={handleOpenAddModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[19px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <Plus className="w-4.5 h-4.5 text-white shrink-0" />
              <span>เพิ่มโครงงาน</span>
            </button>
          </div>
        </div>

        {/* 2. SOFT GRAY SEARCH & FILTER PILL STRIP */}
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
              onKeyDown={(e) => {
                if (e.key === 'Enter') setCurrentPage(1);
              }}
              placeholder="ค้นหารหัสโครงการ, ชื่อโครงงาน หรือผู้รับผิดชอบ..."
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

          {/* Right: Pill Filter Dropdowns & Search Button */}
          <div className="flex items-center gap-2 flex-wrap xl:justify-end">
            {/* แผนก */}
            <div className="relative">
              <Building2 className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedDept}
                onChange={(e) => {
                  setSelectedDept(e.target.value);
                  setCurrentPage(1);
                }}
                title="แผนก"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[215px] truncate"
              >
                {DEPARTMENTS.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* สถานะโครงการ */}
            <div className="relative">
              <Filter className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedStatus}
                onChange={(e) => {
                  setSelectedStatus(e.target.value);
                  setCurrentPage(1);
                }}
                title="สถานะโครงการ"
                className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[19px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[175px] truncate"
              >
                <option value="all">ทุกสถานะ</option>
                <option value="approved">อนุมัติแล้ว</option>
                <option value="pending">รอตรวจสอบ</option>
                <option value="in-progress">กำลังดำเนินการ</option>
                <option value="rejected">ส่งกลับแก้ไข</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* ค้นหา */}
            <button
              type="button"
              onClick={() => setCurrentPage(1)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[19px] font-bold transition-colors cursor-pointer active:scale-[0.98] shrink-0"
            >
              <Search className="w-4 h-4" />
              <span>ค้นหา</span>
            </button>
          </div>
        </div>

        {/* 3. การ์ดสถิติ 4 ใบ (Vibrant Gradient Solid Cards — 100% Original Data) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Card 1: โครงงานทั้งหมด */}
          <AdminFolderCard
            tone="indigo"
            isActive={selectedStatus === 'all'}
            onClick={() => {
              setSelectedStatus('all');
              setCurrentPage(1);
            }}
            title="คลิกเพื่อแสดงโครงงานทั้งหมด"
          >
            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {stats.total}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">โครงงาน</span>
                </div>
                <p className="text-[16px] font-bold text-white mt-1.5 leading-snug">โครงงานทั้งหมด</p>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <Layers className="w-7.5 h-7.5 stroke-[2]" />
              </div>
            </div>
            <div className="relative z-10 mt-3 pt-2 border-t border-white/20 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                ทั้งหมดในระบบ TBL REG
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[13px] font-bold shrink-0 transition-colors ${
                  selectedStatus === 'all'
                    ? 'bg-white text-[#4A68E6]'
                    : 'bg-white/20 text-white'
                }`}
              >
                {selectedStatus === 'all' ? 'กำลังแสดง' : 'เลือก'}
              </span>
            </div>
          </AdminFolderCard>

          {/* Card 2: อนุมัติแล้ว */}
          <AdminFolderCard
            tone="sky"
            isActive={selectedStatus === 'approved'}
            onClick={() => {
              setSelectedStatus(selectedStatus === 'approved' ? 'all' : 'approved');
              setCurrentPage(1);
            }}
            title="คลิกเพื่อกรองโครงงานที่อนุมัติแล้ว"
          >
            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {stats.approved}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">โครงงาน</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/25 text-white text-[13px] font-bold font-mono">
                    {stats.total > 0 ? Math.round((stats.approved / stats.total) * 100) : 0}%
                  </span>
                </div>
                <p className="text-[16px] font-bold text-white mt-1.5 leading-snug">อนุมัติแล้ว</p>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <CheckCircle2 className="w-7.5 h-7.5 stroke-[2]" />
              </div>
            </div>
            <div className="relative z-10 mt-3 pt-2 border-t border-white/25 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                ผ่านการตรวจสอบเรียบร้อย
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[13px] font-bold shrink-0 transition-colors ${
                  selectedStatus === 'approved'
                    ? 'bg-white text-[#1D74E8]'
                    : 'bg-white/20 text-white'
                }`}
              >
                {selectedStatus === 'approved' ? 'กำลังกรอง' : 'กรอง'}
              </span>
            </div>
          </AdminFolderCard>

          {/* Card 3: กำลังดำเนินการ */}
          <AdminFolderCard
            tone="cyan"
            isActive={selectedStatus === 'in-progress'}
            onClick={() => {
              setSelectedStatus(selectedStatus === 'in-progress' ? 'all' : 'in-progress');
              setCurrentPage(1);
            }}
            title="คลิกเพื่อกรองโครงงานที่กำลังดำเนินการ"
          >
            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {stats.inProgress}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">โครงงาน</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/25 text-white text-[13px] font-bold font-mono">
                    {stats.total > 0 ? Math.round((stats.inProgress / stats.total) * 100) : 0}%
                  </span>
                </div>
                <p className="text-[16px] font-bold text-white mt-1.5 leading-snug">กำลังดำเนินการ</p>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <Briefcase className="w-7.5 h-7.5 stroke-[2]" />
              </div>
            </div>
            <div className="relative z-10 mt-3 pt-2 border-t border-white/25 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                อยู่ระหว่างพัฒนาและทดลอง
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[13px] font-bold shrink-0 transition-colors ${
                  selectedStatus === 'in-progress'
                    ? 'bg-white text-[#0E9AA7]'
                    : 'bg-white/20 text-white'
                }`}
              >
                {selectedStatus === 'in-progress' ? 'กำลังกรอง' : 'กรอง'}
              </span>
            </div>
          </AdminFolderCard>

          {/* Card 4: รอตรวจสอบ / แก้ไข */}
          <AdminFolderCard
            tone="mint"
            isActive={selectedStatus === 'pending'}
            onClick={() => {
              setSelectedStatus(selectedStatus === 'pending' ? 'all' : 'pending');
              setCurrentPage(1);
            }}
            title="คลิกเพื่อกรองโครงงานที่รอตรวจสอบ"
          >
            <div className="relative z-10 flex items-start justify-between gap-2">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-1.5 flex-wrap">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {stats.pending + stats.rejected}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">โครงงาน</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/25 text-white text-[13px] font-bold font-mono">
                    รอ {stats.pending} • แก้ {stats.rejected}
                  </span>
                </div>
                <p className="text-[16px] font-bold text-white mt-1.5 leading-snug">
                  รอตรวจสอบ / แก้ไข
                </p>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <Clock className="w-7.5 h-7.5 stroke-[2]" />
              </div>
            </div>
            <div className="relative z-10 mt-3 pt-2 border-t border-white/25 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                รอพิจารณาอนุมัติ / ปรับแก้
              </span>
              <span
                className={`px-2.5 py-0.5 rounded-full text-[13px] font-bold shrink-0 transition-colors ${
                  selectedStatus === 'pending'
                    ? 'bg-white text-[#129982]'
                    : 'bg-white/20 text-white'
                }`}
              >
                {selectedStatus === 'pending' ? 'กำลังกรอง' : 'กรอง'}
              </span>
            </div>
          </AdminFolderCard>
        </div>

        {/* 4. UNDERLINE STATUS TABS WITH ORANGE / GRAY COUNT BADGES */}
        <div className="border-b border-[#EAECF0] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
            {[
              { id: 'all', label: 'ทั้งหมด', count: stats.total },
              { id: 'approved', label: 'อนุมัติแล้ว', count: stats.approved },
              { id: 'pending', label: 'รอตรวจสอบ', count: stats.pending },
              { id: 'in-progress', label: 'กำลังดำเนินการ', count: stats.inProgress },
              { id: 'rejected', label: 'ส่งกลับแก้ไข', count: stats.rejected }
            ].map((tab) => {
              const isActive = selectedStatus === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSelectedStatus(tab.id);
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

          <div className="flex items-center gap-2 pb-2.5">
            {selectedDept !== 'ทุกแผนก' && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#EFF6FF] text-[#2563EB] text-[18px] font-semibold">
                <span>{selectedDept}</span>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDept('ทุกแผนก');
                    setCurrentPage(1);
                  }}
                  className="hover:text-[#DC2626] transition-colors cursor-pointer"
                  title="ล้างตัวกรองแผนก"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            )}
            <span className="text-[19px] text-[#9CA3AF]">
              รายการผลงาน / โครงงาน ({filteredProjects.length} โครงงาน)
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
            <span className="font-bold text-[#374151]">{filteredProjects.length}</span> โครงงาน
          </div>

          {/* Center Page Numbers */}
          <div className="flex items-center gap-1.5 self-center sm:self-auto">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="p-1.5 rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              aria-label="หน้าก่อนหน้า"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`min-w-[28px] h-[28px] px-2 rounded-lg text-[19px] font-bold transition-colors cursor-pointer ${
                  currentPage === pageNum
                    ? 'text-[#2563EB] bg-[#EFF6FF]'
                    : 'text-[#374151] hover:bg-[#F3F4F6]'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage >= totalPages || filteredProjects.length === 0}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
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
                <option value={6}>6</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#4B5563] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* 6. AIRY MODERN ENTERPRISE GRID TABLE (NO CHECKBOX COLUMN) */}
        <div className="overflow-x-auto custom-scrollbar -mx-2 px-2 pb-2">
          <div className="min-w-[980px] space-y-1.5">
            {/* Soft Rounded Gray Header Strip */}
            <div
              className="grid items-center px-5 py-3 bg-[#F6F7F9] rounded-[12px] text-[19px] font-semibold text-[#6B7280] select-none"
              style={{
                gridTemplateColumns:
                  '132px minmax(260px, 2.1fr) 185px 118px 136px 175px 142px'
              }}
            >
              <div>รหัสโครงการ</div>
              <div>ชื่อโครงการ / ประเภท</div>
              <div>ผู้รับผิดชอบ</div>
              <div>วันที่อัปเดต</div>
              <div className="text-center">สถานะ</div>
              <div>ผู้ตรวจสอบ</div>
              <div className="text-right pr-1">จัดการ</div>
            </div>

            {/* Table Rows */}
            {paginatedProjects.length === 0 ? (
              <div className="py-16 text-center space-y-2">
                <Briefcase className="w-10 h-10 text-slate-300 mx-auto stroke-[1.5]" />
                <p className="text-[22px] font-bold text-[#374151]">
                  ไม่พบรายการผลงานหรือโครงงานที่ตรงกับเงื่อนไขการค้นหา
                </p>
                <p className="text-[19px] text-[#9CA3AF]">
                  ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างค่า" เพื่อแสดงรายการทั้งหมด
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
              paginatedProjects.map((p) => {
                const pill = getPastelStatusPill(p.status);
                const isHighlighted = highlightedRowId === p.id;

                return (
                  <div
                    key={p.id}
                    onClick={() => setHighlightedRowId(p.id)}
                    style={{
                      gridTemplateColumns:
                        '132px minmax(260px, 2.1fr) 185px 118px 136px 175px 142px'
                    }}
                    className={`grid items-center px-5 py-3.5 transition-all duration-150 cursor-pointer group ${
                      isHighlighted
                        ? 'bg-white rounded-[14px] shadow-[0_6px_24px_rgba(15,23,42,0.08)] ring-1 ring-[#E5E7EB] relative z-10 my-1'
                        : 'bg-white hover:bg-[#F9FAFB] border-b border-[#F3F4F6] rounded-[10px]'
                    }`}
                  >
                    {/* 1. รหัสโครงการ */}
                    <div className="pr-2 truncate">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedRowId(p.id);
                          handleOpenDetailModal(p);
                        }}
                        className="text-[19px] font-bold font-mono text-[#2563EB] hover:text-[#1D4ED8] hover:underline underline-offset-2 transition-colors cursor-pointer"
                        title={`คลิกเพื่อดูรายละเอียด (${p.code})`}
                      >
                        {p.code}
                      </button>
                    </div>

                    {/* 2. ชื่อโครงการ / ประเภท */}
                    <div className="pr-4 min-w-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedRowId(p.id);
                          handleOpenDetailModal(p);
                        }}
                        className="text-[21px] font-bold text-[#111827] leading-snug group-hover:text-[#2563EB] transition-colors text-left cursor-pointer line-clamp-1"
                      >
                        {p.name}
                      </button>
                      <div className="flex items-center gap-1.5 text-[18px] text-[#6B7280] mt-0.5 flex-wrap">
                        <span className="inline-flex items-center gap-1 truncate">
                          <Tag className="w-3 h-3 text-[#9CA3AF] shrink-0" />
                          <span className="truncate">{p.type}</span>
                        </span>
                        <span className="text-[#D1D5DB]">•</span>
                        <span className="inline-flex items-center gap-1 truncate">
                          <Building2 className="w-3 h-3 text-[#9CA3AF] shrink-0" />
                          <span className="truncate">{p.dept}</span>
                        </span>
                      </div>
                    </div>

                    {/* 3. ผู้รับผิดชอบ */}
                    <div className="pr-3 min-w-0">
                      <div className="text-[19px] font-semibold text-[#1F2937] leading-snug truncate">
                        {p.ownerName}
                      </div>
                      <div className="text-[18px] text-[#6B7280] font-mono mt-0.5 truncate">
                        {p.ownerId}
                      </div>
                    </div>

                    {/* 4. วันที่อัปเดต */}
                    <div className="text-[19px] text-[#4B5563] font-medium pr-2 whitespace-nowrap">
                      {p.updatedAt}
                    </div>

                    {/* 5. สถานะ (Pastel Pill) */}
                    <div className="flex justify-center pr-2">
                      <span
                        className={`inline-flex items-center px-3 py-1 rounded-full text-[18px] font-bold whitespace-nowrap ${pill.cls}`}
                      >
                        {pill.label}
                      </span>
                    </div>

                    {/* 6. ผู้ตรวจสอบ */}
                    <div className="pr-3 min-w-0">
                      {p.reviewer && p.reviewer !== '-' ? (
                        <div className="flex items-center gap-1.5 text-[19px] font-medium text-[#374151] truncate">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#10B981] shrink-0" />
                          <span className="truncate">{p.reviewer}</span>
                        </div>
                      ) : (
                        <span className="text-[#9CA3AF] text-[19px]">ยังไม่มีผู้ตรวจสอบ</span>
                      )}
                    </div>

                    {/* 7. จัดการ (ดู / แก้ไข / ลบ) */}
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedRowId(p.id);
                          handleOpenDetailModal(p);
                        }}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-[19px] font-bold transition-colors cursor-pointer"
                        title="ดูรายละเอียดโครงงาน"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>ดู</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedRowId(p.id);
                          handleOpenEditModal(p);
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-[#D97706] bg-[#FFFBEB] hover:bg-[#FEF3C7] transition-colors cursor-pointer"
                        title="แก้ไขข้อมูลโครงงาน"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedRowId(p.id);
                          setProjectToDelete(p);
                        }}
                        className="w-8 h-8 rounded-lg flex items-center justify-center text-[#DC2626] bg-[#FEF2F2] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                        title="ลบโครงงานนี้"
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
      </div>

      {/* =====================================================================
          6. MODAL: เพิ่มโครงงานใหม่ (Responsive, Compact, Sticky Header & Footer)
          ===================================================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150">
          <div
            className="bg-white rounded-xl shadow-xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            style={{
              width: 'min(860px, calc(100vw - 32px))',
              maxHeight: 'calc(100dvh - 32px)'
            }}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Briefcase className="w-5 h-5 text-[#2563EB] shrink-0" />
                <h3 className="text-[20px] font-bold text-[#142B4A]">เพิ่มโครงงานใหม่</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form with Scrollable Body and Sticky Footer */}
            <form onSubmit={handleSaveAdd} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              {/* Scrollable Form Body */}
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5">
                  {/* รหัสโครงการ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      รหัสโครงการ <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.code}
                      onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                      placeholder="เช่น PJ-2569-001"
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal bg-slate-50 focus:bg-white text-slate-800 transition-colors"
                    />
                  </div>

                  {/* ประเภทโครงการ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ประเภทโครงการ <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal bg-white text-slate-800 cursor-pointer transition-colors"
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* ชื่อโครงการ (เต็มความกว้าง) */}
                  <div className="sm:col-span-2">
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ชื่อโครงการ <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น ระบบบริหารจัดการตารางเดินรถอัจฉริยะ..."
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* แผนก */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      แผนก <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.dept}
                      onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal bg-white text-slate-800 cursor-pointer transition-colors"
                    >
                      {DEPARTMENTS.filter((d) => d !== 'ทุกแผนก').map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* สถานะ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      สถานะโครงการ <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal bg-white text-slate-800 cursor-pointer transition-colors"
                    >
                      <option value="in-progress">กำลังดำเนินการ</option>
                      <option value="pending">รอตรวจสอบ</option>
                      <option value="approved">อนุมัติแล้ว</option>
                      <option value="rejected">ส่งกลับแก้ไข</option>
                    </select>
                  </div>

                  {/* ผู้รับผิดชอบ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ชื่อผู้รับผิดชอบ <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น นายสุทธิพงษ์ วิริยะสกุล"
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* รหัสพนักงานผู้รับผิดชอบ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      รหัสพนักงาน <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น EMP-0142"
                      value={formData.ownerId}
                      onChange={(e) => setFormData({ ...formData, ownerId: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* วันที่เริ่มต้น */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      วันที่เริ่มต้น
                    </label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* วันที่สิ้นสุด */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      วันที่สิ้นสุด
                    </label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* ผู้ตรวจสอบ */}
                  <div className="sm:col-span-2">
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ผู้ตรวจสอบโครงการ
                    </label>
                    <input
                      type="text"
                      placeholder="เช่น ดร.ปกรณ์ เก่งสุดยอด"
                      value={formData.reviewer}
                      onChange={(e) => setFormData({ ...formData, reviewer: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* รายละเอียดโครงการ (เต็มความกว้าง) */}
                  <div className="sm:col-span-2">
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      รายละเอียดโครงการ / เป้าหมาย
                    </label>
                    <textarea
                      placeholder="อธิบายวัตถุประสงค์ ขั้นตอนการดำเนินงาน และผลลัพธ์ที่คาดหวัง..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full min-h-[100px] resize-y px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 leading-relaxed transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Footer (Sticky Bottom, Always Visible) */}
              <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[22px] transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[22px] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Check className="w-4.5 h-4.5 shrink-0" />
                  <span>บันทึกโครงงาน</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          7. MODAL: แก้ไขโครงงาน (Responsive, Compact, Sticky Header & Footer)
          ===================================================================== */}
      {isEditModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150">
          <div
            className="bg-white rounded-xl shadow-xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            style={{
              width: 'min(860px, calc(100vw - 32px))',
              maxHeight: 'calc(100dvh - 32px)'
            }}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-600 shrink-0" />
                <h3 className="text-[20px] font-bold text-[#142B4A]">
                  แก้ไขข้อมูลโครงงาน • <span className="text-[#2563EB]">{formData.code}</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveEdit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="flex-1 overflow-y-auto px-5 py-4 space-y-3.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5">
                  {/* รหัสโครงการ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      รหัสโครงการ
                    </label>
                    <input
                      type="text"
                      disabled
                      value={formData.code}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 text-[22px] font-normal bg-slate-100 text-slate-500 cursor-not-allowed"
                    />
                  </div>

                  {/* ประเภทโครงการ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ประเภทโครงการ <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal bg-white text-slate-800 cursor-pointer transition-colors"
                    >
                      {PROJECT_TYPES.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* ชื่อโครงการ */}
                  <div className="sm:col-span-2">
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ชื่อโครงการ <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* แผนก */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      แผนก <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.dept}
                      onChange={(e) => setFormData({ ...formData, dept: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal bg-white text-slate-800 cursor-pointer transition-colors"
                    >
                      {DEPARTMENTS.filter((d) => d !== 'ทุกแผนก').map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* สถานะ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      สถานะการอนุมัติ <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal bg-white text-slate-800 cursor-pointer transition-colors"
                    >
                      <option value="in-progress">กำลังดำเนินการ</option>
                      <option value="pending">รอตรวจสอบ</option>
                      <option value="approved">อนุมัติแล้ว</option>
                      <option value="rejected">ส่งกลับแก้ไข</option>
                    </select>
                  </div>

                  {/* ผู้รับผิดชอบ */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ผู้รับผิดชอบ <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.ownerName}
                      onChange={(e) => setFormData({ ...formData, ownerName: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* รหัสพนักงาน */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      รหัสพนักงาน <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.ownerId}
                      onChange={(e) => setFormData({ ...formData, ownerId: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* วันที่เริ่มต้น */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      วันที่เริ่มต้น
                    </label>
                    <input
                      type="date"
                      value={formData.startDate}
                      onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* วันที่สิ้นสุด */}
                  <div>
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      วันที่สิ้นสุด
                    </label>
                    <input
                      type="date"
                      value={formData.endDate}
                      onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* ผู้ตรวจสอบ */}
                  <div className="sm:col-span-2">
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      ผู้ตรวจสอบโครงการ
                    </label>
                    <input
                      type="text"
                      value={formData.reviewer}
                      onChange={(e) => setFormData({ ...formData, reviewer: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 transition-colors"
                    />
                  </div>

                  {/* รายละเอียดโครงการ */}
                  <div className="sm:col-span-2">
                    <label className="block text-[22px] font-bold text-[#142B4A] mb-1">
                      รายละเอียดโครงการ
                    </label>
                    <textarea
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full min-h-[100px] resize-y px-3 py-2 rounded-lg border border-slate-200 focus:border-[#2563EB] focus:ring-2 focus:ring-blue-500/15 focus:outline-none text-[22px] font-normal text-slate-800 leading-relaxed transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Footer (Sticky Bottom, Always Visible) */}
              <div className="px-5 py-3.5 border-t border-slate-200 bg-slate-50 flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[22px] transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[22px] transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Check className="w-4.5 h-4.5 shrink-0" />
                  <span>บันทึกการแก้ไข</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          8. MODAL: ดูรายละเอียดโครงงาน (Modern, Clean & Easy-to-Scan)
          ===================================================================== */}
      {isDetailModalOpen && selectedProject && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 overflow-hidden animate-in fade-in duration-150"
          onClick={() => setIsDetailModalOpen(false)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150 font-thai"
            style={{
              width: 'min(880px, calc(100vw - 24px))',
              maxHeight: 'calc(100dvh - 28px)'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header: Badges + Project Title integrated cleanly (no clipped badges) */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#F4F8FF] via-[#F8FBFF] to-white border-b border-slate-200/80 shrink-0">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 flex-1 space-y-2.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-[#1D74E8]/10 text-[#1D74E8] border border-[#1D74E8]/20 text-[16px] font-bold leading-normal">
                      {selectedProject.code}
                    </span>
                    <span className="inline-flex items-center px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-[16px] font-medium leading-normal">
                      {selectedProject.type}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[16px] font-semibold leading-normal ${STATUS_CONFIG[selectedProject.status]?.badgeClass}`}
                    >
                      <span className={`w-2.5 h-2.5 rounded-full ${STATUS_CONFIG[selectedProject.status]?.dotClass}`} />
                      <span>{STATUS_CONFIG[selectedProject.status]?.label}</span>
                    </span>
                  </div>
                  <h2 className="text-[22px] sm:text-[24px] font-bold text-[#0F172A] leading-snug break-words">
                    {selectedProject.name}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDetailModalOpen(false)}
                  className="w-9 h-9 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                  title="ปิดหน้าต่าง"
                >
                  <X className="w-5.5 h-5.5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4.5">
              {/* 1. Progress & Monthly Update Highlight (Top priority for Admin review) */}
              {selectedProject.progress != null && (
                <div className="p-4.5 rounded-xl border border-blue-200/80 bg-gradient-to-br from-[#F5F9FF] to-white space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9.5 h-9.5 rounded-xl bg-[#1D74E8]/10 text-[#1D74E8] flex items-center justify-center shrink-0">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-[19px] font-bold text-[#0F172A] leading-tight">
                          ความคืบหน้าโครงการล่าสุด
                        </h4>
                        {selectedProject.period && (
                          <p className="text-[15.5px] text-slate-500 mt-0.5">
                            รอบรายงาน: {selectedProject.period}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-[16px] font-semibold">
                        เป้าหมาย {selectedProject.targetPercent || 85}%
                      </span>
                      <span
                        className={`px-3.5 py-1 rounded-lg text-white text-[17px] font-bold shadow-2xs ${
                          Number(selectedProject.progress) >= 100 ? 'bg-emerald-600' : 'bg-[#1D74E8]'
                        }`}
                      >
                        ผลลัพธ์จริง {selectedProject.progress}%
                      </span>
                    </div>
                  </div>

                  <div className="w-full h-3 rounded-full bg-slate-200/80 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        Number(selectedProject.progress) >= 100
                          ? 'bg-emerald-500'
                          : 'bg-gradient-to-r from-[#1D74E8] to-[#38BDF8]'
                      }`}
                      style={{ width: `${Math.min(100, Math.max(0, Number(selectedProject.progress) || 0))}%` }}
                    />
                  </div>

                  {(selectedProject.updateTitle || selectedProject.latestNote) && (
                    <div className="grid grid-cols-1 gap-2 pt-0.5">
                      {selectedProject.updateTitle && (
                        <div className="text-[17px] text-slate-700">
                          <span className="font-semibold text-slate-500">หัวข้อติดตาม:</span>{' '}
                          <span className="font-semibold text-slate-800">{selectedProject.updateTitle}</span>
                        </div>
                      )}
                      {selectedProject.latestNote && (
                        <div className="p-3 rounded-lg bg-white border border-blue-100 text-[17px] text-slate-700 leading-relaxed">
                          <span className="font-bold text-[#1D74E8]">หมายเหตุจากพนักงาน:</span>{' '}
                          {selectedProject.latestNote}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              {/* 2. Uploaded Files Section (Always visible so Admin immediately sees uploaded files or empty state) */}
              <div className="space-y-2.5">
                <h4 className="text-[19px] font-bold text-[#0F172A] flex items-center gap-2">
                  <Paperclip className="w-5 h-5 text-[#1D74E8] shrink-0" />
                  <span>
                    ไฟล์เอกสารที่พนักงานอัปโหลด ({Array.isArray(selectedProject.files) ? selectedProject.files.length : 0} ไฟล์)
                  </span>
                </h4>
                {Array.isArray(selectedProject.files) && selectedProject.files.length > 0 ? (
                  <div className="space-y-2">
                    {selectedProject.files.map((file, idx) => {
                      const isPdf =
                        file.type === 'pdf' ||
                        String(file.ext || '').toLowerCase() === 'pdf' ||
                        String(file.name || '').toLowerCase().endsWith('.pdf');
                      return (
                        <div
                          key={file.id || idx}
                          className="px-4 py-3 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:bg-blue-50/20 transition-colors flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0 flex-1">
                            <div
                              className={`w-10.5 h-10.5 rounded-lg flex items-center justify-center shrink-0 ${
                                isPdf
                                  ? 'bg-rose-50 text-rose-600 border border-rose-200'
                                  : 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                              }`}
                            >
                              {isPdf ? (
                                <FileText className="w-5 h-5" />
                              ) : (
                                <FileSpreadsheet className="w-5 h-5" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <div className="font-bold text-slate-800 text-[18px] truncate">
                                {file.name}
                              </div>
                              <div className="text-[15px] text-slate-500 flex items-center gap-2 flex-wrap">
                                {file.size ? <span>{formatFileSize(file.size)}</span> : null}
                                {file.uploadedAt ? <span>• อัปโหลดเมื่อ {file.uploadedAt}</span> : null}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => adminAlertsService.openOrDownloadFile(file, false)}
                              className="px-3.5 py-2 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D74E8] text-[16px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <ExternalLink className="w-4 h-4" />
                              <span>เปิดดูไฟล์</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => adminAlertsService.openOrDownloadFile(file, true)}
                              className="px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-[16px] font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                            >
                              <Download className="w-4 h-4" />
                              <span>ดาวน์โหลด</span>
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="px-4 py-3.5 rounded-xl border border-dashed border-slate-300 bg-slate-50/70 text-[16px] text-slate-500 flex items-center gap-2.5">
                    <FileText className="w-5 h-5 text-slate-400 shrink-0" />
                    <span>
                      ยังไม่มีไฟล์เอกสารแนบในรอบอัปเดตนี้ (หากพนักงานเพิ่งอัปโหลดไฟล์ ให้กดบันทึกอัปเดตโครงการใหม่อีกครั้ง ไฟล์จะแสดงพร้อมปุ่มเปิดดูและดาวน์โหลดทันที)
                    </span>
                  </div>
                )}
              </div>

              {/* 3. Compact 2x2 Key Info Cards (Clear & Easy to Read) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/60">
                  <div className="text-[16px] font-semibold text-slate-500 flex items-center gap-1.5">
                    <User className="w-4.5 h-4.5 text-[#1D74E8] shrink-0" />
                    <span>ผู้รับผิดชอบโครงงาน</span>
                  </div>
                  <div className="font-bold text-slate-900 text-[19px] mt-1">
                    {selectedProject.ownerName}
                  </div>
                  <div className="text-slate-600 text-[16px] mt-0.5">
                    รหัส: {selectedProject.ownerId}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/60">
                  <div className="text-[16px] font-semibold text-slate-500 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                    <span>ที่ปรึกษา / ผู้ตรวจสอบ</span>
                  </div>
                  <div className="font-bold text-slate-900 text-[19px] mt-1">
                    {selectedProject.reviewer || 'ยังไม่มีผู้ตรวจสอบ'}
                  </div>
                  <div className="text-slate-600 text-[16px] mt-0.5">
                    {selectedProject.reviewerDate ? `อนุมัติเมื่อ: ${selectedProject.reviewerDate}` : 'อยู่ระหว่างตรวจสอบ'}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/60">
                  <div className="text-[16px] font-semibold text-slate-500 flex items-center gap-1.5">
                    <Building2 className="w-4.5 h-4.5 text-indigo-500 shrink-0" />
                    <span>หน่วยงาน / แผนก</span>
                  </div>
                  <div className="font-bold text-slate-900 text-[19px] mt-1">
                    {selectedProject.dept}
                  </div>
                  <div className="text-slate-600 text-[16px] mt-0.5">
                    บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL)
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/60">
                  <div className="text-[16px] font-semibold text-slate-500 flex items-center gap-1.5">
                    <Calendar className="w-4.5 h-4.5 text-[#1D74E8] shrink-0" />
                    <span>ระยะเวลา & อัปเดตล่าสุด</span>
                  </div>
                  <div className="font-bold text-slate-900 text-[19px] mt-1">
                    {selectedProject.dueLabel || `${selectedProject.startDate || '-'} ถึง ${selectedProject.endDate || '-'}`}
                  </div>
                  <div className="text-slate-600 text-[16px] mt-0.5">
                    อัปเดตล่าสุด: {selectedProject.updatedAt}
                  </div>
                </div>
              </div>

              {/* 4. Description */}
              <div className="space-y-2">
                <h4 className="text-[19px] font-bold text-[#0F172A] flex items-center gap-1.5">
                  <FileText className="w-5 h-5 text-slate-400 shrink-0" />
                  <span>รายละเอียดและเป้าหมายโครงการ</span>
                </h4>
                <p className="p-4 rounded-xl border border-slate-200/80 bg-white text-slate-700 leading-relaxed text-[18px] break-words">
                  {selectedProject.description || 'ไม่มีข้อมูลรายละเอียดเพิ่มเติม'}
                </p>
              </div>

              {/* 5. Status Audit Timeline */}
              <div className="space-y-2">
                <h4 className="text-[19px] font-bold text-[#0F172A] flex items-center gap-1.5">
                  <History className="w-5 h-5 text-slate-400 shrink-0" />
                  <span>ประวัติการอัปเดตและสถานะ</span>
                </h4>
                <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-3.5">
                  {selectedProject.history && selectedProject.history.length > 0 ? (
                    selectedProject.history.map((h, idx) => (
                      <div key={idx} className="flex items-start gap-3 relative">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#1D74E8] mt-2 shrink-0 ring-4 ring-blue-100" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between flex-wrap gap-1">
                            <span className="font-bold text-slate-800 text-[18px]">{h.user}</span>
                            <span className="text-slate-500 text-[15.5px]">{h.date}</span>
                          </div>
                          <p className="text-slate-600 text-[17px] leading-relaxed mt-0.5 break-words">{h.note}</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-slate-400 text-center py-2 text-[17px]">
                      ไม่มีประวัติการบันทึกสถานะ
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 border-t border-slate-200/80 bg-slate-50/90 flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsDetailModalOpen(false);
                  handleOpenEditModal(selectedProject);
                }}
                className="px-4.5 py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-700 font-bold text-[18px] border border-amber-200 transition-colors inline-flex items-center gap-2 cursor-pointer"
              >
                <Edit3 className="w-4.5 h-4.5 shrink-0" />
                <span>แก้ไขโครงงานนี้</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="px-6 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[18px] transition-colors cursor-pointer"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          9. DIALOG: ยืนยันการลบโครงงาน (Delete Confirmation Dialog)
          ===================================================================== */}
      {projectToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150">
          <div
            className="bg-white rounded-xl shadow-xl border border-slate-200 p-5 space-y-3.5 animate-in zoom-in-95 duration-150"
            style={{
              width: 'min(480px, calc(100vw - 32px))',
              maxHeight: 'calc(100dvh - 32px)'
            }}
          >
            <div className="flex items-center gap-2.5 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="text-[20px] font-bold text-[#142B4A]">
                ยืนยันการลบโครงงาน?
              </h3>
            </div>

            <p className="text-slate-600 text-[22px] font-normal leading-relaxed break-words">
              คุณแน่ใจหรือไม่ว่าต้องการลบโครงงาน{' '}
              <span className="font-bold text-slate-900">"{projectToDelete.name}"</span>{' '}
              (รหัส: <span className="text-[#2563EB]">{projectToDelete.code}</span>)?
            </p>

            <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[21px] font-normal">
              การดำเนินการนี้จะไม่สามารถกู้คืนข้อมูลโครงงานและประวัติที่เกี่ยวข้องได้
            </div>

            <div className="pt-1 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setProjectToDelete(null)}
                className="px-4 py-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-bold text-[22px] transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[22px] transition-colors cursor-pointer inline-flex items-center gap-1.5"
              >
                <Trash2 className="w-4.5 h-4.5 shrink-0" />
                <span>ยืนยันการลบ</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
