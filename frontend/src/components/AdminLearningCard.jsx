import React, { useState, useEffect } from 'react';
import driverAvatar from '../assets/driver-avatar.png';
import employeeProfileService from '../services/employeeProfileService';
import AdminRibbonHeader from './AdminRibbonHeader';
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
  FileBadge,
  ChevronDown,
  ChevronUp,
  Globe,
  Layers,
  BadgeCheck,
  Mail,
  Phone,
  Activity,
  AlertCircle,
  Plus,
  PlusCircle,
  Edit3,
  Trash2,
  X,
  Tag,
  Calendar,
  Clock,
  FileText,
  Heart,
  MapPin,
  GraduationCap,
  Sparkles,
  AlertTriangle,
  Hash,
  Search
} from 'lucide-react';

// =========================================================================
// 1. Icon Dictionary & Selectable Icons for Categories and Fields
// =========================================================================
const ALL_ICONS = {
  User,
  Briefcase,
  ShieldCheck,
  Truck,
  GraduationCap,
  Calendar,
  FileBadge,
  Building2,
  Globe,
  Layers,
  BadgeCheck,
  Award,
  Mail,
  Phone,
  Activity,
  Heart,
  MapPin,
  FileText,
  Sparkles,
  Hash,
  Tag
};

// 6 Recommended Standard Icons as requested by User
const SELECTABLE_ICONS = [
  { name: 'User', icon: User, label: 'ข้อมูลส่วนตัว', sub: 'รูปถ่ายพนักงาน, ชื่อ-นามสกุล, รหัสพนักงาน' },
  { name: 'Briefcase', icon: Briefcase, label: 'ข้อมูลการทำงาน', sub: 'ตำแหน่ง, แผนก, หน่วยงาน' },
  { name: 'ShieldCheck', icon: ShieldCheck, label: 'ความปลอดภัย', sub: 'สถานะการอบรม, ใบรับรองความปลอดภัย' },
  { name: 'Truck', icon: Truck, label: 'ข้อมูลการขับขี่', sub: 'ประเภทรถ, ใบอนุญาตขับขี่, ข้อมูลผู้ขับรถ' },
  { name: 'GraduationCap', icon: GraduationCap, label: 'ประวัติการอบรม', sub: 'หลักสูตร, คะแนน และผลการอบรม' },
  { name: 'Calendar', icon: Calendar, label: 'วันหมดอายุ', sub: 'วันหมดอายุใบอนุญาตและใบรับรอง' }
];

const getIconComponent = (iconName) => {
  return ALL_ICONS[iconName] || Tag;
};

// =========================================================================
// 2. Real System Employee Fallback Data & Master Field Definitions
// =========================================================================
const MOCK_EMPLOYEE_DATA = {
  profile_image: '',
  full_name: 'นายสมชาย ใจดี',
  employee_id: 'EMP-640821',
  driver_id: 'DRI-00012345',
  employee_code: 'EMP-640821',
  company: 'บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL)',
  regional: 'ภาคกลาง (DC วังน้อย)',
  branch: 'สำนักงานใหญ่ TBL',
  department: 'ฝ่ายปฏิบัติการขนส่งและกระจายสินค้า',
  position: 'พนักงานขับขี่อาวุโส (Senior Fleet Driver)',
  license_type: 'ใบอนุญาตขับขี่และเรียนรู้มาตรฐาน TBL (ท.2 / ท.3 / ท.4)',
  vehicle_category: 'รถบรรทุก 10 ล้อ (ใบอนุญาตชนิด ท.2 / ท.3 / ท.4)',
  qualification_status: 'Qualified (ผ่านเกณฑ์มาตรฐาน)',
  email: 'somchai.j@tbl.co.th',
  phone: '081-111-0001 (ต่อ 4178)',
  employment_status: 'กำลังปฏิบัติงาน (Active)',
  status: 'active'
};

// Standard Master Employee Database Fields (synced live from GET /api/employee-fields)
const SUPPORTED_EMPLOYEE_FIELDS = [
  // หมวดหมู่ที่ 1: ข้อมูลระบุตัวตน
  {
    field: 'profile_image',
    labelTh: 'รูปถ่ายพนักงาน',
    labelEn: 'Profile Photo',
    label: 'รูปถ่ายพนักงาน (profile_image)',
    description: 'แสดงภาพถ่ายหน้าตรงพนักงานขับรถบริเวณกึ่งกลางด้านบนของการ์ด',
    dataType: 'image',
    categoryId: 'identity',
    categoryLabel: 'หมวดหมู่ที่ 1: ข้อมูลระบุตัวตน',
    defaultIcon: 'User',
    sampleValue: 'รูปถ่ายโปรไฟล์พนักงานจากระบบ'
  },
  {
    field: 'full_name',
    labelTh: 'ชื่อ-นามสกุล',
    labelEn: 'Full Name',
    label: 'ชื่อ-นามสกุล (full_name)',
    description: 'แสดงชื่อและนามสกุลจริงภาษาไทยตัวหนาสีกรมท่า #142B4A',
    dataType: 'text',
    categoryId: 'identity',
    categoryLabel: 'หมวดหมู่ที่ 1: ข้อมูลระบุตัวตน',
    defaultIcon: 'User',
    sampleValue: MOCK_EMPLOYEE_DATA.full_name
  },
  {
    field: 'employee_id',
    labelTh: 'รหัสประจำตัวพนักงาน',
    labelEn: 'Employee ID',
    label: 'รหัสประจำตัวพนักงาน (employee_id)',
    description: 'แสดงรหัสประจำตัวพนักงานจริงในระบบ TBL REG (เช่น EMP-640821)',
    dataType: 'text',
    categoryId: 'identity',
    categoryLabel: 'หมวดหมู่ที่ 1: ข้อมูลระบุตัวตน',
    defaultIcon: 'Briefcase',
    sampleValue: MOCK_EMPLOYEE_DATA.employee_id
  },
  // หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ
  {
    field: 'company',
    labelTh: 'บริษัท / สังกัดองค์กร',
    labelEn: 'Company',
    label: 'บริษัท / สังกัดองค์กร (company)',
    description: 'แสดงชื่อบริษัทขนส่งหรือสังกัดองค์กรของพนักงาน เช่น บจก. ไทยเบฟเวอเรจ โลจิสติกส์',
    dataType: 'text',
    categoryId: 'affiliation',
    categoryLabel: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    defaultIcon: 'Briefcase',
    sampleValue: MOCK_EMPLOYEE_DATA.company
  },
  {
    field: 'regional',
    labelTh: 'Regional / ภูมิภาค',
    labelEn: 'Regional',
    label: 'Regional / ภูมิภาค (regional)',
    description: 'แสดงชื่อภูมิภาคและศูนย์กระจายสินค้าปฏิบัติการที่พนักงานสังกัด',
    dataType: 'text',
    categoryId: 'affiliation',
    categoryLabel: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    defaultIcon: 'Briefcase',
    sampleValue: MOCK_EMPLOYEE_DATA.regional
  },
  {
    field: 'branch',
    labelTh: 'สาขา / ศูนย์ปฏิบัติการ',
    labelEn: 'Branch',
    label: 'สาขา / ศูนย์ปฏิบัติการ (branch)',
    description: 'แสดงชื่อสาขาหรือศูนย์ปฏิบัติการประจำตัวของพนักงานในระบบ',
    dataType: 'text',
    categoryId: 'affiliation',
    categoryLabel: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    defaultIcon: 'Briefcase',
    sampleValue: MOCK_EMPLOYEE_DATA.branch
  },
  {
    field: 'department',
    labelTh: 'แผนก',
    labelEn: 'Department',
    label: 'แผนก (department)',
    description: 'แสดงชื่อแผนกเต็มของพนักงานจากฐานข้อมูลบุคลากร',
    dataType: 'text',
    categoryId: 'affiliation',
    categoryLabel: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    defaultIcon: 'Briefcase',
    sampleValue: MOCK_EMPLOYEE_DATA.department
  },
  {
    field: 'position',
    labelTh: 'ตำแหน่ง',
    labelEn: 'Position',
    label: 'ตำแหน่ง (position)',
    description: 'แสดงตำแหน่งงานจริงของพนักงานในองค์กร',
    dataType: 'text',
    categoryId: 'affiliation',
    categoryLabel: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    defaultIcon: 'Briefcase',
    sampleValue: MOCK_EMPLOYEE_DATA.position
  },
  {
    field: 'license_type',
    labelTh: 'ประเภทใบอนุญาตการเรียนรู้',
    labelEn: 'License Type',
    label: 'ประเภทใบอนุญาตการเรียนรู้ (license_type)',
    description: 'แสดงประเภทใบอนุญาตขับขี่หรือใบอนุญาตการเรียนรู้มาตรฐาน TBL',
    dataType: 'text',
    categoryId: 'affiliation',
    categoryLabel: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    defaultIcon: 'Truck',
    sampleValue: MOCK_EMPLOYEE_DATA.license_type
  },
  {
    field: 'qualification_status',
    labelTh: 'สถานะคุณสมบัติการเรียนรู้',
    labelEn: 'Qualification Status',
    label: 'สถานะคุณสมบัติการเรียนรู้ (qualification_status)',
    description: 'แสดงป้ายรับรองคุณสมบัติการผ่านการอบรมและประเมินมาตรฐานความปลอดภัย (Qualified)',
    dataType: 'text',
    categoryId: 'affiliation',
    categoryLabel: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    defaultIcon: 'ShieldCheck',
    sampleValue: MOCK_EMPLOYEE_DATA.qualification_status
  },
  // หมวดหมู่ที่ 3: ข้อมูลติดต่อ
  {
    field: 'email',
    labelTh: 'อีเมล',
    labelEn: 'Email',
    label: 'อีเมล (email)',
    description: 'แสดงที่อยู่อีเมลทางการสำหรับติดต่อประสานงานในองค์กร',
    dataType: 'text',
    categoryId: 'contact',
    categoryLabel: 'หมวดหมู่ที่ 3: ข้อมูลติดต่อ',
    defaultIcon: 'User',
    sampleValue: MOCK_EMPLOYEE_DATA.email
  },
  {
    field: 'phone',
    labelTh: 'เบอร์โทรศัพท์',
    labelEn: 'Phone',
    label: 'เบอร์โทรศัพท์ (phone)',
    description: 'แสดงหมายเลขโทรศัพท์ติดต่อด่วนหรือเบอร์ติดต่อภายในองค์กร',
    dataType: 'text',
    categoryId: 'contact',
    categoryLabel: 'หมวดหมู่ที่ 3: ข้อมูลติดต่อ',
    defaultIcon: 'User',
    sampleValue: MOCK_EMPLOYEE_DATA.phone
  },
  // หมวดหมู่ที่ 4: สถานะพนักงาน
  {
    field: 'employment_status',
    labelTh: 'สถานะการปฏิบัติงาน',
    labelEn: 'Employment Status',
    label: 'สถานะการปฏิบัติงาน (employment_status)',
    description: 'แสดงสถานะการปฏิบัติงานปัจจุบันของพนักงานจากฐานข้อมูลกลาง',
    dataType: 'text',
    categoryId: 'employment',
    categoryLabel: 'หมวดหมู่ที่ 4: สถานะพนักงาน',
    defaultIcon: 'ShieldCheck',
    sampleValue: MOCK_EMPLOYEE_DATA.employment_status
  },
  {
    field: 'active_status',
    labelTh: 'สถานะกำลังปฏิบัติงาน',
    labelEn: 'Active Status',
    label: 'สถานะกำลังปฏิบัติงาน (active_status)',
    description: 'แสดงป้ายสถานะสีเขียวพร้อมไอคอน เมื่อพนักงานอยู่ในสถานะพร้อมปฏิบัติงานตามปกติ',
    dataType: 'text',
    categoryId: 'employment',
    categoryLabel: 'หมวดหมู่ที่ 4: สถานะพนักงาน',
    defaultIcon: 'ShieldCheck',
    sampleValue: 'กำลังปฏิบัติงาน (Active)'
  },
  {
    field: 'suspended_status',
    labelTh: 'ระงับการใช้งาน',
    labelEn: 'Suspended Status',
    label: 'ระงับการใช้งาน (suspended_status)',
    description: 'แสดงป้ายเตือนสถานะสีแดง/ส้ม เมื่อพนักงานถูกระงับการใช้งานหรือพักปฏิบัติงานชั่วคราว',
    dataType: 'text',
    categoryId: 'employment',
    categoryLabel: 'หมวดหมู่ที่ 4: สถานะพนักงาน',
    defaultIcon: 'ShieldCheck',
    sampleValue: 'ระงับการใช้งาน (Suspended)'
  }
];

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

const migrateCategoriesSchema = (rawCategories) => {
  if (!Array.isArray(rawCategories) || rawCategories.length === 0) return INITIAL_CATEGORIES;
  return rawCategories.map((cat) => ({
    ...cat,
    items: Array.isArray(cat.items)
      ? cat.items.map((item) => ({
          ...item,
          fieldSource: normalizeFieldSourceKey(item.fieldSource, item.key)
        }))
      : []
  }));
};

// =========================================================================
// 3. Baseline Default Categories & Display Settings
// =========================================================================
const INITIAL_CATEGORIES = [
  {
    id: 'identity',
    titleTh: 'หมวดหมู่ที่ 1: ข้อมูลระบุตัวตน',
    titleEn: 'Identity',
    title: 'หมวดหมู่ที่ 1: ข้อมูลระบุตัวตน (Identity)',
    icon: 'User',
    isDefault: true,
    items: [
      {
        key: 'showPhoto',
        titleTh: 'รูปถ่ายพนักงาน',
        titleEn: 'Profile Photo',
        title: 'รูปถ่ายพนักงาน (Profile Photo)',
        description: 'แสดงภาพถ่ายหน้าตรงพนักงานขับรถบริเวณกึ่งกลางด้านบนของการ์ด',
        dataType: 'image',
        fieldSource: 'profile_image',
        icon: 'User',
        isDefault: true
      },
      {
        key: 'showName',
        titleTh: 'ชื่อ-นามสกุล',
        titleEn: 'Full Name',
        title: 'ชื่อ-นามสกุล (Full Name)',
        description: 'แสดงชื่อและนามสกุลจริงภาษาไทยตัวหนาสีกรมท่า #142B4A',
        dataType: 'text',
        fieldSource: 'full_name',
        icon: 'FileBadge',
        isDefault: true
      },
      {
        key: 'showId',
        titleTh: 'รหัสประจำตัวพนักงาน',
        titleEn: 'Employee ID',
        title: 'รหัสประจำตัวพนักงาน (Employee ID)',
        description: 'แสดงรหัสประจำตัวพนักงานจริงในระบบ TBL REG (เช่น EMP-640821)',
        dataType: 'text',
        fieldSource: 'employee_id',
        icon: 'Briefcase',
        isDefault: true
      }
    ]
  },
  {
    id: 'affiliation',
    titleTh: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ',
    titleEn: 'Affiliation & Qualification',
    title: 'หมวดหมู่ที่ 2: สังกัดและคุณสมบัติ (Affiliation & Qualification)',
    icon: 'Award',
    isDefault: true,
    items: [
      {
        key: 'showCompany',
        titleTh: 'บริษัท / สังกัดองค์กร',
        titleEn: 'Company',
        title: 'บริษัท / สังกัดองค์กร (Company)',
        description: 'แสดงชื่อบริษัทขนส่งหรือสังกัดองค์กรของพนักงาน เช่น บจก. ไทยเบฟเวอเรจ โลจิสติกส์',
        dataType: 'text',
        fieldSource: 'company',
        icon: 'Building2',
        isDefault: true
      },
      {
        key: 'showRegional',
        titleTh: 'Regional (ภูมิภาคหรือเขตที่พนักงานสังกัด)',
        titleEn: 'Regional',
        title: 'Regional (ภูมิภาคหรือเขตที่พนักงานสังกัด)',
        description: 'แสดงชื่อภูมิภาคและศูนย์กระจายสินค้าปฏิบัติการ (เช่น ภาคกลาง - DC วังน้อย) แทนรหัส',
        dataType: 'text',
        fieldSource: 'regional',
        icon: 'Globe',
        isDefault: true
      },
      {
        key: 'showDepartment',
        titleTh: 'แผนก',
        titleEn: 'Department',
        title: 'แผนก (Department)',
        description: 'แสดงชื่อแผนกเต็ม เช่น ฝ่ายปฏิบัติการขนส่งและกระจายสินค้า แทนรหัสอ้างอิง',
        dataType: 'text',
        fieldSource: 'department',
        icon: 'Layers',
        isDefault: true
      },
      {
        key: 'showPosition',
        titleTh: 'ตำแหน่ง',
        titleEn: 'Position',
        title: 'ตำแหน่ง (Position)',
        description: 'แสดงตำแหน่งงานจริงของพนักงาน เช่น พนักงานขับขี่อาวุโส (Senior Fleet Driver)',
        dataType: 'text',
        fieldSource: 'position',
        icon: 'BadgeCheck',
        isDefault: true
      },
      {
        key: 'showCategory',
        titleTh: 'ประเภทใบอนุญาตการเรียนรู้',
        titleEn: 'License Type',
        title: 'ประเภทใบอนุญาตการเรียนรู้ (License Type)',
        description: 'แสดงประเภทใบอนุญาตขับขี่หรือใบอนุญาตการเรียนรู้มาตรฐาน TBL',
        dataType: 'text',
        fieldSource: 'license_type',
        icon: 'Truck',
        isDefault: true
      },
      {
        key: 'showStatusPill',
        titleTh: 'สถานะคุณสมบัติการเรียนรู้',
        titleEn: 'Qualification Status',
        title: 'สถานะคุณสมบัติการเรียนรู้ (Qualification Status)',
        description: 'แสดงป้ายรับรองคุณสมบัติการผ่านการอบรมและประเมินมาตรฐานความปลอดภัย (Qualified)',
        dataType: 'text',
        fieldSource: 'qualification_status',
        icon: 'Award',
        isDefault: true
      }
    ]
  },
  {
    id: 'contact',
    titleTh: 'หมวดหมู่ที่ 3: ข้อมูลติดต่อ',
    titleEn: 'Contact Information',
    title: 'หมวดหมู่ที่ 3: ข้อมูลติดต่อ (Contact Information)',
    icon: 'Phone',
    isDefault: true,
    items: [
      {
        key: 'showEmail',
        titleTh: 'อีเมล',
        titleEn: 'Email',
        title: 'อีเมล (Email)',
        description: 'แสดงที่อยู่อีเมลทางการสำหรับติดต่อประสานงาน (เช่น somchai.j@tbl.co.th)',
        dataType: 'text',
        fieldSource: 'email',
        icon: 'Mail',
        isDefault: true
      },
      {
        key: 'showPhone',
        titleTh: 'เบอร์โทรศัพท์',
        titleEn: 'Phone',
        title: 'เบอร์โทรศัพท์ (Phone)',
        description: 'แสดงหมายเลขโทรศัพท์ติดต่อด่วนหรือเบอร์ติดต่อภายในองค์กร',
        dataType: 'text',
        fieldSource: 'phone',
        icon: 'Phone',
        isDefault: true
      }
    ]
  },
  {
    id: 'employment',
    titleTh: 'หมวดหมู่ที่ 4: สถานะพนักงาน',
    titleEn: 'Employment Status',
    title: 'หมวดหมู่ที่ 4: สถานะพนักงาน (Employment Status)',
    icon: 'Activity',
    isDefault: true,
    items: [
      {
        key: 'showActiveStatus',
        titleTh: 'สถานะกำลังปฏิบัติงาน',
        titleEn: 'Active Status',
        title: 'สถานะกำลังปฏิบัติงาน (Active)',
        description: 'แสดงป้ายสถานะสีเขียวพร้อมไอคอน เมื่อพนักงานอยู่ในสถานะพร้อมปฏิบัติงานตามปกติ',
        dataType: 'text',
        fieldSource: 'active_status',
        icon: 'CheckCircle2',
        isDefault: true
      },
      {
        key: 'showInactiveStatus',
        titleTh: 'ระงับการใช้งาน',
        titleEn: 'Suspended Status',
        title: 'ระงับการใช้งาน (Suspended)',
        description: 'แสดงป้ายเตือนสถานะสีแดง/ส้ม เมื่อพนักงานถูกระงับการใช้งานหรือพักปฏิบัติงานชั่วคราว',
        dataType: 'text',
        fieldSource: 'suspended_status',
        icon: 'AlertCircle',
        isDefault: true
      }
    ]
  }
];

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

// =========================================================================
// 4. Enhanced Setting List Row Component (Friendly Toggle Switch & Clean UI)
// =========================================================================
function SettingListRow({
  checked,
  onToggle,
  iconName,
  title,
  description,
  dataType,
  fieldSource,
  onEdit,
  onDelete
}) {
  const Icon = getIconComponent(iconName);
  const typeLabel =
    dataType === 'text'
      ? 'ข้อความ'
      : dataType === 'number'
        ? 'ตัวเลข'
        : dataType === 'date'
          ? 'วันที่'
          : 'รูปภาพ';

  return (
    <div
      onClick={onToggle}
      title={fieldSource ? `ฟิลด์ข้อมูล: ${fieldSource}` : undefined}
      className={`group px-4 py-3.5 rounded-2xl border transition-all duration-200 cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-3 select-none ${
        checked
          ? 'bg-[#F5FAFF] border-[#BFDBFE] shadow-[0_4px_14px_-8px_rgba(29,116,232,0.22)]'
          : 'bg-white border-[#E5EDF6] hover:border-[#BFDBFE] hover:bg-[#FAFBFD]'
      }`}
    >
      {/* Left Details */}
      <div className="flex items-start sm:items-center gap-3.5 min-w-0 flex-1">
        <div
          className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-all mt-0.5 sm:mt-0 border ${
            checked
              ? 'bg-[#DBEAFE] text-[#1D74E8] border-[#BFDBFE]'
              : 'bg-[#F1F5F9] text-[#94A3B8] border-[#E2E8F0] group-hover:bg-[#EFF6FF] group-hover:text-[#1D74E8]'
          }`}
        >
          <Icon className="w-5 h-5" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className={`text-[21px] font-bold leading-snug transition-colors ${
                checked ? 'text-[#0F172A]' : 'text-[#475569] group-hover:text-[#0F172A]'
              }`}
            >
              {title}
            </span>
            {dataType && (
              <span
                className={`px-2.5 py-0.5 rounded-full text-[14.5px] font-bold border ${
                  checked
                    ? 'bg-white text-[#1D4ED8] border-[#DBEAFE]'
                    : 'bg-[#F8FAFC] text-[#64748B] border-[#E2E8F0]'
                }`}
              >
                {typeLabel}
              </span>
            )}
          </div>
          {description && (
            <p className="text-[17.5px] text-[#64748B] font-normal leading-snug mt-0.5 line-clamp-2">
              {description}
            </p>
          )}
        </div>
      </div>

      {/* Right Controls: Edit, Delete + Friendly Toggle Switch */}
      <div
        className="flex items-center justify-end gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#F1F5F9]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onEdit}
          className="w-8.5 h-8.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#EFF6FF] hover:border-[#93C5FD] text-[#64748B] hover:text-[#1D74E8] flex items-center justify-center cursor-pointer transition-colors"
          title="แก้ไขรายการข้อมูลนี้"
        >
          <Edit3 className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="w-8.5 h-8.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#FFF1F2] hover:border-[#FDA4AF] text-[#94A3B8] hover:text-[#E11D48] flex items-center justify-center cursor-pointer transition-colors"
          title="ลบรายการข้อมูลนี้"
        >
          <Trash2 className="w-4 h-4" />
        </button>

        {/* Smooth Sliding Toggle Switch */}
        <button
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={onToggle}
          title={checked ? 'คลิกเพื่อซ่อนรายการนี้จากบัตร' : 'คลิกเพื่อเปิดแสดงรายการนี้บนบัตร'}
          className={`relative ml-1.5 inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer focus:outline-none ${
            checked ? 'bg-[#1D74E8]' : 'bg-[#CBD5E1] hover:bg-[#94A3B8]'
          }`}
        >
          <span
            className={`inline-block h-5.5 w-5.5 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
              checked ? 'translate-x-[23px]' : 'translate-x-[3px]'
            }`}
          />
        </button>
      </div>
    </div>
  );
}

// =========================================================================
// 5. Main Component: AdminLearningCard
// =========================================================================
export default function AdminLearningCard({ showToast, currentUser }) {
  // Categories schema state (automatically migrates legacy fieldSource keys to canonical Master Field keys)
  const [categories, setCategories] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_smart_passport_categories');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return migrateCategoriesSchema(parsed);
        }
      }
    } catch (e) {
      console.warn('Could not read categories from localStorage', e);
    }
    return INITIAL_CATEGORIES;
  });

  // Checkbox settings state ({ [key]: boolean })
  const [cardSettings, setCardSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_smart_passport_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed?.cardSettings) {
          return { ...DEFAULT_CARD_SETTINGS, ...parsed.cardSettings };
        }
      }
    } catch (e) {
      console.warn('Could not read settings from localStorage', e);
    }
    return DEFAULT_CARD_SETTINGS;
  });

  // Master Activation Switch
  const [isCardActive, setIsCardActive] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_smart_passport_settings');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed?.isCardActive === 'boolean') {
          return parsed.isCardActive;
        }
      }
    } catch (e) {
      console.warn('Could not read card active status', e);
    }
    return true;
  });

  // Category Collapsible state ({ [catId]: boolean })
  const [collapsedCategories, setCollapsedCategories] = useState({});

  // Preview Employment Status simulation mode: 'active' | 'inactive'
  const [previewSimulatedStatus, setPreviewSimulatedStatus] = useState('active');

  // Loading state & feedback
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccessMessage, setSaveSuccessMessage] = useState('');

  // -----------------------------------------------------------------------
  // Modals States
  // -----------------------------------------------------------------------
  // 1. Category Modal (Add / Edit)
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null); // null for create, object for edit
  const [categoryFormData, setCategoryFormData] = useState({
    titleTh: '',
    titleEn: '',
    icon: 'User'
  });
  const [categoryFormError, setCategoryFormError] = useState('');

  // 2. Item Modal (Add / Edit) - Strictly linked to Standard Master Fields
  const [isItemModalOpen, setIsItemModalOpen] = useState(false);
  const [targetCategoryId, setTargetCategoryId] = useState('');
  const [editingItem, setEditingItem] = useState(null);
  const [itemFormData, setItemFormData] = useState({
    titleTh: '',
    titleEn: '',
    description: '',
    dataType: 'text',
    fieldSource: '',
    enabled: true,
    icon: 'User'
  });
  const [itemFormError, setItemFormError] = useState('');

  // Live Master Employee Fields Schema & Real Employee Data from Backend API
  const [employeeFieldOptions, setEmployeeFieldOptions] = useState(SUPPORTED_EMPLOYEE_FIELDS);
  const [liveEmployeeData, setLiveEmployeeData] = useState(null);

  const fetchLearningCardBootstrap = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/learning-card/config');
      if (res.ok) {
        const json = await res.json();
        if (json.success) {
          if (Array.isArray(json.masterFields) && json.masterFields.length > 0) {
            setEmployeeFieldOptions(json.masterFields);
          }
          if (json.previewEmployee) {
            setLiveEmployeeData(json.previewEmployee);
          }
          if (json.data && Array.isArray(json.data.categories) && json.data.categories.length > 0) {
            setCategories(migrateCategoriesSchema(json.data.categories));
            if (json.data.cardSettings && typeof json.data.cardSettings === 'object') {
              setCardSettings((prev) => ({ ...prev, ...json.data.cardSettings }));
            }
            if (typeof json.data.isCardActive === 'boolean') {
              setIsCardActive(json.data.isCardActive);
            }
          }
          return;
        }
      }
    } catch (e) {
      console.warn('Could not load learning card config from backend API:', e);
    }

    // Fallback to /api/employee-fields if config endpoint is unavailable
    try {
      const res = await fetch('http://localhost:5000/api/employee-fields');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setEmployeeFieldOptions(json.data);
      }
      if (json.success && json.previewEmployee) {
        setLiveEmployeeData(json.previewEmployee);
      }
    } catch (e) {
      console.warn('Could not load employee fields from backend API:', e);
    }
  };

  const fetchEmployeeFieldsFromApi = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/employee-fields');
      if (!res.ok) return;
      const json = await res.json();
      if (json.success && Array.isArray(json.data) && json.data.length > 0) {
        setEmployeeFieldOptions(json.data);
      }
      if (json.success && json.previewEmployee) {
        setLiveEmployeeData(json.previewEmployee);
      }
    } catch (e) {
      console.warn('Could not refresh employee fields from backend API:', e);
    }
  };

  useEffect(() => {
    fetchLearningCardBootstrap();
  }, []);

  // Active employee data for Live Preview (prefers real backend employee record)
  const activeEmployeeRecord = liveEmployeeData || MOCK_EMPLOYEE_DATA;
  const activeEmployeeIdForPhoto = activeEmployeeRecord.employee_id || MOCK_EMPLOYEE_DATA.employee_id;

  // Real-time photo synchronized from central employeeProfileService
  const [employeePhoto, setEmployeePhoto] = useState(() => {
    return employeeProfileService.getProfileImage(MOCK_EMPLOYEE_DATA.employee_id) || driverAvatar;
  });

  useEffect(() => {
    setEmployeePhoto(employeeProfileService.getProfileImage(activeEmployeeIdForPhoto) || driverAvatar);
    const unsubscribe = employeeProfileService.subscribe((empId, newImg) => {
      if (empId === activeEmployeeIdForPhoto) {
        setEmployeePhoto(newImg || driverAvatar);
      }
    });
    return unsubscribe;
  }, [activeEmployeeIdForPhoto]);

  // Resolve real employee field value for Live Preview using canonical Database Key
  const getResolvedFieldValue = (item) => {
    if (!item) return '-';
    const canonicalKey = normalizeFieldSourceKey(item.fieldSource, item.key);
    if (canonicalKey === 'active_status') {
      return 'กำลังปฏิบัติงาน (Active)';
    }
    if (canonicalKey === 'suspended_status') {
      return 'ระงับการใช้งาน (Suspended)';
    }
    if (canonicalKey === 'employment_status') {
      return previewSimulatedStatus === 'inactive'
        ? 'ระงับการใช้งาน (Suspended)'
        : activeEmployeeRecord.employment_status || 'กำลังปฏิบัติงาน (Active)';
    }
    if (canonicalKey === 'profile_image') {
      return employeePhoto;
    }
    if (canonicalKey && activeEmployeeRecord[canonicalKey]) {
      return activeEmployeeRecord[canonicalKey];
    }
    if (canonicalKey === 'qualification_status') {
      return 'Qualified (ผ่านเกณฑ์มาตรฐาน)';
    }
    return '-';
  };

  // Map of ALL Database Keys currently used on the Learning Card (excluding current editingItem)
  const usedFieldSourceMap = new Map();
  categories.forEach((cat) => {
    cat.items.forEach((it) => {
      if (editingItem && it.key === editingItem.key) return;
      const normKey = normalizeFieldSourceKey(it.fieldSource, it.key);
      if (normKey) {
        usedFieldSourceMap.set(normKey, {
          itemTitle: it.titleTh || it.title,
          categoryTitle: cat.titleTh || cat.title
        });
      }
    });
  });

  // Current target category & category-scoped Master Field options
  const targetCategoryMeta = categories.find((c) => c.id === targetCategoryId) || null;
  const standardFieldsForTargetCategory = employeeFieldOptions.filter(
    (f) => f.categoryId === targetCategoryId
  );
  const isStandardScopedCategory = standardFieldsForTargetCategory.length > 0;

  // For standard categories, strictly display ONLY that category's master fields
  // (plus the currently linked field if editing an existing item whose field came from another group).
  // For user-created custom categories, display all standard master fields grouped by category.
  const categoryScopedFieldOptions = (() => {
    if (!isStandardScopedCategory) return employeeFieldOptions;
    const list = [...standardFieldsForTargetCategory];
    if (editingItem) {
      const currentCanonical = normalizeFieldSourceKey(itemFormData.fieldSource, editingItem.key);
      if (currentCanonical && !list.some((f) => f.field === currentCanonical)) {
        const matched = employeeFieldOptions.find((f) => f.field === currentCanonical);
        if (matched) list.unshift(matched);
      }
    }
    return list;
  })();

  const availableFieldCountInScope = categoryScopedFieldOptions.filter(
    (f) => !usedFieldSourceMap.has(f.field)
  ).length;

  const selectedFieldOption = employeeFieldOptions.find(
    (f) => f.field === normalizeFieldSourceKey(itemFormData.fieldSource, editingItem?.key)
  );

  // 3. Delete Confirmation Dialog Modal
  const [deleteConfirmTarget, setDeleteConfirmTarget] = useState(null); // { type: 'category' | 'item', categoryId, itemKey, title }

  // Sync cardSettings with all category item keys (ensures new items have keys initialized)
  useEffect(() => {
    setCardSettings((prev) => {
      let changed = false;
      const next = { ...prev };
      categories.forEach((cat) => {
        cat.items.forEach((item) => {
          if (next[item.key] === undefined) {
            next[item.key] = true;
            changed = true;
          }
        });
      });
      return changed ? next : prev;
    });
  }, [categories]);

  // Toggle individual checkbox
  const handleToggle = (key) => {
    setCardSettings((prev) => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  // Toggle category collapse/expand
  const toggleCategoryCollapse = (categoryId) => {
    setCollapsedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId]
    }));
  };

  const handleExpandAllCategories = () => {
    setCollapsedCategories({});
  };

  const handleCollapseAllCategories = () => {
    const all = {};
    categories.forEach((c) => {
      all[c.id] = true;
    });
    setCollapsedCategories(all);
  };

  // Category select/clear all
  const handleCategorySelectAll = (category) => {
    setCardSettings((prev) => {
      const next = { ...prev };
      category.items.forEach((item) => {
        next[item.key] = true;
      });
      return next;
    });
  };

  const handleCategoryClearAll = (category) => {
    setCardSettings((prev) => {
      const next = { ...prev };
      category.items.forEach((item) => {
        next[item.key] = false;
      });
      return next;
    });
  };

  // Global select/clear all
  const handleSelectAll = () => {
    const allChecked = {};
    categories.forEach((cat) => {
      cat.items.forEach((item) => {
        allChecked[item.key] = true;
      });
    });
    setCardSettings(allChecked);
    if (showToast) showToast('เลือกแสดงข้อมูลทั้งหมดบนการ์ดแล้ว');
  };

  const handleClearAll = () => {
    const allCleared = {};
    categories.forEach((cat) => {
      cat.items.forEach((item) => {
        allCleared[item.key] = false;
      });
    });
    setCardSettings(allCleared);
    if (showToast) showToast('ยกเลิกการเลือกข้อมูลทั้งหมดแล้ว');
  };

  // =======================================================================
  // Category Management Handlers (Add, Edit, Delete, Reorder)
  // =======================================================================
  const handleOpenAddCategoryModal = () => {
    setEditingCategory(null);
    setCategoryFormData({
      titleTh: '',
      titleEn: '',
      icon: 'Tag'
    });
    setCategoryFormError('');
    setIsCategoryModalOpen(true);
  };

  const handleOpenEditCategoryModal = (cat) => {
    setEditingCategory(cat);
    setCategoryFormData({
      titleTh: cat.titleTh || cat.title || '',
      titleEn: cat.titleEn || '',
      icon: cat.icon || 'Tag'
    });
    setCategoryFormError('');
    setIsCategoryModalOpen(true);
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();
    const titleThTrim = categoryFormData.titleTh.trim();
    const titleEnTrim = categoryFormData.titleEn.trim();

    if (!titleThTrim) {
      setCategoryFormError('กรุณากรอกชื่อหมวดหมู่ภาษาไทย');
      return;
    }

    // Check for duplicate category names (excluding current when editing)
    const duplicate = categories.some((c) => {
      if (editingCategory && c.id === editingCategory.id) return false;
      return (
        (c.titleTh && c.titleTh.trim().toLowerCase() === titleThTrim.toLowerCase()) ||
        (c.title && c.title.trim().toLowerCase() === titleThTrim.toLowerCase())
      );
    });

    if (duplicate) {
      setCategoryFormError(`มีหมวดหมู่ชื่อ "${titleThTrim}" อยู่แล้วในระบบ`);
      return;
    }

    const fullTitle = titleEnTrim ? `${titleThTrim} (${titleEnTrim})` : titleThTrim;

    if (editingCategory) {
      // Edit existing category
      setCategories((prev) =>
        prev.map((c) =>
          c.id === editingCategory.id
            ? {
                ...c,
                titleTh: titleThTrim,
                titleEn: titleEnTrim,
                title: fullTitle,
                icon: categoryFormData.icon
              }
            : c
        )
      );
      if (showToast) showToast(`แก้ไขหมวดหมู่ "${titleThTrim}" เรียบร้อยแล้ว`);
    } else {
      // Add new category to the bottom
      const newId = `cat_${Date.now()}`;
      const newCategory = {
        id: newId,
        titleTh: titleThTrim,
        titleEn: titleEnTrim,
        title: fullTitle,
        icon: categoryFormData.icon,
        isDefault: false,
        items: []
      };
      setCategories((prev) => [...prev, newCategory]);
      if (showToast) showToast(`เพิ่มหมวดหมู่ใหม่ "${titleThTrim}" เรียบร้อยแล้ว`);
    }

    setIsCategoryModalOpen(false);
  };

  const handleMoveCategory = (index, direction) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= categories.length) return;
    setCategories((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[targetIndex];
      next[targetIndex] = temp;
      return next;
    });
  };

  // =======================================================================
  // Item Management Handlers (Add, Edit, Delete, Reorder)
  // =======================================================================
  const handleOpenAddItemModal = (catId) => {
    setTargetCategoryId(catId);
    setEditingItem(null);
    setItemFormData({
      titleTh: '',
      titleEn: '',
      description: '',
      dataType: 'text',
      fieldSource: '',
      enabled: true,
      icon: 'User'
    });
    setItemFormError('');
    setIsItemModalOpen(true);
    fetchEmployeeFieldsFromApi();
  };

  const handleOpenEditItemModal = (catId, item) => {
    setTargetCategoryId(catId);
    setEditingItem(item);
    const canonicalField = normalizeFieldSourceKey(item.fieldSource, item.key);
    const masterDef = employeeFieldOptions.find((f) => f.field === canonicalField);
    setItemFormData({
      titleTh: item.titleTh || masterDef?.labelTh || item.title || '',
      titleEn: item.titleEn || masterDef?.labelEn || '',
      description: item.description || masterDef?.description || '',
      dataType: masterDef?.dataType || item.dataType || 'text',
      fieldSource: masterDef ? masterDef.field : canonicalField,
      enabled: Boolean(cardSettings[item.key]),
      icon: item.icon || masterDef?.defaultIcon || 'User'
    });
    setItemFormError('');
    setIsItemModalOpen(true);
    fetchEmployeeFieldsFromApi();
  };

  const handleSelectMasterField = (fieldKey) => {
    const cleanKey = String(fieldKey || '').trim();
    if (!cleanKey) {
      setItemFormData((prev) => ({
        ...prev,
        fieldSource: ''
      }));
      return;
    }

    const masterDef = employeeFieldOptions.find((f) => f.field === cleanKey);
    if (!masterDef) {
      setItemFormError('ไม่พบฟิลด์มาตรฐานนี้ในระบบ กรุณาเลือกจากรายการที่ระบบกำหนด');
      return;
    }

    // Prevent selecting a field that is already used on the Learning Card
    const existingUsage = usedFieldSourceMap.get(masterDef.field);
    if (existingUsage) {
      setItemFormError(
        `ฟิลด์ "${masterDef.labelTh} (${masterDef.field})" ถูกใช้งานอยู่แล้วใน "${existingUsage.categoryTitle}"`
      );
      return;
    }

    // Auto-fill all standard metadata from Master Field Definition
    setItemFormData((prev) => ({
      ...prev,
      fieldSource: masterDef.field,
      titleTh: masterDef.labelTh,
      titleEn: masterDef.labelEn || '',
      description: masterDef.description || '',
      dataType: masterDef.dataType || 'text',
      icon: masterDef.defaultIcon || prev.icon
    }));
    if (itemFormError) setItemFormError('');
  };

  const handleSaveItem = (e) => {
    e.preventDefault();

    const effectiveFieldSource = normalizeFieldSourceKey(
      itemFormData.fieldSource,
      editingItem?.key
    );
    const masterDef = employeeFieldOptions.find((f) => f.field === effectiveFieldSource);

    // Strictly allow only standard Master Fields defined by the system (never create custom DB keys)
    if (!masterDef) {
      setItemFormError('กรุณาเลือกแหล่งข้อมูลหรือชื่อฟิลด์มาตรฐานจากรายการที่ระบบกำหนด');
      return;
    }

    // Duplicate check across the ENTIRE Learning Card (excluding current editing item)
    const existingUsage = usedFieldSourceMap.get(masterDef.field);
    if (existingUsage) {
      setItemFormError(
        `ฟิลด์ "${masterDef.labelTh} (${masterDef.field})" ถูกใช้งานอยู่แล้วใน "${existingUsage.categoryTitle}" ไม่สามารถเพิ่มซ้ำได้`
      );
      return;
    }

    const titleThTrim = itemFormData.titleTh.trim() || masterDef.labelTh;
    const titleEnTrim = itemFormData.titleEn.trim();

    if (!titleThTrim) {
      setItemFormError('กรุณากรอกชื่อรายการข้อมูลภาษาไทย');
      return;
    }

    // Duplicate Thai display title verification within the target category
    const targetCat = categories.find((c) => c.id === targetCategoryId);
    if (targetCat) {
      const duplicateTitle = targetCat.items.some((it) => {
        if (editingItem && it.key === editingItem.key) return false;
        return (
          it.titleTh && it.titleTh.trim().toLowerCase() === titleThTrim.toLowerCase()
        );
      });
      if (duplicateTitle) {
        setItemFormError(`มีรายการข้อมูลชื่อ "${titleThTrim}" อยู่ในหมวดนี้แล้ว`);
        return;
      }
    }

    const fullTitle = titleEnTrim ? `${titleThTrim} (${titleEnTrim})` : titleThTrim;

    if (editingItem) {
      // Edit existing item mapping (preserves key, links to validated Master Field key)
      setCategories((prev) =>
        prev.map((c) =>
          c.id === targetCategoryId
            ? {
                ...c,
                items: c.items.map((it) =>
                  it.key === editingItem.key
                    ? {
                        ...it,
                        titleTh: titleThTrim,
                        titleEn: titleEnTrim,
                        title: fullTitle,
                        description: itemFormData.description.trim() || masterDef.description || '',
                        dataType: masterDef.dataType,
                        fieldSource: masterDef.field,
                        icon: itemFormData.icon || masterDef.defaultIcon || 'User'
                      }
                    : it
                )
              }
            : c
        )
      );
      setCardSettings((prev) => ({
        ...prev,
        [editingItem.key]: itemFormData.enabled
      }));
      if (showToast) showToast(`แก้ไขรายการ "${titleThTrim}" (${masterDef.field}) สำเร็จ`);
    } else {
      // Add new Learning Card mapping item linked to an existing Master Field
      const newKey = `field_${masterDef.field}_${Date.now()}`;
      const newItem = {
        key: newKey,
        titleTh: titleThTrim,
        titleEn: titleEnTrim,
        title: fullTitle,
        description: itemFormData.description.trim() || masterDef.description || '',
        dataType: masterDef.dataType,
        fieldSource: masterDef.field,
        icon: itemFormData.icon || masterDef.defaultIcon || 'User',
        isDefault: false
      };

      setCategories((prev) =>
        prev.map((c) => (c.id === targetCategoryId ? { ...c, items: [...c.items, newItem] } : c))
      );
      setCardSettings((prev) => ({
        ...prev,
        [newKey]: itemFormData.enabled
      }));
      if (showToast) showToast(`เพิ่มรายการข้อมูล "${titleThTrim}" (${masterDef.field}) สำเร็จ`);
    }

    setIsItemModalOpen(false);
  };

  const handleMoveItem = (catId, index, direction) => {
    const targetIndex = index + direction;
    setCategories((prev) =>
      prev.map((c) => {
        if (c.id !== catId) return c;
        if (targetIndex < 0 || targetIndex >= c.items.length) return c;
        const newItems = [...c.items];
        const temp = newItems[index];
        newItems[index] = newItems[targetIndex];
        newItems[targetIndex] = temp;
        return { ...c, items: newItems };
      })
    );
  };

  // =======================================================================
  // Deletion Confirmation Handlers
  // =======================================================================
  const handleRequestDeleteCategory = (cat) => {
    setDeleteConfirmTarget({
      type: 'category',
      categoryId: cat.id,
      title: cat.titleTh || cat.title,
      itemCount: cat.items.length
    });
  };

  const handleRequestDeleteItem = (catId, item) => {
    setDeleteConfirmTarget({
      type: 'item',
      categoryId: catId,
      itemKey: item.key,
      title: item.titleTh || item.title
    });
  };

  const handleConfirmDelete = () => {
    if (!deleteConfirmTarget) return;

    if (deleteConfirmTarget.type === 'category') {
      const catToDelete = categories.find((c) => c.id === deleteConfirmTarget.categoryId);
      // Remove all item keys of this category from cardSettings
      if (catToDelete) {
        setCardSettings((prev) => {
          const next = { ...prev };
          catToDelete.items.forEach((it) => {
            delete next[it.key];
          });
          return next;
        });
      }
      setCategories((prev) => prev.filter((c) => c.id !== deleteConfirmTarget.categoryId));
      if (showToast) showToast(`ลบหมวดหมู่ "${deleteConfirmTarget.title}" สำเร็จ`);
    } else if (deleteConfirmTarget.type === 'item') {
      setCategories((prev) =>
        prev.map((c) =>
          c.id === deleteConfirmTarget.categoryId
            ? { ...c, items: c.items.filter((it) => it.key !== deleteConfirmTarget.itemKey) }
            : c
        )
      );
      setCardSettings((prev) => {
        const next = { ...prev };
        delete next[deleteConfirmTarget.itemKey];
        return next;
      });
      if (showToast) showToast(`ลบรายการข้อมูล "${deleteConfirmTarget.title}" สำเร็จ`);
    }

    setDeleteConfirmTarget(null);
  };

  // =======================================================================
  // Save Settings & Reset Handlers (Persists to Backend + localStorage)
  // =======================================================================
  const handleSave = async () => {
    if (isSaving) return;
    setIsSaving(true);
    setSaveSuccessMessage('');

    const normalizedCategories = migrateCategoriesSchema(categories);
    let savedCategories = normalizedCategories;

    try {
      const res = await fetch('http://localhost:5000/api/learning-card/config', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          categories: normalizedCategories,
          cardSettings,
          isCardActive
        })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setIsSaving(false);
        if (showToast) showToast(json.error || 'ไม่สามารถบันทึกการตั้งค่าได้');
        return;
      }
      if (json.data?.categories) {
        savedCategories = json.data.categories;
        setCategories(savedCategories);
      }
    } catch (e) {
      console.warn('Could not persist learning card config to backend API:', e);
    }

    try {
      localStorage.setItem('tbl_smart_passport_categories', JSON.stringify(savedCategories));
      localStorage.setItem(
        'tbl_smart_passport_settings',
        JSON.stringify({
          cardSettings,
          isCardActive,
          savedAt: new Date().toISOString()
        })
      );
      window.dispatchEvent(new Event('tbl-learning-card-updated'));
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }

    setIsSaving(false);
    setSaveSuccessMessage('บันทึกการตั้งค่าหมวดหมู่และรายการแสดงผล Learning Card เรียบร้อยแล้ว');
    if (showToast) {
      showToast('บันทึกการตั้งค่า Learning Card สำเร็จ');
    }

    setTimeout(() => {
      setSaveSuccessMessage('');
    }, 4000);
  };

  const handleReset = async () => {
    setCategories(INITIAL_CATEGORIES);
    setCardSettings(DEFAULT_CARD_SETTINGS);
    setIsCardActive(true);
    setCollapsedCategories({});
    setPreviewSimulatedStatus('active');
    setSaveSuccessMessage('');
    try {
      await fetch('http://localhost:5000/api/learning-card/config/reset', { method: 'POST' });
    } catch (e) {
      console.warn('Could not reset backend learning card config:', e);
    }
    try {
      localStorage.removeItem('tbl_smart_passport_categories');
      localStorage.removeItem('tbl_smart_passport_settings');
      window.dispatchEvent(new Event('tbl-learning-card-updated'));
    } catch (e) {
      console.warn('Could not clear localStorage', e);
    }
    if (showToast) showToast('คืนค่าเริ่มต้นของการ์ดและหมวดหมู่ทั้งหมดแล้ว');
  };

  // Computations for active counters
  const totalItemCount = categories.reduce((acc, cat) => acc + cat.items.length, 0);
  const activeItemCount = categories.reduce(
    (acc, cat) => acc + cat.items.filter((it) => cardSettings[it.key]).length,
    0
  );
  const allCollapsed = categories.length > 0 && categories.every((c) => collapsedCategories[c.id]);

  return (
    <div className="space-y-6 font-thai text-slate-800 pb-16 animate-in fade-in duration-200">
      {/* ========================================================= */}
      {/* 1. ส่วนหัวหน้า (Page Header)                                */}
      {/* ========================================================= */}
      <div className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs px-6 py-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <AdminRibbonHeader
          icon={FileBadge}
          title="ตั้งค่าการแสดงผล Learning Card"
        />

        {/* Action Buttons: คืนค่าเริ่มต้น (รอง) & บันทึกการตั้งค่า (หลัก สีน้ำเงิน) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={handleReset}
            disabled={isSaving}
            className="px-4.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-[#1E293B] text-[17.5px] md:text-[18px] font-bold transition-all cursor-pointer flex items-center gap-2 shadow-2xs hover:shadow-xs disabled:opacity-50"
            title="คืนค่าการตั้งค่ากลับสู่ค่าเริ่มต้นของระบบ"
          >
            <RotateCcw className="w-4.5 h-4.5 text-slate-500" />
            <span>คืนค่าเริ่มต้น</span>
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="px-5.5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] active:scale-[0.98] text-white text-[17.5px] md:text-[18px] font-bold transition-all cursor-pointer flex items-center gap-2 shadow-xs hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed"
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
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-2xl px-5 py-3.5 flex items-center gap-3 text-[17px] font-bold shadow-2xs animate-in fade-in duration-200">
          <CheckCircle2 className="w-5.5 h-5.5 text-emerald-600 shrink-0" />
          <span>{saveSuccessMessage}</span>
        </div>
      )}

      {/* ========================================================= */}
      {/* 2. ส่วนสถานะ Smart Driver Passport (Soft Pastel Card)     */}
      {/* ========================================================= */}
      <div
        className={`relative overflow-hidden rounded-[24px] border px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-all shadow-[0_8px_24px_-14px_rgba(29,116,232,0.16)] ${
          isCardActive
            ? 'bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-[#D6E7FF]'
            : 'bg-[#F8FAFC] border-[#E2E8F0]'
        }`}
      >
        <div className="flex items-start sm:items-center gap-4 min-w-0">
          <div
            className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-colors shadow-xs ${
              isCardActive
                ? 'bg-gradient-to-br from-[#10B981] to-[#059669] text-white'
                : 'bg-white text-[#94A3B8] border border-[#E2E8F0]'
            }`}
          >
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2.5 flex-wrap">
              <h2 className="text-[24px] font-bold text-[#0F172A] tracking-tight leading-tight">
                สถานะ Smart Driver Passport
              </h2>
              {isCardActive ? (
                <span className="px-3 py-0.5 rounded-full text-[16px] font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                  <span>เปิดใช้งาน (Active)</span>
                </span>
              ) : (
                <span className="px-3 py-0.5 rounded-full text-[16px] font-bold bg-white text-[#64748B] border border-[#CBD5E1] inline-flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#94A3B8]" />
                  <span>ปิดใช้งาน (Inactive)</span>
                </span>
              )}
            </div>
            <p className="text-[18px] text-[#475569] font-normal mt-1 leading-relaxed">
              {isCardActive
                ? 'เปิดให้ผู้ใช้งานสามารถแสดงบัตรดิจิทัลเพื่อยืนยันตัวตนและการผ่านการอบรม'
                : 'ปิดการแสดงผลบัตรในระบบชั่วคราว ผู้ใช้งานจะไม่สามารถเข้าถึงบัตรนี้ได้'}
            </p>
          </div>
        </div>

        {/* Friendly Master Toggle Switch */}
        <div className="flex items-center gap-3 self-end sm:self-center shrink-0">
          <span className={`text-[17px] font-bold ${isCardActive ? 'text-[#047857]' : 'text-[#64748B]'}`}>
            {isCardActive ? 'เปิดอยู่' : 'ปิดอยู่'}
          </span>
          <button
            type="button"
            role="switch"
            aria-checked={isCardActive}
            onClick={() => setIsCardActive((prev) => !prev)}
            title={isCardActive ? 'คลิกเพื่อปิดใช้งานบัตร' : 'คลิกเพื่อเปิดใช้งานบัตร'}
            className={`relative inline-flex h-8 w-14 shrink-0 items-center rounded-full transition-colors duration-200 cursor-pointer focus:outline-none ${
              isCardActive ? 'bg-[#10B981]' : 'bg-[#CBD5E1] hover:bg-[#94A3B8]'
            }`}
          >
            <span
              className={`inline-block h-6 w-6 transform rounded-full bg-white shadow-sm transition-transform duration-200 ${
                isCardActive ? 'translate-x-[28px]' : 'translate-x-[4px]'
              }`}
            />
          </button>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 3. Main 2-Column Layout (Settings & Live Preview)         */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* ======================================================= */}
        {/* Left Column: Data Settings & Custom Categories (7 Cols)  */}
        {/* ======================================================= */}
        <div className="lg:col-span-7 space-y-4">
          {/* Quick Select Bar & Counter */}
          <div className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_8px_24px_-14px_rgba(29,116,232,0.14)] px-6 py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 flex-wrap">
                <h2 className="text-[23px] font-bold text-[#0F172A] tracking-tight">
                  ข้อมูลที่จะแสดงบนบัตร
                </h2>
                <span className="px-3 py-0.5 rounded-full text-[16px] font-bold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                  เปิดแสดง {activeItemCount} / {totalItemCount} รายการ
                </span>
              </div>

              {/* Friendly Pill Quick Actions */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="px-3 py-1 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#1D4ED8] text-[16px] font-bold transition-colors cursor-pointer"
                >
                  เลือกทั้งหมด
                </button>
                <button
                  type="button"
                  onClick={handleClearAll}
                  className="px-3 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0] text-[16px] font-bold transition-colors cursor-pointer"
                >
                  ยกเลิกทั้งหมด
                </button>
                <button
                  type="button"
                  onClick={allCollapsed ? handleExpandAllCategories : handleCollapseAllCategories}
                  className="px-3 py-1 rounded-full bg-[#F8FAFC] hover:bg-[#F1F5F9] text-[#475569] border border-[#E2E8F0] text-[16px] font-bold transition-colors cursor-pointer"
                >
                  {allCollapsed ? 'ขยายทั้งหมด' : 'ยุบทั้งหมด'}
                </button>
              </div>
            </div>
          </div>

          {/* Dynamic Categories List */}
          {categories.map((category, catIndex) => {
            const isCollapsed = Boolean(collapsedCategories[category.id]);
            const catActiveCount = category.items.filter((k) => cardSettings[k.key]).length;
            const catTotalCount = category.items.length;
            const CategoryIcon = getIconComponent(category.icon);

            const catThemes = [
              {
                headerBg: 'bg-gradient-to-r from-[#EFF6FF] to-[#F8FBFF]',
                iconBg: 'bg-[#DBEAFE] text-[#1D74E8]',
                badge: 'bg-white text-[#1D4ED8] border-[#BFDBFE]'
              },
              {
                headerBg: 'bg-gradient-to-r from-[#ECFDF5] to-[#F7FEFA]',
                iconBg: 'bg-[#D1FAE5] text-[#059669]',
                badge: 'bg-white text-[#047857] border-[#A7F3D0]'
              },
              {
                headerBg: 'bg-gradient-to-r from-[#F0F9FF] to-[#F8FCFF]',
                iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
                badge: 'bg-white text-[#0369A1] border-[#BAE6FD]'
              },
              {
                headerBg: 'bg-gradient-to-r from-[#FFFBEB] to-[#FEFDF7]',
                iconBg: 'bg-[#FEF3C7] text-[#D97706]',
                badge: 'bg-white text-[#B45309] border-[#FDE68A]'
              }
            ];
            const theme = catThemes[catIndex % catThemes.length];

            return (
              <div
                key={category.id}
                className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_6px_22px_-14px_rgba(29,116,232,0.14)] transition-shadow hover:shadow-[0_10px_28px_-14px_rgba(29,116,232,0.2)] overflow-hidden"
              >
                {/* Category Header with Soft Pastel Tint */}
                <div className={`px-5 py-4 flex items-center justify-between gap-3 border-b border-[#EBF2FA] ${theme.headerBg}`}>
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      onClick={() => toggleCategoryCollapse(category.id)}
                      className="flex items-center gap-3 cursor-pointer select-none group min-w-0 flex-1"
                    >
                      <div className={`w-10 h-10 rounded-xl ${theme.iconBg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}>
                        <CategoryIcon className="w-5 h-5" />
                      </div>
                      <h3 className="text-[22px] font-bold text-[#0F172A] group-hover:text-[#1D74E8] transition-colors truncate">
                        {category.titleTh || category.title}
                      </h3>
                      <span className={`px-2.5 py-0.5 rounded-full text-[15.5px] font-bold border shrink-0 ${theme.badge}`}>
                        {catActiveCount}/{catTotalCount}
                      </span>
                    </div>
                  </div>

                  {/* Header Actions */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="hidden sm:flex items-center gap-1.5 mr-1">
                      <button
                        type="button"
                        onClick={() => handleCategorySelectAll(category)}
                        className="px-2.5 py-1 rounded-full bg-white/90 hover:bg-[#EFF6FF] text-[#1D4ED8] border border-[#DBEAFE] text-[15px] font-bold transition-colors cursor-pointer"
                        title="เลือกทุกรายการในหมวดนี้"
                      >
                        เลือกทั้งหมด
                      </button>
                      <button
                        type="button"
                        onClick={() => handleCategoryClearAll(category)}
                        className="px-2.5 py-1 rounded-full bg-white/90 hover:bg-[#F1F5F9] text-[#64748B] border border-[#E2E8F0] text-[15px] font-bold transition-colors cursor-pointer"
                        title="ยกเลิกทุกรายการในหมวดนี้"
                      >
                        ล้าง
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenEditCategoryModal(category)}
                      className="w-8.5 h-8.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#EFF6FF] hover:border-[#93C5FD] text-[#64748B] hover:text-[#1D74E8] flex items-center justify-center transition-colors cursor-pointer"
                      title="แก้ไขชื่อและไอคอนหมวดหมู่"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRequestDeleteCategory(category)}
                      className="w-8.5 h-8.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#FFF1F2] hover:border-[#FDA4AF] text-[#94A3B8] hover:text-[#E11D48] flex items-center justify-center transition-colors cursor-pointer"
                      title="ลบหมวดหมู่นี้"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleCategoryCollapse(category.id)}
                      className="w-8.5 h-8.5 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#F1F5F9] text-[#475569] flex items-center justify-center transition-colors cursor-pointer"
                      title={isCollapsed ? 'ขยายหมวดหมู่นี้' : 'ยุบหมวดหมู่นี้'}
                    >
                      {isCollapsed ? <ChevronDown className="w-4.5 h-4.5" /> : <ChevronUp className="w-4.5 h-4.5" />}
                    </button>
                  </div>
                </div>

                {/* Collapsible Content Body */}
                {!isCollapsed && (
                  <div className="p-4 sm:p-5 space-y-2.5 animate-in slide-in-from-top-1 duration-150">
                    {category.items.length === 0 ? (
                      <div className="py-7 text-center text-[#94A3B8] bg-[#F8FAFC] rounded-2xl border border-dashed border-[#CBD5E1]">
                        <Tag className="w-7 h-7 mx-auto mb-1.5 opacity-40 text-[#94A3B8]" />
                        <p className="text-[18px] text-[#475569] font-bold">ยังไม่มีรายการข้อมูลในหมวดหมู่นี้</p>
                        <p className="text-[16px] text-[#64748B] font-normal mt-0.5">คลิกปุ่มด้านล่างเพื่อเพิ่มรายการข้อมูลใหม่</p>
                      </div>
                    ) : (
                      category.items.map((item) => (
                        <SettingListRow
                          key={item.key}
                          checked={Boolean(cardSettings[item.key])}
                          onToggle={() => handleToggle(item.key)}
                          iconName={item.icon || 'Tag'}
                          title={item.titleTh || item.title}
                          description={item.description}
                          dataType={item.dataType}
                          fieldSource={item.fieldSource}
                          onEdit={() => handleOpenEditItemModal(category.id, item)}
                          onDelete={() => handleRequestDeleteItem(category.id, item)}
                        />
                      ))
                    )}

                    {/* Add Item Button Inside Category (clean single plus icon) */}
                    <button
                      type="button"
                      onClick={() => handleOpenAddItemModal(category.id)}
                      className="w-full py-2.5 px-4 rounded-2xl border border-dashed border-[#BFDBFE] hover:border-[#1D74E8] bg-[#F8FBFF] hover:bg-[#EFF6FF] text-[#1D74E8] text-[18px] font-bold flex items-center justify-center gap-2 transition-all cursor-pointer mt-2"
                    >
                      <Plus className="w-4.5 h-4.5" />
                      <span>เพิ่มรายการข้อมูลในหมวดนี้</span>
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          {/* Prominent "เพิ่มหมวดหมู่ใหม่" Button at bottom */}
          <div className="pt-1">
            <button
              type="button"
              onClick={handleOpenAddCategoryModal}
              className="w-full py-3.5 px-5 rounded-[22px] border-2 border-dashed border-[#93C5FD] bg-[#F5FAFF] hover:bg-[#EFF6FF] hover:border-[#1D74E8] text-[#1D74E8] text-[20px] font-bold flex items-center justify-center gap-2.5 transition-all cursor-pointer"
            >
              <PlusCircle className="w-5 h-5" />
              <span>เพิ่มหมวดหมู่ใหม่</span>
            </button>
          </div>
        </div>

        {/* ======================================================= */}
        {/* Right Column: SMART DRIVER PASSPORT LIVE PREVIEW (5)     */}
        {/* ======================================================= */}
        <div className="lg:col-span-5 lg:sticky lg:top-20 space-y-3.5">
          <div className="bg-white rounded-[24px] border border-[#E2EBF8] shadow-[0_10px_30px_-14px_rgba(29,116,232,0.16)] overflow-hidden">
            {/* Soft Pastel Preview Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-[#EFF6FF] via-[#F4F9FF] to-[#ECFDF5] border-b border-[#E5EEF9] flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#DBEAFE] text-[#1D74E8] flex items-center justify-center shrink-0">
                  <Eye className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-[22px] font-bold text-[#0F172A] tracking-tight leading-tight">
                    ตัวอย่างบัตรจริง (Live Preview)
                  </h2>
                  <p className="text-[15.5px] text-[#64748B] font-normal">
                    อัปเดตอัตโนมัติตามรายการที่เปิดใช้งาน
                  </p>
                </div>
              </div>
              <span className="px-3 py-1 rounded-full text-[15.5px] font-bold bg-white text-[#1D4ED8] border border-[#BFDBFE] shrink-0">
                {activeItemCount}/{totalItemCount} ส่วน
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* Friendly Segmented Simulation Toggle */}
              <div className="flex items-center justify-center">
                <div className="inline-flex items-center gap-1.5 bg-[#F1F5F9] p-1.5 rounded-full border border-[#E2E8F0]">
                  <button
                    type="button"
                    onClick={() => setPreviewSimulatedStatus('active')}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[16px] font-bold transition-all cursor-pointer ${
                      previewSimulatedStatus === 'active'
                        ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] shadow-xs'
                        : 'text-[#64748B] hover:text-[#0F172A] font-normal'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${previewSimulatedStatus === 'active' ? 'bg-[#10B981]' : 'bg-[#CBD5E1]'}`} />
                    กำลังปฏิบัติงาน (Active)
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewSimulatedStatus('inactive')}
                    className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-[16px] font-bold transition-all cursor-pointer ${
                      previewSimulatedStatus === 'inactive'
                        ? 'bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] shadow-xs'
                        : 'text-[#64748B] hover:text-[#0F172A] font-normal'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${previewSimulatedStatus === 'inactive' ? 'bg-[#F43F5E]' : 'bg-[#CBD5E1]'}`} />
                    ระงับการใช้งาน (Suspended)
                  </button>
                </div>
              </div>

              {/* Soft Pastel Preview Stage Backdrop */}
              <div className="rounded-2xl bg-gradient-to-br from-[#F0F7FF] via-[#F8FBFF] to-[#ECFDF5] border border-[#DCEBFA] p-4 sm:p-5">
                <div className="relative w-full max-w-[380px] sm:max-w-[400px] mx-auto">
                  <div
                    className={`relative w-full rounded-2xl bg-white border border-[#D8E5F5] shadow-[0_14px_32px_-12px_rgba(15,23,42,0.18)] overflow-hidden transition-all duration-200 flex flex-col justify-between ${
                      !isCardActive ? 'grayscale opacity-75' : ''
                    }`}
                  >
                {/* 1. TOP HEADER BANNER (Navy Blue #0A2647) */}
                <div className="relative bg-[#0A2647] text-white px-4 py-3 flex items-center justify-between overflow-hidden">
                  <div className="absolute right-0 top-0 bottom-0 w-36 pointer-events-none overflow-hidden">
                    <svg className="w-full h-full" viewBox="0 0 180 60" preserveAspectRatio="none" fill="none">
                      <path d="M0,0 C60,5 90,45 180,60 L180,0 Z" fill="#1D5D9B" opacity="0.85" />
                      <path d="M40,0 C90,10 120,40 180,35 L180,0 Z" fill="#2A7BC7" opacity="0.75" />
                      <path d="M90,0 C130,5 150,30 180,15 L180,0 Z" fill="#58A2E8" opacity="0.6" />
                    </svg>
                  </div>

                  <div className="flex items-center gap-2.5 relative z-10">
                    <div className="w-8 h-8 rounded-full border border-white/80 flex items-center justify-center bg-white/10 shrink-0 shadow-2xs">
                      <ShieldCheck className="w-4.5 h-4.5 text-white" />
                    </div>
                    <div className="w-[1px] h-6 bg-white/30" />
                    <div>
                      <h3 className="font-sans font-black tracking-wide text-[16px] md:text-[17px] text-white leading-none">
                        SMART DRIVER PASSPORT
                      </h3>
                      <p className="text-[13px] md:text-[13.5px] text-blue-200 font-medium leading-tight mt-1">
                        ระบบรับรองพนักงานขับรถมาตรฐาน TBL
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. CARD BODY: Dynamic Render driven by actual mapped Master Field Database Keys */}
                {(() => {
                  const enabledItemsByField = new Map();
                  categories.forEach((cat) => {
                    cat.items.forEach((it) => {
                      if (!cardSettings[it.key]) return;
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
                    (previewSimulatedStatus === 'active' && Boolean(activeStatusEntry)) ||
                    (previewSimulatedStatus === 'inactive' && Boolean(suspendedStatusEntry));

                  return (
                    <div className="p-4 flex flex-col items-center text-center space-y-3 min-h-[240px] justify-center bg-gradient-to-b from-white to-slate-50/70 max-h-[560px] overflow-y-auto">
                      {/* Photo Container (profile_image) */}
                      {photoEntry && (
                        <div className="shrink-0 pt-0.5">
                          <div className="w-24 h-28 sm:w-26 sm:h-30 rounded-2xl overflow-hidden bg-gradient-to-b from-[#D4E8FC] to-[#B8DAFC] border-2 border-white ring-2 ring-[#2563EB]/25 flex items-center justify-center shadow-sm">
                            <img
                              src={employeePhoto}
                              alt={activeEmployeeRecord.full_name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      )}

                      {/* Core Identity Details (full_name & employee_id) */}
                      {(nameEntry || idEntry) && (
                        <div className="w-full space-y-1 flex flex-col items-center">
                          {nameEntry && (
                            <h4 className="text-[21px] md:text-[22px] font-black text-[#142B4A] leading-tight tracking-tight">
                              {getResolvedFieldValue(nameEntry.item)}
                            </h4>
                          )}

                          {idEntry && (
                            <div className="text-[14px] md:text-[14.5px] font-bold font-mono text-[#1D4ED8] bg-blue-50/90 px-3.5 py-1 rounded-xl border border-blue-200/80 inline-block shadow-2xs">
                              ID: {getResolvedFieldValue(idEntry.item)}
                            </div>
                          )}
                        </div>
                      )}

                      {/* Badges Row: Qualification Status & Employment Status */}
                      {showBadgesRow && (
                        <div className="w-full flex flex-wrap items-center justify-center gap-2 pt-0.5">
                          {qualEntry && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] md:text-[13.5px] font-bold bg-[#16A34A] text-white shadow-2xs">
                              <Check className="w-3.5 h-3.5 stroke-[3]" />
                              <span>{getResolvedFieldValue(qualEntry.item)}</span>
                            </span>
                          )}

                          {employmentStatusEntry && (
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] md:text-[13.5px] font-bold border shadow-2xs ${
                                previewSimulatedStatus === 'inactive'
                                  ? 'bg-rose-50 text-rose-800 border-rose-300'
                                  : 'bg-emerald-50 text-emerald-800 border-emerald-300'
                              }`}
                            >
                              <span
                                className={`w-2 h-2 rounded-full ${
                                  previewSimulatedStatus === 'inactive' ? 'bg-rose-500' : 'bg-emerald-500 animate-pulse'
                                }`}
                              />
                              <span>{getResolvedFieldValue(employmentStatusEntry.item)}</span>
                            </span>
                          )}

                          {previewSimulatedStatus === 'active' && activeStatusEntry && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] md:text-[13.5px] font-bold bg-emerald-50 text-emerald-800 border border-emerald-300 shadow-2xs">
                              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                              <span>{getResolvedFieldValue(activeStatusEntry.item)}</span>
                            </span>
                          )}

                          {previewSimulatedStatus === 'inactive' && suspendedStatusEntry && (
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[13px] md:text-[13.5px] font-bold bg-rose-50 text-rose-800 border border-rose-300 shadow-2xs">
                              <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                              <span>{getResolvedFieldValue(suspendedStatusEntry.item)}</span>
                            </span>
                          )}
                        </div>
                      )}

                      {/* Standard Affiliation Info Box */}
                      {affiliationFields.length > 0 && (
                        <div className="w-full text-left bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-2.5 shadow-2xs">
                          {affiliationFields.map((fieldCfg) => {
                            const entry = enabledItemsByField.get(fieldCfg.key);
                            const FieldIcon = fieldCfg.icon;
                            return (
                              <div key={fieldCfg.key} className="flex items-start gap-2.5 text-slate-700">
                                <FieldIcon className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                                <div className="leading-snug">
                                  <span className="text-slate-500 font-medium text-[13.5px] md:text-[14px]">
                                    {fieldCfg.label}:{' '}
                                  </span>
                                  <span className="font-bold text-slate-800 text-[14.5px] md:text-[15px]">
                                    {getResolvedFieldValue(entry.item)}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {/* Standard Contact Info Box */}
                      {(emailEntry || phoneEntry) && (
                        <div className="w-full text-left bg-slate-50 rounded-xl border border-slate-200/80 p-3 space-y-1.5 shadow-2xs">
                          {emailEntry && (
                            <div className="flex items-center gap-2 text-slate-600 truncate">
                              <Mail className="w-4 h-4 text-slate-500 shrink-0" />
                              <span className="font-mono text-[13.5px] md:text-[14px] text-slate-700 font-medium truncate">
                                {getResolvedFieldValue(emailEntry.item)}
                              </span>
                            </div>
                          )}
                          {phoneEntry && (
                            <div className="flex items-center gap-2 text-slate-600 truncate">
                              <Phone className="w-4 h-4 text-slate-500 shrink-0" />
                              <span className="font-mono text-[13.5px] md:text-[14px] text-slate-700 font-medium">
                                {getResolvedFieldValue(phoneEntry.item)}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Render Any Additional Custom Category Items Dynamically */}
                      {categories.map((category) => {
                        const extraItems = category.items.filter((it) => {
                          if (!cardSettings[it.key]) return false;
                          const canonical = normalizeFieldSourceKey(it.fieldSource, it.key);
                          return !standardRenderedKeys.has(canonical);
                        });

                        if (extraItems.length === 0) return null;
                        const CatIcon = getIconComponent(category.icon);

                        return (
                          <div
                            key={`preview_${category.id}`}
                            className="w-full text-left bg-white rounded-2xl border border-slate-200/90 p-3.5 space-y-2 shadow-2xs"
                          >
                            <div className="flex items-center gap-2 pb-1.5 border-b border-slate-100 text-[#142B4A]">
                              <CatIcon className="w-4.5 h-4.5 text-[#2563EB]" />
                              <span className="text-[14px] md:text-[14.5px] font-bold">
                                {category.titleTh || category.title}
                              </span>
                            </div>
                            {extraItems.map((item) => {
                              const ItemIcon = getIconComponent(item.icon);
                              return (
                                <div key={`prev_item_${item.key}`} className="flex items-start gap-2.5 text-slate-700">
                                  <ItemIcon className="w-4.5 h-4.5 text-[#2563EB] shrink-0 mt-0.5" />
                                  <div className="leading-snug truncate">
                                    <span className="text-slate-500 font-medium text-[13.5px] md:text-[14px]">
                                      {item.titleTh || item.title}:{' '}
                                    </span>
                                    <span className="font-bold text-slate-800 text-[14.5px] md:text-[15px]">
                                      {getResolvedFieldValue(item)}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        );
                      })}

                      {/* Empty State when zero items checked */}
                      {activeItemCount === 0 && (
                        <div className="py-6 text-center text-slate-400">
                          <p className="text-[15px] font-medium text-slate-500">ยังไม่ได้เลือกข้อมูลให้แสดงบนบัตร</p>
                          <p className="text-[13px] text-slate-400 mt-1">เลือกรายการข้อมูลจากหมวดหมู่ทางด้านซ้าย</p>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 3. CARD FOOTER: Decorative Wave Accents & Security Watermark */}
                <div className="relative h-9 bg-white overflow-hidden border-t border-slate-100 flex items-center justify-between px-3">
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
                  <div className="relative z-10 w-full flex items-center justify-center">
                    <span className="text-[11.5px] md:text-[12px] tracking-widest uppercase font-bold text-slate-400">
                      • SECURE DIGITAL PASSPORT •
                    </span>
                  </div>
                </div>

                {/* Disabled Overlay if card is turned off */}
                {!isCardActive && (
                  <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-xs flex flex-col items-center justify-center p-3 text-center z-20">
                    <ShieldCheck className="w-8 h-8 text-rose-400 mb-1.5" />
                    <div className="text-[16px] font-bold text-white">บัตรถูกปิดการใช้งานชั่วคราว</div>
                    <p className="text-[13px] text-slate-300 mt-1 max-w-[220px] leading-relaxed">
                      เปิดสวิตช์ "สถานะ Smart Driver Passport" ด้านบนเพื่อเปิดใช้งานบัตร
                    </p>
                  </div>
                )}
                  </div>
                </div>
              </div>

              {/* Note text below preview */}
              <p className="text-[16px] text-center text-[#64748B] font-normal pt-0.5 leading-relaxed">
                * ตัวอย่างบัตรจะอัปเดตทันทีตามการเปิด-ปิดสวิตช์รายการข้อมูลแบบ Real-Time
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. MODAL: เพิ่ม/แก้ไขหมวดหมู่ (Category Modal)              */}
      {/* ========================================================= */}
      {isCategoryModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center">
                  <Layers className="w-4.5 h-4.5" />
                </div>
                <h3 className="text-[22px] font-bold text-[#142B4A]">
                  {editingCategory ? 'แก้ไขหมวดหมู่' : 'เพิ่มหมวดหมู่ใหม่'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsCategoryModalOpen(false)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveCategory} className="p-6 space-y-4">
              {categoryFormError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[17px] flex items-center gap-2">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{categoryFormError}</span>
                </div>
              )}

              {/* Thai Category Name */}
              <div className="space-y-1">
                <label className="text-[18px] font-semibold text-[#1E293B]">
                  ชื่อหมวดหมู่ (ภาษาไทย) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="เช่น ข้อมูลการแพทย์และสุขภาพ"
                  value={categoryFormData.titleTh}
                  onChange={(e) => {
                    setCategoryFormData((prev) => ({ ...prev, titleTh: e.target.value }));
                    if (categoryFormError) setCategoryFormError('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-[18px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                />
              </div>

              {/* English Category Name */}
              <div className="space-y-1">
                <label className="text-[18px] font-semibold text-[#1E293B]">
                  ชื่อภาษาอังกฤษ (English Name)
                </label>
                <input
                  type="text"
                  placeholder="เช่น Medical & Health Information"
                  value={categoryFormData.titleEn}
                  onChange={(e) =>
                    setCategoryFormData((prev) => ({ ...prev, titleEn: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-[18px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                />
              </div>

              {/* Icon Selector Grid (6 Recommended Icons Only) */}
              <div className="space-y-1.5">
                <label className="text-[17px] font-bold text-[#1E293B]">
                  เลือกไอคอนประจำหมวดหมู่ (6 ไอคอนมาตรฐาน)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  {SELECTABLE_ICONS.map((item) => {
                    const IconComp = item.icon;
                    const isSelected = categoryFormData.icon === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() =>
                          setCategoryFormData((prev) => ({ ...prev, icon: item.name }))
                        }
                        className={`p-2 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer text-left border ${
                          isSelected
                            ? 'bg-[#2563EB] text-white border-[#2563EB] ring-2 ring-[#2563EB]/30 shadow-xs'
                            : 'bg-white hover:bg-blue-50/60 text-slate-700 border-slate-200'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-blue-50 text-[#2563EB]'
                          }`}
                        >
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className={`text-[14.5px] font-bold truncate ${isSelected ? 'text-white' : 'text-[#142B4A]'}`}>
                            {item.label}
                          </div>
                          <div className={`text-[12px] truncate ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                            {item.sub}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsCategoryModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[18px] font-medium transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[18px] font-medium shadow-xs transition-colors cursor-pointer"
                >
                  {editingCategory ? 'บันทึกการแก้ไข' : 'เพิ่มหมวดหมู่'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 5. MODAL: เพิ่ม/แก้ไขรายการข้อมูล (Item Modal)                */}
      {/* ========================================================= */}
      {isItemModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95 duration-150 max-h-[92vh] flex flex-col">
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/70 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-lg bg-blue-100 text-[#2563EB] flex items-center justify-center shrink-0">
                  <FileBadge className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-[22px] font-bold text-[#142B4A] leading-tight">
                    {editingItem ? 'แก้ไขรายการข้อมูล' : 'เพิ่มรายการข้อมูลใหม่'}
                  </h3>
                  {targetCategoryMeta && (
                    <p className="text-[15px] text-[#64748B] font-medium truncate">
                      {targetCategoryMeta.titleTh || targetCategoryMeta.title}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsItemModalOpen(false)}
                className="w-8 h-8 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 flex items-center justify-center transition-colors cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Scrollable */}
            <form onSubmit={handleSaveItem} className="p-6 space-y-4 overflow-y-auto flex-1">
              {itemFormError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[17px] flex items-center gap-2">
                  <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                  <span>{itemFormError}</span>
                </div>
              )}

              {/* 1. Thai Item Name */}
              <div className="space-y-1">
                <label className="text-[18px] font-semibold text-[#1E293B]">
                  1. ชื่อรายการข้อมูล (ภาษาไทย) <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="จะเติมให้อัตโนมัติเมื่อเลือกฟิลด์มาตรฐานในช่องที่ 5"
                  value={itemFormData.titleTh}
                  onChange={(e) => {
                    setItemFormData((prev) => ({ ...prev, titleTh: e.target.value }));
                    if (itemFormError) setItemFormError('');
                  }}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-[18px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                />
              </div>

              {/* 2. English Item Name */}
              <div className="space-y-1">
                <label className="text-[18px] font-semibold text-[#1E293B]">
                  2. ชื่อภาษาอังกฤษ (English Name)
                </label>
                <input
                  type="text"
                  placeholder="จะเติมให้อัตโนมัติเมื่อเลือกฟิลด์มาตรฐาน"
                  value={itemFormData.titleEn}
                  onChange={(e) =>
                    setItemFormData((prev) => ({ ...prev, titleEn: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-[18px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                />
              </div>

              {/* 3. Description */}
              <div className="space-y-1">
                <label className="text-[18px] font-semibold text-[#1E293B]">
                  3. คำอธิบายการแสดงผล
                </label>
                <input
                  type="text"
                  placeholder="จะเติมให้อัตโนมัติเมื่อเลือกฟิลด์มาตรฐาน"
                  value={itemFormData.description}
                  onChange={(e) =>
                    setItemFormData((prev) => ({ ...prev, description: e.target.value }))
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-[18px] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all"
                />
              </div>

              {/* 4. Data Type (Synced automatically from Standard Master Field) */}
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <label className="text-[18px] font-semibold text-[#1E293B]">
                    4. ประเภทข้อมูล (Data Type)
                  </label>
                  <span className="text-[14px] text-[#64748B]">
                    กำหนดอัตโนมัติตามฟิลด์มาตรฐาน
                  </span>
                </div>
                <select
                  value={itemFormData.dataType}
                  disabled
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-[18px] bg-slate-50 text-slate-700 font-semibold cursor-not-allowed"
                >
                  <option value="text">ข้อความ (Text)</option>
                  <option value="number">ตัวเลข (Number)</option>
                  <option value="date">วันที่ (Date)</option>
                  <option value="image">รูปภาพ (Image)</option>
                </select>
              </div>

              {/* 5. Standard Master Field Mapping Dropdown (Category-Filtered, Strictly Controlled) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label
                    htmlFor="learning-card-master-field-select"
                    className="text-[18px] font-semibold text-[#1E293B]"
                  >
                    5. แหล่งข้อมูลหรือชื่อฟิลด์ที่ต้องการเชื่อมโยง <span className="text-rose-500">*</span>
                  </label>
                  <span className="text-[14px] font-semibold text-[#2563EB] bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200/70">
                    พร้อมเพิ่ม {availableFieldCountInScope}/{categoryScopedFieldOptions.length} ฟิลด์
                  </span>
                </div>

                <div className="relative">
                  <select
                    id="learning-card-master-field-select"
                    required
                    value={selectedFieldOption ? selectedFieldOption.field : ''}
                    onChange={(e) => handleSelectMasterField(e.target.value)}
                    className="w-full appearance-none pl-3.5 pr-10 py-2.5 rounded-xl border border-slate-300 bg-white text-[18px] font-semibold text-[#142B4A] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/30 focus:border-[#2563EB] transition-all cursor-pointer"
                  >
                    <option value="">
                      -- เลือกฟิลด์มาตรฐานในหมวดนี้ (ระบบจะเติมข้อมูลให้อัตโนมัติ) --
                    </option>
                    {isStandardScopedCategory ? (
                      categoryScopedFieldOptions.map((f) => {
                        const isUsedByOther = usedFieldSourceMap.has(f.field);
                        return (
                          <option key={f.field} value={f.field} disabled={isUsedByOther}>
                            {f.labelTh} ({f.field}){isUsedByOther ? ' — ใช้งานอยู่แล้ว' : ''}
                          </option>
                        );
                      })
                    ) : (
                      Array.from(
                        new Set(categoryScopedFieldOptions.map((f) => f.categoryLabel || 'ฟิลด์มาตรฐาน'))
                      ).map((groupLabel) => (
                        <optgroup key={groupLabel} label={groupLabel}>
                          {categoryScopedFieldOptions
                            .filter((f) => (f.categoryLabel || 'ฟิลด์มาตรฐาน') === groupLabel)
                            .map((f) => {
                              const isUsedByOther = usedFieldSourceMap.has(f.field);
                              return (
                                <option key={f.field} value={f.field} disabled={isUsedByOther}>
                                  {f.labelTh} ({f.field}){isUsedByOther ? ' — ใช้งานอยู่แล้ว' : ''}
                                </option>
                              );
                            })}
                        </optgroup>
                      ))
                    )}
                  </select>
                  <ChevronDown className="w-5 h-5 text-slate-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                {/* All fields in this category already in use notice (Add mode) */}
                {!editingItem && availableFieldCountInScope === 0 && (
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-[16px] flex items-start gap-2.5">
                    <AlertCircle className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">
                        ฟิลด์มาตรฐานทั้งหมดในหมวดหมู่นี้ถูกใช้งานบน Learning Card ครบแล้ว
                      </div>
                      <p className="text-[15px] text-amber-800 mt-0.5">
                        หากต้องการปรับเปลี่ยนการแสดงผล สามารถกดแก้ไขหรือเปิด/ปิดรายการเดิมในหมวดนี้ได้โดยตรง
                      </p>
                    </div>
                  </div>
                )}

                {/* Selected Master Field Summary Card */}
                {selectedFieldOption && (
                  <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-blue-200/80 space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[16.5px] font-bold text-[#142B4A] truncate">
                          {selectedFieldOption.labelTh}
                        </span>
                        <span className="px-2 py-0.5 rounded-md text-[14px] font-mono font-bold bg-blue-50 text-[#2563EB] border border-blue-200/80 shrink-0">
                          {selectedFieldOption.field}
                        </span>
                      </div>
                      <span className="px-2 py-0.5 rounded-md text-[14px] font-bold bg-white text-slate-700 border border-slate-200 shrink-0">
                        {selectedFieldOption.dataType === 'image' ? 'รูปภาพ (Image)' : 'ข้อความ (Text)'}
                      </span>
                    </div>

                    <div className="pt-1.5 border-t border-slate-200/80 flex items-center gap-2.5 text-[15.5px] text-slate-600">
                      <span className="text-slate-500 shrink-0">ข้อมูลจริงจากระบบ:</span>
                      {selectedFieldOption.field === 'profile_image' ? (
                        <div className="flex items-center gap-2">
                          <img
                            src={employeePhoto}
                            alt="รูปถ่ายพนักงาน"
                            className="w-8 h-8 rounded-lg object-cover border border-slate-300"
                          />
                          <span className="font-semibold text-[#142B4A]">รูปถ่ายโปรไฟล์พนักงานจริง</span>
                        </div>
                      ) : (
                        <span className="font-bold text-[#142B4A] truncate">
                          {getResolvedFieldValue({ fieldSource: selectedFieldOption.field })}
                        </span>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Icon Selector Grid (6 Recommended Icons Only) */}
              <div className="space-y-1.5">
                <label className="text-[17px] font-bold text-[#1E293B]">
                  เลือกไอคอนประจำรายการ (6 ไอคอนมาตรฐาน)
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 p-2.5 bg-slate-50 rounded-xl border border-slate-200">
                  {SELECTABLE_ICONS.map((item) => {
                    const IconComp = item.icon;
                    const isSelected = itemFormData.icon === item.name;
                    return (
                      <button
                        key={item.name}
                        type="button"
                        onClick={() => setItemFormData((prev) => ({ ...prev, icon: item.name }))}
                        className={`p-2 rounded-xl flex items-center gap-2.5 transition-all cursor-pointer text-left border ${
                          isSelected
                            ? 'bg-[#2563EB] text-white border-[#2563EB] ring-2 ring-[#2563EB]/30 shadow-xs'
                            : 'bg-white hover:bg-blue-50/60 text-slate-700 border-slate-200'
                        }`}
                      >
                        <div
                          className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                            isSelected ? 'bg-white/20 text-white' : 'bg-blue-50 text-[#2563EB]'
                          }`}
                        >
                          <IconComp className="w-5 h-5" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className={`text-[14.5px] font-bold truncate ${isSelected ? 'text-white' : 'text-[#142B4A]'}`}>
                            {item.label}
                          </div>
                          <div className={`text-[12px] truncate ${isSelected ? 'text-blue-100' : 'text-slate-500'}`}>
                            {item.sub}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 6. Checkbox to Enable on Learning Card */}
              <label className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 hover:bg-slate-100/70 flex items-center justify-between cursor-pointer select-none">
                <div>
                  <div className="text-[18px] font-semibold text-[#1E293B]">
                    6. เปิดให้แสดงผลบน Learning Card
                  </div>
                  <p className="text-[16px] text-[#64748B]">
                    สามารถเปิดหรือปิดการแสดงผลได้ตลอดเวลาจากหน้าหลัก
                  </p>
                </div>
                <div
                  className={`w-6 h-6 rounded-md flex items-center justify-center transition-all ${
                    itemFormData.enabled
                      ? 'bg-[#2563EB] text-white shadow-2xs'
                      : 'border-2 border-slate-300 bg-white'
                  }`}
                >
                  {itemFormData.enabled && <Check className="w-4 h-4 stroke-[3]" />}
                </div>
                <input
                  type="checkbox"
                  checked={itemFormData.enabled}
                  onChange={(e) =>
                    setItemFormData((prev) => ({ ...prev, enabled: e.target.checked }))
                  }
                  className="sr-only"
                />
              </label>

              {/* Modal Actions */}
              <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsItemModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[18px] font-medium transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  disabled={!selectedFieldOption || (!editingItem && availableFieldCountInScope === 0)}
                  className="px-5 py-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-[18px] font-medium shadow-xs transition-colors cursor-pointer"
                >
                  {editingItem ? 'บันทึกการแก้ไข' : 'เพิ่มรายการข้อมูล'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 6. MODAL: ยืนยันการลบ (Delete Confirmation Dialog)         */}
      {/* ========================================================= */}
      {deleteConfirmTarget && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-150 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[22px] font-bold text-[#142B4A]">
                  ยืนยันการลบ{deleteConfirmTarget.type === 'category' ? 'หมวดหมู่' : 'รายการข้อมูล'}
                </h3>
                <p className="text-[17px] text-[#64748B]">
                  การกระทำนี้ไม่สามารถเรียกคืนได้
                </p>
              </div>
            </div>

            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-[18px] text-slate-700 leading-snug">
              คุณแน่ใจหรือไม่ว่าต้องการลบ{' '}
              <span className="font-bold text-[#142B4A]">"{deleteConfirmTarget.title}"</span> ?
              {deleteConfirmTarget.type === 'category' && deleteConfirmTarget.itemCount > 0 && (
                <div className="text-rose-600 font-medium text-[16px] mt-1.5 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    หมวดหมู่นี้มี {deleteConfirmTarget.itemCount} รายการข้อมูล ซึ่งจะถูกลบออกจากการ์ดทั้งหมด
                  </span>
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteConfirmTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-[18px] font-medium transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-[18px] font-medium shadow-xs transition-colors cursor-pointer"
              >
                ยืนยันการลบ
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
