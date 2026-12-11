import React, { useState, useRef, useEffect } from 'react';
import { Camera, Trash2, RotateCcw, AlertCircle, CheckCircle2, User } from 'lucide-react';
import {
  validateImageFile,
  fileToDataUrl,
  getDefaultAvatar
} from '../services/employeeProfileService';

/**
 * EmployeeProfileImageManager Component
 * 
 * Sits at the top of the Employee Edit/Add modal form:
 * - Shows current profile image (or preview of newly chosen photo, or default avatar)
 * - Displays Employee Name & Employee ID clearly underneath the photo
 * - "เปลี่ยนรูปภาพ" (Change Image) button (Primary Blue #2563EB)
 * - "ลบรูปภาพ" (Delete Image) button (Soft Red #DC2626)
 * - "ยกเลิกการเลือก" (Cancel Selection) button to revert preview
 * - Shows instant preview before saving
 * - Enforces JPG, JPEG, PNG <= 5MB validation with inline enterprise alert
 * - Respects RBAC: Admin can edit; Employee can only view
 */
export default function EmployeeProfileImageManager({
  employeeId,
  employeeName,
  currentImage,
  onImageChange, // Callback: (dataUrlOrNull) => void
  isAdmin = true,
  showToast
}) {
  const fileInputRef = useRef(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [isMarkedForDeletion, setIsMarkedForDeletion] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successNotice, setSuccessNotice] = useState('');

  const defaultAvatar = getDefaultAvatar(employeeId);

  // Sync state when currentImage or employeeId changes
  useEffect(() => {
    setPreviewUrl(null);
    setIsMarkedForDeletion(false);
    setErrorMessage('');
    setSuccessNotice('');
  }, [employeeId, currentImage]);

  // Determine active displayed image
  const displayImage = isMarkedForDeletion
    ? defaultAvatar
    : previewUrl || currentImage || defaultAvatar;

  // Handle file input selection
  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Reset input so re-selecting same file triggers onChange
    e.target.value = '';

    // Validate
    const validation = validateImageFile(file);
    if (!validation.valid) {
      setErrorMessage(validation.error);
      if (showToast) showToast(validation.error);
      return;
    }

    try {
      setErrorMessage('');
      const dataUrl = await fileToDataUrl(file);
      setPreviewUrl(dataUrl);
      setIsMarkedForDeletion(false);
      setSuccessNotice('เลือกรูปภาพใหม่แล้ว (กด "บันทึกการแก้ไข" เพื่อยืนยัน)');

      // Inform parent form of pending new photo
      if (onImageChange) {
        onImageChange(dataUrl);
      }
    } catch (err) {
      setErrorMessage('เกิดข้อผิดพลาดในการประมวลผลรูปภาพ กรุณาลองใหม่อีกครั้ง');
    }
  };

  // Cancel selection of new image
  const handleCancelSelection = () => {
    setPreviewUrl(null);
    setIsMarkedForDeletion(false);
    setErrorMessage('');
    setSuccessNotice('');
    if (onImageChange) {
      onImageChange(undefined); // Reset pending change
    }
  };

  // Mark image for deletion (reverts to default avatar)
  const handleDeleteImage = () => {
    setPreviewUrl(null);
    setIsMarkedForDeletion(true);
    setErrorMessage('');
    setSuccessNotice('เลือกที่จะลบรูปโปรไฟล์ (จะกลับไปใช้ภาพเริ่มต้นเมื่อกดบันทึก)');
    if (onImageChange) {
      onImageChange(null); // null indicates deletion
    }
  };

  return (
    <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9]/80 border border-[#CBD5E1]/70 shadow-xs space-y-3 font-thai">
      {/* Header Label */}
      <div className="flex items-center justify-between border-b border-slate-200/80 pb-2.5">
        <div className="flex items-center gap-2">
          <User className="w-5 h-5 text-[#2563EB]" />
          <span className="text-[19px] font-bold text-[#142B4A]">
            รูปโปรไฟล์พนักงาน
          </span>
        </div>
        {isAdmin ? (
          <span className="text-[14px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            สิทธิ์ Admin: จัดการรูปภาพได้
          </span>
        ) : (
          <span className="text-[14px] font-medium text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-full border border-slate-200">
            ดูได้อย่างเดียว
          </span>
        )}
      </div>

      {/* Main Avatar & Actions Row */}
      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-5">
        {/* Avatar Display Container */}
        <div className="relative group shrink-0">
          <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border-2 border-white shadow-md ring-2 ring-[#2563EB]/20 bg-white flex items-center justify-center transition-all group-hover:ring-[#2563EB]/40">
            <img
              src={displayImage}
              alt={employeeName}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Badge indicator if new preview selected */}
          {previewUrl && (
            <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-[13px] font-bold bg-[#D97706] text-white shadow-xs border border-white animate-pulse">
              รูปใหม่
            </span>
          )}

          {/* Badge indicator if marked for deletion */}
          {isMarkedForDeletion && (
            <span className="absolute -top-2 -right-2 px-2 py-0.5 rounded-full text-[13px] font-bold bg-rose-600 text-white shadow-xs border border-white">
              ลบแล้ว
            </span>
          )}
        </div>

        {/* Identity & Admin Controls */}
        <div className="flex-1 text-center sm:text-left space-y-2 min-w-0">
          {/* Employee Name & ID */}
          <div>
            <h4 className="text-[21px] font-bold text-[#142B4A] leading-tight truncate">
              {employeeName || 'ยังไม่ระบุชื่อ'}
            </h4>
            <div className="flex items-center justify-center sm:justify-start gap-2 mt-0.5">
              <span className="text-[16px] font-mono font-bold text-[#2563EB] bg-blue-50 px-2 py-0.2 rounded border border-blue-200/80">
                รหัส: {employeeId}
              </span>
              <span className="text-slate-400">•</span>
              <span className="text-[15px] text-slate-500 font-normal">
                {isMarkedForDeletion
                  ? 'จะใช้ภาพโปรไฟล์เริ่มต้น'
                  : previewUrl
                  ? 'แสดงภาพตัวอย่างก่อนบันทึก'
                  : 'รูปโปรไฟล์ปัจจุบัน'}
              </span>
            </div>
          </div>

          {/* Admin Buttons */}
          {isAdmin && (
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2 pt-1">
              {/* Hidden File Input */}
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                accept="image/jpeg,image/jpg,image/png"
                className="hidden"
              />

              {/* Change Image Button (Primary Royal Blue #2563EB) */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[16px] font-semibold transition-all shadow-2xs hover:shadow-xs cursor-pointer"
                title="เลือกไฟล์รูปใหม่ (JPG, JPEG, PNG ไม่เกิน 5MB)"
              >
                <Camera className="w-4 h-4" />
                <span>{previewUrl ? 'เลือกรูปอื่น' : 'เปลี่ยนรูปภาพ'}</span>
              </button>

              {/* Cancel Selection Button */}
              {previewUrl && (
                <button
                  type="button"
                  onClick={handleCancelSelection}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-[16px] font-semibold transition-colors cursor-pointer shadow-2xs"
                  title="ยกเลิกการเลือกรูปภาพใหม่"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-slate-500" />
                  <span>ยกเลิกการเลือก</span>
                </button>
              )}

              {/* Delete Image Button */}
              {(currentImage || previewUrl) && !isMarkedForDeletion && (
                <button
                  type="button"
                  onClick={handleDeleteImage}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-white hover:bg-rose-50 text-rose-600 hover:text-rose-700 border border-rose-200 text-[16px] font-semibold transition-colors cursor-pointer shadow-2xs"
                  title="ลบรูปภาพและกลับไปใช้ภาพโปรไฟล์เริ่มต้น"
                >
                  <Trash2 className="w-4 h-4 text-rose-500" />
                  <span>ลบรูปภาพ</span>
                </button>
              )}

              {/* Revert Deletion Button */}
              {isMarkedForDeletion && (
                <button
                  type="button"
                  onClick={handleCancelSelection}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-[16px] font-semibold transition-colors cursor-pointer"
                  title="ยกเลิกการลบรูปภาพ"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>คืนค่ารูปเดิม</span>
                </button>
              )}
            </div>
          )}

          {/* Validation Notice / Error */}
          {errorMessage && (
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-rose-600 text-[15px] font-medium pt-0.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Notice on pending change */}
          {!errorMessage && successNotice && (
            <div className="flex items-center justify-center sm:justify-start gap-1.5 text-amber-700 text-[14.5px] font-medium pt-0.5">
              <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{successNotice}</span>
            </div>
          )}

          <p className="text-[13.5px] text-[#64748B] pt-0.5">
            รองรับไฟล์รูปภาพ JPG, JPEG และ PNG ขนาดไม่เกิน 5 MB
          </p>
        </div>
      </div>
    </div>
  );
}
