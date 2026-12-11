import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  ShieldCheck,
  Search,
  Layers,
  ChevronDown,
  Clock,
  Calendar,
  Eye,
  FileText,
  SquarePen,
  X,
  CheckCircle2,
  AlertCircle,
  Download,
  Check,
  Upload,
  FileUp,
  ExternalLink,
  Trash2,
  Image as ImageIcon,
  FileSpreadsheet,
  Globe,
  RefreshCw
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';
import {
  DEFAULT_TERMS_DOCUMENTS,
  DEFAULT_ACCEPTANCE_LOGS,
  TERMS_UPDATED_EVENT,
  fetchTermsStore,
  createTermsDocument,
  updateTermsDocument,
  activateTermsDocument,
  deleteTermsDocument,
  fileToBase64,
  formatFileSize,
  resolveTermsFileUrl
} from '../services/termsService';

const ALLOWED_EXTENSIONS = ['pdf', 'doc', 'docx', 'png', 'jpg', 'jpeg', 'webp', 'txt'];
const MAX_FILE_BYTES = 20 * 1024 * 1024; // 20 MB

const CATEGORY_OPTIONS = [
  'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
  'ข้อตกลงการใช้งานระบบ',
  'แนวปฏิบัติความปลอดภัย',
  'เงื่อนไขการประเมิน'
];

function getFileExtension(fileName = '') {
  const m = String(fileName).match(/\.([a-zA-Z0-9]+)$/);
  return m ? m[1].toLowerCase() : '';
}

function isImageExt(ext = '') {
  return ['png', 'jpg', 'jpeg', 'webp'].includes(String(ext).toLowerCase());
}

function isPdfExt(ext = '') {
  return String(ext).toLowerCase() === 'pdf';
}

function getFileBadgeStyle(ext = '') {
  const clean = String(ext).toLowerCase();
  if (clean === 'pdf') return 'bg-rose-50 text-rose-700 border-rose-200';
  if (clean === 'doc' || clean === 'docx') return 'bg-blue-50 text-blue-700 border-blue-200';
  if (isImageExt(clean)) return 'bg-teal-50 text-teal-700 border-teal-200';
  return 'bg-slate-100 text-slate-700 border-slate-200';
}

function getCategoryBadgeClass(category) {
  if (category?.includes('PDPA') || category?.includes('คุ้มครองข้อมูล')) {
    return 'bg-[#EFF6FF] text-[#1D4ED8] border-[#BFDBFE]';
  }
  if (category?.includes('ความปลอดภัย')) {
    return 'bg-amber-50 text-amber-800 border-amber-200';
  }
  if (category?.includes('ประเมิน')) {
    return 'bg-teal-50 text-teal-800 border-teal-200';
  }
  return 'bg-sky-50 text-sky-700 border-sky-200';
}

function formatTodayThaiShort() {
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const now = new Date();
  return `${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear() + 543}`;
}

export default function AdminTerms({ showToast, currentUser }) {
  // Documents & Acceptance Logs State
  const [documents, setDocuments] = useState(DEFAULT_TERMS_DOCUMENTS);
  const [acceptanceLogs, setAcceptanceLogs] = useState(DEFAULT_ACCEPTANCE_LOGS);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'published' | 'draft' | 'archived'
  const [categoryFilter, setCategoryFilter] = useState('all');

  // Modal State
  const [selectedDoc, setSelectedDoc] = useState(null); // Detail / Preview Modal
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingDoc, setEditingDoc] = useState(null);
  const [showHistoryModal, setShowHistoryModal] = useState(false);

  // Upload Drag & Drop State
  const fileInputRef = useRef(null);
  const [isDraggingFile, setIsDraggingFile] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const [pendingFile, setPendingFile] = useState(null); // { fileName, fileType, fileSize, fileExt, base64, dataUrl }
  const [removeExistingFile, setRemoveExistingFile] = useState(false);

  // Form State for Add/Edit
  const [formData, setFormData] = useState({
    title: '',
    category: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
    subtitle: '',
    effectiveDate: formatTodayThaiShort(),
    status: 'published',
    isCurrentActive: true,
    content: ''
  });

  // Load persisted PDPA documents from backend / localStorage
  const loadTerms = async () => {
    setIsLoading(true);
    try {
      const store = await fetchTermsStore();
      setDocuments(store.documents);
      setAcceptanceLogs(store.acceptanceLogs);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadTerms();
    const onExternalUpdate = () => loadTerms();
    window.addEventListener(TERMS_UPDATED_EVENT, onExternalUpdate);
    window.addEventListener('storage', onExternalUpdate);
    return () => {
      window.removeEventListener(TERMS_UPDATED_EVENT, onExternalUpdate);
      window.removeEventListener('storage', onExternalUpdate);
    };
  }, []);

  // Current Active Document (ฉบับปัจจุบันที่แสดงบนหน้าผู้ใช้)
  const currentActiveDoc = useMemo(() => {
    return (
      documents.find((d) => d.isCurrentActive && d.status === 'published') ||
      documents.find((d) => d.isCurrentActive) ||
      documents.find((d) => d.status === 'published') ||
      documents[0] ||
      null
    );
  }, [documents]);

  // Filtered Documents
  const filteredDocuments = useMemo(() => {
    return documents.filter((doc) => {
      if (statusFilter !== 'all' && doc.status !== statusFilter) return false;
      if (categoryFilter !== 'all' && doc.category !== categoryFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = String(doc.title || '').toLowerCase().includes(q);
        const matchSubtitle = String(doc.subtitle || '').toLowerCase().includes(q);
        const matchCategory = String(doc.category || '').toLowerCase().includes(q);
        const matchAuthor = String(doc.editedBy || '').toLowerCase().includes(q);
        const matchFile = String(doc.fileName || '').toLowerCase().includes(q);
        if (!matchTitle && !matchSubtitle && !matchCategory && !matchAuthor && !matchFile) {
          return false;
        }
      }
      return true;
    });
  }, [documents, statusFilter, categoryFilter, searchQuery]);

  // Tab Counts
  const counts = useMemo(() => {
    return {
      all: documents.length,
      published: documents.filter((d) => d.status === 'published').length,
      draft: documents.filter((d) => d.status === 'draft').length,
      archived: documents.filter((d) => d.status === 'archived').length
    };
  }, [documents]);

  // File Selection Handler
  const handleProcessFile = async (file) => {
    setUploadError('');
    if (!file) return;

    const ext = getFileExtension(file.name);
    if (!ALLOWED_EXTENSIONS.includes(ext)) {
      setUploadError('รองรับเฉพาะไฟล์เอกสาร PDF, Word (.doc/.docx), รูปภาพ (.png/.jpg/.webp) หรือ .txt เท่านั้น');
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setUploadError(`ไฟล์มีขนาดใหญ่เกิน 20 MB (ขนาดไฟล์ของคุณคือ ${formatFileSize(file.size)})`);
      return;
    }

    try {
      const { base64, dataUrl } = await fileToBase64(file);
      setPendingFile({
        fileName: file.name,
        fileType: file.type || (ext === 'pdf' ? 'application/pdf' : ''),
        fileSize: file.size,
        fileExt: ext,
        base64,
        dataUrl
      });
      setRemoveExistingFile(false);

      // Auto-fill title from filename if user hasn't typed one yet
      setFormData((prev) => {
        if (prev.title.trim()) return prev;
        const cleanTitle = file.name.replace(/\.[^.]+$/, '').replace(/[_-]+/g, ' ').trim();
        return { ...prev, title: cleanTitle };
      });
    } catch (err) {
      setUploadError(err.message || 'ไม่สามารถอ่านไฟล์ได้');
    }
  };

  const handleFileInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleProcessFile(file);
    e.target.value = '';
  };

  const handleDropFile = (e) => {
    e.preventDefault();
    setIsDraggingFile(false);
    const file = e.dataTransfer?.files?.[0];
    if (file) handleProcessFile(file);
  };

  // Open Add Modal
  const handleOpenAdd = () => {
    setEditingDoc(null);
    setPendingFile(null);
    setRemoveExistingFile(false);
    setUploadError('');
    setFormData({
      title: '',
      category: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
      subtitle: '',
      effectiveDate: formatTodayThaiShort(),
      status: 'published',
      isCurrentActive: true,
      content: ''
    });
    setShowAddModal(true);
  };

  // Open Edit Modal
  const handleOpenEdit = (doc) => {
    setEditingDoc(doc);
    setPendingFile(null);
    setRemoveExistingFile(false);
    setUploadError('');
    setFormData({
      title: doc.title || '',
      category: doc.category || 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
      subtitle: doc.subtitle || '',
      effectiveDate: doc.effectiveDate || formatTodayThaiShort(),
      status: doc.status || 'published',
      isCurrentActive: Boolean(doc.isCurrentActive),
      content: doc.content || ''
    });
    setShowAddModal(true);
  };

  // Save Add / Edit Document
  const handleSaveDocument = async (e) => {
    e.preventDefault();
    setUploadError('');

    if (!formData.title.trim()) {
      setUploadError('กรุณาระบุชื่อเอกสารข้อตกลง / PDPA');
      return;
    }

    const hasExistingFile = Boolean(editingDoc?.hasFile && !removeExistingFile);
    if (!pendingFile && !hasExistingFile && !formData.content.trim()) {
      setUploadError('กรุณาอัปโหลดไฟล์เอกสาร PDPA (PDF / DOCX / รูปภาพ) หรือกรอกรายละเอียดเพิ่มเติม');
      return;
    }

    setIsSaving(true);
    try {
      const payload = {
        title: formData.title.trim(),
        category: formData.category,
        subtitle: formData.subtitle.trim(),
        effectiveDate: formData.effectiveDate.trim() || formatTodayThaiShort(),
        status: formData.isCurrentActive ? 'published' : formData.status,
        isCurrentActive: Boolean(formData.isCurrentActive),
        content: formData.content.trim(),
        editedBy: currentUser?.name || 'ศิริพร วัฒนกุล',
        removeFile: removeExistingFile
      };

      if (pendingFile) {
        payload.fileName = pendingFile.fileName;
        payload.fileType = pendingFile.fileType;
        payload.fileSize = pendingFile.fileSize;
        payload.fileBase64 = pendingFile.base64;
        payload.localDataUrl = pendingFile.dataUrl;
      }

      if (editingDoc) {
        const res = await updateTermsDocument(editingDoc.id, payload);
        setDocuments(res.documents);
        if (selectedDoc && String(selectedDoc.id) === String(editingDoc.id)) {
          setSelectedDoc(res.document);
        }
        if (showToast) {
          showToast(
            formData.isCurrentActive
              ? `อัปเดตและเผยแพร่เอกสาร PDPA "${payload.title}" ขึ้นหน้าผู้ใช้เรียบร้อยแล้ว`
              : `อัปเดตเอกสาร "${payload.title}" เรียบร้อยแล้ว`
          );
        }
      } else {
        const res = await createTermsDocument(payload);
        setDocuments(res.documents);
        if (showToast) {
          showToast(
            formData.isCurrentActive
              ? `อัปโหลดเอกสาร PDPA "${payload.title}" และแสดงบนหน้าผู้ใช้เรียบร้อยแล้ว`
              : `เพิ่มเอกสารใหม่ "${payload.title}" เรียบร้อยแล้ว`
          );
        }
      }

      setShowAddModal(false);
    } catch (err) {
      setUploadError(err.message || 'ไม่สามารถบันทึกเอกสารได้ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsSaving(false);
    }
  };

  // One-click publish as active PDPA document shown on User Portal
  const handleSetCurrentActive = async (doc) => {
    try {
      const res = await activateTermsDocument(doc.id);
      setDocuments(res.documents);
      if (selectedDoc && String(selectedDoc.id) === String(doc.id)) {
        setSelectedDoc(res.document);
      }
      if (showToast) {
        showToast(`ตั้ง "${doc.title}" เป็นเอกสาร PDPA ฉบับปัจจุบันที่แสดงบนหน้าผู้ใช้แล้ว`);
      }
    } catch (err) {
      if (showToast) showToast(err.message || 'ไม่สามารถตั้งเป็นฉบับปัจจุบันได้');
    }
  };

  // Delete Document
  const handleDeleteDoc = async (doc) => {
    const confirmed = window.confirm(`ต้องการลบเอกสาร "${doc.title}" ใช่หรือไม่?`);
    if (!confirmed) return;
    try {
      const res = await deleteTermsDocument(doc.id);
      setDocuments(res.documents);
      if (selectedDoc && String(selectedDoc.id) === String(doc.id)) {
        setSelectedDoc(null);
      }
      if (showToast) showToast(`ลบเอกสาร "${doc.title}" เรียบร้อยแล้ว`);
    } catch (err) {
      if (showToast) showToast(err.message || 'ไม่สามารถลบเอกสารได้');
    }
  };

  return (
    <div className="space-y-5 font-thai text-[18px] text-slate-800 pb-12 animate-in fade-in duration-150">
      {/* =====================================================================
          UNIFIED CLEAN WHITE ENTERPRISE CANVAS
          ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_12px_rgba(15,23,42,0.03)] p-5 sm:p-7 space-y-6">
        {/* 1. PAGE HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-1">
          <AdminRibbonHeader
            icon={ShieldCheck}
            title="จัดการข้อตกลงและเงื่อนไข (PDPA)"
            badge="ซิงก์อัตโนมัติสู่หน้าผู้ใช้"
          />

          <div className="flex items-center gap-2.5 self-start md:self-auto">
            <button
              type="button"
              onClick={() => setShowHistoryModal(true)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#334155] rounded-xl text-[15.5px] font-bold transition-all cursor-pointer"
            >
              <Clock className="w-4 h-4 text-[#1D74E8]" />
              <span>ประวัติการยอมรับ</span>
            </button>

            <button
              type="button"
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-2 px-4.5 py-2.5 bg-[#1D74E8] hover:bg-[#155CC0] text-white rounded-xl text-[16px] font-bold shadow-[0_6px_18px_rgba(29,116,232,0.25)] hover:shadow-[0_8px_22px_rgba(29,116,232,0.32)] transition-all cursor-pointer active:scale-[0.98]"
            >
              <Upload className="w-4.5 h-4.5" />
              <span>อัปโหลดเอกสาร PDPA</span>
            </button>
          </div>
        </div>

        {/* 2. SEARCH & CATEGORY CONTROLS */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="relative w-full lg:w-[400px]">
            <Search className="w-4.5 h-4.5 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อเอกสาร PDPA, ชื่อไฟล์ หรือผู้แก้ไข..."
              className="w-full pl-10 pr-9 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[16px] font-normal text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-[#475569] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative">
              <Layers className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="appearance-none pl-10 pr-9 py-2.5 bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl text-[15.5px] font-semibold text-[#1E293B] hover:border-[#CBD5E1] focus:bg-white focus:outline-none focus:border-[#1D74E8] cursor-pointer"
              >
                <option value="all">ทุกประเภทเอกสาร</option>
                {CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              type="button"
              onClick={loadTerms}
              title="รีเฟรชรายการเอกสาร"
              className="p-2.5 bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] rounded-xl text-[#475569] transition-colors cursor-pointer"
            >
              <RefreshCw className={`w-4.5 h-4.5 ${isLoading ? 'animate-spin text-[#1D74E8]' : ''}`} />
            </button>
          </div>
        </div>

        {/* 4 & 5. UNIFIED ENTERPRISE DATA TABLE CARD (Underline Tabs + Enterprise Table) */}
        <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-10px_rgba(15,23,42,0.07)] overflow-hidden">
          {/* Integrated Underline Status Tabs + Live Summary */}
          <div className="px-5 sm:px-6 pt-3.5 bg-white border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
              {[
                { id: 'all', label: 'ทั้งหมด', count: counts.all },
                { id: 'published', label: 'เผยแพร่แล้ว', count: counts.published },
                { id: 'draft', label: 'ฉบับร่าง', count: counts.draft },
                { id: 'archived', label: 'เก็บถาวร', count: counts.archived }
              ].map((tab) => {
                const active = statusFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`relative pb-3.5 text-[18.5px] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                      active ? 'font-bold text-[#1D74E8]' : 'font-medium text-[#64748B] hover:text-[#0F172A]'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`inline-flex items-center justify-center min-w-[26px] h-[24px] px-2 rounded-full text-[14.5px] font-bold leading-none transition-colors ${
                        active ? 'bg-[#1D74E8] text-white shadow-2xs' : 'bg-[#F1F5F9] text-[#64748B]'
                      }`}
                    >
                      {tab.count}
                    </span>
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1D74E8] rounded-t-full" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 pb-3 text-[16.5px] text-[#64748B] whitespace-nowrap">
              <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
              <span>
                แสดง <strong className="text-[#0F172A]">{filteredDocuments.length}</strong> จาก{' '}
                <strong className="text-[#0F172A]">{counts.all}</strong> รายการ
              </span>
            </div>
          </div>

          {/* Enterprise Documents Table */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[980px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[17.5px] font-bold text-[#475569] select-none">
                  <th className="py-4 pl-6 pr-3 min-w-[330px]">ชื่อเอกสารข้อตกลง / ไฟล์แนบ PDPA</th>
                  <th className="py-4 px-3 min-w-[145px]">วันที่มีผล</th>
                  <th className="py-4 px-3 min-w-[190px] text-center">สถานะการเผยแพร่</th>
                  <th className="py-4 px-3 min-w-[155px]">ผู้ดำเนินการ</th>
                  <th className="py-4 px-3 min-w-[130px]">อัปเดตล่าสุด</th>
                  <th className="py-4 pl-3 pr-6 text-center min-w-[235px]">จัดการ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filteredDocuments.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-16 text-center text-[#64748B]">
                      <div className="w-14 h-14 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-3">
                        <FileText className="w-7 h-7 text-[#94A3B8]" />
                      </div>
                      <p className="text-[19px] font-bold text-[#334155]">ไม่พบเอกสารที่ตรงกับเงื่อนไข</p>
                      <p className="text-[16px] text-[#64748B] mt-1">ลองปรับคำค้นหา หรือกดปุ่ม "อัปโหลดเอกสาร PDPA" เพื่อเพิ่มเอกสารใหม่</p>
                    </td>
                  </tr>
                ) : (
                  filteredDocuments.map((doc) => {
                    const isPublished = doc.status === 'published';
                    const isDraft = doc.status === 'draft';
                    const isArchived = doc.status === 'archived';
                    const docFileUrl = doc.hasFile ? resolveTermsFileUrl(doc) : '';
                    const docDownloadUrl = doc.hasFile ? resolveTermsFileUrl(doc, { download: true }) : '';

                    return (
                      <tr
                        key={doc.id}
                        className={`group transition-colors duration-150 ${
                          doc.isCurrentActive
                            ? 'bg-[#F5F9FF]/60 hover:bg-[#EFF6FF]/80'
                            : 'bg-white hover:bg-[#F5F9FF]/75'
                        }`}
                      >
                        {/* Col 1: Title + Category + File Attachment Pill + Left Accent Bar */}
                        <td className="relative py-4.5 pl-6 pr-3 before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-transparent group-hover:before:bg-[#1D74E8] before:transition-colors">
                          <div className="space-y-2">
                            <div className="flex flex-wrap items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setSelectedDoc(doc)}
                                className="text-left text-[19px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-snug cursor-pointer"
                              >
                                {doc.title}
                              </button>
                              <span className={`text-[13.5px] font-bold px-2.5 py-0.5 rounded-lg border ${getCategoryBadgeClass(doc.category)}`}>
                                {doc.category}
                              </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                              {doc.hasFile ? (
                                <a
                                  href={docFileUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[14px] font-bold border hover:opacity-85 transition-opacity ${getFileBadgeStyle(doc.fileExt)}`}
                                >
                                  {isImageExt(doc.fileExt) ? (
                                    <ImageIcon className="w-3.5 h-3.5" />
                                  ) : (
                                    <FileText className="w-3.5 h-3.5" />
                                  )}
                                  <span className="truncate max-w-[230px]">{doc.fileName}</span>
                                  <span className="opacity-75">({formatFileSize(doc.fileSize)})</span>
                                  <ExternalLink className="w-3 h-3 opacity-70" />
                                </a>
                              ) : (
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[13.5px] font-medium bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0]">
                                  ข้อความเท่านั้น (ยังไม่มีไฟล์แนบ)
                                </span>
                              )}
                              {doc.subtitle && (
                                <span className="text-[15px] text-[#64748B] font-normal truncate max-w-[340px]">
                                  {doc.subtitle}
                                </span>
                              )}
                            </div>
                          </div>
                        </td>

                        {/* Col 2: Effective Date */}
                        <td className="py-4.5 px-3 whitespace-nowrap">
                          <div className="inline-flex items-center gap-2 text-[17px] font-bold text-[#1E293B]">
                            <span className="w-7 h-7 rounded-lg bg-[#F1F5F9] text-[#64748B] group-hover:bg-[#EFF6FF] group-hover:text-[#1D74E8] flex items-center justify-center transition-colors shrink-0">
                              <Calendar className="w-4 h-4" />
                            </span>
                            <span>{doc.effectiveDate}</span>
                          </div>
                        </td>

                        {/* Col 3: Publish Status */}
                        <td className="py-4.5 px-3 text-center">
                          <div className="inline-flex items-center justify-center gap-1.5 flex-wrap">
                            {isPublished && (
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[15.5px] font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                                <span>เผยแพร่แล้ว</span>
                              </span>
                            )}
                            {isDraft && (
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[15.5px] font-bold bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A]">
                                <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                                <span>ฉบับร่าง</span>
                              </span>
                            )}
                            {isArchived && (
                              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[15.5px] font-bold bg-[#F1F5F9] text-[#64748B] border border-[#CBD5E1]">
                                <span className="w-2 h-2 rounded-full bg-[#94A3B8]" />
                                <span>เก็บถาวร</span>
                              </span>
                            )}

                            {doc.isCurrentActive && (
                              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[13px] font-bold bg-[#1D74E8] text-white shadow-2xs">
                                <Globe className="w-3.5 h-3.5" />
                                <span>แสดงหน้าผู้ใช้</span>
                              </span>
                            )}
                          </div>
                        </td>

                        {/* Col 4: Editor */}
                        <td className="py-4.5 px-3 text-[17px] font-semibold text-[#334155]">
                          {doc.editedBy}
                        </td>

                        {/* Col 5: Last Edited */}
                        <td className="py-4.5 px-3 text-[16px] text-[#64748B] whitespace-nowrap">
                          {doc.lastEdited}
                        </td>

                        {/* Col 6: Tactile Pastel Action Buttons */}
                        <td className="py-4.5 pl-3 pr-6 text-center whitespace-nowrap">
                          <div className="inline-flex items-center justify-center gap-2">
                            <button
                              type="button"
                              title="ดูรายละเอียดและตัวอย่างไฟล์"
                              onClick={() => setSelectedDoc(doc)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#EFF6FF] text-[#1D74E8] border border-[#DBEAFE] hover:bg-[#1D74E8] hover:text-white hover:border-[#1D74E8] text-[15.5px] font-bold transition-all cursor-pointer active:scale-95"
                            >
                              <Eye className="w-4 h-4" />
                              <span>ดู</span>
                            </button>

                            {doc.hasFile && (
                              <a
                                href={docDownloadUrl}
                                download={doc.fileName || 'PDPA_Document'}
                                title="ดาวน์โหลดไฟล์เอกสาร"
                                className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] hover:bg-[#059669] hover:text-white hover:border-[#059669] transition-all active:scale-95"
                              >
                                <Download className="w-4 h-4" />
                              </a>
                            )}

                            {!doc.isCurrentActive && (
                              <button
                                type="button"
                                title="ตั้งเป็นเอกสาร PDPA แสดงหน้าผู้ใช้"
                                onClick={() => handleSetCurrentActive(doc)}
                                className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0] hover:bg-[#059669] hover:text-white hover:border-[#059669] transition-all cursor-pointer active:scale-95"
                              >
                                <CheckCircle2 className="w-4 h-4" />
                              </button>
                            )}

                            <button
                              type="button"
                              title="แก้ไขเอกสาร / เปลี่ยนไฟล์"
                              onClick={() => handleOpenEdit(doc)}
                              className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#FFFBEB] text-[#D97706] border border-[#FDE68A] hover:bg-[#F59E0B] hover:text-white hover:border-[#F59E0B] transition-all cursor-pointer active:scale-95"
                            >
                              <SquarePen className="w-4 h-4" />
                            </button>

                            <button
                              type="button"
                              title="ลบเอกสาร"
                              onClick={() => handleDeleteDoc(doc)}
                              className="w-10 h-10 inline-flex items-center justify-center rounded-xl bg-[#FFF1F2] text-[#E11D48] border border-[#FECDD3] hover:bg-[#E11D48] hover:text-white hover:border-[#E11D48] transition-all cursor-pointer active:scale-95"
                            >
                              <Trash2 className="w-4 h-4" />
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
        </div>
      </div>

      {/* =====================================================================
          MODAL 1: ดูรายละเอียดและตัวอย่างไฟล์เอกสาร PDPA (Detail & Preview Modal)
          ===================================================================== */}
      {selectedDoc && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-4xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 sm:p-6 border-b border-slate-200 flex items-start justify-between gap-4 bg-[#F8FAFC]">
              <div className="space-y-1.5 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`text-[12.5px] font-bold px-2.5 py-0.5 rounded-md border ${getCategoryBadgeClass(selectedDoc.category)}`}>
                    {selectedDoc.category}
                  </span>
                  {selectedDoc.isCurrentActive && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[12.5px] font-bold bg-[#1D74E8] text-white">
                      <Globe className="w-3 h-3" />
                      <span>กำลังแสดงหน้าผู้ใช้</span>
                    </span>
                  )}
                </div>
                <h3 className="text-[22px] font-bold text-slate-900 leading-tight">
                  {selectedDoc.title}
                </h3>
                {selectedDoc.subtitle && (
                  <p className="text-[15px] text-slate-500 font-normal">
                    {selectedDoc.subtitle}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-6 overflow-y-auto space-y-5 text-[16px]">
              {/* Meta Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-[#F8FAFC] p-3.5 rounded-xl border border-slate-200/80">
                <div>
                  <div className="text-[13px] text-slate-400 font-medium">วันที่มีผลบังคับใช้</div>
                  <div className="text-[15.5px] font-bold text-slate-800">{selectedDoc.effectiveDate}</div>
                </div>
                <div>
                  <div className="text-[13px] text-slate-400 font-medium">สถานะ</div>
                  <div className="text-[15.5px] font-bold text-slate-800">
                    {selectedDoc.status === 'published' ? 'เผยแพร่แล้ว' : selectedDoc.status === 'draft' ? 'ฉบับร่าง' : 'เก็บถาวร'}
                  </div>
                </div>
                <div>
                  <div className="text-[13px] text-slate-400 font-medium">ผู้ดำเนินการ</div>
                  <div className="text-[15.5px] font-bold text-slate-800">{selectedDoc.editedBy}</div>
                </div>
                <div>
                  <div className="text-[13px] text-slate-400 font-medium">อัปเดตล่าสุด</div>
                  <div className="text-[15.5px] font-bold text-slate-800">{selectedDoc.lastEdited}</div>
                </div>
              </div>

              {/* Uploaded Document File Preview Section */}
              {selectedDoc.hasFile && (
                <div className="space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl border border-[#BFDBFE] bg-[#F0F7FF]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white border border-[#BFDBFE] flex items-center justify-center text-[#1D74E8] shrink-0">
                        {isImageExt(selectedDoc.fileExt) ? <ImageIcon className="w-5 h-5" /> : <FileText className="w-5 h-5" />}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[#0F172A] truncate">{selectedDoc.fileName}</div>
                        <div className="text-[14px] text-[#475569]">
                          ไฟล์ {String(selectedDoc.fileExt || 'DOC').toUpperCase()} • ขนาด {formatFileSize(selectedDoc.fileSize)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={resolveTermsFileUrl(selectedDoc)}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-white border border-[#CBD5E1] hover:border-[#1D74E8] text-[#1E293B] hover:text-[#1D74E8] rounded-xl text-[14.5px] font-bold transition-all"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>เปิดดูเต็มจอ</span>
                      </a>
                      <a
                        href={resolveTermsFileUrl(selectedDoc, { download: true })}
                        download={selectedDoc.fileName || 'PDPA_Document'}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#1D74E8] hover:bg-[#155CC0] text-white rounded-xl text-[14.5px] font-bold transition-all"
                      >
                        <Download className="w-4 h-4" />
                        <span>ดาวน์โหลด</span>
                      </a>
                    </div>
                  </div>

                  {/* Embedded PDF Viewer */}
                  {isPdfExt(selectedDoc.fileExt) && (
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                      <iframe
                        src={resolveTermsFileUrl(selectedDoc)}
                        title={selectedDoc.title}
                        className="w-full h-[460px] bg-white"
                      />
                    </div>
                  )}

                  {/* Image Viewer */}
                  {isImageExt(selectedDoc.fileExt) && (
                    <div className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 p-3 flex justify-center">
                      <img
                        src={resolveTermsFileUrl(selectedDoc)}
                        alt={selectedDoc.title}
                        className="max-h-[480px] w-auto object-contain rounded-lg shadow-xs"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Text Summary / Notes (if present) */}
              {selectedDoc.content && (
                <div>
                  <label className="block text-[16px] font-bold text-slate-800 mb-2">
                    รายละเอียด / สรุปเนื้อหาข้อตกลง
                  </label>
                  <div className="bg-[#F8FAFC] border border-slate-200 rounded-xl p-4.5 whitespace-pre-line text-slate-700 leading-relaxed font-normal text-[16.5px]">
                    {selectedDoc.content}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 sm:p-5 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2.5 bg-[#F8FAFC]">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDoc(null);
                    handleOpenEdit(selectedDoc);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-[15.5px] font-bold transition-all cursor-pointer"
                >
                  <SquarePen className="w-4 h-4" />
                  <span>แก้ไข / เปลี่ยนไฟล์</span>
                </button>

                {!selectedDoc.isCurrentActive && (
                  <button
                    type="button"
                    onClick={() => handleSetCurrentActive(selectedDoc)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-[15.5px] font-bold transition-all cursor-pointer"
                  >
                    <Globe className="w-4 h-4" />
                    <span>ตั้งเป็นฉบับแสดงหน้าผู้ใช้</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSelectedDoc(null)}
                className="px-5 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl text-[16px] font-bold transition-colors cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: อัปโหลด / แก้ไขเอกสาร PDPA (Document Upload Modal)
          ===================================================================== */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Header */}
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-[#F8FAFC]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D74E8] flex items-center justify-center">
                  {editingDoc ? <SquarePen className="w-5 h-5" /> : <FileUp className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-[20px] font-bold text-[#0F172A] leading-tight">
                    {editingDoc ? 'แก้ไขเอกสารข้อตกลง / PDPA' : 'อัปโหลดเอกสารข้อตกลง PDPA ใหม่'}
                  </h3>
                  <p className="text-[14.5px] text-[#64748B] font-normal">
                    แนบไฟล์เอกสาร PDPA เพื่อให้แสดงผลบนหน้าผู้ใช้งานของระบบโดยอัตโนมัติ
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form Body */}
            <form onSubmit={handleSaveDocument} className="p-5 sm:p-6 overflow-y-auto space-y-4.5 text-[16px]">
              {/* Error Banner */}
              {uploadError && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[15px] font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{uploadError}</span>
                </div>
              )}

              {/* STEP 1: DRAG & DROP PDPA DOCUMENT UPLOAD ZONE */}
              <div>
                <label className="block text-[16px] font-bold text-[#0F172A] mb-1.5">
                  อัปโหลดไฟล์เอกสาร PDPA <span className="text-[#1D74E8] font-semibold text-[14.5px]">(แนะนำ PDF เพื่อแสดงตัวอย่างอ่านออนไลน์หน้าผู้ใช้)</span>
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.doc,.docx,.png,.jpg,.jpeg,.webp,.txt"
                  onChange={handleFileInputChange}
                  className="hidden"
                />

                {/* Preview Newly Selected File OR Existing File */}
                {pendingFile ? (
                  <div className="p-4 rounded-2xl border-2 border-[#1D74E8] bg-[#F0F7FF] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-[#1D74E8] text-white flex items-center justify-center shrink-0">
                        {isImageExt(pendingFile.fileExt) ? <ImageIcon className="w-5.5 h-5.5" /> : <FileText className="w-5.5 h-5.5" />}
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[#0F172A] truncate">{pendingFile.fileName}</div>
                        <div className="text-[14px] text-[#1D4ED8] font-semibold flex items-center gap-2">
                          <span className="uppercase">{pendingFile.fileExt}</span>
                          <span>• {formatFileSize(pendingFile.fileSize)}</span>
                          <span className="inline-flex items-center gap-1 text-emerald-700">
                            <Check className="w-3.5 h-3.5" /> พร้อมอัปโหลด
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-3 py-1.5 bg-white border border-[#CBD5E1] hover:border-[#1D74E8] text-[#1E293B] rounded-lg text-[14px] font-bold cursor-pointer"
                      >
                        เปลี่ยนไฟล์
                      </button>
                      <button
                        type="button"
                        onClick={() => setPendingFile(null)}
                        className="p-1.5 bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 rounded-lg cursor-pointer"
                        title="ยกเลิกไฟล์ที่เลือก"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : editingDoc?.hasFile && !removeExistingFile ? (
                  <div className="p-4 rounded-2xl border border-[#CBD5E1] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-11 h-11 rounded-xl bg-white border border-[#E2E8F0] text-[#1D74E8] flex items-center justify-center shrink-0">
                        <FileText className="w-5.5 h-5.5" />
                      </div>
                      <div className="min-w-0">
                        <div className="font-bold text-[#0F172A] truncate">{editingDoc.fileName}</div>
                        <div className="text-[14px] text-[#64748B]">
                          ไฟล์เดิมบนเซิร์ฟเวอร์ • {String(editingDoc.fileExt || '').toUpperCase()} • {formatFileSize(editingDoc.fileSize)}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#EFF6FF] border border-[#BFDBFE] hover:bg-[#DBEAFE] text-[#1D4ED8] rounded-lg text-[14px] font-bold cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" />
                        <span>อัปโหลดไฟล์ใหม่แทน</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRemoveExistingFile(true)}
                        className="p-1.5 bg-white border border-rose-200 hover:bg-rose-50 text-rose-600 rounded-lg cursor-pointer"
                        title="ลบไฟล์เดิมออก"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDraggingFile(true);
                    }}
                    onDragLeave={() => setIsDraggingFile(false)}
                    onDrop={handleDropFile}
                    className={`group rounded-2xl border-2 border-dashed p-6 text-center transition-all cursor-pointer ${
                      isDraggingFile
                        ? 'border-[#1D74E8] bg-[#EFF6FF]'
                        : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#1D74E8] hover:bg-[#F0F7FF]/60'
                    }`}
                  >
                    <div className="w-12 h-12 rounded-2xl bg-white border border-[#E2E8F0] group-hover:border-[#BFDBFE] text-[#1D74E8] flex items-center justify-center mx-auto mb-3 shadow-2xs transition-colors">
                      <Upload className="w-6 h-6" />
                    </div>
                    <p className="text-[17px] font-bold text-[#0F172A]">
                      คลิกเพื่อเลือกไฟล์ หรือลากไฟล์เอกสาร PDPA มาวางที่นี่
                    </p>
                    <p className="text-[14.5px] text-[#64748B] mt-1">
                      รองรับไฟล์ <strong className="text-[#334155]">PDF, Word (.doc, .docx), รูปภาพ (.png, .jpg)</strong> • ขนาดไม่เกิน 20 MB
                    </p>
                  </div>
                )}
              </div>

              {/* Field 1: ชื่อข้อตกลง */}
              <div>
                <label className="block text-[16px] font-bold text-slate-800 mb-1">
                  ชื่อเอกสารข้อตกลง / นโยบาย PDPA <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  placeholder="เช่น นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) ประจำปี 2569"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-[16px] text-slate-900 focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-blue-100"
                />
              </div>

              {/* Field 2: ประเภท & วันที่มีผล */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[16px] font-bold text-slate-800 mb-1">
                    ประเภทเอกสาร
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-[15.5px] font-semibold text-slate-800 focus:outline-none focus:border-[#1D74E8]"
                  >
                    {CATEGORY_OPTIONS.map((cat) => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[16px] font-bold text-slate-800 mb-1">
                    วันที่มีผลบังคับใช้
                  </label>
                  <input
                    type="text"
                    value={formData.effectiveDate}
                    onChange={(e) => setFormData({ ...formData, effectiveDate: e.target.value })}
                    placeholder="เช่น 1 ธ.ค. 2569"
                    className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-[16px] text-slate-900 focus:outline-none focus:border-[#1D74E8]"
                  />
                </div>
              </div>

              {/* Field 3: คำอธิบายย่อ */}
              <div>
                <label className="block text-[16px] font-bold text-slate-800 mb-1">
                  คำอธิบายย่อ
                </label>
                <input
                  type="text"
                  value={formData.subtitle}
                  onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                  placeholder="เช่น เอกสาร PDPA ฉบับทางการสำหรับบุคลากร TBL REG"
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-[16px] text-slate-900 focus:outline-none focus:border-[#1D74E8]"
                />
              </div>

              {/* Field 4: Toggle แสดงบนหน้าผู้ใช้ทันที */}
              <label className="flex items-start gap-3 p-3.5 rounded-xl border border-[#BFDBFE] bg-[#F0F7FF] cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.isCurrentActive}
                  onChange={(e) => {
                    const checked = e.target.checked;
                    setFormData((prev) => ({
                      ...prev,
                      isCurrentActive: checked,
                      status: checked ? 'published' : prev.status
                    }));
                  }}
                  className="mt-1 w-4.5 h-4.5 accent-[#1D74E8] rounded cursor-pointer"
                />
                <div>
                  <div className="font-bold text-[#0F172A] text-[16px] flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-[#1D74E8]" />
                    <span>ตั้งเป็นเอกสาร PDPA ฉบับปัจจุบันที่แสดงบนหน้าผู้ใช้</span>
                  </div>
                  <p className="text-[14px] text-[#475569] mt-0.5">
                    เมื่อเปิดใช้งาน เอกสารนี้จะถูกเผยแพร่และแสดงให้ผู้ใช้งานทุกคนเปิดอ่าน/ดาวน์โหลดในเมนู "ข้อตกลงและยินยอมเงื่อนไข" ทันที
                  </p>
                </div>
              </label>

              {/* Field 5: สถานะการเผยแพร่ (ถ้าไม่ได้ตั้งเป็นฉบับปัจจุบัน) */}
              {!formData.isCurrentActive && (
                <div>
                  <label className="block text-[16px] font-bold text-slate-800 mb-1">
                    สถานะการเผยแพร่
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { value: 'published', label: 'เผยแพร่แล้ว', activeClass: 'bg-emerald-50 border-emerald-300 text-emerald-800' },
                      { value: 'draft', label: 'ฉบับร่าง', activeClass: 'bg-amber-50 border-amber-300 text-amber-800' },
                      { value: 'archived', label: 'เก็บถาวร', activeClass: 'bg-slate-100 border-slate-300 text-slate-700' }
                    ].map((opt) => (
                      <label
                        key={opt.value}
                        className={`flex items-center justify-center p-2.5 rounded-xl border cursor-pointer font-bold text-[15px] transition-all ${
                          formData.status === opt.value ? `${opt.activeClass} shadow-2xs` : 'border-slate-200 text-slate-600'
                        }`}
                      >
                        <input
                          type="radio"
                          name="status"
                          value={opt.value}
                          checked={formData.status === opt.value}
                          onChange={() => setFormData({ ...formData, status: opt.value })}
                          className="hidden"
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              {/* Field 6: สรุปเนื้อหาเพิ่มเติม (ไม่บังคับ) */}
              <div>
                <label className="block text-[16px] font-bold text-slate-800 mb-1">
                  สรุปเนื้อหา / หมายเหตุเพิ่มเติม <span className="text-slate-400 font-normal text-[14px]">(ไม่บังคับ หากแนบไฟล์เอกสารแล้ว)</span>
                </label>
                <textarea
                  rows={4}
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="พิมพ์สรุปสาระสำคัญของเอกสาร PDPA หรือหมายเหตุเพิ่มเติมให้ผู้ใช้งานทราบ..."
                  className="w-full px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-[16px] text-slate-900 focus:outline-none focus:border-[#1D74E8] leading-relaxed"
                />
              </div>

              {/* Form Actions */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  disabled={isSaving}
                  className="px-4 py-2.5 border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-xl text-[16px] font-semibold transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1D74E8] hover:bg-[#155CC0] disabled:opacity-60 text-white rounded-xl text-[16px] font-bold shadow-xs hover:shadow-md transition-all cursor-pointer active:scale-[0.98]"
                >
                  <Upload className="w-4.5 h-4.5" />
                  <span>
                    {isSaving
                      ? 'กำลังบันทึกและอัปโหลด...'
                      : editingDoc
                      ? 'บันทึกการเปลี่ยนแปลง'
                      : 'อัปโหลดและบันทึกเอกสาร'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: ประวัติการยอมรับข้อตกลง (Acceptance History Modal)
          ===================================================================== */}
      {showHistoryModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/45 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full max-h-[85vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-[#F8FAFC]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#EFF6FF] text-[#1D74E8] flex items-center justify-center">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[20px] font-bold text-slate-900 leading-tight">
                    ประวัติการยอมรับเอกสาร PDPA และข้อตกลง
                  </h3>
                  <p className="text-[14px] text-slate-500 font-normal">
                    {currentActiveDoc
                      ? `${currentActiveDoc.title} • ยอมรับแล้ว ${Number(currentActiveDoc.acceptedCount || 0).toLocaleString()} บัญชี`
                      : `บันทึกทั้งหมด ${acceptanceLogs.length} รายการ`}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-[#F8FAFC] text-[15.5px] font-bold text-slate-700">
                    <th className="py-2.5 px-3">พนักงาน</th>
                    <th className="py-2.5 px-3">แผนก</th>
                    <th className="py-2.5 px-3">วันและเวลา</th>
                    <th className="py-2.5 px-3">IP Address</th>
                    <th className="py-2.5 px-3 text-right">สถานะ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-[15.5px]">
                  {acceptanceLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50/80">
                      <td className="py-3 px-3">
                        <div className="font-bold text-slate-900">{log.name}</div>
                        <div className="text-[12.5px] font-mono text-slate-400">{log.code}</div>
                      </td>
                      <td className="py-3 px-3 text-slate-700 font-normal">{log.dept}</td>
                      <td className="py-3 px-3 text-slate-800 font-semibold">
                        {log.date} <span className="text-slate-400 font-normal">• {log.time}</span>
                      </td>
                      <td className="py-3 px-3 font-mono text-[13.5px] text-slate-600">{log.ip}</td>
                      <td className="py-3 px-3 text-right">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[13px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-300">
                          <Check className="w-3 h-3 text-emerald-600" />
                          <span>{log.status}</span>
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="p-4 border-t border-slate-200 flex items-center justify-end bg-[#F8FAFC]">
              <button
                type="button"
                onClick={() => setShowHistoryModal(false)}
                className="px-5 py-2 bg-[#0F172A] hover:bg-[#1E293B] text-white rounded-xl text-[16px] font-bold transition-colors cursor-pointer"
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
