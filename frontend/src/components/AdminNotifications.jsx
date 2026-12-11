import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Bell,
  Plus,
  Search,
  RotateCcw,
  Eye,
  Edit3,
  Trash2,
  X,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  SlidersHorizontal,
  AlertTriangle,
  Calendar,
  Clock,
  Send,
  FileEdit,
  CheckCircle2,
  AlertCircle,
  Users,
  Building2,
  ImageIcon,
  Megaphone,
  Tag
} from 'lucide-react';
import AdminRibbonHeader from './AdminRibbonHeader';

// ============================================================================
// INITIAL MOCK DATA (ข้อมูลตัวอย่างการแจ้งเตือนระบบ TBL REG)
// ============================================================================
const INITIAL_NOTIFICATIONS = [
  {
    id: 'NT-01',
    code: 'NT-2569-001',
    title: 'แจ้งเปิดระบบลงทะเบียนหลักสูตรความปลอดภัยและโลจิสติกส์ ประจำไตรมาส 1/2569',
    category: 'ข่าวสารทั่วไป',
    targetGroup: 'บุคลากรทั้งหมด',
    targetCount: '1,248 คน',
    publishType: 'immediate',
    publishDate: '18 ม.ค. 2569',
    publishTime: '09:00 น.',
    status: 'published',
    author: 'ฝ่ายพัฒนาทรัพยากรบุคคล (HRD)',
    content: 'ขอเชิญพนักงานและบุคลากรทุกท่านตรวจสอบหลักสูตรบังคับและเลือกแผนการอบรมประจำปี 2569 ผ่านระบบ TBL REG ได้ตั้งแต่วันนี้ จนถึงวันที่ 31 มกราคม 2569 เพื่อรักษาสถานะใบรับรองคุณวุฒิวิชาชีพโลจิสติกส์',
    imageUrl: '',
    readStats: { total: 1248, read: 1084, rate: '86.8%' }
  },
  {
    id: 'NT-02',
    code: 'NT-2569-002',
    title: 'ประกาศด่วน: ปรับปรุงเส้นทางการเดินรถขนส่งเขตนิคมอุตสาหกรรมบางปะอิน',
    category: 'ประกาศด่วน',
    targetGroup: 'ฝ่ายปฏิบัติการขนส่ง',
    targetCount: '342 คน',
    publishType: 'immediate',
    publishDate: '17 ม.ค. 2569',
    publishTime: '14:30 น.',
    status: 'published',
    author: 'ศูนย์ควบคุมการเดินรถ TBL Fleet',
    content: 'เนื่องจากมีการปิดซ่อมผิวจราจรฉุกเฉินบนทางหลวงหมายเลข 32 (กม. 52-54) ขอให้พนักงานขับรถขนส่งสินค้าทุกคันปรับใช้เส้นทางเลี่ยงวงแหวนตะวันตกตามที่เจ้าหน้าที่ควบคุมการเดินรถประสานงาน เพื่อป้องกันความล่าช้าในการส่งมอบสินค้า',
    imageUrl: '',
    readStats: { total: 342, read: 328, rate: '95.9%' }
  },
  {
    id: 'NT-03',
    code: 'NT-2569-003',
    title: 'กำหนดการสอบประเมินมาตรฐานวิชาชีพขับขี่ปลอดภัย (Defensive Driving Assessment)',
    category: 'กำหนดการอบรม',
    targetGroup: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    targetCount: '120 คน',
    publishType: 'scheduled',
    publishDate: '22 ม.ค. 2569',
    publishTime: '08:30 น.',
    status: 'scheduled',
    author: 'ฝ่ายฝึกอบรมและมาตรฐานความปลอดภัย',
    content: 'แจ้งกำหนดการสอบภาคทฤษฎีและภาคปฏิบัติ ณ ศูนย์ฝึกขับขี่ TBL Driving Academy ประจำรอบเดือนมกราคม ผู้มีรายชื่อโปรดเตรียมบัตรพนักงานและใบอนุญาตขับขี่ชนิดที่ 2-4 ให้พร้อมก่อนเวลาเริ่มสอบ 15 นาที',
    imageUrl: '',
    readStats: { total: 120, read: 0, rate: 'รอเผยแพร่' }
  },
  {
    id: 'NT-04',
    code: 'NT-2569-004',
    title: 'แจ้งปิดปรับปรุงระบบ TBL REG ชั่วคราวเพื่อสำรองฐานข้อมูลประจำสัปดาห์',
    category: 'แจ้งเตือนระบบ',
    targetGroup: 'บุคลากรทั้งหมด',
    targetCount: '1,248 คน',
    publishType: 'immediate',
    publishDate: '15 ม.ค. 2569',
    publishTime: '20:00 น.',
    status: 'published',
    author: 'ฝ่ายเทคโนโลยีสารสนเทศ IT',
    content: 'ระบบ TBL REG จะทำการปิดปรับปรุงประสิทธิภาพและสำรองข้อมูลประจำสัปดาห์ในคืนวันเสาร์ที่ 24 มกราคม 2569 เวลา 23:00 - 02:00 น. ขอให้ผู้ใช้งานทุกท่านบันทึกข้อมูลและออกจากระบบก่อนช่วงเวลาดังกล่าว',
    imageUrl: '',
    readStats: { total: 1248, read: 980, rate: '78.5%' }
  },
  {
    id: 'NT-05',
    code: 'NT-2569-005',
    title: 'ร่างแนวปฏิบัติการประหยัดพลังงานเชื้อเพลิงสำหรับยานพาหนะขนส่งสินค้า (Eco-Driving)',
    category: 'ข่าวสารทั่วไป',
    targetGroup: 'ฝ่ายบริหารธุรกิจ & Logistics',
    targetCount: '185 คน',
    publishType: 'draft',
    publishDate: '-',
    publishTime: '-',
    status: 'draft',
    author: 'คณะกรรมการจัดการพลังงาน TBL',
    content: 'ข้อกำหนดแนวปฏิบัติเพื่อลดการเผาไหม้สิ้นเปลืองของเครื่องยนต์ดีเซล การควบคุมความเร็วคงที่ 80 กม./ชม. และการตรวจเช็คลมยางก่อนออกปฏิบัติการเพื่อลดการปล่อยคาร์บอนไดออกไซด์ตามนโยบาย Green Logistics',
    imageUrl: '',
    readStats: { total: 0, read: 0, rate: '-' }
  },
  {
    id: 'NT-06',
    code: 'NT-2569-006',
    title: 'ยกเลิกกำหนดการสัมมนามาตรฐานการจัดการสิ่งแวดล้อม ISO 14001 รอบเดือนมกราคม',
    category: 'ประกาศด่วน',
    targetGroup: 'ฝ่ายวิศวกรรมและซ่อมบำรุง',
    targetCount: '95 คน',
    publishType: 'immediate',
    publishDate: '12 ม.ค. 2569',
    publishTime: '11:00 น.',
    status: 'cancelled',
    author: 'สำนักมาตรฐานคุณภาพและสิ่งแวดล้อม',
    content: 'เนื่องจากวิทยากรติดภารกิจตรวจประเมินด่วน จึงขอเลื่อนการสัมมนาออกไปเป็นช่วงกลางเดือนกุมภาพันธ์ โดยสำนักงานจะประกาศตารางวันและเวลาใหม่อีกครั้งผ่านระบบ TBL REG',
    imageUrl: '',
    readStats: { total: 95, read: 88, rate: '92.6%' }
  },
  {
    id: 'NT-07',
    code: 'NT-2569-007',
    title: 'ขอเชิญส่งผลงานเข้าร่วมโครงการประกวดนวัตกรรม TBL Green Logistics 2026',
    category: 'ข่าวสารทั่วไป',
    targetGroup: 'บุคลากรทั้งหมด',
    targetCount: '1,248 คน',
    publishType: 'immediate',
    publishDate: '10 ม.ค. 2569',
    publishTime: '10:00 น.',
    status: 'published',
    author: 'ฝ่ายนวัตกรรมและวิจัยองค์กร',
    content: 'เปิดรับข้อเสนอโครงการพัฒนากระบวนการทำงานเพื่อความยั่งยืน ชิงทุนสนับสนุนการพัฒนาต้นแบบและเงินรางวัลรวมกว่า 200,000 บาท สมัครได้ตั้งแต่วันนี้ถึง 28 กุมภาพันธ์ 2569',
    imageUrl: '',
    readStats: { total: 1248, read: 1120, rate: '89.7%' }
  }
];

// รายการประเภทการแจ้งเตือน
const NOTIFICATION_CATEGORIES = [
  'ทุกประเภท',
  'ข่าวสารทั่วไป',
  'ประกาศด่วน',
  'กำหนดการอบรม',
  'แจ้งเตือนระบบ'
];

// กลุ่มผู้รับ
const TARGET_GROUPS = [
  'บุคลากรทั้งหมด',
  'ฝ่ายปฏิบัติการขนส่ง',
  'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT',
  'ฝ่ายความปลอดภัยและอาชีวอนามัย',
  'ฝ่ายบริหารธุรกิจ & Logistics',
  'ฝ่ายทรัพยากรบุคคล HR',
  'ฝ่ายวิศวกรรมและซ่อมบำรุง',
  'ผู้สอนและวิทยากร'
];

// สถานะการแจ้งเตือน (สีตามข้อกำหนด)
const STATUS_CONFIG = {
  published: {
    label: 'เผยแพร่แล้ว',
    badgeClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
    dotClass: 'bg-emerald-500'
  },
  scheduled: {
    label: 'ตั้งเวลาเผยแพร่',
    badgeClass: 'bg-blue-50 text-blue-700 border border-blue-200/80',
    dotClass: 'bg-blue-500'
  },
  draft: {
    label: 'ฉบับร่าง',
    badgeClass: 'bg-slate-100 text-slate-600 border border-slate-200/80',
    dotClass: 'bg-slate-400'
  },
  cancelled: {
    label: 'ยกเลิกการเผยแพร่',
    badgeClass: 'bg-rose-50 text-rose-700 border border-rose-200/80',
    dotClass: 'bg-rose-500'
  }
};

// แถบสีด้านซ้ายของการ์ด และป้ายประเภท (น้ำเงิน=ทั่วไป, ส้ม=ด่วน, ม่วง=อบรม, ฟ้า=ระบบ)
const CATEGORY_CONFIG = {
  'ข่าวสารทั่วไป': {
    badgeClass: 'bg-blue-50 text-blue-700 border border-blue-200/70 font-medium',
    stripClass: 'bg-blue-600',
    dotClass: 'bg-blue-500'
  },
  'ประกาศด่วน': {
    badgeClass: 'bg-amber-50 text-amber-800 border border-amber-200/80 font-bold',
    stripClass: 'bg-amber-500',
    dotClass: 'bg-amber-500'
  },
  'กำหนดการอบรม': {
    badgeClass: 'bg-[#CCFBF1] text-[#0F766E] font-bold',
    stripClass: 'bg-teal-500',
    dotClass: 'bg-teal-500'
  },
  'แจ้งเตือนระบบ': {
    badgeClass: 'bg-sky-50 text-sky-700 border border-sky-200/70 font-medium',
    stripClass: 'bg-sky-500',
    dotClass: 'bg-sky-500'
  }
};

// ============================================================================
// THAI CALENDAR DATE PICKER & MIDNIGHT-START TIME DROPDOWN
// ============================================================================
const THAI_MONTHS_SHORT = [
  'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
  'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
];
const THAI_MONTHS_FULL = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];
const THAI_WEEKDAYS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'];

// ตัวเลือกเวลาเริ่มตั้งแต่เที่ยงคืน (00:00 น.) ถึง 23:30 น. (ทุก 30 นาที)
const MIDNIGHT_TIME_OPTIONS = Array.from({ length: 48 }, (_, i) => {
  const hh = String(Math.floor(i / 2)).padStart(2, '0');
  const mm = i % 2 === 0 ? '00' : '30';
  return `${hh}:${mm} น.`;
});

const formatThaiDateBE = (dateObj) => {
  if (!(dateObj instanceof Date) || Number.isNaN(dateObj.getTime())) return '';
  return `${dateObj.getDate()} ${THAI_MONTHS_SHORT[dateObj.getMonth()]} ${dateObj.getFullYear() + 543}`;
};

const parseThaiDateBE = (str) => {
  if (!str || typeof str !== 'string') return null;
  const parts = str.trim().split(/\s+/);
  if (parts.length !== 3) return null;
  const day = parseInt(parts[0], 10);
  const monthIdx = THAI_MONTHS_SHORT.indexOf(parts[1]);
  const yearBE = parseInt(parts[2], 10);
  if (Number.isNaN(day) || monthIdx < 0 || Number.isNaN(yearBE)) return null;
  const yearCE = yearBE > 2400 ? yearBE - 543 : yearBE;
  return { year: yearCE, month: monthIdx, day };
};

function ThaiDatePickerField({ value, onChange }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const parsed = useMemo(() => parseThaiDateBE(value), [value]);
  const today = useMemo(() => new Date(), []);

  const [viewYear, setViewYear] = useState(() => parsed?.year ?? today.getFullYear());
  const [viewMonth, setViewMonth] = useState(() => parsed?.month ?? today.getMonth());

  useEffect(() => {
    if (open) {
      const p = parseThaiDateBE(value);
      if (p) {
        setViewYear(p.year);
        setViewMonth(p.month);
      }
    }
  }, [open, value]);

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [open]);

  const firstDayOfMonth = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const yearOptions = useMemo(() => {
    const base = today.getFullYear();
    const list = [];
    for (let y = base - 5; y <= base + 10; y += 1) list.push(y);
    if (!list.includes(viewYear)) list.push(viewYear);
    return list.sort((a, b) => a - b);
  }, [today, viewYear]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (day) => {
    onChange(formatThaiDateBE(new Date(viewYear, viewMonth, day)));
    setOpen(false);
  };

  const handleSelectToday = () => {
    const now = new Date();
    setViewYear(now.getFullYear());
    setViewMonth(now.getMonth());
    onChange(formatThaiDateBE(now));
    setOpen(false);
  };

  const cells = [];
  for (let i = 0; i < firstDayOfMonth; i += 1) cells.push(null);
  for (let d = 1; d <= daysInMonth; d += 1) cells.push(d);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className={`w-full h-11 pl-9 pr-3 rounded-xl border text-left text-[17px] flex items-center justify-between transition-colors cursor-pointer bg-white ${
          open ? 'border-[#1D74E8] ring-2 ring-[#1D74E8]/15' : 'border-slate-200 hover:border-slate-300'
        }`}
      >
        <Calendar className="w-4 h-4 text-[#1D74E8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
        <span className={value && value !== '-' ? 'text-slate-800 truncate' : 'text-slate-400 truncate'}>
          {value && value !== '-' ? value : 'เลือกวันที่...'}
        </span>
        <ChevronDown className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${open ? 'rotate-180 text-[#1D74E8]' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 sm:right-0 sm:left-auto top-full mt-1.5 z-50 w-[296px] bg-white rounded-2xl border border-slate-200 shadow-xl p-3 font-thai">
          {/* Header: Prev / Month Select / Year Select / Next */}
          <div className="flex items-center justify-between gap-1.5 mb-2.5">
            <button
              type="button"
              onClick={handlePrevMonth}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1D74E8] hover:bg-blue-50 transition-colors cursor-pointer shrink-0"
              title="เดือนก่อนหน้า"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-1 flex-1 min-w-0">
              <select
                value={viewMonth}
                onChange={(e) => setViewMonth(Number(e.target.value))}
                className="flex-1 min-w-0 h-8 px-2 rounded-lg border border-slate-200 bg-slate-50 text-[14px] font-semibold text-slate-700 focus:border-[#1D74E8] focus:outline-none cursor-pointer"
              >
                {THAI_MONTHS_FULL.map((mName, idx) => (
                  <option key={mName} value={idx}>
                    {mName}
                  </option>
                ))}
              </select>
              <select
                value={viewYear}
                onChange={(e) => setViewYear(Number(e.target.value))}
                className="w-[78px] h-8 px-1.5 rounded-lg border border-slate-200 bg-slate-50 text-[14px] font-semibold text-slate-700 focus:border-[#1D74E8] focus:outline-none cursor-pointer shrink-0"
              >
                {yearOptions.map((y) => (
                  <option key={y} value={y}>
                    {y + 543}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={handleNextMonth}
              className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-[#1D74E8] hover:bg-blue-50 transition-colors cursor-pointer shrink-0"
              title="เดือนถัดไป"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Weekday headers */}
          <div className="grid grid-cols-7 gap-0.5 text-center mb-1">
            {THAI_WEEKDAYS.map((wd, idx) => (
              <div
                key={wd}
                className={`text-[12px] font-bold py-1 ${idx === 0 ? 'text-rose-500' : 'text-slate-400'}`}
              >
                {wd}
              </div>
            ))}
          </div>

          {/* Day grid */}
          <div className="grid grid-cols-7 gap-0.5 text-center">
            {cells.map((day, i) => {
              if (!day) return <div key={`empty-${i}`} className="h-8" />;
              const isSelected =
                parsed && parsed.year === viewYear && parsed.month === viewMonth && parsed.day === day;
              const isToday =
                today.getFullYear() === viewYear && today.getMonth() === viewMonth && today.getDate() === day;
              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  className={`h-8 w-full rounded-lg text-[14px] font-medium transition-all cursor-pointer flex items-center justify-center ${
                    isSelected
                      ? 'bg-[#1D74E8] text-white font-bold shadow-xs'
                      : isToday
                        ? 'bg-blue-50 text-[#1D74E8] font-bold ring-1 ring-[#1D74E8]/30'
                        : 'text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Footer: Today button */}
          <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              type="button"
              onClick={handleSelectToday}
              className="text-[13.5px] font-semibold text-[#1D74E8] hover:text-blue-700 px-2 py-1 rounded-lg hover:bg-blue-50 transition-colors cursor-pointer"
            >
              เลือกวันนี้
            </button>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[13.5px] font-medium text-slate-500 hover:text-slate-700 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              ปิด
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function TimeDropdownField({ value, onChange }) {
  const normalizedValue = value && value !== '-' ? (value.includes('น.') ? value : `${value} น.`) : '00:00 น.';
  const options = useMemo(() => {
    if (normalizedValue && !MIDNIGHT_TIME_OPTIONS.includes(normalizedValue)) {
      return [normalizedValue, ...MIDNIGHT_TIME_OPTIONS];
    }
    return MIDNIGHT_TIME_OPTIONS;
  }, [normalizedValue]);

  return (
    <div className="relative">
      <Clock className="w-4 h-4 text-[#1D74E8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
      <select
        value={normalizedValue}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-11 pl-9 pr-8 rounded-xl border border-slate-200 hover:border-slate-300 focus:border-[#1D74E8] focus:ring-2 focus:ring-[#1D74E8]/15 focus:outline-none text-[17px] text-slate-800 bg-white appearance-none transition-colors cursor-pointer"
      >
        {options.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>
      <ChevronDown className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
    </div>
  );
}

export default function AdminNotifications({ showToast, currentUser }) {
  // 1. Data State (synced with localStorage so User Portal receives live published notifications)
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem('tbl_admin_notifications_v1');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_NOTIFICATIONS;
  });

  useEffect(() => {
    try {
      localStorage.setItem('tbl_admin_notifications_v1', JSON.stringify(notifications));
      window.dispatchEvent(new Event('tbl-notifications-updated'));
    } catch {
      // ignore storage errors
    }
  }, [notifications]);

  // 2. Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('ทุกประเภท');
  const [selectedStatus, setSelectedStatus] = useState('all'); // 'all' | 'published' | 'scheduled' | 'draft'

  // 3. Pagination & Active Card State
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [highlightedId, setHighlightedId] = useState('NT-01');

  // 4. Modals State
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [itemToDelete, setItemToDelete] = useState(null);

  // 5. Form State
  const [formData, setFormData] = useState({
    code: '',
    title: '',
    category: 'ข่าวสารทั่วไป',
    targetGroup: 'บุคลากรทั้งหมด',
    publishType: 'immediate',
    publishDate: '',
    publishTime: '09:00',
    status: 'published',
    content: '',
    imageUrl: '',
    author: currentUser?.name || 'ผู้ดูแลระบบ TBL'
  });

  // จำนวน Badge คำนวณจากข้อมูลจริงในระบบ
  const tabCounts = useMemo(() => {
    return {
      all: notifications.length,
      published: notifications.filter((n) => n.status === 'published').length,
      scheduled: notifications.filter((n) => n.status === 'scheduled').length,
      draft: notifications.filter((n) => n.status === 'draft').length
    };
  }, [notifications]);

  // กรองรายการแจ้งเตือนตาม Tab, Dropdown และ Search Query
  const filteredNotifications = useMemo(() => {
    return notifications.filter((item) => {
      // ค้นหาชื่อประกาศ, รหัส หรือข้อความ
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchTitle = item.title.toLowerCase().includes(q);
        const matchCode = item.code.toLowerCase().includes(q);
        const matchContent = item.content.toLowerCase().includes(q);
        const matchTarget = item.targetGroup.toLowerCase().includes(q);
        if (!matchTitle && !matchCode && !matchContent && !matchTarget) return false;
      }

      // กรองประเภทประกาศ
      if (selectedCategory !== 'ทุกประเภท' && item.category !== selectedCategory) {
        return false;
      }

      // กรองสถานะตาม Tab ที่เลือก
      if (selectedStatus !== 'all' && item.status !== selectedStatus) {
        return false;
      }

      return true;
    });
  }, [notifications, searchQuery, selectedCategory, selectedStatus]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredNotifications.length / itemsPerPage) || 1;
  const paginatedList = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredNotifications.slice(start, start + itemsPerPage);
  }, [filteredNotifications, currentPage, itemsPerPage]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ทุกประเภท');
    setSelectedStatus('all');
    setCurrentPage(1);
  };

  const handleOpenAddModal = () => {
    const nextNum = notifications.length + 1;
    const autoCode = `NT-2569-${String(nextNum).padStart(3, '0')}`;
    setFormData({
      code: autoCode,
      title: '',
      category: 'ข่าวสารทั่วไป',
      targetGroup: 'บุคลากรทั้งหมด',
      publishType: 'immediate',
      publishDate: formatThaiDateBE(new Date()),
      publishTime: '00:00 น.',
      status: 'published',
      content: '',
      imageUrl: '',
      author: currentUser?.name || 'ฝ่ายสื่อสารองค์กร TBL'
    });
    setIsAddModalOpen(true);
  };

  const handleOpenEditModal = (item) => {
    setSelectedItem(item);
    setFormData({
      code: item.code,
      title: item.title,
      category: item.category,
      targetGroup: item.targetGroup,
      publishType: item.publishType || 'immediate',
      publishDate: item.publishDate,
      publishTime: item.publishTime || '09:00 น.',
      status: item.status,
      content: item.content,
      imageUrl: item.imageUrl || '',
      author: item.author
    });
    setIsEditModalOpen(true);
  };

  const handleOpenDetailModal = (item) => {
    setSelectedItem(item);
    setIsDetailModalOpen(true);
  };

  const handleSaveAdd = (statusOverride) => {
    if (!formData.title.trim()) {
      alert('กรุณากรอกหัวข้อการแจ้งเตือน');
      return;
    }
    const finalStatus = statusOverride || formData.status;
    const newItem = {
      id: `NT-${Date.now()}`,
      code: formData.code.trim() || `NT-2569-${String(notifications.length + 1).padStart(3, '0')}`,
      title: formData.title.trim(),
      category: formData.category,
      targetGroup: formData.targetGroup,
      targetCount: formData.targetGroup === 'บุคลากรทั้งหมด' ? '1,248 คน' : 'ตามสังกัดฝ่าย',
      publishType: formData.publishType,
      publishDate: finalStatus === 'draft' ? '-' : (formData.publishDate || 'วันนี้'),
      publishTime: finalStatus === 'draft' ? '-' : (formData.publishTime || '09:00 น.'),
      status: finalStatus,
      author: formData.author || 'ผู้ดูแลระบบ TBL',
      content: formData.content.trim(),
      imageUrl: formData.imageUrl,
      readStats: finalStatus === 'published' ? { total: 1248, read: 0, rate: '0.0%' } : { total: 0, read: 0, rate: '-' }
    };

    setNotifications([newItem, ...notifications]);
    setIsAddModalOpen(false);
    if (showToast) {
      showToast(
        finalStatus === 'draft'
          ? `บันทึกฉบับร่าง "${newItem.title}" เรียบร้อยแล้ว`
          : `เผยแพร่การแจ้งเตือน "${newItem.title}" เรียบร้อยแล้ว`
      );
    }
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!formData.title.trim()) {
      alert('กรุณากรอกหัวข้อการแจ้งเตือน');
      return;
    }

    setNotifications(
      notifications.map((item) => {
        if (item.id === selectedItem.id) {
          return {
            ...item,
            title: formData.title.trim(),
            category: formData.category,
            targetGroup: formData.targetGroup,
            publishType: formData.publishType,
            publishDate: formData.status === 'draft' ? '-' : (formData.publishDate || item.publishDate),
            publishTime: formData.status === 'draft' ? '-' : (formData.publishTime || item.publishTime),
            status: formData.status,
            content: formData.content.trim(),
            imageUrl: formData.imageUrl
          };
        }
        return item;
      })
    );

    setIsEditModalOpen(false);
    if (showToast) showToast(`แก้ไขการแจ้งเตือน "${formData.code}" เรียบร้อยแล้ว`);
  };

  const handleConfirmDelete = () => {
    if (!itemToDelete) return;
    setNotifications(notifications.filter((n) => n.id !== itemToDelete.id));
    const deletedTitle = itemToDelete.title;
    setItemToDelete(null);
    if (showToast) showToast(`ลบการแจ้งเตือน "${deletedTitle}" เรียบร้อยแล้ว`);
  };

  // Tabs สำหรับกรองสถานะ
  const statusTabs = [
    { id: 'all', label: 'ทั้งหมด', count: tabCounts.all },
    { id: 'published', label: 'เผยแพร่แล้ว', count: tabCounts.published },
    { id: 'scheduled', label: 'ตั้งเวลาเผยแพร่', count: tabCounts.scheduled },
    { id: 'draft', label: 'ฉบับร่าง', count: tabCounts.draft }
  ];

  const showingStart = filteredNotifications.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const showingEnd = Math.min(currentPage * itemsPerPage, filteredNotifications.length);

  const getCategoryVisual = (category) => {
    switch (category) {
      case 'ประกาศด่วน':
        return {
          iconBg: 'bg-[#FEF3C7] text-[#D97706]',
          badgeBg: 'bg-[#FEF3C7] text-[#B45309]',
          Icon: AlertTriangle
        };
      case 'กำหนดการอบรม':
        return {
          iconBg: 'bg-[#CCFBF1] text-[#0F766E]',
          badgeBg: 'bg-[#CCFBF1] text-[#0F766E]',
          Icon: Calendar
        };
      case 'แจ้งเตือนระบบ':
        return {
          iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
          badgeBg: 'bg-[#E0F2FE] text-[#0369A1]',
          Icon: Bell
        };
      default:
        return {
          iconBg: 'bg-[#EFF6FF] text-[#1D74E8]',
          badgeBg: 'bg-[#EFF6FF] text-[#1D4ED8]',
          Icon: Megaphone
        };
    }
  };

  const getPastelStatusPill = (status) => {
    switch (status) {
      case 'published':
        return { label: 'เผยแพร่แล้ว', cls: 'bg-[#D1FAE5] text-[#059669]', dot: 'bg-[#059669]' };
      case 'scheduled':
        return { label: 'ตั้งเวลาเผยแพร่', cls: 'bg-[#DBEAFE] text-[#2563EB]', dot: 'bg-[#2563EB]' };
      case 'draft':
        return { label: 'ฉบับร่าง', cls: 'bg-[#F3F4F6] text-[#4B5563]', dot: 'bg-[#6B7280]' };
      case 'cancelled':
        return { label: 'ยกเลิกการเผยแพร่', cls: 'bg-[#FEE2E2] text-[#DC2626]', dot: 'bg-[#DC2626]' };
      default:
        return { label: 'เผยแพร่แล้ว', cls: 'bg-[#D1FAE5] text-[#059669]', dot: 'bg-[#059669]' };
    }
  };

  return (
    <div className="font-thai text-[18px] text-[#111827] pb-14 animate-in fade-in duration-150">
      {/* =====================================================================
          MAIN CLEAN WHITE ENTERPRISE CANVAS
          ===================================================================== */}
      <div className="bg-white rounded-[22px] border border-[#EAECEF] shadow-[0_2px_18px_rgba(15,23,42,0.04)] p-5 sm:p-7 space-y-5">
        {/* 1. TOP HEADER ROW */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <AdminRibbonHeader
            icon={Bell}
            title="การแจ้งเตือนระบบ"
          />

          <div className="flex items-center gap-2.5 flex-wrap shrink-0">
            <button
              type="button"
              onClick={handleResetFilters}
              title="ล้างตัวกรองทั้งหมด"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-300 text-slate-600 hover:text-slate-900 text-[15.5px] font-bold shadow-[0_2px_8px_-4px_rgba(15,23,42,0.12)] transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <RotateCcw className="w-4 h-4 text-slate-500" />
              <span>ล้างค่า</span>
            </button>

            <button
              type="button"
              onClick={handleOpenAddModal}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#2A85F7] to-[#1D74E8] hover:from-[#1D74E8] hover:to-[#155CC2] text-white text-[16px] font-bold shadow-[0_6px_18px_-6px_rgba(29,116,232,0.58)] hover:shadow-[0_10px_22px_-6px_rgba(29,116,232,0.68)] hover:-translate-y-0.5 transition-all duration-150 cursor-pointer active:scale-[0.98]"
            >
              <Plus className="w-4.5 h-4.5 text-white stroke-[2.4] shrink-0" />
              <span>สร้างการแจ้งเตือนใหม่</span>
            </button>
          </div>
        </div>

        {/* 2. SOFT GRAY SEARCH & FILTER PILL STRIP */}
        <div className="bg-[#F6F7F9] rounded-[16px] p-3 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
          {/* Left: Clean White Search Input */}
          <div className="relative w-full xl:flex-1 min-w-[240px]">
            <Search className="w-4 h-4 text-[#6B7280] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="ค้นหาชื่อประกาศ, รหัส, ข้อความ หรือกลุ่มผู้รับ..."
              className="w-full pl-10 pr-9 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[15.5px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15 transition-all"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7280] hover:text-[#111827] p-0.5 rounded-full cursor-pointer"
                title="ล้างคำค้นหา"
              >
                <X className="w-4 h-4" />
              </button>
            ) : (
              <SlidersHorizontal className="w-4 h-4 text-[#6B7280] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            )}
          </div>

          {/* Right: Category Filter Pills + Dropdown */}
          <div className="flex items-center gap-2 flex-wrap xl:justify-end">
            {/* Quick Category Pills */}
            <div className="hidden md:flex items-center gap-1.5 flex-wrap">
              {NOTIFICATION_CATEGORIES.map((cat) => {
                const isCatActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setSelectedCategory(cat);
                      setCurrentPage(1);
                    }}
                    className={`px-3 py-1.5 rounded-xl text-[14.5px] font-bold transition-all cursor-pointer ${
                      isCatActive
                        ? 'bg-[#1D74E8] text-white shadow-2xs'
                        : 'bg-white hover:bg-[#EFF6FF] text-[#4B5563] hover:text-[#1D74E8] border border-[#E5E7EB]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Mobile Category Dropdown */}
            <div className="relative md:hidden w-full">
              <Tag className="w-3.5 h-3.5 text-[#4B5563] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={selectedCategory}
                onChange={(e) => {
                  setSelectedCategory(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full appearance-none pl-8.5 pr-7 py-2 bg-white border border-[#E5E7EB] rounded-xl text-[15px] font-semibold text-[#1F2937] focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                {NOTIFICATION_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#6B7280] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* 3. UNDERLINE STATUS TABS WITH ORANGE / GRAY COUNT BADGES */}
        <div className="border-b border-[#EAECF0] flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-6 overflow-x-auto custom-scrollbar -mb-px">
            {statusTabs.map((tab) => {
              const isActive = selectedStatus === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setSelectedStatus(tab.id);
                    setCurrentPage(1);
                  }}
                  className={`relative pb-3 text-[16.5px] font-bold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-2 ${
                    isActive ? 'text-[#2563EB]' : 'text-[#374151] hover:text-[#111827]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[24px] h-[22px] px-1.5 rounded-md text-[13px] font-bold leading-none ${
                      isActive ? 'bg-[#F97316] text-white' : 'bg-[#9CA3AF] text-white'
                    }`}
                  >
                    {tab.count}
                  </span>
                  {isActive && (
                    <span className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[#2563EB]" />
                  )}
                </button>
              );
            })}
          </div>

          <span className="text-[14.5px] text-[#9CA3AF] pb-2.5">
            รายการแจ้งเตือนและประกาศ ({filteredNotifications.length} รายการ)
          </span>
        </div>

        {/* 5. RESULTS SUMMARY, NUMBERED PAGINATION & ITEMS-PER-PAGE BAR */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[15px] text-[#6B7280]">
          <div>
            แสดง{' '}
            <span className="font-bold text-[#374151]">
              {showingStart} – {showingEnd}
            </span>{' '}
            จากทั้งหมด{' '}
            <span className="font-bold text-[#374151]">{filteredNotifications.length}</span> รายการ
          </div>

          <div className="flex items-center gap-1.5 self-center sm:self-auto">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              className="p-1.5 rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              aria-label="หน้าก่อนหน้า"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
              <button
                key={pageNum}
                type="button"
                onClick={() => setCurrentPage(pageNum)}
                className={`min-w-[28px] h-[28px] px-2 rounded-lg text-[15px] font-bold transition-colors cursor-pointer ${
                  currentPage === pageNum
                    ? 'text-[#2563EB] bg-[#EFF6FF]'
                    : 'text-[#374151] hover:bg-[#F3F4F6]'
                }`}
              >
                {pageNum}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage >= totalPages || filteredNotifications.length === 0}
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              className="p-1.5 rounded-lg text-[#4B5563] hover:bg-[#F3F4F6] disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed transition-colors"
              aria-label="หน้าถัดไป"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <span className="text-[#9CA3AF]">รายการต่อหน้า</span>
            <div className="relative">
              <select
                value={itemsPerPage}
                onChange={(e) => {
                  setItemsPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="appearance-none pl-3 pr-7 py-1 bg-white border border-[#E5E7EB] rounded-lg text-[15px] font-bold text-[#111827] focus:outline-none focus:border-[#2563EB] cursor-pointer"
              >
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={20}>20</option>
              </select>
              <ChevronDown className="w-3.5 h-3.5 text-[#4B5563] absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* 6. MODERN INTERACTIVE NOTIFICATION FEED CARDS */}
        <div className="space-y-3">
          {paginatedList.length === 0 ? (
            <div className="py-16 text-center space-y-2.5 bg-[#FAFBFD] rounded-[18px] border border-[#EAECEF]">
              <div className="w-14 h-14 rounded-2xl bg-[#EFF6FF] text-[#1D74E8] mx-auto flex items-center justify-center">
                <Bell className="w-7 h-7" />
              </div>
              <h3 className="text-[20px] font-bold text-[#111827]">
                ไม่พบรายการแจ้งเตือนที่ตรงกับเงื่อนไข
              </h3>
              <p className="text-[15.5px] text-[#6B7280] max-w-md mx-auto">
                ลองเปลี่ยนคำค้นหา หรือเลือกตัวกรองสถานะและประเภทประกาศใหม่อีกครั้ง
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-1 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-[15.5px] font-bold transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>ล้างตัวกรองทั้งหมด</span>
              </button>
            </div>
          ) : (
            paginatedList.map((item) => {
              const visual = getCategoryVisual(item.category);
              const CatIcon = visual.Icon;
              const pill = getPastelStatusPill(item.status);
              const isHighlighted = highlightedId === item.id;
              const readPctNum =
                item.readStats && item.readStats.total > 0
                  ? Math.round((item.readStats.read / item.readStats.total) * 100)
                  : null;

              return (
                <div
                  key={item.id}
                  onClick={() => setHighlightedId(item.id)}
                  className={`group rounded-[18px] p-4.5 sm:p-5 transition-all duration-150 cursor-pointer flex flex-col lg:flex-row lg:items-center justify-between gap-4 ${
                    isHighlighted
                      ? 'bg-white shadow-[0_8px_28px_rgba(15,23,42,0.08)] ring-1 ring-[#93C5FD]/80 relative z-10'
                      : 'bg-[#FAFBFD] hover:bg-white border border-[#EAECEF] hover:border-[#BFDBFE] hover:shadow-[0_4px_16px_rgba(15,23,42,0.05)]'
                  }`}
                >
                  {/* Left: Squircle Category Icon + Content Body */}
                  <div className="flex items-start gap-3.5 sm:gap-4 flex-1 min-w-0">
                    {/* Category Icon Badge */}
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105 ${visual.iconBg}`}
                    >
                      <CatIcon className="w-5.5 h-5.5 stroke-[2.1]" />
                    </div>

                    {/* Text Body */}
                    <div className="flex-1 min-w-0 space-y-1.5">
                      {/* Top Meta Row: Code + Category Pill + Status (Mobile) */}
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[13.5px] font-bold text-[#2563EB] bg-[#EFF6FF] px-2.5 py-0.5 rounded-md">
                          {item.code}
                        </span>
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[13.5px] font-bold ${visual.badgeBg}`}>
                          {item.category}
                        </span>
                        {readPctNum !== null && item.status === 'published' && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#F3F4F6] text-[#374151] text-[13px] font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                            <span>อ่านแล้ว {item.readStats.rate}</span>
                            <span className="w-10 h-1.5 rounded-full bg-[#E5E7EB] overflow-hidden inline-block">
                              <span
                                style={{ width: `${readPctNum}%` }}
                                className="block h-full bg-[#10B981] rounded-full"
                              />
                            </span>
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h2
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedId(item.id);
                          handleOpenDetailModal(item);
                        }}
                        className="text-[19px] sm:text-[20px] font-bold text-[#111827] leading-snug group-hover:text-[#2563EB] transition-colors line-clamp-1"
                        title={item.title}
                      >
                        {item.title}
                      </h2>

                      {/* Excerpt */}
                      <p className="text-[15.5px] text-[#6B7280] leading-relaxed line-clamp-1">
                        {item.content}
                      </p>

                      {/* Bottom Metadata Pills */}
                      <div className="flex items-center gap-x-4 gap-y-1 flex-wrap text-[14px] text-[#6B7280] pt-0.5">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#374151]">
                          <Users className="w-3.5 h-3.5 text-[#1D74E8] shrink-0" />
                          <span>{item.targetGroup}</span>
                          {item.targetCount && (
                            <span className="text-[#9CA3AF] font-mono font-normal">({item.targetCount})</span>
                          )}
                        </span>

                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[#9CA3AF] shrink-0" />
                          {item.status === 'draft' ? (
                            <span className="text-[#9CA3AF] italic">ยังไม่เผยแพร่</span>
                          ) : (
                            <span className="font-mono text-[#4B5563]">
                              {item.publishDate} {item.publishTime !== '-' ? `• ${item.publishTime}` : ''}
                            </span>
                          )}
                        </span>

                        {item.author && (
                          <span className="hidden sm:inline-flex items-center gap-1.5 text-[#9CA3AF]">
                            <Building2 className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{item.author}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Pastel Status Pill + Modern Soft-Tinted Action Buttons */}
                  <div className="flex items-center justify-between lg:justify-end gap-3 shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#EAECF0] lg:pl-4 lg:border-l lg:border-[#EAECF0]">
                    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[14px] font-bold whitespace-nowrap ${pill.cls}`}>
                      <span className={`w-2 h-2 rounded-full ${pill.dot}`} />
                      <span>{pill.label}</span>
                    </span>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedId(item.id);
                          handleOpenDetailModal(item);
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#2563EB] text-[14.5px] font-bold transition-colors cursor-pointer"
                        title="ดูรายละเอียดการแจ้งเตือน"
                      >
                        <Eye className="w-3.5 h-3.5 shrink-0" />
                        <span>ดู</span>
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedId(item.id);
                          handleOpenEditModal(item);
                        }}
                        className="w-8.5 h-8.5 flex items-center justify-center rounded-lg text-[#D97706] bg-[#FFFBEB] hover:bg-[#FEF3C7] transition-colors cursor-pointer"
                        title="แก้ไขการแจ้งเตือน"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setHighlightedId(item.id);
                          setItemToDelete(item);
                        }}
                        className="w-8.5 h-8.5 flex items-center justify-center rounded-lg text-[#DC2626] bg-[#FEF2F2] hover:bg-[#FEE2E2] transition-colors cursor-pointer"
                        title="ลบการแจ้งเตือนนี้"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* =====================================================================
          5. MODAL: สร้างการแจ้งเตือนใหม่ (Responsive & Sticky Header/Footer)
          ===================================================================== */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150">
          <div
            className="bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            style={{
              width: 'min(850px, calc(100vw - 32px))',
              maxHeight: 'calc(100dvh - 32px)'
            }}
          >
            {/* Modal Header (22–24px) */}
            <div className="px-5 sm:px-6 py-3.5 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <h3 className="text-[22px] sm:text-[24px] font-bold text-slate-900">
                  สร้างการแจ้งเตือนใหม่
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body & Sticky Footer */}
            <form onSubmit={(e) => { e.preventDefault(); handleSaveAdd('published'); }} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5">
                  {/* หัวข้อการแจ้งเตือน (เต็มความกว้าง) */}
                  <div className="sm:col-span-2">
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      หัวข้อการแจ้งเตือน / ชื่อประกาศ <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="เช่น แจ้งกำหนดการอบรมหลักสูตรความปลอดภัย..."
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full h-11 px-3.5 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] transition-colors"
                    />
                  </div>

                  {/* ประเภทการแจ้งเตือน */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      ประเภทการแจ้งเตือน <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] bg-white cursor-pointer transition-colors"
                    >
                      {NOTIFICATION_CATEGORIES.filter((c) => c !== 'ทุกประเภท').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* กลุ่มผู้รับ */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      กลุ่มผู้รับเป้าหมาย <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.targetGroup}
                      onChange={(e) => setFormData({ ...formData, targetGroup: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] bg-white cursor-pointer transition-colors"
                    >
                      {TARGET_GROUPS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* รูปแบบการเผยแพร่ */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      รูปแบบการเผยแพร่ <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.publishType}
                      onChange={(e) => {
                        const val = e.target.value;
                        setFormData({
                          ...formData,
                          publishType: val,
                          status: val === 'scheduled' ? 'scheduled' : 'published'
                        });
                      }}
                      className="w-full h-11 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] bg-white cursor-pointer transition-colors"
                    >
                      <option value="immediate">เผยแพร่ทันที</option>
                      <option value="scheduled">กำหนดวันเวลาเผยแพร่</option>
                      <option value="draft">บันทึกเป็นฉบับร่าง</option>
                    </select>
                  </div>

                  {/* วันที่และเวลาเผยแพร่ */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      วันที่และเวลาเผยแพร่
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <ThaiDatePickerField
                        value={formData.publishDate}
                        onChange={(val) => setFormData({ ...formData, publishDate: val })}
                      />
                      <TimeDropdownField
                        value={formData.publishTime}
                        onChange={(val) => setFormData({ ...formData, publishTime: val })}
                      />
                    </div>
                  </div>

                  {/* รูปภาพประกอบ (URL หรือข้อความ) */}
                  <div className="sm:col-span-2">
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      รูปภาพประกอบ (URL หรือลิงก์รูปภาพ)
                    </label>
                    <div className="relative">
                      <ImageIcon className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        type="text"
                        placeholder="https://example.com/banner.jpg (สามารถเว้นว่างได้)"
                        value={formData.imageUrl}
                        onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                        className="w-full h-11 pl-10 pr-3.5 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[18px] transition-colors"
                      />
                    </div>
                  </div>

                  {/* รายละเอียดหรือเนื้อหาประกาศ (เต็มความกว้าง) */}
                  <div className="sm:col-span-2">
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      เนื้อหาประกาศ <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      placeholder="พิมพ์ข้อความประกาศ วัตถุประสงค์ คำแนะนำ หรือข้อกำหนดสำหรับบุคลากร..."
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="w-full min-h-[110px] h-[120px] resize-y px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] leading-relaxed transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Footer (Sticky Bottom, 3 ปุ่มชัดเจน) */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50/95 backdrop-blur-xs flex items-center justify-between gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-[19px] transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSaveAdd('draft')}
                    className="px-4.5 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-[19px] transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <FileEdit className="w-4.5 h-4.5 text-slate-500" />
                    <span>บันทึกฉบับร่าง</span>
                  </button>

                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[19px] shadow-xs hover:shadow transition-all cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-4.5 h-4.5" />
                    <span>เผยแพร่</span>
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          6. MODAL: แก้ไขการแจ้งเตือน
          ===================================================================== */}
      {isEditModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150">
          <div
            className="bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            style={{
              width: 'min(850px, calc(100vw - 32px))',
              maxHeight: 'calc(100dvh - 32px)'
            }}
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-3.5 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Edit3 className="w-5 h-5 text-amber-600" />
                <h3 className="text-[22px] sm:text-[24px] font-bold text-slate-900">
                  แก้ไขการแจ้งเตือน • <span className="font-mono text-blue-600">{formData.code}</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Form Body & Sticky Footer */}
            <form onSubmit={handleSaveEdit} className="flex flex-col flex-1 min-h-0 overflow-hidden">
              <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-3.5">
                  {/* หัวข้อการแจ้งเตือน */}
                  <div className="sm:col-span-2">
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      หัวข้อการแจ้งเตือน <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="w-full h-11 px-3.5 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] transition-colors"
                    />
                  </div>

                  {/* ประเภทการแจ้งเตือน */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      ประเภทการแจ้งเตือน <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] bg-white cursor-pointer transition-colors"
                    >
                      {NOTIFICATION_CATEGORIES.filter((c) => c !== 'ทุกประเภท').map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* กลุ่มผู้รับ */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      กลุ่มผู้รับเป้าหมาย <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.targetGroup}
                      onChange={(e) => setFormData({ ...formData, targetGroup: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] bg-white cursor-pointer transition-colors"
                    >
                      {TARGET_GROUPS.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* สถานะ */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      สถานะการแจ้งเตือน <span className="text-rose-500">*</span>
                    </label>
                    <select
                      value={formData.status}
                      onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                      className="w-full h-11 px-3 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] bg-white cursor-pointer font-bold text-slate-800 transition-colors"
                    >
                      <option value="published">เผยแพร่แล้ว (สีเขียว)</option>
                      <option value="scheduled">ตั้งเวลาเผยแพร่ (สีฟ้า)</option>
                      <option value="draft">ฉบับร่าง (สีเทา)</option>
                      <option value="cancelled">ยกเลิกการเผยแพร่ (สีแดง)</option>
                    </select>
                  </div>

                  {/* วันที่และเวลาเผยแพร่ */}
                  <div>
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      วันที่และเวลาเผยแพร่
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <ThaiDatePickerField
                        value={formData.publishDate}
                        onChange={(val) => setFormData({ ...formData, publishDate: val })}
                      />
                      <TimeDropdownField
                        value={formData.publishTime}
                        onChange={(val) => setFormData({ ...formData, publishTime: val })}
                      />
                    </div>
                  </div>

                  {/* รูปภาพประกอบ */}
                  <div className="sm:col-span-2">
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      รูปภาพประกอบ (URL)
                    </label>
                    <input
                      type="text"
                      placeholder="https://example.com/banner.jpg"
                      value={formData.imageUrl}
                      onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                      className="w-full h-11 px-3.5 py-2 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[18px] transition-colors"
                    />
                  </div>

                  {/* รายละเอียดหรือเนื้อหาประกาศ */}
                  <div className="sm:col-span-2">
                    <label className="block text-[18px] font-semibold text-slate-700 mb-1">
                      เนื้อหาประกาศ <span className="text-rose-500">*</span>
                    </label>
                    <textarea
                      required
                      value={formData.content}
                      onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                      className="w-full min-h-[110px] h-[120px] resize-y px-3.5 py-2.5 rounded-xl border border-slate-200 focus:border-blue-500 focus:outline-none text-[19px] leading-relaxed transition-colors"
                    />
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50/95 backdrop-blur-xs flex items-center justify-end gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsEditModalOpen(false)}
                  className="px-4.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-[19px] transition-colors cursor-pointer"
                >
                  ยกเลิก
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[19px] shadow-xs hover:shadow transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Check className="w-4.5 h-4.5" />
                  <span>บันทึกการแก้ไข</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* =====================================================================
          7. MODAL: ดูรายละเอียดการแจ้งเตือน (View Details)
          ===================================================================== */}
      {isDetailModalOpen && selectedItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150">
          <div
            className="bg-white rounded-2xl shadow-xl border border-slate-200 flex flex-col overflow-hidden animate-in zoom-in-95 duration-150"
            style={{
              width: 'min(850px, calc(100vw - 32px))',
              maxHeight: 'calc(100dvh - 32px)'
            }}
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-3.5 border-b border-slate-200 bg-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-blue-600" />
                <h3 className="text-[22px] sm:text-[24px] font-bold text-slate-900">
                  รายละเอียดการแจ้งเตือน • <span className="font-mono text-blue-600">{selectedItem.code}</span>
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="w-9 h-9 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิดหน้าต่าง"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-4 space-y-4">
              {/* Badges & Title */}
              <div className="space-y-1.5 border-b border-slate-100 pb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono font-bold text-[#2563EB] text-[15px] bg-blue-50/90 px-2.5 py-0.5 rounded-md border border-blue-200/70">
                    {selectedItem.code}
                  </span>
                  <span className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-[16px] ${CATEGORY_CONFIG[selectedItem.category]?.badgeClass || 'bg-slate-100 text-slate-700'}`}>
                    {selectedItem.category}
                  </span>
                  <span className={`inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[16px] font-bold ${STATUS_CONFIG[selectedItem.status]?.badgeClass}`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${STATUS_CONFIG[selectedItem.status]?.dotClass}`} />
                    <span>{STATUS_CONFIG[selectedItem.status]?.label}</span>
                  </span>
                </div>

                <h2 className="text-[22px] sm:text-[24px] font-bold text-slate-900 leading-snug break-words">
                  {selectedItem.title}
                </h2>
              </div>

              {/* Grid 4 Cards Info */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[18px]">
                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-0.5">
                  <span className="text-slate-500 font-medium text-[16px]">
                    กลุ่มผู้รับเป้าหมาย
                  </span>
                  <div className="font-bold text-slate-900 text-[19px]">
                    {selectedItem.targetGroup}
                  </div>
                  <div className="text-slate-500 text-[16px] font-mono">
                    จำนวนเป้าหมาย: {selectedItem.targetCount}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-0.5">
                  <span className="text-slate-500 font-medium text-[16px]">
                    กำหนดเวลาเผยแพร่
                  </span>
                  <div className="font-bold text-slate-900 text-[19px]">
                    {selectedItem.publishDate} {selectedItem.publishTime !== '-' ? `• ${selectedItem.publishTime}` : ''}
                  </div>
                  <div className="text-slate-500 text-[16px]">
                    รูปแบบ: {selectedItem.publishType === 'immediate' ? 'เผยแพร่ทันที' : selectedItem.publishType === 'scheduled' ? 'ตั้งเวลาล่วงหน้า' : 'ฉบับร่าง'}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-0.5">
                  <span className="text-slate-500 font-medium text-[16px]">
                    หน่วยงานผู้เผยแพร่
                  </span>
                  <div className="font-bold text-slate-900 text-[19px]">
                    {selectedItem.author}
                  </div>
                  <div className="text-slate-500 text-[16px]">
                    ระบบแจ้งเตือนอัตโนมัติ TBL Notification Service
                  </div>
                </div>

                <div className="p-3.5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-0.5">
                  <span className="text-slate-500 font-medium text-[16px]">
                    สถิติการเปิดอ่าน
                  </span>
                  <div className="font-bold text-slate-900 text-[19px]">
                    {selectedItem.readStats?.read || 0} / {selectedItem.readStats?.total || 0} คน ({selectedItem.readStats?.rate || '-'})
                  </div>
                  <div className="text-slate-500 text-[16px]">
                    อัปเดตสถิติแบบ Realtime
                  </div>
                </div>
              </div>

              {/* เนื้อหาการแจ้งเตือน */}
              <div className="space-y-1">
                <h4 className="text-[18px] font-bold text-slate-800">
                  เนื้อหาประกาศ
                </h4>
                <div className="p-4 rounded-xl border border-slate-200/80 bg-slate-50/40 text-slate-800 leading-relaxed text-[19px] whitespace-pre-line break-words">
                  {selectedItem.content}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-6 py-3.5 border-t border-slate-200 bg-slate-50/95 backdrop-blur-xs flex items-center justify-between shrink-0">
              <button
                type="button"
                onClick={() => {
                  setIsDetailModalOpen(false);
                  handleOpenEditModal(selectedItem);
                }}
                className="px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 font-semibold text-[18px] border border-amber-200 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <Edit3 className="w-4.5 h-4.5" />
                <span>แก้ไขการแจ้งเตือน</span>
              </button>

              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="px-5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-[18px] transition-colors cursor-pointer"
              >
                ปิด
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =====================================================================
          8. DIALOG: ยืนยันการลบการแจ้งเตือน (Delete Confirmation Dialog)
          ===================================================================== */}
      {itemToDelete && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-hidden animate-in fade-in duration-150">
          <div
            className="bg-white rounded-2xl shadow-xl border border-slate-200 p-5 sm:p-6 space-y-4 animate-in zoom-in-95 duration-150"
            style={{
              width: 'min(480px, calc(100vw - 32px))',
              maxHeight: 'calc(100dvh - 32px)'
            }}
          >
            <div className="flex items-center gap-3 text-rose-600">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center shrink-0">
                <AlertTriangle className="w-5 h-5 text-rose-600" />
              </div>
              <h3 className="text-[22px] sm:text-[24px] font-bold text-slate-900">
                ยืนยันการลบการแจ้งเตือน?
              </h3>
            </div>

            <p className="text-slate-600 text-[18px] leading-relaxed break-words">
              คุณแน่ใจหรือไม่ว่าต้องการลบการแจ้งเตือน{' '}
              <span className="font-bold text-slate-900">"{itemToDelete.title}"</span>{' '}
              (รหัส: <span className="font-mono text-blue-600">{itemToDelete.code}</span>)?
            </p>

            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-[16px]">
              ⚠️ การดำเนินการนี้จะลบประกาศออกจากการมองเห็นของผู้รับในระบบทันที
            </div>

            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setItemToDelete(null)}
                className="px-4.5 py-2 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-700 font-semibold text-[18px] transition-colors cursor-pointer"
              >
                ยกเลิก
              </button>
              <button
                type="button"
                onClick={handleConfirmDelete}
                className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-[18px] shadow-xs hover:shadow transition-all cursor-pointer flex items-center gap-1.5"
              >
                <Trash2 className="w-4.5 h-4.5" />
                <span>ยืนยันการลบ</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
