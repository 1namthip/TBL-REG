import React, { useState } from 'react';
import driverAvatar from '../assets/driver-avatar.png';
import {
  ShieldCheck,
  Save,
  RotateCcw,
  Check,
  Eye,
  Truck,
  Award,
  User,
  Building2,
  Briefcase,
  CheckCircle2,
  Loader2,
  FileBadge
} from 'lucide-react';

// Default Display Settings matching the Smart Driver Passport card
const DEFAULT_CARD_SETTINGS = {
  // Core Identity Details
  showPhoto: true,
  showName: true,
  showId: true,
  showCompany: true,
  showCategory: true,
  showStatusPill: true
};

// Reusable List Row Component for Checkbox Settings
function SettingListRow({ checked, onToggle, icon: Icon, title, description }) {
  return (
    <div
      onClick={onToggle}
      className={`p-3.5 rounded-xl border transition-all duration-150 cursor-pointer flex items-center justify-between gap-3.5 select-none ${
        checked
          ? 'bg-blue-50/60 border-[#2563EB] ring-1 ring-[#2563EB]/20 shadow-2xs'
          : 'bg-white border-[#E2E8F0] hover:border-slate-300 hover:bg-slate-50/60'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
            checked ? 'bg-[#2563EB] text-white shadow-2xs' : 'bg-slate-100 text-slate-500'
          }`}
        >
          <Icon className="w-4.5 h-4.5" />
        </div>
        <div className="min-w-0">
          <div className="text-[22px] font-medium text-[#1E293B] leading-tight truncate">
            {title}
          </div>
          {description && (
            <p className="text-[18px] text-[#64748B] font-normal leading-snug mt-0.5 truncate">
              {description}
            </p>
          )}
        </div>
      </div>

      <div className="shrink-0 ml-2">
        <div
          className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
            checked
              ? 'bg-[#2563EB] text-white shadow-2xs'
              : 'border-2 border-slate-300 bg-white hover:border-slate-400'
          }`}
        >
          {checked && <Check className="w-4 h-4 stroke-[3]" />}
        </div>
      </div>
    </div>
  );
}

export default function AdminLearningCard({ showToast, currentUser }) {
  // Checkbox settings state
  const [cardSettings, setCardSettings] = useState(DEFAULT_CARD_SETTINGS);

  // Master Activation Switch
  const [isCardActive, setIsCardActive] = useState(true);

  // Prevent duplicate submissions state
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState('');

  // Sample card data for preview
  const sampleData = {
    headerTitle: 'SMART DRIVER PASSPORT',
    name: 'นายสมชาย ใจดี',
    id: 'DRI-00012345',
    company: 'บริษัท ขนส่งตัวอย่าง จำกัด',
    category: 'รถบรรทุก 10 ล้อ',
    status: 'Qualified'
  };

  // Toggle individual checkbox
  const handleToggle = (key) => {
    setCardSettings((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Select all checkboxes
  const handleSelectAll = () => {
    const allChecked = {};
    Object.keys(cardSettings).forEach((key) => {
      allChecked[key] = true;
    });
    setCardSettings(allChecked);
    if (showToast) showToast('เลือกแสดงข้อมูลทั้งหมดบนการ์ดแล้ว');
  };

  // Clear all checkboxes
  const handleClearAll = () => {
    const allCleared = {};
    Object.keys(cardSettings).forEach((key) => {
      allCleared[key] = false;
    });
    setCardSettings(allCleared);
    if (showToast) showToast('ยกเลิกการเลือกข้อมูลทั้งหมดแล้ว');
  };

  // Reset to default settings (Secondary Action)
  const handleReset = () => {
    setCardSettings(DEFAULT_CARD_SETTINGS);
    setIsCardActive(true);
    setSaveSuccessMessage('');
    if (showToast) showToast('คืนค่าเริ่มต้นของการ์ดเรียบร้อยแล้ว');
  };

  // Save Settings with duplicate prevention & loading state
  const handleSave = () => {
    if (isSaving) return; // Prevent duplicate click
    setIsSaving(true);
    setSaveSuccessMessage('');

    setTimeout(() => {
      try {
        localStorage.setItem(
          'tbl_smart_passport_settings',
          JSON.stringify({
            cardSettings,
            isCardActive,
            savedAt: new Date().toISOString()
          })
        );
      } catch (e) {
        console.warn('Could not save to localStorage', e);
      }

      setIsSaving(false);
      setSaveSuccessMessage('บันทึกการตั้งค่าการแสดงผล Learning Card เรียบร้อยแล้ว');
      if (showToast) {
        showToast('บันทึกการตั้งค่าการแสดงผล Learning Card สำเร็จ');
      }

      // Auto dismiss success banner after 4 seconds
      setTimeout(() => {
        setSaveSuccessMessage('');
      }, 4000);
    }, 450);
  };

  const activeCount = Object.values(cardSettings).filter(Boolean).length;
  const totalCount = Object.keys(cardSettings).length;

  return (
    <div className="space-y-5 font-thai text-slate-800 pb-12 animate-in fade-in duration-200">
      {/* ========================================================= */}
      {/* 1. ส่วนหัวหน้า (Page Header)                                */}
      {/* ========================================================= */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          {/* ชื่อหน้า 30px Bold */}
          <h1 className="text-[30px] font-bold text-[#142B4A] tracking-tight leading-tight">
            ตั้งค่าการแสดงผล Learning Card
          </h1>
          {/* คำอธิบายสั้น กระชับ 18px */}
          <p className="text-[18px] text-[#64748B] font-normal mt-0.5">
            กำหนดข้อมูลที่ต้องการให้ปรากฏบนบัตร Smart Driver Passport ของพนักงานขับรถ
          </p>
        </div>

        {/* Action Buttons: คืนค่าเริ่มต้น (รอง) & บันทึกการตั้งค่า (หลัก สีน้ำเงิน) */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSaving}
            className="px-4 py-2 rounded-xl border border-[#CBD5E1] bg-white hover:bg-slate-50 text-[#1E293B] text-[20px] font-medium transition-all cursor-pointer flex items-center gap-1.5 shadow-2xs disabled:opacity-50"
            title="คืนค่าการตั้งค่ากลับสู่ค่าเริ่มต้น"
          >
            <RotateCcw className="w-4.5 h-4.5 text-slate-500" />
            <span>คืนค่าเริ่มต้น</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[20px] font-medium transition-all cursor-pointer flex items-center gap-2 shadow-xs hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                <span>กำลังบันทึก...</span>
              </>
            ) : (
              <>
                <Save className="w-4.5 h-4.5" />
                <span>บันทึกการตั้งค่า</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Success Notification Banner */}
      {saveSuccessMessage && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl px-4 py-3 flex items-center gap-2.5 text-[18px] font-medium shadow-2xs animate-in fade-in duration-200">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
          <span>{saveSuccessMessage}</span>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. ส่วนสถานะ Smart Driver Passport (แถบสถานะขนาดกะทัดรัด)   */}
      {/* ========================================================= */}
      <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs px-5 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3.5 min-w-0">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
              isCardActive
                ? 'bg-emerald-50 text-[#16A34A] border border-emerald-200'
                : 'bg-slate-100 text-slate-400 border border-slate-200'
            }`}
          >
            <ShieldCheck className="w-5.5 h-5.5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              {/* หัวข้อส่วน 24px Semi-bold */}
              <h2 className="text-[24px] font-semibold text-[#142B4A] leading-tight">
                สถานะ Smart Driver Passport
              </h2>
              {/* ข้อความสถานะ 20px Medium */}
              {isCardActive ? (
                <span className="px-3 py-0.5 rounded-full text-[18px] font-medium bg-[#ECFDF5] text-[#16A34A] border border-[#A7F3D0] inline-flex items-center gap-1.5 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
                  <span>เปิดใช้งาน (Active)</span>
                </span>
              ) : (
                <span className="px-3 py-0.5 rounded-full text-[18px] font-medium bg-slate-100 text-slate-600 border border-slate-300 inline-flex items-center gap-1.5 shadow-2xs">
                  <span className="w-2 h-2 rounded-full bg-slate-400" />
                  <span>ปิดใช้งาน (Inactive)</span>
                </span>
              )}
            </div>
            {/* รายละเอียด 18px Regular */}
            <p className="text-[18px] text-[#64748B] font-normal mt-0.5 leading-snug">
              {isCardActive
                : 'ปิดการแสดงผลบัตรในระบบชั่วคราว ผู้ใช้งานจะไม่สามารถเข้าถึงบัตรนี้ได้'}
            </p>
          </div>
        </div>

        {/* Toggle Switch ที่กดได้ง่ายและมีขนาดเหมาะสม */}
        <label className="relative inline-flex items-center cursor-pointer shrink-0">
          <input
            type="checkbox"
            checked={isCardActive}
            onChange={(e) => setIsCardActive(e.target.checked)}
            className="sr-only peer"
          />
          <div className="w-13 h-7 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[3px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-[#2563EB]" />
        </label>
      </div>

      {/* ========================================================= */}
      {/* 3. Main 2-Column Layout (Settings & Live Preview)         */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ======================================================= */}
        {/* Left Column: Data Settings Grouped by Category (7 Cols)  */}
        {/* ======================================================= */}
        <div className="lg:col-span-7 space-y-4">
          {/* Quick Select Bar & Selection Counter */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs px-5 py-3.5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {/* หัวข้อส่วน 24px Semi-bold */}
              <h2 className="text-[24px] font-semibold text-[#142B4A]">
                ข้อมูลที่จะแสดงบนบัตร
              </h2>
              {/* แสดงจำนวนรายการที่เลือก เช่น เลือกแล้ว 6 จาก 6 รายการ */}
              <span className="px-2.5 py-0.5 rounded-full text-[18px] font-medium bg-blue-50 text-[#2563EB] border border-blue-200/80">
                เลือกแล้ว {activeCount} จาก {totalCount} รายการ
              </span>
            </div>

            {/* ปุ่มเลือกทั้งหมด และ ยกเลิกทั้งหมด */}
            <div className="flex items-center gap-2 text-[20px] font-medium shrink-0">
              <button
                type="button"
                onClick={handleSelectAll}
                className="text-[#2563EB] hover:text-[#1D4ED8] hover:underline transition-colors cursor-pointer px-1 py-0.5"
              >
                เลือกทั้งหมด
              </button>
              <span className="text-slate-300">|</span>
              <button
                type="button"
                onClick={handleClearAll}
                className="text-[#64748B] hover:text-slate-900 hover:underline transition-colors cursor-pointer px-1 py-0.5"
              >
                ยกเลิกทั้งหมด
              </button>
            </div>
          </div>

          {/* หมวดที่ 1: ข้อมูลระบุตัวตน (Identity) */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs p-5 space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <User className="w-5 h-5 text-[#2563EB]" />
              <h3 className="text-[22px] font-semibold text-[#142B4A]">
                หมวดที่ 1: ข้อมูลระบุตัวตน (Identity)
              </h3>
            </div>
            <div className="space-y-2">
              <SettingListRow
                checked={cardSettings.showPhoto}
                onToggle={() => handleToggle('showPhoto')}
                icon={User}
                title="รูปถ่ายพนักงาน (Profile Photo)"
                description="แสดงภาพถ่ายพนักงานขับรถบริเวณกึ่งกลางด้านบนของการ์ด"
              />
              <SettingListRow
                checked={cardSettings.showName}
                onToggle={() => handleToggle('showName')}
                icon={FileBadge}
                title="ชื่อ-นามสกุล (Full Name)"
                description="แสดงชื่อและนามสกุลจริงภาษาไทยตัวหนาสีกรมท่า"
              />
              <SettingListRow
                checked={cardSettings.showId}
                onToggle={() => handleToggle('showId')}
                icon={Briefcase}
                title="รหัสประจำตัวพนักงาน (Driver ID)"
                description="แสดงรหัสประจำตัวผู้ขับขี่หรือรหัสพนักงานในระบบ"
              />
            </div>
          </div>

          {/* หมวดที่ 2: สังกัดและคุณสมบัติ (Affiliation & Qualification) */}
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs p-5 space-y-3">
            <div className="flex items-center gap-2 border-b border-slate-100 pb-2.5">
              <Award className="w-5 h-5 text-[#2563EB]" />
              <h3 className="text-[22px] font-semibold text-[#142B4A]">
                หมวดที่ 2: สังกัดและคุณสมบัติ (Affiliation & Qualification)
              </h3>
            </div>
            <div className="space-y-2">
              <SettingListRow
                checked={cardSettings.showCompany}
                onToggle={() => handleToggle('showCompany')}
                icon={Building2}
                title="บริษัท / สังกัดองค์กร (Company)"
                description="แสดงชื่อบริษัทขนส่งหรือสังกัดของพนักงาน"
              />
              <SettingListRow
                checked={cardSettings.showCategory}
                onToggle={() => handleToggle('showCategory')}
                icon={Truck}
                title="ประเภทรถ / สิทธิการขับขี่ (Vehicle Category)"
                description="แสดงประเภทพาหนะที่ได้รับอนุญาตให้ขับขี่"
              />
              <SettingListRow
                checked={cardSettings.showStatusPill}
                onToggle={() => handleToggle('showStatusPill')}
                icon={Award}
                title="ป้ายสถานะคุณสมบัติการเรียนรู้ (Qualification Status)"
                description="แสดงป้ายแคปซูลสีเขียวสถานะ Qualified ยืนยันผ่านเกณฑ์"
              />
            </div>
          </div>
        </div>

        {/* ======================================================= */}
        {/* Right Column: SMART DRIVER PASSPORT LIVE PREVIEW (5 Cols)*/}
        {/* ======================================================= */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-3">
          <div className="bg-white rounded-xl border border-[#E2E8F0] shadow-xs p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-[#2563EB]" />
                {/* หัวข้อส่วน 24px Semi-bold */}
                <h2 className="text-[24px] font-semibold text-[#142B4A]">
                  ตัวอย่างบัตรจริง (Live Preview)
                </h2>
              </div>
              <span className="px-2.5 py-0.5 rounded-full text-[18px] font-medium bg-blue-50 text-[#2563EB] border border-blue-200/70">
                {activeCount}/{totalCount} ส่วน
              </span>
            </div>

            {/* คำอธิบาย 18px Regular */}
            <p className="text-[18px] text-[#64748B] font-normal leading-snug">
              ตัวอย่างบัตรจะอัปเดตตามตัวเลือกทันทีแบบ Real-Time ก่อนบันทึกการตั้งค่า
            </p>

            {/* Passport Card Preview Container */}
            <div className="relative w-full max-w-[380px] mx-auto pt-1">
              <div
                className={`relative w-full rounded-[22px] bg-white border border-[#CBD5E1] shadow-md overflow-hidden transition-all duration-200 flex flex-col justify-between ${
                  !isCardActive ? 'grayscale opacity-75' : ''
                }`}
              >
                {/* 1. TOP HEADER BANNER (Navy Blue) */}
                <div className="relative bg-[#0A2647] text-white px-5 py-3 flex items-center justify-between overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-40 pointer-events-none overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 180 60" preserveAspectRatio="none" fill="none">
                      <path d="M0,0 C60,5 90,45 180,60 L180,0 Z" fill="#1D5D9B" opacity="0.85" />
                      <path d="M40,0 C90,10 120,40 180,35 L180,0 Z" fill="#2A7BC7" opacity="0.75" />
                      <path d="M90,0 C130,5 150,30 180,15 L180,0 Z" fill="#58A2E8" opacity="0.6" />
                    </svg>
                  </div>

                  <div className="flex items-center gap-2.5 relative z-10">
                    <div className="w-7.5 h-7.5 rounded-full border-2 border-white flex items-center justify-center bg-white/10 shrink-0">
                      <ShieldCheck className="w-4.5 h-4.5 text-white" />
                    </div>
                    <div className="w-[1.5px] h-5.5 bg-white/40" />
                    <h3 className="font-sans font-extrabold tracking-wider text-[17px] text-white leading-none">
                      {sampleData.headerTitle}
                    </h3>
                  </div>
                </div>

                {/* 2. CARD BODY: Vertical Layout (Photo on top, Info below) */}
                <div className="p-4.5 flex flex-col items-center text-center space-y-3 min-h-[220px] justify-center">
                  {/* Photo Container */}
                  {cardSettings.showPhoto && (
                    <div className="shrink-0">
                      <div className="w-28 h-32 md:w-32 md:h-36 rounded-2xl overflow-hidden bg-gradient-to-b from-[#D4E8FC] to-[#B8DAFC] border border-[#CBD5E1]/70 flex items-center justify-center shadow-2xs">
                        <img
                          src={driverAvatar}
                          alt={sampleData.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </div>
                  )}

                  {/* Text Details */}
                  <div className="w-full space-y-0.5 flex flex-col items-center">
                    {/* Full Name */}
                    {cardSettings.showName && (
                      <h4 className="text-[24px] font-bold text-[#0B2545] leading-tight">
                        {sampleData.name}
                      </h4>
                    )}

                    {/* ID */}
                    {cardSettings.showId && (
                      <div className="text-[18px] font-semibold text-[#1E293B]">
                        <span>ID: </span>
                        <span>{sampleData.id}</span>
                      </div>
                    )}

                    {/* Company */}
                    {cardSettings.showCompany && (
                      <div className="text-[17px] text-slate-700 font-normal">
                        {sampleData.company}
                      </div>
                    )}

                    {/* Category */}
                    {cardSettings.showCategory && (
                      <div className="text-[17px] text-slate-700 font-normal">
                        <span>ประเภท: </span>
                        <span className="font-semibold text-slate-900">{sampleData.category}</span>
                      </div>
                    )}

                    {/* Status Pill */}
                    {cardSettings.showStatusPill && (
                      <div className="flex items-center justify-center gap-1.5 pt-1">
                        <span className="text-[17px] text-slate-600 font-normal">สถานะ:</span>
                        <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[14px] font-bold bg-[#16A34A] text-white shadow-2xs">
                          <Check className="w-3.5 h-3.5 stroke-[3]" />
                          <span>{sampleData.status}</span>
                        </span>
                      </div>
                    )}

                    {/* Fallback if all unchecked */}
                    {activeCount === 0 && (
                      <div className="py-8 text-center text-slate-400">
                        <p className="text-[18px] font-normal">ยังไม่ได้เลือกข้อมูลให้แสดงบนบัตร</p>
                        <p className="text-[16px] text-slate-400 mt-0.5">เลือกรายการข้อมูลทางด้านซ้าย</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* 3. CARD FOOTER: Decorative Wave Accents */}
                <div className="relative h-9 bg-white overflow-hidden border-t border-slate-100">
                  <div className="absolute bottom-0 left-0 w-24 h-9 pointer-events-none overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none" fill="none">
                      <path d="M0,40 C30,25 60,30 100,40 L0,40 Z" fill="#1D5D9B" opacity="0.8" />
                      <path d="M0,40 C20,15 45,20 80,40 L0,40 Z" fill="#0A2647" />
                    </svg>
                  </div>
                  <div className="absolute bottom-0 right-0 w-24 h-9 pointer-events-none overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 100 40" preserveAspectRatio="none" fill="none">
                      <path d="M0,40 C40,30 70,25 100,40 L100,40 Z" fill="#1D5D9B" opacity="0.8" />
                      <path d="M20,40 C55,20 80,15 100,40 L100,40 Z" fill="#0A2647" />
                    </svg>
                  </div>
                </div>

                {/* Disabled Overlay if card is turned off */}
                {!isCardActive && (
                  <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center z-20">
                    <ShieldCheck className="w-10 h-10 text-rose-400 mb-2" />
                    <div className="text-[20px] font-bold text-white">บัตรถูกปิดการใช้งานชั่วคราว</div>
                    <p className="text-[16px] text-slate-300 mt-1 max-w-[260px]">
                      เปิดสวิตช์ "สถานะ Smart Driver Passport" ด้านซ้ายเพื่อเปิดใช้งานบัตร
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Note text below preview */}
            <p className="text-[16px] text-center text-[#64748B] pt-1">
              * ข้อมูลที่แสดงในตัวอย่างจะเปลี่ยนทันทีตามการติ๊กเลือก Checkbox
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
