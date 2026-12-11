import React, { useState, useRef } from 'react';
import * as XLSX from 'xlsx';
import {
  FileSpreadsheet,
  Upload,
  FileUp,
  AlertCircle,
  X,
  Loader2,
  Trash2,
  Save
} from 'lucide-react';

const API_BASE = 'http://localhost:5000';
const SHARED_TEMPLATE_FILENAME = 'TBL_REG_Shared_Registration_Status_Template.xlsx';

const SCOPE_CONFIG = {
  registration: {
    title: 'นำเข้าข้อมูลการลงทะเบียนด้วย Excel',
    subtitle: 'เลือกไฟล์ Excel (.xlsx) เพื่ออัปโหลดและบันทึกลงรายการลงทะเบียน'
  },
  training_status: {
    title: 'นำเข้าข้อมูลสถานะการอบรมด้วย Excel',
    subtitle: 'เลือกไฟล์ Excel (.xlsx) เพื่ออัปโหลดและบันทึกลงสถานะการอบรม'
  }
};

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function normalizeExcelCellDate(val) {
  if (val === undefined || val === null || val === '') return '';
  if (typeof val === 'number' && Number.isFinite(val) && val > 20000 && val < 90000) {
    const ms = Math.round((val - 25569) * 86400 * 1000);
    const d = new Date(ms);
    if (!Number.isNaN(d.getTime())) {
      return d.toISOString().slice(0, 10);
    }
  }
  return String(val).trim();
}

function parseSharedWorkbook(arrayBuffer) {
  const data = new Uint8Array(arrayBuffer);
  const workbook = XLSX.read(data, { type: 'array' });

  if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
    throw new Error('ไม่พบแผ่นงาน (Worksheet) ภายในไฟล์ Excel');
  }

  const targetSheetName =
    workbook.SheetNames.find((name) => name.includes('ข้อมูลนำเข้า')) ||
    workbook.SheetNames[0];

  const worksheet = workbook.Sheets[targetSheetName];
  const rawMatrix = XLSX.utils.sheet_to_json(worksheet, { header: 1, defval: '' });

  if (!rawMatrix || rawMatrix.length === 0) {
    throw new Error('ไฟล์ Excel ว่างเปล่า ไม่มีข้อมูลสำหรับนำเข้า');
  }

  let headerRowIdx = 0;
  const colMap = {
    seq: -1,
    empId: -1,
    employeeName: -1,
    courseCode: -1,
    courseName: -1,
    registrationStatus: -1,
    learningStatus: -1,
    registrationDate: -1,
    completedDate: -1,
    expiryDate: -1,
    note: -1
  };

  for (let r = 0; r < Math.min(6, rawMatrix.length); r++) {
    const row = rawMatrix[r].map((c) => String(c ?? '').trim());
    const looksLikeHeader =
      row.some((c) => /รหัสพนักงาน|empid|emp_id/i.test(c)) ||
      row.some((c) => /รหัสหลักสูตร|course_?code/i.test(c)) ||
      row.some((c) => /สถานะการลงทะเบียน|สถานะการเรียนรู้/i.test(c));

    if (looksLikeHeader) {
      headerRowIdx = r;
      row.forEach((col, cIdx) => {
        const clean = col.replace(/\*/g, '').trim().toLowerCase();
        if (colMap.seq === -1 && (clean === 'ลำดับ' || clean === 'no' || clean === 'seq')) {
          colMap.seq = cIdx;
        } else if (
          colMap.empId === -1 &&
          (clean.includes('รหัสพนักงาน') || clean.includes('empid') || clean.includes('emp_id'))
        ) {
          colMap.empId = cIdx;
        } else if (
          colMap.employeeName === -1 &&
          (clean.includes('ชื่อ-นามสกุล') || clean.includes('ชื่อพนักงาน') || clean.includes('employee_name'))
        ) {
          colMap.employeeName = cIdx;
        } else if (
          colMap.courseCode === -1 &&
          (clean.includes('รหัสหลักสูตร') || clean.includes('course_code') || clean.includes('coursecode'))
        ) {
          colMap.courseCode = cIdx;
        } else if (
          colMap.courseName === -1 &&
          (clean.includes('ชื่อหลักสูตร') || clean.includes('course_name') || clean.includes('coursename'))
        ) {
          colMap.courseName = cIdx;
        } else if (
          colMap.registrationStatus === -1 &&
          (clean.includes('สถานะการลงทะเบียน') || clean.includes('registration_status'))
        ) {
          colMap.registrationStatus = cIdx;
        } else if (
          colMap.learningStatus === -1 &&
          (clean.includes('สถานะการเรียนรู้') || clean.includes('สถานะการอบรม') || clean.includes('learning_status'))
        ) {
          colMap.learningStatus = cIdx;
        } else if (
          colMap.registrationDate === -1 &&
          (clean.includes('วันที่ลงทะเบียน') || clean.includes('registration_date'))
        ) {
          colMap.registrationDate = cIdx;
        } else if (
          colMap.completedDate === -1 &&
          (clean.includes('วันที่เรียนเสร็จ') || clean.includes('วันที่เรียนจบ') || clean.includes('completed_date'))
        ) {
          colMap.completedDate = cIdx;
        } else if (
          colMap.expiryDate === -1 &&
          (clean.includes('วันหมดอายุ') || clean.includes('expiry_date'))
        ) {
          colMap.expiryDate = cIdx;
        } else if (
          colMap.note === -1 &&
          (clean.includes('หมายเหตุ') || clean.includes('note') || clean.includes('remark'))
        ) {
          colMap.note = cIdx;
        }
      });
      break;
    }
  }

  if (colMap.seq === -1) colMap.seq = 0;
  if (colMap.empId === -1) colMap.empId = 1;
  if (colMap.employeeName === -1) colMap.employeeName = 2;
  if (colMap.courseCode === -1) colMap.courseCode = 3;
  if (colMap.courseName === -1) colMap.courseName = 4;
  if (colMap.registrationStatus === -1) colMap.registrationStatus = 5;
  if (colMap.learningStatus === -1) colMap.learningStatus = 6;
  if (colMap.registrationDate === -1) colMap.registrationDate = 7;
  if (colMap.completedDate === -1) colMap.completedDate = 8;
  if (colMap.expiryDate === -1) colMap.expiryDate = 9;
  if (colMap.note === -1) colMap.note = 10;

  const parsedRows = [];
  for (let r = headerRowIdx + 1; r < rawMatrix.length; r++) {
    const row = rawMatrix[r];
    if (!Array.isArray(row)) continue;

    const nonSeqValues = [
      row[colMap.empId],
      row[colMap.employeeName],
      row[colMap.courseCode],
      row[colMap.courseName],
      row[colMap.registrationStatus],
      row[colMap.learningStatus],
      row[colMap.registrationDate],
      row[colMap.completedDate],
      row[colMap.expiryDate],
      row[colMap.note]
    ];
    if (!nonSeqValues.some((c) => String(c ?? '').trim() !== '')) continue;

    parsedRows.push({
      rowNum: r + 1,
      seq: String(row[colMap.seq] ?? '').trim(),
      empId: String(row[colMap.empId] ?? '').trim(),
      employeeName: String(row[colMap.employeeName] ?? '').trim(),
      courseCode: String(row[colMap.courseCode] ?? '').trim(),
      courseName: String(row[colMap.courseName] ?? '').trim(),
      registrationStatus: String(row[colMap.registrationStatus] ?? '').trim(),
      learningStatus: String(row[colMap.learningStatus] ?? '').trim(),
      registrationDate: normalizeExcelCellDate(row[colMap.registrationDate]),
      completedDate: normalizeExcelCellDate(row[colMap.completedDate]),
      expiryDate: normalizeExcelCellDate(row[colMap.expiryDate]),
      note: String(row[colMap.note] ?? '').trim()
    });
  }

  return { sheetName: targetSheetName, rows: parsedRows };
}

function arrayBufferToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunkSize = 0x8000;
  let binary = '';
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

export default function SharedRegStatusExcelImportModal({
  isOpen,
  onClose,
  scope = 'registration',
  onImportSuccess,
  showToast
}) {
  const cfg = SCOPE_CONFIG[scope] || SCOPE_CONFIG.registration;

  const [selectedFile, setSelectedFile] = useState(null);
  const [fileBase64, setFileBase64] = useState('');
  const [parsedSheetName, setParsedSheetName] = useState('');
  const [rawParsedRows, setRawParsedRows] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  const fileInputRef = useRef(null);

  const resetState = () => {
    setSelectedFile(null);
    setFileBase64('');
    setParsedSheetName('');
    setRawParsedRows([]);
    setIsDragging(false);
    setErrorMsg('');
    setIsSaving(false);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleClose = () => {
    if (isSaving) return;
    resetState();
    onClose();
  };

  const handleProcessSelectedFile = (file) => {
    if (!file) return;
    setErrorMsg('');

    const fileName = file.name || '';
    const dotIdx = fileName.lastIndexOf('.');
    const ext = dotIdx !== -1 ? fileName.slice(dotIdx).toLowerCase() : '';

    if (ext !== '.xlsx') {
      setSelectedFile(null);
      setFileBase64('');
      setRawParsedRows([]);
      setParsedSheetName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      setErrorMsg(`ชนิดไฟล์ไม่ถูกต้อง: "${fileName}" — รองรับเฉพาะไฟล์ Excel นามสกุล .xlsx เท่านั้น`);
      return;
    }

    const MAX_BYTES = 15 * 1024 * 1024;
    if (file.size > MAX_BYTES) {
      setSelectedFile(null);
      setFileBase64('');
      setRawParsedRows([]);
      setParsedSheetName('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      setErrorMsg(`ขนาดไฟล์เกินกำหนด (${formatFileSize(file.size)}) — จำกัดสูงสุด 15 MB`);
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const buffer = e.target.result;
        const { sheetName, rows } = parseSharedWorkbook(buffer);
        if (rows.length === 0) {
          setSelectedFile(null);
          setFileBase64('');
          setRawParsedRows([]);
          setParsedSheetName('');
          setErrorMsg('ไม่พบแถวข้อมูลในไฟล์ Excel กรุณากรอกข้อมูลก่อนอัปโหลด');
          return;
        }
        setSelectedFile(file);
        setFileBase64(arrayBufferToBase64(buffer));
        setParsedSheetName(sheetName);
        setRawParsedRows(rows);
      } catch (err) {
        setSelectedFile(null);
        setFileBase64('');
        setRawParsedRows([]);
        setParsedSheetName('');
        setErrorMsg(`ไม่สามารถอ่านไฟล์ Excel ได้: ${err.message || 'ไฟล์อาจเสียหาย'}`);
      }
    };
    reader.onerror = () => {
      setErrorMsg('เกิดข้อผิดพลาดในการอ่านไฟล์จากเครื่องคอมพิวเตอร์');
    };
    reader.readAsArrayBuffer(file);
  };

  const handleClearFile = (e) => {
    if (e) e.stopPropagation();
    setSelectedFile(null);
    setFileBase64('');
    setParsedSheetName('');
    setRawParsedRows([]);
    setErrorMsg('');
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  // Direct Save right after upload + archive real .xlsx file on server!
  const handleDirectSave = async () => {
    if (!selectedFile || rawParsedRows.length === 0 || isSaving) return;
    setIsSaving(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_BASE}/api/shared-import/commit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          scope,
          rows: rawParsedRows,
          skipInvalid: true,
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
          fileBase64
        })
      });
      const json = await response.json();

      if (!response.ok || !json.success) {
        throw new Error(json.error || 'ไม่สามารถบันทึกข้อมูลได้ กรุณาตรวจสอบไฟล์แล้วลองใหม่อีกครั้ง');
      }

      if (onImportSuccess) {
        onImportSuccess(json.data, json.summary, json.message, json.archivedFile);
      }
      if (showToast) {
        showToast(json.message);
      }
      resetState();
      onClose();
    } catch (err) {
      setErrorMsg(err.message || 'เกิดข้อผิดพลาดในการบันทึกข้อมูล');
    } finally {
      setIsSaving(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150 font-thai">
      <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl border border-slate-200 overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-6 py-4 bg-[#142B4A] text-white flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-white/15 border border-white/20 flex items-center justify-center shrink-0">
              <FileSpreadsheet className="w-5 h-5 text-emerald-300" />
            </div>
            <div className="min-w-0">
              <h3 className="text-[21px] font-bold leading-tight">{cfg.title}</h3>
              <p className="text-[15.5px] text-sky-100/90 mt-0.5 truncate">{cfg.subtitle}</p>
            </div>
          </div>

          <button
            type="button"
            disabled={isSaving}
            onClick={handleClose}
            className="text-white/80 hover:text-white p-1.5 rounded-xl hover:bg-white/10 transition-colors cursor-pointer disabled:opacity-40"
            title="ปิดหน้าต่าง"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body: Single Clean Upload Area */}
        <div className="p-6 space-y-4">
          <input
            ref={fileInputRef}
            type="file"
            accept=".xlsx"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleProcessSelectedFile(file);
            }}
            className="hidden"
          />

          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={(e) => {
              e.preventDefault();
              setIsDragging(false);
            }}
            onDrop={(e) => {
              e.preventDefault();
              setIsDragging(false);
              const file = e.dataTransfer?.files?.[0];
              if (file) handleProcessSelectedFile(file);
            }}
            onClick={() => {
              if (!selectedFile && fileInputRef.current) fileInputRef.current.click();
            }}
            className={`border-2 border-dashed rounded-2xl p-7 text-center transition-all ${
              isDragging
                ? 'border-[#2563EB] bg-blue-50/80 ring-4 ring-blue-100'
                : selectedFile
                ? 'border-emerald-400 bg-emerald-50/35'
                : 'border-slate-300 hover:border-[#2563EB] bg-slate-50/70 hover:bg-blue-50/30 cursor-pointer'
            }`}
          >
            {!selectedFile ? (
              <div className="space-y-3">
                <div className="w-15 h-15 rounded-2xl bg-blue-100/80 text-[#2563EB] flex items-center justify-center mx-auto">
                  <FileUp className="w-8 h-8" />
                </div>
                <div>
                  <h4 className="text-[20px] font-bold text-[#142B4A]">
                    คลิกเพื่อเลือกไฟล์ หรือ ลากไฟล์มาวางที่นี่
                  </h4>
                  <p className="text-[16px] text-slate-500 mt-0.5">
                    รองรับไฟล์ Excel (.xlsx) จาก Template กลาง ({SHARED_TEMPLATE_FILENAME})
                  </p>
                </div>
                <div className="pt-1">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (fileInputRef.current) fileInputRef.current.click();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[17px] font-bold shadow-xs cursor-pointer"
                  >
                    <Upload className="w-4.5 h-4.5" />
                    <span>เลือกไฟล์ Excel</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-emerald-200 p-4 flex items-center justify-between gap-3 text-left shadow-2xs">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
                    <FileSpreadsheet className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[18px] font-bold text-[#142B4A] truncate">
                      {selectedFile.name}
                    </div>
                    <div className="text-[15.5px] text-slate-500 flex items-center gap-2 flex-wrap">
                      <span className="text-emerald-700 font-bold">พบ {rawParsedRows.length} รายการ</span>
                      <span>•</span>
                      <span>ชีต: {parsedSheetName}</span>
                      <span>•</span>
                      <span>{formatFileSize(selectedFile.size)}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (fileInputRef.current) fileInputRef.current.click();
                    }}
                    className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-[15px] font-bold cursor-pointer disabled:opacity-50"
                  >
                    เปลี่ยนไฟล์
                  </button>
                  <button
                    type="button"
                    disabled={isSaving}
                    onClick={handleClearFile}
                    className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-200 cursor-pointer disabled:opacity-50"
                    title="ลบไฟล์ที่เลือก"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {errorMsg && (
            <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 flex items-start gap-2.5 text-[16px]">
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}
        </div>

        {/* Footer: Cancel + Direct Save Button */}
        <div className="px-6 py-4 bg-[#FAFBFD] border-t border-slate-200 flex items-center justify-end gap-2.5">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleClose}
            className="px-5 py-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-[18px] font-bold cursor-pointer disabled:opacity-50"
          >
            ยกเลิก
          </button>

          <button
            type="button"
            disabled={!selectedFile || rawParsedRows.length === 0 || isSaving}
            onClick={handleDirectSave}
            className="px-6 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[18px] font-bold inline-flex items-center gap-2 shadow-xs cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                <span>กำลังบันทึก...</span>
              </>
            ) : (
              <>
                <Save className="w-4.5 h-4.5" />
                <span>บันทึกข้อมูล</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
