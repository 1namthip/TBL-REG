import React, { useState, useEffect, useMemo, useCallback } from 'react';
import GradesExcelImportModal from './GradesExcelImportModal';
import UploadedExcelFilesModal from './UploadedExcelFilesModal';
import AdminRibbonHeader from './AdminRibbonHeader';
import AdminFolderCard from './AdminFolderCard';
import TblLoadingSpinner from './TblLoadingSpinner';
import {
  Search,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Eye,
  Edit3,
  FileSpreadsheet,
  FolderOpen,
  Check,
  X,
  Printer,
  Download,
  AlertCircle,
  Loader2,
  TrendingUp,
  Award,
  BookOpen,
  Calendar,
  Building2,
  UserCheck,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Filter,
  Plus,
  Upload,
  Trash2,
  Users,
  Clock,
  Globe,
  BarChart3,
  FileUp,
  AlertTriangle,
  FileText,
  SlidersHorizontal,
  Save,
  ArrowRight,
  Sparkles
} from 'lucide-react';

// =========================================================================
// 1. Employee & Course Reference Directories for Auto-Fill & Validation
// =========================================================================
const EMPLOYEE_DIRECTORY = [
  { empId: 'EMP001', name: 'นายสมชาย ใจดี', dept: 'ฝ่ายปฏิบัติการขนส่ง', regional: 'ภาคกลาง (DC วังน้อย)' },
  { empId: 'EMP002', name: 'นางสาวกนกพร วารีศรี', dept: 'ฝ่ายการเงินและบัญชีกลาง', regional: 'สำนักงานใหญ่' },
  { empId: 'EMP003', name: 'นายเกียรติศักดิ์ พงษ์ศิริ', dept: 'ฝ่ายคลังสินค้าและโลจิสติกส์', regional: 'ภาคกลาง (DC วังน้อย)' },
  { empId: 'EMP004', name: 'นายอัครเดช รัตนวุฒิ', dept: 'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT', regional: 'สำนักงานใหญ่' },
  { empId: 'EMP005', name: 'นางสาวพิมลวรรณ สุขเกษม', dept: 'ฝ่ายทรัพยากรบุคคล HR', regional: 'สำนักงานใหญ่' },
  { empId: 'EMP006', name: 'นายธนกฤต ชัยมงคล', dept: 'ฝ่ายซ่อมบำรุงและวิศวกรรม', regional: 'ภาคเหนือ' },
  { empId: 'EMP007', name: 'นายศราวุธ สิทธิผล', dept: 'ฝ่ายควบคุมยานพาหนะ Fleet', regional: 'ภาคตะวันออกเฉียงเหนือ' },
  { empId: 'EMP008', name: 'นายอภิสิทธิ์ วงศ์สุวรรณ', dept: 'ฝ่ายปฏิบัติการขนส่ง', regional: 'ภาคใต้' }
];

const COURSE_DIRECTORY = [
  { courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)', defaultHours: 8, detail: 'หลักสูตรภาคบังคับ TBL • 100 คะแนน' },
  { courseName: 'ความปลอดภัยในการทำงานและการขนส่งสินค้า', defaultHours: 6, detail: 'มาตรฐานความปลอดภัย OHS • 100 คะแนน' },
  { courseName: 'การวิเคราะห์ข้อมูลโลจิสติกส์เบื้องต้น', defaultHours: 12, detail: 'หลักสูตรพัฒนาทักษะ • 100 คะแนน' },
  { courseName: 'การประหยัดพลังงานและการขับขี่เชิงอนุรักษ์ (Eco-Drive)', defaultHours: 8, detail: 'หลักสูตรเทคนิคการประหยัดน้ำมัน • 100 คะแนน' },
  { courseName: 'การตรวจเช็กสภาพความพร้อมรถบรรทุกก่อนปฏิบัติงาน', defaultHours: 4, detail: 'การซ่อมบำรุงระดับพื้นฐาน • 100 คะแนน' },
  { courseName: 'การวิเคราะห์และออกแบบระบบงานโลจิสติกส์', defaultHours: 16, detail: 'IT-204 • กลุ่มเรียน 1' },
  { courseName: 'การคลังและการงบประมาณภาคบริการขนส่ง', defaultHours: 8, detail: 'หลักสูตรบัญชีการเงิน • 100 คะแนน' }
];

const REGIONAL_LIST = [
  'ภาคกลาง (DC วังน้อย)',
  'ภาคเหนือ',
  'ภาคตะวันออกเฉียงเหนือ',
  'ภาคใต้',
  'สำนักงานใหญ่'
];

// Initial Authentic Dataset with full Regional & Hours attributes
const INITIAL_GRADES_DATA = [
  {
    id: 1,
    empId: 'EMP002',
    name: 'นางสาวกนกพร วารีศรี',
    initial: 'กว',
    dept: 'ฝ่ายการเงินและบัญชีกลาง',
    regional: 'สำนักงานใหญ่',
    courseName: 'การวิเคราะห์ข้อมูลโลจิสติกส์เบื้องต้น',
    courseDetail: 'หลักสูตรอบรม • คะแนนเต็ม 100',
    preTest: 55,
    postTest: 88,
    diff: 33,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '3 พ.ย. 2569',
    postTestDate: '5 พ.ย. 2569',
    testDate: '5 พ.ย. 2569',
    trainingHours: 12,
    note: 'ผลคะแนนพัฒนาโดดเด่นมาก'
  },
  {
    id: 2,
    empId: 'EMP001',
    name: 'นายสมชาย ใจดี',
    initial: 'สจ',
    dept: 'ฝ่ายปฏิบัติการขนส่ง',
    regional: 'ภาคกลาง (DC วังน้อย)',
    courseName: 'ความปลอดภัยในการทำงานและการขนส่งสินค้า',
    courseDetail: 'หลักสูตรอบรม • คะแนนเต็ม 100',
    preTest: 60,
    postTest: 92,
    diff: 32,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '2 พ.ย. 2569',
    postTestDate: '4 พ.ย. 2569',
    testDate: '4 พ.ย. 2569',
    trainingHours: 8,
    note: 'ผ่านเกณฑ์มาตรฐานความปลอดภัยสูงสุด'
  },
  {
    id: 3,
    empId: 'EMP003',
    name: 'นายเกียรติศักดิ์ พงษ์ศิริ',
    initial: 'กพ',
    dept: 'ฝ่ายคลังสินค้าและโลจิสติกส์',
    regional: 'ภาคกลาง (DC วังน้อย)',
    courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
    courseDetail: 'หลักสูตรภาคบังคับ TBL • 100 คะแนน',
    preTest: 68,
    postTest: 90,
    diff: 22,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '1 พ.ย. 2569',
    postTestDate: '4 พ.ย. 2569',
    testDate: '4 พ.ย. 2569',
    trainingHours: 8,
    note: 'ทักษะภาคปฏิบัติผ่านเกณฑ์ยอดเยี่ยม'
  },
  {
    id: 4,
    empId: 'EMP004',
    name: 'นายอัครเดช รัตนวุฒิ',
    initial: 'อร',
    dept: 'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT',
    regional: 'สำนักงานใหญ่',
    courseName: 'การคลังและการงบประมาณภาคบริการขนส่ง',
    courseDetail: 'หลักสูตรบัญชีการเงิน • 100 คะแนน',
    preTest: 42,
    postTest: 65,
    diff: 23,
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    preTestDate: '1 พ.ย. 2569',
    postTestDate: '3 พ.ย. 2569',
    testDate: '3 พ.ย. 2569',
    trainingHours: 8,
    note: 'รอสอบแก้ตัวรอบถัดไป'
  },
  {
    id: 5,
    empId: 'EMP005',
    name: 'นางสาวพิมลวรรณ สุขเกษม',
    initial: 'พส',
    dept: 'ฝ่ายทรัพยากรบุคคล HR',
    regional: 'สำนักงานใหญ่',
    courseName: 'ความปลอดภัยในการทำงานและการขนส่งสินค้า',
    courseDetail: 'หลักสูตรอบรม • คะแนนเต็ม 100',
    preTest: 72,
    postTest: 96,
    diff: 24,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '1 พ.ย. 2569',
    postTestDate: '3 พ.ย. 2569',
    testDate: '3 พ.ย. 2569',
    trainingHours: 6,
    note: 'คะแนนทดสอบระดับดีเลิศ'
  },
  {
    id: 6,
    empId: 'EMP006',
    name: 'นายธนกฤต ชัยมงคล',
    initial: 'ธช',
    dept: 'ฝ่ายซ่อมบำรุงและวิศวกรรม',
    regional: 'ภาคเหนือ',
    courseName: 'การตรวจเช็กสภาพความพร้อมรถบรรทุกก่อนปฏิบัติงาน',
    courseDetail: 'การซ่อมบำรุงระดับพื้นฐาน • 100 คะแนน',
    preTest: 64,
    postTest: 86,
    diff: 22,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '30 ต.ค. 2569',
    postTestDate: '2 พ.ย. 2569',
    testDate: '2 พ.ย. 2569',
    trainingHours: 6,
    note: 'มีความเข้าใจเรื่องระบบไฮดรอลิกและเบรกดี'
  },
  {
    id: 7,
    empId: 'EMP007',
    name: 'นายศราวุธ สิทธิผล',
    initial: 'ศส',
    dept: 'ฝ่ายควบคุมยานพาหนะ Fleet',
    regional: 'ภาคตะวันออกเฉียงเหนือ',
    courseName: 'การประหยัดพลังงานและการขับขี่เชิงอนุรักษ์ (Eco-Drive)',
    courseDetail: 'หลักสูตรเทคนิคการประหยัดน้ำมัน • 100 คะแนน',
    preTest: 48,
    postTest: 62,
    diff: 14,
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    preTestDate: '30 ต.ค. 2569',
    postTestDate: '2 พ.ย. 2569',
    testDate: '2 พ.ย. 2569',
    trainingHours: 8,
    note: 'คะแนน Post-Test ไม่ถึงเกณฑ์ 70'
  },
  {
    id: 8,
    empId: 'EMP008',
    name: 'นายอภิสิทธิ์ วงศ์สุวรรณ',
    initial: 'อว',
    dept: 'ฝ่ายปฏิบัติการขนส่ง',
    regional: 'ภาคใต้',
    courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
    courseDetail: 'หลักสูตรภาคบังคับ TBL • 100 คะแนน',
    preTest: 56,
    postTest: 80,
    diff: 24,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '28 ต.ค. 2569',
    postTestDate: '30 ต.ค. 2569',
    testDate: '30 ต.ค. 2569',
    trainingHours: 8,
    note: 'ผ่านเกณฑ์มาตรฐาน'
  }
];

const GRADES_API_BASE = 'http://localhost:5000';

export default function AdminGrades({ showToast }) {
  // ---------------------------------------------------------------------------
  // 1. Data & Loading States (Real Backend DB Persistence via /api/grades)
  // ---------------------------------------------------------------------------
  const [data, setData] = useState(INITIAL_GRADES_DATA);
  const [isLoading, setIsLoading] = useState(true);
  const [isDownloadingTemplate, setIsDownloadingTemplate] = useState(false);
  const [isUploadedFilesOpen, setIsUploadedFilesOpen] = useState(false);
  const [uploadedFilesCount, setUploadedFilesCount] = useState(0);

  const fetchUploadedFilesCount = useCallback(async () => {
    try {
      const res = await fetch(`${GRADES_API_BASE}/api/import-files?scope=grades`);
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && typeof json.total === 'number') {
        setUploadedFilesCount(json.total);
      }
    } catch {
      // ignore
    }
  }, []);

  const fetchGradesFromServer = useCallback(async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const response = await fetch(`${GRADES_API_BASE}/api/grades`);
      if (!response.ok) throw new Error('Failed to load grades');
      const json = await response.json();
      if (json.success && Array.isArray(json.data)) {
        setData(json.data);
      }
    } catch (err) {
      console.warn('Could not load grades from backend API, using fallback dataset:', err);
      try {
        const saved = localStorage.getItem('tbl_learning_grades_data');
        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) setData(parsed);
        }
      } catch {
        // Keep INITIAL_GRADES_DATA fallback
      }
    } finally {
      if (!silent) setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGradesFromServer(false);
    fetchUploadedFilesCount();
  }, [fetchGradesFromServer, fetchUploadedFilesCount]);

  // Keep localStorage cache mirrored with current state
  useEffect(() => {
    try {
      localStorage.setItem('tbl_learning_grades_data', JSON.stringify(data));
    } catch (e) {
      console.warn('Failed to cache grades to localStorage', e);
    }
  }, [data]);

  // ---------------------------------------------------------------------------
  // 2. Search & Filter States
  // ---------------------------------------------------------------------------
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDept, setSelectedDept] = useState('all');
  const [selectedCourse, setSelectedCourse] = useState('all');
  const [selectedRegional, setSelectedRegional] = useState('all');
  const [selectedResult, setSelectedResult] = useState('all'); // 'all' | 'passed' | 'failed'
  const [activeTab, setActiveTab] = useState('all'); // 'all' | 'passed' | 'failed'
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  // ---------------------------------------------------------------------------
  // 3. Selection & Pagination States
  // ---------------------------------------------------------------------------
  const [selectedRowIds, setSelectedRowIds] = useState([]);
  const [highlightedRowId, setHighlightedRowId] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(8);

  // ---------------------------------------------------------------------------
  // 4. Modals States
  // ---------------------------------------------------------------------------
  const [viewItem, setViewItem] = useState(null); // Detailed Transcript Modal
  const [editItem, setEditItem] = useState(null); // Score Edit Modal
  const [editFormData, setEditFormData] = useState({
    preTest: 50,
    postTest: 80,
    preTestDate: '',
    postTestDate: '',
    trainingHours: 8,
    courseName: '',
    note: ''
  });

  // Modal 3: Manual Single Entry Modal
  const [isManualModalOpen, setIsManualModalOpen] = useState(false);
  const [manualFormData, setManualFormData] = useState({
    empId: 'EMP001',
    name: 'นายสมชาย ใจดี',
    dept: 'ฝ่ายปฏิบัติการขนส่ง',
    regional: 'ภาคกลาง (DC วังน้อย)',
    courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
    fullScore: 100,
    preTest: 50,
    postTest: 80,
    preTestDate: '2026-11-20',
    postTestDate: '2026-11-24',
    trainingHours: 8,
    note: ''
  });

  // Modal 4: Real Excel Import System (.xlsx Template, Preview, Validation & Atomic Commit)
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);

  // Modal 5: Bulk / Add Multiple Records Modal
  const [isBulkModalOpen, setIsBulkModalOpen] = useState(false);
  const [bulkRows, setBulkRows] = useState([
    {
      id: 1,
      empId: 'EMP001',
      name: 'นายสมชาย ใจดี',
      dept: 'ฝ่ายปฏิบัติการขนส่ง',
      regional: 'ภาคกลาง (DC วังน้อย)',
      courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
      preTest: 55,
      postTest: 85,
      testDate: '2026-11-24',
      trainingHours: 8
    },
    {
      id: 2,
      empId: 'EMP002',
      name: 'นางสาวกนกพร วารีศรี',
      dept: 'ฝ่ายการเงินและบัญชีกลาง',
      regional: 'สำนักงานใหญ่',
      courseName: 'การวิเคราะห์ข้อมูลโลจิสติกส์เบื้องต้น',
      preTest: 60,
      postTest: 90,
      testDate: '2026-11-24',
      trainingHours: 12
    }
  ]);
  const [bulkFormError, setBulkFormError] = useState('');

  // Modal 6: Delete Confirmation Modal
  const [deleteItemTarget, setDeleteItemTarget] = useState(null);

  // ---------------------------------------------------------------------------
  // 5. Options derived from dataset
  // ---------------------------------------------------------------------------
  const deptOptions = useMemo(() => {
    return Array.from(new Set(data.map((d) => d.dept).filter(Boolean)));
  }, [data]);

  const courseOptions = useMemo(() => {
    return Array.from(new Set(data.map((d) => d.courseName).filter(Boolean)));
  }, [data]);

  // ---------------------------------------------------------------------------
  // 7. Comprehensive Filter Logic (Shared AND state for Dashboard + Table)
  // ---------------------------------------------------------------------------
  // Stage 1: Filter by Search, Regional, Course, and Department (AND)
  const baseFilteredData = useMemo(() => {
    return data.filter((item) => {
      // 1. Search Text (รหัสพนักงาน, ชื่อพนักงาน, แผนก, รหัสหลักสูตร, หลักสูตร, ภูมิภาค)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchEmpId = item.empId?.toLowerCase().includes(q);
        const matchName = item.name?.toLowerCase().includes(q);
        const matchCourseCode = item.courseCode?.toLowerCase().includes(q);
        const matchCourse = item.courseName?.toLowerCase().includes(q);
        const matchDept = item.dept?.toLowerCase().includes(q);
        const matchReg = item.regional?.toLowerCase().includes(q);
        if (!matchEmpId && !matchName && !matchCourseCode && !matchCourse && !matchDept && !matchReg) return false;
      }

      // 2. Regional dropdown filter
      if (selectedRegional !== 'all' && item.regional !== selectedRegional) {
        return false;
      }

      // 3. Course dropdown filter
      if (selectedCourse !== 'all' && item.courseName !== selectedCourse) {
        return false;
      }

      // 4. Department filter (Advanced Filter)
      if (selectedDept !== 'all' && item.dept !== selectedDept) {
        return false;
      }

      return true;
    });
  }, [data, searchQuery, selectedRegional, selectedCourse, selectedDept]);

  // Stage 2: Apply Result Status (Tab / Advanced Status Dropdown)
  const effectiveStatus = activeTab !== 'all' ? activeTab : selectedResult;

  const filteredData = useMemo(() => {
    if (effectiveStatus === 'all') return baseFilteredData;
    return baseFilteredData.filter((item) => item.status === effectiveStatus);
  }, [baseFilteredData, effectiveStatus]);

  const hasActiveFilters = Boolean(
    searchQuery.trim() ||
    selectedRegional !== 'all' ||
    selectedCourse !== 'all' ||
    selectedDept !== 'all' ||
    selectedResult !== 'all' ||
    activeTab !== 'all'
  );

  const activeAdvancedCount = (selectedDept !== 'all' ? 1 : 0) + (effectiveStatus !== 'all' ? 1 : 0);

  // Table status tab counts (derived from baseFilteredData so counts match active Regional/Course/Search/Dept)
  const tabAllCount = baseFilteredData.length;
  const tabPassedCount = useMemo(
    () => baseFilteredData.filter((d) => d.status === 'passed').length,
    [baseFilteredData]
  );
  const tabFailedCount = useMemo(
    () => baseFilteredData.filter((d) => d.status === 'failed').length,
    [baseFilteredData]
  );

  // Calculated Dashboard Stats strictly from filteredData (Unique employees, never double-counted)
  const uniqueTrainees = useMemo(() => {
    return new Set(filteredData.map((d) => d.empId).filter(Boolean)).size;
  }, [filteredData]);

  const allUniqueTrainees = useMemo(() => {
    return new Set(data.map((d) => d.empId).filter(Boolean)).size;
  }, [data]);

  const uniqueCourses = useMemo(() => {
    return new Set(filteredData.map((d) => d.courseName).filter(Boolean)).size;
  }, [filteredData]);

  const totalAllHours = useMemo(() => {
    return filteredData.reduce((acc, it) => acc + (Number(it.trainingHours) || 0), 0);
  }, [filteredData]);

  const passedTotal = useMemo(() => {
    return filteredData.filter((d) => d.status === 'passed').length;
  }, [filteredData]);

  const failedTotal = useMemo(() => {
    return filteredData.filter((d) => d.status === 'failed').length;
  }, [filteredData]);

  const passRate = filteredData.length > 0 ? Math.round((passedTotal / filteredData.length) * 100) : 0;
  const avgDiff = filteredData.length > 0 ? Math.round(filteredData.reduce((acc, it) => acc + (Number(it.diff) || 0), 0) / filteredData.length) : 0;
  const avgHoursPerPerson = uniqueTrainees > 0 ? (totalAllHours / uniqueTrainees).toFixed(1) : '0.0';

  // ---------------------------------------------------------------------------
  // 8. Pagination calculation
  // ---------------------------------------------------------------------------
  const totalItems = filteredData.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / rowsPerPage));
  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredData.slice(start, start + rowsPerPage);
  }, [filteredData, currentPage, rowsPerPage]);

  // Reset Filters
  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedDept('all');
    setSelectedCourse('all');
    setSelectedRegional('all');
    setSelectedResult('all');
    setActiveTab('all');
    setShowAdvancedFilters(false);
    setCurrentPage(1);
    if (showToast) showToast('ล้างตัวกรองและแสดงผลการเรียนทั้งหมดเรียบร้อยแล้ว');
  };

  // ---------------------------------------------------------------------------
  // 9. Manual Entry Handlers (Single Score)
  // ---------------------------------------------------------------------------
  const handleOpenManualModal = () => {
    const defaultEmp = EMPLOYEE_DIRECTORY[0];
    const defaultCourse = COURSE_DIRECTORY[0];
    setManualFormData({
      empId: defaultEmp.empId,
      name: defaultEmp.name,
      dept: defaultEmp.dept,
      regional: defaultEmp.regional,
      courseName: defaultCourse.courseName,
      fullScore: 100,
      preTest: 55,
      postTest: 85,
      preTestDate: '2026-11-20',
      postTestDate: '2026-11-24',
      trainingHours: defaultCourse.defaultHours,
      note: ''
    });
    setIsManualModalOpen(true);
  };

  const handleManualEmpChange = (empId) => {
    const found = EMPLOYEE_DIRECTORY.find((e) => e.empId === empId);
    if (found) {
      setManualFormData((prev) => ({
        ...prev,
        empId: found.empId,
        name: found.name,
        dept: found.dept,
        regional: found.regional
      }));
    } else {
      setManualFormData((prev) => ({ ...prev, empId }));
    }
  };

  const handleManualCourseChange = (courseName) => {
    const found = COURSE_DIRECTORY.find((c) => c.courseName === courseName);
    setManualFormData((prev) => ({
      ...prev,
      courseName,
      trainingHours: found ? found.defaultHours : prev.trainingHours
    }));
  };

  const handleSaveManualScore = async (e) => {
    e.preventDefault();
    const diff = Number(manualFormData.postTest) - Number(manualFormData.preTest);
    const isPassed = Number(manualFormData.postTest) >= 70;
    const initial = manualFormData.name.slice(0, 2) || 'พข';

    const payload = {
      empId: manualFormData.empId,
      name: manualFormData.name,
      initial,
      dept: manualFormData.dept,
      regional: manualFormData.regional,
      courseName: manualFormData.courseName,
      courseDetail: `หลักสูตรอบรม • คะแนนเต็ม ${manualFormData.fullScore || 100}`,
      preTest: Number(manualFormData.preTest),
      postTest: Number(manualFormData.postTest),
      diff,
      status: isPassed ? 'passed' : 'failed',
      statusLabel: isPassed ? 'ผ่าน' : 'ไม่ผ่าน',
      preTestDate: manualFormData.preTestDate,
      postTestDate: manualFormData.postTestDate,
      testDate: manualFormData.postTestDate,
      trainingHours: Number(manualFormData.trainingHours) || 8,
      note: manualFormData.note || ''
    };

    try {
      const response = await fetch(`${GRADES_API_BASE}/api/grades`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const json = await response.json();
      if (response.ok && json.success && Array.isArray(json.allData)) {
        setData(json.allData);
      } else {
        setData((prev) => [{ id: Date.now(), ...payload }, ...prev]);
      }
    } catch {
      setData((prev) => [{ id: Date.now(), ...payload }, ...prev]);
    }

    setIsManualModalOpen(false);
    setCurrentPage(1);
    if (showToast) showToast(`บันทึกผลการเรียนของ ${payload.name} สำเร็จ (${payload.statusLabel})`);
  };

  // ---------------------------------------------------------------------------
  // 10. Edit Score Handlers
  // ---------------------------------------------------------------------------
  const handleOpenEdit = (item) => {
    setEditItem(item);
    setEditFormData({
      preTest: item.preTest,
      postTest: item.postTest,
      preTestDate: item.preTestDate || item.testDate || '',
      postTestDate: item.postTestDate || item.testDate || '',
      trainingHours: item.trainingHours || 8,
      courseName: item.courseName,
      note: item.note || ''
    });
  };

  const handleSaveEditScore = async (e) => {
    e.preventDefault();
    if (!editItem) return;

    const diff = Number(editFormData.postTest) - Number(editFormData.preTest);
    const isPassed = Number(editFormData.postTest) >= 70;
    const updates = {
      preTest: Number(editFormData.preTest),
      postTest: Number(editFormData.postTest),
      diff,
      status: isPassed ? 'passed' : 'failed',
      statusLabel: isPassed ? 'ผ่าน' : 'ไม่ผ่าน',
      preTestDate: editFormData.preTestDate,
      postTestDate: editFormData.postTestDate,
      testDate: editFormData.postTestDate,
      trainingHours: Number(editFormData.trainingHours) || 8,
      courseName: editFormData.courseName || editItem.courseName,
      note: editFormData.note
    };

    try {
      const response = await fetch(`${GRADES_API_BASE}/api/grades/${editItem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      const json = await response.json();
      if (response.ok && json.success && json.data) {
        setData((prev) => prev.map((it) => (it.id === editItem.id ? json.data : it)));
      } else {
        setData((prev) => prev.map((it) => (it.id === editItem.id ? { ...it, ...updates } : it)));
      }
    } catch {
      setData((prev) => prev.map((it) => (it.id === editItem.id ? { ...it, ...updates } : it)));
    }

    if (showToast) showToast(`อัปเดตผลการเรียนของ ${editItem.name} สำเร็จ (POST-TEST: ${editFormData.postTest} / 100)`);
    setEditItem(null);
  };

  // ---------------------------------------------------------------------------
  // 11. Real Excel Template (.xlsx) & Excel Import Modal Handlers
  // ---------------------------------------------------------------------------
  const handleDownloadTemplate = async () => {
    if (isDownloadingTemplate) return;
    setIsDownloadingTemplate(true);
    try {
      const response = await fetch(`${GRADES_API_BASE}/api/grades/import/template`);
      if (!response.ok) {
        throw new Error('ไม่สามารถดาวน์โหลดไฟล์ Template Excel จากเซิร์ฟเวอร์ได้');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'TBL_REG_Training_Import_Template.xlsx');
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      if (showToast) showToast('ดาวน์โหลดไฟล์ Template Excel (.xlsx) เรียบร้อยแล้ว');
    } catch (err) {
      if (showToast) {
        showToast(err.message || 'ไม่สามารถดาวน์โหลดไฟล์ Template Excel ได้');
      }
    } finally {
      setIsDownloadingTemplate(false);
    }
  };

  const handleOpenImportModal = () => {
    setIsImportModalOpen(true);
  };

  const handleExcelImportSuccess = (updatedGrades) => {
    if (Array.isArray(updatedGrades)) {
      setData(updatedGrades);
    } else {
      fetchGradesFromServer(true);
    }
    fetchUploadedFilesCount();
    setCurrentPage(1);
  };

  // ---------------------------------------------------------------------------
  // 12. Bulk Entry Handlers (Add Multiple Records)
  // ---------------------------------------------------------------------------
  const handleOpenBulkModal = () => {
    setBulkRows([
      {
        id: 1,
        empId: 'EMP001',
        name: 'นายสมชาย ใจดี',
        dept: 'ฝ่ายปฏิบัติการขนส่ง',
        regional: 'ภาคกลาง (DC วังน้อย)',
        courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
        preTest: 55,
        postTest: 85,
        testDate: '2026-11-24',
        trainingHours: 8
      },
      {
        id: 2,
        empId: 'EMP006',
        name: 'นายธนกฤต ชัยมงคล',
        dept: 'ฝ่ายซ่อมบำรุงและวิศวกรรม',
        regional: 'ภาคเหนือ',
        courseName: 'การตรวจเช็กสภาพความพร้อมรถบรรทุกก่อนปฏิบัติงาน',
        preTest: 62,
        postTest: 88,
        testDate: '2026-11-24',
        trainingHours: 6
      }
    ]);
    setBulkFormError('');
    setIsBulkModalOpen(true);
  };

  const handleAddBulkRow = () => {
    const nextEmp = EMPLOYEE_DIRECTORY[bulkRows.length % EMPLOYEE_DIRECTORY.length];
    const nextCourse = COURSE_DIRECTORY[bulkRows.length % COURSE_DIRECTORY.length];
    setBulkRows((prev) => [
      ...prev,
      {
        id: Date.now(),
        empId: nextEmp.empId,
        name: nextEmp.name,
        dept: nextEmp.dept,
        regional: nextEmp.regional,
        courseName: nextCourse.courseName,
        preTest: 50,
        postTest: 80,
        testDate: '2026-11-24',
        trainingHours: nextCourse.defaultHours
      }
    ]);
  };

  const handleRemoveBulkRow = (id) => {
    if (bulkRows.length <= 1) {
      setBulkFormError('ต้องมีข้อมูลอย่างน้อย 1 แถว');
      return;
    }
    setBulkRows((prev) => prev.filter((r) => r.id !== id));
  };

  const handleBulkRowChange = (id, field, value) => {
    setBulkRows((prev) =>
      prev.map((row) => {
        if (row.id !== id) return row;
        if (field === 'empId') {
          const emp = EMPLOYEE_DIRECTORY.find((e) => e.empId === value);
          return {
            ...row,
            empId: value,
            name: emp?.name || row.name,
            dept: emp?.dept || row.dept,
            regional: emp?.regional || row.regional
          };
        }
        if (field === 'courseName') {
          const course = COURSE_DIRECTORY.find((c) => c.courseName === value);
          return {
            ...row,
            courseName: value,
            trainingHours: course?.defaultHours || row.trainingHours
          };
        }
        return { ...row, [field]: value };
      })
    );
  };

  const handleSaveBulkScores = async (e) => {
    e.preventDefault();
    // Validate rows
    for (let i = 0; i < bulkRows.length; i++) {
      const r = bulkRows[i];
      if (Number(r.preTest) < 0 || Number(r.preTest) > 100 || Number(r.postTest) < 0 || Number(r.postTest) > 100) {
        setBulkFormError(`แถวที่ ${i + 1}: คะแนนต้องอยู่ระหว่าง 0 ถึง 100`);
        return;
      }
    }

    const newRecords = bulkRows.map((r, i) => {
      const diff = Number(r.postTest) - Number(r.preTest);
      const isPassed = Number(r.postTest) >= 70;
      return {
        id: Date.now() + i,
        empId: r.empId,
        name: r.name,
        initial: r.name.slice(0, 2) || 'พข',
        dept: r.dept,
        regional: r.regional,
        courseName: r.courseName,
        courseDetail: 'เพิ่มข้อมูลแบบหลายรายการ (Bulk)',
        preTest: Number(r.preTest),
        postTest: Number(r.postTest),
        diff,
        status: isPassed ? 'passed' : 'failed',
        statusLabel: isPassed ? 'ผ่าน' : 'ไม่ผ่าน',
        preTestDate: r.testDate,
        postTestDate: r.testDate,
        testDate: r.testDate,
        trainingHours: Number(r.trainingHours) || 8,
        note: ''
      };
    });

    try {
      const response = await fetch(`${GRADES_API_BASE}/api/grades`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ records: newRecords })
      });
      const json = await response.json();
      if (response.ok && json.success && Array.isArray(json.allData)) {
        setData(json.allData);
      } else {
        setData((prev) => [...newRecords, ...prev]);
      }
    } catch {
      setData((prev) => [...newRecords, ...prev]);
    }

    setIsBulkModalOpen(false);
    setCurrentPage(1);
    if (showToast) showToast(`บันทึกข้อมูลผลการเรียนหลายรายการสำเร็จ ${newRecords.length} แถว`);
  };

  // ---------------------------------------------------------------------------
  // 13. Delete Score Handler
  // ---------------------------------------------------------------------------
  const handleConfirmDelete = async () => {
    if (!deleteItemTarget) return;
    const target = deleteItemTarget;
    try {
      const response = await fetch(`${GRADES_API_BASE}/api/grades/${target.id}`, {
        method: 'DELETE'
      });
      const json = await response.json();
      if (response.ok && json.success && Array.isArray(json.allData)) {
        setData(json.allData);
      } else {
        setData((prev) => prev.filter((it) => it.id !== target.id));
      }
    } catch {
      setData((prev) => prev.filter((it) => it.id !== target.id));
    }
    if (showToast) showToast(`ลบผลการเรียนของ ${target.name} แล้ว`);
    setDeleteItemTarget(null);
  };

  // ---------------------------------------------------------------------------
  // 14. Export to Excel / CSV
  // ---------------------------------------------------------------------------
  const handleExportExcel = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,\uFEFF' +
      'รหัสพนักงาน,ชื่อ-นามสกุล,แผนก,Regional,หลักสูตร,Pre-Test,Post-Test,ผลการทดสอบ,วันที่ทำแบบทดสอบ\n' +
      filteredData
        .map(
          (d) =>
            `"${d.empId}","${d.name}","${d.dept}","${d.regional || '-'}","${d.courseName}",${d.preTest},${d.postTest},"${d.statusLabel}","${d.testDate}"`
        )
        .join('\n');

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `TBL_Learning_Results_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    if (showToast) showToast('ส่งออกรายงานผลการทดสอบเป็นไฟล์ Excel (CSV) เรียบร้อยแล้ว');
  };

  const showingStart = totalItems === 0 ? 0 : (currentPage - 1) * rowsPerPage + 1;
  const showingEnd = Math.min(currentPage * rowsPerPage, totalItems);

  return (
    <div className="tbl-admin-grades font-thai text-[19px] text-[#0F172A] pb-16 w-full animate-in fade-in duration-150">
      {/* ===================================================================== */}
      {/* MAIN CLEAN WHITE ENTERPRISE CANVAS                                    */}
      {/* ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
        {/* 1. TOP HEADER ROW */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <AdminRibbonHeader
            icon={Award}
            title="จัดการผลการเรียน"
          />

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              disabled={isDownloadingTemplate}
              onClick={handleDownloadTemplate}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-[17.5px] font-bold shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98] disabled:opacity-60"
              title="ดาวน์โหลดไฟล์ต้นแบบ Excel (.xlsx) สำหรับกรอกข้อมูลและนำเข้า"
            >
              {isDownloadingTemplate ? (
                <Loader2 className="w-4.5 h-4.5 text-[#1D74E8] animate-spin" />
              ) : (
                <Download className="w-4.5 h-4.5 text-slate-500" />
              )}
              <span>Template Excel</span>
            </button>

            <button
              type="button"
              onClick={handleOpenImportModal}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="นำเข้าข้อมูลผลการเรียนด้วยไฟล์ Excel (.xlsx)"
            >
              <Upload className="w-4.5 h-4.5 text-[#1D74E8]" />
              <span>นำเข้า Excel</span>
            </button>

            <button
              type="button"
              onClick={() => setIsUploadedFilesOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#F5F3FF] hover:bg-[#EDE9FE] border border-[#DDD6FE] hover:border-[#C4B5FD] text-[#5B21B6] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(109,40,217,0.16)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="เปิดดูและดาวน์โหลดไฟล์ Excel ที่เคยอัปโหลด"
            >
              <FolderOpen className="w-4.5 h-4.5 text-[#7C3AED]" />
              <span>ไฟล์ที่อัปโหลด</span>
              {uploadedFilesCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-md text-[14.5px] font-bold bg-white/90 text-[#6D28D9] leading-none">
                  {uploadedFilesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={handleExportExcel}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#ECFDF5] hover:bg-[#D1FAE5] border border-[#A7F3D0] hover:border-[#6EE7B7] text-[#047857] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(5,150,105,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="ส่งออกข้อมูลเป็นไฟล์ Excel"
            >
              <FileSpreadsheet className="w-4.5 h-4.5 text-[#059669]" />
              <span>ส่งออก Excel</span>
            </button>

            <button
              type="button"
              onClick={handleOpenBulkModal}
              className="inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] hover:border-[#FCD34D] text-[#B45309] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(217,119,6,0.16)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="เพิ่มข้อมูลผลการเรียนหลายคนพร้อมกันในตาราง"
            >
              <Users className="w-4.5 h-4.5 text-[#D97706]" />
              <span>เพิ่มหลายรายการ</span>
            </button>

            <button
              type="button"
              onClick={handleOpenManualModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[19px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
              title="กรอกคะแนนสอบรายบุคคลผ่านหน้าเว็บ"
            >
              <Plus className="w-4.5 h-4.5 text-white stroke-[2.4] shrink-0" />
              <span>เพิ่มคะแนน</span>
            </button>
          </div>
        </div>

        {/* 2. SOFT GRAY SEARCH & FILTER PILL STRIP */}
        <div className="bg-[#F6F7F9] rounded-[16px] p-3 space-y-2.5">
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-2.5">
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
                placeholder="ค้นหารหัส หรือชื่อพนักงาน..."
                className="w-full pl-10 pr-9 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[18.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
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

            {/* Right: Pill Filter Dropdowns + Advanced Toggle + Reset */}
            <div className="flex items-center gap-2 flex-wrap xl:justify-end">
              {/* Regional */}
              <div className="relative">
                <Globe className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedRegional}
                  onChange={(e) => {
                    setSelectedRegional(e.target.value);
                    setCurrentPage(1);
                  }}
                  title="ภูมิภาค (Regional)"
                  className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[18px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[210px] truncate"
                >
                  <option value="all">ทุกภูมิภาค (Regional)</option>
                  {REGIONAL_LIST.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* หลักสูตร / รายวิชา */}
              <div className="relative">
                <BookOpen className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedCourse}
                  onChange={(e) => {
                    setSelectedCourse(e.target.value);
                    setCurrentPage(1);
                  }}
                  title="หลักสูตร / รายวิชา"
                  className="appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[18px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer max-w-[240px] truncate"
                >
                  <option value="all">ทุกหลักสูตร / ทุกรายวิชา</option>
                  {courseOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              {/* ตัวกรองเพิ่มเติม */}
              <button
                type="button"
                onClick={() => setShowAdvancedFilters((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border text-[18px] font-bold transition-colors cursor-pointer shrink-0 ${
                  showAdvancedFilters || activeAdvancedCount > 0
                    ? 'bg-[#EFF6FF] border-[#93C5FD] text-[#2563EB]'
                    : 'bg-white hover:bg-[#F9FAFB] border-[#E5E7EB] text-[#374151]'
                }`}
              >
                <SlidersHorizontal className="w-4 h-4 shrink-0" />
                <span>ตัวกรองเพิ่มเติม</span>
                {activeAdvancedCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-md text-[14px] font-bold bg-[#2563EB] text-white leading-none">
                    {activeAdvancedCount}
                  </span>
                )}
              </button>

              {/* ล้างค่า */}
              <button
                type="button"
                onClick={handleResetFilters}
                disabled={!hasActiveFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#F9FAFB] border border-[#E5E7EB] text-[#374151] text-[18px] font-bold transition-colors cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
                title="ล้างค่าการค้นหาและตัวกรองทั้งหมด"
              >
                <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                <span>ล้างค่า</span>
              </button>
            </div>
          </div>

          {/* แถวตัวกรองเพิ่มเติม (แผนก + ผลการประเมิน) */}
          {showAdvancedFilters && (
            <div className="pt-2.5 border-t border-[#E5E7EB] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 animate-in fade-in duration-150">
              <div className="relative">
                <Building2 className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={selectedDept}
                  onChange={(e) => {
                    setSelectedDept(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[15px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] cursor-pointer truncate"
                >
                  <option value="all">ทุกแผนก / ทุกหน่วยงาน</option>
                  {deptOptions.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>

              <div className="relative">
                <Filter className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={effectiveStatus}
                  onChange={(e) => {
                    setActiveTab(e.target.value);
                    setSelectedResult(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[15px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] cursor-pointer"
                >
                  <option value="all">ทุกสถานะผลการสอบ</option>
                  <option value="passed">ผ่านเกณฑ์</option>
                  <option value="failed">ไม่ผ่านเกณฑ์</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          )}
        </div>

        {/* 3. การ์ดสถิติ 3 ใบ (Vibrant Gradient Solid Cards — 100% Original Data) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* การ์ด 1: จำนวนผู้เข้าอบรม */}
          <AdminFolderCard
            tone="indigo"
            onClick={() => {
              const el = document.getElementById('grades-table-card');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            title="คลิกเพื่อดูรายชื่อผู้เข้าอบรมตามเงื่อนไขที่กรอง"
          >
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {uniqueTrainees.toLocaleString()}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">คน</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/25 text-white text-[13px] font-bold font-mono">
                    ผ่านเกณฑ์ {passRate}%
                  </span>
                </div>
                <div className="text-[16px] font-bold text-white mt-1.5 leading-snug">จำนวนผู้เข้าอบรม</div>
                <div className="text-[13.5px] text-white/80 mt-0.5 font-medium truncate">
                  {hasActiveFilters
                    ? `ตามตัวกรอง (จากทั้งหมด ${allUniqueTrainees.toLocaleString()} คน)`
                    : 'พนักงานที่มีประวัติผลการเรียนในระบบ'}
                </div>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <Users className="w-8 h-8 stroke-[2]" />
              </div>
            </div>
            <div className="relative z-10 mt-2.5 pt-2 border-t border-white/20 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                บันทึกคะแนนรวม {filteredData.length.toLocaleString()} รายการ
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 group-hover:bg-white/30 text-white font-bold text-[13px] shrink-0 transition-all">
                ดูรายชื่อ →
              </span>
            </div>
          </AdminFolderCard>

          {/* การ์ด 2: จำนวนหลักสูตร */}
          <AdminFolderCard
            tone="sky"
            onClick={() => {
              const el = document.getElementById('grades-table-card');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            title="คลิกเพื่อดูรายการหลักสูตรตามเงื่อนไขที่กรอง"
          >
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {uniqueCourses.toLocaleString()}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">หลักสูตร</span>
                </div>
                <div className="text-[16px] font-bold text-white mt-1.5 leading-snug">จำนวนหลักสูตร</div>
                <div className="text-[13.5px] text-white/80 mt-0.5 font-medium truncate">
                  {hasActiveFilters ? 'หลักสูตรในเงื่อนไขที่กรอง' : 'เปิดประเมินครบทุกวิชา Pre-Test & Post-Test'}
                </div>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <BookOpen className="w-8 h-8 stroke-[2]" />
              </div>
            </div>
            <div className="relative z-10 mt-2.5 pt-2 border-t border-white/25 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                รองรับทั้ง Pre-Test และ Post-Test
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 group-hover:bg-white/30 text-white font-bold text-[13px] shrink-0 transition-all">
                ดูหลักสูตร →
              </span>
            </div>
          </AdminFolderCard>

          {/* การ์ด 3: ชั่วโมงเรียนรวม */}
          <AdminFolderCard
            tone="mint"
            onClick={() => {
              const el = document.getElementById('grades-table-card');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            title="คลิกเพื่อดูรายละเอียดชั่วโมงเรียนสะสมตามเงื่อนไขที่กรอง"
          >
            <div className="relative z-10 flex items-start justify-between gap-3">
              <div className="min-w-0 flex-1">
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className="text-[32px] font-bold text-white font-mono leading-none tracking-tight">
                    {totalAllHours.toLocaleString()}
                  </span>
                  <span className="text-[16px] font-semibold text-white/90">ชั่วโมง</span>
                  <span className="px-2 py-0.5 rounded-full bg-white/25 text-white text-[13px] font-bold font-mono">
                    เฉลี่ย {avgHoursPerPerson} ชม./คน
                  </span>
                </div>
                <div className="text-[16px] font-bold text-white mt-1.5 leading-snug">
                  ชั่วโมงเรียนรวม
                </div>
                <div className="text-[13.5px] text-white/80 mt-0.5 font-medium truncate">
                  ชั่วโมงฝึกอบรมสะสมของพนักงานในกลุ่มที่เลือก
                </div>
              </div>
              <div className="text-white/95 shrink-0 pt-0.5 group-hover:scale-110 transition-transform">
                <Clock className="w-8 h-8 stroke-[2]" />
              </div>
            </div>
            <div className="relative z-10 mt-2.5 pt-2 border-t border-white/25 flex items-center justify-between gap-2 text-[13.5px] text-white/90">
              <span className="inline-flex items-center gap-1.5 font-medium truncate">
                <span className="w-2 h-2 rounded-full bg-white shrink-0" />
                สะสมตามเกณฑ์มาตรฐาน TBL
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 group-hover:bg-white/30 text-white font-bold text-[13px] shrink-0 transition-all">
                ดูรายละเอียด →
              </span>
            </div>
          </AdminFolderCard>
        </div>

        {/* 4 & 5 & 6. WORLD-CLASS UNIFIED GRADES DATA TABLE CARD (Matching AdminRegistration) */}
        <div
          id="grades-table-card"
          className="bg-white rounded-[22px] border border-[#E6EAF2] shadow-[0_8px_28px_-14px_rgba(15,23,42,0.10)] overflow-hidden"
        >
          {/* Integrated Underline Status Tabs & Live Count Bar */}
          <div className="px-5 sm:px-6 pt-4 border-b border-[#EEF2F6] flex flex-wrap items-center justify-between gap-4 bg-white">
            <div className="flex items-center gap-5 sm:gap-7 overflow-x-auto custom-scrollbar -mb-px">
              {[
                {
                  id: 'all',
                  label: 'ทั้งหมด',
                  count: tabAllCount,
                  activeText: 'text-[#1D74E8]',
                  activeBar: 'bg-[#1D74E8]',
                  activeBadge: 'bg-[#1D74E8] text-white'
                },
                {
                  id: 'passed',
                  label: 'ผ่านเกณฑ์',
                  count: tabPassedCount,
                  activeText: 'text-emerald-700',
                  activeBar: 'bg-emerald-500',
                  activeBadge: 'bg-emerald-600 text-white'
                },
                {
                  id: 'failed',
                  label: 'ไม่ผ่านเกณฑ์',
                  count: tabFailedCount,
                  activeText: 'text-rose-700',
                  activeBar: 'bg-rose-500',
                  activeBadge: 'bg-rose-600 text-white'
                }
              ].map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      setSelectedResult(tab.id);
                      setCurrentPage(1);
                    }}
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

            <div className="pb-3 flex items-center gap-2.5 flex-wrap text-[17.5px] text-slate-500 font-medium">
              {selectedRegional !== 'all' && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#EFF6FF] text-[#1D4ED8] text-[15.5px] font-bold">
                  <span>เขต: {selectedRegional}</span>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedRegional('all');
                      setCurrentPage(1);
                    }}
                    className="hover:text-[#DC2626] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              )}
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>
                  แสดง <strong className="text-slate-800 font-bold">{showingStart} – {showingEnd}</strong> จาก{' '}
                  <strong className="text-slate-800 font-bold">{totalItems.toLocaleString()}</strong> รายการ
                </span>
              </span>
            </div>
          </div>

          {/* Modern Enterprise Data Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[1120px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E8EDF5] text-[#475569] font-bold text-[18.5px] select-none">
                  <th className="py-3.5 pl-6 pr-4 whitespace-nowrap">รหัสพนักงาน</th>
                  <th className="py-3.5 px-5 whitespace-nowrap min-w-[240px]">ชื่อ-นามสกุล</th>
                  <th className="py-3.5 px-5 whitespace-nowrap min-w-[270px]">หลักสูตร / รายวิชา</th>
                  <th className="py-3.5 px-3 text-center whitespace-nowrap">Pre-Test</th>
                  <th className="py-3.5 px-3 text-center whitespace-nowrap">Post-Test</th>
                  <th className="py-3.5 px-4 text-center whitespace-nowrap">ผลการทดสอบ</th>
                  <th className="py-3.5 px-4 whitespace-nowrap">วันที่สอบ</th>
                  <th className="py-3.5 pl-4 pr-6 text-center whitespace-nowrap w-[160px]">จัดการ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F1F5F9]">
                {isLoading ? (
                  <tr>
                    <td colSpan={8} className="py-16 text-center">
                      <TblLoadingSpinner size={48} label="กำลังโหลดผลคะแนนการทดสอบ..." />
                    </td>
                  </tr>
                ) : paginatedData.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="py-16 text-center text-slate-400">
                      <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-200/80 flex items-center justify-center mx-auto mb-3">
                        <AlertCircle className="w-7 h-7 text-slate-400 stroke-[1.7]" />
                      </div>
                      <p className="text-[19px] font-bold text-slate-700">
                        ไม่พบรายการผลการเรียนตามเงื่อนไขที่กำหนด
                      </p>
                      <p className="text-[16px] text-slate-400 mt-1">
                        ลองเปลี่ยนคำค้นหา หรือกดปุ่ม "ล้างค่า" เพื่อแสดงรายการทั้งหมด
                      </p>
                      <button
                        type="button"
                        onClick={handleResetFilters}
                        className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EEF4FF] hover:bg-[#DBEAFE] text-[#1D74E8] border border-[#C7DCFF] text-[16px] font-bold transition-colors cursor-pointer"
                      >
                        <RotateCcw className="w-4 h-4" />
                        <span>ล้างตัวกรอง</span>
                      </button>
                    </td>
                  </tr>
                ) : (
                  paginatedData.map((item) => {
                    const isPassed = item.status === 'passed';
                    const isFailed = item.status === 'failed';
                    const isInProgress = item.status === 'in_progress';

                    return (
                      <tr
                        key={item.id}
                        onClick={() => setHighlightedRowId(item.id)}
                        className="group transition-all duration-150 cursor-pointer bg-white hover:bg-[#F5F9FF]/80 border-l-[3px] border-l-transparent hover:border-l-[#1D74E8]"
                      >
                        {/* 1. รหัสพนักงาน */}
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
                            <div className="w-11 h-11 rounded-full bg-[#EFF6FF] text-[#1D4ED8] flex items-center justify-center shrink-0 ring-2 ring-white shadow-xs font-bold text-[18px] group-hover:bg-[#1D74E8] group-hover:text-white transition-colors">
                              <span>{item.initial || 'พข'}</span>
                            </div>
                            <div className="min-w-0">
                              <h4 className="text-[20.5px] font-bold text-[#0F172A] leading-snug group-hover:text-[#1D74E8] transition-colors truncate">
                                {item.name}
                              </h4>
                              <p className="text-[16.5px] font-medium text-[#64748B] mt-0.5 leading-snug truncate">
                                {item.dept}
                                {item.regional ? ` • ${item.regional}` : ''}
                              </p>
                            </div>
                          </div>
                        </td>

                        {/* 3. หลักสูตร / รายวิชา */}
                        <td
                          onClick={() => setViewItem(item)}
                          className="py-4 px-5"
                        >
                          <div className="min-w-0 space-y-1">
                            <h4 className="text-[20px] font-bold text-[#0F172A] leading-snug truncate">
                              {item.courseName}
                            </h4>
                            {item.courseDetail && (
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[15.5px] font-medium leading-snug max-w-full truncate">
                                {item.courseDetail}
                              </span>
                            )}
                          </div>
                        </td>

                        {/* 4. Pre-Test */}
                        <td
                          onClick={() => setViewItem(item)}
                          className="py-4 px-3 text-center font-mono text-[19px] font-bold text-slate-700 whitespace-nowrap"
                        >
                          {item.preTest}
                          <span className="text-slate-400 text-[15.5px] font-normal">/100</span>
                        </td>

                        {/* 5. Post-Test */}
                        <td
                          onClick={() => setViewItem(item)}
                          className="py-4 px-3 text-center font-mono text-[19px] whitespace-nowrap"
                        >
                          <span
                            className={`inline-flex items-baseline px-2.5 py-0.5 rounded-lg font-bold border ${
                              isPassed
                                ? 'bg-emerald-50 text-[#059669] border-emerald-200/80'
                                : isFailed
                                ? 'bg-rose-50 text-[#DC2626] border-rose-200/80'
                                : isInProgress
                                ? 'bg-blue-50 text-[#1D4ED8] border-blue-200/80'
                                : 'bg-slate-100 text-slate-600 border-slate-200'
                            }`}
                          >
                            <span>{item.postTest}</span>
                            <span className="text-[15px] font-normal opacity-70 ml-0.5">/100</span>
                          </span>
                        </td>

                        {/* 6. ผลการทดสอบ */}
                        <td
                          onClick={() => setViewItem(item)}
                          className="py-4 px-4 text-center whitespace-nowrap"
                        >
                          {isPassed ? (
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[16.5px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                              <span className="w-2 h-2 rounded-full bg-emerald-500" />
                              <span>{item.statusLabel || 'ผ่าน'}</span>
                            </span>
                          ) : isFailed ? (
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[16.5px] font-bold bg-rose-50 text-rose-700 border border-rose-200/80">
                              <span className="w-2 h-2 rounded-full bg-rose-500" />
                              <span>{item.statusLabel || 'ไม่ผ่าน'}</span>
                            </span>
                          ) : isInProgress ? (
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[16.5px] font-bold bg-blue-50 text-[#1D4ED8] border border-blue-200/80">
                              <span className="w-2 h-2 rounded-full bg-[#1D74E8]" />
                              <span>{item.statusLabel || 'กำลังอบรม'}</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[16.5px] font-bold bg-slate-100 text-slate-600 border border-slate-200">
                              <span className="w-2 h-2 rounded-full bg-slate-400" />
                              <span>{item.statusLabel || 'ยังไม่เรียน'}</span>
                            </span>
                          )}
                        </td>

                        {/* 7. วันที่สอบ */}
                        <td
                          onClick={() => setViewItem(item)}
                          className="py-4 px-4 whitespace-nowrap"
                        >
                          <div className="inline-flex items-center gap-2 text-[17.5px] font-semibold text-slate-700">
                            <span className="w-8 h-8 rounded-lg bg-slate-100 group-hover:bg-blue-100/70 text-slate-500 group-hover:text-[#1D74E8] flex items-center justify-center transition-colors shrink-0">
                              <Calendar className="w-4 h-4" />
                            </span>
                            <span>{item.testDate}</span>
                          </div>
                        </td>

                        {/* 8. จัดการ */}
                        <td className="py-4 pl-4 pr-6 text-center whitespace-nowrap">
                          <div className="inline-flex items-center justify-center gap-1.5">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setHighlightedRowId(item.id);
                                setViewItem(item);
                              }}
                              title="ดูรายละเอียดผลการทดสอบ"
                              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#1D74E8] border border-[#BFDBFE] hover:border-[#1D74E8] text-[#1D74E8] hover:text-white text-[16.5px] font-bold transition-all duration-150 cursor-pointer active:scale-[0.96]"
                            >
                              <Eye className="w-4 h-4 shrink-0" />
                              <span>ดู</span>
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setHighlightedRowId(item.id);
                                handleOpenEdit(item);
                              }}
                              title="แก้ไขคะแนนและข้อมูลการสอบ"
                              className="w-9.5 h-9.5 rounded-xl bg-[#FFFBEB] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] inline-flex items-center justify-center transition-all duration-150 cursor-pointer active:scale-[0.96]"
                            >
                              <Edit3 className="w-4.5 h-4.5" />
                            </button>

                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setHighlightedRowId(item.id);
                                setDeleteItemTarget(item);
                              }}
                              title="ลบรายการนี้"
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

          {/* Integrated Footer Pagination Bar */}
          <div className="px-6 py-3.5 bg-[#FAFBFD] border-t border-[#EEF2F6] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[17.5px] text-slate-600">
            <div>
              แสดง{' '}
              <span className="font-bold text-slate-800">
                {showingStart} – {showingEnd}
              </span>{' '}
              จากทั้งหมด{' '}
              <span className="font-bold text-slate-800">{totalItems.toLocaleString()}</span> รายการ
            </div>

            <div className="flex items-center gap-1.5 self-center sm:self-auto">
              <button
                type="button"
                disabled={currentPage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200/70 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าก่อนหน้า"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((page) => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                .map((page, idx, arr) => {
                  const prev = arr[idx - 1];
                  const showEllipsis = prev && page - prev > 1;
                  return (
                    <React.Fragment key={page}>
                      {showEllipsis && (
                        <span className="px-1 text-slate-400 font-bold select-none">...</span>
                      )}
                      <button
                        type="button"
                        onClick={() => setCurrentPage(page)}
                        className={`min-w-[32px] h-[32px] px-2.5 rounded-lg text-[17px] font-bold transition-colors cursor-pointer ${
                          currentPage === page
                            ? 'text-white bg-[#1D74E8] shadow-2xs'
                            : 'text-slate-600 hover:bg-slate-200/70'
                        }`}
                      >
                        {page}
                      </button>
                    </React.Fragment>
                  );
                })}

              <button
                type="button"
                disabled={currentPage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="p-1.5 rounded-lg text-slate-600 hover:bg-slate-200/70 disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าถัดไป"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-auto">
              <span className="text-slate-500">รายการต่อหน้า</span>
              <div className="relative">
                <select
                  value={rowsPerPage}
                  onChange={(e) => {
                    setRowsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="appearance-none pl-3 pr-7 py-1 bg-white border border-slate-200 rounded-lg text-[17px] font-bold text-slate-800 focus:outline-none focus:border-[#1D74E8] cursor-pointer"
                >
                  <option value={8}>8</option>
                  <option value={16}>16</option>
                  <option value={24}>24</option>
                  <option value={50}>50</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-slate-500 absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* 6. MODAL 1: เพิ่มคะแนน (Manual Single Entry Modal)                      */}
      {/* ===================================================================== */}
      {isManualModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150 max-h-[92vh] flex flex-col">
            <div className="px-6 py-4 bg-[#142B4A] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <Plus className="w-5 h-5 text-sky-400" />
                <h3 className="text-[22px] font-bold">เพิ่มผลคะแนนการเรียน (Manual Entry)</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsManualModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveManualScore} className="p-6 space-y-4 overflow-y-auto flex-1 text-[18px]">
              {/* Employee Selection */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <span className="text-[17px] font-bold text-[#142B4A] flex items-center gap-1.5">
                  <UserCheck className="w-4.5 h-4.5 text-[#2563EB]" />
                  <span>ข้อมูลพนักงาน</span>
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">รหัสพนักงาน *</label>
                    <select
                      value={manualFormData.empId}
                      onChange={(e) => handleManualEmpChange(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono font-semibold"
                    >
                      {EMPLOYEE_DIRECTORY.map((e) => (
                        <option key={e.empId} value={e.empId}>
                          {e.empId} - {e.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">ชื่อ-นามสกุล</label>
                    <input
                      type="text"
                      readOnly
                      value={manualFormData.name}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-100/80 font-bold text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">หน่วยงาน / แผนก</label>
                    <input
                      type="text"
                      readOnly
                      value={manualFormData.dept}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-100/80 text-slate-700 text-[16px]"
                    />
                  </div>
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">Regional (ภูมิภาค)</label>
                    <input
                      type="text"
                      readOnly
                      value={manualFormData.regional}
                      className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-slate-100/80 font-semibold text-blue-700 text-[16px]"
                    />
                  </div>
                </div>
              </div>

              {/* Course & Scores */}
              <div className="space-y-3">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 block mb-1">หลักสูตร / รายวิชา *</label>
                  <select
                    value={manualFormData.courseName}
                    onChange={(e) => handleManualCourseChange(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white font-semibold"
                  >
                    {COURSE_DIRECTORY.map((c) => (
                      <option key={c.courseName} value={c.courseName}>
                        {c.courseName} ({c.defaultHours} ชม.)
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">คะแนน Pre-Test (เต็ม 100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      required
                      value={manualFormData.preTest}
                      onChange={(e) => setManualFormData((p) => ({ ...p, preTest: Number(e.target.value) }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-[19px]"
                    />
                  </div>
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">คะแนน Post-Test (เต็ม 100)</label>
                    <input
                      type="number"
                      min="0"
                      max="100"
                      required
                      value={manualFormData.postTest}
                      onChange={(e) => setManualFormData((p) => ({ ...p, postTest: Number(e.target.value) }))}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-[19px]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">วันที่ทำ Pre-Test</label>
                    <input
                      type="date"
                      value={manualFormData.preTestDate}
                      onChange={(e) => setManualFormData((p) => ({ ...p, preTestDate: e.target.value }))}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-[16px]"
                    />
                  </div>
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">วันที่ทำ Post-Test</label>
                    <input
                      type="date"
                      value={manualFormData.postTestDate}
                      onChange={(e) => setManualFormData((p) => ({ ...p, postTestDate: e.target.value }))}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-[16px]"
                    />
                  </div>
                  <div>
                    <label className="text-[16px] font-semibold text-slate-700 block mb-1">ชั่วโมงเรียน</label>
                    <input
                      type="number"
                      min="1"
                      max="100"
                      value={manualFormData.trainingHours}
                      onChange={(e) => setManualFormData((p) => ({ ...p, trainingHours: Number(e.target.value) }))}
                      className="w-full px-3 py-1.5 rounded-xl border border-slate-300 font-mono font-bold text-[16px]"
                    />
                  </div>
                </div>

                {/* Status Preview */}
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-[16px]">
                  <span className="text-slate-600 font-medium">เกณฑ์มาตรฐานผ่าน:</span>
                  <span className="text-slate-500 font-medium">คะแนน Post-Test ≥ 70</span>
                  <span
                    className={`px-3 py-0.5 rounded-full text-[15px] font-bold ${
                      manualFormData.postTest >= 70
                        ? 'bg-emerald-50 text-[#059669] border border-emerald-200'
                        : 'bg-rose-50 text-[#DC2626] border border-rose-200'
                    }`}
                  >
                    {manualFormData.postTest >= 70 ? '● ผ่านเกณฑ์' : '● ไม่ผ่านเกณฑ์'}
                  </span>
                </div>

                <div>
                  <label className="text-[16px] font-semibold text-slate-700 block mb-1">หมายเหตุ (ถ้ามี)</label>
                  <input
                    type="text"
                    placeholder="เช่น ผ่านเกณฑ์รอบแรก หรือรอทดสอบเพิ่มเติม"
                    value={manualFormData.note}
                    onChange={(e) => setManualFormData((p) => ({ ...p, note: e.target.value }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-[16px]"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsManualModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[18px] font-medium transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[19px] font-bold shadow-xs transition-colors cursor-pointer"
                >
                  บันทึกคะแนน
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 7. MODAL 2: ระบบนำเข้าข้อมูลด้วย Excel (.xlsx)                        */}
      {/* ===================================================================== */}
      <GradesExcelImportModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImportSuccess={handleExcelImportSuccess}
        showToast={showToast}
      />

      <UploadedExcelFilesModal
        isOpen={isUploadedFilesOpen}
        onClose={() => setIsUploadedFilesOpen(false)}
        scope="grades"
        onFilesCountChange={setUploadedFilesCount}
        showToast={showToast}
      />

      {/* ===================================================================== */}
      {/* 8. MODAL 3: เพิ่มคะแนนแบบหลายรายการ (Bulk Records)                     */}
      {/* ===================================================================== */}
      {isBulkModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-4xl w-full shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150 max-h-[92vh] flex flex-col">
            <div className="px-6 py-4 bg-[#142B4A] text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <Users className="w-5 h-5 text-sky-400" />
                <h3 className="text-[22px] font-bold">เพิ่มคะแนนแบบหลายรายการ (Bulk Records)</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsBulkModalOpen(false)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBulkScores} className="p-6 overflow-y-auto flex-1 space-y-4 text-[17px]">
              {bulkFormError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[16px] flex items-center gap-2">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{bulkFormError}</span>
                </div>
              )}

              <div className="border border-slate-200 rounded-xl overflow-x-auto">
                <table className="w-full text-left text-[16px] min-w-[760px]">
                  <thead className="bg-slate-100 text-slate-700 font-bold">
                    <tr>
                      <th className="py-2.5 px-3 w-10 text-center">#</th>
                      <th className="py-2.5 px-3 min-w-[180px]">พนักงาน</th>
                      <th className="py-2.5 px-3 min-w-[200px]">หลักสูตร</th>
                      <th className="py-2.5 px-2 text-center w-24">PRE (100)</th>
                      <th className="py-2.5 px-2 text-center w-24">POST (100)</th>
                      <th className="py-2.5 px-2 text-center w-28">วันที่สอบ</th>
                      <th className="py-2.5 px-2 text-center w-20">ชม.</th>
                      <th className="py-2.5 px-2 text-center w-12">ลบ</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {bulkRows.map((row, index) => (
                      <tr key={row.id} className="hover:bg-slate-50">
                        <td className="py-2 px-3 text-center text-slate-400 font-mono">{index + 1}</td>
                        <td className="py-2 px-3">
                          <select
                            value={row.empId}
                            onChange={(e) => handleBulkRowChange(row.id, 'empId', e.target.value)}
                            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-[15px] font-semibold bg-white"
                          >
                            {EMPLOYEE_DIRECTORY.map((e) => (
                              <option key={e.empId} value={e.empId}>
                                {e.empId} - {e.name} ({e.regional})
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-2 px-3">
                          <select
                            value={row.courseName}
                            onChange={(e) => handleBulkRowChange(row.id, 'courseName', e.target.value)}
                            className="w-full px-2 py-1.5 rounded-lg border border-slate-300 text-[15px] bg-white"
                          >
                            {COURSE_DIRECTORY.map((c) => (
                              <option key={c.courseName} value={c.courseName}>
                                {c.courseName}
                              </option>
                            ))}
                          </select>
                        </td>
                        <td className="py-2 px-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            required
                            value={row.preTest}
                            onChange={(e) => handleBulkRowChange(row.id, 'preTest', Number(e.target.value))}
                            className="w-full px-1.5 py-1 text-center rounded-lg border border-slate-300 font-mono font-bold"
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <input
                            type="number"
                            min="0"
                            max="100"
                            required
                            value={row.postTest}
                            onChange={(e) => handleBulkRowChange(row.id, 'postTest', Number(e.target.value))}
                            className="w-full px-1.5 py-1 text-center rounded-lg border border-slate-300 font-mono font-bold text-emerald-600"
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <input
                            type="date"
                            value={row.testDate}
                            onChange={(e) => handleBulkRowChange(row.id, 'testDate', e.target.value)}
                            className="w-full px-1 py-1 rounded-lg border border-slate-300 text-[14px]"
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <input
                            type="number"
                            min="1"
                            max="50"
                            value={row.trainingHours}
                            onChange={(e) => handleBulkRowChange(row.id, 'trainingHours', Number(e.target.value))}
                            className="w-full px-1 py-1 text-center rounded-lg border border-slate-300 font-mono"
                          />
                        </td>
                        <td className="py-2 px-2 text-center">
                          <button
                            type="button"
                            onClick={() => handleRemoveBulkRow(row.id)}
                            className="p-1 rounded text-slate-400 hover:text-rose-600 hover:bg-rose-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleAddBulkRow}
                  className="px-4 py-2 rounded-xl border border-dashed border-[#2563EB] text-[#2563EB] hover:bg-blue-50 text-[17px] font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-4.5 h-4.5" />
                  <span>+ เพิ่มแถวใหม่</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsBulkModalOpen(false)}
                    className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[18px] font-medium cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[19px] font-bold shadow-xs cursor-pointer"
                  >
                    บันทึกทั้งหมด ({bulkRows.length} รายการ)
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 9. MODAL 4: แก้ไขคะแนนสอบ (Edit Modal)                                 */}
      {/* ===================================================================== */}
      {editItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="px-6 py-4 bg-[#2563EB] text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5" />
                <h3 className="text-[22px] font-bold">แก้ไขคะแนนและข้อมูลการสอบ</h3>
              </div>
              <button
                type="button"
                onClick={() => setEditItem(null)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEditScore} className="p-6 space-y-4 text-[18px]">
              <div>
                <span className="font-mono text-[16px] font-bold text-[#2563EB] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {editItem.empId}
                </span>
                <h4 className="text-[22px] font-bold text-slate-900 mt-1">{editItem.name}</h4>
                <p className="text-[16px] text-slate-500">{editItem.dept} • {editItem.regional}</p>
              </div>

              {/* Course Selection */}
              <div>
                <label className="text-[16.5px] font-semibold text-slate-700 block mb-1">หลักสูตร / รายวิชา</label>
                <select
                  value={editFormData.courseName}
                  onChange={(e) => setEditFormData((p) => ({ ...p, courseName: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 font-semibold bg-white"
                >
                  {COURSE_DIRECTORY.map((c) => (
                    <option key={c.courseName} value={c.courseName}>
                      {c.courseName}
                    </option>
                  ))}
                </select>
              </div>

              {/* Pre / Post Scores */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[16.5px] font-semibold text-slate-700 block mb-1">Pre-Test (เต็ม 100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={editFormData.preTest}
                    onChange={(e) => setEditFormData((p) => ({ ...p, preTest: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-[19px]"
                  />
                </div>
                <div>
                  <label className="text-[16.5px] font-semibold text-slate-700 block mb-1">Post-Test (เต็ม 100)</label>
                  <input
                    type="number"
                    min="0"
                    max="100"
                    required
                    value={editFormData.postTest}
                    onChange={(e) => setEditFormData((p) => ({ ...p, postTest: Number(e.target.value) }))}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 font-mono font-bold text-[19px] text-emerald-600"
                  />
                </div>
              </div>

              {/* Dates & Hours */}
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[15.5px] font-semibold text-slate-700 block mb-1">วันที่ทำ Pre-Test</label>
                  <input
                    type="text"
                    value={editFormData.preTestDate}
                    onChange={(e) => setEditFormData((p) => ({ ...p, preTestDate: e.target.value }))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-[16px]"
                  />
                </div>
                <div>
                  <label className="text-[15.5px] font-semibold text-slate-700 block mb-1">วันที่ทำ Post-Test</label>
                  <input
                    type="text"
                    value={editFormData.postTestDate}
                    onChange={(e) => setEditFormData((p) => ({ ...p, postTestDate: e.target.value }))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-300 text-[16px]"
                  />
                </div>
                <div>
                  <label className="text-[15.5px] font-semibold text-slate-700 block mb-1">ชั่วโมงเรียน</label>
                  <input
                    type="number"
                    min="1"
                    max="100"
                    value={editFormData.trainingHours}
                    onChange={(e) => setEditFormData((p) => ({ ...p, trainingHours: Number(e.target.value) }))}
                    className="w-full px-3 py-1.5 rounded-xl border border-slate-300 font-mono font-bold text-[16px]"
                  />
                </div>
              </div>

              {/* Status Preview */}
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between text-[16px]">
                <span className="text-slate-600 font-medium">เกณฑ์มาตรฐานผ่าน:</span>
                <span className="text-slate-500 font-medium">คะแนน Post-Test ≥ 70</span>
                <span
                  className={`px-3 py-0.5 rounded-full text-[14.5px] font-bold ${
                    editFormData.postTest >= 70
                      ? 'bg-emerald-50 text-[#059669] border border-emerald-200'
                      : 'bg-rose-50 text-[#DC2626] border border-rose-200'
                  }`}
                >
                  {editFormData.postTest >= 70 ? '● ผ่าน' : '● ไม่ผ่าน'}
                </span>
              </div>

              <div>
                <label className="text-[16px] font-semibold text-slate-700 block mb-1">หมายเหตุ</label>
                <input
                  type="text"
                  value={editFormData.note}
                  onChange={(e) => setEditFormData((p) => ({ ...p, note: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-[16px]"
                />
              </div>

              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setEditItem(null)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[18px] font-medium"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[19px] font-bold shadow-xs cursor-pointer"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 10. MODAL 5: ดูรายละเอียดผลการเรียน (Detailed Transcript)               */}
      {/* ===================================================================== */}
      {viewItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-lg w-full shadow-2xl border border-slate-200 overflow-hidden">
            <div className="px-6 py-4 bg-gradient-to-r from-[#142B4A] to-[#1E3A8A] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Award className="w-5 h-5 text-sky-300" />
                <h3 className="text-[22px] font-bold">ใบบันทึกผลการทดสอบมาตรฐาน TBL</h3>
              </div>
              <button
                type="button"
                onClick={() => setViewItem(null)}
                className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-[18px]">
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <span className="font-mono text-[16px] font-bold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded border border-blue-200">
                    {viewItem.empId}
                  </span>
                  <h4 className="text-[22px] font-bold text-slate-900 mt-1">{viewItem.name}</h4>
                  <p className="text-[16px] text-slate-500">{viewItem.dept} • {viewItem.regional}</p>
                </div>
                <div className="text-right">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[15.5px] font-bold ${
                      viewItem.status === 'passed'
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                        : 'bg-rose-50 text-rose-700 border border-rose-200'
                    }`}
                  >
                    {viewItem.status === 'passed' ? '● ผ่านเกณฑ์' : '● ไม่ผ่านเกณฑ์'}
                  </span>
                  <div className="text-[15px] text-slate-400 mt-1">{viewItem.testDate}</div>
                </div>
              </div>

              {/* Course Info */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-[15px] font-semibold text-slate-500 uppercase tracking-wide">
                  รายวิชาที่เข้าสอบ ({viewItem.trainingHours || 8} ชั่วโมงเรียน)
                </span>
                <div className="text-[19px] font-bold text-slate-800">{viewItem.courseName}</div>
                <div className="text-[15px] text-slate-500">{viewItem.courseDetail}</div>
              </div>

              {/* Score Comparison Box */}
              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[15px] text-slate-500 font-medium block">ก่อนอบรม (Pre-Test)</span>
                  <div className="flex items-baseline justify-center gap-1 mt-1">
                    <span className="text-[28px] font-bold font-mono text-slate-700 leading-tight">
                      {viewItem.preTest}
                    </span>
                    <span className="text-[14px] text-slate-400">/ 100</span>
                  </div>
                </div>
                <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <span className="text-[15px] text-slate-500 font-medium block">หลังอบรม (Post-Test)</span>
                  <div className="flex items-baseline justify-center gap-1 mt-1">
                    <span
                      className={`text-[28px] font-bold font-mono leading-tight ${
                        viewItem.status === 'passed' ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {viewItem.postTest}
                    </span>
                    <span className="text-[14px] text-slate-400">/ 100</span>
                  </div>
                </div>
              </div>

              {viewItem.note && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[16px] text-slate-600">
                  <strong>หมายเหตุ: </strong> {viewItem.note}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => {
                  if (showToast) showToast(`กำลังพิมพ์รายงานผลการสอบของ ${viewItem.name}`);
                  setViewItem(null);
                }}
                className="px-4 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-[17px] flex items-center gap-2 cursor-pointer transition-colors shadow-2xs"
              >
                <Printer className="w-4.5 h-4.5 text-slate-500" />
                <span>พิมพ์รายงานผล</span>
              </button>

              <button
                type="button"
                onClick={() => setViewItem(null)}
                className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-semibold text-[17px] cursor-pointer transition-colors shadow-xs"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================================================================== */}
      {/* 11. MODAL 6: ยืนยันการลบ (Delete Confirmation Dialog)                   */}
      {/* ===================================================================== */}
      {deleteItemTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#142B4A]">
                  ยืนยันการลบผลการเรียน
                </h3>
                <p className="text-[16px] text-[#64748B]">
                  การกระทำนี้จะลบข้อมูลออกจากระบบ
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-[17px] text-slate-700 leading-snug">
              คุณแน่ใจหรือไม่ว่าต้องการลบผลการเรียนของ{' '}
              <span className="font-bold text-[#142B4A]">"{deleteItemTarget.name}"</span> ในวิชา{' '}
              <span className="font-semibold text-slate-800">"{deleteItemTarget.courseName}"</span> ?
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteItemTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[18px] font-medium transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[18px] font-bold shadow-xs transition-colors cursor-pointer"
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
