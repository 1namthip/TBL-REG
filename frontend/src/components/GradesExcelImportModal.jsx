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
const GRADES_TEMPLATE_FILENAME = 'TBL_REG_Training_Import_Template.xlsx';

function formatFileSize(bytes) {
  if (!bytes && bytes !== 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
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

function parseExcelWorkbook(arrayBuffer) {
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
    throw new Error('ไฟล์ Excel ว่างเปล่า ไม่มีข้อมูลสำหรับประมวลผล');
  }

  let headerRowIdx = 0;
  const colMap = {
    empId: -1,
    name: -1,
    courseCode: -1,
    courseName: -1,
    preTest: -1,
    postTest: -1,
    status: -1,
    testDate: -1,
    trainingHours: -1,
    note: -1
  };

  for (let r = 0; r < Math.min(6, rawMatrix.length); r++) {
    const row = rawMatrix[r].map((c) => String(c ?? '').trim());
    const looksLikeHeader =
      row.some((c) => /รหัสพนักงาน|empid|emp_id/i.test(c)) ||
      row.some((c) => /รหัสหลักสูตร|course_?code|หลักสูตร/i.test(c)) ||
      row.some((c) => /pre-?test|post-?test|สถานะ/i.test(c));

    if (looksLikeHeader) {
      headerRowIdx = r;
      row.forEach((col, cIdx) => {
        const clean = col.replace(/\*/g, '').trim().toLowerCase();
        if (colMap.empId === -1 && (clean.includes('รหัสพนักงาน') || clean.includes('empid') || clean.includes('emp_id'))) {
          colMap.empId = cIdx;
        } else if (colMap.name === -1 && (clean.includes('ชื่อ-นามสกุล') || clean.includes('ชื่อพนักงาน') || clean === 'name')) {
          colMap.name = cIdx;
        } else if (colMap.courseCode === -1 && (clean.includes('รหัสหลักสูตร') || clean.includes('coursecode') || clean.includes('course_code'))) {
          colMap.courseCode = cIdx;
        } else if (colMap.courseName === -1 && (clean.includes('ชื่อหลักสูตร') || clean.includes('หลักสูตร') || clean.includes('course'))) {
          colMap.courseName = cIdx;
        } else if (colMap.preTest === -1 && (clean.includes('pre-test') || clean.includes('pretest') || clean.includes('pre'))) {
          colMap.preTest = cIdx;
        } else if (colMap.postTest === -1 && (clean.includes('post-test') || clean.includes('posttest') || clean.includes('post'))) {
          colMap.postTest = cIdx;
        } else if (colMap.status === -1 && (clean.includes('สถานะ') || clean.includes('status') || clean.includes('ผลการทดสอบ'))) {
          colMap.status = cIdx;
        } else if (colMap.testDate === -1 && (clean.includes('วันที่') || clean.includes('date'))) {
          colMap.testDate = cIdx;
        } else if (colMap.trainingHours === -1 && (clean.includes('ชั่วโมง') || clean.includes('ชม.') || clean.includes('hour'))) {
          colMap.trainingHours = cIdx;
        } else if (colMap.note === -1 && (clean.includes('หมายเหตุ') || clean.includes('note') || clean.includes('remark'))) {
          colMap.note = cIdx;
        }
      });
      break;
    }
  }

  if (colMap.empId === -1) colMap.empId = 0;
  if (colMap.name === -1) colMap.name = 1;
  if (colMap.courseCode === -1) colMap.courseCode = 2;
  if (colMap.courseName === -1) colMap.courseName = 3;
  if (colMap.preTest === -1) colMap.preTest = 4;
  if (colMap.postTest === -1) colMap.postTest = 5;
  if (colMap.status === -1) colMap.status = 6;
  if (colMap.testDate === -1) colMap.testDate = 7;
  if (colMap.trainingHours === -1) colMap.trainingHours = 8;
  if (colMap.note === -1) colMap.note = 9;

  const parsedRows = [];
  for (let r = headerRowIdx + 1; r < rawMatrix.length; r++) {
    const row = rawMatrix[r];
    if (!Array.isArray(row)) continue;
    const hasAnyData = row.some((c) => String(c ?? '').trim() !== '');
    if (!hasAnyData) continue;

    parsedRows.push({
      rowNum: r + 1,
      empId: String(row[colMap.empId] ?? '').trim(),
      name: String(row[colMap.name] ?? '').trim(),
      courseCode: String(row[colMap.courseCode] ?? '').trim(),
      courseName: String(row[colMap.courseName] ?? '').trim(),
      preTest: row[colMap.preTest] === '' ? '' : row[colMap.preTest],
      postTest: row[colMap.postTest] === '' ? '' : row[colMap.postTest],
      status: String(row[colMap.status] ?? '').trim(),
      testDate: normalizeExcelCellDate(row[colMap.testDate]),
      trainingHours: row[colMap.trainingHours] === '' ? '' : row[colMap.trainingHours],
      note: String(row[colMap.note] ?? '').trim()
    });
  }

  return { sheetName: targetSheetName, rows: parsedRows };
}

export default function GradesExcelImportModal({
  isOpen,
  onClose,
  onImportSuccess,
  showToast
}) {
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
        const { sheetName, rows } = parseExcelWorkbook(buffer);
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

  const handleDirectSave = async () => {
    if (!selectedFile || rawParsedRows.length === 0 || isSaving) return;
    setIsSaving(true);
    setErrorMsg('');

    try {
      const response = await fetch(`${API_BASE}/api/grades/import/commit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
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
              <h3 className="text-[21px] font-bold leading-tight">นำเข้าข้อมูลผลการเรียนด้วย Excel</h3>
              <p className="text-[15.5px] text-sky-100/90 mt-0.5 truncate">
                เลือกไฟล์ Excel (.xlsx) เพื่ออัปโหลดและบันทึกลงผลการเรียน
              </p>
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

        {/* Body */}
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
                    รองรับไฟล์ Excel (.xlsx) จาก Template ({GRADES_TEMPLATE_FILENAME})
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

        {/* Footer */}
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
