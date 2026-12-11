import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  TrendingUp,
  Flag,
  CheckSquare,
  ArrowLeft,
  Save,
  X,
  Calendar,
  User,
  Building2,
  CheckCircle2,
  FileText,
  FileSpreadsheet,
  Upload,
  Download,
  Trash2,
  ExternalLink,
  Paperclip,
  Edit3,
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  FolderOpen
} from 'lucide-react';
import adminAlertsService from '../services/adminAlertsService';

const STORAGE_KEY = 'tbl_user_wig_projects_v2';
const ALLOWED_EXTENSIONS = ['pdf', 'xlsx', 'xls', 'csv'];
const MAX_FILE_SIZE_BYTES = 15 * 1024 * 1024; // 15 MB

function formatBytes(bytes = 0) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

function getFileExt(name = '') {
  const parts = String(name).toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

const DEFAULT_USER_PROJECTS = [
  {
    id: 'PJ-01',
    code: 'PRJ-01',
    name: 'ระบบบริหารจัดการตารางเดินรถอัจฉริยะ (AI Route Optimization)',
    updateTitle: 'ความสำเร็จของการพัฒนาและทดสอบระบบ AI Route Optimization',
    dept: 'สายปฏิบัติการขนส่ง & กองยานพาหนะ',
    advisor: 'ดร.ปกรณ์ เก่งสุดยอด',
    dueLabel: 'กำหนดส่งมอบ: 28 ก.พ. 2569',
    status: 'in_progress',
    statusBadge: 'In Progress',
    wigBadge: 'WIG โครงการเป้าหมาย',
    wigType: 'primary',
    targetPercent: 85,
    progress: 60,
    canDirectUpdate: true,
    description:
      'พัฒนาระบบคำนวณเส้นทางการขนส่งอัตโนมัติด้วยอัลกอริทึม AI เพื่อลดระยะทางและประหยัดน้ำมันเชื้อเพลิงของกองรถขนส่งสินค้า TBL ลงไม่น้อยกว่า 12% ต่อเดือน',
    trendSteps: [
      { label: 'ธ.ค.', val: 25 },
      { label: 'ม.ค.', val: 45 },
      { label: 'ก.พ.', val: 60 }
    ],
    growthBadge: '+15% / เดือน',
    sparklinePoints: [25, 45, 60],
    monthlyRecords: [
      { period: '2026-02 (ก.พ. 69)', shortMonth: 'ก.พ.', isCurrent: true, target: 0, cumulative: 60, actual: 60, note: '', files: [] },
      { period: '2025-12 (ธ.ค. 68)', shortMonth: 'ธ.ค.', isCurrent: false, target: 0, cumulative: 25, actual: 25, note: '', files: [] },
      { period: '2026-01 (ม.ค. 69)', shortMonth: 'ม.ค.', isCurrent: false, target: 0, cumulative: 45, actual: 45, note: '', files: [] },
      { period: '2026-03 (มี.ค. 69)', shortMonth: 'มี.ค.', isCurrent: false, target: 0, cumulative: 85, actual: 85, note: '', files: [] },
      { period: '2026-04 (เม.ย. 69)', shortMonth: 'เม.ย.', isCurrent: false, target: 0, cumulative: 100, actual: 100, note: '', files: [] }
    ]
  },
  {
    id: 'PJ-02',
    code: 'PRJ-02',
    name: 'ระบบเชื่อมต่อข้อมูล Telematics และ IoT Fleet Tracking',
    updateTitle: 'ความก้าวหน้าการเชื่อมต่อกล่อง Telematics และพิกัด GPS Real-time',
    dept: 'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT',
    advisor: 'ดร.ปกรณ์ เก่งสุดยอด',
    dueLabel: 'กำหนดส่งมอบ: 15 มี.ค. 2569',
    status: 'in_progress',
    statusBadge: 'In Progress',
    wigBadge: 'WIG โครงการรอง',
    wigType: 'secondary',
    targetPercent: 80,
    progress: 80,
    canDirectUpdate: false,
    description:
      'บูรณาการระบบกล่องดำและเซนเซอร์ IoT ประจำหัวลาก เพื่อส่งข้อมูลพฤติกรรมการขับขี่ ความเร็ว และพิกัด GPS แบบ Real-time มายังศูนย์ควบคุม TBL Operation Center',
    trendSteps: [
      { label: 'ธ.ค.', val: 40 },
      { label: 'ม.ค.', val: 60 },
      { label: 'ก.พ.', val: 80 }
    ],
    growthBadge: '+20% / เดือน',
    sparklinePoints: [40, 60, 80],
    monthlyRecords: [
      { period: '2026-02 (ก.พ. 69)', shortMonth: 'ก.พ.', isCurrent: true, target: 0, cumulative: 80, actual: 80, note: '', files: [] },
      { period: '2025-12 (ธ.ค. 68)', shortMonth: 'ธ.ค.', isCurrent: false, target: 0, cumulative: 40, actual: 40, note: '', files: [] },
      { period: '2026-01 (ม.ค. 69)', shortMonth: 'ม.ค.', isCurrent: false, target: 0, cumulative: 60, actual: 60, note: '', files: [] },
      { period: '2026-03 (มี.ค. 69)', shortMonth: 'มี.ค.', isCurrent: false, target: 0, cumulative: 100, actual: 100, note: '', files: [] }
    ]
  },
  {
    id: 'PJ-03',
    code: 'PRJ-03',
    name: 'หลักสูตรอบรมการขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง (Defensive Driving Master)',
    updateTitle: 'การพัฒนาสื่อและประเมินผลหลักสูตร Defensive Driving Master',
    dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    advisor: 'คุณศิริพร เก่งสุด',
    dueLabel: 'ตรวจรับแล้ว: 2 ก.พ. 2569',
    status: 'completed',
    statusBadge: 'Completed',
    wigBadge: null,
    wigType: null,
    targetPercent: 100,
    progress: 100,
    canDirectUpdate: false,
    description:
      'พัฒนาคู่มือและสื่อการสอนมัลติมีเดียสำหรับฝึกอบรมพนักงานขับรถบรรทุกหนัก มุ่งเน้นการอ่านสถานการณ์ฉุกเฉินและการควบคุมรถในสภาวะทัศนวิสัยจำกัด',
    trendSteps: [
      { label: 'พ.ย.', val: 50 },
      { label: 'ธ.ค.', val: 80 },
      { label: 'ม.ค.-ก.พ.', val: 100 }
    ],
    growthBadge: 'สำเร็จ 100%',
    sparklinePoints: [50, 80, 100],
    monthlyRecords: [
      { period: '2026-02 (ก.พ. 69)', shortMonth: 'ม.ค.-ก.พ.', isCurrent: true, target: 0, cumulative: 100, actual: 100, note: '', files: [] },
      { period: '2025-11 (พ.ย. 68)', shortMonth: 'พ.ย.', isCurrent: false, target: 0, cumulative: 50, actual: 50, note: '', files: [] },
      { period: '2025-12 (ธ.ค. 68)', shortMonth: 'ธ.ค.', isCurrent: false, target: 0, cumulative: 80, actual: 80, note: '', files: [] }
    ]
  },
  {
    id: 'PJ-04',
    code: 'PRJ-04',
    name: 'ระบบตรวจสอบสภาพความพร้อมรถขนส่งก่อนปฏิบัติงาน (e-Inspection)',
    updateTitle: 'การพัฒนาระบบตรวจเช็กสภาพรถ 24 จุดผ่านสมาร์ตโฟน',
    dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    advisor: 'อ.ณภัทร สุขใจ',
    dueLabel: 'กำหนดส่งมอบ: 30 มี.ค. 2569',
    status: 'pending',
    statusBadge: 'รอดำเนินการ',
    wigBadge: null,
    wigType: null,
    targetPercent: 70,
    progress: 40,
    canDirectUpdate: false,
    description:
      'แอปพลิเคชันตรวจเช็กสภาพรถยนต์ 24 จุดก่อนออกเดินทางด้วยสมาร์ตโฟน พร้อมระบบบันทึกรูปภาพและแจ้งเตือนแผนกซ่อมบำรุงทันทีหากพบจุดบกพร่อง',
    trendSteps: [
      { label: 'ธ.ค.', val: 20 },
      { label: 'ม.ค.', val: 30 },
      { label: 'ก.พ.', val: 40 }
    ],
    growthBadge: '+10% / เดือน',
    sparklinePoints: [20, 30, 40],
    monthlyRecords: [
      { period: '2026-02 (ก.พ. 69)', shortMonth: 'ก.พ.', isCurrent: true, target: 0, cumulative: 40, actual: 40, note: '', files: [] },
      { period: '2025-12 (ธ.ค. 68)', shortMonth: 'ธ.ค.', isCurrent: false, target: 0, cumulative: 20, actual: 20, note: '', files: [] },
      { period: '2026-01 (ม.ค. 69)', shortMonth: 'ม.ค.', isCurrent: false, target: 0, cumulative: 30, actual: 30, note: '', files: [] },
      { period: '2026-03 (มี.ค. 69)', shortMonth: 'มี.ค.', isCurrent: false, target: 0, cumulative: 70, actual: 70, note: '', files: [] }
    ]
  },
  {
    id: 'PJ-05',
    code: 'PRJ-05',
    name: 'โครงการติดตั้งพลังงานสะอาด Solar Rooftop ศูนย์กระจายสินค้า',
    updateTitle: 'การติดตั้งระบบผลิตไฟฟ้าพลังงานแสงอาทิตย์คลังสินค้า TBL',
    dept: 'ฝ่ายวิศวกรรมอาคารและคลังสินค้า',
    advisor: 'ผศ.วิภาดา วิทยากร',
    dueLabel: 'กำหนดส่งมอบ: 30 เม.ย. 2569',
    status: 'in_progress',
    statusBadge: 'In Progress',
    wigBadge: null,
    wigType: null,
    targetPercent: 60,
    progress: 20,
    canDirectUpdate: false,
    description:
      'ติดตั้งระบบผลิตไฟฟ้าพลังงานแสงอาทิตย์บนหลังคาคลังสินค้าหลัก TBL ขนาดกำลังการผลิต 250 kWp เพื่อลดต้นทุนค่าไฟฟ้าและลดการปล่อยก๊าซเรือนกระจก',
    trendSteps: [
      { label: 'ธ.ค.', val: 5 },
      { label: 'ม.ค.', val: 12 },
      { label: 'ก.พ.', val: 20 }
    ],
    growthBadge: '+8% / เดือน',
    sparklinePoints: [5, 12, 20],
    monthlyRecords: [
      { period: '2026-02 (ก.พ. 69)', shortMonth: 'ก.พ.', isCurrent: true, target: 0, cumulative: 20, actual: 20, note: '', files: [] },
      { period: '2025-12 (ธ.ค. 68)', shortMonth: 'ธ.ค.', isCurrent: false, target: 0, cumulative: 5, actual: 5, note: '', files: [] },
      { period: '2026-01 (ม.ค. 69)', shortMonth: 'ม.ค.', isCurrent: false, target: 0, cumulative: 12, actual: 12, note: '', files: [] },
      { period: '2026-03 (มี.ค. 69)', shortMonth: 'มี.ค.', isCurrent: false, target: 0, cumulative: 40, actual: 40, note: '', files: [] },
      { period: '2026-04 (เม.ย. 69)', shortMonth: 'เม.ย.', isCurrent: false, target: 0, cumulative: 60, actual: 60, note: '', files: [] }
    ]
  }
];

function MiniSparkline({ points = [25, 45, 60], strokeColor = '#2563EB' }) {
  const safe = points.length >= 2 ? points : [0, points[0] || 0];
  const width = 76;
  const height = 28;
  const padX = 5;
  const padY = 5;
  const minVal = Math.min(...safe, 0);
  const maxVal = Math.max(...safe, 100);
  const range = Math.max(maxVal - minVal, 1);

  const coords = safe.map((v, i) => {
    const x = padX + (i / (safe.length - 1)) * (width - padX * 2);
    const y = height - padY - ((v - minVal) / range) * (height - padY * 2);
    return { x, y };
  });

  const pathD = coords
    .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
    .join(' ');
  const lastPt = coords[coords.length - 1];

  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} className="overflow-visible">
      <path
        d={pathD}
        fill="none"
        stroke={strokeColor}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastPt.x} cy={lastPt.y} r="3" fill={strokeColor} />
    </svg>
  );
}

export default function UserProjectsView({ onBackHome, empInfo }) {
  const sessionFileUrlsRef = useRef({});
  const fileInputRef = useRef(null);

  const [projects, setProjects] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // fallback to defaults
    }
    return DEFAULT_USER_PROJECTS;
  });

  const [activeTab, setActiveTab] = useState('all');
  // Step 2: Monthly Period Table screen
  const [updatingProjectId, setUpdatingProjectId] = useState(null);
  const [quickActualDraft, setQuickActualDraft] = useState('');

  // Step 3: Dedicated Edit Project & Upload Files screen (opened when clicking "ปัจจุบัน" or any month row)
  const [editingMonthIdx, setEditingMonthIdx] = useState(null);
  const [editForm, setEditForm] = useState({
    name: '',
    updateTitle: '',
    dept: '',
    advisor: '',
    dueLabel: '',
    status: 'in_progress',
    targetPercent: 85,
    periodTarget: 0,
    periodActual: 60,
    note: '',
    files: []
  });

  const [uploadError, setUploadError] = useState(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [detailProject, setDetailProject] = useState(null);
  const [savedBanner, setSavedBanner] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      try {
        const lightCopy = projects.map((p) => ({
          ...p,
          monthlyRecords: (p.monthlyRecords || []).map((r) => ({
            ...r,
            files: (r.files || []).map(({ dataUrl, ...meta }) => meta)
          }))
        }));
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lightCopy));
      } catch {
        // ignore storage quota errors
      }
    }
  }, [projects]);

  const counts = useMemo(() => {
    return {
      total: projects.length,
      completed: projects.filter((p) => p.status === 'completed').length,
      inProgress: projects.filter((p) => p.status === 'in_progress').length,
      wig: projects.filter((p) => Boolean(p.wigBadge)).length
    };
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (activeTab === 'completed') return projects.filter((p) => p.status === 'completed');
    if (activeTab === 'in_progress') return projects.filter((p) => p.status === 'in_progress');
    if (activeTab === 'wig') return projects.filter((p) => Boolean(p.wigBadge));
    return projects;
  }, [projects, activeTab]);

  const updatingProject = useMemo(
    () => projects.find((p) => p.id === updatingProjectId) || null,
    [projects, updatingProjectId]
  );

  // Open Screen 2 (Monthly Table)
  const handleOpenMonthlyTable = (project) => {
    const currentRow =
      project.monthlyRecords?.find((r) => r.isCurrent) || project.monthlyRecords?.[0];
    setQuickActualDraft(String(currentRow ? currentRow.actual : project.progress));
    setEditingMonthIdx(null);
    setDetailProject(null);
    setUpdatingProjectId(project.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Open Screen 3 (Dedicated Project Edit + PDF/Excel Upload Page) when clicking a month row (e.g. "ปัจจุบัน")
  const handleOpenEditMonthPage = (rowIdx) => {
    if (!updatingProject) return;
    const row = updatingProject.monthlyRecords?.[rowIdx];
    if (!row) return;

    const initialActual = row.isCurrent
      ? Math.max(0, Math.min(100, Math.round(Number(quickActualDraft) || row.actual || 0)))
      : Number(row.actual ?? 0);

    setEditForm({
      name: updatingProject.name || '',
      updateTitle: updatingProject.updateTitle || updatingProject.name || '',
      dept: updatingProject.dept || '',
      advisor: updatingProject.advisor || '',
      dueLabel: updatingProject.dueLabel || '',
      status: updatingProject.status || 'in_progress',
      targetPercent: Number(updatingProject.targetPercent ?? 85),
      description: updatingProject.description || '',
      period: row.period,
      isCurrent: Boolean(row.isCurrent),
      periodTarget: Number(row.target ?? 0),
      periodActual: initialActual,
      note: row.note || '',
      files: Array.isArray(row.files) ? [...row.files] : []
    });
    setUploadError(null);
    setEditingMonthIdx(rowIdx);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Upload PDF / Excel handler on Screen 3
  const handleFilesSelected = (fileList) => {
    if (!fileList || fileList.length === 0) return;
    setUploadError(null);

    const incoming = Array.from(fileList);
    const validFiles = [];

    for (const file of incoming) {
      const ext = getFileExt(file.name);
      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        setUploadError(
          `ไฟล์ "${file.name}" ไม่รองรับ — กรุณาอัปโหลดเฉพาะไฟล์ PDF (.pdf) หรือ Excel (.xlsx, .xls, .csv)`
        );
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setUploadError(`ไฟล์ "${file.name}" มีขนาดเกิน 15 MB`);
        continue;
      }
      validFiles.push({ file, ext });
    }

    validFiles.forEach(({ file, ext }) => {
      const reader = new FileReader();
      reader.onload = () => {
        const fileId = `FILE-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
        const dataUrl = typeof reader.result === 'string' ? reader.result : '';
        sessionFileUrlsRef.current[fileId] = dataUrl;

        const newFileObj = {
          id: fileId,
          name: file.name,
          size: file.size,
          ext,
          type: ext === 'pdf' ? 'pdf' : 'excel',
          uploadedAt: new Date().toLocaleDateString('th-TH', {
            day: 'numeric',
            month: 'short',
            year: 'numeric'
          }),
          dataUrl: file.size <= 10 * 1024 * 1024 ? dataUrl : undefined
        };

        setEditForm((prev) => ({
          ...prev,
          files: [...(prev.files || []), newFileObj]
        }));
      };
      reader.readAsDataURL(file);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemoveEditFile = (fileId) => {
    setEditForm((prev) => ({
      ...prev,
      files: (prev.files || []).filter((f) => f.id !== fileId)
    }));
  };

  const resolveFileHref = (fileObj) => {
    return fileObj?.dataUrl || sessionFileUrlsRef.current[fileObj?.id] || '';
  };

  const handleOpenOrDownloadFile = (fileObj, forceDownload = false) => {
    const href = resolveFileHref(fileObj);
    if (!href) {
      alert(`ไฟล์ "${fileObj.name}" ถูกบันทึกชื่อไว้ในระบบแล้ว`);
      return;
    }
    const link = document.createElement('a');
    link.href = href;
    if (forceDownload || fileObj.type === 'excel') {
      link.download = fileObj.name;
    } else {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Save Screen 3 (Edit Project + Monthly Period + PDF/Excel Files) -> returns to Screen 2
  const handleSaveEditMonthPage = (e) => {
    if (e) e.preventDefault();
    if (!updatingProject || editingMonthIdx === null) return;

    const cleanActual = Math.max(0, Math.min(100, Math.round(Number(editForm.periodActual) || 0)));
    const cleanPeriodTarget = Math.max(0, Math.min(100, Math.round(Number(editForm.periodTarget) || 0)));
    const cleanTargetPct = Math.max(0, Math.min(100, Math.round(Number(editForm.targetPercent) || 0)));

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== updatingProject.id) return proj;

        const updatedMonthly = (proj.monthlyRecords || []).map((r, idx) =>
          idx === editingMonthIdx
            ? {
                ...r,
                target: cleanPeriodTarget,
                actual: cleanActual,
                cumulative: cleanActual,
                note: editForm.note,
                files: editForm.files
              }
            : r
        );

        const editedRow = updatedMonthly[editingMonthIdx];
        const nextProgress = editedRow?.isCurrent ? cleanActual : proj.progress;

        const prevSteps = proj.trendSteps || [];
        const prevMonthVal = prevSteps.length >= 2 ? prevSteps[prevSteps.length - 2].val : 0;
        const diff = nextProgress - prevMonthVal;

        const updatedSteps =
          editedRow?.isCurrent && prevSteps.length > 0
            ? prevSteps.map((st, idx) =>
                idx === prevSteps.length - 1 ? { ...st, val: nextProgress } : st
              )
            : prevSteps;

        const updatedSpark =
          editedRow?.isCurrent && proj.sparklinePoints?.length > 0
            ? proj.sparklinePoints.map((pt, idx) =>
                idx === proj.sparklinePoints.length - 1 ? nextProgress : pt
              )
            : proj.sparklinePoints;

        const nextStatus =
          nextProgress >= 100 && editedRow?.isCurrent ? 'completed' : editForm.status;
        const nextStatusBadge =
          nextStatus === 'completed'
            ? 'Completed'
            : nextStatus === 'pending'
            ? 'รอดำเนินการ'
            : 'In Progress';

        return {
          ...proj,
          name: editForm.name.trim() || proj.name,
          updateTitle: editForm.updateTitle.trim() || proj.updateTitle,
          dept: editForm.dept.trim() || proj.dept,
          advisor: editForm.advisor.trim() || proj.advisor,
          dueLabel: editForm.dueLabel.trim() || proj.dueLabel,
          description: editForm.description.trim() || proj.description,
          targetPercent: cleanTargetPct,
          progress: nextProgress,
          status: nextStatus,
          statusBadge: nextStatusBadge,
          trendSteps: updatedSteps,
          sparklinePoints: updatedSpark,
          growthBadge:
            nextProgress >= 100
              ? 'สำเร็จ 100%'
              : `${diff >= 0 ? '+' : ''}${diff}% / เดือน`,
          monthlyRecords: updatedMonthly
        };
      })
    );

    if (editForm.isCurrent) {
      setQuickActualDraft(String(cleanActual));
    }

    // Notify Admin Bell + sync exact project details & uploaded files to AdminProjects
    const resolvedFiles = (Array.isArray(editForm.files) ? editForm.files : []).map((f) => ({
      ...f,
      dataUrl: resolveFileHref(f) || f.dataUrl
    }));

    adminAlertsService.pushProjectUpdateAlert({
      employeeId: empInfo?.id || 'EMP',
      employeeName: empInfo?.name || 'พนักงาน',
      department: empInfo?.department || editForm.dept || updatingProject.dept || '',
      projectCode: updatingProject.code,
      projectName: editForm.name.trim() || updatingProject.name,
      updateTitle: editForm.updateTitle.trim() || updatingProject.updateTitle || '',
      advisor: editForm.advisor.trim() || updatingProject.advisor || '',
      dept: editForm.dept.trim() || updatingProject.dept || '',
      dueLabel: editForm.dueLabel.trim() || updatingProject.dueLabel || '',
      status:
        (editForm.isCurrent ? cleanActual : updatingProject.progress) >= 100
          ? 'completed'
          : editForm.status || updatingProject.status,
      description: editForm.description?.trim() || updatingProject.description || '',
      targetPercent: cleanTargetPct,
      periodTarget: cleanPeriodTarget,
      prevProgress: updatingProject.progress,
      newProgress: editForm.isCurrent ? cleanActual : updatingProject.progress,
      period: editForm.period || '',
      note: editForm.note || '',
      files: resolvedFiles,
      filesCount: resolvedFiles.length,
      updateType: 'detail'
    });

    setSavedBanner(
      `บันทึกการแก้ไขโครงงานและไฟล์แนบของงวด "${editForm.period}" เรียบร้อยแล้ว`
    );
    setEditingMonthIdx(null);
    setTimeout(() => setSavedBanner(null), 4500);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Save quick Actual input from Screen 2 ("Continue" button) -> returns to Screen 1
  const handleSaveScreen2Continue = (e) => {
    if (e) e.preventDefault();
    if (!updatingProject) return;

    const clamped = Math.max(0, Math.min(100, Math.round(Number(quickActualDraft) || 0)));

    setProjects((prev) =>
      prev.map((proj) => {
        if (proj.id !== updatingProject.id) return proj;

        const updatedMonthly = (proj.monthlyRecords || []).map((row) =>
          row.isCurrent ? { ...row, actual: clamped, cumulative: clamped } : row
        );

        const prevSteps = proj.trendSteps || [];
        const prevMonthVal = prevSteps.length >= 2 ? prevSteps[prevSteps.length - 2].val : 0;
        const diff = clamped - prevMonthVal;

        const updatedSteps =
          prevSteps.length > 0
            ? prevSteps.map((st, idx) =>
                idx === prevSteps.length - 1 ? { ...st, val: clamped } : st
              )
            : [{ label: 'ก.พ.', val: clamped }];

        const updatedSpark =
          proj.sparklinePoints?.length > 0
            ? proj.sparklinePoints.map((pt, idx) =>
                idx === proj.sparklinePoints.length - 1 ? clamped : pt
              )
            : [clamped];

        const nextStatus =
          clamped >= 100
            ? 'completed'
            : proj.status === 'completed'
            ? 'in_progress'
            : proj.status;
        const nextStatusBadge =
          nextStatus === 'completed'
            ? 'Completed'
            : nextStatus === 'pending'
            ? 'รอดำเนินการ'
            : 'In Progress';

        return {
          ...proj,
          progress: clamped,
          status: nextStatus,
          statusBadge: nextStatusBadge,
          trendSteps: updatedSteps,
          sparklinePoints: updatedSpark,
          growthBadge:
            clamped >= 100
              ? 'สำเร็จ 100%'
              : `${diff >= 0 ? '+' : ''}${diff}% / เดือน`,
          monthlyRecords: updatedMonthly
        };
      })
    );

    // Notify Admin Bell + sync exact project progress & existing files to AdminProjects
    const currentMonthRow = (updatingProject.monthlyRecords || []).find((r) => r.isCurrent);
    const existingFiles = (updatingProject.monthlyRecords || [])
      .flatMap((r) => r.files || [])
      .map((f) => ({ ...f, dataUrl: resolveFileHref(f) || f.dataUrl }));

    adminAlertsService.pushProjectUpdateAlert({
      employeeId: empInfo?.id || 'EMP',
      employeeName: empInfo?.name || 'พนักงาน',
      department: empInfo?.department || updatingProject.dept || '',
      projectCode: updatingProject.code,
      projectName: updatingProject.name,
      updateTitle: updatingProject.updateTitle || '',
      advisor: updatingProject.advisor || '',
      dept: updatingProject.dept || '',
      dueLabel: updatingProject.dueLabel || '',
      status: clamped >= 100 ? 'completed' : updatingProject.status,
      description: updatingProject.description || '',
      targetPercent: updatingProject.targetPercent || 85,
      periodTarget: currentMonthRow?.target || updatingProject.targetPercent || 85,
      prevProgress: updatingProject.progress,
      newProgress: clamped,
      period: currentMonthRow?.period || '',
      note: currentMonthRow?.note || '',
      files: existingFiles,
      filesCount: existingFiles.length,
      updateType: 'progress'
    });

    setSavedBanner(`อัปเดตความคืบหน้าโครงการ "${updatingProject.code}" (${clamped}%) เรียบร้อยแล้ว`);
    setUpdatingProjectId(null);
    setTimeout(() => setSavedBanner(null), 4000);
  };

  // ===========================================================================
  // SCREEN 3: DEDICATED EDIT PROJECT & UPLOAD PDF/EXCEL PAGE
  // (หน้าแก้ไขโครงงานและอัปเดตไฟล์ — เปิดเมื่อคลิกแถว "ปัจจุบัน" หรือแถวเดือนในตาราง)
  // ===========================================================================
  if (updatingProject && editingMonthIdx !== null) {
    const liveActual = Math.max(0, Math.min(100, Math.round(Number(editForm.periodActual) || 0)));

    return (
      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 font-thai">
        <form onSubmit={handleSaveEditMonthPage} className="space-y-5">
          {/* Top Page Card */}
          <div className="bg-white rounded-[24px] border border-[#E5ECF6] shadow-[0_4px_20px_rgba(15,23,42,0.04)] overflow-hidden">
            {/* Royal Blue Header Banner */}
            <div className="bg-gradient-to-r from-[#163A96] to-[#1E47B3] text-white px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-0.5 rounded-md bg-white/15 font-mono text-[17px] font-bold">
                    {updatingProject.code}
                  </span>
                  <span className="px-3 py-0.5 rounded-full bg-sky-400/25 border border-sky-300/40 text-sky-100 text-[17px] font-bold">
                    งวดเดือน: {editForm.period}
                  </span>
                  {editForm.isCurrent && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/25 border border-emerald-300/40 text-emerald-100 text-[15px] font-bold">
                      ปัจจุบัน
                    </span>
                  )}
                </div>
                <h1 className="text-[24px] sm:text-[28px] font-bold leading-snug">
                  แก้ไขโครงงานและอัปเดตไฟล์เอกสารประจำงวด
                </h1>
              </div>

              <button
                type="button"
                onClick={() => setEditingMonthIdx(null)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/12 hover:bg-white/20 border border-white/20 text-white font-bold text-[20px] transition-colors cursor-pointer self-start sm:self-auto shrink-0"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>กลับหน้าตารางรายเดือน</span>
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-6">
              {/* SECTION 1: แก้ไขข้อมูลโครงงาน */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-[#EEF2F7]">
                  <Edit3 className="w-4.5 h-4.5 text-[#2563EB]" />
                  <h2 className="text-[22px] font-bold text-[#0F172A]">
                    1. ข้อมูลรายละเอียดโครงงาน
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="md:col-span-2 space-y-1.5">
                    <label className="block text-[20px] font-bold text-[#334155]">
                      ชื่อโครงงาน <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={editForm.name}
                      onChange={(e) => setEditForm((p) => ({ ...p, name: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="block text-[20px] font-bold text-[#334155]">
                      หัวข้อการติดตามความก้าวหน้ารายเดือน
                    </label>
                    <input
                      type="text"
                      value={editForm.updateTitle}
                      onChange={(e) => setEditForm((p) => ({ ...p, updateTitle: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[20px] font-bold text-[#334155]">
                      ที่ปรึกษาโครงการ
                    </label>
                    <input
                      type="text"
                      value={editForm.advisor}
                      onChange={(e) => setEditForm((p) => ({ ...p, advisor: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[20px] font-bold text-[#334155]">
                      หน่วยงานรับผิดชอบ
                    </label>
                    <input
                      type="text"
                      value={editForm.dept}
                      onChange={(e) => setEditForm((p) => ({ ...p, dept: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[20px] font-bold text-[#334155]">
                      กำหนดส่งมอบ
                    </label>
                    <input
                      type="text"
                      value={editForm.dueLabel}
                      onChange={(e) => setEditForm((p) => ({ ...p, dueLabel: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[20px] font-bold text-[#334155]">
                      สถานะโครงงาน
                    </label>
                    <select
                      value={editForm.status}
                      onChange={(e) => setEditForm((p) => ({ ...p, status: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] font-semibold text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15 cursor-pointer"
                    >
                      <option value="in_progress">กำลังดำเนินการ (In Progress)</option>
                      <option value="pending">รอดำเนินการ (Pending)</option>
                      <option value="completed">เสร็จสมบูรณ์ (Completed)</option>
                    </select>
                  </div>

                  <div className="md:col-span-2 space-y-1.5">
                    <label className="block text-[20px] font-bold text-[#334155]">
                      รายละเอียดโครงงาน
                    </label>
                    <textarea
                      rows={3}
                      value={editForm.description}
                      onChange={(e) => setEditForm((p) => ({ ...p, description: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#F8FAFC] focus:bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-500/15 leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 2: ผลการดำเนินงานประจำงวดเดือน */}
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#EEF2F7]">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4.5 h-4.5 text-[#2563EB]" />
                    <h2 className="text-[22px] font-bold text-[#0F172A]">
                      2. บันทึกตัวเลขความก้าวหน้า ({editForm.period})
                    </h2>
                  </div>
                  <span className="text-[20px] font-bold text-[#1D4ED8]">
                    ยอดสะสมสุทธิ = {liveActual}%
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#F8FAFF] border border-[#DBEAFE] rounded-2xl p-4.5">
                  <div className="space-y-1.5">
                    <label className="block text-[17px] font-bold text-[#334155]">
                      เป้าหมายรวมโครงการ (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={editForm.targetPercent}
                      onChange={(e) => setEditForm((p) => ({ ...p, targetPercent: e.target.value }))}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#CBD5E1] focus:border-[#2563EB] font-bold text-[20px] text-[#0F172A] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[17px] font-bold text-[#334155]">
                      เป้าหมายประจำเดือนนี้
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={editForm.periodTarget}
                      onChange={(e) => setEditForm((p) => ({ ...p, periodTarget: e.target.value }))}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border border-[#CBD5E1] focus:border-[#2563EB] font-bold text-[20px] text-[#0F172A] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="block text-[17px] font-bold text-[#1D4ED8]">
                      ACTUAL ผลลัพธ์จริง (%)
                    </label>
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={editForm.periodActual}
                      onChange={(e) => setEditForm((p) => ({ ...p, periodActual: e.target.value }))}
                      className="w-full h-11 px-3.5 rounded-xl bg-white border-2 border-[#2563EB] font-black text-[22px] text-[#1D4ED8] focus:outline-none focus:ring-4 focus:ring-blue-500/15"
                    />
                  </div>

                  <div className="sm:col-span-3 space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-[17px] font-semibold text-[#475569]">
                      <span>แถบความคืบหน้าประจำงวด</span>
                      <span className="font-bold text-[#1D4ED8]">{liveActual}%</span>
                    </div>
                    <div className="w-full h-2.5 rounded-full bg-[#DBEAFE] overflow-hidden">
                      <div
                        className="h-full bg-[#2563EB] rounded-full transition-all duration-300"
                        style={{ width: `${liveActual}%` }}
                      />
                    </div>
                  </div>

                  <div className="sm:col-span-3 space-y-1.5 pt-1">
                    <label className="block text-[17px] font-bold text-[#334155]">
                      สรุปผลการดำเนินงาน / หมายเหตุประจำเดือน
                    </label>
                    <input
                      type="text"
                      value={editForm.note}
                      onChange={(e) => setEditForm((p) => ({ ...p, note: e.target.value }))}
                      placeholder="ระบุรายละเอียดความก้าวหน้า ปัญหาอุปสรรค หรือสิ่งที่ส่งมอบในงวดนี้..."
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#CBD5E1] focus:border-[#2563EB] text-[20px] text-[#0F172A] focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 3: อัปโหลดไฟล์เอกสารโครงงาน (PDF & Excel) */}
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-[#EEF2F7]">
                  <div className="flex items-center gap-2">
                    <FolderOpen className="w-4.5 h-4.5 text-[#2563EB]" />
                    <h2 className="text-[22px] font-bold text-[#0F172A]">
                      3. อัปโหลดไฟล์เอกสารโครงงาน (รองรับ PDF และ Excel)
                    </h2>
                  </div>
                  <span className="text-[17px] text-[#64748B]">
                    รองรับไฟล์ <strong className="text-rose-600">.pdf</strong> และ{' '}
                    <strong className="text-emerald-700">.xlsx, .xls, .csv</strong> (ไม่เกิน 15 MB)
                  </span>
                </div>

                {uploadError && (
                  <div className="px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[20px] font-semibold flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                      <span>{uploadError}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setUploadError(null)}
                      className="text-rose-500 hover:text-rose-800 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Drag & Drop Upload Box */}
                <div
                  onDragOver={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(true);
                  }}
                  onDragLeave={() => setIsDraggingFile(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setIsDraggingFile(false);
                    handleFilesSelected(e.dataTransfer.files);
                  }}
                  onClick={() => fileInputRef.current?.click()}
                  className={`rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer ${
                    isDraggingFile
                      ? 'border-[#2563EB] bg-[#EFF6FF]'
                      : 'border-[#CBD5E1] hover:border-[#2563EB] bg-[#FAFBFD] hover:bg-[#F4F8FF]'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".pdf,.xlsx,.xls,.csv,application/pdf,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel,text/csv"
                    onChange={(e) => handleFilesSelected(e.target.files)}
                    className="hidden"
                  />

                  <div className="flex flex-col items-center justify-center gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-11 h-11 rounded-xl bg-rose-50 border border-rose-200 text-rose-600 flex items-center justify-center shadow-2xs">
                        <FileText className="w-5.5 h-5.5" />
                      </div>
                      <div className="w-11 h-11 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shadow-2xs">
                        <FileSpreadsheet className="w-5.5 h-5.5" />
                      </div>
                    </div>

                    <div className="text-[20px] font-bold text-[#0F172A] mt-1">
                      คลิกเพื่อเลือกไฟล์ หรือลากไฟล์มาวางที่นี่เพื่ออัปเดตเอกสาร
                    </div>
                    <div className="text-[17px] text-[#64748B]">
                      แนบรายงานสรุปผลโครงงาน <span className="font-bold text-rose-600">PDF (.pdf)</span> หรือตารางเก็บข้อมูล{' '}
                      <span className="font-bold text-emerald-700">Excel (.xlsx, .xls, .csv)</span>
                    </div>
                    <span className="mt-1.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D63EB] text-white font-bold text-[20px] shadow-xs">
                      <Upload className="w-4 h-4" />
                      <span>เลือกไฟล์ PDF / Excel</span>
                    </span>
                  </div>
                </div>

                {/* Uploaded Files List */}
                {editForm.files && editForm.files.length > 0 && (
                  <div className="space-y-2.5 pt-1">
                    <div className="text-[20px] font-bold text-[#334155]">
                      ไฟล์ที่แนบแล้วในงวดนี้ ({editForm.files.length} ไฟล์)
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {editForm.files.map((f) => {
                        const isPdf = f.type === 'pdf';
                        return (
                          <div
                            key={f.id}
                            className="bg-white rounded-xl border border-[#E2E8F0] px-4 py-3 flex items-center justify-between gap-3 shadow-2xs"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <div
                                className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border ${
                                  isPdf
                                    ? 'bg-rose-50 border-rose-200 text-rose-600'
                                    : 'bg-emerald-50 border-emerald-200 text-emerald-600'
                                }`}
                              >
                                {isPdf ? (
                                  <FileText className="w-5 h-5" />
                                ) : (
                                  <FileSpreadsheet className="w-5 h-5" />
                                )}
                              </div>
                              <div className="min-w-0">
                                <div className="font-bold text-[#0F172A] text-[20px] truncate">
                                  {f.name}
                                </div>
                                <div className="flex items-center gap-1.5 text-[15px] text-[#64748B] mt-0.5">
                                  <span
                                    className={`px-1.5 py-0 rounded font-bold uppercase text-[15px] ${
                                      isPdf
                                        ? 'bg-rose-100 text-rose-700'
                                        : 'bg-emerald-100 text-emerald-700'
                                    }`}
                                  >
                                    {f.ext}
                                  </span>
                                  <span>• {formatBytes(f.size)}</span>
                                  <span>• {f.uploadedAt}</span>
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center gap-1 shrink-0">
                              {isPdf && (
                                <button
                                  type="button"
                                  onClick={() => handleOpenOrDownloadFile(f, false)}
                                  title="เปิดดูไฟล์ PDF"
                                  className="p-2 rounded-lg hover:bg-blue-50 text-[#2563EB] transition-colors cursor-pointer"
                                >
                                  <ExternalLink className="w-4 h-4" />
                                </button>
                              )}
                              <button
                                type="button"
                                onClick={() => handleOpenOrDownloadFile(f, true)}
                                title="ดาวน์โหลดไฟล์"
                                className="p-2 rounded-lg hover:bg-emerald-50 text-emerald-700 transition-colors cursor-pointer"
                              >
                                <Download className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRemoveEditFile(f.id)}
                                title="ลบไฟล์แนบ"
                                className="p-2 rounded-lg hover:bg-rose-50 text-rose-600 transition-colors cursor-pointer"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Bar: Cancel / Back + Save Changes */}
          <div className="flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => setEditingMonthIdx(null)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] text-[#334155] font-bold text-[20px] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4.5 h-4.5" />
              <span>ย้อนกลับ</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-[20px] shadow-[0_6px_18px_rgba(6,95,70,0.25)] transition-all cursor-pointer active:scale-[0.98]"
            >
              <Save className="w-4.5 h-4.5" />
              <span>บันทึกการแก้ไขและอัปเดตไฟล์</span>
            </button>
          </div>
        </form>
      </main>
    );
  }

  // ===========================================================================
  // SCREEN 2: MONTHLY PROJECT UPDATE TABLE (ตรงตามภาพที่ 2 — คลิกแถว "ปัจจุบัน" เพื่อเข้าหน้าแก้ไขโครงงานและอัปโหลดไฟล์)
  // ===========================================================================
  if (updatingProject) {
    const liveVal = Math.max(0, Math.min(100, Math.round(Number(quickActualDraft) || 0)));

    return (
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-6 py-6 space-y-5 font-thai">
        {savedBanner && (
          <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center justify-between gap-3 shadow-2xs animate-in fade-in duration-150">
            <div className="flex items-center gap-2 font-bold text-[20px]">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>{savedBanner}</span>
            </div>
            <button
              type="button"
              onClick={() => setSavedBanner(null)}
              className="text-emerald-600 hover:text-emerald-900 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <form onSubmit={handleSaveScreen2Continue} className="space-y-5">
          {/* Main Rounded White Update Card */}
          <div className="bg-white rounded-[24px] border border-[#E5ECF6] p-5 sm:p-7 shadow-[0_4px_20px_rgba(15,23,42,0.04)] space-y-5">
            {/* Top Header Row */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-12 h-12 rounded-2xl bg-[#EFF6FF] border border-[#DBEAFE] text-[#2563EB] flex items-center justify-center shrink-0">
                  <TrendingUp className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-[24px] sm:text-[28px] font-bold text-[#0F172A] leading-tight">
                    อัปเดตข้อมูลโครงการประจำเดือน
                  </h1>
                  <p className="text-[20px] text-[#64748B] font-normal mt-0.5">
                    คลิกที่แถวงวดเดือน (เช่น ปัจจุบัน) เพื่อเข้าสู่หน้าแก้ไขโครงงานและอัปโหลดไฟล์ PDF / Excel
                  </p>
                </div>
              </div>

              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-[20px] font-bold self-start sm:self-auto shrink-0">
                <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                <span>รอบการประเมิน: 2568 - 2569</span>
              </div>
            </div>

            {/* Inner Monthly Table Card */}
            <div className="rounded-2xl border border-[#E2E8F0] overflow-hidden bg-white">
              {/* Royal Navy Table Banner */}
              <div className="bg-gradient-to-r from-[#163A96] to-[#1E47B3] text-white px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <CheckSquare className="w-5 h-5 text-sky-200 shrink-0" />
                  <span className="text-[20px] sm:text-[22px] font-bold leading-snug">
                    อัปเดตข้อมูลโครงการประจำเดือน ({updatingProject.updateTitle || updatingProject.name})
                  </span>
                </div>
                <span className="text-[20px] text-sky-100 font-semibold shrink-0">
                  กรอกข้อมูลตามเดือน
                </span>
              </div>

              {/* Monthly Period Table — Click row (e.g. "ปัจจุบัน") to open Screen 3 */}
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-white border-b border-[#E5ECF6] text-[#334155] font-bold text-[20px]">
                      <th className="py-3.5 px-6 w-[32%]">เดือน (PERIOD)</th>
                      <th className="py-3.5 px-4 text-center w-[20%]">เป้าหมาย</th>
                      <th className="py-3.5 px-4 text-center w-[20%]">ยอดสะสม</th>
                      <th className="py-3.5 px-6 text-right w-[28%]">ACTUAL (ผลลัพธ์จริง)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F1F5F9] text-[20px]">
                    {(updatingProject.monthlyRecords || []).map((row, idx) => {
                      const fileCount = row.files?.length || 0;

                      if (row.isCurrent) {
                        return (
                          <tr
                            key={idx}
                            onClick={() => handleOpenEditMonthPage(idx)}
                            title="คลิกเพื่อเข้าสู่หน้าแก้ไขโครงงานและอัปโหลดไฟล์ PDF / Excel"
                            className="bg-[#F8FAFF] hover:bg-[#EDF4FF] border-b border-[#DBEAFE] transition-colors cursor-pointer group"
                          >
                            <td className="py-4.5 px-6">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="font-bold text-[#1D4ED8] text-[20px] group-hover:underline">
                                  {row.period}
                                </span>
                                <span className="px-2.5 py-0.5 rounded-full bg-[#DBEAFE] text-[#1D4ED8] text-[15px] font-bold">
                                  ปัจจุบัน
                                </span>
                                {fileCount > 0 && (
                                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[15px] font-bold">
                                    <Paperclip className="w-3 h-3" />
                                    <span>{fileCount} ไฟล์</span>
                                  </span>
                                )}
                                <span className="inline-flex items-center gap-0.5 text-[15px] font-semibold text-[#2563EB] opacity-80 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all">
                                  <Edit3 className="w-3.5 h-3.5 mr-0.5" />
                                  <span>แก้ไข / แนบไฟล์</span>
                                  <ChevronRight className="w-3.5 h-3.5" />
                                </span>
                              </div>
                            </td>
                            <td className="py-4.5 px-4 text-center font-bold text-[#0F172A] font-mono text-[20px]">
                              เป้าหมาย = {row.target}
                            </td>
                            <td className="py-4.5 px-4 text-center font-bold text-[#1D4ED8] font-mono text-[20px]">
                              ยอดสะสม = {liveVal}
                            </td>
                            <td className="py-4.5 px-6">
                              <div className="flex items-center justify-end gap-3">
                                <span className="font-bold text-[#1D4ED8] font-mono text-[20px]">
                                  Actual =
                                </span>
                                <input
                                  type="number"
                                  min={0}
                                  max={100}
                                  value={quickActualDraft}
                                  onClick={(e) => e.stopPropagation()}
                                  onChange={(e) => setQuickActualDraft(e.target.value)}
                                  className="w-28 h-11 rounded-xl border-2 border-[#2563EB] bg-white text-center font-bold text-[20px] text-[#0F172A] focus:outline-none focus:ring-4 focus:ring-blue-500/15 shadow-2xs"
                                />
                              </div>
                            </td>
                          </tr>
                        );
                      }

                      return (
                        <tr
                          key={idx}
                          onClick={() => handleOpenEditMonthPage(idx)}
                          title="คลิกเพื่อแก้ไขโครงงานและอัปโหลดไฟล์ของเดือนนี้"
                          className="bg-white hover:bg-[#F8FAFF] transition-colors cursor-pointer group"
                        >
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-medium text-[#94A3B8] group-hover:text-[#1D4ED8] text-[20px] transition-colors">
                                {row.period}
                              </span>
                              {fileCount > 0 && (
                                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[15px] font-bold">
                                  <Paperclip className="w-3 h-3" />
                                  <span>{fileCount} ไฟล์</span>
                                </span>
                              )}
                              <span className="opacity-0 group-hover:opacity-100 inline-flex items-center text-[15px] font-semibold text-[#2563EB] transition-opacity">
                                แก้ไข / แนบไฟล์ →
                              </span>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-center font-medium text-[#94A3B8] font-mono text-[20px]">
                            เป้าหมาย = {row.target}
                          </td>
                          <td className="py-4 px-4 text-center font-medium text-[#94A3B8] font-mono text-[20px]">
                            ยอดสะสม = {row.cumulative}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex items-center justify-end gap-3">
                              <span className="font-medium text-[#94A3B8] font-mono text-[20px]">
                                Actual =
                              </span>
                              <div className="w-28 h-10 rounded-xl bg-[#F1F5F9] group-hover:bg-white group-hover:border-[#93C5FD] border border-[#E2E8F0] flex items-center justify-center font-semibold text-[20px] text-[#94A3B8] group-hover:text-[#1D4ED8] select-none transition-colors">
                                {row.actual}
                              </div>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Bottom Bar: Go Back (Left) + Blue Continue Button (Right) */}
          <div className="flex items-center justify-between gap-4 pt-1">
            <button
              type="button"
              onClick={() => setUpdatingProjectId(null)}
              className="inline-flex items-center gap-2 px-3 py-2 text-[#334155] hover:text-[#0F172A] font-bold text-[20px] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4.5 h-4.5" />
              <span>ย้อนกลับ (Go Back)</span>
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#1D63EB] hover:bg-[#1550C4] text-white font-bold text-[20px] shadow-[0_6px_18px_rgba(29,99,235,0.28)] transition-all cursor-pointer active:scale-[0.98]"
            >
              <Save className="w-4.5 h-4.5" />
              <span>Continue</span>
            </button>
          </div>
        </form>
      </main>
    );
  }

  // ===========================================================================
  // SCREEN 1: MAIN PROJECTS & WIG LIST VIEW (ตรงตามภาพที่ 1)
  // ===========================================================================
  return (
    <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 space-y-4 font-thai">
      {savedBanner && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-xl flex items-center justify-between gap-3 shadow-2xs animate-in fade-in duration-150">
          <div className="flex items-center gap-2 font-bold text-[20px]">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{savedBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setSavedBanner(null)}
            className="text-emerald-600 hover:text-emerald-900 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* 1. Top Filter Tabs Bar Card */}
      <div className="bg-white rounded-2xl border border-[#E5ECF6] px-4 py-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)] flex flex-wrap items-center gap-3">
        {onBackHome && (
          <button
            type="button"
            onClick={onBackHome}
            title="กลับหน้าหลัก"
            aria-label="กลับหน้าหลัก"
            className="w-10 h-10 shrink-0 rounded-xl bg-white hover:bg-[#EFF6FF] border border-[#D6E7FF] hover:border-[#93C5FD] text-[#334155] hover:text-[#1D74E8] flex items-center justify-center shadow-xs transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5.5 h-5.5 stroke-[2.2]" />
          </button>
        )}
        <div className="flex flex-wrap items-center gap-2">
          {[
            { key: 'all', label: `Total Projects (${counts.total})` },
            { key: 'completed', label: `Completed (${counts.completed})` },
            { key: 'in_progress', label: `In Progress (${counts.inProgress})` },
            { key: 'wig', label: 'เป้าหมาย WIG เดือนนี้ (85% Target)' }
          ].map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-4 py-2 rounded-xl text-[20px] transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#E7F8EE] text-[#15803D] font-bold shadow-2xs'
                    : 'bg-transparent hover:bg-[#F8FAFC] text-[#475569] font-semibold'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 2. Horizontal Project Cards Stack */}
      <div className="space-y-3.5">
        {filteredProjects.map((p) => {
          const isCompleted = p.status === 'completed';
          const isPending = p.status === 'pending';
          const totalFilesCount = (p.monthlyRecords || []).reduce(
            (sum, r) => sum + (r.files?.length || 0),
            0
          );

          const statusPillClass = isCompleted
            ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
            : isPending
            ? 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]'
            : 'bg-[#EFF6FF] text-[#2563EB] border-[#BFDBFE]';

          const targetPillClass =
            p.wigType === 'primary'
              ? 'bg-[#ECFDF5] text-[#15803D] border-[#BBF7D0]'
              : p.wigType === 'secondary' || isPending
              ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A]'
              : isCompleted
              ? 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
              : 'bg-[#EFF6FF] text-[#1E40AF] border-[#BFDBFE]';

          const accentColor = isCompleted
            ? '#15803D'
            : isPending
            ? '#D97706'
            : '#2563EB';

          const progressTextClass = isCompleted
            ? 'text-[#15803D]'
            : isPending
            ? 'text-[#D97706]'
            : 'text-[#2563EB]';

          const progressBarClass = isCompleted
            ? 'bg-[#15803D]'
            : isPending
            ? 'bg-[#F59E0B]'
            : 'bg-[#2563EB]';

          const latestTrendClass = isCompleted
            ? 'bg-[#ECFDF5] text-[#15803D] border-[#BBF7D0] font-bold'
            : isPending
            ? 'bg-[#FFFBEB] text-[#B45309] border-[#FDE68A] font-bold'
            : 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE] font-bold';

          const growthPillClass = isCompleted
            ? 'bg-[#ECFDF5] text-[#15803D]'
            : isPending
            ? 'bg-[#FFFBEB] text-[#B45309]'
            : p.wigBadge
            ? 'bg-[#ECFDF5] text-[#15803D]'
            : 'bg-[#EFF6FF] text-[#2563EB]';

          return (
            <div
              key={p.id}
              className="bg-white rounded-2xl border border-[#E5ECF6] hover:border-[#CBD5E1] px-5 py-4.5 shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)] transition-all"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                {/* LEFT SIDE */}
                <div className="space-y-2 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-md bg-[#F8FAFC] border border-[#E2E8F0] text-[#475569] font-mono font-bold text-[15px]">
                      {p.code}
                    </span>

                    <span className={`px-2.5 py-0.5 rounded-full border text-[15px] font-bold ${statusPillClass}`}>
                      {p.statusBadge}
                    </span>

                    {p.wigBadge && (
                      <span
                        className={`px-2.5 py-0.5 rounded-full border text-[15px] font-bold ${
                          p.wigType === 'primary'
                            ? 'bg-[#DCFCE7] text-[#15803D] border-[#BBF7D0]'
                            : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A]'
                        }`}
                      >
                        {p.wigBadge}
                      </span>
                    )}

                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border text-[15px] font-bold ${targetPillClass}`}>
                      <Flag className="w-3 h-3" />
                      <span>เป้าหมาย: {p.targetPercent}%</span>
                    </span>

                    {totalFilesCount > 0 && (
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-700 text-[15px] font-bold">
                        <Paperclip className="w-3 h-3" />
                        <span>แนบแล้ว {totalFilesCount} ไฟล์</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-[22px] sm:text-[24px] font-bold text-[#0F172A] leading-snug">
                    {p.name}
                  </h3>

                  <div className="text-[20px] text-[#64748B] font-normal">
                    ที่ปรึกษา: {p.advisor} <span className="mx-1.5 text-slate-300">|</span> {p.dueLabel}
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-1.5 text-[17px]">
                    <span className="inline-flex items-center gap-1 text-[#64748B] font-medium mr-1">
                      <TrendingUp className="w-3.5 h-3.5 text-[#64748B]" />
                      <span>แนวโน้มรายเดือน:</span>
                    </span>

                    {(p.trendSteps || []).map((step, idx) => {
                      const isLast = idx === p.trendSteps.length - 1;
                      return (
                        <React.Fragment key={idx}>
                          <span
                            className={`px-2 py-0.5 rounded-md border ${
                              isLast
                                ? latestTrendClass
                                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] font-medium'
                            }`}
                          >
                            {step.label} ({step.val}%)
                          </span>
                          {!isLast && <span className="text-slate-300 text-[15px]">→</span>}
                        </React.Fragment>
                      );
                    })}

                    {p.growthBadge && (
                      <span className={`ml-1 px-2.5 py-0.5 rounded-md font-bold text-[15px] ${growthPillClass}`}>
                        {p.growthBadge}
                      </span>
                    )}
                  </div>
                </div>

                {/* RIGHT SIDE */}
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-5 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#F1F5F9] shrink-0">
                  <div className="flex flex-col items-center">
                    <span className="text-[15px] text-[#94A3B8] font-medium mb-1">
                      เส้นแนวโน้ม
                    </span>
                    <MiniSparkline points={p.sparklinePoints} strokeColor={accentColor} />
                  </div>

                  <div className="w-32 sm:w-36 flex flex-col items-end">
                    <span className="text-[15px] text-[#94A3B8] font-medium">
                      ความคืบหน้าจริง
                    </span>
                    <span className={`text-[28px] font-black leading-tight ${progressTextClass}`}>
                      {p.progress}%
                    </span>
                    <div className="w-full h-2 rounded-full bg-[#E2E8F0] overflow-hidden mt-1">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${progressBarClass}`}
                        style={{ width: `${p.progress}%` }}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setDetailProject(p)}
                      className="px-4 py-2 rounded-xl bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1] text-[#1E293B] font-bold text-[20px] transition-colors cursor-pointer shadow-2xs"
                    >
                      ดูรายละเอียด
                    </button>

                    {Number(p.progress) < 100 && (
                      <button
                        type="button"
                        onClick={() => handleOpenMonthlyTable(p)}
                        className="px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-[20px] transition-colors cursor-pointer shadow-xs"
                      >
                        อัปเดตโครงการ
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* =====================================================================
          PROJECT DETAIL MODAL
          ===================================================================== */}
      {detailProject && (() => {
        const allAttachedFiles = (detailProject.monthlyRecords || []).flatMap((r) =>
          (r.files || []).map((f) => ({ ...f, period: r.period }))
        );

        return (
          <div
            className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
            onClick={() => setDetailProject(null)}
          >
            <div
              className="bg-white rounded-2xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-[#E2E8F0] overflow-hidden animate-in zoom-in-95 duration-150"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#163A96] text-white px-5 py-4 flex items-start justify-between gap-3 shrink-0">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="px-2 py-0.5 rounded bg-white/15 font-mono text-[15px] font-bold">
                      {detailProject.code}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-white/15 text-[15px] font-bold">
                      {detailProject.statusBadge}
                    </span>
                    {detailProject.wigBadge && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-400/25 text-emerald-100 text-[15px] font-bold">
                        {detailProject.wigBadge}
                      </span>
                    )}
                  </div>
                  <h3 className="text-[22px] font-bold leading-snug">
                    {detailProject.name}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setDetailProject(null)}
                  className="p-1 rounded-lg hover:bg-white/15 text-white/80 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-5 space-y-4 overflow-y-auto text-[20px]">
                <p className="text-[#334155] leading-relaxed bg-[#F8FAFC] p-3.5 rounded-xl border border-[#E2E8F0]">
                  {detailProject.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl border border-[#E2E8F0] flex items-start gap-2.5">
                    <User className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-[#64748B]">ที่ปรึกษาโครงการ</div>
                      <div className="font-bold text-[#0F172A]">{detailProject.advisor}</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-[#E2E8F0] flex items-start gap-2.5">
                    <Building2 className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-[#64748B]">หน่วยงานรับผิดชอบ</div>
                      <div className="font-bold text-[#0F172A]">{detailProject.dept}</div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-[#E2E8F0] flex items-start gap-2.5">
                    <Flag className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-[#64748B]">เป้าหมาย / ความคืบหน้าจริง</div>
                      <div className="font-bold text-[#0F172A]">
                        เป้าหมาย {detailProject.targetPercent}% • ทำได้จริง {detailProject.progress}%
                      </div>
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-[#E2E8F0] flex items-start gap-2.5">
                    <Calendar className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[17px] text-[#64748B]">กำหนดการ</div>
                      <div className="font-bold text-[#0F172A]">{detailProject.dueLabel}</div>
                    </div>
                  </div>
                </div>

                {allAttachedFiles.length > 0 && (
                  <div className="space-y-2 pt-1">
                    <div className="text-[17px] font-bold text-[#334155] flex items-center gap-1.5">
                      <Paperclip className="w-4 h-4 text-[#2563EB]" />
                      <span>เอกสารแนบโครงการ ({allAttachedFiles.length} ไฟล์)</span>
                    </div>
                    <div className="space-y-2">
                      {allAttachedFiles.map((f) => (
                        <div
                          key={f.id}
                          className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-2 text-[17px]"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {f.type === 'pdf' ? (
                              <FileText className="w-4.5 h-4.5 text-rose-600 shrink-0" />
                            ) : (
                              <FileSpreadsheet className="w-4.5 h-4.5 text-emerald-600 shrink-0" />
                            )}
                            <div className="min-w-0">
                              <div className="font-bold text-[#0F172A] truncate">{f.name}</div>
                              <div className="text-[15px] text-[#64748B]">
                                เดือน {f.period} • {formatBytes(f.size)}
                              </div>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() => handleOpenOrDownloadFile(f, true)}
                            className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] hover:bg-[#EFF6FF] text-[#1D4ED8] font-bold text-[15px] cursor-pointer shrink-0"
                          >
                            ดาวน์โหลด
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {empInfo && (
                  <div className="text-[17px] text-[#64748B] flex items-center justify-between pt-1">
                    <span>ผู้รับผิดชอบร่วม: {empInfo.name} ({empInfo.id})</span>
                    <span className="font-semibold text-[#1D4ED8]">{detailProject.growthBadge}</span>
                  </div>
                )}
              </div>

              <div className="px-5 py-3.5 bg-[#F8FAFC] border-t border-[#E2E8F0] flex items-center justify-between gap-3 shrink-0">
                {Number(detailProject.progress) < 100 ? (
                  <button
                    type="button"
                    onClick={() => handleOpenMonthlyTable(detailProject)}
                    className="px-4 py-2 rounded-xl bg-[#065F46] hover:bg-[#047857] text-white font-bold text-[20px] transition-colors cursor-pointer"
                  >
                    อัปเดตโครงการรายเดือน
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-emerald-700 font-bold text-[20px]">
                    <CheckCircle2 className="w-4.5 h-4.5" />
                    <span>ตรวจรับผลงานเสร็จสมบูรณ์แล้ว</span>
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => setDetailProject(null)}
                  className="px-5 py-2 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-[20px] transition-colors cursor-pointer"
                >
                  ปิดหน้าต่าง
                </button>
              </div>
            </div>
          </div>
        );
      })()}
    </main>
  );
}
