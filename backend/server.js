import http from 'node:http';
import url from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildGradesImportTemplateXlsx,
  buildSharedRegStatusTemplateXlsx
} from './excelTemplateBuilder.js';

const PORT = process.env.PORT || 5000;
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, 'data');
const SCHEDULES_FILE = path.join(DATA_DIR, 'schedules.json');
const TRAININGS_FILE = path.join(DATA_DIR, 'trainings.json');
const COURSES_FILE = path.join(DATA_DIR, 'courses.json');
const GRADES_FILE = path.join(DATA_DIR, 'grades.json');
const REGISTRATIONS_FILE = path.join(DATA_DIR, 'registrations.json');
const SYSTEM_SETTINGS_FILE = path.join(DATA_DIR, 'system_settings.json');
const UPLOADS_DIR = path.join(__dirname, 'uploads');
const PDPA_UPLOADS_DIR = path.join(UPLOADS_DIR, 'pdpa');
const IMPORT_FILES_FILE = path.join(DATA_DIR, 'import_files.json');
const LEARNING_CARD_CONFIG_FILE = path.join(DATA_DIR, 'learning_card_config.json');
const TERMS_FILE = path.join(DATA_DIR, 'terms_documents.json');
const NEWS_FILE = path.join(DATA_DIR, 'news_items.json');

const THAI_DAYS = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];
const ENG_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const THAI_MONTH_MAP = {
  'มกราคม': 0, 'ม.ค.': 0,
  'กุมภาพันธ์': 1, 'ก.พ.': 1,
  'มีนาคม': 2, 'มี.ค.': 2,
  'เมษายน': 3, 'เม.ย.': 3,
  'พฤษภาคม': 4, 'พ.ค.': 4,
  'มิถุนายน': 5, 'มิ.ย.': 5,
  'กรกฎาคม': 6, 'ก.ค.': 6,
  'สิงหาคม': 7, 'ส.ค.': 7,
  'กันยายน': 8, 'ก.ย.': 8,
  'ตุลาคม': 9, 'ต.ค.': 9,
  'พฤศจิกายน': 10, 'พ.ย.': 10,
  'ธันวาคม': 11, 'ธ.ค.': 11
};

function parseDateSafe(input) {
  if (!input) return null;
  if (input instanceof Date) {
    return isNaN(input.getTime()) ? null : new Date(input.getFullYear(), input.getMonth(), input.getDate());
  }
  const str = String(input).trim();
  if (!str) return null;

  // ISO YYYY-MM-DD (handles both AD and Buddhist Era BE > 2400 without UTC shift)
  const isoMatch = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (isoMatch) {
    let y = parseInt(isoMatch[1], 10);
    if (y > 2400) y -= 543;
    const m = parseInt(isoMatch[2], 10) - 1;
    const d = parseInt(isoMatch[3], 10);
    return new Date(y, m, d);
  }

  // DD/MM/YYYY (handles both AD and BE)
  const dmyMatch = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmyMatch) {
    const d = parseInt(dmyMatch[1], 10);
    const m = parseInt(dmyMatch[2], 10) - 1;
    let y = parseInt(dmyMatch[3], 10);
    if (y > 2400) y -= 543;
    return new Date(y, m, d);
  }

  // Thai date format e.g. "15 กุมภาพันธ์ 2569" or "15 ก.พ. 2569"
  const thaiMatch = str.match(/(\d{1,2})\s+([^\s\d]+)\s+(\d{4})/);
  if (thaiMatch) {
    const d = parseInt(thaiMatch[1], 10);
    const mName = thaiMatch[2];
    let y = parseInt(thaiMatch[3], 10);
    if (y > 2400) y -= 543;
    if (Object.prototype.hasOwnProperty.call(THAI_MONTH_MAP, mName)) {
      return new Date(y, THAI_MONTH_MAP[mName], d);
    }
  }

  const parsed = new Date(str);
  return isNaN(parsed.getTime()) ? null : new Date(parsed.getFullYear(), parsed.getMonth(), parsed.getDate());
}

function toISODateString(input) {
  const d = parseDateSafe(input);
  if (!d) return '';
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function resolveCategoryAndColor(rawCategory, rawCourseType, rawColor) {
  const cat = (rawCategory || rawCourseType || '').trim();
  if (cat === 'วิชาบังคับ' || cat.includes('บังคับ')) {
    return { category: 'วิชาบังคับ', courseType: 'วิชาบังคับ', color: 'green' };
  }
  if (cat === 'วิชาทั่วไป' || cat.includes('ทั่วไป')) {
    return { category: 'วิชาทั่วไป', courseType: 'วิชาทั่วไป', color: 'blue' };
  }
  if (rawColor === 'green') {
    return { category: 'วิชาบังคับ', courseType: 'วิชาบังคับ', color: 'green' };
  }
  if (rawColor === 'blue') {
    return { category: 'วิชาทั่วไป', courseType: 'วิชาทั่วไป', color: 'blue' };
  }
  return { category: cat || 'วิชาทั่วไป', courseType: cat || 'วิชาทั่วไป', color: cat === 'วิชาบังคับ' ? 'green' : 'blue' };
}

// Initial Schedule Data matching TBL REG Admin Workspace (Dated Feb 2569 + Preserved Legacy Records)
const DEFAULT_SCHEDULES = [
  {
    id: 'SCH-FEB-101',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-15',
    startDate: '2026-02-15',
    endDate: '2026-02-15',
    day: 'อาทิตย์',
    dayEn: 'Sunday',
    dayIndex: 0,
    timeSlot: 'early',
    code: 'TBL-101',
    name: 'ความปลอดภัย Zero Accident และการขับขี่เชิงป้องกัน',
    courseCode: 'TBL-101',
    courseName: 'ความปลอดภัย Zero Accident และการขับขี่เชิงป้องกัน',
    sec: 'Sec 01',
    type: 'วิชาบังคับ',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์',
    instructor: 'อ.ประสิทธิ์ มุ่งมั่นความปลอดภัย',
    room: 'ห้องประชุมใหญ่ ศูนย์ฝึกอบรม TBL',
    location: 'ห้องประชุมใหญ่ ศูนย์ฝึกอบรม TBL',
    time: '08:00–09:15 น.',
    startTime: '08:00',
    endTime: '09:15',
    color: 'green',
    status: 'scheduled',
    capacity: 50,
    enrolled: 48
  },
  {
    id: 'SCH-FEB-201',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-16',
    startDate: '2026-02-16',
    endDate: '2026-02-16',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    timeSlot: 'morning',
    code: 'LOG-201',
    name: 'การจัดการขนส่งและสินค้าคงคลัง',
    courseCode: 'LOG-201',
    courseName: 'การจัดการขนส่งและสินค้าคงคลัง',
    sec: 'Sec 01',
    type: 'วิชาทั่วไป',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรการจัดการซัพพลายเชน',
    instructor: 'อ. มนูญ มหาวงศ์',
    room: 'ห้อง IT-302',
    location: 'ห้อง IT-302',
    time: '11:00–12:00 น.',
    startTime: '11:00',
    endTime: '12:00',
    color: 'blue',
    status: 'scheduled',
    capacity: 45,
    enrolled: 40
  },
  {
    id: 'SCH-FEB-390',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-17',
    startDate: '2026-02-17',
    endDate: '2026-02-17',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    timeSlot: 'afternoon',
    code: 'BA-390',
    name: 'สัมมนาการบริหารและกลยุทธ์ธุรกิจ',
    courseCode: 'BA-390',
    courseName: 'สัมมนาการบริหารและกลยุทธ์ธุรกิจ',
    sec: 'Sec 01',
    type: 'วิชาทั่วไป',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรบริหารธุรกิจและเศรษฐศาสตร์',
    instructor: 'ดร. กิตติพงษ์ สิทธิชัย',
    room: 'ห้อง BA-105',
    location: 'ห้อง BA-105',
    time: '13:00–14:15 น.',
    startTime: '13:00',
    endTime: '14:15',
    color: 'blue',
    status: 'scheduled',
    capacity: 40,
    enrolled: 35
  },
  {
    id: 'SCH-FEB-202',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-18',
    startDate: '2026-02-18',
    endDate: '2026-02-18',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'morning',
    code: 'MEC-202',
    name: 'เครื่องยนต์และการบำรุงรักษารถบรรทุก',
    courseCode: 'MEC-202',
    courseName: 'เครื่องยนต์และการบำรุงรักษารถบรรทุก',
    sec: 'Sec 01',
    type: 'วิชาบังคับ',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรช่างซ่อมบำรุงยานยนต์',
    instructor: 'อ. ชนิกานต์ สุขสวัสดิ์',
    room: 'ห้อง DT-LAB 2',
    location: 'ห้อง DT-LAB 2',
    time: '09:00–11:40 น.',
    startTime: '09:00',
    endTime: '11:40',
    color: 'green',
    status: 'scheduled',
    capacity: 30,
    enrolled: 28
  },
  {
    id: 'SCH-FEB-104',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-18',
    startDate: '2026-02-18',
    endDate: '2026-02-18',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'afternoon',
    code: 'LAW-104',
    name: 'กฎหมายการขนส่งและจราจรทางบก',
    courseCode: 'LAW-104',
    courseName: 'กฎหมายการขนส่งและจราจรทางบก',
    sec: 'Sec 01',
    type: 'วิชาบังคับ',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรกฎหมายและการปฏิบัติการ',
    instructor: 'อ. มณฑิรา หิรัญโรจน์',
    room: 'ห้อง COLA 209',
    location: 'ห้อง COLA 209',
    time: '14:00–15:15 น.',
    startTime: '14:00',
    endTime: '15:15',
    color: 'green',
    status: 'scheduled',
    capacity: 60,
    enrolled: 58
  },
  {
    id: 'SCH-FEB-203',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-19',
    startDate: '2026-02-19',
    endDate: '2026-02-19',
    day: 'พฤหัส',
    dayEn: 'Thursday',
    dayIndex: 4,
    timeSlot: 'afternoon',
    code: 'DRV-203',
    name: 'การขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง',
    courseCode: 'DRV-203',
    courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุขั้นสูง',
    sec: 'Sec 01',
    type: 'วิชาบังคับ',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    program: 'หลักสูตรความปลอดภัยและโลจิสติกส์',
    instructor: 'อ. มณฑิรา หิรัญโรจน์',
    room: 'ห้อง SC-LAB 1',
    location: 'ห้อง SC-LAB 1',
    time: '12:00–13:30 น.',
    startTime: '12:00',
    endTime: '13:30',
    color: 'green',
    status: 'scheduled',
    capacity: 25,
    enrolled: 24
  },
  {
    id: 'SCH-FEB-204',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-20',
    startDate: '2026-02-20',
    endDate: '2026-02-20',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    timeSlot: 'morning',
    code: 'IT-204',
    name: 'การวิเคราะห์และออกแบบระบบงานโลจิสติกส์',
    courseCode: 'IT-204',
    courseName: 'การวิเคราะห์และออกแบบระบบงานโลจิสติกส์',
    sec: 'Sec 01',
    type: 'วิชาทั่วไป',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรเทคโนโลยีสารสนเทศ',
    instructor: 'อ. มนูญ มหาวงศ์',
    room: 'ห้อง COM-LAB 4',
    location: 'ห้อง COM-LAB 4',
    time: '09:00–10:30 น.',
    startTime: '09:00',
    endTime: '10:30',
    color: 'blue',
    status: 'scheduled',
    capacity: 50,
    enrolled: 47
  },
  {
    id: 'SCH-FEB-LAB',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-20',
    startDate: '2026-02-20',
    endDate: '2026-02-20',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    timeSlot: 'afternoon',
    code: 'MEC-LAB',
    name: 'ปฏิบัติการตรวจสภาพและบำรุงรักษารถ',
    courseCode: 'MEC-LAB',
    courseName: 'ปฏิบัติการตรวจสภาพและบำรุงรักษารถ',
    sec: 'Sec 01',
    type: 'วิชาทั่วไป',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรช่างซ่อมบำรุงยานยนต์',
    instructor: 'อ. ชนิกานต์ สุขสวัสดิ์',
    room: 'ห้อง MEC-LAB',
    location: 'ห้อง MEC-LAB',
    time: '14:00–15:30 น.',
    startTime: '14:00',
    endTime: '15:30',
    color: 'blue',
    status: 'scheduled',
    capacity: 30,
    enrolled: 26
  },
  {
    id: 'SCH-FEB-412',
    academicYear: '2569',
    semester: '1',
    date: '2026-02-21',
    startDate: '2026-02-21',
    endDate: '2026-02-21',
    day: 'เสาร์',
    dayEn: 'Saturday',
    dayIndex: 6,
    timeSlot: 'morning',
    code: 'DT-412',
    name: 'สรุปผลและประเมินผลสัมฤทธิ์การฝึกอบรม',
    courseCode: 'DT-412',
    courseName: 'สรุปผลและประเมินผลสัมฤทธิ์การฝึกอบรม',
    sec: 'Sec 01',
    type: 'วิชาทั่วไป',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    program: 'หลักสูตรพัฒนาศักยภาพบุคลากร',
    instructor: 'ดร. กิตติพงษ์ สิทธิชัย',
    room: 'ห้อง AUD-101',
    location: 'ห้อง AUD-101',
    time: '11:00–12:15 น.',
    startTime: '11:00',
    endTime: '12:15',
    color: 'blue',
    status: 'scheduled',
    capacity: 80,
    enrolled: 75
  },
  // Preserved legacy recurring records (originalCategory preserved without guessing uncertain classifications)
  {
    id: 'SCH-01',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    timeSlot: 'morning',
    code: 'DT-301',
    name: 'ทันตกรรมหัตถการพื้นฐาน',
    courseCode: 'DT-301',
    courseName: 'ทันตกรรมหัตถการพื้นฐาน',
    sec: 'Sec 1',
    category: 'วิชาบังคับ',
    courseType: 'วิชาบังคับ',
    originalCategory: 'ทันตกรรม / วิทยาศาสตร์',
    color: 'green',
    instructor: 'ดร.A123',
    room: 'ห้อง DT-LAB 2',
    location: 'ห้อง DT-LAB 2',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: true,
    slideUrl: 'DT301-Lec01-Intro.pdf',
    status: 'scheduled',
    capacity: 45,
    enrolled: 42
  },
  {
    id: 'SCH-02',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    timeSlot: 'morning',
    code: 'DT-412',
    name: 'ทันตกรรมประดิษฐ์ขั้นสูง',
    courseCode: 'DT-412',
    courseName: 'ทันตกรรมประดิษฐ์ขั้นสูง',
    sec: 'Sec 1',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    originalCategory: 'ทันตกรรม / วิทยาศาสตร์',
    color: 'blue',
    instructor: 'ดร. A256',
    room: 'ห้อง DT-LAB 1',
    location: 'ห้อง DT-LAB 1',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: false,
    status: 'scheduled',
    capacity: 40,
    enrolled: 38
  },
  {
    id: 'SCH-03',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    timeSlot: 'afternoon',
    code: 'IT-204',
    name: 'การวิเคราะห์และออกแบบระบบ',
    courseCode: 'IT-204',
    courseName: 'การวิเคราะห์และออกแบบระบบ',
    sec: 'Sec 1',
    category: 'วิชาทั่วไป',
    courseType: 'วิชาทั่วไป',
    originalCategory: 'เทคโนโลยีสารสนเทศ IT',
    color: 'blue',
    instructor: 'อ.A035',
    room: 'ห้อง IT-302',
    location: 'ห้อง IT-302',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: true,
    slideUrl: 'IT204-SystemAnalysis-Ch3.pdf',
    status: 'scheduled',
    capacity: 60,
    enrolled: 56
  },
  {
    id: 'SCH-04',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'afternoon',
    code: 'SC-101',
    name: 'เคมีทั่วไป 1',
    courseCode: 'SC-101',
    courseName: 'เคมีทั่วไป 1',
    sec: 'Sec 2',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    originalCategory: 'ทันตกรรม / วิทยาศาสตร์',
    needsCategoryReview: true,
    instructor: 'ผู้สอน A01',
    room: 'ห้อง SC-LAB 1',
    location: 'ห้อง SC-LAB 1',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: false,
    status: 'scheduled',
    capacity: 50,
    enrolled: 47
  },
  {
    id: 'SCH-05',
    day: 'พฤหัส',
    dayEn: 'Thursday',
    dayIndex: 4,
    timeSlot: 'morning',
    code: 'CP-212',
    name: 'การเขียนโปรแกรมเชิงวัตถุ',
    courseCode: 'CP-212',
    courseName: 'การเขียนโปรแกรมเชิงวัตถุ',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    originalCategory: 'เทคโนโลยีสารสนเทศ IT',
    needsCategoryReview: true,
    instructor: 'ดร.A369',
    room: 'ห้อง COM-LAB 4',
    location: 'ห้อง COM-LAB 4',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: true,
    slideUrl: 'CP212-OOP-DesignPatterns.pdf',
    status: 'scheduled',
    capacity: 50,
    enrolled: 49
  },
  {
    id: 'SCH-06',
    day: 'พฤหัส',
    dayEn: 'Thursday',
    dayIndex: 4,
    timeSlot: 'afternoon',
    code: 'BA-108',
    name: 'การจัดการธุรกิจและนวัตกรรม',
    courseCode: 'BA-108',
    courseName: 'การจัดการธุรกิจและนวัตกรรม',
    sec: 'Sec 1',
    category: 'บริหารธุรกิจ & Logistics',
    originalCategory: 'บริหารธุรกิจ & Logistics',
    needsCategoryReview: true,
    instructor: 'ดร.A265',
    room: 'ห้อง BA-105',
    location: 'ห้อง BA-105',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: false,
    status: 'scheduled',
    capacity: 70,
    enrolled: 64
  },
  {
    id: 'SCH-07',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    timeSlot: 'morning',
    code: 'CP-215',
    name: 'โครงสร้างข้อมูลและอัลกอริทึม',
    courseCode: 'CP-215',
    courseName: 'โครงสร้างข้อมูลและอัลกอริทึม',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    originalCategory: 'เทคโนโลยีสารสนเทศ IT',
    needsCategoryReview: true,
    instructor: 'ผู้สอน A02',
    room: 'ห้อง IT-401',
    location: 'ห้อง IT-401',
    time: '09:00–12:00 น.',
    startTime: '09:00',
    endTime: '12:00',
    hasSlides: true,
    slideUrl: 'CP215-DataStructures-Tree-Graph.pdf',
    status: 'scheduled',
    capacity: 55,
    enrolled: 52
  },
  {
    id: 'SCH-08',
    day: 'ศุกร์',
    dayEn: 'Friday',
    dayIndex: 5,
    timeSlot: 'afternoon',
    code: 'CP-320',
    name: 'ระบบจัดการฐานข้อมูล',
    courseCode: 'CP-320',
    courseName: 'ระบบจัดการฐานข้อมูล',
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    originalCategory: 'เทคโนโลยีสารสนเทศ IT',
    needsCategoryReview: true,
    instructor: 'อ.A025',
    room: 'ห้อง COM-LAB 2',
    location: 'ห้อง COM-LAB 2',
    time: '13:00–16:00 น.',
    startTime: '13:00',
    endTime: '16:00',
    hasSlides: false,
    status: 'cancelled',
    capacity: 55,
    enrolled: 51,
    cancelReason: 'ยกเลิกการสอน'
  }
];

function ensureDataDir() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function loadSchedulesFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(SCHEDULES_FILE)) {
      const raw = fs.readFileSync(SCHEDULES_FILE, 'utf8');
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
    fs.writeFileSync(SCHEDULES_FILE, JSON.stringify(DEFAULT_SCHEDULES, null, 2), 'utf8');
    return [...DEFAULT_SCHEDULES];
  } catch (err) {
    console.error('Failed to load schedules from disk:', err);
    return [...DEFAULT_SCHEDULES];
  }
}

function saveSchedulesToDisk(list) {
  try {
    ensureDataDir();
    fs.writeFileSync(SCHEDULES_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist schedules to disk:', err);
  }
}

let schedules = loadSchedulesFromDisk();

let exams = [
  {
    id: 'EXAM-01',
    date: '28 พ.ย. 2568',
    day: 'จันทร์',
    time: '09:00 - 12:00 น.',
    type: 'สอบกลางภาค (Midterm)',
    code: 'DT-301',
    name: 'ทันตกรรมหัตถการพื้นฐาน (Sec 1)',
    room: 'ห้องสอบ DT-HALL 1',
    seats: '42 ที่นั่ง (แถว A1-D10)',
    proctor: 'ดร.A123, อ.A012',
    status: 'ready'
  },
  {
    id: 'EXAM-02',
    date: '29 พ.ย. 2568',
    day: 'อังคาร',
    time: '13:00 - 16:00 น.',
    type: 'สอบกลางภาค (Midterm)',
    code: 'IT-204',
    name: 'การวิเคราะห์และออกแบบระบบ (Sec 1)',
    room: 'ห้องสอบ IT-302',
    seats: '56 ที่นั่ง (แถว A1-F10)',
    proctor: 'อ.A035, นพ.B041',
    status: 'ready'
  },
  {
    id: 'EXAM-03',
    date: '1 ธ.ค. 2568',
    day: 'พฤหัส',
    time: '09:00 - 12:00 น.',
    type: 'สอบปฏิบัติการ (Lab Exam)',
    code: 'CP-212',
    name: 'การเขียนโปรแกรมเชิงวัตถุ (Sec 1)',
    room: 'ห้อง COM-LAB 4',
    seats: '49 ที่นั่ง (เครื่อง 01-50)',
    proctor: 'ดร.A369, ผู้ช่วย C01',
    status: 'ready'
  },
  {
    id: 'EXAM-04',
    date: '2 ธ.ค. 2568',
    day: 'ศุกร์',
    time: '09:00 - 12:00 น.',
    type: 'สอบกลางภาค (Midterm)',
    code: 'CP-215',
    name: 'โครงสร้างข้อมูลและอัลกอริทึม (Sec 1)',
    room: 'ห้อง IT-401',
    seats: '52 ที่นั่ง (แถว A1-E11)',
    proctor: 'ผู้สอน A02, ดร.A256',
    status: 'ready'
  }
];

// Employee Certification Results Database
let employeeCertifications = [
  {
    id: 1,
    empId: 'EMP001',
    name: 'ผู้ใช้งาน1',
    initial: 'ผ',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรมาตรฐานความปลอดภัยและไอที',
    role: 'employee',
    roleLabel: 'พนักงานทั่วไป',
    status: 'passed',
    statusLabel: 'ผ่าน',
    startDate: '5 พ.ย. 2569',
    expireDate: '5 พ.ย. 2571',
    rawStartDate: '2026-11-05',
    rawExpireDate: '2028-11-05',
    remark: 'เรียนครบแล้ว',
    remarkType: 'success',
    scoreTheory: 94,
    scorePractice: 96,
    certId: 'CERT-2569-001',
    coursesCompleted: 5,
    coursesRequired: 5,
    email: 'user1@tbl.co.th',
    phone: '081-111-0001'
  },
  {
    id: 2,
    empId: 'EMP002',
    name: 'ผู้ใช้งาน2',
    initial: 'ผ2',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรมาตรฐานความปลอดภัยและไอที',
    role: 'employee',
    roleLabel: 'พนักงานทั่วไป',
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    startDate: '-',
    expireDate: '-',
    rawStartDate: null,
    rawExpireDate: null,
    remark: 'ขาดหลักสูตร',
    remarkType: 'danger',
    scoreTheory: 58,
    scorePractice: 0,
    certId: '-',
    coursesCompleted: 2,
    coursesRequired: 5,
    email: 'user2@tbl.co.th',
    phone: '081-111-0002'
  },
  {
    id: 3,
    empId: 'EMP003',
    name: 'ผู้ใช้งาน3',
    initial: 'ผ3',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรการบริหารความปลอดภัยการขนส่ง',
    role: 'driver',
    roleLabel: 'พนักงานขับรถขนส่ง',
    status: 'passed',
    statusLabel: 'ผ่าน',
    startDate: '20 เม.ย. 2569',
    expireDate: '20 เม.ย. 2571',
    rawStartDate: '2026-04-20',
    rawExpireDate: '2028-04-20',
    remark: 'เรียนครบแล้ว',
    remarkType: 'success',
    scoreTheory: 88,
    scorePractice: 92,
    certId: 'CERT-2569-042',
    coursesCompleted: 5,
    coursesRequired: 5,
    email: 'user3@tbl.co.th',
    phone: '081-111-0003'
  },
  {
    id: 4,
    empId: 'EMP004',
    name: 'ผู้ใช้งาน4',
    initial: 'ผ4',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรวิเคราะห์ข้อมูลองค์กร',
    role: 'employee',
    roleLabel: 'พนักงานทั่วไป',
    status: 'passed',
    statusLabel: 'ผ่าน',
    startDate: '9 ม.ค. 2569',
    expireDate: '9 ม.ค. 2571',
    rawStartDate: '2026-01-09',
    rawExpireDate: '2028-01-09',
    remark: 'เรียนครบแล้ว',
    remarkType: 'success',
    scoreTheory: 95,
    scorePractice: 90,
    certId: 'CERT-2569-015',
    coursesCompleted: 5,
    coursesRequired: 5,
    email: 'user4@tbl.co.th',
    phone: '081-111-0004'
  },
  {
    id: 5,
    empId: 'EMP005',
    name: 'ผู้ใช้งาน5',
    initial: 'ผ5',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรมาตรฐานความปลอดภัยและไอที',
    role: 'employee',
    roleLabel: 'พนักงานทั่วไป',
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    startDate: '-',
    expireDate: '-',
    rawStartDate: null,
    rawExpireDate: null,
    remark: 'ขาดหลักสูตร',
    remarkType: 'danger',
    scoreTheory: 45,
    scorePractice: 0,
    certId: '-',
    coursesCompleted: 1,
    coursesRequired: 5,
    email: 'user5@tbl.co.th',
    phone: '081-111-0005'
  },
  {
    id: 6,
    empId: 'EMP006',
    name: 'ผู้ใช้งาน6',
    initial: 'ผ6',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรผู้นำความปลอดภัยระดับหัวหน้างาน',
    role: 'supervisor',
    roleLabel: 'หัวหน้างาน',
    status: 'passed',
    statusLabel: 'ผ่าน',
    startDate: '8 พ.ย. 2569',
    expireDate: '8 พ.ย. 2571',
    rawStartDate: '2026-11-08',
    rawExpireDate: '2028-11-08',
    remark: 'เรียนครบแล้ว',
    remarkType: 'success',
    scoreTheory: 91,
    scorePractice: 94,
    certId: 'CERT-2569-088',
    coursesCompleted: 5,
    coursesRequired: 5,
    email: 'user6@tbl.co.th',
    phone: '081-111-0006'
  },
  {
    id: 7,
    empId: 'EMP007',
    name: 'ผู้ใช้งาน7',
    initial: 'ผ7',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรการจัดการระบบฐานข้อมูลความปลอดภัย',
    role: 'employee',
    roleLabel: 'พนักงานทั่วไป',
    status: 'passed',
    statusLabel: 'ผ่าน',
    startDate: '25 ก.พ. 2569',
    expireDate: '25 ก.พ. 2571',
    rawStartDate: '2026-02-25',
    rawExpireDate: '2028-02-25',
    remark: 'เรียนครบแล้ว',
    remarkType: 'success',
    scoreTheory: 86,
    scorePractice: 88,
    certId: 'CERT-2569-033',
    coursesCompleted: 5,
    coursesRequired: 5,
    email: 'user7@tbl.co.th',
    phone: '081-111-0007'
  },
  {
    id: 8,
    empId: 'EMP008',
    name: 'ผู้ใช้งาน8',
    initial: 'ผ8',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ • TBS',
    department: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'TBS',
    course: 'หลักสูตรมาตรฐานความปลอดภัยการขับขี่',
    role: 'driver',
    roleLabel: 'พนักงานขับรถขนส่ง',
    status: 'expiring_soon',
    statusLabel: 'ใกล้หมดอายุ',
    startDate: '5 พ.ย. 2567',
    expireDate: '5 พ.ย. 2569',
    rawStartDate: '2024-11-05',
    rawExpireDate: '2026-11-05',
    remark: 'ต้องต่ออายุ',
    remarkType: 'warning',
    scoreTheory: 80,
    scorePractice: 78,
    certId: 'CERT-2567-008',
    coursesCompleted: 5,
    coursesRequired: 5,
    email: 'user8@tbl.co.th',
    phone: '081-111-0008'
  }
];

// Employee Training Status Database
let employeeTrainings = [
  {
    id: 1,
    empId: 'EMP002',
    name: 'ผู้ใช้ระบบ1',
    initial: 'ผ1',
    dept: 'ฝ่ายเทคโนโลยีสารสนเทศ',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'การใช้งานเครื่องมือเบื้องต้น เพื่อการทำงาน',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-101',
    startDate: '5 พ.ย. 2569',
    rawStartDate: '2026-11-05',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 18,
    totalHours: 18,
    instructor: 'ดร.สมเกียรติ สิทธิการ',
    location: 'ห้องอบรม IT Lab 2',
    gradeScore: 92
  },
  {
    id: 2,
    empId: 'EMP003',
    name: 'ผู้ใช้ระบบ2',
    initial: 'ผ2',
    dept: 'ฝ่ายพัฒนาระบบข้อมูล',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'การเลือกข้อมูลในระบบ TBL สำหรับผู้ใช้งาน',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-102',
    startDate: '4 พ.ย. 2569',
    rawStartDate: '2026-11-04',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 15,
    totalHours: 15,
    instructor: 'อ.เกรียงศักดิ์ นำเจริญ',
    location: 'ห้องอบรม Online Room A',
    gradeScore: 88
  },
  {
    id: 3,
    empId: 'EMP004',
    name: 'ผู้ใช้ระบบ3',
    initial: 'ผ3',
    dept: 'ฝ่ายการเงินและพัสดุ',
    branch: 'ศูนย์กระจายสินค้าวังน้อย',
    courseName: 'การใช้โปรแกรมเบื้องต้น',
    courseBatch: 'รุ่นที่ 2/2569',
    courseCode: 'TRN-103',
    startDate: '4 พ.ย. 2569',
    rawStartDate: '2026-11-04',
    progress: 75,
    status: 'in_progress',
    statusLabel: 'กำลังอบรม',
    hoursCompleted: 12,
    totalHours: 16,
    instructor: 'อ.พรทิพย์ สถิตคุณ',
    location: 'ห้องปฏิบัติการคอมพิวเตอร์ 3',
    gradeScore: null
  },
  {
    id: 4,
    empId: 'EMP006',
    name: 'ผู้ใช้ระบบ5',
    initial: 'ผ5',
    dept: 'ฝ่ายบริหารงานบุคคล',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'การพัฒนาทักษะการบริหารจัดการ',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-104',
    startDate: '3 พ.ย. 2569',
    rawStartDate: '2026-11-03',
    progress: 100,
    status: 'evaluating',
    statusLabel: 'รอประเมิน',
    hoursCompleted: 24,
    totalHours: 24,
    instructor: 'ผศ.ดร.วิโรจน์ แสงประทีป',
    location: 'ห้องประชุมใหญ่ TBL Hall',
    gradeScore: null
  },
  {
    id: 5,
    empId: 'EMP007',
    name: 'ผู้ใช้ระบบ6',
    initial: 'ผ6',
    dept: 'ฝ่ายลูกค้าสัมพันธ์และการบริการ',
    branch: 'ศูนย์บริการบางนา',
    courseName: 'การใช้งานเครื่องมือในงานบริการ',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-105',
    startDate: '3 พ.ย. 2569',
    rawStartDate: '2026-11-03',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 20,
    totalHours: 20,
    instructor: 'อ.นภาภรณ์ ชัยชนะ',
    location: 'ห้องสัมมนา Service Center',
    gradeScore: 95
  },
  {
    id: 6,
    empId: 'EMP008',
    name: 'ผู้ใช้ระบบ7',
    initial: 'ผ7',
    dept: 'ฝ่ายวางแผนและกลยุทธ์',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'โครงการสร้างข้อมูลและวิเคราะห์ด้วยเทคโนโลยี',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-106',
    startDate: '2 พ.ย. 2569',
    rawStartDate: '2026-11-02',
    progress: 50,
    status: 'in_progress',
    statusLabel: 'กำลังอบรม',
    hoursCompleted: 10,
    totalHours: 20,
    instructor: 'ดร.ชาญชัย รัตนชัย',
    location: 'ห้อง Data Studio 1',
    gradeScore: null
  },
  {
    id: 7,
    empId: 'EMP001',
    name: 'ผู้ใช้ระบบ1',
    initial: 'ผ1',
    dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย',
    branch: 'ศูนย์ขนส่งและกระจายสินค้า',
    courseName: 'การจัดการศูนย์ข้อมูลและความปลอดภัย',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-107',
    startDate: '2 พ.ย. 2569',
    rawStartDate: '2026-11-02',
    progress: 25,
    status: 'in_progress',
    statusLabel: 'กำลังอบรม',
    hoursCompleted: 4,
    totalHours: 16,
    instructor: 'อ.ชัยรัตน์ มั่นคง',
    location: 'ห้อง Safety Training Center',
    gradeScore: null
  },
  {
    id: 8,
    empId: 'EMP005',
    name: 'ผู้ใช้ระบบ5',
    initial: 'ผ5',
    dept: 'ฝ่ายนิติการและธรรมาภิบาล',
    branch: 'สำนักงานใหญ่ TBL',
    courseName: 'ความรู้ด้านกฎหมายและจริยธรรม สำหรับพนักงาน',
    courseBatch: 'รุ่นที่ 1/2569',
    courseCode: 'TRN-108',
    startDate: '1 พ.ย. 2569',
    rawStartDate: '2026-11-01',
    progress: 100,
    status: 'completed',
    statusLabel: 'อบรมสำเร็จ',
    hoursCompleted: 12,
    totalHours: 12,
    instructor: 'ทนายสุรศักดิ์ บูรณพงศ์',
    location: 'ห้องประชุม Legal Room',
    gradeScore: 90
  }
];

function loadTrainingsFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(TRAININGS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TRAININGS_FILE, 'utf8'));
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return [...employeeTrainings];
  } catch (err) {
    console.error('Failed to load trainings from disk:', err);
    return [...employeeTrainings];
  }
}

function saveTrainingsToDisk(list) {
  try {
    ensureDataDir();
    const tmpFile = `${TRAININGS_FILE}.tmp.${Date.now()}`;
    fs.writeFileSync(tmpFile, JSON.stringify(list, null, 2), 'utf8');
    fs.renameSync(tmpFile, TRAININGS_FILE);
  } catch (err) {
    console.error('Failed to persist trainings to disk:', err);
    throw err;
  }
}

// =========================================================================
// Registration Records Database (Persisted to backend/data/registrations.json)
// =========================================================================
const DEFAULT_REGISTRATIONS_DATA = [
  {
    id: 1,
    empId: 'EMP001',
    name: 'นายสมชาย ใจดี',
    initial: 'สจ',
    avatarBg: 'from-sky-500 to-blue-600',
    avatarLight: 'bg-blue-50 text-blue-700 border-blue-200',
    dept: 'แผนกความปลอดภัยและอาชีวอนามัย',
    courseName: 'ความปลอดภัยในการทำงาน',
    courseBatch: 'หลักสูตรอบรม - รุ่น พ.ย. 2569',
    courseCode: 'SEC-101',
    regDate: '5 พ.ย. 2569',
    rawDate: '2026-11-05',
    status: 'registered',
    statusLabel: 'ลงทะเบียนแล้ว',
    type: 'อบรมภาคบังคับ',
    hours: 12,
    note: ''
  },
  {
    id: 2,
    empId: 'EMP002',
    name: 'นางสาวกนกพร วารีศรี',
    initial: 'กว',
    avatarBg: 'from-emerald-500 to-teal-600',
    avatarLight: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    dept: 'ฝ่ายพัฒนาระบบเทคโนโลยีสารสนเทศ',
    courseName: 'การวิเคราะห์ข้อมูลเบื้องต้น',
    courseBatch: 'หลักสูตรอบรม - รุ่น พ.ย. 2569',
    courseCode: 'DAT-102',
    regDate: '4 พ.ย. 2569',
    rawDate: '2026-11-04',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาเลือก',
    hours: 18,
    note: ''
  },
  {
    id: 3,
    empId: 'EMP003',
    name: 'นายเกียรติศักดิ์ พงษ์ศิริ',
    initial: 'กพ',
    avatarBg: 'from-indigo-500 to-purple-600',
    avatarLight: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    dept: 'ฝ่ายพัฒนาระบบเทคโนโลยีสารสนเทศ',
    courseName: 'การวิเคราะห์และออกแบบระบบ',
    courseBatch: 'IT-204 - กลุ่มเรียน 1',
    courseCode: 'IT-204',
    regDate: '4 พ.ย. 2569',
    rawDate: '2026-11-04',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาแกนหลัก',
    hours: 24,
    note: ''
  },
  {
    id: 4,
    empId: 'EMP004',
    name: 'นายอัครเดช รัตนวุฒิ',
    initial: 'อร',
    avatarBg: 'from-fuchsia-500 to-pink-600',
    avatarLight: 'bg-fuchsia-50 text-fuchsia-700 border-fuchsia-200',
    dept: 'ฝ่ายการเงินและพัสดุ',
    courseName: 'การคลังและการงบประมาณภาครัฐ',
    courseBatch: '002212-1 - กลุ่มเรียน 1',
    courseCode: '002212-1',
    regDate: '3 พ.ย. 2569',
    rawDate: '2026-11-03',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาเฉพาะ',
    hours: 18,
    note: ''
  },
  {
    id: 5,
    empId: 'EMP005',
    name: 'นางสาวพิมลวรรณ สุขเกษม',
    initial: 'พส',
    avatarBg: 'from-rose-500 to-red-600',
    avatarLight: 'bg-rose-50 text-rose-700 border-rose-200',
    dept: 'ฝ่ายทรัพยากรบุคคล (HR)',
    courseName: 'ความปลอดภัยในการทำงาน',
    courseBatch: 'หลักสูตรอบรม - รุ่น พ.ย. 2569',
    courseCode: 'SEC-101',
    regDate: '3 พ.ย. 2569',
    rawDate: '2026-11-03',
    status: 'registered',
    statusLabel: 'ลงทะเบียนแล้ว',
    type: 'อบรมภาคบังคับ',
    hours: 12,
    note: ''
  },
  {
    id: 6,
    empId: 'EMP007',
    name: 'นายศราวุธ สิทธิผล',
    initial: 'ศส',
    avatarBg: 'from-amber-500 to-orange-600',
    avatarLight: 'bg-amber-50 text-amber-700 border-amber-200',
    dept: 'แผนกควบคุมระบบเครือข่าย',
    courseName: 'ระบบจัดการฐานข้อมูล',
    courseBatch: 'CP-320 - กลุ่มเรียน 1',
    courseCode: 'CP-320',
    regDate: '2 พ.ย. 2569',
    rawDate: '2026-11-02',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาแกนหลัก',
    hours: 24,
    note: ''
  },
  {
    id: 7,
    empId: 'EMP008',
    name: 'นายอภิสิทธิ์ วงศ์สุวรรณ',
    initial: 'อว',
    avatarBg: 'from-amber-400 to-yellow-600',
    avatarLight: 'bg-yellow-50 text-yellow-800 border-yellow-200',
    dept: 'ฝ่ายวางแผนกลยุทธ์องค์กร',
    courseName: 'การวิเคราะห์ข้อมูลและสถิติประยุกต์เพื่องานบริหาร',
    courseBatch: '002101-2 - กลุ่มเรียน 1',
    courseCode: '002101-2',
    regDate: '2 พ.ย. 2569',
    rawDate: '2026-11-02',
    status: 'pending',
    statusLabel: 'รออนุมัติ',
    type: 'วิชาเฉพาะ',
    hours: 20,
    note: ''
  },
  {
    id: 8,
    empId: 'EMP001',
    name: 'นายสมชาย ใจดี',
    initial: 'สจ',
    avatarBg: 'from-rose-400 to-pink-600',
    avatarLight: 'bg-rose-50 text-rose-700 border-rose-200',
    dept: 'ฝ่ายปฏิบัติการและการตลาด',
    courseName: 'การจัดการธุรกิจและนวัตกรรม',
    courseBatch: 'BA-108 - กลุ่มเรียน 1',
    courseCode: 'BA-108',
    regDate: '1 พ.ย. 2569',
    rawDate: '2026-11-01',
    status: 'cancelled',
    statusLabel: 'ยกเลิก',
    type: 'วิชาเลือก',
    hours: 15,
    note: ''
  },
  {
    id: 9,
    empId: 'EMP009',
    name: 'นาย ภานุเดช วิทยากุล',
    initial: 'ภว',
    avatarBg: 'from-blue-500 to-indigo-600',
    avatarLight: 'bg-blue-50 text-blue-700 border-blue-200',
    dept: 'สายปฏิบัติการขนส่งและกระจายสินค้า',
    courseName: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
    courseBatch: '002211-3 - กลุ่มเรียน Sec 01',
    courseCode: '002211-3',
    regDate: '6 พ.ย. 2569',
    rawDate: '2026-11-06',
    status: 'registered',
    statusLabel: 'ลงทะเบียนแล้ว',
    type: 'วิชาบังคับ',
    hours: 45,
    note: ''
  },
  {
    id: 10,
    empId: 'EMP010',
    name: 'นางสาว กัญญารัตน์ สว่างจิต',
    initial: 'กส',
    avatarBg: 'from-teal-500 to-emerald-600',
    avatarLight: 'bg-teal-50 text-teal-700 border-teal-200',
    dept: 'แผนกบริหารงานคลังสินค้า DC วังน้อย',
    courseName: 'แนวคิดและทฤษฎีการบริหารท้องถิ่น',
    courseBatch: '002211-3 - กลุ่มเรียน Sec 01',
    courseCode: '002211-3',
    regDate: '5 พ.ย. 2569',
    rawDate: '2026-11-05',
    status: 'confirmed',
    statusLabel: 'ยืนยันแล้ว',
    type: 'วิชาบังคับ',
    hours: 45,
    note: ''
  }
];

function loadRegistrationsFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(REGISTRATIONS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(REGISTRATIONS_FILE, 'utf8'));
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return DEFAULT_REGISTRATIONS_DATA.map((r) => ({ ...r }));
  } catch (err) {
    console.error('Failed to load registrations from disk:', err);
    return DEFAULT_REGISTRATIONS_DATA.map((r) => ({ ...r }));
  }
}

function saveRegistrationsToDiskAtomic(list) {
  ensureDataDir();
  const tmpFile = `${REGISTRATIONS_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tmpFile, JSON.stringify(list, null, 2), 'utf8');
  fs.renameSync(tmpFile, REGISTRATIONS_FILE);
}

let employeeRegistrations = loadRegistrationsFromDisk();

// =========================================================================
// System Settings Database (Persisted to backend/data/system_settings.json)
// =========================================================================
const DEFAULT_SYSTEM_SETTINGS = {
  fontScalePercent: 100,
  fontScaleScope: 'all_system', // 'all_system' | 'admin_only'
  generalSettings: {
    systemName: 'TBL REG',
    adminEmail: 'admin@tbl.co.th',
    localeTimezone: 'ไทย / กรุงเทพฯ (UTC+7)'
  },
  regSettings: {
    isOpenRegistration: true,
    requireApproval: true,
    closeBeforeDays: '3 วัน'
  },
  notifSettings: {
    inAppNotifications: true,
    emailNotifications: true,
    reminderHours: '24 ชั่วโมง'
  },
  securitySettings: {
    twoFactorAdmin: true,
    minPasswordLength: '12 ตัวอักษร',
    idleTimeout: '30 นาที'
  },
  competencyUrl: 'app.competency.com/tbl-reg/sso',
  updatedAt: null
};

function loadSystemSettingsFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(SYSTEM_SETTINGS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(SYSTEM_SETTINGS_FILE, 'utf8'));
      if (parsed && typeof parsed === 'object') {
        return {
          ...DEFAULT_SYSTEM_SETTINGS,
          ...parsed,
          generalSettings: { ...DEFAULT_SYSTEM_SETTINGS.generalSettings, ...(parsed.generalSettings || {}) },
          regSettings: { ...DEFAULT_SYSTEM_SETTINGS.regSettings, ...(parsed.regSettings || {}) },
          notifSettings: { ...DEFAULT_SYSTEM_SETTINGS.notifSettings, ...(parsed.notifSettings || {}) },
          securitySettings: { ...DEFAULT_SYSTEM_SETTINGS.securitySettings, ...(parsed.securitySettings || {}) }
        };
      }
    }
    return { ...DEFAULT_SYSTEM_SETTINGS };
  } catch (err) {
    console.error('Failed to load system settings from disk:', err);
    return { ...DEFAULT_SYSTEM_SETTINGS };
  }
}

function saveSystemSettingsToDiskAtomic(obj) {
  ensureDataDir();
  const tmpFile = `${SYSTEM_SETTINGS_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tmpFile, JSON.stringify(obj, null, 2), 'utf8');
  fs.renameSync(tmpFile, SYSTEM_SETTINGS_FILE);
}

let systemSettings = loadSystemSettingsFromDisk();

// =========================================================================
// Uploaded Excel Files Archive (Real .xlsx in backend/uploads/ + metadata)
// =========================================================================
function ensureUploadsDir() {
  if (!fs.existsSync(UPLOADS_DIR)) {
    fs.mkdirSync(UPLOADS_DIR, { recursive: true });
  }
}

function loadImportFilesFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(IMPORT_FILES_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(IMPORT_FILES_FILE, 'utf8'));
      if (Array.isArray(parsed)) return parsed;
    }
    return [];
  } catch (err) {
    console.error('Failed to load import files history:', err);
    return [];
  }
}

function saveImportFilesToDiskAtomic(list) {
  ensureDataDir();
  const tmpFile = `${IMPORT_FILES_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tmpFile, JSON.stringify(list, null, 2), 'utf8');
  fs.renameSync(tmpFile, IMPORT_FILES_FILE);
}

let uploadedImportFiles = loadImportFilesFromDisk();

// =========================================================================
// PDPA & Terms Documents Store (Real uploaded PDF/DOCX/Images + metadata)
// =========================================================================
const DEFAULT_TERMS_DOCUMENTS = [
  {
    id: 'PDPA-2569-01',
    title: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) และข้อตกลงการใช้งานระบบ TBL REG',
    category: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
    subtitle: 'ฉบับปัจจุบัน - แสดงผลบนหน้าผู้ใช้งานและใช้ยืนยันความยินยอม PDPA ของระบบ',
    effectiveDate: '1 พ.ย. 2569',
    status: 'published',
    isCurrentActive: true,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '1 พ.ย. 2569',
    acceptedCount: 1196,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) สำหรับบุคลากร
บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด เก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคล เช่น รหัสพนักงาน ชื่อ-นามสกุล สังกัด ประวัติการเรียนรู้ และผลการประเมินสมรรถนะ เพื่อประโยชน์ในการพัฒนาสายอาชีพและการบริหารจัดการทรัพยากรบุคคลเท่านั้น ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562

2. ข้อตกลงและสิทธิ์การใช้งานบัญชีระบบ TBL REG
ผู้ใช้งานต้องเก็บรักษาชื่อบัญชีและรหัสผ่านไว้เป็นความลับ ห้ามมิให้ส่งต่อหรืออนุญาตให้บุคคลอื่นเข้าถึงระบบแทน ข้อมูลการลงทะเบียนและผลการประเมินถือเป็นข้อมูลความลับขององค์กร

3. มาตรการรักษาความมั่นคงปลอดภัยสารสนเทศ
ข้อมูลทั้งหมดได้รับการคุ้มครองตามมาตรฐานการเข้ารหัสและจำกัดสิทธิ์การเข้าถึงตามระดับบทบาท (Role-Based Access Control) และมีการบันทึกประวัติการใช้งาน (Audit Log)`
  },
  {
    id: 'PDPA-2569-02',
    title: 'ข้อตกลงการใช้งานระบบ TBL REG (ฉบับปรับปรุง)',
    category: 'ข้อตกลงการใช้งานระบบ',
    subtitle: 'ปรับปรุงเงื่อนไขการลงทะเบียนและยกเลิกหลักสูตรฝึกอบรม',
    effectiveDate: '1 ธ.ค. 2569',
    status: 'draft',
    isCurrentActive: false,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '5 พ.ย. 2569',
    acceptedCount: 0,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. บทนำและวัตถุประสงค์
ระบบสารสนเทศทะเบียนและพัฒนาบุคลากร (TBL REG) จัดทำขึ้นเพื่อสนับสนุนการเรียนรู้และการฝึกอบรมของบุคลากรภายในบริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด

2. การลงทะเบียนและการยกเลิกรายวิชา
ผู้เรียนสามารถลงทะเบียนเรียนได้ตามระยะเวลาที่เปิดรับสมัคร และสามารถขอยกเลิกรายวิชาได้ล่วงหน้าไม่น้อยกว่า 3 วันทำการก่อนเริ่มการฝึกอบรม`
  },
  {
    id: 'PDPA-2569-03',
    title: 'แนวปฏิบัติความปลอดภัยสารสนเทศและการรักษาความลับ',
    category: 'แนวปฏิบัติความปลอดภัย',
    subtitle: 'กำหนดมาตรฐานรหัสผ่านและการเข้าถึงข้อมูลภายในระบบสารสนเทศ',
    effectiveDate: '1 ส.ค. 2569',
    status: 'published',
    isCurrentActive: false,
    editedBy: 'กมลชนก สุขสวัสดิ์',
    lastEdited: '25 ก.ค. 2569',
    acceptedCount: 1180,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. มาตรฐานรหัสผ่าน
รหัสผ่านต้องมีความยาวไม่น้อยกว่า 8 ตัวอักษร ประกอบด้วยตัวอักษรพิมพ์ใหญ่ พิมพ์เล็ก และตัวเลข

2. การล็อกเอาต์ออกจากระบบ
เมื่อเสร็จสิ้นการใช้งานบนเครื่องคอมพิวเตอร์ส่วนกลาง ผู้ใช้ต้องกดออกจากระบบทันทีทุกครั้ง`
  },
  {
    id: 'PDPA-2569-04',
    title: 'เงื่อนไขการประเมินผลและการรับรองวุฒิบัตร',
    category: 'เงื่อนไขการประเมิน',
    subtitle: 'เกณฑ์การผ่านหลักสูตรและการออกใบรับรองพนักงาน (Employee Certify)',
    effectiveDate: '1 ม.ค. 2570',
    status: 'draft',
    isCurrentActive: false,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '4 พ.ย. 2569',
    acceptedCount: 0,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. เกณฑ์การประเมิน
พนักงานต้องได้คะแนนการประเมินภาคทฤษฎีไม่ต่ำกว่า 70% และผ่านการทดสอบภาคปฏิบัติ 100% สำหรับหลักสูตรด้านความปลอดภัยในการทำงาน`
  },
  {
    id: 'PDPA-2568-01',
    title: 'ข้อตกลงการใช้งานระบบ TBL REG (ฉบับก่อนหน้า)',
    category: 'ข้อตกลงการใช้งานระบบ',
    subtitle: 'ฉบับก่อนหน้า - สิ้นสุดการใช้งาน 31 ต.ค. 2569',
    effectiveDate: '1 มิ.ย. 2569',
    status: 'archived',
    isCurrentActive: false,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '31 ต.ค. 2569',
    acceptedCount: 1210,
    totalTarget: 1210,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `เอกสารฉบับนี้สิ้นสุดระยะเวลาการบังคับใช้แล้วเมื่อวันที่ 31 ตุลาคม 2569 และถูกจัดเก็บเพื่อเป็นหลักฐานอ้างอิงย้อนหลัง`
  }
];

const DEFAULT_TERMS_ACCEPTANCE_LOGS = [
  { id: 1, docId: 'PDPA-2569-01', name: 'ศิริพร วัฒนกุล', code: 'ADM001', dept: 'ฝ่ายเทคโนโลยีสารสนเทศ', date: '1 พ.ย. 2569', time: '08:30 น.', ip: '10.20.1.15', status: 'ยอมรับแล้ว' },
  { id: 2, docId: 'PDPA-2569-01', name: 'กมลชนก สุขสวัสดิ์', code: 'EMP002', dept: 'ฝ่ายทรัพยากรบุคคล', date: '1 พ.ย. 2569', time: '08:45 น.', ip: '10.20.1.22', status: 'ยอมรับแล้ว' },
  { id: 3, docId: 'PDPA-2569-01', name: 'ณัฐพล เจริญผล', code: 'EMP001', dept: 'ฝ่ายปฏิบัติการ', date: '1 พ.ย. 2569', time: '09:12 น.', ip: '10.20.2.41', status: 'ยอมรับแล้ว' },
  { id: 4, docId: 'PDPA-2569-01', name: 'ธนากร วัฒนพงษ์', code: 'EMP003', dept: 'ฝ่ายคลังสินค้าและการขนส่ง', date: '1 พ.ย. 2569', time: '09:30 น.', ip: '10.20.3.18', status: 'ยอมรับแล้ว' },
  { id: 5, docId: 'PDPA-2569-01', name: 'ปิยธิดา สุวรรณฉัตร', code: 'EMP004', dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย', date: '1 พ.ย. 2569', time: '10:05 น.', ip: '10.20.4.12', status: 'ยอมรับแล้ว' },
  { id: 6, docId: 'PDPA-2569-01', name: 'วิศรุต ปัญญาวงศ์', code: 'EMP005', dept: 'ฝ่ายปฏิบัติการ', date: '1 พ.ย. 2569', time: '10:45 น.', ip: '10.20.2.89', status: 'ยอมรับแล้ว' }
];

function ensurePdpaUploadsDir() {
  ensureUploadsDir();
  if (!fs.existsSync(PDPA_UPLOADS_DIR)) {
    fs.mkdirSync(PDPA_UPLOADS_DIR, { recursive: true });
  }
}

function getPdpaMimeType(ext = '') {
  const clean = String(ext).toLowerCase().replace(/^\./, '');
  switch (clean) {
    case 'pdf': return 'application/pdf';
    case 'png': return 'image/png';
    case 'jpg':
    case 'jpeg': return 'image/jpeg';
    case 'webp': return 'image/webp';
    case 'docx': return 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
    case 'doc': return 'application/msword';
    case 'txt': return 'text/plain; charset=utf-8';
    default: return 'application/octet-stream';
  }
}

function savePdpaBinaryFile({ docId, fileName, fileType, fileBase64 }) {
  ensurePdpaUploadsDir();
  const safeOriginal = String(fileName || 'PDPA_Document.pdf').replace(/[\\/:*?"<>|]+/g, '_').trim();
  const extMatch = safeOriginal.match(/\.([a-zA-Z0-9]+)$/);
  const fileExt = extMatch ? extMatch[1].toLowerCase() : 'pdf';
  const cleanBase64 = String(fileBase64 || '').replace(/^data:[^;]+;base64,/, '');
  const buf = Buffer.from(cleanBase64, 'base64');
  if (!buf.length) {
    throw new Error('ไฟล์เอกสารว่างเปล่าหรือไม่ถูกต้อง');
  }
  if (buf.length > 20 * 1024 * 1024) {
    throw new Error('ขนาดไฟล์เกินขีดจำกัด 20 MB');
  }
  const storedName = `${String(docId).replace(/[^a-zA-Z0-9_-]/g, '')}_${Date.now()}.${fileExt}`;
  const fullPath = path.join(PDPA_UPLOADS_DIR, storedName);
  fs.writeFileSync(fullPath, buf);
  return {
    hasFile: true,
    fileName: safeOriginal,
    storedName,
    fileType: fileType || getPdpaMimeType(fileExt),
    fileSize: buf.length,
    fileExt,
    fileUrl: `/api/terms/files/${encodeURIComponent(storedName)}`
  };
}

function deletePdpaBinaryFile(storedName) {
  if (!storedName) return;
  try {
    const fullPath = path.join(PDPA_UPLOADS_DIR, path.basename(storedName));
    if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
  } catch (err) {
    console.warn('Could not delete PDPA file:', err);
  }
}

function loadTermsStoreFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(TERMS_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TERMS_FILE, 'utf8'));
      if (parsed && Array.isArray(parsed.documents)) {
        return {
          documents: parsed.documents,
          acceptanceLogs: Array.isArray(parsed.acceptanceLogs) ? parsed.acceptanceLogs : DEFAULT_TERMS_ACCEPTANCE_LOGS
        };
      }
    }
    const initial = {
      documents: DEFAULT_TERMS_DOCUMENTS,
      acceptanceLogs: DEFAULT_TERMS_ACCEPTANCE_LOGS
    };
    saveTermsStoreToDiskAtomic(initial);
    return initial;
  } catch (err) {
    console.error('Failed to load terms documents store:', err);
    return {
      documents: DEFAULT_TERMS_DOCUMENTS,
      acceptanceLogs: DEFAULT_TERMS_ACCEPTANCE_LOGS
    };
  }
}

function saveTermsStoreToDiskAtomic(store) {
  ensureDataDir();
  const tmpFile = `${TERMS_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tmpFile, JSON.stringify(store, null, 2), 'utf8');
  fs.renameSync(tmpFile, TERMS_FILE);
}

let termsStore = loadTermsStoreFromDisk();

function archiveUploadedExcelFile({ scope, fileName, fileSize, fileBase64, rows = [], summary = {}, uploadedBy = 'ผู้ดูแลระบบ TBL' }) {
  ensureUploadsDir();
  const id = `IMP-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  const safeOriginal = String(fileName || 'TBL_REG_Import.xlsx').replace(/[\\/:*?"<>|]+/g, '_');
  const storedName = `${id}_${safeOriginal.endsWith('.xlsx') ? safeOriginal : `${safeOriginal}.xlsx`}`;
  const fullPath = path.join(UPLOADS_DIR, storedName);

  let savedBytes = Number(fileSize) || 0;
  let hasBinaryFile = false;

  if (fileBase64 && typeof fileBase64 === 'string') {
    try {
      const buf = Buffer.from(fileBase64, 'base64');
      fs.writeFileSync(fullPath, buf);
      savedBytes = buf.length;
      hasBinaryFile = true;
    } catch (err) {
      console.error('Failed to write uploaded xlsx binary:', err);
    }
  }

  const scopeLabelMap = {
    registration: 'จัดการการลงทะเบียน',
    training_status: 'จัดการสถานะการอบรม',
    grades: 'จัดการผลการเรียน'
  };

  const entry = {
    id,
    fileName: safeOriginal,
    storedName: hasBinaryFile ? storedName : null,
    hasBinaryFile,
    scope,
    scopeLabel: scopeLabelMap[scope] || scope,
    fileSize: savedBytes,
    rowCount: Array.isArray(rows) ? rows.length : 0,
    summary,
    uploadedBy,
    uploadedAt: new Date().toISOString(),
    previewRows: Array.isArray(rows) ? rows.slice(0, 500) : []
  };

  uploadedImportFiles = [entry, ...uploadedImportFiles].slice(0, 200);
  saveImportFilesToDiskAtomic(uploadedImportFiles);
  return {
    id: entry.id,
    fileName: entry.fileName,
    hasBinaryFile: entry.hasBinaryFile,
    scope: entry.scope,
    scopeLabel: entry.scopeLabel,
    fileSize: entry.fileSize,
    rowCount: entry.rowCount,
    summary: entry.summary,
    uploadedBy: entry.uploadedBy,
    uploadedAt: entry.uploadedAt
  };
}

function loadCoursesFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(COURSES_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(COURSES_FILE, 'utf8'));
      if (Array.isArray(parsed)) return parsed;
    }
    return [];
  } catch (err) {
    console.error('Failed to load courses from disk:', err);
    return [];
  }
}

function saveCoursesToDisk(list) {
  try {
    ensureDataDir();
    fs.writeFileSync(COURSES_FILE, JSON.stringify(list, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist courses to disk:', err);
  }
}

employeeTrainings = loadTrainingsFromDisk();
let customCourses = loadCoursesFromDisk();

function inferRegionalFromBranch(branch = '') {
  if (branch.includes('สำนักงานใหญ่')) return 'สำนักงานใหญ่';
  if (branch.includes('วังน้อย') || branch.includes('กระจายสินค้า') || branch.includes('บางนา')) return 'ภาคกลาง (DC วังน้อย)';
  if (branch.includes('เหนือ')) return 'ภาคเหนือ';
  if (branch.includes('อีสาน') || branch.includes('ตะวันออกเฉียงเหนือ')) return 'ภาคตะวันออกเฉียงเหนือ';
  if (branch.includes('ใต้')) return 'ภาคใต้';
  return 'สำนักงานใหญ่';
}

function buildEmployeeDirectory() {
  const empMap = new Map();

  // 1. Real employees from employeeCertifications (clean unique EMP001..EMP008)
  employeeCertifications.forEach((c) => {
    const key = String(c.empId || '').trim().toUpperCase();
    if (!key) return;
    const dept = c.department || c.dept || 'ฝ่ายปฏิบัติการ';
    const branch = c.branch || 'สำนักงานใหญ่ TBL';
    const regional = inferRegionalFromBranch(branch);
    const position = c.roleLabel || 'พนักงานทั่วไป';
    const licenseType = c.role === 'driver'
      ? 'ใบอนุญาตขับขี่ขนส่ง (ท.2 / ท.3 / ท.4)'
      : 'ใบอนุญาตการเรียนรู้มาตรฐาน TBL';
    const employmentStatus = c.status === 'failed' ? 'ระงับการใช้งาน (Suspended)' : 'กำลังปฏิบัติงาน (Active)';
    const qualificationStatus = c.status === 'failed' ? 'รอผ่านเกณฑ์มาตรฐาน' : 'Qualified (ผ่านเกณฑ์มาตรฐาน)';

    empMap.set(key, {
      empId: c.empId,
      name: c.name,
      initial: c.initial || c.name.slice(0, 2),
      dept,
      branch,
      regional,
      roleLabel: position,
      // Standardized Real Employee Schema Fields
      profile_image: '',
      full_name: c.name,
      employee_id: c.empId,
      company: 'บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL)',
      department: dept,
      position,
      license_type: licenseType,
      qualification_status: qualificationStatus,
      email: c.email || `${String(c.empId).toLowerCase()}@tbl.co.th`,
      phone: c.phone || '02-785-5555',
      employment_status: employmentStatus
    });
  });

  // 2. Enrich with department/branch/regional from employeeTrainings
  employeeTrainings.forEach((t) => {
    const key = String(t.empId || '').trim().toUpperCase();
    if (!key) return;
    const existing = empMap.get(key);
    if (existing) {
      const dept = t.dept || existing.dept;
      const branch = t.branch || existing.branch;
      const regional = t.regional || inferRegionalFromBranch(branch);
      empMap.set(key, {
        ...existing,
        dept,
        branch,
        regional,
        department: dept
      });
    } else {
      const dept = t.dept || 'ฝ่ายปฏิบัติการ';
      const branch = t.branch || 'สำนักงานใหญ่ TBL';
      const regional = t.regional || inferRegionalFromBranch(branch);
      empMap.set(key, {
        empId: t.empId,
        name: t.name,
        initial: t.initial || t.name.slice(0, 2),
        dept,
        branch,
        regional,
        roleLabel: 'พนักงานทั่วไป',
        profile_image: '',
        full_name: t.name,
        employee_id: t.empId,
        company: 'บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL)',
        department: dept,
        position: 'พนักงานทั่วไป',
        license_type: 'ใบอนุญาตการเรียนรู้มาตรฐาน TBL',
        qualification_status: 'Qualified (ผ่านเกณฑ์มาตรฐาน)',
        email: `${String(t.empId).toLowerCase()}@tbl.co.th`,
        phone: '02-785-5555',
        employment_status: 'กำลังปฏิบัติงาน (Active)'
      });
    }
  });

  // 3. Include real employee accounts from USERS_DB (exclude system admin)
  USERS_DB.forEach((u) => {
    if (u.role === 'admin') return;
    const key = String(u.employeeId || '').trim().toUpperCase();
    if (!key || empMap.has(key)) return;
    const dept = u.department || 'สายปฏิบัติการขนส่งและกระจายสินค้า';
    empMap.set(key, {
      empId: u.employeeId,
      name: u.name,
      initial: u.name.replace(/^(นาย|นางสาว|นาง)\s*/, '').slice(0, 2),
      dept,
      branch: 'สำนักงานใหญ่ TBL',
      regional: 'ภาคกลาง (DC วังน้อย)',
      roleLabel: 'พนักงานขับขี่อาวุโส (Senior Fleet Driver)',
      profile_image: '',
      full_name: u.name,
      employee_id: u.employeeId,
      company: 'บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด (TBL)',
      department: dept,
      position: 'พนักงานขับขี่อาวุโส (Senior Fleet Driver)',
      license_type: 'ใบอนุญาตขับขี่และเรียนรู้มาตรฐาน TBL (ท.2 / ท.3 / ท.4)',
      qualification_status: 'Qualified (ผ่านเกณฑ์มาตรฐาน)',
      email: u.email || 'employee@tbl.co.th',
      phone: u.phone || '02-785-5555',
      employment_status: 'กำลังปฏิบัติงาน (Active)'
    });
  });

  return Array.from(empMap.values()).sort((a, b) => a.empId.localeCompare(b.empId));
}

const LEGACY_LEARNING_CARD_FIELD_MAP = {
  photo_url: 'profile_image',
  driver_id: 'employee_id',
  employee_code: 'employee_id',
  vehicle_category: 'license_type',
  status: 'active_status',
  inactive_status: 'suspended_status'
};

function normalizeLearningCardFieldKey(rawKey, itemKey = '') {
  const key = String(rawKey || '').trim();
  if (!key) return '';
  if (key === 'status' && itemKey === 'showInactiveStatus') {
    return 'suspended_status';
  }
  return LEGACY_LEARNING_CARD_FIELD_MAP[key] || key;
}

function buildEmployeeFieldSchema() {
  const employees = buildEmployeeDirectory();
  const sampleEmp =
    employees.find((e) => e.employee_id === 'EMP-640821') || employees[0] || {};

  return [
    // Category 1: Identity (ข้อมูลระบุตัวตน)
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
      sampleValue: sampleEmp.profile_image || 'รูปถ่ายโปรไฟล์พนักงานจากระบบ'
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
      sampleValue: sampleEmp.full_name || ''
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
      sampleValue: sampleEmp.employee_id || ''
    },

    // Category 2: Affiliation & Qualification (สังกัดและคุณสมบัติ)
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
      sampleValue: sampleEmp.company || ''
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
      sampleValue: sampleEmp.regional || ''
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
      sampleValue: sampleEmp.branch || ''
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
      sampleValue: sampleEmp.department || ''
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
      sampleValue: sampleEmp.position || ''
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
      sampleValue: sampleEmp.license_type || ''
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
      sampleValue: sampleEmp.qualification_status || 'Qualified (ผ่านเกณฑ์มาตรฐาน)'
    },

    // Category 3: Contact Information (ข้อมูลติดต่อ)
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
      sampleValue: sampleEmp.email || ''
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
      sampleValue: sampleEmp.phone || ''
    },

    // Category 4: Employment Status (สถานะพนักงาน)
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
      sampleValue: sampleEmp.employment_status || 'กำลังปฏิบัติงาน (Active)'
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
}

function loadLearningCardConfigFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(LEARNING_CARD_CONFIG_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(LEARNING_CARD_CONFIG_FILE, 'utf8'));
      if (parsed && Array.isArray(parsed.categories)) {
        return parsed;
      }
    }
    return null;
  } catch (err) {
    console.error('Failed to load learning_card_config.json:', err);
    return null;
  }
}

function saveLearningCardConfigToDiskAtomic(config) {
  ensureDataDir();
  const tempPath = `${LEARNING_CARD_CONFIG_FILE}.tmp`;
  fs.writeFileSync(tempPath, JSON.stringify(config, null, 2), 'utf8');
  fs.renameSync(tempPath, LEARNING_CARD_CONFIG_FILE);
}

function validateAndNormalizeLearningCardConfig(payload = {}) {
  const masterFields = buildEmployeeFieldSchema();
  const masterByKey = new Map(masterFields.map((f) => [f.field, f]));

  if (!Array.isArray(payload.categories)) {
    return { valid: false, error: 'โครงสร้างหมวดหมู่ไม่ถูกต้อง (categories must be an array)' };
  }

  const seenFieldKeys = new Set();
  const normalizedCategories = [];

  for (const cat of payload.categories) {
    if (!cat || typeof cat !== 'object' || !cat.id) {
      return { valid: false, error: 'พบข้อมูลหมวดหมู่ไม่สมบูรณ์' };
    }
    const items = Array.isArray(cat.items) ? cat.items : [];
    const normalizedItems = [];

    for (const item of items) {
      const canonicalField = normalizeLearningCardFieldKey(item.fieldSource, item.key);
      const masterDef = masterByKey.get(canonicalField);
      if (!masterDef) {
        return {
          valid: false,
          error: `ฟิลด์ "${item.fieldSource || ''}" ไม่อยู่ในรายการฟิลด์มาตรฐานของระบบ กรุณาเลือกจากรายการที่ระบบกำหนด`
        };
      }
      if (seenFieldKeys.has(canonicalField)) {
        return {
          valid: false,
          error: `ฟิลด์ "${masterDef.labelTh} (${canonicalField})" ถูกใช้งานซ้ำบน Learning Card`
        };
      }
      seenFieldKeys.add(canonicalField);

      const titleTh = String(item.titleTh || masterDef.labelTh).trim();
      const titleEn = String(item.titleEn ?? masterDef.labelEn ?? '').trim();
      normalizedItems.push({
        key: String(item.key || `field_${canonicalField}`),
        titleTh,
        titleEn,
        title: titleEn ? `${titleTh} (${titleEn})` : titleTh,
        description: String(item.description ?? masterDef.description ?? '').trim(),
        dataType: masterDef.dataType,
        fieldSource: masterDef.field,
        icon: String(item.icon || masterDef.defaultIcon || 'Tag'),
        isDefault: Boolean(item.isDefault)
      });
    }

    normalizedCategories.push({
      id: String(cat.id),
      titleTh: String(cat.titleTh || cat.title || '').trim(),
      titleEn: String(cat.titleEn || '').trim(),
      title: String(cat.title || cat.titleTh || '').trim(),
      icon: String(cat.icon || 'Tag'),
      isDefault: Boolean(cat.isDefault),
      items: normalizedItems
    });
  }

  return {
    valid: true,
    config: {
      categories: normalizedCategories,
      cardSettings:
        payload.cardSettings && typeof payload.cardSettings === 'object'
          ? payload.cardSettings
          : {},
      isCardActive:
        typeof payload.isCardActive === 'boolean' ? payload.isCardActive : true,
      updatedAt: new Date().toISOString()
    }
  };
}

function buildCourseCatalog() {
  const courseMap = new Map();

  const upsertCourse = (code, name, extra = {}) => {
    const normCode = String(code || '').trim().toUpperCase();
    const normName = String(name || '').trim();
    if (!normCode || !normName) return;
    if (!courseMap.has(normCode)) {
      courseMap.set(normCode, {
        id: normCode,
        code: normCode,
        name: normName,
        department: extra.department || 'ฝ่ายพัฒนาบุคลากร',
        totalHours: Number(extra.totalHours) || 16,
        instructor: extra.instructor || 'วิทยากรประจำหลักสูตร TBL',
        isActive: extra.isActive !== false
      });
    }
  };

  // 1. Courses added/saved via Courses API
  customCourses.forEach((c) => upsertCourse(c.code, c.name, c));

  // 2. Real courses from employeeTrainings
  employeeTrainings.forEach((t) =>
    upsertCourse(t.courseCode, t.courseName, {
      department: t.dept,
      totalHours: t.totalHours,
      instructor: t.instructor
    })
  );

  // 3. Real courses from schedules (calendar/course schedule database)
  schedules.forEach((s) =>
    upsertCourse(s.courseCode, s.courseName, {
      department: s.category || 'ฝ่ายฝึกอบรม TBL',
      totalHours: 16,
      instructor: s.instructor
    })
  );

  // 4. Real courses from exams
  exams.forEach((ex) =>
    upsertCourse(ex.courseCode, ex.courseName, {
      department: ex.department || 'ฝ่ายฝึกอบรม TBL',
      totalHours: 12,
      instructor: ex.instructor
    })
  );

  // 5. Real courses from employeeRegistrations
  employeeRegistrations.forEach((r) =>
    upsertCourse(r.courseCode, r.courseName, {
      department: r.dept || 'ฝ่ายฝึกอบรม TBL',
      totalHours: Number(r.hours) || 12
    })
  );

  // 6. Standard TBL REG Grade/Training Courses
  const standardGradeCourses = [
    { code: 'DRV-101', name: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)', totalHours: 8, department: 'ฝ่ายปฏิบัติการขนส่ง' },
    { code: 'SAF-101', name: 'ความปลอดภัยในการทำงานและการขนส่งสินค้า', totalHours: 6, department: 'ฝ่ายความปลอดภัยและอาชีวอนามัย' },
    { code: 'LOG-101', name: 'การวิเคราะห์ข้อมูลโลจิสติกส์เบื้องต้น', totalHours: 12, department: 'ฝ่ายคลังสินค้าและโลจิสติกส์' },
    { code: 'ECO-101', name: 'การประหยัดพลังงานและการขับขี่เชิงอนุรักษ์ (Eco-Drive)', totalHours: 8, department: 'ฝ่ายควบคุมยานพาหนะ Fleet' },
    { code: 'MEC-101', name: 'การตรวจเช็กสภาพความพร้อมรถบรรทุกก่อนปฏิบัติงาน', totalHours: 4, department: 'ฝ่ายซ่อมบำรุงและวิศวกรรม' },
    { code: 'FIN-101', name: 'การคลังและการงบประมาณภาคบริการขนส่ง', totalHours: 8, department: 'ฝ่ายการเงินและบัญชีกลาง' }
  ];
  standardGradeCourses.forEach((c) => upsertCourse(c.code, c.name, c));

  return Array.from(courseMap.values()).sort((a, b) => a.code.localeCompare(b.code));
}

function formatThaiShortDate(dateObj = new Date()) {
  const shortMonths = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const d = dateObj.getDate();
  const m = shortMonths[dateObj.getMonth()];
  const y = dateObj.getFullYear() + 543;
  return `${d} ${m} ${y}`;
}

// Allowed statuses for Grades / Training Excel Import
const IMPORT_ALLOWED_STATUSES = [
  'ผ่าน',
  'ไม่ผ่าน',
  'เรียนสำเร็จ',
  'กำลังอบรม',
  'ยังไม่เรียน',
  'ไม่ผ่านเกณฑ์'
];

function normalizeImportStatus(rawStatus) {
  const s = String(rawStatus ?? '').trim();
  if (!s) return null;
  const lower = s.toLowerCase();
  if (s === 'ผ่าน' || lower === 'passed' || lower === 'pass') {
    return { status: 'passed', statusLabel: 'ผ่าน', trainingStatus: 'completed', badgeVariant: 'blue' };
  }
  if (s === 'ไม่ผ่าน' || lower === 'failed' || lower === 'fail') {
    return { status: 'failed', statusLabel: 'ไม่ผ่าน', trainingStatus: 'failed', badgeVariant: 'red' };
  }
  if (s === 'เรียนสำเร็จ' || s === 'อบรมสำเร็จ' || lower === 'completed') {
    return { status: 'passed', statusLabel: 'เรียนสำเร็จ', trainingStatus: 'completed', badgeVariant: 'blue' };
  }
  if (s === 'กำลังอบรม' || s === 'กำลังเรียน' || lower === 'in_progress' || lower === 'in progress') {
    return { status: 'in_progress', statusLabel: 'กำลังอบรม', trainingStatus: 'in_progress', badgeVariant: 'amber' };
  }
  if (s === 'ยังไม่เรียน' || s === 'ยังไม่เริ่มเรียน' || lower === 'not_started' || lower === 'not started') {
    return { status: 'not_started', statusLabel: 'ยังไม่เรียน', trainingStatus: 'not_started', badgeVariant: 'slate' };
  }
  if (s === 'ไม่ผ่านเกณฑ์') {
    return { status: 'failed', statusLabel: 'ไม่ผ่านเกณฑ์', trainingStatus: 'failed', badgeVariant: 'red' };
  }
  return null;
}

function parseStrictImportDate(input) {
  if (input === null || input === undefined || input === '') return null;

  // Excel serial number (e.g., 46350)
  if (typeof input === 'number') {
    if (!Number.isFinite(input) || input < 20000 || input > 75000) return null;
    const ms = Math.round((input - 25569) * 86400 * 1000);
    const d = new Date(ms);
    if (isNaN(d.getTime())) return null;
    const y = d.getUTCFullYear();
    const m = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    return {
      iso: `${y}-${String(m).padStart(2, '0')}-${String(day).padStart(2, '0')}`,
      thai: formatThaiShortDate(new Date(y, m - 1, day))
    };
  }

  const str = String(input).trim();
  if (!str) return null;

  const verifyCalendarDate = (y, m, d) => {
    if (y < 1990 || y > 2100 || m < 1 || m > 12 || d < 1 || d > 31) return null;
    const dt = new Date(y, m - 1, d);
    if (dt.getFullYear() !== y || dt.getMonth() !== m - 1 || dt.getDate() !== d) return null;
    return {
      iso: `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`,
      thai: formatThaiShortDate(dt)
    };
  };

  // YYYY-MM-DD or YYYY/MM/DD (AD or BE)
  const isoMatch = str.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})$/);
  if (isoMatch) {
    let y = parseInt(isoMatch[1], 10);
    if (y > 2400) y -= 543;
    return verifyCalendarDate(y, parseInt(isoMatch[2], 10), parseInt(isoMatch[3], 10));
  }

  // DD/MM/YYYY or DD-MM-YYYY (AD or BE)
  const dmyMatch = str.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (dmyMatch) {
    let y = parseInt(dmyMatch[3], 10);
    if (y > 2400) y -= 543;
    return verifyCalendarDate(y, parseInt(dmyMatch[2], 10), parseInt(dmyMatch[1], 10));
  }

  // Thai date format e.g. "5 พ.ย. 2569"
  const thaiMatch = str.match(/^(\d{1,2})\s+([^\s\d]+)\s+(\d{4})$/);
  if (thaiMatch) {
    const d = parseInt(thaiMatch[1], 10);
    const mName = thaiMatch[2];
    let y = parseInt(thaiMatch[3], 10);
    if (y > 2400) y -= 543;
    if (Object.prototype.hasOwnProperty.call(THAI_MONTH_MAP, mName)) {
      return verifyCalendarDate(y, THAI_MONTH_MAP[mName] + 1, d);
    }
  }

  return null;
}

function parseStrictScore(val) {
  if (val === null || val === undefined || String(val).trim() === '') {
    return { valid: false, reason: 'missing' };
  }
  const num = Number(val);
  if (!Number.isFinite(num)) return { valid: false, reason: 'nan' };
  if (num < 0 || num > 100) return { valid: false, reason: 'range' };
  return { valid: true, value: Math.round(num * 100) / 100 };
}

// Employee Exam Grades Database (Persisted atomically to backend/data/grades.json)
const DEFAULT_GRADES = [
  {
    id: 1,
    empId: 'EMP002',
    name: 'นางสาวกนกพร วารีศรี',
    initial: 'กว',
    dept: 'ฝ่ายการเงินและบัญชีกลาง',
    regional: 'สำนักงานใหญ่',
    courseCode: 'LOG-101',
    courseName: 'การวิเคราะห์ข้อมูลโลจิสติกส์เบื้องต้น',
    courseDetail: 'LOG-101 • คะแนนเต็ม 100',
    preTest: 55,
    postTest: 88,
    diff: 33,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '2026-11-03',
    postTestDate: '2026-11-05',
    testDate: '5 พ.ย. 2569',
    rawTestDate: '2026-11-05',
    trainingHours: 12,
    note: 'ผลคะแนนพัฒนาโดดเด่นมาก',
    badgeVariant: 'blue'
  },
  {
    id: 2,
    empId: 'EMP001',
    name: 'นายสมชาย ใจดี',
    initial: 'สจ',
    dept: 'ฝ่ายปฏิบัติการขนส่ง',
    regional: 'ภาคกลาง (DC วังน้อย)',
    courseCode: 'SAF-101',
    courseName: 'ความปลอดภัยในการทำงานและการขนส่งสินค้า',
    courseDetail: 'SAF-101 • คะแนนเต็ม 100',
    preTest: 60,
    postTest: 92,
    diff: 32,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '2026-11-02',
    postTestDate: '2026-11-04',
    testDate: '4 พ.ย. 2569',
    rawTestDate: '2026-11-04',
    trainingHours: 8,
    note: 'ผ่านเกณฑ์มาตรฐานความปลอดภัยสูงสุด',
    badgeVariant: 'blue'
  },
  {
    id: 3,
    empId: 'EMP003',
    name: 'นายเกียรติศักดิ์ พงษ์ศิริ',
    initial: 'กพ',
    dept: 'ฝ่ายคลังสินค้าและโลจิสติกส์',
    regional: 'ภาคกลาง (DC วังน้อย)',
    courseCode: 'DRV-101',
    courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
    courseDetail: 'DRV-101 • หลักสูตรภาคบังคับ TBL',
    preTest: 68,
    postTest: 90,
    diff: 22,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '2026-11-01',
    postTestDate: '2026-11-04',
    testDate: '4 พ.ย. 2569',
    rawTestDate: '2026-11-04',
    trainingHours: 8,
    note: 'ทักษะภาคปฏิบัติผ่านเกณฑ์ยอดเยี่ยม',
    badgeVariant: 'blue'
  },
  {
    id: 4,
    empId: 'EMP004',
    name: 'นายอัครเดช รัตนวุฒิ',
    initial: 'อร',
    dept: 'ฝ่ายพัฒนาเทคโนโลยีสารสนเทศ IT',
    regional: 'สำนักงานใหญ่',
    courseCode: 'FIN-101',
    courseName: 'การคลังและการงบประมาณภาคบริการขนส่ง',
    courseDetail: 'FIN-101 • หลักสูตรบัญชีการเงิน',
    preTest: 42,
    postTest: 65,
    diff: 23,
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    preTestDate: '2026-11-01',
    postTestDate: '2026-11-03',
    testDate: '3 พ.ย. 2569',
    rawTestDate: '2026-11-03',
    trainingHours: 8,
    note: 'รอสอบแก้ตัวรอบถัดไป',
    badgeVariant: 'red'
  },
  {
    id: 5,
    empId: 'EMP005',
    name: 'นางสาวพิมลวรรณ สุขเกษม',
    initial: 'พส',
    dept: 'ฝ่ายทรัพยากรบุคคล HR',
    regional: 'สำนักงานใหญ่',
    courseCode: 'SAF-101',
    courseName: 'ความปลอดภัยในการทำงานและการขนส่งสินค้า',
    courseDetail: 'SAF-101 • คะแนนเต็ม 100',
    preTest: 72,
    postTest: 96,
    diff: 24,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '2026-11-01',
    postTestDate: '2026-11-03',
    testDate: '3 พ.ย. 2569',
    rawTestDate: '2026-11-03',
    trainingHours: 6,
    note: 'คะแนนทดสอบระดับดีเลิศ',
    badgeVariant: 'blue'
  },
  {
    id: 6,
    empId: 'EMP006',
    name: 'นายธนกฤต ชัยมงคล',
    initial: 'ธช',
    dept: 'ฝ่ายซ่อมบำรุงและวิศวกรรม',
    regional: 'ภาคเหนือ',
    courseCode: 'MEC-101',
    courseName: 'การตรวจเช็กสภาพความพร้อมรถบรรทุกก่อนปฏิบัติงาน',
    courseDetail: 'MEC-101 • การซ่อมบำรุงระดับพื้นฐาน',
    preTest: 64,
    postTest: 86,
    diff: 22,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '2026-10-30',
    postTestDate: '2026-11-02',
    testDate: '2 พ.ย. 2569',
    rawTestDate: '2026-11-02',
    trainingHours: 6,
    note: 'มีความเข้าใจเรื่องระบบไฮดรอลิกและเบรกดี',
    badgeVariant: 'blue'
  },
  {
    id: 7,
    empId: 'EMP007',
    name: 'นายศราวุธ สิทธิผล',
    initial: 'ศส',
    dept: 'ฝ่ายควบคุมยานพาหนะ Fleet',
    regional: 'ภาคตะวันออกเฉียงเหนือ',
    courseCode: 'ECO-101',
    courseName: 'การประหยัดพลังงานและการขับขี่เชิงอนุรักษ์ (Eco-Drive)',
    courseDetail: 'ECO-101 • หลักสูตรประหยัดน้ำมัน',
    preTest: 48,
    postTest: 62,
    diff: 14,
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    preTestDate: '2026-10-30',
    postTestDate: '2026-11-02',
    testDate: '2 พ.ย. 2569',
    rawTestDate: '2026-11-02',
    trainingHours: 8,
    note: 'คะแนน Post-Test ไม่ถึงเกณฑ์ 70',
    badgeVariant: 'red'
  },
  {
    id: 8,
    empId: 'EMP008',
    name: 'นายอภิสิทธิ์ วงศ์สุวรรณ',
    initial: 'อว',
    dept: 'ฝ่ายปฏิบัติการขนส่ง',
    regional: 'ภาคใต้',
    courseCode: 'DRV-101',
    courseName: 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
    courseDetail: 'DRV-101 • หลักสูตรภาคบังคับ TBL',
    preTest: 56,
    postTest: 80,
    diff: 24,
    status: 'passed',
    statusLabel: 'ผ่าน',
    preTestDate: '2026-10-28',
    postTestDate: '2026-10-30',
    testDate: '30 ต.ค. 2569',
    rawTestDate: '2026-10-30',
    trainingHours: 8,
    note: 'ผ่านเกณฑ์มาตรฐาน',
    badgeVariant: 'blue'
  }
];

function loadGradesFromDisk() {
  try {
    ensureDataDir();
    if (fs.existsSync(GRADES_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(GRADES_FILE, 'utf8'));
      if (Array.isArray(parsed) && parsed.length > 0) return parsed;
    }
    return [...DEFAULT_GRADES];
  } catch (err) {
    console.error('Failed to load grades from disk:', err);
    return [...DEFAULT_GRADES];
  }
}

function saveGradesToDiskAtomic(list) {
  ensureDataDir();
  const tmpFile = `${GRADES_FILE}.tmp.${Date.now()}`;
  fs.writeFileSync(tmpFile, JSON.stringify(list, null, 2), 'utf8');
  fs.renameSync(tmpFile, GRADES_FILE);
}

let employeeGrades = loadGradesFromDisk();

// Enrich employee names from DEFAULT_GRADES so EMP001..EMP008 display authentic names
const GRADE_EMP_META = new Map(
  DEFAULT_GRADES.map((g) => [
    g.empId.toUpperCase(),
    { name: g.name, initial: g.initial, dept: g.dept, regional: g.regional }
  ])
);

function getUnifiedEmployeeDirectory() {
  const dir = buildEmployeeDirectory();
  const map = new Map();
  dir.forEach((emp) => {
    const key = String(emp.empId || '').toUpperCase();
    const meta = GRADE_EMP_META.get(key);
    if (!meta) {
      map.set(key, emp);
      return;
    }
    const isPlaceholderName = /^ผู้ใช้งาน\d+$|^ผู้ใช้ระบบ\d+$/.test(String(emp.name || '').trim());
    map.set(key, {
      ...emp,
      name: isPlaceholderName ? meta.name : emp.name,
      full_name: isPlaceholderName ? meta.name : emp.full_name,
      initial: isPlaceholderName ? meta.initial : emp.initial,
      dept: emp.dept || meta.dept,
      regional: emp.regional || meta.regional
    });
  });

  // Also include employees from employeeRegistrations (e.g., EMP009, EMP010)
  employeeRegistrations.forEach((reg) => {
    const key = String(reg.empId || '').trim().toUpperCase();
    if (!key || map.has(key)) return;
    map.set(key, {
      empId: reg.empId,
      name: reg.name,
      full_name: reg.name,
      initial: reg.initial || reg.name.replace(/^(นาย|นางสาว|นาง)\s*/, '').slice(0, 2),
      dept: reg.dept || 'ฝ่ายปฏิบัติการ',
      branch: 'สำนักงานใหญ่ TBL',
      regional: inferRegionalFromBranch(reg.dept || 'สำนักงานใหญ่ TBL')
    });
  });

  return Array.from(map.values()).sort((a, b) => String(a.empId).localeCompare(String(b.empId)));
}

function analyzeGradesImportRows(rawRows = []) {
  const employees = getUnifiedEmployeeDirectory();
  const courses = buildCourseCatalog();
  const empById = new Map(employees.map((e) => [String(e.empId).toUpperCase(), e]));
  const courseByCode = new Map(courses.map((c) => [String(c.code).toUpperCase(), c]));
  const courseByName = new Map(courses.map((c) => [String(c.name).trim().toLowerCase(), c]));

  const existingByKey = new Map();
  employeeGrades.forEach((g) => {
    const eKey = String(g.empId || '').trim().toUpperCase();
    const cCode = String(g.courseCode || '').trim().toUpperCase();
    if (eKey && cCode) {
      existingByKey.set(`${eKey}::${cCode}`, g);
    }
  });

  const seenInFile = new Map();
  const analyzed = [];

  rawRows.forEach((row, idx) => {
    const excelRowNum = Number(row.rowNum) || idx + 2;
    const rawEmpId = String(row.empId ?? '').trim();
    const rawCourseCode = String(row.courseCode ?? '').trim();
    const rawCourseName = String(row.courseName ?? '').trim();
    const rawStatus = String(row.status ?? row.statusLabel ?? '').trim();
    const rawTestDate = row.testDate ?? row.postTestDate ?? '';
    const rawHours = row.trainingHours;
    const rawNote = String(row.note ?? '').trim();

    const errors = [];

    // 1. Required fields check
    if (!rawEmpId) {
      errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุรหัสพนักงาน');
    }
    if (!rawCourseCode) {
      errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุรหัสหลักสูตร');
    }

    // 2. Employee DB validation
    const empMatch = rawEmpId ? empById.get(rawEmpId.toUpperCase()) : null;
    if (rawEmpId && !empMatch) {
      errors.push(`ไม่พบรหัสพนักงาน "${rawEmpId}" ในฐานข้อมูลระบบ`);
    }

    // 3. Course DB validation
    let courseMatch = rawCourseCode ? courseByCode.get(rawCourseCode.toUpperCase()) : null;
    if (!courseMatch && rawCourseCode) {
      errors.push(`ไม่พบรหัสหลักสูตร "${rawCourseCode}" ในฐานข้อมูลระบบ`);
    } else if (!courseMatch && rawCourseName) {
      courseMatch = courseByName.get(rawCourseName.toLowerCase()) || null;
    }

    // 4. Score validation (0 - 100)
    const preParsed = parseStrictScore(row.preTest);
    if (!preParsed.valid) {
      if (preParsed.reason === 'missing') {
        errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุคะแนน Pre-Test');
      } else if (preParsed.reason === 'range') {
        errors.push(`คะแนน Pre-Test (${row.preTest}) ไม่อยู่ในช่วง 0–100`);
      } else {
        errors.push(`คะแนน Pre-Test (${row.preTest}) ต้องเป็นตัวเลข 0–100`);
      }
    }

    const postParsed = parseStrictScore(row.postTest);
    if (!postParsed.valid) {
      if (postParsed.reason === 'missing') {
        errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุคะแนน Post-Test');
      } else if (postParsed.reason === 'range') {
        errors.push(`คะแนน Post-Test (${row.postTest}) ไม่อยู่ในช่วง 0–100`);
      } else {
        errors.push(`คะแนน Post-Test (${row.postTest}) ต้องเป็นตัวเลข 0–100`);
      }
    }

    // 5. Status validation
    const statusNorm = normalizeImportStatus(rawStatus);
    if (!rawStatus) {
      errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุสถานะ');
    } else if (!statusNorm) {
      errors.push(
        `สถานะ "${rawStatus}" ไม่ถูกต้อง (รองรับเฉพาะ: ${IMPORT_ALLOWED_STATUSES.join(', ')})`
      );
    }

    // 6. Date validation
    const dateParsed = parseStrictImportDate(rawTestDate);
    if (rawTestDate === '' || rawTestDate === null || rawTestDate === undefined) {
      errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุวันที่สอบ');
    } else if (!dateParsed) {
      errors.push(`รูปแบบวันที่ "${rawTestDate}" ไม่ถูกต้อง (ใช้รูปแบบ YYYY-MM-DD เช่น 2026-11-24)`);
    }

    // 7. Training hours optional numeric validation
    let parsedHours = courseMatch ? Number(courseMatch.totalHours) || 8 : 8;
    if (rawHours !== '' && rawHours !== null && rawHours !== undefined) {
      const hNum = Number(rawHours);
      if (!Number.isFinite(hNum) || hNum <= 0 || hNum > 500) {
        errors.push(`ชั่วโมงเรียน (${rawHours}) ไม่ถูกต้อง ต้องเป็นตัวเลขมากกว่า 0`);
      } else {
        parsedHours = hNum;
      }
    }

    // 8. Duplicate key inside uploaded Excel file
    const compositeKey =
      empMatch && courseMatch
        ? `${empMatch.empId.toUpperCase()}::${courseMatch.code.toUpperCase()}`
        : rawEmpId && rawCourseCode
        ? `${rawEmpId.toUpperCase()}::${rawCourseCode.toUpperCase()}`
        : '';

    if (compositeKey) {
      if (seenInFile.has(compositeKey)) {
        errors.push(
          `รายการซ้ำในไฟล์ Excel: รหัสพนักงาน ${rawEmpId.toUpperCase()} + รหัสหลักสูตร ${rawCourseCode.toUpperCase()} ซ้ำกับแถวที่ ${seenInFile.get(compositeKey)}`
        );
      } else {
        seenInFile.set(compositeKey, excelRowNum);
      }
    }

    // 9. Classify into create / update / unchanged / error
    let action = 'error';
    let changes = [];
    let existingRecord = null;

    if (errors.length === 0 && empMatch && courseMatch && statusNorm && dateParsed) {
      existingRecord = existingByKey.get(compositeKey) || null;
      if (!existingRecord) {
        action = 'create';
      } else {
        const existingIso =
          existingRecord.rawTestDate ||
          (parseStrictImportDate(existingRecord.postTestDate || existingRecord.testDate)?.iso || '');
        const existingNote = String(existingRecord.note || '').trim();
        const existingHours = Number(existingRecord.trainingHours) || 8;

        if (Number(existingRecord.preTest) !== preParsed.value) {
          changes.push({ field: 'preTest', label: 'คะแนน Pre-Test', before: existingRecord.preTest, after: preParsed.value });
        }
        if (Number(existingRecord.postTest) !== postParsed.value) {
          changes.push({ field: 'postTest', label: 'คะแนน Post-Test', before: existingRecord.postTest, after: postParsed.value });
        }
        if (existingRecord.statusLabel !== statusNorm.statusLabel || existingRecord.status !== statusNorm.status) {
          changes.push({ field: 'statusLabel', label: 'สถานะ', before: existingRecord.statusLabel, after: statusNorm.statusLabel });
        }
        if (existingIso !== dateParsed.iso) {
          changes.push({ field: 'testDate', label: 'วันที่สอบ', before: existingRecord.testDate || existingIso, after: dateParsed.thai });
        }
        if (existingHours !== parsedHours) {
          changes.push({ field: 'trainingHours', label: 'ชั่วโมงเรียน', before: existingHours, after: parsedHours });
        }
        if (existingNote !== rawNote && rawNote !== '') {
          changes.push({ field: 'note', label: 'หมายเหตุ', before: existingNote || '-', after: rawNote });
        }

        action = changes.length > 0 ? 'update' : 'unchanged';
      }
    }

    analyzed.push({
      rowNum: excelRowNum,
      action,
      errors,
      changes,
      existingId: existingRecord ? existingRecord.id : null,
      existingSnapshot: existingRecord
        ? {
            preTest: existingRecord.preTest,
            postTest: existingRecord.postTest,
            statusLabel: existingRecord.statusLabel,
            testDate: existingRecord.testDate,
            trainingHours: existingRecord.trainingHours,
            note: existingRecord.note || ''
          }
        : null,
      normalized: {
        empId: empMatch ? empMatch.empId : rawEmpId,
        name: empMatch ? empMatch.name : String(row.name || '').trim() || '-',
        initial: empMatch ? empMatch.initial : (String(row.name || '').trim().slice(0, 2) || 'พน'),
        dept: empMatch ? empMatch.dept : String(row.dept || '').trim() || '-',
        regional: empMatch ? empMatch.regional : String(row.regional || '').trim() || 'สำนักงานใหญ่',
        courseCode: courseMatch ? courseMatch.code : rawCourseCode,
        courseName: courseMatch ? courseMatch.name : rawCourseName || '-',
        courseDetail: courseMatch
          ? `${courseMatch.code} • คะแนนเต็ม 100`
          : 'หลักสูตรอบรม • คะแนนเต็ม 100',
        preTest: preParsed.valid ? preParsed.value : row.preTest,
        postTest: postParsed.valid ? postParsed.value : row.postTest,
        diff: preParsed.valid && postParsed.valid ? postParsed.value - preParsed.value : 0,
        status: statusNorm ? statusNorm.status : 'invalid',
        statusLabel: statusNorm ? statusNorm.statusLabel : rawStatus || '-',
        badgeVariant: statusNorm ? statusNorm.badgeVariant : 'red',
        preTestDate: dateParsed ? dateParsed.iso : String(rawTestDate || ''),
        postTestDate: dateParsed ? dateParsed.iso : String(rawTestDate || ''),
        rawTestDate: dateParsed ? dateParsed.iso : String(rawTestDate || ''),
        testDate: dateParsed ? dateParsed.thai : String(rawTestDate || '-'),
        trainingHours: parsedHours,
        note: rawNote
      }
    });
  });

  const createCount = analyzed.filter((r) => r.action === 'create').length;
  const updateCount = analyzed.filter((r) => r.action === 'update').length;
  const unchangedCount = analyzed.filter((r) => r.action === 'unchanged').length;
  const errorCount = analyzed.filter((r) => r.action === 'error').length;

  return {
    summary: {
      totalRows: analyzed.length,
      createCount,
      updateCount,
      unchangedCount,
      errorCount
    },
    canCommit: errorCount === 0 && createCount + updateCount > 0,
    rows: analyzed
  };
}

// =========================================================================
// Shared Registration & Training Status Excel Import Engine
// Single Shared Template: TBL_REG_Shared_Registration_Status_Template.xlsx
// Scopes: 'registration' (หน้าจัดการการลงทะเบียน) | 'training_status' (หน้าจัดการสถานะการอบรม)
// =========================================================================
const SHARED_REG_ALLOWED_STATUSES = ['ลงทะเบียน', 'ไม่ลงทะเบียน'];
const SHARED_LEARNING_ALLOWED_STATUSES = ['กำลังเรียน', 'ยังไม่เรียน', 'เรียนเสร็จ'];

function normalizeSharedRegistrationStatus(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  if (s === 'ลงทะเบียน') {
    return { status: 'registered', statusLabel: 'ลงทะเบียน', canonical: 'ลงทะเบียน' };
  }
  if (s === 'ไม่ลงทะเบียน') {
    return { status: 'unregistered', statusLabel: 'ไม่ลงทะเบียน', canonical: 'ไม่ลงทะเบียน' };
  }
  return null;
}

function normalizeSharedLearningStatus(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  if (s === 'กำลังเรียน') {
    return { status: 'in_progress', statusLabel: 'กำลังเรียน', canonical: 'กำลังเรียน', defaultProgress: 50 };
  }
  if (s === 'ยังไม่เรียน') {
    return { status: 'not_started', statusLabel: 'ยังไม่เรียน', canonical: 'ยังไม่เรียน', defaultProgress: 0 };
  }
  if (s === 'เรียนเสร็จ') {
    return { status: 'completed', statusLabel: 'เรียนเสร็จ', canonical: 'เรียนเสร็จ', defaultProgress: 100 };
  }
  return null;
}

function getRegistrationCanonicalLabel(existing) {
  if (!existing) return '';
  if (existing.status === 'unregistered' || existing.status === 'cancelled') return 'ไม่ลงทะเบียน';
  return 'ลงทะเบียน';
}

function getTrainingCanonicalLabel(existing) {
  if (!existing) return '';
  if (existing.status === 'completed') return 'เรียนเสร็จ';
  if (existing.status === 'not_started') return 'ยังไม่เรียน';
  if (existing.status === 'in_progress') return 'กำลังเรียน';
  return existing.statusLabel || existing.status || '';
}

function analyzeSharedRegStatusRows(scope, rawRows = []) {
  const isRegScope = scope === 'registration';
  const isTrainingScope = scope === 'training_status';
  if (!isRegScope && !isTrainingScope) {
    throw new Error('Invalid import scope (must be "registration" or "training_status")');
  }

  const employees = getUnifiedEmployeeDirectory();
  const courses = buildCourseCatalog();
  const empById = new Map(employees.map((e) => [String(e.empId).toUpperCase(), e]));
  const courseByCode = new Map(courses.map((c) => [String(c.code).toUpperCase(), c]));

  // Match against ONLY the target scope's dataset using composite key (empId + courseCode)
  const existingByKey = new Map();
  if (isRegScope) {
    employeeRegistrations.forEach((r) => {
      const eKey = String(r.empId || '').trim().toUpperCase();
      const cCode = String(r.courseCode || '').trim().toUpperCase();
      if (eKey && cCode) existingByKey.set(`${eKey}::${cCode}`, r);
    });
  } else {
    employeeTrainings.forEach((t) => {
      const eKey = String(t.empId || '').trim().toUpperCase();
      const cCode = String(t.courseCode || '').trim().toUpperCase();
      if (eKey && cCode) existingByKey.set(`${eKey}::${cCode}`, t);
    });
  }

  const seenInFile = new Map();
  const analyzed = [];

  rawRows.forEach((row, idx) => {
    const excelRowNum = Number(row.rowNum) || idx + 2;
    const rawSeq = row.seq ?? '';
    const rawEmpId = String(row.empId ?? '').trim();
    const rawEmpName = String(row.employeeName ?? row.name ?? '').trim();
    const rawCourseCode = String(row.courseCode ?? '').trim();
    const rawCourseName = String(row.courseName ?? '').trim();
    const rawRegStatus = String(row.registrationStatus ?? '').trim();
    const rawLearningStatus = String(row.learningStatus ?? '').trim();
    const rawRegDate = row.registrationDate ?? '';
    const rawCompletedDate = row.completedDate ?? '';
    const rawExpiryDate = row.expiryDate ?? '';
    const rawNote = String(row.note ?? '').trim();

    const errors = [];

    // 1. Common composite key validation: รหัสพนักงาน + รหัสหลักสูตร
    if (!rawEmpId) {
      errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุรหัสพนักงาน');
    }
    if (!rawCourseCode) {
      errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุรหัสหลักสูตร');
    }

    const empMatch = rawEmpId ? empById.get(rawEmpId.toUpperCase()) : null;
    if (rawEmpId && !empMatch) {
      errors.push(`ไม่พบรหัสพนักงาน "${rawEmpId}" ในฐานข้อมูลระบบ`);
    }

    const courseMatch = rawCourseCode ? courseByCode.get(rawCourseCode.toUpperCase()) : null;
    if (rawCourseCode && !courseMatch) {
      errors.push(`ไม่พบรหัสหลักสูตร "${rawCourseCode}" ในฐานข้อมูลหลักสูตร`);
    }

    // 2. Duplicate composite key check within the same Excel file
    const compositeKey =
      rawEmpId && rawCourseCode ? `${rawEmpId.toUpperCase()}::${rawCourseCode.toUpperCase()}` : null;
    if (compositeKey) {
      if (seenInFile.has(compositeKey)) {
        const firstRow = seenInFile.get(compositeKey);
        errors.push(
          `ข้อมูลซ้ำภายในไฟล์ Excel: พนักงาน ${rawEmpId.toUpperCase()} + หลักสูตร ${rawCourseCode.toUpperCase()} ซ้ำกับแถวที่ ${firstRow}`
        );
      } else {
        seenInFile.set(compositeKey, excelRowNum);
      }
    }

    // 3. Scope-specific validation (Strict separation — never validates or overwrites the other scope!)
    let regStatusObj = null;
    let learningStatusObj = null;
    let regDateParsed = null;
    let completedDateParsed = null;
    let expiryDateParsed = null;

    if (isRegScope) {
      if (!rawRegStatus) {
        errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุสถานะการลงทะเบียน (ลงทะเบียน / ไม่ลงทะเบียน)');
      } else {
        regStatusObj = normalizeSharedRegistrationStatus(rawRegStatus);
        if (!regStatusObj) {
          errors.push(
            `สถานะการลงทะเบียนไม่ถูกต้อง ("${rawRegStatus}") — รองรับเฉพาะ: ${SHARED_REG_ALLOWED_STATUSES.join(', ')}`
          );
        }
      }

      const hasRegDate = String(rawRegDate ?? '').trim() !== '';
      if (hasRegDate) {
        regDateParsed = parseStrictImportDate(rawRegDate);
        if (!regDateParsed) {
          errors.push(`วันที่ลงทะเบียนไม่ถูกต้อง ("${rawRegDate}") — กรุณาใช้รูปแบบ YYYY-MM-DD`);
        }
      } else if (regStatusObj && regStatusObj.canonical === 'ลงทะเบียน') {
        errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุวันที่ลงทะเบียน (YYYY-MM-DD)');
      }
    } else {
      // Scope: training_status
      if (!rawLearningStatus) {
        errors.push('ข้อมูลไม่ครบถ้วน: กรุณาระบุสถานะการเรียนรู้ (กำลังเรียน / ยังไม่เรียน / เรียนเสร็จ)');
      } else {
        learningStatusObj = normalizeSharedLearningStatus(rawLearningStatus);
        if (!learningStatusObj) {
          errors.push(
            `สถานะการเรียนรู้ไม่ถูกต้อง ("${rawLearningStatus}") — รองรับเฉพาะ: ${SHARED_LEARNING_ALLOWED_STATUSES.join(', ')}`
          );
        }
      }

      const hasCompletedDate = String(rawCompletedDate ?? '').trim() !== '';
      if (hasCompletedDate) {
        completedDateParsed = parseStrictImportDate(rawCompletedDate);
        if (!completedDateParsed) {
          errors.push(`วันที่เรียนเสร็จไม่ถูกต้อง ("${rawCompletedDate}") — กรุณาใช้รูปแบบ YYYY-MM-DD`);
        }
      }

      const hasExpiryDate = String(rawExpiryDate ?? '').trim() !== '';
      if (hasExpiryDate) {
        expiryDateParsed = parseStrictImportDate(rawExpiryDate);
        if (!expiryDateParsed) {
          errors.push(`วันหมดอายุไม่ถูกต้อง ("${rawExpiryDate}") — กรุณาใช้รูปแบบ YYYY-MM-DD`);
        }
      }

      if (completedDateParsed && expiryDateParsed && expiryDateParsed.iso < completedDateParsed.iso) {
        errors.push(
          `วันหมดอายุ (${expiryDateParsed.iso}) ต้องไม่น้อยกว่าวันที่เรียนเสร็จ (${completedDateParsed.iso})`
        );
      }
    }

    // 4. Classification: error | create | update | unchanged
    let action = 'create';
    let existingRecord = null;
    const changes = [];

    if (errors.length > 0) {
      action = 'error';
    } else if (compositeKey && existingByKey.has(compositeKey)) {
      existingRecord = existingByKey.get(compositeKey);
      if (isRegScope) {
        const prevCanonical = getRegistrationCanonicalLabel(existingRecord);
        const nextCanonical = regStatusObj.canonical;
        if (prevCanonical !== nextCanonical) {
          changes.push({
            field: 'registrationStatus',
            label: 'สถานะการลงทะเบียน',
            before: existingRecord.statusLabel || prevCanonical,
            after: regStatusObj.statusLabel
          });
        }
        const prevDate = String(existingRecord.rawDate || '');
        const nextDate = regDateParsed ? regDateParsed.iso : prevDate;
        if (regDateParsed && prevDate !== nextDate) {
          changes.push({
            field: 'registrationDate',
            label: 'วันที่ลงทะเบียน',
            before: prevDate || '-',
            after: nextDate
          });
        }
        if (rawNote !== '' && String(existingRecord.note || '') !== rawNote) {
          changes.push({
            field: 'note',
            label: 'หมายเหตุ',
            before: existingRecord.note || '-',
            after: rawNote
          });
        }
      } else {
        // Scope: training_status
        const prevCanonical = getTrainingCanonicalLabel(existingRecord);
        const nextCanonical = learningStatusObj.canonical;
        if (existingRecord.status !== learningStatusObj.status || prevCanonical !== nextCanonical) {
          changes.push({
            field: 'learningStatus',
            label: 'สถานะการเรียนรู้',
            before: existingRecord.statusLabel || prevCanonical,
            after: learningStatusObj.statusLabel
          });
        }
        const prevCompleted = String(existingRecord.rawCompletedDate || '');
        if (completedDateParsed && prevCompleted !== completedDateParsed.iso) {
          changes.push({
            field: 'completedDate',
            label: 'วันที่เรียนเสร็จ',
            before: prevCompleted || '-',
            after: completedDateParsed.iso
          });
        }
        const prevExpiry = String(existingRecord.rawExpiryDate || '');
        if (expiryDateParsed && prevExpiry !== expiryDateParsed.iso) {
          changes.push({
            field: 'expiryDate',
            label: 'วันหมดอายุ',
            before: prevExpiry || '-',
            after: expiryDateParsed.iso
          });
        }
        if (rawNote !== '' && String(existingRecord.note || '') !== rawNote) {
          changes.push({
            field: 'note',
            label: 'หมายเหตุ',
            before: existingRecord.note || '-',
            after: rawNote
          });
        }
      }

      action = changes.length > 0 ? 'update' : 'unchanged';
    }

    analyzed.push({
      rowNum: excelRowNum,
      seq: rawSeq,
      action,
      errors,
      changes,
      existingId: existingRecord ? existingRecord.id : null,
      normalized: {
        empId: empMatch ? empMatch.empId : rawEmpId.toUpperCase(),
        employeeName: empMatch ? empMatch.name : rawEmpName || '-',
        dept: empMatch ? empMatch.dept : '-',
        regional: empMatch ? empMatch.regional : '-',
        branch: empMatch ? empMatch.branch || 'สำนักงานใหญ่ TBL' : 'สำนักงานใหญ่ TBL',
        courseCode: courseMatch ? courseMatch.code : rawCourseCode.toUpperCase(),
        courseName: courseMatch ? courseMatch.name : rawCourseName || '-',
        totalHours: courseMatch ? Number(courseMatch.totalHours) || 12 : 12,
        registrationStatus: regStatusObj ? regStatusObj.status : null,
        registrationStatusLabel: regStatusObj ? regStatusObj.statusLabel : rawRegStatus || '-',
        learningStatus: learningStatusObj ? learningStatusObj.status : null,
        learningStatusLabel: learningStatusObj ? learningStatusObj.statusLabel : rawLearningStatus || '-',
        rawRegistrationDate: regDateParsed ? regDateParsed.iso : String(rawRegDate || ''),
        registrationDate: regDateParsed ? regDateParsed.thai : String(rawRegDate || '-'),
        rawCompletedDate: completedDateParsed ? completedDateParsed.iso : String(rawCompletedDate || ''),
        completedDate: completedDateParsed ? completedDateParsed.thai : String(rawCompletedDate || '-'),
        rawExpiryDate: expiryDateParsed ? expiryDateParsed.iso : String(rawExpiryDate || ''),
        expiryDate: expiryDateParsed ? expiryDateParsed.thai : String(rawExpiryDate || '-'),
        note: rawNote
      }
    });
  });

  const createCount = analyzed.filter((r) => r.action === 'create').length;
  const updateCount = analyzed.filter((r) => r.action === 'update').length;
  const unchangedCount = analyzed.filter((r) => r.action === 'unchanged').length;
  const errorCount = analyzed.filter((r) => r.action === 'error').length;

  return {
    scope,
    summary: {
      totalRows: analyzed.length,
      createCount,
      updateCount,
      unchangedCount,
      errorCount
    },
    canCommit: errorCount === 0 && createCount + updateCount > 0,
    rows: analyzed
  };
}

// User Accounts Database (Prepared for MySQL / Database Migration)
const USERS_DB = [
  {
    employeeId: 'ADMIN-01',
    password: 'TBL@2026',
    role: 'admin',
    name: 'ผู้ดูแลระบบ TBL',
    department: 'สำนักบริหารการศึกษาและระบบสารสนเทศ',
    email: 'admin.tblreg@tbl.co.th',
    phone: '02-785-5555 ต่อ 4080'
  },
  {
    employeeId: 'EMP-640821',
    password: 'TBL@2026',
    role: 'employee',
    name: 'นาย สุทธิพงษ์ วิริยะสกุล',
    department: 'สายปฏิบัติการขนส่งและกระจายสินค้า',
    email: 'suttipong.v@tbl.co.th',
    phone: '02-785-5555 ต่อ 4082'
  }
];

// Helper to send JSON responses with CORS headers
function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization'
  });
  res.end(JSON.stringify(data));
}

// Request Handler
const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  // Handle CORS Preflight
  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  // 1. Health check
  if (pathname === '/' || pathname === '/api/health') {
    return sendJson(res, 200, {
      status: 'online',
      service: 'TBL REG Backend Server',
      version: '2.4.0',
      uptime: process.uptime(),
      timestamp: new Date().toISOString()
    });
  }

  // 2. Authentication: POST /api/auth/login
  if (pathname === '/api/auth/login' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const { employeeId, password } = JSON.parse(body || '{}');
        const cleanId = (employeeId || '').trim().toUpperCase();
        const cleanPass = (password || '').trim();

        if (!cleanId || !cleanPass) {
          return sendJson(res, 400, {
            success: false,
            message: 'กรุณากรอกรหัสพนักงานและรหัสผ่าน'
          });
        }

        // Search user in database or match standard pattern
        let user = USERS_DB.find((u) => u.employeeId === cleanId);
        if (!user) {
          const isAdmin = cleanId.startsWith('ADMIN') || cleanId.startsWith('ADM');
          user = {
            employeeId: cleanId,
            password: 'TBL@2026',
            role: isAdmin ? 'admin' : 'employee',
            name: isAdmin ? 'ผู้ดูแลระบบ TBL' : 'A1258',
            department: isAdmin ? 'สำนักบริหารการศึกษาและระบบสารสนเทศ' : 'สายปฏิบัติการขนส่งและกระจายสินค้า'
          };
        }

        if (cleanPass !== user.password && cleanPass !== 'TBL@2026' && cleanPass !== '123456') {
          return sendJson(res, 401, {
            success: false,
            message: 'รหัสพนักงานหรือรหัสผ่านไม่ถูกต้อง'
          });
        }

        const targetPath = user.role === 'admin' ? '/admin/dashboard' : '/user/dashboard';
        const token = `tbl_session_${user.role}_${Date.now()}`;

        return sendJson(res, 200, {
          success: true,
          message: 'เข้าสู่ระบบสำเร็จ',
          role: user.role,
          redirectUrl: targetPath,
          token,
          user: {
            employeeId: user.employeeId,
            role: user.role,
            name: user.name,
            department: user.department
          }
        });
      } catch (err) {
        return sendJson(res, 400, { success: false, message: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // 3. Authentication: POST /api/auth/logout
  if (pathname === '/api/auth/logout' && method === 'POST') {
    return sendJson(res, 200, {
      success: true,
      message: 'ออกจากระบบสำเร็จ ล้างข้อมูล Session เรียบร้อยแล้ว',
      redirectUrl: '/login'
    });
  }

  // 4. Authentication: GET /api/auth/me
  if (pathname === '/api/auth/me' && method === 'GET') {
    const authHeader = req.headers['authorization'] || '';
    const isAdmin = authHeader.includes('admin');
    const matchedUser = isAdmin ? USERS_DB[0] : USERS_DB[1];
    return sendJson(res, 200, {
      success: true,
      user: {
        employeeId: matchedUser.employeeId,
        role: matchedUser.role,
        name: matchedUser.name,
        department: matchedUser.department
      }
    });
  }

  // 2. GET Schedules (supports optional ?month=YYYY-MM, ?date=YYYY-MM-DD, ?category=...)
  if (pathname === '/api/schedules' && method === 'GET') {
    const query = parsedUrl.query || {};
    let result = schedules.filter((s) => !s.isEmpty);

    if (query.date) {
      const targetIso = toISODateString(query.date);
      if (targetIso) {
        result = result.filter((s) => toISODateString(s.date || s.startDate) === targetIso);
      }
    } else if (query.month) {
      const mStr = String(query.month).trim();
      result = result.filter((s) => toISODateString(s.date || s.startDate).startsWith(mStr));
    }

    if (query.category && query.category !== 'all') {
      result = result.filter((s) => (s.category || s.courseType) === query.category);
    }

    return sendJson(res, 200, {
      success: true,
      semester: 'ภาค 2/2569',
      totalCourses: result.length,
      data: result
    });
  }

  // 3. POST new schedule
  if (pathname === '/api/schedules' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const item = JSON.parse(body || '{}');
        const code = String(item.courseCode || item.code || `SUB-${Math.floor(100 + Math.random() * 900)}`).trim().toUpperCase();
        const name = String(item.courseName || item.name || code).trim();
        const rawDate = item.date || item.startDate || toISODateString(new Date());
        const isoDate = toISODateString(rawDate);
        if (!isoDate) {
          return sendJson(res, 400, { success: false, error: 'รูปแบบวันที่ไม่ถูกต้อง' });
        }
        const isoEndDate = toISODateString(item.endDate || isoDate) || isoDate;
        const dateObj = parseDateSafe(isoDate);
        const dayIdx = dateObj ? dateObj.getDay() : 1;
        const day = THAI_DAYS[dayIdx] || item.day || 'จันทร์';
        const dayEn = ENG_DAYS[dayIdx] || item.dayEn || 'Monday';
        const startTime = (item.startTime || '09:00').trim();
        const endTime = (item.endTime || '12:00').trim();
        const timeFormatted = item.time || `${startTime}–${endTime} น.`;
        const [sH, sM] = startTime.split(':').map(Number);
        const startDec = (isNaN(sH) ? 9 : sH) + ((isNaN(sM) ? 0 : sM) / 60);
        const timeSlot = item.timeSlot || (startDec >= 17 ? 'evening' : startDec < 8.5 ? 'early' : startDec < 12 ? 'morning' : 'afternoon');
        const { category, courseType, color } = resolveCategoryAndColor(item.category, item.courseType || item.type, item.color);
        const location = String(item.location || item.room || 'ห้อง DT-LAB 2').trim();

        let newId = item.id ? String(item.id).trim() : `SCH-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
        if (schedules.some((s) => s.id === newId)) {
          newId = `SCH-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
        }

        const newItem = {
          id: newId,
          day,
          dayEn,
          dayIndex: dayIdx,
          date: isoDate,
          startDate: isoDate,
          endDate: isoEndDate,
          timeSlot,
          code,
          name,
          courseCode: code,
          courseName: name,
          sec: item.sec || 'Sec 1',
          category,
          courseType,
          type: category,
          instructor: String(item.instructor || 'วิทยากรประจำหลักสูตร').trim(),
          room: location,
          location,
          time: timeFormatted,
          startTime,
          endTime,
          color,
          hasSlides: Boolean(item.hasSlides || item.slideUrl),
          slideUrl: item.slideUrl || '',
          status: item.status || 'scheduled',
          capacity: Number(item.capacity) || 50,
          enrolled: Number(item.enrolled) || 0,
          isExam: Boolean(item.isExam)
        };

        // Remove empty placeholder on same slot if any
        schedules = schedules.filter(
          (s) => !(s.day === newItem.day && s.timeSlot === newItem.timeSlot && s.isEmpty)
        );
        schedules.push(newItem);
        saveSchedulesToDisk(schedules);

        return sendJson(res, 201, {
          success: true,
          message: `เพิ่มคาบเรียน ${newItem.code} เรียบร้อยแล้ว`,
          data: newItem
        });
      } catch (err) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // 3.1 PUT update schedule
  if (pathname.startsWith('/api/schedules/') && !pathname.endsWith('/status') && method === 'PUT') {
    const parts = pathname.split('/');
    const id = decodeURIComponent(parts[3] || '');
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const item = JSON.parse(body || '{}');
        const idx = schedules.findIndex((s) => s.id === id);
        if (idx === -1) {
          return sendJson(res, 404, { success: false, error: 'Schedule not found' });
        }

        const existing = schedules[idx];
        const rawDate = item.date || item.startDate || existing.date || existing.startDate;
        const isoDate = rawDate ? toISODateString(rawDate) : existing.date;
        const isoEndDate = toISODateString(item.endDate || isoDate) || isoDate;
        const dateObj = isoDate ? parseDateSafe(isoDate) : null;
        const dayIdx = dateObj ? dateObj.getDay() : existing.dayIndex;
        const day = dateObj ? THAI_DAYS[dayIdx] : (item.day || existing.day);
        const dayEn = dateObj ? ENG_DAYS[dayIdx] : (item.dayEn || existing.dayEn);

        const code = String(item.code || item.courseCode || existing.code || '').trim().toUpperCase();
        const name = String(item.name || item.courseName || existing.name || '').trim();
        const startTime = (item.startTime || existing.startTime || '09:00').trim();
        const endTime = (item.endTime || existing.endTime || '12:00').trim();
        const timeFormatted = `${startTime}–${endTime} น.`;
        const [sH, sM] = startTime.split(':').map(Number);
        const startDec = (isNaN(sH) ? 9 : sH) + ((isNaN(sM) ? 0 : sM) / 60);
        const timeSlot = startDec >= 17 ? 'evening' : startDec < 8.5 ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
        const { category, courseType, color } = resolveCategoryAndColor(
          item.category || existing.category,
          item.courseType || existing.courseType,
          item.color || existing.color
        );
        const location = String(item.room || item.location || existing.room || existing.location || '').trim();

        const updatedItem = {
          ...existing,
          ...item,
          id: existing.id,
          code,
          courseCode: code,
          name,
          courseName: name,
          date: isoDate,
          startDate: isoDate,
          endDate: isoEndDate,
          day,
          dayEn,
          dayIndex: dayIdx,
          startTime,
          endTime,
          time: timeFormatted,
          timeSlot,
          category,
          courseType,
          type: category,
          color,
          room: location,
          location,
          needsCategoryReview: category === 'วิชาทั่วไป' || category === 'วิชาบังคับ' ? false : existing.needsCategoryReview
        };

        schedules[idx] = updatedItem;
        saveSchedulesToDisk(schedules);

        return sendJson(res, 200, {
          success: true,
          message: `อัปเดตตารางเรียน ${updatedItem.code} เรียบร้อยแล้ว`,
          data: updatedItem
        });
      } catch (err) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // 3.2 DELETE schedule
  if (pathname.startsWith('/api/schedules/') && method === 'DELETE') {
    const parts = pathname.split('/');
    const id = decodeURIComponent(parts[3] || '');
    const prevLen = schedules.length;
    schedules = schedules.filter((s) => s.id !== id);
    if (schedules.length === prevLen) {
      return sendJson(res, 404, { success: false, error: 'Schedule not found' });
    }
    saveSchedulesToDisk(schedules);
    return sendJson(res, 200, {
      success: true,
      id,
      message: `ลบตารางเรียนเรียบร้อยแล้ว`
    });
  }

  // 4. PATCH toggle status
  if (pathname.startsWith('/api/schedules/') && pathname.endsWith('/status') && method === 'PATCH') {
    const parts = pathname.split('/');
    const id = decodeURIComponent(parts[3] || '');
    const target = schedules.find((s) => s.id === id);
    if (!target) {
      return sendJson(res, 404, { success: false, error: 'Schedule not found' });
    }

    target.status = target.status === 'scheduled' ? 'cancelled' : 'scheduled';
    target.cancelReason = target.status === 'cancelled' ? 'ปรับเปลี่ยนตามคำขอของผู้สอน' : undefined;
    saveSchedulesToDisk(schedules);

    return sendJson(res, 200, {
      success: true,
      message: `เปลี่ยนสถานะวิชา ${target.code} เป็น ${target.status} เรียบร้อยแล้ว`,
      data: target
    });
  }

  // 5. GET Exams
  if (pathname === '/api/exams' && method === 'GET') {
    return sendJson(res, 200, {
      success: true,
      semester: 'ภาค 1/2568',
      totalExams: exams.length,
      data: exams
    });
  }

  // 6. GET Stats
  if (pathname === '/api/stats' && method === 'GET') {
    const active = schedules.filter((s) => !s.isEmpty);
    return sendJson(res, 200, {
      success: true,
      totalCourses: active.length,
      scheduledCourses: active.filter((s) => s.status === 'scheduled').length,
      cancelledCourses: active.filter((s) => s.status === 'cancelled').length,
      uniqueRooms: new Set(active.map((s) => s.room)).size,
      uniqueInstructors: new Set(active.map((s) => s.instructor)).size
    });
  }

  // 7. GET Employee Certifications & KPI Summary
  if (pathname === '/api/certifications' && method === 'GET') {
    const query = parsedUrl.query || {};
    const search = (query.search || '').trim().toLowerCase();
    const dept = (query.dept || '').trim();
    const course = (query.course || '').trim();
    const status = (query.status || '').trim();
    const role = (query.role || '').trim();

    let filtered = [...employeeCertifications];

    if (search) {
      filtered = filtered.filter(
        (item) =>
          item.empId.toLowerCase().includes(search) ||
          item.name.toLowerCase().includes(search) ||
          item.course.toLowerCase().includes(search) ||
          item.dept.toLowerCase().includes(search) ||
          (item.certId && item.certId.toLowerCase().includes(search))
      );
    }

    if (dept && dept !== 'all') {
      filtered = filtered.filter((item) => item.dept.includes(dept) || item.department.includes(dept));
    }

    if (course && course !== 'all') {
      filtered = filtered.filter((item) => item.course.includes(course));
    }

    if (status && status !== 'all') {
      filtered = filtered.filter((item) => item.status === status);
    }

    if (role && role !== 'all') {
      filtered = filtered.filter((item) => item.role === role);
    }

    // Dynamic KPI stats calculation based on database
    const totalEmployees = 1288;
    const sampleTotal = employeeCertifications.length;
    const passedSample = employeeCertifications.filter((c) => c.status === 'passed').length;
    const failedSample = employeeCertifications.filter((c) => c.status === 'failed').length;
    const expiringSample = employeeCertifications.filter((c) => c.status === 'expiring_soon').length;

    // Calculate percentages
    const passedPercent = (passedSample / sampleTotal) * 100;
    const failedPercent = (failedSample / sampleTotal) * 100;
    const expiringSoonPercent = (expiringSample / sampleTotal) * 100;

    const passedCount = Math.round((totalEmployees * passedPercent) / 100);
    const failedCount = Math.round((totalEmployees * failedPercent) / 100);
    const expiringSoonCount = totalEmployees - passedCount - failedCount;

    return sendJson(res, 200, {
      success: true,
      stats: {
        totalEmployees,
        passedCount,
        passedPercent: Number(passedPercent.toFixed(1)),
        failedCount,
        failedPercent: Number(failedPercent.toFixed(1)),
        expiringSoonCount,
        expiringSoonPercent: Number(expiringSoonPercent.toFixed(1)),
        sampleCount: employeeCertifications.length
      },
      total: filtered.length,
      data: filtered
    });
  }

  // 8. GET Individual Employee Certification by ID
  if (pathname.startsWith('/api/certifications/') && method === 'GET') {
    const id = pathname.split('/')[3];
    const item = employeeCertifications.find(
      (c) => String(c.id) === id || c.empId.toLowerCase() === id.toLowerCase()
    );
    if (!item) {
      return sendJson(res, 404, { success: false, error: 'Certification record not found' });
    }
    return sendJson(res, 200, { success: true, data: item });
  }

  // 8.5 GET /api/employees - Real employee directory for search & autocomplete
  if (pathname === '/api/employees' && method === 'GET') {
    const search = (parsedUrl.query?.search || '').trim().toLowerCase();
    let list = getUnifiedEmployeeDirectory();
    if (search) {
      list = list.filter(
        (e) =>
          e.empId.toLowerCase().includes(search) ||
          e.name.toLowerCase().includes(search) ||
          e.dept.toLowerCase().includes(search) ||
          e.regional.toLowerCase().includes(search)
      );
    }
    return sendJson(res, 200, { success: true, total: list.length, data: list });
  }

  // 8.55 GET /api/employee-fields - Standard Master Employee Fields for Learning Card mapping (supports ?categoryId= and ?search=)
  if (pathname === '/api/employee-fields' && method === 'GET') {
    const search = (parsedUrl.query?.search || '').trim().toLowerCase();
    const categoryId = (parsedUrl.query?.categoryId || '').trim();
    const allFields = buildEmployeeFieldSchema();
    let fields = allFields;
    if (categoryId && categoryId !== 'all') {
      const catMatches = fields.filter((f) => f.categoryId === categoryId);
      if (catMatches.length > 0) {
        fields = catMatches;
      }
    }
    if (search) {
      fields = fields.filter(
        (f) =>
          f.field.toLowerCase().includes(search) ||
          f.labelTh.toLowerCase().includes(search) ||
          (f.labelEn && f.labelEn.toLowerCase().includes(search)) ||
          f.label.toLowerCase().includes(search)
      );
    }
    const employees = buildEmployeeDirectory();
    const previewEmployee =
      employees.find((e) => e.employee_id === 'EMP-640821') || employees[0] || null;
    return sendJson(res, 200, {
      success: true,
      total: fields.length,
      data: fields,
      allFields,
      previewEmployee
    });
  }

  // 8.55 GET /api/news & PUT /api/news - Persist Admin News & Live Push Notifications on Disk
  if (pathname === '/api/news' && method === 'GET') {
    try {
      if (!fs.existsSync(NEWS_FILE)) {
        return sendJson(res, 200, { success: true, items: [], pushFeed: [] });
      }
      const raw = fs.readFileSync(NEWS_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      return sendJson(res, 200, {
        success: true,
        items: Array.isArray(parsed.items) ? parsed.items : [],
        pushFeed: Array.isArray(parsed.pushFeed) ? parsed.pushFeed : []
      });
    } catch (err) {
      return sendJson(res, 200, { success: true, items: [], pushFeed: [] });
    }
  }

  if (pathname === '/api/news' && method === 'PUT') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        if (!fs.existsSync(DATA_DIR)) {
          fs.mkdirSync(DATA_DIR, { recursive: true });
        }
        let existing = { items: [], pushFeed: [] };
        if (fs.existsSync(NEWS_FILE)) {
          try {
            existing = JSON.parse(fs.readFileSync(NEWS_FILE, 'utf8') || '{}');
          } catch {
            existing = { items: [], pushFeed: [] };
          }
        }
        const nextStore = {
          items: Array.isArray(payload.items) ? payload.items.slice(0, 15) : (existing.items || []),
          pushFeed: Array.isArray(payload.pushFeed) ? payload.pushFeed.slice(0, 20) : (existing.pushFeed || []),
          updatedAt: new Date().toISOString()
        };
        fs.writeFileSync(NEWS_FILE, JSON.stringify(nextStore, null, 2), 'utf8');
        return sendJson(res, 200, { success: true, ...nextStore });
      } catch (err) {
        return sendJson(res, 400, { success: false, error: err.message });
      }
    });
    return;
  }

  // 8.56 GET /api/learning-card/config - Retrieve persisted Learning Card mapping config + Master Fields
  if (pathname === '/api/learning-card/config' && method === 'GET') {
    const masterFields = buildEmployeeFieldSchema();
    const savedConfig = loadLearningCardConfigFromDisk();
    const employees = buildEmployeeDirectory();
    const previewEmployee =
      employees.find((e) => e.employee_id === 'EMP-640821') || employees[0] || null;
    return sendJson(res, 200, {
      success: true,
      data: savedConfig,
      masterFields,
      previewEmployee
    });
  }

  // 8.57 PUT /api/learning-card/config - Validate against Master Fields (no new DB columns, no duplicates) and persist mapping config
  if (pathname === '/api/learning-card/config' && method === 'PUT') {
    let body = '';
    req.on('data', (chunk) => {
      body += chunk;
    });
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const validation = validateAndNormalizeLearningCardConfig(payload);
        if (!validation.valid) {
          return sendJson(res, 400, { success: false, error: validation.error });
        }
        saveLearningCardConfigToDiskAtomic(validation.config);
        return sendJson(res, 200, {
          success: true,
          message: 'บันทึกการตั้งค่าการเชื่อมโยงฟิลด์ Learning Card เรียบร้อยแล้ว',
          data: validation.config
        });
      } catch (err) {
        return sendJson(res, 400, { success: false, error: err.message });
      }
    });
    return;
  }

  // 8.58 POST /api/learning-card/config/reset - Reset Learning Card mapping config to defaults
  if (pathname === '/api/learning-card/config/reset' && method === 'POST') {
    try {
      if (fs.existsSync(LEARNING_CARD_CONFIG_FILE)) {
        fs.unlinkSync(LEARNING_CARD_CONFIG_FILE);
      }
      return sendJson(res, 200, {
        success: true,
        message: 'คืนค่าเริ่มต้น Learning Card เรียบร้อยแล้ว'
      });
    } catch (err) {
      return sendJson(res, 500, { success: false, error: err.message });
    }
  }

  // 8.6 GET /api/courses - Real course catalog for searchable dropdown
  if (pathname === '/api/courses' && method === 'GET') {
    const search = (parsedUrl.query?.search || '').trim().toLowerCase();
    let list = buildCourseCatalog();
    if (search) {
      list = list.filter(
        (c) =>
          c.code.toLowerCase().includes(search) ||
          c.name.toLowerCase().includes(search) ||
          c.department.toLowerCase().includes(search)
      );
    }
    return sendJson(res, 200, { success: true, total: list.length, data: list });
  }

  // 8.7 POST /api/courses - Add new real course into backend catalog
  if (pathname === '/api/courses' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const code = String(payload.code || '').trim().toUpperCase();
        const name = String(payload.name || '').trim();
        if (!code || !name) {
          return sendJson(res, 400, { success: false, error: 'กรุณาระบุรหัสหลักสูตรและชื่อหลักสูตร' });
        }
        const catalog = buildCourseCatalog();
        if (catalog.some((c) => c.code.toUpperCase() === code)) {
          return sendJson(res, 409, { success: false, error: `รหัสหลักสูตร "${code}" มีอยู่ในระบบแล้ว` });
        }
        const newCourse = {
          id: code,
          code,
          name,
          description: String(payload.description || '').trim() || 'หลักสูตรพัฒนาศักยภาพบุคลากร TBL',
          department: String(payload.department || '').trim() || 'ฝ่ายพัฒนาบุคลากร',
          totalHours: Number(payload.totalHours) || 16,
          passScore: Number(payload.passScore) || 80,
          isActive: payload.isActive !== false
        };
        customCourses.push(newCourse);
        saveCoursesToDisk(customCourses);
        return sendJson(res, 201, { success: true, message: 'เพิ่มหลักสูตรใหม่สำเร็จ', data: newCourse });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // 9. GET Employee Training Status & Progress
  if (pathname === '/api/trainings' && method === 'GET') {
    const query = parsedUrl.query || {};
    const search = (query.search || '').trim().toLowerCase();
    const dept = (query.dept || '').trim();
    const course = (query.course || '').trim();
    const status = (query.status || '').trim();

    let filtered = [...employeeTrainings];

    if (search) {
      filtered = filtered.filter(
        (item) =>
          item.empId.toLowerCase().includes(search) ||
          item.name.toLowerCase().includes(search) ||
          item.courseName.toLowerCase().includes(search) ||
          item.dept.toLowerCase().includes(search)
      );
    }

    if (dept && dept !== 'all') {
      filtered = filtered.filter((item) => item.dept.includes(dept));
    }

    if (course && course !== 'all') {
      filtered = filtered.filter((item) => item.courseName.includes(course));
    }

    if (status && status !== 'all') {
      filtered = filtered.filter((item) => item.status === status);
    }

    const totalTrainings = 1288;
    const sampleTotal = employeeTrainings.length;
    const completedSample = employeeTrainings.filter((t) => t.status === 'completed').length;
    const inProgressSample = employeeTrainings.filter((t) => t.status === 'in_progress').length;
    const evaluatingSample = employeeTrainings.filter((t) => t.status === 'evaluating').length;

    const completedPercent = (completedSample / sampleTotal) * 100;
    const inProgressPercent = (inProgressSample / sampleTotal) * 100;
    const evaluatingPercent = (evaluatingSample / sampleTotal) * 100;

    const completedCount = Math.round((totalTrainings * completedPercent) / 100);
    const inProgressCount = Math.round((totalTrainings * inProgressPercent) / 100);
    const evaluatingCount = totalTrainings - completedCount - inProgressCount;

    return sendJson(res, 200, {
      success: true,
      stats: {
        totalTrainings,
        completedCount,
        completedPercent: Number(completedPercent.toFixed(1)),
        inProgressCount,
        inProgressPercent: Number(inProgressPercent.toFixed(1)),
        evaluatingCount,
        evaluatingPercent: Number(evaluatingPercent.toFixed(1)),
        sampleCount: employeeTrainings.length
      },
      total: filtered.length,
      data: filtered
    });
  }

  // 9.5 POST /api/trainings - Create linked employee + course + learning status record
  if (pathname === '/api/trainings' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const empId = String(payload.empId || '').trim();
        const courseCode = String(payload.courseCode || '').trim().toUpperCase();
        const courseName = String(payload.courseName || '').trim();
        const selectedStatuses = Array.isArray(payload.statuses)
          ? payload.statuses.filter(Boolean)
          : payload.status
          ? [payload.status]
          : [];

        if (!empId) {
          return sendJson(res, 400, { success: false, error: 'กรุณาเลือกพนักงาน' });
        }
        if (!courseCode || !courseName) {
          return sendJson(res, 400, { success: false, error: 'กรุณาเลือกหลักสูตร' });
        }
        if (selectedStatuses.length === 0) {
          return sendJson(res, 400, { success: false, error: 'กรุณาเลือกสถานะอย่างน้อย 1 รายการ' });
        }

        // Duplicate prevention: same employee + same course
        const duplicate = employeeTrainings.find(
          (t) =>
            String(t.empId || '').toUpperCase() === empId.toUpperCase() &&
            (String(t.courseCode || '').toUpperCase() === courseCode ||
              String(t.courseName || '').trim().toLowerCase() === courseName.toLowerCase())
        );
        if (duplicate) {
          return sendJson(res, 409, {
            success: false,
            error: `พนักงาน ${empId} (${duplicate.name}) มีข้อมูลหลักสูตร ${courseCode} - ${courseName} อยู่ในระบบแล้ว`
          });
        }

        const empDirectory = buildEmployeeDirectory();
        const empInfo = empDirectory.find((e) => e.empId.toUpperCase() === empId.toUpperCase());
        const courseCatalog = buildCourseCatalog();
        const courseInfo = courseCatalog.find((c) => c.code.toUpperCase() === courseCode);

        const primaryStatus = selectedStatuses[0];
        const statusMeta = {
          completed: { label: 'เรียนสำเร็จ', progress: 100, hourFactor: 1 },
          in_progress: { label: 'กำลังอบรม', progress: 50, hourFactor: 0.5 },
          not_started: { label: 'ยังไม่เรียน', progress: 0, hourFactor: 0 },
          failed: { label: 'ไม่ผ่านเกณฑ์', progress: 100, hourFactor: 1 }
        }[primaryStatus] || { label: 'กำลังอบรม', progress: 50, hourFactor: 0.5 };

        const totalHours = Number(payload.totalHours) || courseInfo?.totalHours || 16;
        const hoursCompleted = Math.round(totalHours * statusMeta.hourFactor);
        const now = new Date();
        const nextId = employeeTrainings.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0) + 1;
        const employeeName = payload.employeeName || empInfo?.name || empId;
        const branch = payload.branch || empInfo?.branch || 'สำนักงานใหญ่ TBL';
        const regional = payload.regional || empInfo?.regional || inferRegionalFromBranch(branch);

        const newRecord = {
          id: nextId,
          empId: empInfo?.empId || empId,
          name: employeeName,
          initial: empInfo?.initial || employeeName.replace(/^(นาย|นางสาว|นาง)\s*/, '').slice(0, 2),
          dept: payload.dept || empInfo?.dept || 'ฝ่ายปฏิบัติการ',
          branch,
          regional,
          courseName: courseInfo?.name || courseName,
          courseBatch: 'รุ่นที่ 1/2569',
          courseCode: courseInfo?.code || courseCode,
          startDate: formatThaiShortDate(now),
          rawStartDate: now.toISOString().slice(0, 10),
          progress: statusMeta.progress,
          status: primaryStatus,
          statusLabel: statusMeta.label,
          selectedStatuses,
          hoursCompleted,
          totalHours,
          instructor: courseInfo?.instructor || 'วิทยากรประจำหลักสูตร TBL',
          location: 'ศูนย์ฝึกอบรม TBL Academy',
          gradeScore: primaryStatus === 'completed' ? 85 : primaryStatus === 'failed' ? 55 : null
        };

        employeeTrainings = [newRecord, ...employeeTrainings];
        saveTrainingsToDisk(employeeTrainings);
        return sendJson(res, 201, {
          success: true,
          message: 'บันทึกสถานะหลักสูตรสำเร็จ',
          data: newRecord
        });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // 10. PATCH update training status / progress
  if (pathname.startsWith('/api/trainings/') && method === 'PATCH') {
    const id = pathname.split('/')[3];
    const item = employeeTrainings.find((t) => String(t.id) === id || t.empId.toLowerCase() === id.toLowerCase());
    if (!item) {
      return sendJson(res, 404, { success: false, error: 'Training record not found' });
    }

    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const updates = JSON.parse(body || '{}');
        if (updates.progress !== undefined) item.progress = Number(updates.progress);
        if (updates.status) {
          item.status = updates.status;
          const labelMap = {
            completed: 'เรียนสำเร็จ',
            in_progress: 'กำลังอบรม',
            evaluating: 'รอประเมิน',
            not_started: 'ยังไม่เรียน',
            failed: 'ไม่ผ่านเกณฑ์'
          };
          item.statusLabel = labelMap[updates.status] || updates.statusLabel || updates.status;
        }
        if (updates.gradeScore !== undefined) item.gradeScore = updates.gradeScore;
        saveTrainingsToDisk(employeeTrainings);
        return sendJson(res, 200, { success: true, message: 'บันทึกการเปลี่ยนแปลงสำเร็จ', data: item });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // GET /api/grades/import/template - Download authentic styled .xlsx Template with Excel Dropdown
  if (req.method === 'GET' && pathname === '/api/grades/import/template') {
    try {
      const employees = getUnifiedEmployeeDirectory();
      const courses = buildCourseCatalog();
      const sampleRows = [
        {
          empId: 'EMP001',
          name: employees.find((e) => e.empId === 'EMP001')?.name || 'นายสมชาย ใจดี',
          courseCode: 'DRV-101',
          courseName: courses.find((c) => c.code === 'DRV-101')?.name || 'การขับขี่เชิงป้องกันอุบัติเหตุ (Defensive Driving)',
          preTest: 62,
          postTest: 90,
          statusLabel: 'ผ่าน',
          testDate: '2026-11-25',
          trainingHours: 8,
          note: 'ตัวอย่างรายการเพิ่มใหม่'
        },
        {
          empId: 'EMP004',
          name: employees.find((e) => e.empId === 'EMP004')?.name || 'นายอัครเดช รัตนวุฒิ',
          courseCode: 'FIN-101',
          courseName: courses.find((c) => c.code === 'FIN-101')?.name || 'การคลังและการงบประมาณภาคบริการขนส่ง',
          preTest: 42,
          postTest: 82,
          statusLabel: 'ผ่าน',
          testDate: '2026-11-26',
          trainingHours: 8,
          note: 'ตัวอย่างรายการแก้ไขคะแนนหลังสอบแก้ตัว'
        },
        {
          empId: 'EMP006',
          name: employees.find((e) => e.empId === 'EMP006')?.name || 'นายธนกฤต ชัยมงคล',
          courseCode: 'ECO-101',
          courseName: courses.find((c) => c.code === 'ECO-101')?.name || 'การประหยัดพลังงานและการขับขี่เชิงอนุรักษ์ (Eco-Drive)',
          preTest: 58,
          postTest: 86,
          statusLabel: 'เรียนสำเร็จ',
          testDate: '2026-11-27',
          trainingHours: 8,
          note: 'ตัวอย่างรายการเพิ่มใหม่'
        }
      ];

      const xlsxBuffer = buildGradesImportTemplateXlsx({
        employees,
        courses,
        sampleRows,
        allowedStatuses: IMPORT_ALLOWED_STATUSES
      });

      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="TBL_REG_Training_Import_Template.xlsx"',
        'Content-Length': xlsxBuffer.length,
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Expose-Headers': 'Content-Disposition'
      });
      res.end(xlsxBuffer);
      return;
    } catch (err) {
      console.error('Template build failed:', err);
      return sendJson(res, 500, { success: false, error: 'ไม่สามารถสร้างไฟล์ Template Excel ได้' });
    }
  }

  // POST /api/grades/import/preview - Dry-run validate & classify rows (Create / Update / Error)
  if (req.method === 'POST' && pathname === '/api/grades/import/preview') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const rows = Array.isArray(payload.rows) ? payload.rows : [];
        if (rows.length === 0) {
          return sendJson(res, 400, {
            success: false,
            error: 'ไม่พบรายการข้อมูลในไฟล์ Excel สำหรับตรวจสอบ'
          });
        }
        const analysis = analyzeGradesImportRows(rows);
        return sendJson(res, 200, {
          success: true,
          allowedStatuses: IMPORT_ALLOWED_STATUSES,
          ...analysis
        });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'ข้อมูล JSON ไม่ถูกต้อง' });
      }
    });
    return;
  }

  // POST /api/grades/import/commit - Atomic commit of validated Create & Update rows into real DB
  if (req.method === 'POST' && pathname === '/api/grades/import/commit') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const rows = Array.isArray(payload.rows) ? payload.rows : [];
        if (rows.length === 0) {
          return sendJson(res, 400, {
            success: false,
            error: 'ไม่พบรายการสำหรับนำเข้าข้อมูล'
          });
        }

        const skipInvalid = Boolean(payload.skipInvalid);
        const analysis = analyzeGradesImportRows(rows);
        if (!skipInvalid && analysis.summary.errorCount > 0) {
          return sendJson(res, 400, {
            success: false,
            error: `พบข้อผิดพลาด ${analysis.summary.errorCount} รายการ กรุณาแก้ไขไฟล์ให้ถูกต้องทั้งหมดก่อนยืนยันนำเข้า`,
            ...analysis
          });
        }
        if (analysis.summary.createCount + analysis.summary.updateCount === 0) {
          if (skipInvalid && analysis.summary.unchangedCount > 0) {
            const unchangedSummary = {
              created: 0,
              updated: 0,
              unchanged: analysis.summary.unchangedCount,
              skipped: analysis.summary.errorCount,
              totalProcessed: 0
            };
            const archivedFile = payload.fileName
              ? archiveUploadedExcelFile({
                  scope: 'grades',
                  fileName: payload.fileName,
                  fileSize: payload.fileSize,
                  fileBase64: payload.fileBase64,
                  rows,
                  summary: unchangedSummary,
                  uploadedBy: payload.uploadedBy
                })
              : null;
            return sendJson(res, 200, {
              success: true,
              message: `บันทึกไฟล์แล้ว ข้อมูลในไฟล์ตรงกับฐานข้อมูลเดิมทั้งหมด (${analysis.summary.unchangedCount} รายการ)`,
              summary: unchangedSummary,
              archivedFile,
              data: employeeGrades
            });
          }
          return sendJson(res, 400, {
            success: false,
            error:
              analysis.summary.errorCount > 0
                ? `ไม่พบแถวข้อมูลที่สมบูรณ์สำหรับบันทึก (พบข้อผิดพลาด ${analysis.summary.errorCount} รายการ)`
                : 'ไม่มีรายการเพิ่มใหม่หรือแก้ไขที่เปลี่ยนแปลงจากข้อมูลเดิมในระบบ'
          });
        }

        const nextGrades = employeeGrades.map((g) => ({ ...g }));
        let nextId = nextGrades.reduce((max, g) => Math.max(max, Number(g.id) || 0), 0) + 1;
        let createdCount = 0;
        let updatedCount = 0;

        for (const item of analysis.rows) {
          if (item.action === 'error') continue;
          if (item.action === 'create') {
            nextGrades.unshift({
              id: nextId++,
              ...item.normalized
            });
            createdCount++;
          } else if (item.action === 'update') {
            const targetIdx = nextGrades.findIndex(
              (g) =>
                String(g.empId || '').toUpperCase() === item.normalized.empId.toUpperCase() &&
                String(g.courseCode || '').toUpperCase() === item.normalized.courseCode.toUpperCase()
            );
            if (targetIdx !== -1) {
              const prev = nextGrades[targetIdx];
              nextGrades[targetIdx] = {
                ...prev,
                ...item.normalized,
                id: prev.id,
                note: item.normalized.note !== '' ? item.normalized.note : prev.note
              };
              updatedCount++;
            }
          }
        }

        saveGradesToDiskAtomic(nextGrades);
        employeeGrades = nextGrades;

        const skippedCount = analysis.summary.errorCount;
        const gradeSummary = {
          created: createdCount,
          updated: updatedCount,
          unchanged: analysis.summary.unchangedCount,
          skipped: skippedCount,
          totalProcessed: createdCount + updatedCount
        };
        const archivedFile = payload.fileName
          ? archiveUploadedExcelFile({
              scope: 'grades',
              fileName: payload.fileName,
              fileSize: payload.fileSize,
              fileBase64: payload.fileBase64,
              rows,
              summary: gradeSummary,
              uploadedBy: payload.uploadedBy
            })
          : null;

        const skipNote = skippedCount > 0 ? `, ข้ามแถวไม่สมบูรณ์ ${skippedCount} รายการ` : '';
        return sendJson(res, 200, {
          success: true,
          message: `นำเข้าข้อมูลผลการเรียนสำเร็จ (เพิ่มใหม่ ${createdCount} รายการ, แก้ไข ${updatedCount} รายการ${skipNote})`,
          summary: gradeSummary,
          archivedFile,
          data: employeeGrades
        });
      } catch (err) {
        console.error('Grades import commit failed (rolled back):', err);
        return sendJson(res, 500, {
          success: false,
          error: 'เกิดข้อผิดพลาดระหว่างบันทึกข้อมูลลงฐานข้อมูล ระบบยกเลิกการบันทึกทั้งหมดเพื่อป้องกันข้อมูลค้าง'
        });
      }
    });
    return;
  }

  // GET /api/grades - Get employee exam grades
  if (req.method === 'GET' && pathname === '/api/grades') {
    let list = [...employeeGrades];

    const search = (parsedUrl.query.search || '').trim().toLowerCase();
    if (search) {
      list = list.filter((item) =>
        item.empId.toLowerCase().includes(search) ||
        item.name.toLowerCase().includes(search) ||
        (item.courseCode || '').toLowerCase().includes(search) ||
        item.courseName.toLowerCase().includes(search) ||
        item.dept.toLowerCase().includes(search)
      );
    }

    const course = (parsedUrl.query.course || '').trim();
    if (course && course !== 'all') {
      list = list.filter((item) => item.courseName === course || item.courseCode === course);
    }

    const status = (parsedUrl.query.status || '').trim();
    if (status && status !== 'all') {
      list = list.filter((item) => item.status === status);
    }

    const passedCount = employeeGrades.filter((g) => g.status === 'passed').length;
    const failedCount = employeeGrades.filter((g) => g.status === 'failed').length;

    return sendJson(res, 200, {
      success: true,
      total: employeeGrades.length,
      passedCount,
      failedCount,
      data: list
    });
  }

  // POST /api/grades - Add single or multiple grade records (Manual / Bulk)
  if (req.method === 'POST' && pathname === '/api/grades') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const records = Array.isArray(payload.records) ? payload.records : [payload];
        const nextGrades = employeeGrades.map((g) => ({ ...g }));
        let nextId = nextGrades.reduce((max, g) => Math.max(max, Number(g.id) || 0), 0) + 1;
        const courses = buildCourseCatalog();
        const employees = getUnifiedEmployeeDirectory();
        const saved = [];

        for (const rec of records) {
          const empId = String(rec.empId || '').trim();
          const empInfo = employees.find((e) => e.empId.toUpperCase() === empId.toUpperCase());
          const courseInfo = courses.find(
            (c) =>
              (rec.courseCode && c.code.toUpperCase() === String(rec.courseCode).toUpperCase()) ||
              c.name === String(rec.courseName || '').trim()
          );
          const preTest = Number(rec.preTest) || 0;
          const postTest = Number(rec.postTest) || 0;
          const isPassed = postTest >= 70;
          const dateObj =
            parseStrictImportDate(rec.postTestDate || rec.testDate) ||
            parseStrictImportDate(new Date().toISOString().slice(0, 10));

          const newRec = {
            id: nextId++,
            empId: empInfo?.empId || empId,
            name: rec.name || empInfo?.name || empId,
            initial: (rec.name || empInfo?.name || 'พน').replace(/^(นาย|นางสาว|นาง)\s*/, '').slice(0, 2),
            dept: rec.dept || empInfo?.dept || 'ฝ่ายปฏิบัติการขนส่ง',
            regional: rec.regional || empInfo?.regional || 'สำนักงานใหญ่',
            courseCode: courseInfo?.code || rec.courseCode || 'GRD-000',
            courseName: courseInfo?.name || rec.courseName || '-',
            courseDetail: rec.courseDetail || `${courseInfo?.code || 'TBL'} • คะแนนเต็ม 100`,
            preTest,
            postTest,
            diff: postTest - preTest,
            status: isPassed ? 'passed' : 'failed',
            statusLabel: isPassed ? 'ผ่าน' : 'ไม่ผ่าน',
            preTestDate: rec.preTestDate || dateObj.iso,
            postTestDate: rec.postTestDate || dateObj.iso,
            rawTestDate: dateObj.iso,
            testDate: dateObj.thai,
            trainingHours: Number(rec.trainingHours) || courseInfo?.totalHours || 8,
            note: String(rec.note || '').trim(),
            badgeVariant: isPassed ? 'blue' : 'red'
          };
          nextGrades.unshift(newRec);
          saved.push(newRec);
        }

        saveGradesToDiskAtomic(nextGrades);
        employeeGrades = nextGrades;
        return sendJson(res, 201, {
          success: true,
          message: `บันทึกข้อมูลผลการเรียนสำเร็จ ${saved.length} รายการ`,
          data: saved,
          allGrades: employeeGrades
        });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // PATCH /api/grades/:id - Update score
  if (req.method === 'PATCH' && pathname.startsWith('/api/grades/')) {
    const id = pathname.replace('/api/grades/', '').trim();
    const item = employeeGrades.find((g) => String(g.id) === id || g.empId.toLowerCase() === id.toLowerCase());
    if (!item) {
      return sendJson(res, 404, { success: false, error: 'Grade record not found' });
    }

    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const updates = JSON.parse(body || '{}');
        if (updates.preTest !== undefined) item.preTest = Number(updates.preTest);
        if (updates.postTest !== undefined) {
          item.postTest = Number(updates.postTest);
          item.diff = item.postTest - item.preTest;
          item.status = item.postTest >= 70 ? 'passed' : 'failed';
          item.statusLabel = item.status === 'passed' ? 'ผ่าน' : 'ไม่ผ่าน';
          item.badgeVariant = item.status === 'passed' ? 'blue' : 'red';
        }
        if (updates.status) {
          item.status = updates.status;
          item.statusLabel = updates.statusLabel || (updates.status === 'passed' ? 'ผ่าน' : 'ไม่ผ่าน');
          item.badgeVariant = item.status === 'passed' ? 'blue' : 'red';
        }
        if (updates.courseName !== undefined) {
          item.courseName = updates.courseName;
          const courseMatch = buildCourseCatalog().find((c) => c.name === updates.courseName);
          if (courseMatch) {
            item.courseCode = courseMatch.code;
            item.courseDetail = `${courseMatch.code} • คะแนนเต็ม 100`;
          }
        }
        if (updates.preTestDate !== undefined) item.preTestDate = updates.preTestDate;
        if (updates.postTestDate !== undefined) {
          item.postTestDate = updates.postTestDate;
          const dp = parseStrictImportDate(updates.postTestDate);
          item.testDate = dp ? dp.thai : updates.postTestDate;
          if (dp) item.rawTestDate = dp.iso;
        }
        if (updates.trainingHours !== undefined) item.trainingHours = Number(updates.trainingHours) || 8;
        if (updates.note !== undefined) item.note = String(updates.note);

        saveGradesToDiskAtomic(employeeGrades);
        return sendJson(res, 200, { success: true, message: 'บันทึกคะแนนสอบสำเร็จ', data: item });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // DELETE /api/grades/:id - Delete grade record
  if (req.method === 'DELETE' && pathname.startsWith('/api/grades/')) {
    const id = pathname.replace('/api/grades/', '').trim();
    const prevLen = employeeGrades.length;
    const nextGrades = employeeGrades.filter((g) => String(g.id) !== id);
    if (nextGrades.length === prevLen) {
      return sendJson(res, 404, { success: false, error: 'Grade record not found' });
    }
    saveGradesToDiskAtomic(nextGrades);
    employeeGrades = nextGrades;
    return sendJson(res, 200, { success: true, message: 'ลบข้อมูลผลการเรียนสำเร็จ', id });
  }

  // =========================================================================
  // REGISTRATIONS API (Real JSON Disk Persistence: backend/data/registrations.json)
  // =========================================================================
  if (req.method === 'GET' && pathname === '/api/registrations') {
    return sendJson(res, 200, {
      success: true,
      total: employeeRegistrations.length,
      data: employeeRegistrations
    });
  }

  if (req.method === 'PATCH' && pathname.startsWith('/api/registrations/')) {
    const id = pathname.replace('/api/registrations/', '').trim();
    const item = employeeRegistrations.find((r) => String(r.id) === id);
    if (!item) {
      return sendJson(res, 404, { success: false, error: 'Registration record not found' });
    }
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const updates = JSON.parse(body || '{}');
        if (updates.status) item.status = updates.status;
        if (updates.statusLabel) item.statusLabel = updates.statusLabel;
        if (updates.note !== undefined) item.note = String(updates.note);
        if (updates.rawDate) {
          const dp = parseStrictImportDate(updates.rawDate);
          if (dp) {
            item.rawDate = dp.iso;
            item.regDate = dp.thai;
          }
        }
        saveRegistrationsToDiskAtomic(employeeRegistrations);
        return sendJson(res, 200, {
          success: true,
          message: 'อัปเดตสถานะการลงทะเบียนสำเร็จ',
          data: item,
          allData: employeeRegistrations
        });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/registrations/')) {
    const id = pathname.replace('/api/registrations/', '').trim();
    const prevLen = employeeRegistrations.length;
    const nextList = employeeRegistrations.filter((r) => String(r.id) !== id);
    if (nextList.length === prevLen) {
      return sendJson(res, 404, { success: false, error: 'Registration record not found' });
    }
    saveRegistrationsToDiskAtomic(nextList);
    employeeRegistrations = nextList;
    return sendJson(res, 200, {
      success: true,
      message: 'ลบรายการลงทะเบียนสำเร็จ',
      id,
      allData: employeeRegistrations
    });
  }

  // =========================================================================
  // SHARED EXCEL IMPORT API (Registration & Training Status - SINGLE TEMPLATE)
  // File: TBL_REG_Shared_Registration_Status_Template.xlsx
  // =========================================================================
  if (req.method === 'GET' && pathname === '/api/shared-import/template') {
    try {
      const employees = getUnifiedEmployeeDirectory();
      const courses = buildCourseCatalog();
      const emp1 = employees.find((e) => e.empId === 'EMP001') || employees[0];
      const emp2 = employees.find((e) => e.empId === 'EMP002') || employees[1] || emp1;
      const emp3 = employees.find((e) => e.empId === 'EMP004') || employees[2] || emp1;

      const course1 = courses.find((c) => c.code === 'SEC-101') || courses[0];
      const course2 = courses.find((c) => c.code === 'TRN-101') || courses[1] || course1;
      const course3 = courses.find((c) => c.code === 'TRN-103') || courses[2] || course1;

      const sampleRows = [
        {
          seq: 1,
          empId: emp1 ? emp1.empId : 'EMP001',
          employeeName: emp1 ? emp1.name : 'นายสมชาย ใจดี',
          courseCode: course1 ? course1.code : 'SEC-101',
          courseName: course1 ? course1.name : 'ความปลอดภัยในการทำงาน',
          registrationStatus: 'ลงทะเบียน',
          learningStatus: 'เรียนเสร็จ',
          registrationDate: '2026-11-05',
          completedDate: '2026-11-20',
          expiryDate: '2027-11-20',
          note: 'ตัวอย่าง: ข้อมูลครบทั้งลงทะเบียนและสถานะการเรียนรู้'
        },
        {
          seq: 2,
          empId: emp2 ? emp2.empId : 'EMP002',
          employeeName: emp2 ? emp2.name : 'นางสาวกนกพร วารีศรี',
          courseCode: course2 ? course2.code : 'TRN-101',
          courseName: course2 ? course2.name : 'การใช้งานเครื่องมือเบื้องต้น เพื่อการทำงาน',
          registrationStatus: 'ลงทะเบียน',
          learningStatus: 'กำลังเรียน',
          registrationDate: '2026-11-10',
          completedDate: '',
          expiryDate: '',
          note: 'ตัวอย่าง: อยู่ระหว่างการอบรม'
        },
        {
          seq: 3,
          empId: emp3 ? emp3.empId : 'EMP004',
          employeeName: emp3 ? emp3.name : 'นายอัครเดช รัตนวุฒิ',
          courseCode: course3 ? course3.code : 'TRN-103',
          courseName: course3 ? course3.name : 'การใช้โปรแกรมเบื้องต้น',
          registrationStatus: 'ไม่ลงทะเบียน',
          learningStatus: 'ยังไม่เรียน',
          registrationDate: '',
          completedDate: '',
          expiryDate: '',
          note: 'ตัวอย่าง: ยังไม่ได้ลงทะเบียนและยังไม่เริ่มเรียน'
        }
      ];

      const xlsxBuffer = buildSharedRegStatusTemplateXlsx({
        employees,
        courses,
        sampleRows
      });

      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="TBL_REG_Shared_Registration_Status_Template.xlsx"',
        'Content-Length': xlsxBuffer.length,
        'Access-Control-Allow-Origin': '*',
        'Cache-Control': 'no-store'
      });
      res.end(xlsxBuffer);
      return;
    } catch (err) {
      console.error('Failed to generate shared template:', err);
      return sendJson(res, 500, {
        success: false,
        error: 'ไม่สามารถสร้างไฟล์ Template กลางได้ กรุณาลองใหม่อีกครั้ง'
      });
    }
  }

  // POST /api/shared-import/preview - Scoped dry-run validation (NEVER saves to DB)
  if (req.method === 'POST' && pathname === '/api/shared-import/preview') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const scope = String(payload.scope || '').trim();
        if (scope !== 'registration' && scope !== 'training_status') {
          return sendJson(res, 400, {
            success: false,
            error: 'กรุณาระบุขอบเขตการนำเข้าให้ถูกต้อง (registration หรือ training_status)'
          });
        }
        const rows = Array.isArray(payload.rows) ? payload.rows : [];
        if (rows.length === 0) {
          return sendJson(res, 400, {
            success: false,
            error: 'ไม่พบแถวข้อมูลในไฟล์ Excel กรุณาตรวจสอบไฟล์และลองใหม่อีกครั้ง'
          });
        }
        const analysis = analyzeSharedRegStatusRows(scope, rows);
        return sendJson(res, 200, {
          success: true,
          ...analysis
        });
      } catch (err) {
        return sendJson(res, 400, {
          success: false,
          error: 'ข้อมูลคำขอไม่ถูกต้อง: ' + (err.message || 'Invalid JSON')
        });
      }
    });
    return;
  }

  // POST /api/shared-import/commit - Scoped atomic commit (strictly isolated per menu!)
  if (req.method === 'POST' && pathname === '/api/shared-import/commit') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const scope = String(payload.scope || '').trim();
        if (scope !== 'registration' && scope !== 'training_status') {
          return sendJson(res, 400, {
            success: false,
            error: 'กรุณาระบุขอบเขตการนำเข้าให้ถูกต้อง (registration หรือ training_status)'
          });
        }
        const rows = Array.isArray(payload.rows) ? payload.rows : [];
        if (rows.length === 0) {
          return sendJson(res, 400, { success: false, error: 'ไม่มีข้อมูลสำหรับนำเข้า' });
        }

        const skipInvalid = Boolean(payload.skipInvalid);

        // Re-validate strictly on server before writing anything
        const analysis = analyzeSharedRegStatusRows(scope, rows);
        if (!skipInvalid && analysis.summary.errorCount > 0) {
          return sendJson(res, 400, {
            success: false,
            error: `พบข้อผิดพลาด ${analysis.summary.errorCount} รายการ กรุณาแก้ไขไฟล์ Excel ให้ถูกต้องก่อนยืนยันการนำเข้า`,
            ...analysis
          });
        }

        if (analysis.summary.createCount + analysis.summary.updateCount === 0) {
          if (skipInvalid && analysis.summary.unchangedCount > 0) {
            const summaryObj = {
              created: 0,
              updated: 0,
              unchanged: analysis.summary.unchangedCount,
              skipped: analysis.summary.errorCount,
              totalInDatabase:
                scope === 'registration' ? employeeRegistrations.length : employeeTrainings.length
            };
            const archivedFile = payload.fileName
              ? archiveUploadedExcelFile({
                  scope,
                  fileName: payload.fileName,
                  fileSize: payload.fileSize,
                  fileBase64: payload.fileBase64,
                  rows,
                  summary: summaryObj,
                  uploadedBy: payload.uploadedBy
                })
              : null;
            return sendJson(res, 200, {
              success: true,
              scope,
              message: `บันทึกไฟล์แล้ว ข้อมูลในไฟล์ตรงกับฐานข้อมูลเดิมทั้งหมด (${analysis.summary.unchangedCount} รายการ)`,
              summary: summaryObj,
              archivedFile,
              data: scope === 'registration' ? employeeRegistrations : employeeTrainings
            });
          }
          return sendJson(res, 400, {
            success: false,
            error:
              analysis.summary.errorCount > 0
                ? `ไม่พบแถวข้อมูลที่สมบูรณ์สำหรับบันทึก (พบข้อผิดพลาด ${analysis.summary.errorCount} รายการ)`
                : 'ไม่มีรายการใหม่หรือรายการที่มีการเปลี่ยนแปลงสำหรับบันทึก',
            ...analysis
          });
        }

        const skipped = analysis.summary.errorCount;

        if (scope === 'registration') {
          // STRICT ISOLATION: Mutate ONLY employeeRegistrations & registrations.json
          const nextRegs = employeeRegistrations.map((r) => ({ ...r }));
          const keyIndexMap = new Map();
          nextRegs.forEach((r, idx) => {
            const k = `${String(r.empId || '').toUpperCase()}::${String(r.courseCode || '').toUpperCase()}`;
            keyIndexMap.set(k, idx);
          });

          let nextId = nextRegs.reduce((max, r) => Math.max(max, Number(r.id) || 0), 0) + 1;
          let created = 0;
          let updated = 0;
          let unchanged = 0;

          const avatarPalettes = [
            { bg: 'from-sky-500 to-blue-600', light: 'bg-blue-50 text-blue-700 border-blue-200' },
            { bg: 'from-emerald-500 to-teal-600', light: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
            { bg: 'from-indigo-500 to-purple-600', light: 'bg-indigo-50 text-indigo-700 border-indigo-200' },
            { bg: 'from-amber-500 to-orange-600', light: 'bg-amber-50 text-amber-700 border-amber-200' }
          ];

          for (const item of analysis.rows) {
            if (item.action === 'error') continue;
            const n = item.normalized;
            const key = `${n.empId.toUpperCase()}::${n.courseCode.toUpperCase()}`;

            if (item.action === 'unchanged') {
              unchanged++;
              continue;
            }

            if (item.action === 'update' && keyIndexMap.has(key)) {
              const targetIdx = keyIndexMap.get(key);
              const existing = nextRegs[targetIdx];
              // Preserve untouched fields (courseBatch, type, hours, avatar, etc.)
              nextRegs[targetIdx] = {
                ...existing,
                name: n.employeeName || existing.name,
                dept: n.dept && n.dept !== '-' ? n.dept : existing.dept,
                courseName: n.courseName || existing.courseName,
                status: n.registrationStatus,
                statusLabel: n.registrationStatusLabel,
                rawDate: n.rawRegistrationDate || existing.rawDate,
                regDate: n.rawRegistrationDate ? n.registrationDate : existing.regDate,
                note: n.note !== '' ? n.note : existing.note || '',
                updatedAt: new Date().toISOString()
              };
              updated++;
            } else if (item.action === 'create') {
              const pal = avatarPalettes[nextId % avatarPalettes.length];
              const cleanInit =
                String(n.employeeName || 'พข')
                  .replace(/^(นาย|นางสาว|นาง)\s*/, '')
                  .slice(0, 2) || 'พข';
              const newRec = {
                id: nextId++,
                empId: n.empId,
                name: n.employeeName,
                initial: cleanInit,
                avatarBg: pal.bg,
                avatarLight: pal.light,
                dept: n.dept,
                courseName: n.courseName,
                courseBatch: `${n.courseCode} • นำเข้าจาก Excel`,
                courseCode: n.courseCode,
                regDate: n.rawRegistrationDate ? n.registrationDate : '-',
                rawDate: n.rawRegistrationDate || new Date().toISOString().slice(0, 10),
                status: n.registrationStatus,
                statusLabel: n.registrationStatusLabel,
                type: 'หลักสูตรอบรม TBL',
                hours: n.totalHours || 12,
                note: n.note || '',
                updatedAt: new Date().toISOString()
              };
              nextRegs.unshift(newRec);
              keyIndexMap.clear();
              nextRegs.forEach((r, idx) => {
                keyIndexMap.set(
                  `${String(r.empId || '').toUpperCase()}::${String(r.courseCode || '').toUpperCase()}`,
                  idx
                );
              });
              created++;
            }
          }

          saveRegistrationsToDiskAtomic(nextRegs);
          employeeRegistrations = nextRegs;

          const regSummary = {
            created,
            updated,
            unchanged,
            skipped,
            totalInDatabase: employeeRegistrations.length
          };
          const archivedFile = payload.fileName
            ? archiveUploadedExcelFile({
                scope: 'registration',
                fileName: payload.fileName,
                fileSize: payload.fileSize,
                fileBase64: payload.fileBase64,
                rows,
                summary: regSummary,
                uploadedBy: payload.uploadedBy
              })
            : null;

          const regSkipNote = skipped > 0 ? `, ข้ามแถวไม่สมบูรณ์ ${skipped} รายการ` : '';
          return sendJson(res, 200, {
            success: true,
            scope: 'registration',
            message: `นำเข้าข้อมูลการลงทะเบียนสำเร็จ (เพิ่มใหม่ ${created} รายการ, แก้ไข ${updated} รายการ${regSkipNote})`,
            summary: regSummary,
            archivedFile,
            data: employeeRegistrations
          });
        } else {
          // Scope === 'training_status'
          // STRICT ISOLATION: Mutate ONLY employeeTrainings & trainings.json
          const nextTrainings = employeeTrainings.map((t) => ({ ...t }));
          const keyIndexMap = new Map();
          nextTrainings.forEach((t, idx) => {
            const k = `${String(t.empId || '').toUpperCase()}::${String(t.courseCode || '').toUpperCase()}`;
            keyIndexMap.set(k, idx);
          });

          let nextId = nextTrainings.reduce((max, t) => Math.max(max, Number(t.id) || 0), 0) + 1;
          let created = 0;
          let updated = 0;
          let unchanged = 0;

          for (const item of analysis.rows) {
            if (item.action === 'error') continue;
            const n = item.normalized;
            const key = `${n.empId.toUpperCase()}::${n.courseCode.toUpperCase()}`;

            if (item.action === 'unchanged') {
              unchanged++;
              continue;
            }

            const computeProgress = (status, existingProgress) => {
              if (status === 'completed') return 100;
              if (status === 'not_started') return 0;
              if (typeof existingProgress === 'number' && existingProgress > 0 && existingProgress < 100) {
                return existingProgress;
              }
              return 50;
            };

            if (item.action === 'update' && keyIndexMap.has(key)) {
              const targetIdx = keyIndexMap.get(key);
              const existing = nextTrainings[targetIdx];
              const nextProg = computeProgress(n.learningStatus, existing.progress);
              const totalHrs = Number(existing.totalHours) || n.totalHours || 16;
              const nextHrsCompleted =
                n.learningStatus === 'completed'
                  ? totalHrs
                  : n.learningStatus === 'not_started'
                  ? 0
                  : existing.hoursCompleted > 0 && existing.hoursCompleted < totalHrs
                  ? existing.hoursCompleted
                  : Math.round(totalHrs * (nextProg / 100));

              // Preserve untouched training details (instructor, location, courseBatch, gradeScore, startDate, etc.)
              nextTrainings[targetIdx] = {
                ...existing,
                name: n.employeeName || existing.name,
                dept: n.dept && n.dept !== '-' ? n.dept : existing.dept,
                regional: n.regional && n.regional !== '-' ? n.regional : existing.regional,
                courseName: n.courseName || existing.courseName,
                status: n.learningStatus,
                statusLabel: n.learningStatusLabel,
                progress: nextProg,
                hoursCompleted: nextHrsCompleted,
                completedDate: n.rawCompletedDate ? n.completedDate : existing.completedDate || '',
                rawCompletedDate: n.rawCompletedDate || existing.rawCompletedDate || '',
                expiryDate: n.rawExpiryDate ? n.expiryDate : existing.expiryDate || '',
                rawExpiryDate: n.rawExpiryDate || existing.rawExpiryDate || '',
                note: n.note !== '' ? n.note : existing.note || '',
                updatedAt: new Date().toISOString()
              };
              updated++;
            } else if (item.action === 'create') {
              const nextProg = computeProgress(n.learningStatus, null);
              const totalHrs = n.totalHours || 16;
              const nextHrsCompleted = Math.round(totalHrs * (nextProg / 100));
              const cleanInit =
                String(n.employeeName || 'พข')
                  .replace(/^(นาย|นางสาว|นาง)\s*/, '')
                  .slice(0, 2) || 'พข';
              const now = new Date();
              const newRec = {
                id: nextId++,
                empId: n.empId,
                name: n.employeeName,
                initial: cleanInit,
                dept: n.dept,
                branch: n.branch || 'สำนักงานใหญ่ TBL',
                regional: n.regional && n.regional !== '-' ? n.regional : 'สำนักงานใหญ่',
                courseName: n.courseName,
                courseBatch: 'รุ่นที่ 1/2569',
                courseCode: n.courseCode,
                startDate: formatThaiShortDate(now),
                rawStartDate: now.toISOString().slice(0, 10),
                progress: nextProg,
                status: n.learningStatus,
                statusLabel: n.learningStatusLabel,
                hoursCompleted: nextHrsCompleted,
                totalHours: totalHrs,
                instructor: 'วิทยากรประจำหลักสูตร TBL',
                location: 'ศูนย์ฝึกอบรม TBL Academy',
                gradeScore: null,
                completedDate: n.rawCompletedDate ? n.completedDate : '',
                rawCompletedDate: n.rawCompletedDate || '',
                expiryDate: n.rawExpiryDate ? n.expiryDate : '',
                rawExpiryDate: n.rawExpiryDate || '',
                note: n.note || '',
                updatedAt: new Date().toISOString()
              };
              nextTrainings.unshift(newRec);
              keyIndexMap.clear();
              nextTrainings.forEach((t, idx) => {
                keyIndexMap.set(
                  `${String(t.empId || '').toUpperCase()}::${String(t.courseCode || '').toUpperCase()}`,
                  idx
                );
              });
              created++;
            }
          }

          saveTrainingsToDisk(nextTrainings);
          employeeTrainings = nextTrainings;

          const trnSummary = {
            created,
            updated,
            unchanged,
            skipped,
            totalInDatabase: employeeTrainings.length
          };
          const archivedFile = payload.fileName
            ? archiveUploadedExcelFile({
                scope: 'training_status',
                fileName: payload.fileName,
                fileSize: payload.fileSize,
                fileBase64: payload.fileBase64,
                rows,
                summary: trnSummary,
                uploadedBy: payload.uploadedBy
              })
            : null;

          const trnSkipNote = skipped > 0 ? `, ข้ามแถวไม่สมบูรณ์ ${skipped} รายการ` : '';
          return sendJson(res, 200, {
            success: true,
            scope: 'training_status',
            message: `นำเข้าข้อมูลสถานะการอบรมสำเร็จ (เพิ่มใหม่ ${created} รายการ, แก้ไข ${updated} รายการ${trnSkipNote})`,
            summary: trnSummary,
            archivedFile,
            data: employeeTrainings
          });
        }
      } catch (err) {
        console.error('Shared Excel import commit error:', err);
        return sendJson(res, 500, {
          success: false,
          error: 'เกิดข้อผิดพลาดระหว่างการบันทึกข้อมูล: ' + (err.message || 'Server error')
        });
      }
    });
    return;
  }

  // =========================================================================
  // UPLOADED EXCEL FILES ARCHIVE API (List / View Content / Download / Delete)
  // =========================================================================
  if (req.method === 'GET' && pathname === '/api/import-files') {
    const scopeFilter = String(parsedUrl.query?.scope || 'all').trim();
    const filtered =
      scopeFilter && scopeFilter !== 'all'
        ? uploadedImportFiles.filter((f) => f.scope === scopeFilter)
        : uploadedImportFiles;
    const list = filtered.map((f) => ({
      id: f.id,
      fileName: f.fileName,
      hasBinaryFile: Boolean(f.hasBinaryFile),
      scope: f.scope,
      scopeLabel: f.scopeLabel,
      fileSize: f.fileSize,
      rowCount: f.rowCount,
      summary: f.summary,
      uploadedBy: f.uploadedBy,
      uploadedAt: f.uploadedAt
    }));
    return sendJson(res, 200, {
      success: true,
      total: list.length,
      data: list
    });
  }

  if (req.method === 'GET' && pathname.startsWith('/api/import-files/') && pathname.endsWith('/content')) {
    const id = pathname.replace('/api/import-files/', '').replace('/content', '').trim();
    const target = uploadedImportFiles.find((f) => f.id === id);
    if (!target) {
      return sendJson(res, 404, { success: false, error: 'ไม่พบไฟล์ที่ต้องการเปิดดู' });
    }
    return sendJson(res, 200, {
      success: true,
      file: {
        id: target.id,
        fileName: target.fileName,
        scope: target.scope,
        scopeLabel: target.scopeLabel,
        fileSize: target.fileSize,
        rowCount: target.rowCount,
        summary: target.summary,
        uploadedBy: target.uploadedBy,
        uploadedAt: target.uploadedAt
      },
      rows: Array.isArray(target.previewRows) ? target.previewRows : []
    });
  }

  if (req.method === 'GET' && pathname.startsWith('/api/import-files/') && pathname.endsWith('/download')) {
    const id = pathname.replace('/api/import-files/', '').replace('/download', '').trim();
    const target = uploadedImportFiles.find((f) => f.id === id);
    if (!target || !target.storedName) {
      return sendJson(res, 404, { success: false, error: 'ไม่พบไฟล์ต้นฉบับบนเซิร์ฟเวอร์' });
    }
    const fullPath = path.join(UPLOADS_DIR, path.basename(target.storedName));
    if (!fs.existsSync(fullPath)) {
      return sendJson(res, 404, { success: false, error: 'ไฟล์ต้นฉบับถูกลบออกจากดิสก์แล้ว' });
    }
    const fileBuf = fs.readFileSync(fullPath);
    const encodedName = encodeURIComponent(target.fileName || 'import.xlsx');
    res.writeHead(200, {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'Content-Disposition': `attachment; filename="TBL_REG_Import.xlsx"; filename*=UTF-8''${encodedName}`,
      'Content-Length': fileBuf.length,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store'
    });
    res.end(fileBuf);
    return;
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/import-files/')) {
    const id = pathname.replace('/api/import-files/', '').trim();
    const target = uploadedImportFiles.find((f) => f.id === id);
    if (!target) {
      return sendJson(res, 404, { success: false, error: 'ไม่พบไฟล์ที่ต้องการลบ' });
    }
    if (target.storedName) {
      const fullPath = path.join(UPLOADS_DIR, path.basename(target.storedName));
      try {
        if (fs.existsSync(fullPath)) fs.unlinkSync(fullPath);
      } catch (e) {
        console.warn('Could not unlink uploaded file:', e);
      }
    }
    uploadedImportFiles = uploadedImportFiles.filter((f) => f.id !== id);
    saveImportFilesToDiskAtomic(uploadedImportFiles);
    return sendJson(res, 200, {
      success: true,
      message: `ลบไฟล์ "${target.fileName}" ออกจากคลังแล้ว`,
      id
    });
  }

  // =========================================================================
  // SYSTEM SETTINGS API (Persisted to backend/data/system_settings.json)
  // =========================================================================
  if (req.method === 'GET' && pathname === '/api/system-settings') {
    return sendJson(res, 200, {
      success: true,
      data: systemSettings
    });
  }

  if (req.method === 'PUT' && pathname === '/api/system-settings') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const rawPct =
          payload.fontScalePercent !== undefined
            ? Number(payload.fontScalePercent)
            : systemSettings.fontScalePercent;
        const clampedPct = Number.isFinite(rawPct)
          ? Math.max(80, Math.min(140, Math.round(rawPct / 5) * 5))
          : 100;
        const safeScope =
          payload.fontScaleScope === 'admin_only' || payload.fontScaleScope === 'all_system'
            ? payload.fontScaleScope
            : systemSettings.fontScaleScope || 'all_system';

        const nextSettings = {
          ...systemSettings,
          fontScalePercent: clampedPct,
          fontScaleScope: safeScope,
          generalSettings: payload.generalSettings
            ? { ...systemSettings.generalSettings, ...payload.generalSettings }
            : systemSettings.generalSettings,
          regSettings: payload.regSettings
            ? { ...systemSettings.regSettings, ...payload.regSettings }
            : systemSettings.regSettings,
          notifSettings: payload.notifSettings
            ? { ...systemSettings.notifSettings, ...payload.notifSettings }
            : systemSettings.notifSettings,
          securitySettings: payload.securitySettings
            ? { ...systemSettings.securitySettings, ...payload.securitySettings }
            : systemSettings.securitySettings,
          competencyUrl:
            payload.competencyUrl !== undefined
              ? String(payload.competencyUrl).trim()
              : systemSettings.competencyUrl,
          updatedAt: new Date().toISOString()
        };

        saveSystemSettingsToDiskAtomic(nextSettings);
        systemSettings = nextSettings;

        return sendJson(res, 200, {
          success: true,
          message: 'บันทึกการตั้งค่าระบบเรียบร้อยแล้ว',
          data: systemSettings
        });
      } catch (err) {
        return sendJson(res, 400, {
          success: false,
          error: 'ข้อมูลการตั้งค่าไม่ถูกต้อง: ' + (err.message || 'Invalid JSON')
        });
      }
    });
    return;
  }

  // =========================================================================
  // PDPA & TERMS DOCUMENTS API (Upload / Preview / Download / Sync to User)
  // =========================================================================
  if (req.method === 'GET' && pathname === '/api/terms') {
    const activeDoc =
      termsStore.documents.find((d) => d.isCurrentActive && d.status === 'published') ||
      termsStore.documents.find((d) => d.status === 'published') ||
      termsStore.documents[0] ||
      null;
    return sendJson(res, 200, {
      success: true,
      data: termsStore.documents,
      activeDoc,
      acceptanceLogs: termsStore.acceptanceLogs
    });
  }

  if (req.method === 'GET' && pathname.startsWith('/api/terms/files/')) {
    const rawName = decodeURIComponent(pathname.replace('/api/terms/files/', '').trim());
    const safeName = path.basename(rawName);
    const fullPath = path.join(PDPA_UPLOADS_DIR, safeName);
    if (!safeName || !fs.existsSync(fullPath)) {
      return sendJson(res, 404, { success: false, error: 'ไม่พบไฟล์เอกสาร PDPA บนเซิร์ฟเวอร์' });
    }
    const ownerDoc = termsStore.documents.find((d) => d.storedName === safeName);
    const ext = path.extname(safeName).replace(/^\./, '').toLowerCase();
    const contentType = ownerDoc?.fileType || getPdpaMimeType(ext);
    const forceDownload = parsedUrl.query?.download === '1' || parsedUrl.query?.download === 'true';
    const downloadName = ownerDoc?.fileName || safeName;
    const encodedName = encodeURIComponent(downloadName);
    const fileBuf = fs.readFileSync(fullPath);

    res.writeHead(200, {
      'Content-Type': contentType,
      'Content-Disposition': `${forceDownload ? 'attachment' : 'inline'}; filename="PDPA_Document.${ext || 'pdf'}"; filename*=UTF-8''${encodedName}`,
      'Content-Length': fileBuf.length,
      'Access-Control-Allow-Origin': '*',
      'Cache-Control': 'no-store'
    });
    res.end(fileBuf);
    return;
  }

  if (req.method === 'POST' && pathname === '/api/terms') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const title = String(payload.title || '').trim();
        if (!title) {
          return sendJson(res, 400, { success: false, error: 'กรุณาระบุชื่อเอกสารข้อตกลง / PDPA' });
        }

        const docId = `PDPA-${Date.now()}`;
        let fileMeta = {
          hasFile: false,
          fileName: '',
          storedName: null,
          fileType: '',
          fileSize: 0,
          fileExt: '',
          fileUrl: ''
        };

        if (payload.fileBase64 && payload.fileName) {
          fileMeta = savePdpaBinaryFile({
            docId,
            fileName: payload.fileName,
            fileType: payload.fileType,
            fileBase64: payload.fileBase64
          });
        }

        const setAsActive = Boolean(payload.isCurrentActive);
        const nextStatus = setAsActive ? 'published' : (payload.status || 'published');

        const newDoc = {
          id: docId,
          title,
          category: payload.category || 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
          subtitle: String(payload.subtitle || '').trim() || (fileMeta.hasFile ? `เอกสารแนบ ${fileMeta.fileName}` : 'เอกสารข้อกำหนดและเงื่อนไข PDPA'),
          effectiveDate: String(payload.effectiveDate || '').trim() || formatThaiShortDate(new Date()),
          status: nextStatus,
          isCurrentActive: setAsActive,
          editedBy: String(payload.editedBy || 'ผู้ดูแลระบบ TBL').trim(),
          lastEdited: formatThaiShortDate(new Date()),
          acceptedCount: 0,
          totalTarget: Number(payload.totalTarget) || 1252,
          content: String(payload.content || '').trim(),
          ...fileMeta,
          updatedAt: new Date().toISOString()
        };

        let nextDocs = termsStore.documents;
        if (setAsActive) {
          nextDocs = nextDocs.map((d) => ({ ...d, isCurrentActive: false }));
        }
        nextDocs = [newDoc, ...nextDocs];

        termsStore = { ...termsStore, documents: nextDocs };
        saveTermsStoreToDiskAtomic(termsStore);

        return sendJson(res, 201, {
          success: true,
          message: `อัปโหลดเอกสาร "${newDoc.title}" เรียบร้อยแล้ว`,
          data: newDoc,
          documents: termsStore.documents
        });
      } catch (err) {
        return sendJson(res, 400, {
          success: false,
          error: err.message || 'ไม่สามารถบันทึกเอกสารได้'
        });
      }
    });
    return;
  }

  if (req.method === 'PATCH' && pathname.startsWith('/api/terms/') && pathname.endsWith('/activate')) {
    const id = decodeURIComponent(pathname.replace('/api/terms/', '').replace('/activate', '').trim());
    const target = termsStore.documents.find((d) => String(d.id) === String(id));
    if (!target) {
      return sendJson(res, 404, { success: false, error: 'ไม่พบเอกสารที่ต้องการตั้งเป็นฉบับปัจจุบัน' });
    }
    termsStore = {
      ...termsStore,
      documents: termsStore.documents.map((d) => ({
        ...d,
        isCurrentActive: String(d.id) === String(id),
        status: String(d.id) === String(id) ? 'published' : d.status,
        lastEdited: String(d.id) === String(id) ? formatThaiShortDate(new Date()) : d.lastEdited
      }))
    };
    saveTermsStoreToDiskAtomic(termsStore);
    const updatedDoc = termsStore.documents.find((d) => String(d.id) === String(id));
    return sendJson(res, 200, {
      success: true,
      message: `ตั้ง "${updatedDoc.title}" เป็นเอกสาร PDPA ฉบับปัจจุบันที่แสดงหน้าผู้ใช้แล้ว`,
      data: updatedDoc,
      documents: termsStore.documents
    });
  }

  if (req.method === 'POST' && pathname.startsWith('/api/terms/') && pathname.endsWith('/accept')) {
    const id = decodeURIComponent(pathname.replace('/api/terms/', '').replace('/accept', '').trim());
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const target = termsStore.documents.find((d) => String(d.id) === String(id));
        if (!target) {
          return sendJson(res, 404, { success: false, error: 'ไม่พบเอกสารที่ต้องการยืนยันความยินยอม' });
        }

        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        const newLog = {
          id: Date.now(),
          docId: target.id,
          docTitle: target.title,
          name: String(payload.name || 'พนักงาน TBL').trim(),
          code: String(payload.code || 'EMP001').trim(),
          dept: String(payload.dept || 'ฝ่ายปฏิบัติการ').trim(),
          date: formatThaiShortDate(now),
          time: `${hh}:${mm} น.`,
          ip: req.socket?.remoteAddress || '10.20.1.15',
          status: 'ยอมรับแล้ว'
        };

        const alreadyAcceptedByUser = termsStore.acceptanceLogs.some(
          (l) => String(l.docId) === String(target.id) && String(l.code) === String(newLog.code)
        );

        const nextDocs = termsStore.documents.map((d) =>
          String(d.id) === String(id)
            ? {
                ...d,
                acceptedCount: alreadyAcceptedByUser ? d.acceptedCount : Math.min((d.totalTarget || 1252), (d.acceptedCount || 0) + 1)
              }
            : d
        );

        const nextLogs = [newLog, ...termsStore.acceptanceLogs].slice(0, 300);
        termsStore = { documents: nextDocs, acceptanceLogs: nextLogs };
        saveTermsStoreToDiskAtomic(termsStore);

        return sendJson(res, 200, {
          success: true,
          message: 'บันทึกการยอมรับเอกสาร PDPA เรียบร้อยแล้ว',
          log: newLog,
          documents: termsStore.documents
        });
      } catch (err) {
        return sendJson(res, 400, { success: false, error: err.message || 'Invalid JSON' });
      }
    });
    return;
  }

  if (req.method === 'PUT' && pathname.startsWith('/api/terms/')) {
    const id = decodeURIComponent(pathname.replace('/api/terms/', '').trim());
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const payload = JSON.parse(body || '{}');
        const existing = termsStore.documents.find((d) => String(d.id) === String(id));
        if (!existing) {
          return sendJson(res, 404, { success: false, error: 'ไม่พบเอกสารที่ต้องการแก้ไข' });
        }

        let fileMeta = {
          hasFile: Boolean(existing.hasFile),
          fileName: existing.fileName || '',
          storedName: existing.storedName || null,
          fileType: existing.fileType || '',
          fileSize: existing.fileSize || 0,
          fileExt: existing.fileExt || '',
          fileUrl: existing.fileUrl || ''
        };

        if (payload.removeFile && existing.storedName) {
          deletePdpaBinaryFile(existing.storedName);
          fileMeta = {
            hasFile: false,
            fileName: '',
            storedName: null,
            fileType: '',
            fileSize: 0,
            fileExt: '',
            fileUrl: ''
          };
        }

        if (payload.fileBase64 && payload.fileName) {
          if (existing.storedName) {
            deletePdpaBinaryFile(existing.storedName);
          }
          fileMeta = savePdpaBinaryFile({
            docId: existing.id,
            fileName: payload.fileName,
            fileType: payload.fileType,
            fileBase64: payload.fileBase64
          });
        }

        const setAsActive = payload.isCurrentActive !== undefined ? Boolean(payload.isCurrentActive) : existing.isCurrentActive;
        const nextStatus = setAsActive ? 'published' : (payload.status || existing.status);

        const updated = {
          ...existing,
          title: payload.title !== undefined ? String(payload.title).trim() : existing.title,
          category: payload.category !== undefined ? payload.category : existing.category,
          subtitle: payload.subtitle !== undefined ? String(payload.subtitle).trim() : existing.subtitle,
          effectiveDate: payload.effectiveDate !== undefined ? String(payload.effectiveDate).trim() : existing.effectiveDate,
          status: nextStatus,
          isCurrentActive: setAsActive,
          editedBy: payload.editedBy ? String(payload.editedBy).trim() : existing.editedBy,
          lastEdited: formatThaiShortDate(new Date()),
          content: payload.content !== undefined ? String(payload.content) : existing.content,
          ...fileMeta,
          updatedAt: new Date().toISOString()
        };

        const nextDocs = termsStore.documents.map((d) => {
          if (String(d.id) === String(id)) return updated;
          return setAsActive ? { ...d, isCurrentActive: false } : d;
        });

        termsStore = { ...termsStore, documents: nextDocs };
        saveTermsStoreToDiskAtomic(termsStore);

        return sendJson(res, 200, {
          success: true,
          message: `อัปเดตเอกสาร "${updated.title}" เรียบร้อยแล้ว`,
          data: updated,
          documents: termsStore.documents
        });
      } catch (err) {
        return sendJson(res, 400, {
          success: false,
          error: err.message || 'ไม่สามารถแก้ไขเอกสารได้'
        });
      }
    });
    return;
  }

  if (req.method === 'DELETE' && pathname.startsWith('/api/terms/')) {
    const id = decodeURIComponent(pathname.replace('/api/terms/', '').trim());
    const target = termsStore.documents.find((d) => String(d.id) === String(id));
    if (!target) {
      return sendJson(res, 404, { success: false, error: 'ไม่พบเอกสารที่ต้องการลบ' });
    }
    if (target.storedName) {
      deletePdpaBinaryFile(target.storedName);
    }
    let nextDocs = termsStore.documents.filter((d) => String(d.id) !== String(id));
    if (target.isCurrentActive && nextDocs.length > 0) {
      const fallbackPub = nextDocs.find((d) => d.status === 'published');
      if (fallbackPub) {
        nextDocs = nextDocs.map((d) =>
          String(d.id) === String(fallbackPub.id) ? { ...d, isCurrentActive: true } : d
        );
      }
    }
    termsStore = { ...termsStore, documents: nextDocs };
    saveTermsStoreToDiskAtomic(termsStore);
    return sendJson(res, 200, {
      success: true,
      message: `ลบเอกสาร "${target.title}" เรียบร้อยแล้ว`,
      documents: termsStore.documents
    });
  }

  // 404 Route
  return sendJson(res, 404, {
    success: false,
    error: 'Endpoint not found',
    availableEndpoints: [
      'GET /api/health',
      'GET /api/schedules',
      'POST /api/schedules',
      'PATCH /api/schedules/:id/status',
      'GET /api/exams',
      'GET /api/stats',
      'GET /api/certifications',
      'GET /api/certifications/:id'
    ]
  });
});

server.listen(PORT, () => {
  console.log(`
================================================================
  🚀 TBL REG Backend Server is running!
  📡 API Base URL:  http://localhost:${PORT}
  📅 Schedules:     http://localhost:${PORT}/api/schedules
  🎓 Exams:         http://localhost:${PORT}/api/exams
  📊 Stats:         http://localhost:${PORT}/api/stats
  🩺 Health check:  http://localhost:${PORT}/api/health
================================================================
`);
});

