import http from 'node:http';
import url from 'node:url';

const PORT = process.env.PORT || 5000;

// Initial Schedule Data matching TBL REG Admin Workspace
let schedules = [
  {
    id: 'SCH-01',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    timeSlot: 'morning',
    code: 'DT-301',
    name: 'ทันตกรรมหัตถการพื้นฐาน',
    sec: 'Sec 1',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: 'ดร.A123',
    room: 'ห้อง DT-LAB 2',
    time: '09:00–12:00 น.',
    hasSlides: true,
    slideUrl: 'DT301-Lec01-Intro.pdf',
    status: 'scheduled',
    capacity: 45,
    enrolled: 42
  },
  {
    id: 'EMPTY-01',
    day: 'จันทร์',
    dayEn: 'Monday',
    dayIndex: 1,
    timeSlot: 'afternoon',
    isEmpty: true,
    emptyNote: 'ไม่มีการเรียนการสอน (ช่วงค้นคว้าอิสระ)'
  },
  {
    id: 'SCH-02',
    day: 'อังคาร',
    dayEn: 'Tuesday',
    dayIndex: 2,
    timeSlot: 'morning',
    code: 'DT-412',
    name: 'ทันตกรรมประดิษฐ์ขั้นสูง',
    sec: 'Sec 1',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: 'ดร. A256',
    room: 'ห้อง DT-LAB 1',
    time: '09:00–12:00 น.',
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
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'อ.A035',
    room: 'ห้อง IT-302',
    time: '13:00–16:00 น.',
    hasSlides: true,
    slideUrl: 'IT204-SystemAnalysis-Ch3.pdf',
    status: 'scheduled',
    capacity: 60,
    enrolled: 56
  },
  {
    id: 'EMPTY-02',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'morning',
    isEmpty: true,
    emptyNote: 'ช่วงเตรียมงานภาคปฏิบัติ'
  },
  {
    id: 'SCH-04',
    day: 'พุธ',
    dayEn: 'Wednesday',
    dayIndex: 3,
    timeSlot: 'afternoon',
    code: 'SC-101',
    name: 'เคมีทั่วไป 1',
    sec: 'Sec 2',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: 'ผู้สอน A01',
    room: 'ห้อง SC-LAB 1',
    time: '13:00–16:00 น.',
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
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'ดร.A369',
    room: 'ห้อง COM-LAB 4',
    time: '09:00–12:00 น.',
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
    sec: 'Sec 1',
    category: 'บริหารธุรกิจ & Logistics',
    instructor: 'ดร.A265',
    room: 'ห้อง BA-105',
    time: '13:00–16:00 น.',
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
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'ผู้สอน A02',
    room: 'ห้อง IT-401',
    time: '09:00–12:00 น.',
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
    sec: 'Sec 1',
    category: 'เทคโนโลยีสารสนเทศ IT',
    instructor: 'อ.A025',
    room: 'ห้อง COM-LAB 2',
    time: '13:00–16:00 น.',
    hasSlides: false,
    status: 'cancelled',
    capacity: 55,
    enrolled: 51,
    cancelReason: 'ยกเลิกการสอน'
  }
];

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

// Employee Exam Grades Database (Prepared for MySQL / TBL Database Migration)
const employeeGrades = [
  {
    id: 1,
    empId: 'EMP002',
    name: 'ผู้ใช้งาน1',
    initial: 'ผ1',
    dept: 'แผนกวิเคราะห์ข้อมูล',
    courseName: 'การวิเคราะห์ข้อมูลเบื้องต้น',
    courseDetail: 'หลักสูตรอบรม • คะแนนเต็ม 100',
    preTest: 55,
    postTest: 88,
    diff: 33,
    status: 'passed',
    statusLabel: 'ผ่าน',
    testDate: '5 พ.ย. 2569',
    badgeVariant: 'blue'
  },
  {
    id: 2,
    empId: 'EMP001',
    name: 'ผู้ใช้งาน2',
    initial: 'ผ2',
    dept: 'ฝ่ายปฏิบัติการ',
    courseName: 'ความปลอดภัยในการทำงาน',
    courseDetail: 'หลักสูตรอบรม • คะแนนเต็ม 100',
    preTest: 60,
    postTest: 92,
    diff: 32,
    status: 'passed',
    statusLabel: 'ผ่าน',
    testDate: '4 พ.ย. 2569',
    badgeVariant: 'blue'
  },
  {
    id: 3,
    empId: 'EMP003',
    name: 'ผู้ใช้งาน3',
    initial: 'ผ3',
    dept: 'แผนกพัฒนาระบบ',
    courseName: 'การวิเคราะห์และออกแบบระบบ',
    courseDetail: 'IT-204 • กลุ่มเรียน 1',
    preTest: 68,
    postTest: 90,
    diff: 22,
    status: 'passed',
    statusLabel: 'ผ่าน',
    testDate: '4 พ.ย. 2569',
    badgeVariant: 'blue'
  },
  {
    id: 4,
    empId: 'EMP004',
    name: 'ผู้ใช้งาน4',
    initial: 'ผ4',
    dept: 'ฝ่ายการเงิน',
    courseName: 'การคลังและการงบประมาณภาครัฐ',
    courseDetail: '002212-1 • กลุ่มเรียน 1',
    preTest: 42,
    postTest: 65,
    diff: 23,
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    testDate: '3 พ.ย. 2569',
    badgeVariant: 'red'
  },
  {
    id: 5,
    empId: 'EMP005',
    name: 'ผู้ใช้งาน5',
    initial: 'ผ5',
    dept: 'วิศวกรรมความปลอดภัย',
    courseName: 'ความปลอดภัยในการทำงาน',
    courseDetail: 'หลักสูตรอบรม • คะแนนเต็ม 100',
    preTest: 72,
    postTest: 96,
    diff: 24,
    status: 'passed',
    statusLabel: 'ผ่าน',
    testDate: '3 พ.ย. 2569',
    badgeVariant: 'blue'
  },
  {
    id: 6,
    empId: 'EMP007',
    name: 'ผู้ใช้งาน6',
    initial: 'ผ6',
    dept: 'บริหารฐานข้อมูล',
    courseName: 'ระบบจัดการฐานข้อมูล',
    courseDetail: 'CP-320 • กลุ่มเรียน 1',
    preTest: 64,
    postTest: 86,
    diff: 22,
    status: 'passed',
    statusLabel: 'ผ่าน',
    testDate: '2 พ.ย. 2569',
    badgeVariant: 'blue'
  },
  {
    id: 7,
    empId: 'EMP008',
    name: 'ผู้ใช้งาน7',
    initial: 'ผ7',
    dept: 'แผนกวิเคราะห์ข้อมูล',
    courseName: 'การวิเคราะห์ข้อมูลเบื้องต้น',
    courseDetail: 'หลักสูตรอบรม • คะแนนเต็ม 100',
    preTest: 48,
    postTest: 62,
    diff: 14,
    status: 'failed',
    statusLabel: 'ไม่ผ่าน',
    testDate: '2 พ.ย. 2569',
    badgeVariant: 'red'
  },
  {
    id: 8,
    empId: 'EMP001',
    name: 'ผู้ใช้งาน8',
    initial: 'ผ8',
    dept: 'บริหารทรัพยากรบุคคล',
    courseName: 'ภาวะผู้นำและการจัดการความขัดแย้งในองค์กร',
    courseDetail: '002401-4 • กลุ่มเรียน 2',
    preTest: 56,
    postTest: 80,
    diff: 24,
    status: 'passed',
    statusLabel: 'ผ่าน',
    testDate: '30 ต.ค. 2569',
    badgeVariant: 'blue'
  }
];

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

  // 2. GET Schedules
  if (pathname === '/api/schedules' && method === 'GET') {
    const activeCount = schedules.filter((s) => !s.isEmpty).length;
    return sendJson(res, 200, {
      success: true,
      semester: 'ภาค 1/2568',
      totalCourses: activeCount,
      data: schedules
    });
  }

  // 3. POST new schedule
  if (pathname === '/api/schedules' && method === 'POST') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      try {
        const item = JSON.parse(body);
        const newItem = {
          id: `SCH-${Date.now().toString().slice(-4)}`,
          day: item.day,
          dayEn: item.day === 'จันทร์' ? 'Monday' : item.day === 'อังคาร' ? 'Tuesday' : item.day === 'พุธ' ? 'Wednesday' : item.day === 'พฤหัส' ? 'Thursday' : 'Friday',
          timeSlot: item.timeSlot,
          code: item.code.toUpperCase(),
          name: item.name,
          sec: item.sec || 'Sec 1',
          category: item.category || 'เทคโนโลยีสารสนเทศ IT',
          instructor: item.instructor,
          room: item.room,
          time: item.timeSlot === 'morning' ? '09:00–12:00 น.' : '13:00–16:00 น.',
          hasSlides: Boolean(item.hasSlides),
          status: 'scheduled',
          capacity: Number(item.capacity) || 50,
          enrolled: 0
        };

        // Remove empty placeholder on same slot if any
        schedules = schedules.filter(
          (s) => !(s.day === newItem.day && s.timeSlot === newItem.timeSlot)
        );
        schedules.push(newItem);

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

  // 4. PATCH toggle status
  if (pathname.startsWith('/api/schedules/') && pathname.endsWith('/status') && method === 'PATCH') {
    const parts = pathname.split('/');
    const id = parts[3];
    const target = schedules.find((s) => s.id === id);
    if (!target) {
      return sendJson(res, 404, { success: false, error: 'Schedule not found' });
    }

    target.status = target.status === 'scheduled' ? 'cancelled' : 'scheduled';
    target.cancelReason = target.status === 'cancelled' ? 'ปรับเปลี่ยนตามคำขอของผู้สอน' : undefined;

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
          item.statusLabel = updates.status === 'completed' ? 'อบรมสำเร็จ' : updates.status === 'in_progress' ? 'กำลังอบรม' : 'รอประเมิน';
        }
        if (updates.gradeScore !== undefined) item.gradeScore = updates.gradeScore;
        return sendJson(res, 200, { success: true, message: 'บันทึกการเปลี่ยนแปลงสำเร็จ', data: item });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
  }

  // GET /api/grades - Get employee exam grades
  if (req.method === 'GET' && pathname === '/api/grades') {
    let list = [...employeeGrades];

    // Filter by search (empId, name, courseName, dept)
    const search = (parsedUrl.query.search || '').trim().toLowerCase();
    if (search) {
      list = list.filter((item) =>
        item.empId.toLowerCase().includes(search) ||
        item.name.toLowerCase().includes(search) ||
        item.courseName.toLowerCase().includes(search) ||
        item.dept.toLowerCase().includes(search)
      );
    }

    // Filter by course
    const course = (parsedUrl.query.course || '').trim();
    if (course && course !== 'all') {
      list = list.filter((item) => item.courseName === course);
    }

    // Filter by status ('passed' | 'failed' | 'all')
    const status = (parsedUrl.query.status || '').trim();
    if (status && status !== 'all') {
      list = list.filter((item) => item.status === status);
    }

    return sendJson(res, 200, {
      success: true,
      total: 1288,
      passedCount: 1046,
      failedCount: 242,
      data: list
    });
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
          item.statusLabel = updates.status === 'passed' ? 'ผ่าน' : 'ไม่ผ่าน';
          item.badgeVariant = item.status === 'passed' ? 'blue' : 'red';
        }
        return sendJson(res, 200, { success: true, message: 'บันทึกคะแนนสอบสำเร็จ', data: item });
      } catch (e) {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON payload' });
      }
    });
    return;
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

