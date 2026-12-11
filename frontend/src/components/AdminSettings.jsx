import React, { useState } from 'react';
import {
  SlidersHorizontal,
  FileText,
  Bell,
  ShieldCheck,
  Link2,
  Search,
  RotateCcw,
  Save,
  ChevronDown
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';

export default function AdminSettings({ showToast }) {
  // ==========================================
  // 1. FILTER & SEARCH STATE
  // ==========================================
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all'); // 'all' | 'general' | 'registration' | 'notifications' | 'security' | 'competency'

  // ==========================================
  // 2. SETTINGS STATE
  // ==========================================
  // Card 1: ทั่วไป (General)
  const [generalSettings, setGeneralSettings] = useState({
    systemName: 'TBL REG',
    adminEmail: 'admin@tbl.co.th',
    localeTimezone: 'ไทย / กรุงเทพฯ (UTC+7)'
  });

  // Card 2: การลงทะเบียน (Registration)
  const [regSettings, setRegSettings] = useState({
    isOpenRegistration: true,
    requireApproval: true,
    closeBeforeDays: '3 วัน'
  });

  // Card 3: การแจ้งเตือน (Notifications)
  const [notifSettings, setNotifSettings] = useState({
    inAppNotifications: true,
    emailNotifications: true,
    reminderHours: '24 ชั่วโมง'
  });

  // Card 4: ความปลอดภัย (Security)
  const [securitySettings, setSecuritySettings] = useState({
    twoFactorAdmin: true,
    minPasswordLength: '12 ตัวอักษร',
    idleTimeout: '30 นาที'
  });

  // Card 5: Competency Link
  const [competencyUrl, setCompetencyUrl] = useState('app.competency.com/tbl-reg/sso');
  const [isUrlSaved, setIsUrlSaved] = useState(false);

  // ==========================================
  // 3. HANDLERS
  // ==========================================
  const handleResetFilters = () => {
    setSearchQuery('');
    setCategoryFilter('all');
    if (showToast) showToast('ล้างตัวกรองการค้นหาแล้ว');
  };

  const handleSaveCompetencyUrl = () => {
    setIsUrlSaved(true);
    if (showToast) {
      showToast(`บันทึก URL เชื่อมต่อ Complyee สำเร็จ: https://${competencyUrl}`);
    }
  };

  const handleCancelCompetencyUrl = () => {
    setCompetencyUrl('app.competency.com/tbl-reg/sso');
    setIsUrlSaved(false);
    if (showToast) {
      showToast('ยกเลิกการเปลี่ยนแปลง URL');
    }
  };

  const handleSaveAllSettings = () => {
    setIsUrlSaved(true);
    if (showToast) {
      showToast('บันทึกการตั้งค่าระบบทั้งหมดเรียบร้อยแล้ว');
    }
  };

  // ==========================================
  // 4. FILTER MATCHING LOGIC
  // ==========================================
  const shouldShowCard = (cardKey, cardTitle, keywords = []) => {
    if (categoryFilter !== 'all' && categoryFilter !== cardKey) {
      return false;
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      const matchTitle = cardTitle.toLowerCase().includes(q);
      const matchKeywords = keywords.some((k) => k.toLowerCase().includes(q));
      if (!matchTitle && !matchKeywords) {
        return false;
      }
    }

    return true;
  };

  // Category tab definitions for 1-click navigation
  const categoryTabs = [
    { id: 'all', label: 'ทั้งหมด', icon: SlidersHorizontal },
    { id: 'general', label: 'ทั่วไป', icon: SlidersHorizontal },
    { id: 'registration', label: 'การลงทะเบียน', icon: FileText },
    { id: 'notifications', label: 'การแจ้งเตือน', icon: Bell },
    { id: 'security', label: 'ความปลอดภัย', icon: ShieldCheck },
    { id: 'competency', label: 'Competency Link', icon: Link2 }
  ];

  const showGeneral = shouldShowCard('general', 'ทั่วไป', [
    'ชื่อระบบ',
    'อีเมลติดต่อผู้ดูแล',
    'ภาษา',
    'เขตเวลา',
    'tbl reg',
    'admin@tbl.co.th'
  ]);
  const showRegistration = shouldShowCard('registration', 'การลงทะเบียน', [
    'เปิดรับลงทะเบียน',
    'อนุมัติโดยผู้ดูแล',
    'ปิดรับก่อนเริ่มอบรม',
    'สมัครเรียน'
  ]);
  const showNotifications = shouldShowCard('notifications', 'การแจ้งเตือน', [
    'แจ้งเตือนในระบบ',
    'แจ้งเตือนทางอีเมล',
    'แจ้งเตือนก่อนเริ่มอบรม',
    'เวลาการแจ้งเตือน'
  ]);
  const showSecurity = shouldShowCard('security', 'ความปลอดภัย', [
    'ยืนยันสองขั้นตอน',
    'ความยาวรหัสผ่านขั้นต่ำ',
    'ออกจากระบบเมื่อไม่ใช้งาน',
    '2fa',
    'admin',
    'password'
  ]);
  const showCompetency = shouldShowCard('competency', 'Competency Link', [
    'complyee',
    'sso',
    'url',
    'เชื่อมต่อ',
    'การยืนยันตัวตน',
    'app.competency.com'
  ]);

  const hasAnyVisibleCard =
    showGeneral || showRegistration || showNotifications || showSecurity || showCompetency;

  return (
    <div className="space-y-6 font-thai text-[18px] text-[#0F172A] pb-16 animate-in fade-in duration-150">
      {/* =====================================================================
          1. PAGE HEADER (หัวข้อและปุ่มบันทึกทั้งหมด)
          ===================================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <AdminRibbonHeader
          icon={SlidersHorizontal}
          title="ตั้งค่าระบบ"
        />

        <div className="flex items-center gap-2.5 self-start md:self-auto">
          {(searchQuery.trim() !== '' || categoryFilter !== 'all') && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-[#F8FAFC] border border-[#E2E8F0] hover:border-[#CBD5E1] text-[#475569] hover:text-[#0F172A] rounded-xl text-[17px] font-bold shadow-2xs transition-all cursor-pointer active:scale-[0.98]"
            >
              <RotateCcw className="w-4.5 h-4.5 text-[#64748B]" />
              <span>ล้างตัวกรอง</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleSaveAllSettings}
            className="inline-flex items-center gap-2 px-5.5 py-2.5 bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white rounded-xl text-[18px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
          >
            <Save className="w-5 h-5" />
            <span>บันทึกการตั้งค่า</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          2. WORLD-CLASS SEARCH & CATEGORY NAVIGATION BAR
          ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_24px_-10px_rgba(15,23,42,0.07)] overflow-hidden">
        {/* Top Row: Search Input */}
        <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-5 h-5 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ค้นหาชื่อการตั้งค่า เช่น ชื่อระบบ, อีเมล, ลงทะเบียน, 2FA, Complyee..."
              className="w-full pl-11.5 pr-4 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-normal text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 transition-all"
            />
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleResetFilters}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] text-[#475569] rounded-xl text-[17px] font-bold transition-all cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4 text-[#64748B]" />
              <span>ล้างตัวกรอง</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (showToast) showToast('แสดงผลการตั้งค่าตามเงื่อนไขค้นหา');
              }}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 bg-[#EFF6FF] hover:bg-[#1D74E8] text-[#1D74E8] hover:text-white border border-[#DBEAFE] hover:border-[#1D74E8] rounded-xl text-[17px] font-bold transition-all cursor-pointer whitespace-nowrap"
            >
              <Search className="w-4.5 h-4.5" />
              <span>ค้นหา</span>
            </button>
          </div>
        </div>

        {/* Bottom Row: 1-Click Underline Category Tabs */}
        <div className="px-5 sm:px-6 pt-1 bg-[#F8FAFC]/60 border-t border-[#F1F5F9] flex items-center gap-6 overflow-x-auto custom-scrollbar">
          {categoryTabs.map((tab) => {
            const TabIcon = tab.icon;
            const isActive = categoryFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`relative py-3 text-[18px] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                  isActive
                    ? 'font-bold text-[#1D74E8]'
                    : 'font-semibold text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <TabIcon className={`w-4.5 h-4.5 shrink-0 ${isActive ? 'text-[#1D74E8]' : 'text-[#94A3B8]'}`} />
                <span>{tab.label}</span>
                {isActive && (
                  <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-t-full bg-[#1D74E8]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty Search Fallback */}
      {!hasAnyVisibleCard && (
        <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_24px_-10px_rgba(15,23,42,0.06)] py-16 px-6 text-center">
          <div className="w-15 h-15 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-3.5">
            <Search className="w-7 h-7 text-[#94A3B8]" />
          </div>
          <p className="text-[21px] font-bold text-[#0F172A]">ไม่พบหัวข้อการตั้งค่าที่ตรงกับคำค้นหา</p>
          <p className="text-[17.5px] text-[#64748B] mt-1">ลองใช้คำค้นหาอื่น หรือกดล้างตัวกรองเพื่อดูการตั้งค่าทั้งหมด</p>
          <button
            type="button"
            onClick={handleResetFilters}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#EFF6FF] hover:bg-[#1D74E8] text-[#1D74E8] hover:text-white border border-[#DBEAFE] text-[17px] font-bold transition-all cursor-pointer"
          >
            <RotateCcw className="w-4.5 h-4.5" />
            <span>แสดงการตั้งค่าทั้งหมด</span>
          </button>
        </div>
      )}

      {/* =====================================================================
          3. 2x2 WORLD-CLASS SETTINGS CARDS GRID
          ===================================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* CARD 1: ทั่วไป (General Settings) */}
        {showGeneral && (
          <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_12px_32px_-12px_rgba(29,116,232,0.14)] overflow-hidden transition-all duration-200 flex flex-col">
            <div className="px-6 py-5 bg-gradient-to-r from-[#F5F9FF] via-[#F9FBFF] to-white border-b border-[#E2E8F0]/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2A85F7] to-[#1D74E8] text-white shadow-[0_6px_16px_-4px_rgba(29,116,232,0.45)] flex items-center justify-center shrink-0">
                <SlidersHorizontal className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#0F172A] leading-tight">
                  ทั่วไป
                </h3>
                <p className="text-[16.5px] text-[#64748B] font-normal mt-0.5">
                  ข้อมูลพื้นฐานและเขตเวลาที่ใช้แสดงผลในระบบ
                </p>
              </div>
            </div>

            <div className="p-6 divide-y divide-[#F1F5F9] flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B] sm:w-48 shrink-0">
                  ชื่อระบบ
                </label>
                <div className="flex-1 sm:max-w-xs w-full">
                  <input
                    type="text"
                    value={generalSettings.systemName}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, systemName: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B] sm:w-48 shrink-0">
                  อีเมลติดต่อผู้ดูแล
                </label>
                <div className="flex-1 sm:max-w-xs w-full">
                  <input
                    type="email"
                    value={generalSettings.adminEmail}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, adminEmail: e.target.value })}
                    className="w-full px-4 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-medium text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 transition-all"
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B] sm:w-48 shrink-0">
                  ภาษา / เขตเวลา
                </label>
                <div className="flex-1 sm:max-w-xs w-full relative">
                  <select
                    value={generalSettings.localeTimezone}
                    onChange={(e) => setGeneralSettings({ ...generalSettings, localeTimezone: e.target.value })}
                    className="w-full appearance-none pl-4 pr-10 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 cursor-pointer transition-all"
                  >
                    <option value="ไทย / กรุงเทพฯ (UTC+7)">ไทย / กรุงเทพฯ (UTC+7)</option>
                    <option value="English / Bangkok (UTC+7)">English / Bangkok (UTC+7)</option>
                    <option value="English / Singapore (UTC+8)">English / Singapore (UTC+8)</option>
                    <option value="English / London (UTC+0)">English / London (UTC+0)</option>
                  </select>
                  <ChevronDown className="w-4.5 h-4.5 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CARD 2: การลงทะเบียน (Registration Settings) */}
        {showRegistration && (
          <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_12px_32px_-12px_rgba(2,132,199,0.14)] overflow-hidden transition-all duration-200 flex flex-col">
            <div className="px-6 py-5 bg-gradient-to-r from-[#F0F9FF] via-[#F7FCFF] to-white border-b border-[#E2E8F0]/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#38BDF8] to-[#0284C7] text-white shadow-[0_6px_16px_-4px_rgba(2,132,199,0.45)] flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#0F172A] leading-tight">
                  การลงทะเบียน
                </h3>
                <p className="text-[16.5px] text-[#64748B] font-normal mt-0.5">
                  กำหนดเงื่อนไขการสมัครเรียนและการอนุมัติ
                </p>
              </div>
            </div>

            <div className="p-6 divide-y divide-[#F1F5F9] flex-1">
              <div className="flex items-center justify-between gap-4 pb-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B]">
                  เปิดรับลงทะเบียน
                </label>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[15.5px] font-bold border ${
                      regSettings.isOpenRegistration
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                        : 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0]'
                    }`}
                  >
                    {regSettings.isOpenRegistration ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRegSettings((prev) => ({ ...prev, isOpenRegistration: !prev.isOpenRegistration }))}
                    className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      regSettings.isOpenRegistration ? 'bg-[#1D74E8]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        regSettings.isOpenRegistration ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 py-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B]">
                  อนุมัติโดยผู้ดูแล
                </label>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[15.5px] font-bold border ${
                      regSettings.requireApproval
                        ? 'bg-[#EFF6FF] text-[#1D74E8] border-[#DBEAFE]'
                        : 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0]'
                    }`}
                  >
                    {regSettings.requireApproval ? 'ต้องอนุมัติก่อนเรียน' : 'ลงทะเบียนอัตโนมัติ'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRegSettings((prev) => ({ ...prev, requireApproval: !prev.requireApproval }))}
                    className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      regSettings.requireApproval ? 'bg-[#1D74E8]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        regSettings.requireApproval ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B] sm:w-48 shrink-0">
                  ปิดรับก่อนเริ่มอบรม
                </label>
                <div className="flex-1 sm:max-w-xs w-full relative">
                  <select
                    value={regSettings.closeBeforeDays}
                    onChange={(e) => setRegSettings({ ...regSettings, closeBeforeDays: e.target.value })}
                    className="w-full appearance-none pl-4 pr-10 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 cursor-pointer transition-all"
                  >
                    <option value="1 วัน">1 วัน</option>
                    <option value="2 วัน">2 วัน</option>
                    <option value="3 วัน">3 วัน</option>
                    <option value="5 วัน">5 วัน</option>
                    <option value="7 วัน">7 วัน</option>
                    <option value="14 วัน">14 วัน</option>
                  </select>
                  <ChevronDown className="w-4.5 h-4.5 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CARD 3: การแจ้งเตือน (Notifications Settings) */}
        {showNotifications && (
          <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_12px_32px_-12px_rgba(245,158,11,0.14)] overflow-hidden transition-all duration-200 flex flex-col">
            <div className="px-6 py-5 bg-gradient-to-r from-[#FFFBEB] via-[#FFFDF5] to-white border-b border-[#E2E8F0]/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FBBF24] to-[#D97706] text-white shadow-[0_6px_16px_-4px_rgba(217,119,6,0.45)] flex items-center justify-center shrink-0">
                <Bell className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#0F172A] leading-tight">
                  การแจ้งเตือน
                </h3>
                <p className="text-[16.5px] text-[#64748B] font-normal mt-0.5">
                  ช่องทางและเวลาการแจ้งเตือนกิจกรรมการเรียนรู้
                </p>
              </div>
            </div>

            <div className="p-6 divide-y divide-[#F1F5F9] flex-1">
              <div className="flex items-center justify-between gap-4 pb-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B]">
                  แจ้งเตือนในระบบ
                </label>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[15.5px] font-bold border ${
                      notifSettings.inAppNotifications
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                        : 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0]'
                    }`}
                  >
                    {notifSettings.inAppNotifications ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifSettings((prev) => ({ ...prev, inAppNotifications: !prev.inAppNotifications }))}
                    className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      notifSettings.inAppNotifications ? 'bg-[#1D74E8]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        notifSettings.inAppNotifications ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 py-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B]">
                  แจ้งเตือนทางอีเมล
                </label>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[15.5px] font-bold border ${
                      notifSettings.emailNotifications
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                        : 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0]'
                    }`}
                  >
                    {notifSettings.emailNotifications ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setNotifSettings((prev) => ({ ...prev, emailNotifications: !prev.emailNotifications }))}
                    className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      notifSettings.emailNotifications ? 'bg-[#1D74E8]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        notifSettings.emailNotifications ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B] sm:w-48 shrink-0">
                  แจ้งเตือนก่อนเริ่มอบรม
                </label>
                <div className="flex-1 sm:max-w-xs w-full relative">
                  <select
                    value={notifSettings.reminderHours}
                    onChange={(e) => setNotifSettings({ ...notifSettings, reminderHours: e.target.value })}
                    className="w-full appearance-none pl-4 pr-10 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 cursor-pointer transition-all"
                  >
                    <option value="6 ชั่วโมง">6 ชั่วโมง</option>
                    <option value="12 ชั่วโมง">12 ชั่วโมง</option>
                    <option value="24 ชั่วโมง">24 ชั่วโมง</option>
                    <option value="48 ชั่วโมง">48 ชั่วโมง</option>
                    <option value="72 ชั่วโมง (3 วัน)">72 ชั่วโมง (3 วัน)</option>
                  </select>
                  <ChevronDown className="w-4.5 h-4.5 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CARD 4: ความปลอดภัย (Security Settings) */}
        {showSecurity && (
          <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_12px_32px_-12px_rgba(16,185,129,0.14)] overflow-hidden transition-all duration-200 flex flex-col">
            <div className="px-6 py-5 bg-gradient-to-r from-[#ECFDF5] via-[#F5FDF9] to-white border-b border-[#E2E8F0]/80 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#2CD9B8] to-[#059669] text-white shadow-[0_6px_16px_-4px_rgba(5,150,105,0.45)] flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#0F172A] leading-tight">
                  ความปลอดภัย
                </h3>
                <p className="text-[16.5px] text-[#64748B] font-normal mt-0.5">
                  นโยบายการเข้าสู่ระบบและการป้องกันบัญชีผู้ใช้
                </p>
              </div>
            </div>

            <div className="p-6 divide-y divide-[#F1F5F9] flex-1">
              <div className="flex items-center justify-between gap-4 pb-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B]">
                  ยืนยันสองขั้นตอน (Admin)
                </label>
                <div className="flex items-center gap-3">
                  <span
                    className={`px-3 py-1 rounded-full text-[15.5px] font-bold border ${
                      securitySettings.twoFactorAdmin
                        ? 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]'
                        : 'bg-[#F1F5F9] text-[#64748B] border-[#E2E8F0]'
                    }`}
                  >
                    {securitySettings.twoFactorAdmin ? 'เปิดใช้งาน' : 'ปิดใช้งาน'}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSecuritySettings((prev) => ({ ...prev, twoFactorAdmin: !prev.twoFactorAdmin }))}
                    className={`relative inline-flex h-7 w-13 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                      securitySettings.twoFactorAdmin ? 'bg-[#1D74E8]' : 'bg-[#CBD5E1]'
                    }`}
                  >
                    <span
                      className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                        securitySettings.twoFactorAdmin ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 py-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B] sm:w-48 shrink-0">
                  ความยาวรหัสผ่านขั้นต่ำ
                </label>
                <div className="flex-1 sm:max-w-xs w-full relative">
                  <select
                    value={securitySettings.minPasswordLength}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, minPasswordLength: e.target.value })}
                    className="w-full appearance-none pl-4 pr-10 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 cursor-pointer transition-all"
                  >
                    <option value="8 ตัวอักษร">8 ตัวอักษร</option>
                    <option value="10 ตัวอักษร">10 ตัวอักษร</option>
                    <option value="12 ตัวอักษร">12 ตัวอักษร</option>
                    <option value="16 ตัวอักษร">16 ตัวอักษร</option>
                  </select>
                  <ChevronDown className="w-4.5 h-4.5 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pt-4.5">
                <label className="text-[18.5px] font-semibold text-[#1E293B] sm:w-48 shrink-0">
                  ออกจากระบบเมื่อไม่ใช้งาน
                </label>
                <div className="flex-1 sm:max-w-xs w-full relative">
                  <select
                    value={securitySettings.idleTimeout}
                    onChange={(e) => setSecuritySettings({ ...securitySettings, idleTimeout: e.target.value })}
                    className="w-full appearance-none pl-4 pr-10 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-semibold text-[#0F172A] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 cursor-pointer transition-all"
                  >
                    <option value="15 นาที">15 นาที</option>
                    <option value="30 นาที">30 นาที</option>
                    <option value="60 นาที">60 นาที (1 ชั่วโมง)</option>
                    <option value="120 นาที">120 นาที (2 ชั่วโมง)</option>
                  </select>
                  <ChevronDown className="w-4.5 h-4.5 text-[#64748B] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* =====================================================================
          4. BOTTOM ENTERPRISE INTEGRATION CARD: COMPETENCY LINK
          ===================================================================== */}
      {showCompetency && (
        <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-12px_rgba(15,23,42,0.07)] hover:shadow-[0_12px_32px_-12px_rgba(99,102,241,0.14)] overflow-hidden transition-all duration-200">
          <div className="px-6 py-5 bg-gradient-to-r from-[#F5F3FF] via-[#FAF8FF] to-white border-b border-[#E2E8F0]/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#6366F1] to-[#4F46E5] text-white shadow-[0_6px_16px_-4px_rgba(79,70,229,0.45)] flex items-center justify-center shrink-0">
                <Link2 className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#0F172A] leading-tight">
                  Competency Link
                </h3>
                <p className="text-[16.5px] text-[#64748B] font-normal mt-0.5">
                  กำหนด URL เชื่อมต่อระบบ Complyee สำหรับการยืนยันตัวตนและการลงทะเบียน
                </p>
              </div>
            </div>

            <div className="self-start sm:self-auto">
              {isUrlSaved ? (
                <span className="inline-flex items-center gap-2 text-[#059669] text-[15.5px] font-bold bg-[#ECFDF5] px-3.5 py-1.5 rounded-full border border-[#A7F3D0]">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span>บันทึกแล้ว</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 text-[#64748B] text-[15.5px] font-semibold bg-white px-3.5 py-1.5 rounded-full border border-[#E2E8F0]">
                  <span className="w-2 h-2 rounded-full bg-[#94A3B8]" />
                  <span>ยังไม่ได้บันทึก</span>
                </span>
              )}
            </div>
          </div>

          <div className="p-6 space-y-5">
            <div className="space-y-2.5">
              <label className="block text-[18px] font-semibold text-[#1E293B]">
                URL เชื่อมต่อ Complyee
              </label>

              <div className="flex items-center bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl overflow-hidden focus-within:bg-white focus-within:border-[#1D74E8] focus-within:ring-2 focus-within:ring-[#1D74E8]/15 transition-all">
                <span className="px-4 py-3 bg-[#EFF6FF] text-[#1D74E8] font-mono text-[16.5px] font-bold border-r border-[#DBEAFE] select-none">
                  https://
                </span>
                <input
                  type="text"
                  value={competencyUrl}
                  onChange={(e) => {
                    setCompetencyUrl(e.target.value);
                    setIsUrlSaved(false);
                  }}
                  placeholder="app.competency.com/tbl-reg/sso"
                  className="flex-1 px-4 py-2.5 text-[18px] font-mono font-semibold text-[#0F172A] bg-transparent focus:outline-none placeholder:text-[#94A3B8]"
                />
                <div className="px-4 text-[#1D74E8] pointer-events-none">
                  <Link2 className="w-5 h-5" />
                </div>
              </div>

              <p className="text-[15.5px] text-[#64748B] font-mono flex items-center gap-2 pt-0.5">
                <span>ตัวอย่าง:</span>
                <span className="text-[#1D74E8] underline decoration-[#BFDBFE]">
                  https://app.complyee.com/tbl-reg/sso
                </span>
              </p>
            </div>

            <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleCancelCompetencyUrl}
                className="px-5 py-2.5 bg-white border border-[#E2E8F0] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] text-[#475569] rounded-xl text-[17px] font-bold transition-all cursor-pointer"
              >
                ยกเลิก
              </button>

              <button
                type="button"
                onClick={handleSaveCompetencyUrl}
                className="inline-flex items-center gap-2 px-5.5 py-2.5 bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white rounded-xl text-[17.5px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.52)] hover:-translate-y-0.5 transition-all cursor-pointer active:scale-[0.98]"
              >
                <Save className="w-4.5 h-4.5" />
                <span>บันทึก URL</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
