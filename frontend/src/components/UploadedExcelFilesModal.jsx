import React, { useState, useEffect, useMemo, useCallback } from 'react';
import TblLoadingSpinner from './TblLoadingSpinner';
import {
  FolderOpen,
  FileSpreadsheet,
  Eye,
  Download,
  Trash2,
  X,
  Search,
  Loader2,
  ArrowLeft,
  Clock,
  RefreshCw,
  AlertCircle
} from 'lucide-react';

const API_BASE = 'http://localhost:5000';

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return '-';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function formatThaiDateTime(isoStr) {
  if (!isoStr) return '-';
  try {
    const d = new Date(isoStr);
    if (Number.isNaN(d.getTime())) return isoStr;
    return d.toLocaleString('th-TH', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return isoStr;
  }
}

export default function UploadedExcelFilesModal({
  isOpen,
  onClose,
  scope = 'registration', // 'registration' | 'training_status' | 'all'
  onFilesCountChange,
  showToast
}) {
  const [files, setFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [scopeTab, setScopeTab] = useState(scope === 'all' ? 'all' : scope);
  const [searchQuery, setSearchQuery] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  // Inline File Content Viewer
  const [viewingFile, setViewingFile] = useState(null);
  const [viewingRows, setViewingRows] = useState([]);
  const [isLoadingContent, setIsLoadingContent] = useState(false);
  const [contentSearch, setContentSearch] = useState('');

  // Delete confirmation
  const [deletingId, setDeletingId] = useState(null);

  const fetchFiles = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg('');
    try {
      const res = await fetch(`${API_BASE}/api/import-files?scope=all`);
      if (!res.ok) throw new Error('ไม่สามารถโหลดรายการไฟล์ที่อัปโหลดได้');
      const json = await res.json();
      if (json.success && Array.isArray(json.data)) {
        setFiles(json.data);
        if (onFilesCountChange) {
          const scopeCount =
            scope === 'all'
              ? json.data.length
              : json.data.filter((f) => f.scope === scope).length;
          onFilesCountChange(scopeCount);
        }
      }
    } catch (err) {
      setErrorMsg(err.message || 'เกิดข้อผิดพลาดในการเชื่อมต่อเซิร์ฟเวอร์');
    } finally {
      setIsLoading(false);
    }
  }, [scope, onFilesCountChange]);

  useEffect(() => {
    if (isOpen) {
      setScopeTab(scope === 'all' ? 'all' : scope);
      setViewingFile(null);
      setViewingRows([]);
      setSearchQuery('');
      setContentSearch('');
      fetchFiles();
    }
  }, [isOpen, scope, fetchFiles]);

  const handleOpenFileContent = async (fileItem) => {
    setViewingFile(fileItem);
    setIsLoadingContent(true);
    setContentSearch('');
    try {
      const res = await fetch(`${API_BASE}/api/import-files/${fileItem.id}/content`);
      const json = await res.json();
      if (!res.ok || !json.success) {
        throw new Error(json.error || 'ไม่สามารถเปิดอ่านเนื้อหาไฟล์ได้');
      }
      setViewingRows(Array.isArray(json.rows) ? json.rows : []);
    } catch (err) {
      setViewingRows([]);
      if (showToast) showToast(err.message || 'เปิดอ่านไฟล์ไม่สำเร็จ');
    } finally {
      setIsLoadingContent(false);
    }
  };

  const handleDownloadFile = async (fileItem) => {
    try {
      const res = await fetch(`${API_BASE}/api/import-files/${fileItem.id}/download`);
      if (!res.ok) throw new Error('ไม่พบไฟล์ต้นฉบับบนเซิร์ฟเวอร์');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileItem.fileName || 'TBL_REG_Import.xlsx';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      if (showToast) showToast(`ดาวน์โหลดไฟล์ ${fileItem.fileName} เรียบร้อยแล้ว`);
    } catch (err) {
      if (showToast) showToast(err.message || 'ดาวน์โหลดไฟล์ไม่สำเร็จ');
    }
  };

  const handleDeleteFile = async (fileItem) => {
    setDeletingId(fileItem.id);
    try {
      const res = await fetch(`${API_BASE}/api/import-files/${fileItem.id}`, {
        method: 'DELETE'
      });
      const json = await res.json();
      if (!res.ok || !json.success) throw new Error(json.error || 'ลบไฟล์ไม่สำเร็จ');
      const next = files.filter((f) => f.id !== fileItem.id);
      setFiles(next);
      if (viewingFile?.id === fileItem.id) {
        setViewingFile(null);
        setViewingRows([]);
      }
      if (onFilesCountChange) {
        const scopeCount =
          scope === 'all' ? next.length : next.filter((f) => f.scope === scope).length;
        onFilesCountChange(scopeCount);
      }
      if (showToast) showToast(json.message || `ลบไฟล์ ${fileItem.fileName} แล้ว`);
    } catch (err) {
      if (showToast) showToast(err.message || 'ไม่สามารถลบไฟล์ได้');
    } finally {
      setDeletingId(null);
    }
  };

  const filteredFiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return files.filter((f) => {
      if (scopeTab !== 'all' && f.scope !== scopeTab) return false;
      if (!q) return true;
      return (
        String(f.fileName || '').toLowerCase().includes(q) ||
        String(f.scopeLabel || '').toLowerCase().includes(q) ||
        String(f.uploadedBy || '').toLowerCase().includes(q)
      );
    });
  }, [files, scopeTab, searchQuery]);

  const filteredContentRows = useMemo(() => {
    const q = contentSearch.trim().toLowerCase();
    if (!q) return viewingRows;
    return viewingRows.filter((r) =>
      [
        r.empId,
        r.employeeName,
        r.name,
        r.courseCode,
        r.courseName,
        r.registrationStatus,
        r.learningStatus,
        r.status,
        r.note
      ].some((v) => String(v || '').toLowerCase().includes(q))
    );
  }, [viewingRows, contentSearch]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5 animate-in fade-in duration-150 font-thai">
      <div className="bg-white rounded-2xl w-full max-w-6xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[90vh] animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-[#142B4A] text-white flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <FolderOpen className="w-5 h-5 text-sky-300" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[22px] font-bold leading-tight truncate">
                {viewingFile ? `เปิดดูเนื้อหาไฟล์: ${viewingFile.fileName}` : 'คลังไฟล์ Excel ที่อัปโหลด'}
              </h3>
              <p className="text-[15.5px] text-sky-100/90 mt-0.5 truncate">
                {viewingFile
                  ? `อัปโหลดเมื่อ ${formatThaiDateTime(viewingFile.uploadedAt)} • ${viewingFile.scopeLabel} • ${viewingRows.length} รายการ`
                  : 'เปิดดูเนื้อหาตาราง ดาวน์โหลดไฟล์ต้นฉบับ (.xlsx) หรือจัดการไฟล์ที่นำเข้าย้อนหลัง'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="text-white/80 hover:text-white p-2 rounded-xl hover:bg-white/10 transition-colors cursor-pointer"
            title="ปิดหน้าต่าง"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-6 overflow-y-auto flex-1 space-y-4">
          {!viewingFile ? (
            /* ============================================================= */
            /* VIEW 1: UPLOADED FILES LIST                                   */
            /* ============================================================= */
            <>
              {/* Toolbar: Scope Tabs + Search + Refresh */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div className="inline-flex items-center p-1 bg-slate-100 rounded-xl border border-slate-200 flex-wrap">
                  {[
                    { key: 'all', label: `ทั้งหมด (${files.length})` },
                    {
                      key: 'registration',
                      label: `การลงทะเบียน (${files.filter((f) => f.scope === 'registration').length})`
                    },
                    {
                      key: 'training_status',
                      label: `สถานะการอบรม (${files.filter((f) => f.scope === 'training_status').length})`
                    },
                    {
                      key: 'grades',
                      label: `ผลการเรียน (${files.filter((f) => f.scope === 'grades').length})`
                    }
                  ].map((tab) => (
                    <button
                      key={tab.key}
                      type="button"
                      onClick={() => setScopeTab(tab.key)}
                      className={`px-3 py-1 rounded-lg text-[16px] transition-all cursor-pointer ${
                        scopeTab === tab.key
                          ? 'bg-white text-[#142B4A] font-bold shadow-2xs'
                          : 'text-slate-600 hover:text-slate-900 font-normal'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1 md:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="ค้นหาชื่อไฟล์..."
                      className="w-full h-9.5 pl-9 pr-3 rounded-xl border border-slate-300 bg-white text-[16px] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={fetchFiles}
                    disabled={isLoading}
                    className="h-9.5 px-3 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-600 cursor-pointer flex items-center justify-center"
                    title="รีเฟรชรายการไฟล์"
                  >
                    <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin text-[#2563EB]' : ''}`} />
                  </button>
                </div>
              </div>

              {errorMsg && (
                <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-center gap-2 text-[16px]">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              {/* Files Table */}
              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse min-w-[780px]">
                    <thead className="bg-slate-50 border-b border-slate-200 text-[#142B4A]">
                      <tr>
                        <th className="py-3 px-4">ชื่อไฟล์ Excel</th>
                        <th className="py-3 px-3">เมนูที่นำเข้า</th>
                        <th className="py-3 px-3 text-center">จำนวนแถว</th>
                        <th className="py-3 px-3">ผลการนำเข้า</th>
                        <th className="py-3 px-3">วัน-เวลาที่อัปโหลด</th>
                        <th className="py-3 px-4 text-center w-48">จัดการ</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {isLoading ? (
                        <tr>
                          <td colSpan={6} className="py-12 text-center">
                            <TblLoadingSpinner size={42} label="กำลังโหลดรายการไฟล์ที่อัปโหลด..." />
                          </td>
                        </tr>
                      ) : filteredFiles.length === 0 ? (
                        <tr>
                          <td colSpan={6} className="py-12 text-center text-slate-400 space-y-1">
                            <FolderOpen className="w-10 h-10 mx-auto text-slate-300" />
                            <div className="text-[19px] font-bold text-slate-600">
                              ยังไม่มีไฟล์ Excel ที่อัปโหลดในหมวดหมู่นี้
                            </div>
                            <div className="text-[16px] text-slate-400">
                              เมื่อนำเข้าไฟล์ Excel และกดบันทึก ไฟล์จะถูกจัดเก็บและแสดงที่นี่โดยอัตโนมัติ
                            </div>
                          </td>
                        </tr>
                      ) : (
                        filteredFiles.map((fileItem) => (
                          <tr key={fileItem.id} className="hover:bg-slate-50/70 transition-colors">
                            <td className="py-3 px-4">
                              <div className="flex items-center gap-2.5">
                                <div className="w-9 h-9 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0">
                                  <FileSpreadsheet className="w-5 h-5" />
                                </div>
                                <div className="min-w-0">
                                  <div className="font-bold text-[#142B4A] text-[17px] truncate max-w-[240px]">
                                    {fileItem.fileName}
                                  </div>
                                  <div className="text-[14px] text-slate-400">
                                    ขนาด {formatFileSize(fileItem.fileSize)}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap">
                              <span
                                className={`px-2.5 py-0.5 rounded-full text-[14.5px] font-bold border ${
                                  fileItem.scope === 'registration'
                                    ? 'bg-blue-50 text-[#2563EB] border-blue-200'
                                    : fileItem.scope === 'grades'
                                    ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                    : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                                }`}
                              >
                                {fileItem.scopeLabel}
                              </span>
                            </td>
                            <td className="py-3 px-3 text-center font-bold text-slate-700">
                              {fileItem.rowCount} แถว
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap text-[15px]">
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-bold">
                                  เพิ่ม {fileItem.summary?.created ?? 0}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-blue-50 text-[#2563EB] font-bold">
                                  แก้ไข {fileItem.summary?.updated ?? 0}
                                </span>
                                {(fileItem.summary?.skipped ?? 0) > 0 && (
                                  <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-bold">
                                    ข้าม {fileItem.summary.skipped}
                                  </span>
                                )}
                              </div>
                            </td>
                            <td className="py-3 px-3 whitespace-nowrap text-[15.5px] text-slate-600">
                              <div className="inline-flex items-center gap-1.5">
                                <Clock className="w-4 h-4 text-slate-400" />
                                <span>{formatThaiDateTime(fileItem.uploadedAt)}</span>
                              </div>
                            </td>
                            <td className="py-3 px-4 text-center whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleOpenFileContent(fileItem)}
                                  className="px-2.5 py-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-[#2563EB] font-bold text-[15px] inline-flex items-center gap-1 cursor-pointer transition-colors"
                                  title="เปิดดูข้อมูลในไฟล์"
                                >
                                  <Eye className="w-4 h-4" />
                                  <span>เปิดดู</span>
                                </button>
                                <button
                                  type="button"
                                  disabled={!fileItem.hasBinaryFile}
                                  onClick={() => handleDownloadFile(fileItem)}
                                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 cursor-pointer disabled:opacity-40"
                                  title="ดาวน์โหลดไฟล์ .xlsx ต้นฉบับ"
                                >
                                  <Download className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  disabled={deletingId === fileItem.id}
                                  onClick={() => handleDeleteFile(fileItem)}
                                  className="p-1.5 rounded-lg border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer disabled:opacity-40"
                                  title="ลบไฟล์ออกจากคลัง"
                                >
                                  {deletingId === fileItem.id ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                  ) : (
                                    <Trash2 className="w-4 h-4" />
                                  )}
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            /* ============================================================= */
            /* VIEW 2: INLINE EXCEL FILE CONTENT VIEWER                      */
            /* ============================================================= */
            <>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setViewingFile(null);
                    setViewingRows([]);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-[16px] cursor-pointer self-start"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>กลับไปรายชื่อไฟล์</span>
                </button>

                <div className="flex items-center gap-2">
                  <div className="relative flex-1 sm:w-64">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={contentSearch}
                      onChange={(e) => setContentSearch(e.target.value)}
                      placeholder="ค้นหาในไฟล์นี้..."
                      className="w-full h-9.5 pl-9 pr-3 rounded-xl border border-slate-300 bg-white text-[16px] focus:outline-none focus:border-[#2563EB]"
                    />
                  </div>
                  {viewingFile.hasBinaryFile && (
                    <button
                      type="button"
                      onClick={() => handleDownloadFile(viewingFile)}
                      className="h-9.5 px-3.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[15.5px] inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                    >
                      <Download className="w-4 h-4" />
                      <span>ดาวน์โหลด .xlsx</span>
                    </button>
                  )}
                </div>
              </div>

              <div className="border border-slate-200 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto max-h-[52vh] overflow-y-auto">
                  <table className="w-full text-left border-collapse min-w-[1050px]">
                    {viewingFile.scope === 'grades' ? (
                      <>
                        <thead className="bg-slate-100 text-[#142B4A] sticky top-0 z-10 border-b border-slate-200">
                          <tr>
                            <th className="py-2.5 px-3 text-center w-14">แถว</th>
                            <th className="py-2.5 px-3">รหัสพนักงาน</th>
                            <th className="py-2.5 px-3">ชื่อ-นามสกุล</th>
                            <th className="py-2.5 px-3">รหัสหลักสูตร</th>
                            <th className="py-2.5 px-3">ชื่อหลักสูตร</th>
                            <th className="py-2.5 px-3 text-center">Pre-Test</th>
                            <th className="py-2.5 px-3 text-center">Post-Test</th>
                            <th className="py-2.5 px-3 text-center">สถานะ</th>
                            <th className="py-2.5 px-3 text-center">วันที่สอบ</th>
                            <th className="py-2.5 px-3 text-center">ชม. เรียน</th>
                            <th className="py-2.5 px-3">หมายเหตุ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {isLoadingContent ? (
                            <tr>
                              <td colSpan={11} className="py-10 text-center text-slate-400">
                                <Loader2 className="w-7 h-7 animate-spin text-[#2563EB] mx-auto mb-2" />
                                <span>กำลังเปิดอ่านเนื้อหาไฟล์...</span>
                              </td>
                            </tr>
                          ) : filteredContentRows.length === 0 ? (
                            <tr>
                              <td colSpan={11} className="py-10 text-center text-slate-400">
                                ไม่พบข้อมูลในไฟล์นี้
                              </td>
                            </tr>
                          ) : (
                            filteredContentRows.map((row, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/70">
                                <td className="py-2 px-3 text-center text-slate-500 font-bold">
                                  {row.rowNum || idx + 1}
                                </td>
                                <td className="py-2 px-3 font-mono font-bold text-[#2563EB]">
                                  {row.empId || '-'}
                                </td>
                                <td className="py-2 px-3 text-slate-800">{row.name || '-'}</td>
                                <td className="py-2 px-3 font-mono font-bold text-[#142B4A]">
                                  {row.courseCode || '-'}
                                </td>
                                <td className="py-2 px-3 text-slate-700">{row.courseName || '-'}</td>
                                <td className="py-2 px-3 text-center font-mono text-slate-700">
                                  {row.preTest !== '' && row.preTest !== undefined ? row.preTest : '-'}
                                </td>
                                <td className="py-2 px-3 text-center font-mono font-bold text-[#142B4A]">
                                  {row.postTest !== '' && row.postTest !== undefined ? row.postTest : '-'}
                                </td>
                                <td className="py-2 px-3 text-center font-bold text-slate-700">
                                  {row.status || '-'}
                                </td>
                                <td className="py-2 px-3 text-center text-slate-600">
                                  {row.testDate || '-'}
                                </td>
                                <td className="py-2 px-3 text-center text-slate-600">
                                  {row.trainingHours || '-'}
                                </td>
                                <td className="py-2 px-3 text-slate-600">{row.note || '-'}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </>
                    ) : (
                      <>
                        <thead className="bg-slate-100 text-[#142B4A] sticky top-0 z-10 border-b border-slate-200">
                          <tr>
                            <th className="py-2.5 px-3 text-center w-14">แถว</th>
                            <th className="py-2.5 px-3">รหัสพนักงาน</th>
                            <th className="py-2.5 px-3">ชื่อ-นามสกุลพนักงาน</th>
                            <th className="py-2.5 px-3">รหัสหลักสูตร</th>
                            <th className="py-2.5 px-3">ชื่อหลักสูตร</th>
                            <th className="py-2.5 px-3 text-center">สถานะการลงทะเบียน</th>
                            <th className="py-2.5 px-3 text-center">สถานะการเรียนรู้</th>
                            <th className="py-2.5 px-3 text-center">วันที่ลงทะเบียน</th>
                            <th className="py-2.5 px-3 text-center">วันที่เรียนเสร็จ</th>
                            <th className="py-2.5 px-3 text-center">วันหมดอายุ</th>
                            <th className="py-2.5 px-3">หมายเหตุ</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {isLoadingContent ? (
                            <tr>
                              <td colSpan={11} className="py-10 text-center text-slate-400">
                                <Loader2 className="w-7 h-7 animate-spin text-[#2563EB] mx-auto mb-2" />
                                <span>กำลังเปิดอ่านเนื้อหาไฟล์...</span>
                              </td>
                            </tr>
                          ) : filteredContentRows.length === 0 ? (
                            <tr>
                              <td colSpan={11} className="py-10 text-center text-slate-400">
                                ไม่พบข้อมูลในไฟล์นี้
                              </td>
                            </tr>
                          ) : (
                            filteredContentRows.map((row, idx) => (
                              <tr key={idx} className="hover:bg-slate-50/70">
                                <td className="py-2 px-3 text-center text-slate-500 font-bold">
                                  {row.seq || row.rowNum || idx + 1}
                                </td>
                                <td className="py-2 px-3 font-mono font-bold text-[#2563EB]">
                                  {row.empId || '-'}
                                </td>
                                <td className="py-2 px-3 text-slate-800">{row.employeeName || '-'}</td>
                                <td className="py-2 px-3 font-mono font-bold text-[#142B4A]">
                                  {row.courseCode || '-'}
                                </td>
                                <td className="py-2 px-3 text-slate-700">{row.courseName || '-'}</td>
                                <td className="py-2 px-3 text-center text-slate-700">
                                  {row.registrationStatus || '-'}
                                </td>
                                <td className="py-2 px-3 text-center text-slate-700">
                                  {row.learningStatus || '-'}
                                </td>
                                <td className="py-2 px-3 text-center text-slate-600">
                                  {row.registrationDate || '-'}
                                </td>
                                <td className="py-2 px-3 text-center text-slate-600">
                                  {row.completedDate || '-'}
                                </td>
                                <td className="py-2 px-3 text-center text-slate-600">
                                  {row.expiryDate || '-'}
                                </td>
                                <td className="py-2 px-3 text-slate-600">{row.note || '-'}</td>
                              </tr>
                            ))
                          )}
                        </tbody>
                      </>
                    )}
                  </table>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3.5 bg-[#FAFBFD] border-t border-slate-200 flex items-center justify-end shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#142B4A] hover:bg-[#1E3A63] text-white text-[17px] font-bold cursor-pointer"
          >
            ปิดหน้าต่าง
          </button>
        </div>
      </div>
    </div>
  );
}
