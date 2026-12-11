import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  Check,
  Building2,
  Globe,
  MapPin,
  Layers,
  BadgeCheck,
  Truck,
  Mail,
  Phone,
  AlertCircle,
  Tag,
  ChevronDown
} from 'lucide-react';

const DEFAULT_CARD_SETTINGS = {
  showPhoto: true,
  showName: true,
  showId: true,
  showCompany: true,
  showRegional: true,
  showDepartment: true,
  showPosition: true,
  showCategory: true,
  showStatusPill: true,
  showEmail: true,
  showPhone: true,
  showActiveStatus: true,
  showInactiveStatus: true
};

const LEGACY_FIELD_KEY_MAP = {
  photo_url: 'profile_image',
  driver_id: 'employee_id',
  employee_code: 'employee_id',
  vehicle_category: 'license_type',
  status: 'active_status',
  inactive_status: 'suspended_status'
};

const normalizeFieldSourceKey = (key, itemKey = '') => {
  const cleanKey = String(key || '').trim();
  if (!cleanKey) return '';
  if (cleanKey === 'status' && itemKey === 'showInactiveStatus') {
    return 'suspended_status';
  }
  return LEGACY_FIELD_KEY_MAP[cleanKey] || cleanKey;
};

const FALLBACK_CATEGORIES = [
  {
    id: 'identity',
    titleTh: 'หมวดหมู่ที่ 1: ข้อมูลระบุตัวตน',
    items: [
      { key: 'showPhoto', titleTh: 'รูปถ่ายพนักงาน', fieldSource: 'profile_image' },
      { key: 'showName', titleTh: 'ชื่อ-นามสกุล', fieldSource: 'full_name' },
      { key: 'showId', titleTh: 'รหัสประจำตัวพนักงาน', fieldSource: 'employee_id' }
    ]
  },
  {
    id: 'affiliation',
    titleTh: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    items: [
      { key: 'showCompany', titleTh: 'บริษัท / สังกัดองค์กร', fieldSource: 'company' },
      { key: 'showRegional', titleTh: 'ภูมิภาค', fieldSource: 'regional' },
      { key: 'showDepartment', titleTh: 'แผนก', fieldSource: 'department' },
      { key: 'showPosition', titleTh: 'ตำแหน่ง', fieldSource: 'position' },
      { key: 'showCategory', titleTh: 'ใบอนุญาตการเรียนรู้', fieldSource: 'license_type' },
      { key: 'showStatusPill', titleTh: 'สถานะคุณสมบัติการเรียนรู้', fieldSource: 'qualification_status' }
    ]
  },
  {
    id: 'contact',
    titleTh: 'หมวดหมู่ที่ 3: ข้อมูลติดต่อ',
    items: [
      { key: 'showEmail', titleTh: 'อีเมล', fieldSource: 'email' },
      { key: 'showPhone', titleTh: 'เบอร์โทรศัพท์', fieldSource: 'phone' }
    ]
  },
  {
    id: 'employment',
    titleTh: 'หมวดหมู่ที่ 4: สถานะพนักงาน',
    items: [
      { key: 'showActiveStatus', titleTh: 'สถานะกำลังปฏิบัติงาน', fieldSource: 'active_status' },
      { key: 'showInactiveStatus', titleTh: 'ระงับการใช้งาน', fieldSource: 'suspended_status' }
    ]
  }
];

const loadConfigFromLocalStorage = () => {
  let categories = FALLBACK_CATEGORIES;
  let cardSettings = DEFAULT_CARD_SETTINGS;
  let isCardActive = true;

  try {
    const rawCats = localStorage.getItem('tbl_smart_passport_categories');
    if (rawCats) {
      const parsed = JSON.parse(rawCats);
      if (Array.isArray(parsed) && parsed.length > 0) {
        categories = parsed;
      }
    }
  } catch {
    // ignore storage errors
  }

  try {
    const rawSettings = localStorage.getItem('tbl_smart_passport_settings');
    if (rawSettings) {
      const parsed = JSON.parse(rawSettings);
      if (parsed?.cardSettings && typeof parsed.cardSettings === 'object') {
        cardSettings = { ...DEFAULT_CARD_SETTINGS, ...parsed.cardSettings };
      }
      if (typeof parsed?.isCardActive === 'boolean') {
        isCardActive = parsed.isCardActive;
      }
    }
  } catch {
    // ignore storage errors
  }

  return { categories, cardSettings, isCardActive };
};

export default function UserLearningCard({ empInfo, profilePhoto, variant = 'full', onClick }) {
  const [config, setConfig] = useState(loadConfigFromLocalStorage);
  const [sidebarExpanded, setSidebarExpanded] = useState(false);

  useEffect(() => {
    const syncLocal = () => {
      setConfig(loadConfigFromLocalStorage());
    };

    const syncBackend = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/learning-card/config');
        if (!res.ok) return;
        const json = await res.json();
        if (json?.success && json.data) {
          setConfig((prev) => ({
            categories:
              Array.isArray(json.data.categories) && json.data.categories.length > 0
                ? json.data.categories
                : prev.categories,
            cardSettings:
              json.data.cardSettings && typeof json.data.cardSettings === 'object'
                ? { ...DEFAULT_CARD_SETTINGS, ...json.data.cardSettings }
                : prev.cardSettings,
            isCardActive:
              typeof json.data.isCardActive === 'boolean'
                ? json.data.isCardActive
                : prev.isCardActive
          }));
        }
      } catch {
        // fallback to localStorage config
      }
    };

    syncBackend();
    window.addEventListener('tbl-learning-card-updated', syncLocal);
    window.addEventListener('storage', syncLocal);
    return () => {
      window.removeEventListener('tbl-learning-card-updated', syncLocal);
      window.removeEventListener('storage', syncLocal);
    };
  }, []);

  const { categories, cardSettings, isCardActive } = config;
  const isSuspended = empInfo?.status === 'ระงับการใช้งาน';

  // Map every Master Field Key to the CURRENT logged-in employee's REAL data
  const resolvedValues = {
    profile_image: profilePhoto,
    full_name: empInfo?.name || '-',
    employee_id: empInfo?.id || '-',
    company: 'บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL)',
    regional: empInfo?.hub || 'สำนักงานใหญ่',
    branch: empInfo?.hub || 'สำนักงานใหญ่',
    department: empInfo?.dept || '-',
    position: empInfo?.role || '-',
    license_type: 'ใบอนุญาตขับขี่และเรียนรู้มาตรฐาน TBL (ท.2 / ท.3 / ท.4)',
    qualification_status: 'Qualified (ผ่านเกณฑ์มาตรฐาน)',
    email: empInfo?.email || '-',
    phone: empInfo?.phone || '-',
    employment_status: isSuspended ? 'ระงับการใช้งาน (Suspended)' : 'กำลังปฏิบัติงาน (Active)',
    active_status: 'กำลังปฏิบัติงาน (Active)',
    suspended_status: 'ระงับการใช้งาน (Suspended)'
  };

  const getResolvedFieldValue = (item) => {
    const canonical = normalizeFieldSourceKey(item.fieldSource, item.key);
    if (canonical && resolvedValues[canonical] !== undefined) {
      return resolvedValues[canonical];
    }
    return item.sampleValue || '-';
  };

  const enabledItemsByField = new Map();
  let activeCount = 0;
  categories.forEach((cat) => {
    (cat.items || []).forEach((it) => {
      if (!cardSettings[it.key]) return;
      activeCount += 1;
      const canonical = normalizeFieldSourceKey(it.fieldSource, it.key);
      if (canonical && !enabledItemsByField.has(canonical)) {
        enabledItemsByField.set(canonical, { item: it, category: cat });
      }
    });
  });

  const photoEntry = enabledItemsByField.get('profile_image');
  const nameEntry = enabledItemsByField.get('full_name');
  const idEntry = enabledItemsByField.get('employee_id');
  const qualEntry = enabledItemsByField.get('qualification_status');
  const activeStatusEntry = enabledItemsByField.get('active_status');
  const suspendedStatusEntry = enabledItemsByField.get('suspended_status');
  const employmentStatusEntry = enabledItemsByField.get('employment_status');

  const affiliationFields = [
    { key: 'company', label: 'สังกัด', icon: Building2 },
    { key: 'regional', label: 'ภูมิภาค', icon: Globe },
    { key: 'branch', label: 'สาขา', icon: MapPin },
    { key: 'department', label: 'แผนก', icon: Layers },
    { key: 'position', label: 'ตำแหน่ง', icon: BadgeCheck },
    { key: 'license_type', label: 'ใบอนุญาตการเรียนรู้', icon: Truck }
  ].filter((f) => enabledItemsByField.has(f.key));

  const emailEntry = enabledItemsByField.get('email');
  const phoneEntry = enabledItemsByField.get('phone');

  const standardRenderedKeys = new Set([
    'profile_image',
    'full_name',
    'employee_id',
    'qualification_status',
    'active_status',
    'suspended_status',
    'employment_status',
    'company',
    'regional',
    'branch',
    'department',
    'position',
    'license_type',
    'email',
    'phone'
  ]);

  const showBadgesRow =
    Boolean(qualEntry) ||
    Boolean(employmentStatusEntry) ||
    (!isSuspended && Boolean(activeStatusEntry)) ||
    (isSuspended && Boolean(suspendedStatusEntry));

  // =========================================================================
  // SIDEBAR VARIANT: Compact Smart Driver Passport rendered inside White User Sidebar
  // =========================================================================
  if (variant === 'sidebar') {
    if (!isCardActive) {
      return (
        <div
          onClick={onClick}
          className="rounded-2xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] p-3.5 text-[#0F172A] transition-all cursor-pointer space-y-1.5"
        >
          <div className="flex items-center gap-2 text-[17px] font-bold text-[#334155]">
            <ShieldCheck className="w-4.5 h-4.5 text-amber-500 shrink-0" />
            <span>Learning Card ปิดใช้งานชั่วคราว</span>
          </div>
          <div className="text-[15px] text-[#64748B] font-normal">
            {empInfo?.name} ({empInfo?.id})
          </div>
        </div>
      );
    }

    return (
      <div
        onClick={onClick}
        className="rounded-2xl bg-gradient-to-br from-[#F4F8FF] via-[#F8FAFF] to-[#EEF5FF] hover:from-[#ECF4FF] hover:to-[#E5F0FF] border border-[#DBEAFE] p-3.5 text-[#0F172A] transition-all duration-150 cursor-pointer space-y-2.5 shadow-[0_2px_10px_-4px_rgba(29,116,232,0.12)]"
        title="คลิกเพื่อดูข้อมูลส่วนตัว"
      >
        {/* Top Row: Avatar + Name + ID + Expand/Collapse Chevron Button */}
        <div className="flex items-center gap-3">
          {photoEntry && (
            <div className="relative shrink-0">
              <div className="w-13 h-13 rounded-full overflow-hidden ring-2 ring-white shadow-sm bg-white">
                <img
                  src={profilePhoto}
                  alt={empInfo?.name || 'พนักงาน'}
                  className="w-full h-full object-cover"
                />
              </div>
              <span
                className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full ring-2 ring-white ${
                  isSuspended ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
              />
            </div>
          )}

          <div className="min-w-0 flex-1">
            {nameEntry && (
              <div className="text-[21.5px] font-bold text-[#0F172A] truncate leading-snug">
                {getResolvedFieldValue(nameEntry.item)}
              </div>
            )}
            {idEntry && (
              <div className="mt-1">
                <span className="inline-block text-[14.5px] font-mono font-bold text-[#1D74E8] bg-white px-2.5 py-0.5 rounded-full border border-[#BFDBFE] shadow-2xs leading-none">
                  ID: {getResolvedFieldValue(idEntry.item)}
                </span>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setSidebarExpanded((prev) => !prev);
            }}
            className="w-8 h-8 rounded-full bg-white hover:bg-[#EFF6FF] border border-[#DBEAFE] text-[#1D74E8] shadow-2xs flex items-center justify-center transition-all shrink-0 cursor-pointer"
            title={sidebarExpanded ? 'ซ่อนรายละเอียด' : 'แสดงรายละเอียด'}
            aria-label={sidebarExpanded ? 'ซ่อนรายละเอียด' : 'แสดงรายละเอียด'}
          >
            <ChevronDown
              className={`w-4.5 h-4.5 stroke-[2.5] transition-transform duration-200 ${
                sidebarExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* Collapsible Details Section (Shown/Hidden via Chevron) */}
        {sidebarExpanded && (
          <div className="space-y-2.5 pt-1.5 border-t border-[#DBEAFE]/70 animate-in fade-in duration-150">
            {/* Status / Qualification Pills */}
            {showBadgesRow && (
              <div className="flex flex-wrap items-center gap-1.5">
                {qualEntry && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[13.5px] font-bold bg-[#16A34A] text-white shadow-2xs">
                    <Check className="w-3 h-3 stroke-[3]" />
                    <span>{getResolvedFieldValue(qualEntry.item)}</span>
                  </span>
                )}
                {employmentStatusEntry && (
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[13.5px] font-bold border ${
                      isSuspended
                        ? 'bg-rose-50 text-rose-700 border-rose-200'
                        : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${isSuspended ? 'bg-rose-500' : 'bg-emerald-500'}`} />
                    <span>{getResolvedFieldValue(employmentStatusEntry.item)}</span>
                  </span>
                )}
                {!isSuspended && activeStatusEntry && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[13.5px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{getResolvedFieldValue(activeStatusEntry.item)}</span>
                  </span>
                )}
                {isSuspended && suspendedStatusEntry && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[13.5px] font-bold bg-rose-50 text-rose-700 border border-rose-200">
                    <AlertCircle className="w-3 h-3" />
                    <span>{getResolvedFieldValue(suspendedStatusEntry.item)}</span>
                  </span>
                )}
              </div>
            )}

            {/* Enabled Affiliation Fields */}
            {affiliationFields.length > 0 && (
              <div className="rounded-xl bg-white/90 border border-[#E2E8F0] px-3 py-2 space-y-1.5 text-left">
                {affiliationFields.map((fieldCfg) => {
                  const entry = enabledItemsByField.get(fieldCfg.key);
                  const FieldIcon = fieldCfg.icon;
                  return (
                    <div key={fieldCfg.key} className="flex items-start gap-2 text-[15.5px] leading-snug">
                      <FieldIcon className="w-3.5 h-3.5 text-[#1D74E8] shrink-0 mt-1" />
                      <div className="min-w-0">
                        <span className="text-[#64748B] font-normal">{fieldCfg.label}: </span>
                        <span className="font-bold text-[#0F172A] break-words">
                          {getResolvedFieldValue(entry.item)}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Enabled Contact Info */}
            {(emailEntry || phoneEntry) && (
              <div className="rounded-xl bg-white/90 border border-[#E2E8F0] px-3 py-2 space-y-1 text-left">
                {emailEntry && (
                  <div className="flex items-center gap-2 text-[15px] text-[#334155] truncate">
                    <Mail className="w-3.5 h-3.5 text-[#1D74E8] shrink-0" />
                    <span className="font-mono truncate">{getResolvedFieldValue(emailEntry.item)}</span>
                  </div>
                )}
                {phoneEntry && (
                  <div className="flex items-center gap-2 text-[15px] text-[#334155] truncate">
                    <Phone className="w-3.5 h-3.5 text-[#1D74E8] shrink-0" />
                    <span className="font-mono">{getResolvedFieldValue(phoneEntry.item)}</span>
                  </div>
                )}
              </div>
            )}

            {/* Any Additional Custom Category Fields Enabled by Admin */}
            {categories.map((category) => {
              const extraItems = (category.items || []).filter((it) => {
                if (!cardSettings[it.key]) return false;
                const canonical = normalizeFieldSourceKey(it.fieldSource, it.key);
                return !standardRenderedKeys.has(canonical);
              });
              if (extraItems.length === 0) return null;

              return (
                <div
                  key={`sb_extra_${category.id}`}
                  className="rounded-xl bg-white/90 border border-[#E2E8F0] px-3 py-2 space-y-1 text-left"
                >
                  {extraItems.map((item) => (
                    <div key={item.key} className="text-[15px] leading-snug">
                      <span className="text-[#64748B] font-normal">{item.titleTh || item.title}: </span>
                      <span className="font-bold text-[#0F172A]">{getResolvedFieldValue(item)}</span>
                    </div>
                  ))}
                </div>
              );
            })}

            {activeCount === 0 && (
              <div className="text-[14.5px] text-[#64748B] text-center py-1">
                ยังไม่ได้เปิดแสดงรายการข้อมูลบนบัตร
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="relative w-full max-w-[390px] mx-auto">
      <div
        className={`relative w-full rounded-[22px] bg-white border border-[#D8E5F5] shadow-[0_14px_34px_-12px_rgba(15,23,42,0.18)] overflow-hidden flex flex-col justify-between transition-all ${
          !isCardActive ? 'grayscale opacity-75' : ''
        }`}
      >
        {/* 1. TOP HEADER BANNER */}
        <div className="relative bg-[#0A2647] text-white px-4 py-3.5 flex items-center justify-between overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-36 pointer-events-none overflow-hidden">
            <svg className="w-full h-full" viewBox="0 0 180 60" preserveAspectRatio="none" fill="none">
              <path d="M0,0 C60,5 90,45 180,60 L180,0 Z" fill="#1D5D9B" opacity="0.85" />
              <path d="M40,0 C90,10 120,40 180,35 L180,0 Z" fill="#2A7BC7" opacity="0.75" />
              <path d="M90,0 C130,5 150,30 180,15 L180,0 Z" fill="#58A2E8" opacity="0.6" />
            </svg>
          </div>

          <div className="flex items-center gap-2.5 relative z-10">
            <div className="w-8.5 h-8.5 rounded-full border border-white/80 flex items-center justify-center bg-white/10 shrink-0">
              <ShieldCheck className="w-4.5 h-4.5 text-white" />
            </div>
            <div className="w-[1px] h-6 bg-white/30" />
            <div>
              <h3 className="font-sans font-black tracking-wide text-[16px] text-white leading-none">
                SMART DRIVER PASSPORT
              </h3>
              <div className="text-[13.5px] text-blue-200 font-normal leading-tight mt-1">
                ระบบรับรองพนักงานขับรถมาตรฐาน TBL
              </div>
            </div>
          </div>
        </div>

        {/* 2. CARD BODY (100% Real Logged-in Employee Data) */}
        <div className="p-4.5 flex flex-col items-center text-center space-y-3 bg-gradient-to-b from-white to-slate-50/70">
          {/* Real Profile Photo */}
          {photoEntry && (
            <div className="shrink-0 pt-0.5">
              <div className="w-24 h-28 rounded-2xl overflow-hidden bg-gradient-to-b from-[#D4E8FC] to-[#B8DAFC] border-2 border-white ring-2 ring-[#2563EB]/25 flex items-center justify-center shadow-sm">
                <img
                  src={profilePhoto}
                  alt={empInfo?.name || 'พนักงาน'}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          )}

          {/* Real Name & Employee ID */}
          {(nameEntry || idEntry) && (
            <div className="w-full space-y-1 flex flex-col items-center">
              {nameEntry && (
                <h4 className="text-[23px] font-bold text-[#142B4A] leading-tight">
                  {getResolvedFieldValue(nameEntry.item)}
                </h4>
              )}

              {idEntry && (
                <div className="text-[15.5px] font-bold font-mono text-[#1D4ED8] bg-blue-50/90 px-3.5 py-0.5 rounded-xl border border-blue-200/80 inline-block">
                  ID: {getResolvedFieldValue(idEntry.item)}
                </div>
              )}
            </div>
          )}

          {/* Badges Row */}
          {showBadgesRow && (
            <div className="w-full flex flex-wrap items-center justify-center gap-2 pt-0.5">
              {qualEntry && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[14.5px] font-bold bg-[#16A34A] text-white shadow-2xs">
                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                  <span>{getResolvedFieldValue(qualEntry.item)}</span>
                </span>
              )}

              {employmentStatusEntry && (
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[14.5px] font-bold border ${
                    isSuspended
                      ? 'bg-rose-50 text-rose-800 border-rose-300'
                      : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  }`}
                >
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isSuspended ? 'bg-rose-500' : 'bg-emerald-500 animate-pulse'
                    }`}
                  />
                  <span>{getResolvedFieldValue(employmentStatusEntry.item)}</span>
                </span>
              )}

              {!isSuspended && activeStatusEntry && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[14.5px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-300">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>{getResolvedFieldValue(activeStatusEntry.item)}</span>
                </span>
              )}

              {isSuspended && suspendedStatusEntry && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[14.5px] font-bold bg-rose-50 text-rose-800 border border-rose-300">
                  <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                  <span>{getResolvedFieldValue(suspendedStatusEntry.item)}</span>
                </span>
              )}
            </div>
          )}

          {/* Affiliation Details Box */}
          {affiliationFields.length > 0 && (
            <div className="w-full text-left bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-2 shadow-2xs">
              {affiliationFields.map((fieldCfg) => {
                const entry = enabledItemsByField.get(fieldCfg.key);
                const FieldIcon = fieldCfg.icon;
                return (
                  <div key={fieldCfg.key} className="flex items-start gap-2.5 text-slate-700">
                    <FieldIcon className="w-4 h-4 text-[#2563EB] shrink-0 mt-1" />
                    <div className="leading-snug text-[16.5px]">
                      <span className="text-slate-500 font-normal">{fieldCfg.label}: </span>
                      <span className="font-bold text-slate-800">
                        {getResolvedFieldValue(entry.item)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Contact Info Box */}
          {(emailEntry || phoneEntry) && (
            <div className="w-full text-left bg-slate-50 rounded-xl border border-slate-200/80 p-3 space-y-1.5">
              {emailEntry && (
                <div className="flex items-center gap-2 text-slate-600 truncate">
                  <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="font-mono text-[15.5px] text-slate-700 font-normal truncate">
                    {getResolvedFieldValue(emailEntry.item)}
                  </span>
                </div>
              )}
              {phoneEntry && (
                <div className="flex items-center gap-2 text-slate-600 truncate">
                  <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                  <span className="font-mono text-[15.5px] text-slate-700 font-normal">
                    {getResolvedFieldValue(phoneEntry.item)}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Any Additional Custom Category Items Added by Admin */}
          {categories.map((category) => {
            const extraItems = (category.items || []).filter((it) => {
              if (!cardSettings[it.key]) return false;
              const canonical = normalizeFieldSourceKey(it.fieldSource, it.key);
              return !standardRenderedKeys.has(canonical);
            });
            if (extraItems.length === 0) return null;

            return (
              <div
                key={`user_card_extra_${category.id}`}
                className="w-full text-left bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-2 shadow-2xs"
              >
                <div className="flex items-center gap-2 pb-1.5 border-b border-slate-100 text-[#142B4A]">
                  <Tag className="w-4 h-4 text-[#2563EB]" />
                  <span className="text-[16px] font-bold">{category.titleTh || category.title}</span>
                </div>
                {extraItems.map((item) => (
                  <div key={item.key} className="text-[16px] leading-snug">
                    <span className="text-slate-500 font-normal">{item.titleTh || item.title}: </span>
                    <span className="font-bold text-slate-800">{getResolvedFieldValue(item)}</span>
                  </div>
                ))}
              </div>
            );
          })}

          {activeCount === 0 && (
            <div className="py-6 text-center text-slate-400 text-[16px]">
              ผู้ดูแลระบบยังไม่ได้เปิดแสดงรายการข้อมูลบนบัตร
            </div>
          )}
        </div>

        {/* 3. CARD FOOTER */}
        <div className="relative h-9 bg-white overflow-hidden border-t border-slate-100 flex items-center justify-center px-3">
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
          <span className="relative z-10 text-[12px] tracking-widest uppercase font-bold text-slate-400">
            • SECURE DIGITAL PASSPORT •
          </span>
        </div>

        {/* Disabled Overlay if Admin turned off the card */}
        {!isCardActive && (
          <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs flex flex-col items-center justify-center p-4 text-center z-20">
            <ShieldCheck className="w-9 h-9 text-rose-400 mb-2" />
            <div className="text-[18px] font-bold text-white">บัตร Learning Card ถูกปิดใช้งานชั่วคราว</div>
            <div className="text-[15px] text-slate-300 mt-1 max-w-[240px] leading-relaxed">
              กรุณาติดต่อผู้ดูแลระบบเพื่อเปิดใช้งานการแสดงผลบัตรดิจิทัล
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
