import React, { useState, useMemo } from 'react';
import {
  Search,
  Plus,
  Shield,
  ShieldCheck,
  Key,
  SquarePen,
  UserX,
  UserCheck,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  ArrowUpDown,
  X,
  Lock,
  Mail,
  User,
  Building,
  Calendar,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';

const INITIAL_USERS = [
  {
    id: 1,
    name: 'ผู้ใช้งาน1',
    code: 'ADM001',
    email: 'siriporn.w@tbl.co.th',
    role: 'Admin', // 'Admin' | 'Employee'
    status: 'active', // 'active' | 'inactive'
    lastLoginDate: '5 พ.ย. 2569',
    lastLoginTime: '09:45 น.',
    avatarText: 'SI',
    avatarBg: 'bg-[#1D4ED8]',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ'
  },
  {
    id: 2,
    name: 'ผู้ใช้งาน2',
    code: 'EMP002',
    email: 'kamonchanok.s@tbl.co.th',
    role: 'Admin',
    status: 'active',
    lastLoginDate: '5 พ.ย. 2569',
    lastLoginTime: '09:15 น.',
    avatarText: 'KA',
    avatarBg: 'bg-[#2563EB]',
    department: 'ฝ่ายทรัพยากรบุคคล'
  },
  {
    id: 3,
    name: 'ผู้ใช้งาน3',
    code: 'EMP001',
    email: 'nattaphon.j@tbl.co.th',
    role: 'Employee',
    status: 'active',
    lastLoginDate: '5 พ.ย. 2569',
    lastLoginTime: '09:42 น.',
    avatarText: 'NA',
    avatarBg: 'bg-[#0D9488]',
    department: 'ฝ่ายปฏิบัติการ'
  },
  {
    id: 4,
    name: 'ผู้ใช้งาน4',
    code: 'EMP003',
    email: 'thanakorn.w@tbl.co.th',
    role: 'Employee',
    status: 'active',
    lastLoginDate: '4 พ.ย. 2569',
    lastLoginTime: '16:18 น.',
    avatarText: 'TH',
    avatarBg: 'bg-[#7C3AED]',
    department: 'ฝ่ายคลังสินค้าและการขนส่ง'
  },
  {
    id: 5,
    name: 'ผู้ใช้งาน5',
    code: 'EMP004',
    email: 'piyathida.s@tbl.co.th',
    role: 'Employee',
    status: 'active',
    lastLoginDate: '4 พ.ย. 2569',
    lastLoginTime: '14:38 น.',
    avatarText: 'PI',
    avatarBg: 'bg-[#D97706]',
    department: 'ฝ่ายความปลอดภัยและอาชีวอนามัย'
  },
  {
    id: 6,
    name: 'ผู้ใช้งาน6',
    code: 'EMP005',
    email: 'wissarut.p@tbl.co.th',
    role: 'Employee',
    status: 'active',
    lastLoginDate: '4 พ.ย. 2569',
    lastLoginTime: '11:28 น.',
    avatarText: 'WI',
    avatarBg: 'bg-[#DB2777]',
    department: 'ฝ่ายปฏิบัติการ'
  }
];

export default function AdminUsersPermissions({ showToast }) {
  // State
  const [users, setUsers] = useState(INITIAL_USERS);
  const [searchQuery, setSearchQuery] = useState('');
  const [roleFilter, setRoleFilter] = useState('all'); // 'all' | 'Admin' | 'Employee'
  const [statusFilter, setStatusFilter] = useState('all'); // 'all' | 'active' | 'inactive'

  // UI Table Selection, Sort & Pagination State
  const [selectedUserId, setSelectedUserId] = useState(1);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortAsc, setSortAsc] = useState(false);

  // Modals
  const [showAddModal, setShowAddModal] = useState(false);
  const [showRoleModal, setShowRoleModal] = useState(false);
  const [editUser, setEditUser] = useState(null);
  const [resetUser, setResetUser] = useState(null);

  // Form states
  const [newUser, setNewUser] = useState({
    name: '',
    code: '',
    email: '',
    role: 'Employee',
    department: 'ฝ่ายปฏิบัติการ',
    password: ''
  });

  const [newPassword, setNewPassword] = useState('');

  // Counts for tabs (using 1,252 realistic numbers from mockup + dynamic addition)
  const dynamicExtra = users.length - INITIAL_USERS.length;
  const totalCount = 1252 + dynamicExtra;
  const adminCount = users.filter((u) => u.role === 'Admin').length;
  const employeeCount = totalCount - adminCount;

  // Filtered users list
  const filteredUsers = useMemo(() => {
    const list = users.filter((u) => {
      // Role filter
      if (roleFilter !== 'all' && u.role !== roleFilter) return false;

      // Status filter
      if (statusFilter !== 'all' && u.status !== statusFilter) return false;

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = u.name.toLowerCase().includes(q);
        const matchCode = u.code.toLowerCase().includes(q);
        const matchEmail = u.email.toLowerCase().includes(q);
        const matchDept = u.department?.toLowerCase().includes(q);
        if (!matchName && !matchCode && !matchEmail && !matchDept) return false;
      }

      return true;
    });
    return sortAsc ? [...list].reverse() : list;
  }, [users, roleFilter, statusFilter, searchQuery, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(filteredUsers.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * itemsPerPage;
  const paginatedUsers = filteredUsers.slice(startIdx, startIdx + itemsPerPage);
  const showingStart = filteredUsers.length === 0 ? 0 : startIdx + 1;
  const showingEnd = Math.min(startIdx + itemsPerPage, filteredUsers.length);

  // Toggle Status
  const handleToggleStatus = (id) => {
    setUsers((prev) =>
      prev.map((u) => {
        if (u.id === id) {
          const newStatus = u.status === 'active' ? 'inactive' : 'active';
          if (showToast) {
            showToast(
              newStatus === 'active'
                ? `เปิดใช้งานบัญชี "${u.name}" สำเร็จ`
                : `ระงับการใช้งานบัญชี "${u.name}" ชั่วคราว`
            );
          }
          return { ...u, status: newStatus };
        }
        return u;
      })
    );
  };

  // Add User
  const handleCreateUser = (e) => {
    e.preventDefault();
    if (!newUser.name.trim() || !newUser.code.trim()) {
      if (showToast) showToast('กรุณากรอกชื่อและรหัสผู้ใช้งานให้ครบถ้วน');
      return;
    }

    const initials = newUser.name
      .slice(0, 2)
      .toUpperCase();
    const avatarColors = [
      'bg-[#1D4ED8]',
      'bg-[#0D9488]',
      'bg-[#7C3AED]',
      'bg-[#D97706]',
      'bg-[#DB2777]',
      'bg-[#0284C7]'
    ];
    const randomColor =
      avatarColors[Math.floor(Math.random() * avatarColors.length)];

    const created = {
      id: Date.now(),
      name: newUser.name.trim(),
      code: newUser.code.trim().toUpperCase(),
      email: newUser.email.trim() || `${newUser.code.toLowerCase()}@tbl.co.th`,
      role: newUser.role,
      status: 'active',
      lastLoginDate: 'วันนี้',
      lastLoginTime: 'เมื่อสักครู่',
      avatarText: initials || 'US',
      avatarBg: randomColor,
      department: newUser.department
    };

    setUsers((prev) => [created, ...prev]);
    setShowAddModal(false);
    setNewUser({
      name: '',
      code: '',
      email: '',
      role: 'Employee',
      department: 'ฝ่ายปฏิบัติการ',
      password: ''
    });

    if (showToast) {
      showToast(`เพิ่มผู้ใช้ "${created.name}" (${created.code}) เรียบร้อยแล้ว`);
    }
  };

  // Edit User
  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editUser) return;

    setUsers((prev) =>
      prev.map((u) => (u.id === editUser.id ? { ...editUser } : u))
    );
    if (showToast) {
      showToast(`อัปเดตข้อมูล "${editUser.name}" สำเร็จ`);
    }
    setEditUser(null);
  };

  // Reset Password
  const handleSavePassword = (e) => {
    e.preventDefault();
    if (!resetUser) return;

    if (showToast) {
      showToast(`รีเซ็ตรหัสผ่านสำหรับ "${resetUser.name}" เรียบร้อยแล้ว`);
    }
    setResetUser(null);
    setNewPassword('');
  };

  return (
    <div className="font-thai text-[18px] text-[#111827] pb-12 animate-in fade-in duration-150">
      {/* Main Clean White Enterprise Canvas (Matches AdminReports Modern SaaS Style) */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
        {/* =====================================================================
            1. TOP HEADER ROW (Title Left + Role Permissions & + Add User Right)
            ===================================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <AdminRibbonHeader
            icon={Shield}
            title="จัดการผู้ใช้และสิทธิ์"
          />

          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
            <button
              type="button"
              onClick={() => setShowRoleModal(true)}
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-[#EEF4FF] hover:bg-[#E0EBFF] border border-[#C7DCFF] hover:border-[#93C5FD] text-[#1D4ED8] text-[17.5px] font-bold shadow-[0_2px_10px_-4px_rgba(29,116,232,0.2)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <ShieldCheck className="w-5 h-5 text-[#1D74E8]" />
              <span>จัดการสิทธิ์ตามบทบาท</span>
            </button>

            <button
              type="button"
              onClick={() => setShowAddModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[18px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <Plus className="w-5 h-5 text-white shrink-0" />
              <span>เพิ่มผู้ใช้</span>
            </button>
          </div>
        </div>

        {/* =====================================================================
            2. SOFT GRAY SEARCH & FILTER PILL STRIP (Matches AdminReports Toolbar)
            ===================================================================== */}
        <div className="bg-[#F6F7F9] rounded-[16px] p-3.5 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Left: Clean White Search Input */}
          <div className="relative w-full xl:flex-1 min-w-[240px]">
            <Search className="w-4.5 h-4.5 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="ค้นหารหัส ชื่อ-นามสกุล หรืออีเมล..."
              className="w-full pl-10.5 pr-10 py-2.5 bg-white border border-[#E5E7EB] rounded-xl text-[17.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
            />
            <SlidersHorizontal className="w-4.5 h-4.5 text-[#6B7280] absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          </div>

          {/* Right: Pill Filter Dropdowns */}
          <div className="flex items-center gap-2.5 flex-wrap xl:justify-end">
            {/* Role Select Pill */}
            <div className="relative">
              <Shield className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={roleFilter}
                onChange={(e) => {
                  setRoleFilter(e.target.value);
                  setCurrentPage(1);
                }}
                title="กรองตามบทบาท"
                className="appearance-none pl-9.5 pr-8 py-2.5 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[17px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
              >
                <option value="all">ทุกบทบาท</option>
                <option value="Admin">Admin</option>
                <option value="Employee">Employee</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Status Select Pill */}
            <div className="relative">
              <UserCheck className="w-4 h-4 text-[#4B5563] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={statusFilter}
                onChange={(e) => {
                  setStatusFilter(e.target.value);
                  setCurrentPage(1);
                }}
                title="กรองตามสถานะบัญชี"
                className="appearance-none pl-9.5 pr-8 py-2.5 bg-white border border-[#E5E7EB] hover:border-[#D1D5DB] rounded-xl text-[17px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] transition-colors cursor-pointer"
              >
                <option value="all">ทุกสถานะ</option>
                <option value="active">ใช้งาน</option>
                <option value="inactive">ระงับการใช้งาน</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {(roleFilter !== 'all' || statusFilter !== 'all' || searchQuery.trim() !== '') && (
              <button
                type="button"
                onClick={() => {
                  setRoleFilter('all');
                  setStatusFilter('all');
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className="px-3.5 py-2.5 rounded-xl text-[16.5px] font-bold text-[#2563EB] bg-[#EFF6FF] hover:bg-[#DBEAFE] transition-colors cursor-pointer"
              >
                ล้างตัวกรอง
              </button>
            )}
          </div>
        </div>

        {/* =====================================================================
            3. UNIFIED ENTERPRISE DATA TABLE CARD (Role Tabs + Table + Footer Pagination)
            ===================================================================== */}
        <div className="bg-white rounded-[22px] border border-[#E2E8F0] shadow-[0_6px_28px_-10px_rgba(15,23,42,0.07)] overflow-hidden">
          {/* Integrated Underline Role Tabs + Live Summary */}
          <div className="px-5 sm:px-6 pt-3.5 bg-white border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
              {[
                { id: 'all', label: 'ทั้งหมด', count: totalCount.toLocaleString() },
                { id: 'Admin', label: 'Admin', count: adminCount },
                { id: 'Employee', label: 'Employee', count: employeeCount.toLocaleString() }
              ].map((tab) => {
                const isTabActive = roleFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setRoleFilter(tab.id);
                      setCurrentPage(1);
                    }}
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

            <div className="flex items-center gap-2 pb-3 text-[18px] text-[#64748B]">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0" />
              <span>
                แสดง <strong className="text-[#0F172A]">{paginatedUsers.length}</strong> จาก{' '}
                <strong className="text-[#0F172A]">{filteredUsers.length}</strong> รายการ
              </span>
            </div>
          </div>

          {/* Enterprise Table */}
          <div className="overflow-x-auto custom-scrollbar">
            <table className="w-full text-left border-collapse min-w-[1020px]">
              <thead>
                <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[19.5px] font-bold text-[#475569] select-none">
                  <th className="py-4 pl-6 pr-3 w-[145px]">รหัสผู้ใช้</th>
                  <th className="py-4 px-3">ผู้ใช้งาน</th>
                  <th className="py-4 px-3 w-[225px]">แผนก</th>
                  <th className="py-4 px-3 w-[145px]">บทบาท</th>
                  <th className="py-4 px-3 w-[185px]">
                    <button
                      type="button"
                      onClick={() => setSortAsc((prev) => !prev)}
                      className="inline-flex items-center gap-1.5 hover:text-[#1D74E8] transition-colors cursor-pointer"
                    >
                      <span>เข้าสู่ระบบล่าสุด</span>
                      <ArrowUpDown className="w-4.5 h-4.5 text-[#1D74E8]" />
                    </button>
                  </th>
                  <th className="py-4 px-3 w-[170px] text-center">สถานะบัญชี</th>
                  <th className="py-4 pl-3 pr-6 w-[225px] text-center">จัดการ</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#F1F5F9]">
                {paginatedUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-16 text-center">
                      <div className="w-14 h-14 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-center mx-auto mb-3">
                        <User className="w-7 h-7 text-[#94A3B8]" />
                      </div>
                      <p className="text-[21px] font-bold text-[#334155]">
                        ไม่พบข้อมูลผู้ใช้ที่ตรงกับเงื่อนไข
                      </p>
                      <p className="text-[18px] text-[#64748B] mt-1">
                        ลองปรับคำค้นหาหรือเลือกสถานะอื่น
                      </p>
                    </td>
                  </tr>
                ) : (
                  paginatedUsers.map((user) => {
                    const isAdmin = user.role === 'Admin';
                    const isActive = user.status === 'active';
                    const isSelected = selectedUserId === user.id;

                    return (
                      <tr
                        key={user.id}
                        onClick={() => setSelectedUserId(user.id)}
                        className={`group transition-colors duration-150 cursor-pointer ${
                          isSelected
                            ? 'bg-[#EFF6FF]/65'
                            : 'bg-white hover:bg-[#F5F9FF]/75'
                        }`}
                      >
                        {/* Col 1: User Code Pill + Left Accent Bar */}
                        <td className="relative py-5 pl-6 pr-3 whitespace-nowrap before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-[3px] before:bg-transparent group-hover:before:bg-[#1D74E8] before:transition-colors">
                          <span className="inline-flex items-center px-3.5 py-1.5 rounded-xl bg-[#EFF6FF] text-[#1D74E8] border border-[#DBEAFE] text-[17.5px] font-bold font-mono tracking-tight">
                            {user.code}
                          </span>
                        </td>

                        {/* Col 2: User Avatar + Name + Email */}
                        <td className="py-5 px-3">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div
                              className={`w-12 h-12 rounded-full flex items-center justify-center text-white text-[16.5px] font-bold tracking-wide shrink-0 ring-2 ring-white shadow-sm ${user.avatarBg}`}
                            >
                              {user.avatarText}
                            </div>
                            <div className="min-w-0">
                              <div className="text-[21px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors leading-snug truncate">
                                {user.name}
                              </div>
                              <div className="text-[17.5px] text-[#64748B] truncate mt-0.5">
                                {user.email}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Col 3: Department */}
                        <td className="py-5 px-3">
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#F1F5F9] text-[#334155] text-[17.5px] font-semibold">
                            {user.department || '-'}
                          </span>
                        </td>

                        {/* Col 4: Role Pill */}
                        <td className="py-5 px-3 whitespace-nowrap">
                          {isAdmin ? (
                            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[17px] font-bold bg-[#EFF6FF] text-[#1D74E8] border border-[#DBEAFE]">
                              <Shield className="w-4 h-4 shrink-0" />
                              <span>Admin</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[17px] font-bold bg-[#F8FAFC] text-[#475569] border border-[#E2E8F0]">
                              Employee
                            </span>
                          )}
                        </td>

                        {/* Col 5: Last Login Date & Time */}
                        <td className="py-5 px-3 whitespace-nowrap">
                          <div className="inline-flex items-center gap-2.5">
                            <span className="w-8 h-8 rounded-lg bg-[#F1F5F9] text-[#64748B] group-hover:bg-[#EFF6FF] group-hover:text-[#1D74E8] flex items-center justify-center transition-colors shrink-0">
                              <Calendar className="w-4.5 h-4.5" />
                            </span>
                            <div>
                              <div className="text-[18.5px] font-bold text-[#1E293B] leading-tight">
                                {user.lastLoginDate}
                              </div>
                              <div className="text-[16.5px] text-[#64748B] mt-0.5">
                                {user.lastLoginTime}
                              </div>
                            </div>
                          </div>
                        </td>

                        {/* Col 6: Account Status Pill */}
                        <td className="py-5 px-3 text-center whitespace-nowrap">
                          {isActive ? (
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[18px] font-bold bg-[#ECFDF5] text-[#059669] border border-[#A7F3D0]">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#10B981] shrink-0" />
                              <span>ใช้งาน</span>
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[18px] font-bold bg-[#F1F5F9] text-[#64748B] border border-[#CBD5E1]">
                              <span className="w-2.5 h-2.5 rounded-full bg-[#94A3B8] shrink-0" />
                              <span>ระงับการใช้งาน</span>
                            </span>
                          )}
                        </td>

                        {/* Col 7: Tactile Pastel Action Buttons */}
                        <td className="py-5 pl-3 pr-6 text-center whitespace-nowrap">
                          <div className="inline-flex items-center justify-center gap-2">
                            <button
                              type="button"
                              title="แก้ไขข้อมูลผู้ใช้"
                              onClick={(e) => {
                                e.stopPropagation();
                                setEditUser({ ...user });
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-[17.5px] font-bold text-[#1D74E8] bg-[#EFF6FF] border border-[#DBEAFE] hover:bg-[#1D74E8] hover:text-white hover:border-[#1D74E8] transition-all cursor-pointer active:scale-95"
                            >
                              <SquarePen className="w-4.5 h-4.5 shrink-0" />
                              <span>แก้ไข</span>
                            </button>

                            <button
                              type="button"
                              title="รีเซ็ตรหัสผ่าน"
                              onClick={(e) => {
                                e.stopPropagation();
                                setResetUser(user);
                                setNewPassword('');
                              }}
                              className="w-11 h-11 inline-flex items-center justify-center rounded-xl text-[#D97706] bg-[#FFFBEB] border border-[#FDE68A] hover:bg-[#F59E0B] hover:text-white hover:border-[#F59E0B] transition-all cursor-pointer active:scale-95"
                            >
                              <Key className="w-4.5 h-4.5" />
                            </button>

                            <button
                              type="button"
                              title={
                                isActive
                                  ? 'ระงับการใช้งานชั่วคราว'
                                  : 'เปิดใช้งานบัญชี'
                              }
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleStatus(user.id);
                              }}
                              className={`w-11 h-11 inline-flex items-center justify-center rounded-xl border transition-all cursor-pointer active:scale-95 ${
                                isActive
                                  ? 'text-[#E11D48] bg-[#FFF1F2] border-[#FECDD3] hover:bg-[#E11D48] hover:text-white hover:border-[#E11D48]'
                                  : 'text-[#059669] bg-[#ECFDF5] border-[#A7F3D0] hover:bg-[#059669] hover:text-white hover:border-[#059669]'
                              }`}
                            >
                              {isActive ? (
                                <UserX className="w-4.5 h-4.5" />
                              ) : (
                                <UserCheck className="w-4.5 h-4.5" />
                              )}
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

          {/* Integrated Footer Pagination */}
          <div className="px-5 sm:px-6 py-4 bg-[#F8FAFC]/80 border-t border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[18px] text-[#64748B]">
            <div>
              แสดง <span className="font-bold text-[#0F172A]">{showingStart} – {showingEnd}</span> จาก{' '}
              <span className="font-bold text-[#0F172A]">{filteredUsers.length}</span> รายการ (รายชื่อผู้ใช้งาน)
            </div>

            <div className="flex items-center gap-1.5 self-center sm:self-auto">
              <button
                type="button"
                disabled={safePage <= 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1D74E8] hover:border-[#BFDBFE] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าก่อนหน้า"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                <button
                  key={pg}
                  type="button"
                  onClick={() => setCurrentPage(pg)}
                  className={`min-w-[40px] h-[40px] px-3 rounded-xl text-[17.5px] font-bold transition-colors cursor-pointer ${
                    pg === safePage
                      ? 'bg-[#1D74E8] text-white shadow-2xs'
                      : 'bg-white border border-[#E2E8F0] text-[#334155] hover:bg-[#EFF6FF] hover:text-[#1D74E8]'
                  }`}
                >
                  {pg}
                </button>
              ))}

              <button
                type="button"
                disabled={safePage >= totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                className="w-10 h-10 flex items-center justify-center rounded-xl border border-[#E2E8F0] bg-white text-[#475569] hover:bg-[#EFF6FF] hover:text-[#1D74E8] hover:border-[#BFDBFE] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed transition-colors"
                aria-label="หน้าถัดไป"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-2.5 self-end sm:self-auto">
              <span className="text-[#64748B]">รายการต่อหน้า</span>
              <div className="relative">
                <select
                  value={itemsPerPage}
                  onChange={(e) => {
                    setItemsPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="appearance-none pl-4 pr-9 py-1.5 bg-white border border-[#E2E8F0] rounded-xl text-[17.5px] font-bold text-[#0F172A] focus:outline-none focus:border-[#1D74E8] cursor-pointer"
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <ChevronDown className="w-4 h-4 text-[#64748B] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================================
          MODAL 1: เพิ่มผู้ใช้ใหม่ (Add User Modal)
          ===================================================================== */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <User className="w-4 h-4" />
                </div>
                <h3 className="text-[20px] font-semibold text-slate-900">
                  เพิ่มผู้ใช้งานใหม่
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-5 space-y-4">
              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  รหัสผู้ใช้งาน / รหัสพนักงาน <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น EMP006 หรือ ADM003"
                  value={newUser.code}
                  onChange={(e) =>
                    setNewUser({ ...newUser, code: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[16px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  ชื่อ-นามสกุล / ชื่อผู้ใช้ <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น ผู้ใช้งาน7 หรือ ชัยวัฒน์ มั่นคง"
                  value={newUser.name}
                  onChange={(e) =>
                    setNewUser({ ...newUser, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[16px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  อีเมลบริษัท (Corporate Email)
                </label>
                <input
                  type="email"
                  placeholder="เช่น user7@tbl.co.th"
                  value={newUser.email}
                  onChange={(e) =>
                    setNewUser({ ...newUser, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[16px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[15px] font-medium text-slate-700 mb-1">
                    บทบาท (Role)
                  </label>
                  <select
                    value={newUser.role}
                    onChange={(e) =>
                      setNewUser({ ...newUser, role: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[15.5px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Employee">Employee</option>
                    <option value="Admin">Admin</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[15px] font-medium text-slate-700 mb-1">
                    แผนก
                  </label>
                  <select
                    value={newUser.department}
                    onChange={(e) =>
                      setNewUser({ ...newUser, department: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[15.5px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="ฝ่ายปฏิบัติการ">ฝ่ายปฏิบัติการ</option>
                    <option value="ฝ่ายทรัพยากรบุคคล">ฝ่ายทรัพยากรบุคคล</option>
                    <option value="ฝ่ายเทคโนโลยีสารสนเทศ">ฝ่าย IT</option>
                    <option value="ฝ่ายคลังสินค้าและการขนส่ง">ฝ่ายคลังสินค้า</option>
                    <option value="ฝ่ายความปลอดภัย">ฝ่ายความปลอดภัย</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  รหัสผ่านเริ่มต้น
                </label>
                <input
                  type="password"
                  placeholder="ค่าเริ่มต้น: Tbl@2026"
                  value={newUser.password}
                  onChange={(e) =>
                    setNewUser({ ...newUser, password: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[16px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-[15.5px] font-normal text-slate-600 hover:text-slate-800 rounded-xl"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl text-[15.5px] font-medium shadow-xs transition-colors cursor-pointer"
                >
                  บันทึกผู้ใช้
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 2: จัดการสิทธิ์ตามบทบาท (Role Permissions Matrix Modal)
          ===================================================================== */}
      {showRoleModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-2xl w-full overflow-hidden animate-in zoom-in-95 duration-150 max-h-[90vh] flex flex-col">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-[20px] font-semibold text-slate-900 leading-snug">
                    โครงสร้างสิทธิ์ตามบทบาท (Role-based Access Control)
                  </h3>
                  <p className="text-[14.5px] text-slate-500 font-normal">
                    กำหนดขอบเขตการเข้าถึงข้อมูลและเมนูการทำงานของระบบ TBL REG
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowRoleModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 overflow-y-auto space-y-5 flex-1">
              {/* Role 1: Admin */}
              <div className="p-4 rounded-xl border border-blue-200/80 bg-blue-50/30 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[14px] font-medium bg-sky-100 text-sky-800">
                      <Shield className="w-3.5 h-3.5 text-sky-700" />
                      <span>Admin (ผู้ดูแลระบบ)</span>
                    </span>
                    <span className="text-[14px] text-slate-500">
                      สิทธิ์เต็มรูปแบบ
                    </span>
                  </div>
                  <span className="text-[13.5px] text-blue-600 font-medium">
                    จัดการได้ทุกฟังก์ชัน
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[15px] text-slate-700 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>จัดการข้อมูลพนักงานและประวัติการอบรม</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>จัดการตารางเรียนและปฏิทินปฏิบัติงาน</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>จัดการวิชา หลักสูตร และกลุ่มเรียน</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>บันทึกผลการเรียนและคะแนนประเมิน</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ออกรายงานและส่งออกไฟล์ Excel/PDF</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>จัดการบัญชีผู้ใช้งานและสิทธิ์การเข้าถึง</span>
                  </div>
                </div>
              </div>

              {/* Role 2: Employee */}
              <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/60 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[14px] font-medium bg-slate-200 text-slate-800">
                      <span>Employee (พนักงาน / ผู้เรียน)</span>
                    </span>
                    <span className="text-[14px] text-slate-500">
                      สิทธิ์เฉพาะข้อมูลตนเอง
                    </span>
                  </div>
                  <span className="text-[13.5px] text-slate-500">
                    เข้าถึงข้อมูลการเรียนรู้
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[15px] text-slate-700 pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ดูตารางเรียนและกิจกรรมอบรมของตนเอง</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ลงทะเบียนเข้ารับการอบรมและคอร์สเรียน</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ตรวจสอบผลการเรียนและวุฒิบัตร (Certificates)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>ส่งรายงานโครงงานและผลงานการปฏิบัติงาน</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-4 border-t border-slate-100 flex items-center justify-end">
              <button
                type="button"
                onClick={() => setShowRoleModal(false)}
                className="px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-[15.5px] font-medium transition-colors cursor-pointer"
              >
                ปิดหน้าต่าง
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 3: แก้ไขข้อมูลผู้ใช้ (Edit User Modal)
          ===================================================================== */}
      {editUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-md w-full overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                  <SquarePen className="w-4 h-4" />
                </div>
                <h3 className="text-[20px] font-semibold text-slate-900">
                  แก้ไขข้อมูลผู้ใช้งาน
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setEditUser(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="p-5 space-y-4">
              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  รหัสผู้ใช้งาน (ไม่สามารถแก้ไขได้)
                </label>
                <input
                  type="text"
                  disabled
                  value={editUser.code}
                  className="w-full px-3.5 py-2 bg-slate-100 border border-slate-200 rounded-xl text-[16px] font-mono text-slate-500 cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  ชื่อ-นามสกุล / ชื่อผู้ใช้งาน
                </label>
                <input
                  type="text"
                  required
                  value={editUser.name}
                  onChange={(e) =>
                    setEditUser({ ...editUser, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[16px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  อีเมล (Email)
                </label>
                <input
                  type="email"
                  value={editUser.email}
                  onChange={(e) =>
                    setEditUser({ ...editUser, email: e.target.value })
                  }
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[16px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[15px] font-medium text-slate-700 mb-1">
                    บทบาท
                  </label>
                  <select
                    value={editUser.role}
                    onChange={(e) =>
                      setEditUser({ ...editUser, role: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[15.5px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Admin">Admin</option>
                    <option value="Employee">Employee</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[15px] font-medium text-slate-700 mb-1">
                    สถานะบัญชี
                  </label>
                  <select
                    value={editUser.status}
                    onChange={(e) =>
                      setEditUser({ ...editUser, status: e.target.value })
                    }
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[15.5px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="active">ใช้งาน</option>
                    <option value="inactive">ระงับการใช้งาน</option>
                  </select>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setEditUser(null)}
                  className="px-4 py-2 text-[15.5px] font-normal text-slate-600 hover:text-slate-800 rounded-xl"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl text-[15.5px] font-medium shadow-xs transition-colors cursor-pointer"
                >
                  บันทึกการแก้ไข
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          MODAL 4: รีเซ็ตรหัสผ่าน (Reset Password Modal)
          ===================================================================== */}
      {resetUser && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl max-w-sm w-full overflow-hidden animate-in zoom-in-95 duration-150">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
                  <Key className="w-4 h-4" />
                </div>
                <h3 className="text-[20px] font-semibold text-slate-900">
                  รีเซ็ตรหัสผ่าน
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setResetUser(null)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePassword} className="p-5 space-y-4">
              <div className="p-3 bg-amber-50/60 border border-amber-200/70 rounded-xl text-[14.5px] text-amber-900 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  กำลังตั้งรหัสผ่านใหม่สำหรับ <strong>{resetUser.name}</strong> ({resetUser.code})
                </span>
              </div>

              <div>
                <label className="block text-[15px] font-medium text-slate-700 mb-1">
                  รหัสผ่านใหม่
                </label>
                <input
                  type="password"
                  required
                  placeholder="กรอกรหัสผ่านใหม่..."
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-3.5 py-2 bg-slate-50 border border-slate-200 rounded-xl text-[16px] font-normal text-slate-800 focus:bg-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setResetUser(null)}
                  className="px-4 py-2 text-[15.5px] font-normal text-slate-600 hover:text-slate-800 rounded-xl"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[15.5px] font-medium shadow-xs transition-colors cursor-pointer"
                >
                  ยืนยันรีเซ็ต
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
