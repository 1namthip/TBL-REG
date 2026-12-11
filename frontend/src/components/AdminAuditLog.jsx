import React, { useState, useMemo } from 'react';
import {
  Search,
  RotateCw,
  Download,
  Calendar,
  ChevronDown,
  Eye,
  LogIn,
  BookOpen,
  CheckCircle2,
  GraduationCap,
  UserPlus,
  ShieldAlert,
  X,
  Clock,
  Globe,
  User,
  Shield,
  FileSpreadsheet
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';

const INITIAL_LOGS = [
  {
    id: 1,
    date: '5 พ.ย. 2569',
    time: '09:45 น.',
    ip: '10.20.1.15',
    avatarText: 'ผ1',
    avatarBg: 'bg-[#1D4ED8]',
    userName: 'ผู้ใช้งาน1',
    userCode: 'ADM001',
    userRole: 'Admin',
    actionType: 'login',
    actionBadgeText: 'เข้าสู่ระบบ',
    actionBadgeColor: 'bg-blue-50 text-blue-700 border-blue-200/80',
    actionIcon: 'login',
    details: 'เข้าสู่ระบบผู้ดูแลด้วยอีเมลและรหัสผ่าน',
    status: 'success', // 'success' | 'failed'
    device: 'Chrome 128 / macOS 14.5 (Sonoma)',
    module: 'Authentication',
    location: 'สำนักงานใหญ่ (HQ - Network B)'
  },
  {
    id: 2,
    date: '5 พ.ย. 2569',
    time: '09:42 น.',
    ip: '10.20.2.41',
    avatarText: 'ผ2',
    avatarBg: 'bg-[#0D9488]',
    userName: 'ผู้ใช้งาน2',
    userCode: 'EMP001',
    userRole: 'Employee',
    actionType: 'register',
    actionBadgeText: 'ลงทะเบียนเรียน',
    actionBadgeColor: 'bg-sky-50 text-sky-700 border-sky-200/80',
    actionIcon: 'book',
    details: 'ลงทะเบียนหลักสูตร ความปลอดภัยในการทำงาน',
    status: 'success',
    device: 'Edge 128 / Windows 11 Pro',
    module: 'Registration',
    location: 'ศูนย์กระจายสินค้า วังน้อย (DC-01)'
  },
  {
    id: 3,
    date: '5 พ.ย. 2569',
    time: '09:30 น.',
    ip: '10.20.1.15',
    avatarText: 'ผ3',
    avatarBg: 'bg-[#1D4ED8]',
    userName: 'ผู้ใช้งาน3',
    userCode: 'ADM001',
    userRole: 'Admin',
    actionType: 'approve',
    actionBadgeText: 'อนุมัติโครงงาน',
    actionBadgeColor: 'bg-emerald-50 text-emerald-700 border-emerald-200/80',
    actionIcon: 'check',
    details: 'PRJ-069-096 ลดของเสียในกระบวนการผลิต',
    status: 'success',
    device: 'Chrome 128 / Windows 11 Enterprise',
    module: 'Project Management',
    location: 'สำนักงานใหญ่ (HQ - Network B)'
  },
  {
    id: 4,
    date: '5 พ.ย. 2569',
    time: '09:15 น.',
    ip: '10.20.1.22',
    avatarText: 'ผ4',
    avatarBg: 'bg-[#2563EB]',
    userName: 'ผู้ใช้งาน4',
    userCode: 'EMP002',
    userRole: 'Admin',
    actionType: 'grade',
    actionBadgeText: 'บันทึกผลการเรียน',
    actionBadgeColor: 'bg-indigo-50 text-indigo-700 border-indigo-200/80',
    actionIcon: 'grade',
    details: 'อัปเดตคะแนน การวิเคราะห์ข้อมูลเบื้องต้น 24 รายการ',
    status: 'success',
    device: 'Chrome 127 / macOS 14.5',
    module: 'Grades & Evaluation',
    location: 'ศูนย์การเรียนรู้ TBL Academy'
  },
  {
    id: 5,
    date: '5 พ.ย. 2569',
    time: '08:55 น.',
    ip: '10.20.1.15',
    avatarText: 'ผ5',
    avatarBg: 'bg-[#1D4ED8]',
    userName: 'ผู้ใช้งาน5',
    userCode: 'ADM001',
    userRole: 'Admin',
    actionType: 'employee_add',
    actionBadgeText: 'เพิ่มข้อมูลพนักงาน',
    actionBadgeColor: 'bg-purple-50 text-purple-700 border-purple-200/80',
    actionIcon: 'user_plus',
    details: 'เพิ่มข้อมูลพนักงานใหม่ ฝ่ายปฏิบัติการ 3 คน',
    status: 'success',
    device: 'Chrome 128 / Windows 11 Pro',
    module: 'Employee Management',
    location: 'สำนักงานใหญ่ (HQ - Network B)'
  },
  {
    id: 6,
    date: '4 พ.ย. 2569',
    time: '16:48 น.',
    ip: '10.20.3.18',
    avatarText: 'ผ6',
    avatarBg: 'bg-[#E11D48]',
    userName: 'ผู้ใช้งาน6',
    userCode: 'EMP006',
    userRole: 'Employee',
    actionType: 'login',
    actionBadgeText: 'เข้าสู่ระบบ',
    actionBadgeColor: 'bg-rose-50 text-rose-700 border-rose-200/80',
    actionIcon: 'alert',
    details: 'ไม่อนุญาตให้เข้าสู่ระบบ: บัญชีถูกระงับการใช้งาน',
    status: 'failed',
    device: 'Firefox 130 / Android 14 Mobile',
    module: 'Authentication Guard',
    location: 'ศูนย์กระจายสินค้า ขอนแก่น (DC-04)'
  }
];

export default function AdminAuditLog({ showToast }) {
  // State
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'success' | 'failed'
  const [dateFilter, setDateFilter] = useState('1-5 พ.ย. 2569');
  const [actionCategory, setActionCategory] = useState('all');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [selectedLog, setSelectedLog] = useState(null);

  // Total realistic counts from mockup
  const totalCount = 2486;

  // Filter logic
  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      // Status filter
      if (statusFilter !== 'all' && log.status !== statusFilter) return false;

      // Action Category
      if (actionCategory !== 'all' && log.actionType !== actionCategory) return false;

      // Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchUser = log.userName.toLowerCase().includes(q);
        const matchCode = log.userCode.toLowerCase().includes(q);
        const matchIP = log.ip.toLowerCase().includes(q);
        const matchAction = log.actionBadgeText.toLowerCase().includes(q);
        const matchDetails = log.details.toLowerCase().includes(q);
        if (!matchUser && !matchCode && !matchIP && !matchAction && !matchDetails) {
          return false;
        }
      }

      return true;
    });
  }, [logs, statusFilter, actionCategory, searchQuery]);

  // Handle Refresh
  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      if (showToast) {
        showToast('อัปเดตประวัติการใช้งานระบบล่าสุดเรียบร้อยแล้ว');
      }
    }, 700);
  };

  // Handle Export History
  const handleExport = () => {
    if (showToast) {
      showToast('กำลังส่งออกรายงานประวัติการใช้งานระบบ (TBL_Audit_Log.xlsx)...');
    }
    const csvContent =
      'วันและเวลา,IP Address,ผู้ใช้งาน,รหัส,บทบาท,การกระทำ,รายละเอียด,ผลลัพธ์\n' +
      logs
        .map(
          (l) =>
            `"${l.date} ${l.time}","${l.ip}","${l.userName}","${l.userCode}","${l.userRole}","${l.actionBadgeText}","${l.details}","${
              l.status === 'success' ? 'สำเร็จ' : 'ไม่สำเร็จ'
            }"`
        )
        .join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `TBL_Audit_Log_${Date.now()}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  // Helper to render Action Badge Icon
  const renderActionIcon = (iconType) => {
    switch (iconType) {
      case 'login':
        return <LogIn className="w-3.5 h-3.5 shrink-0" />;
      case 'book':
        return <BookOpen className="w-3.5 h-3.5 shrink-0" />;
      case 'check':
        return <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />;
      case 'grade':
        return <GraduationCap className="w-3.5 h-3.5 shrink-0" />;
      case 'user_plus':
        return <UserPlus className="w-3.5 h-3.5 shrink-0" />;
      case 'alert':
        return <ShieldAlert className="w-3.5 h-3.5 shrink-0" />;
      default:
        return <Clock className="w-3.5 h-3.5 shrink-0" />;
    }
  };

  return (
    <div className="space-y-5 font-thai text-[18px] text-slate-800 pb-12 animate-in fade-in duration-150">
      {/* =====================================================================
          1. PAGE HEADER (หัวข้อและปุ่มส่งออก / รีเฟรช)
          ===================================================================== */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <AdminRibbonHeader
          icon={Clock}
          title="ประวัติการใช้งานระบบ"
          badge="บันทึกอัตโนมัติ"
        />

        {/* Action Buttons */}
        <div className="flex items-center gap-2.5 self-start md:self-auto">
          {/* Button 1: Refresh */}
          <button
            type="button"
            onClick={handleRefresh}
            className="inline-flex items-center gap-2 px-4.5 py-2.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-700 hover:text-slate-900 rounded-xl text-[17.5px] font-bold shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
          >
            <RotateCw
              className={`w-4.5 h-4.5 text-slate-500 ${isRefreshing ? 'animate-spin text-[#1D74E8]' : ''}`}
            />
            <span>รีเฟรชข้อมูล</span>
          </button>

          {/* Button 2: Export */}
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#10B981] to-[#059669] hover:from-[#059669] hover:to-[#047857] text-white rounded-xl text-[18px] font-bold shadow-[0_6px_18px_-6px_rgba(5,150,105,0.52)] hover:shadow-[0_10px_22px_-6px_rgba(5,150,105,0.62)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
          >
            <Download className="w-4.5 h-4.5" />
            <span>ส่งออกประวัติ</span>
          </button>
        </div>
      </div>

      {/* =====================================================================
          2. SEARCH & FILTER TOOLBAR
          ===================================================================== */}
      <div className="bg-white rounded-[20px] border border-[#E2E8F0] shadow-[0_4px_20px_-10px_rgba(15,23,42,0.06)] p-4 sm:p-5 flex flex-col xl:flex-row xl:items-center justify-between gap-3.5">
        {/* Left: Search Box */}
        <div className="relative w-full xl:flex-1">
          <Search className="w-5 h-5 text-[#94A3B8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ค้นหาผู้ใช้งาน, รหัสพนักงาน, IP, การกระทำ หรือรายละเอียด..."
            className="w-full pl-11.5 pr-14 py-2.5 bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] rounded-xl text-[18px] font-normal text-[#0F172A] placeholder:text-[#94A3B8] focus:bg-white focus:outline-none focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 transition-all"
          />
          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[13.5px] font-mono font-bold text-[#94A3B8] bg-white border border-[#E2E8F0] px-2 py-0.5 rounded-md pointer-events-none">
            ⌘K
          </span>
        </div>

        {/* Right: Date Dropdown + Action Category */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Date Range Dropdown */}
          <div className="relative">
            <Calendar className="w-4.5 h-4.5 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <select
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
              className="appearance-none pl-10.5 pr-9.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[17.5px] font-semibold text-[#1E293B] hover:border-[#CBD5E1] focus:outline-none focus:border-[#1D74E8] cursor-pointer transition-colors"
            >
              <option value="1-5 พ.ย. 2569">1-5 พ.ย. 2569</option>
              <option value="ย้อนหลัง 7 วัน">ย้อนหลัง 7 วัน</option>
              <option value="ย้อนหลัง 30 วัน">ย้อนหลัง 30 วัน</option>
              <option value="เดือนนี้ (พ.ย. 2569)">เดือนนี้ (พ.ย. 2569)</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Action Category Dropdown */}
          <div className="relative">
            <select
              value={actionCategory}
              onChange={(e) => setActionCategory(e.target.value)}
              className="appearance-none pl-4 pr-9.5 py-2.5 bg-white border border-[#E2E8F0] rounded-xl text-[17.5px] font-semibold text-[#1E293B] hover:border-[#CBD5E1] focus:outline-none focus:border-[#1D74E8] cursor-pointer transition-colors"
            >
              <option value="all">ทุกการกระทำ</option>
              <option value="login">เข้าสู่ระบบ</option>
              <option value="register">ลงทะเบียนเรียน</option>
              <option value="approve">อนุมัติโครงงาน</option>
              <option value="grade">บันทึกผลการเรียน</option>
              <option value="employee_add">เพิ่มข้อมูลพนักงาน</option>
            </select>
            <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* =====================================================================
          3. WORLD-CLASS ENTERPRISE AUDIT TRAIL TABLE CARD
          ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-10px_rgba(15,23,42,0.08)] overflow-hidden">
        {/* Integrated Underline Status Tabs + Live Summary */}
        <div className="px-5 sm:px-6 pt-4 bg-white border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-7 overflow-x-auto custom-scrollbar -mb-px">
            {[
              { id: 'all', label: 'ทั้งหมด', count: totalCount.toLocaleString() },
              {
                id: 'success',
                label: 'สำเร็จ',
                count: logs.filter((l) => l.status === 'success').length
              },
              {
                id: 'failed',
                label: 'ไม่สำเร็จ',
                count: logs.filter((l) => l.status === 'failed').length
              }
            ].map((tab) => {
              const isTabActive = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`relative pb-3.5 text-[20.5px] whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2.5 ${
                    isTabActive
                      ? 'font-bold text-[#1D74E8]'
                      : 'font-medium text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[28px] h-[26px] px-2.5 rounded-full text-[16px] font-bold leading-none transition-colors ${
                      isTabActive
                        ? 'bg-[#1D74E8] text-white shadow-2xs'
                        : 'bg-[#F1F5F9] text-[#64748B]'
                    }`}
                  >
                    {tab.count}
                  </span>
                  {isTabActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[3px] rounded-t-full bg-[#1D74E8]" />
                  )}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 pb-3.5 text-[18px] text-[#64748B]">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0 animate-pulse" />
            <span>
              แสดง <strong className="text-[#0F172A]">{filteredLogs.length}</strong> จาก{' '}
              <strong className="text-[#0F172A]">{logs.length}</strong> รายการ
            </span>
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto custom-scrollbar">
          <table className="w-full text-left border-collapse min-w-[1040px]">
            <thead>
              <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[19.5px] font-bold text-[#475569] select-none">
                <th className="py-4 pl-6 pr-3 w-[235px]">วันและเวลา</th>
                <th className="py-4 px-3 w-[265px]">ผู้ใช้งาน</th>
                <th className="py-4 px-3">การกระทำ & รายละเอียด</th>
                <th className="py-4 px-3 w-[165px] text-center">ผลลัพธ์</th>
                <th className="py-4 pl-3 pr-6 w-[145px] text-center">จัดการ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F1F5F9]">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-16 text-center">
                    <div className="w-15 h-15 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-3">
                      <Clock className="w-7.5 h-7.5 text-[#94A3B8]" />
                    </div>
                    <p className="text-[21px] font-bold text-[#334155]">
                      ไม่พบประวัติกิจกรรมที่ตรงกับเงื่อนไข
                    </p>
                    <p className="text-[18px] text-[#64748B] mt-1">
                      ลองปรับคำค้นหาหรือเลือกสถานะการกรองอื่น
                    </p>
                  </td>
                </tr>
              ) : (
                filteredLogs.map((log) => {
                  const isSuccess = log.status === 'success';

                  return (
                    <tr
                      key={log.id}
                      onClick={() => setSelectedLog(log)}
                      className={`group transition-colors duration-150 cursor-pointer ${
                        isSuccess
                          ? 'bg-white hover:bg-[#F5F9FF]/80'
                          : 'bg-[#FFF1F2]/35 hover:bg-[#FFF1F2]/70'
                      }`}
                    >
                      {/* Col 1: Date & Time + Left Accent Bar */}
                      <td
                        className={`relative py-5 pl-6 pr-3 whitespace-nowrap before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3.5px] before:transition-colors ${
                          isSuccess
                            ? 'before:bg-transparent group-hover:before:bg-[#1D74E8]'
                            : 'before:bg-[#F43F5E]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <span
                            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors shrink-0 ${
                              isSuccess
                                ? 'bg-[#F1F5F9] text-[#64748B] group-hover:bg-[#EFF6FF] group-hover:text-[#1D74E8]'
                                : 'bg-[#FFE4E6] text-[#E11D48]'
                            }`}
                          >
                            <Calendar className="w-4.5 h-4.5" />
                          </span>
                          <div>
                            <div className="text-[18.5px] font-bold text-[#0F172A] leading-tight">
                              {log.date}
                            </div>
                            <div className="text-[16.5px] font-semibold text-[#64748B] mt-0.5">
                              {log.time}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Col 2: User Avatar + Name + Code / Role */}
                      <td className="py-5 px-3">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div
                            className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-[16.5px] font-bold shrink-0 ring-2 ring-white shadow-sm ${log.avatarBg}`}
                          >
                            {log.avatarText}
                          </div>

                          <div className="min-w-0">
                            <div className="text-[20.5px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-tight truncate">
                              {log.userName}
                            </div>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span
                                className={`text-[15px] font-bold font-mono px-2.5 py-0.5 rounded-lg border ${
                                  log.userRole === 'Admin'
                                    ? 'bg-[#EFF6FF] text-[#1D74E8] border-[#DBEAFE]'
                                    : 'bg-[#F1F5F9] text-[#475569] border-[#E2E8F0]'
                                }`}
                              >
                                {log.userCode}
                              </span>
                              <span className="text-[#CBD5E1] text-[14px]">•</span>
                              <span className="text-[16px] font-semibold text-[#64748B]">
                                {log.userRole}
                              </span>
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Col 3: Action Badge (Fixed Uniform Width) + Laser-Aligned Event Details */}
                      <td className="py-5 px-3">
                        <div className="grid grid-cols-[176px_minmax(0,1fr)] items-start gap-3.5">
                          <span
                            className={`w-[176px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-[16px] font-bold border shadow-2xs shrink-0 whitespace-nowrap ${log.actionBadgeColor}`}
                          >
                            {renderActionIcon(log.actionIcon)}
                            <span>{log.actionBadgeText}</span>
                          </span>

                          <div className="min-w-0 space-y-1">
                            <div>
                              <span
                                className={`inline-block text-[19.5px] leading-snug ${
                                  isSuccess
                                    ? 'font-bold text-[#0F172A]'
                                    : 'font-bold text-[#BE123C] bg-[#FFE4E6]/70 px-3 py-0.5 rounded-lg border border-[#FECDD3]'
                                }`}
                              >
                                {log.details}
                              </span>
                            </div>

                            {(log.device || log.location) && (
                              <div className="flex items-center gap-2 text-[15.5px] text-[#64748B] flex-wrap">
                                {log.device && <span>{log.device}</span>}
                                {log.device && log.location && <span className="text-[#CBD5E1]">•</span>}
                                {log.location && <span>{log.location}</span>}
                              </div>
                            )}
                          </div>
                        </div>
                      </td>

                      {/* Col 4: Result Pill */}
                      <td className="py-5 px-3 text-center whitespace-nowrap">
                        {isSuccess ? (
                          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[18px] font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0" />
                            <span>สำเร็จ</span>
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[18px] font-bold bg-[#FFF1F2] text-[#E11D48] border border-[#FECDD3]">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#F43F5E] shrink-0" />
                            <span>ไม่สำเร็จ</span>
                          </span>
                        )}
                      </td>

                      {/* Col 5: Actions (View Detail Pill) */}
                      <td className="py-5 pl-3 pr-6 text-center whitespace-nowrap">
                        <button
                          type="button"
                          title="ดูรายละเอียดเชิงลึก"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedLog(log);
                          }}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#EFF6FF] text-[#1D74E8] border border-[#DBEAFE] hover:bg-[#1D74E8] hover:text-white hover:border-[#1D74E8] text-[17.5px] font-bold transition-all cursor-pointer active:scale-95"
                        >
                          <Eye className="w-4.5 h-4.5 shrink-0" />
                          <span>ดู</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Integrated Enterprise Footer Summary */}
        <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC]/80 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[17.5px] text-[#64748B]">
          <div>
            แสดง <strong className="text-[#0F172A]">{filteredLogs.length}</strong> จาก{' '}
            <strong className="text-[#0F172A]">{logs.length}</strong> รายการ (คลิกที่แถวหรือปุ่ม "ดู" เพื่อตรวจสอบรายละเอียดเชิงลึก)
          </div>
          <div className="inline-flex items-center gap-2 text-[16px] font-semibold text-[#1D74E8]">
            <Clock className="w-4 h-4 shrink-0" />
            <span>บันทึกความปลอดภัยอัตโนมัติ (Audit Trail)</span>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MODAL: ดูรายละเอียดเหตุการณ์ (Log Event Detail Modal)
          ===================================================================== */}
      {selectedLog && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                    selectedLog.status === 'success'
                      ? 'bg-emerald-50 text-emerald-600'
                      : 'bg-rose-50 text-rose-600'
                  }`}
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-[20px] font-bold text-slate-900 leading-tight">
                    รายละเอียดบันทึกความปลอดภัย
                  </h3>
                  <p className="text-[14px] text-slate-500 font-semibold font-mono">
                    ID: LOG-069-{String(selectedLog.id).padStart(4, '0')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 text-[16px]">
              {/* Event Summary Box */}
              <div
                className={`p-3.5 rounded-xl border flex items-center justify-between ${
                  selectedLog.status === 'success'
                    ? 'bg-emerald-50/80 border-emerald-300 text-emerald-900'
                    : 'bg-rose-50/80 border-rose-300 text-rose-900'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg text-[13.5px] font-bold border ${selectedLog.actionBadgeColor}`}
                  >
                    {renderActionIcon(selectedLog.actionIcon)}
                    <span>{selectedLog.actionBadgeText}</span>
                  </span>
                  <span className="font-bold text-[16px]">
                    {selectedLog.details}
                  </span>
                </div>
                <span className="font-bold text-[15px] px-2.5 py-0.5 rounded-full bg-white shadow-2xs">
                  {selectedLog.status === 'success' ? '● สำเร็จ' : '● ไม่สำเร็จ'}
                </span>
              </div>

              {/* Data Grid */}
              <div className="space-y-3 divide-y divide-slate-100">
                <div className="flex items-center justify-between pt-1">
                  <span className="text-slate-600 font-bold flex items-center gap-1.5">
                    <User className="w-4 h-4 text-slate-500" />
                    <span>ผู้ดำเนินการ</span>
                  </span>
                  <span className="text-slate-900 font-bold">
                    {selectedLog.userName} ({selectedLog.userCode} • {selectedLog.userRole})
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2.5">
                  <span className="text-slate-600 font-bold flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>วันและเวลา</span>
                  </span>
                  <span className="text-slate-900 font-semibold">
                    {selectedLog.date} • {selectedLog.time}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2.5">
                  <span className="text-slate-600 font-bold flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-slate-500" />
                    <span>IP Address</span>
                  </span>
                  <span className="text-slate-900 font-mono font-bold text-[15px] bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                    {selectedLog.ip}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2.5">
                  <span className="text-slate-600 font-bold flex items-center gap-1.5">
                    <Shield className="w-4 h-4 text-slate-500" />
                    <span>โมดูลระบบ</span>
                  </span>
                  <span className="text-slate-800 font-semibold">
                    {selectedLog.module}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-2.5">
                  <span className="text-slate-600 font-bold flex items-center gap-1.5">
                    <Globe className="w-4 h-4 text-slate-500" />
                    <span>สถานที่บันทึก</span>
                  </span>
                  <span className="text-slate-800 font-medium">
                    {selectedLog.location}
                  </span>
                </div>

                <div className="flex items-start justify-between pt-2.5">
                  <span className="text-slate-600 font-bold flex items-center gap-1.5 shrink-0">
                    <Clock className="w-4 h-4 text-slate-500" />
                    <span>อุปกรณ์ / Browser</span>
                  </span>
                  <span className="text-slate-700 font-mono text-[14px] text-right">
                    {selectedLog.device}
                  </span>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setSelectedLog(null)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-[16px] font-bold transition-colors cursor-pointer"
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
