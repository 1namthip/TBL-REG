# -*- coding: utf-8 -*-
import sys

with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

# =========================================================================
# 1. Restore COURSE_CATALOG, INSTRUCTORS_LIST, ROOMS_LIST
# =========================================================================
orig_catalogs = """const COURSE_CATALOG = [
  { code: 'DT-301', name: 'ทันตกรรมหัตถการพื้นฐาน', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'DT-302', name: 'ปฏิบัติการทันตกรรมประดิษฐ์บูรณาการ', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'DT-412', name: 'ทันตกรรมประดิษฐ์ขั้นสูง', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'IT-204', name: 'การวิเคราะห์และออกแบบระบบ', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'SC-101', name: 'เคมีทั่วไป 1', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'CP-212', name: 'การเขียนโปรแกรมเชิงวัตถุ', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'BA-108', name: 'การจัดการธุรกิจและนวัตกรรม', category: 'บริหารธุรกิจ & Logistics' },
  { code: 'BA-390', name: 'สัมมนาการบริหารและกลยุทธ์องค์กร', category: 'บริหารธุรกิจ & Logistics' },
  { code: 'CP-215', name: 'โครงสร้างข้อมูลและอัลกอริทึม', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'CP-320', name: 'ระบบจัดการฐานข้อมูล', category: 'เทคโนโลยีสารสนเทศ IT' },
  { code: 'LG-101', name: 'การจัดการโลจิสติกส์และห่วงโซ่อุปทาน', category: 'บริหารธุรกิจ & Logistics' },
  { code: 'DT-205', name: 'ชีววิทยาช่องปากเบื้องต้น', category: 'ทันตกรรม / วิทยาศาสตร์' },
  { code: 'CP-401', name: 'ปัญญาประดิษฐ์และวิทยาการข้อมูล', category: 'เทคโนโลยีสารสนเทศ IT' }
];

// Available Instructors List
const INSTRUCTORS_LIST = [
  'ดร.A123',
  'ดร. A256',
  'อ.A035',
  'ผู้สอน A01',
  'ดร.A369',
  'ดร.A265',
  'ผู้สอน A02',
  'อ.A025',
  'ดร.สมชาย ใจดี',
  'ผศ.ดร.วิภาดา รัตนกุล'
];

// Available Classrooms & Labs List
const ROOMS_LIST = [
  'DT-LAB 1',
  'DT-LAB 2',
  'IT-302',
  'IT-401',
  'SC-LAB 1',
  'COM-LAB 2',
  'COM-LAB 4',
  'BA-105',
  'AUD-101'
];"""

p_cat_start = text.find("const COURSE_CATALOG = [")
p_cat_end = text.find("const TIME_OPTIONS = [", p_cat_start)
if p_cat_start != -1 and p_cat_end != -1:
    text = text[:p_cat_start] + orig_catalogs + "\n\n// Available times from 00:00 (Midnight / เที่ยงคืน) to 24:00 in 15-minute intervals\n" + text[p_cat_end:]
    print("1. Restored original COURSE_CATALOG, INSTRUCTORS_LIST, and ROOMS_LIST!")
else:
    print("Could not find COURSE_CATALOG markers:", p_cat_start, p_cat_end)

# =========================================================================
# 2. Remove Thai Localization & Calendar Helpers & ThaiDatePicker
# =========================================================================
p_thai_start = text.find("// Thai Localization & Calendar Helpers")
p_initial_sched = text.find("// Comprehensive Initial Schedule with Morning", p_thai_start)
if p_thai_start != -1 and p_initial_sched != -1:
    text = text[:p_thai_start] + text[p_initial_sched:]
    print("2. Removed Thai Localization & Calendar Helpers & ThaiDatePicker!")
else:
    print("Could not find Thai Helpers markers:", p_thai_start, p_initial_sched)

# =========================================================================
# 3. Restore exact original INITIAL_SCHEDULE and INITIAL_EXAMS
# =========================================================================
with open('exact_7k_schedule.txt', 'r', encoding='utf-8') as f:
    orig_sched_code = f.read()

orig_exams_code = """// Mock Exam Schedule Data for the "ตารางสอบ" Tab
const INITIAL_EXAMS = [
  {
    id: 'EXAM-01',
    date: '28 พ.ย. 2568',
    day: 'จันทร์',
    time: '09:00 - 12:00 น.',
    type: 'สอบกลางภาค (Midterm)',
    code: 'DT-301',
    name: 'ทันตกรรมหัตถการพื้นฐาน',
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
    name: 'การวิเคราะห์และออกแบบระบบ',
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
    name: 'การเขียนโปรแกรมเชิงวัตถุ',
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
    name: 'โครงสร้างข้อมูลและอัลกอริทึม',
    room: 'ห้อง IT-401',
    seats: '52 ที่นั่ง (แถว A1-E11)',
    proctor: 'ผู้สอน A02, ดร.A256',
    status: 'ready'
  }
];"""

p_sched_start = text.find("const INITIAL_SCHEDULE = [")
p_emp_start = text.find("// Mock Employee Master Data for Enterprise Data Table", p_sched_start)
if p_sched_start != -1 and p_emp_start != -1:
    text = text[:p_sched_start] + orig_sched_code + "\n\n" + orig_exams_code + "\n\n" + text[p_emp_start:]
    print("3. Restored original INITIAL_SCHEDULE and INITIAL_EXAMS!")
else:
    print("Could not find INITIAL_SCHEDULE markers:", p_sched_start, p_emp_start)

# =========================================================================
# 4. Restore INITIAL_COURSE_CATALOG_FULL
# =========================================================================
orig_full_cat = """const INITIAL_COURSE_CATALOG_FULL = [
  { code: 'DT-301', name: 'ทันตกรรมหัตถการพื้นฐาน', credits: 3, dept: 'คณะทันตแพทยศาสตร์ / วิทยาศาสตร์สุขภาพ', type: 'วิชาบังคับ', lead: 'ดร.A123', status: 'active' },
  { code: 'DT-302', name: 'ปฏิบัติการทันตกรรมประดิษฐ์บูรณาการ', credits: 4, dept: 'คณะทันตแพทยศาสตร์ / วิทยาศาสตร์สุขภาพ', type: 'วิชาปฏิบัติการ', lead: 'ดร.A123', status: 'active' },
  { code: 'DT-412', name: 'ทันตกรรมประดิษฐ์ขั้นสูง', credits: 3, dept: 'คณะทันตแพทยศาสตร์ / วิทยาศาสตร์สุขภาพ', type: 'วิชาเอกเลือก', lead: 'ดร. A256', status: 'active' },
  { code: 'IT-204', name: 'การวิเคราะห์และออกแบบระบบ', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'อ.A035', status: 'active' },
  { code: 'SC-101', name: 'เคมีทั่วไป 1', credits: 3, dept: 'ภาควิชาวิทยาศาสตร์พื้นฐาน', type: 'วิชาพื้นฐาน', lead: 'ผู้สอน A01', status: 'active' },
  { code: 'CP-212', name: 'การเขียนโปรแกรมเชิงวัตถุ', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'ดร.A369', status: 'active' },
  { code: 'BA-108', name: 'การจัดการธุรกิจและนวัตกรรม', credits: 3, dept: 'สำนักบริหารธุรกิจ & โลจิสติกส์', type: 'วิชาแกน', lead: 'ดร.A265', status: 'active' },
  { code: 'BA-390', name: 'สัมมนาการบริหารและกลยุทธ์องค์กร', credits: 2, dept: 'สำนักบริหารธุรกิจ & โลจิสติกส์', type: 'สัมมนาวิชาการ', lead: 'ผศ.ดร.วิภาดา', status: 'active' },
  { code: 'CP-215', name: 'โครงสร้างข้อมูลและอัลกอริทึม', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'ผู้สอน A02', status: 'active' },
  { code: 'CP-320', name: 'ระบบจัดการฐานข้อมูล', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาแกน', lead: 'อ.A025', status: 'active' },
  { code: 'CP-401', name: 'ปัญญาประดิษฐ์และวิทยาการข้อมูล', credits: 3, dept: 'สำนักเทคโนโลยีสารสนเทศ IT', type: 'วิชาเอกเลือก', lead: 'ดร.สมชาย', status: 'active' }
];"""

p_full_start = text.find("const INITIAL_COURSE_CATALOG_FULL = [")
p_comp_start = text.find("export default function AdminSchedule", p_full_start)
if p_full_start != -1 and p_comp_start != -1:
    text = text[:p_full_start] + orig_full_cat + "\n\n" + text[p_comp_start:]
    print("4. Restored original INITIAL_COURSE_CATALOG_FULL!")
else:
    print("Could not find INITIAL_COURSE_CATALOG_FULL markers:", p_full_start, p_comp_start)

# =========================================================================
# 5. Remove Calendar states and restore original states & handlers
# =========================================================================
p_cal_states = text.find("  // Monthly Calendar Navigation & Controls")
p_add_marker = text.find("  // 2. Add Schedule Modal (media_1794536606638_3403849b.jpg)", p_cal_states)
if p_cal_states != -1 and p_add_marker != -1:
    text = text[:p_cal_states] + text[p_add_marker:]
    print("5. Removed calendar state variables!")

orig_states_and_handlers = """  // 2. Add Schedule Modal (media_1794536606638_3403849b.jpg)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addFormData, setAddFormData] = useState({
    courseName: '',
    courseId: '',
    code: '',
    name: '',
    sec: 'Sec 1',
    category: '',
    instructor: '',
    day: 'จันทร์',
    startTime: '09:00',
    endTime: '12:00',
    room: '',
    slideUrl: ''
  });

  // 3. Edit Schedule Modal (media_1794536622987_9b892437.jpg)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [selectedCourseForEdit, setSelectedCourseForEdit] = useState(null);
  const [editFormData, setEditFormData] = useState({
    id: '',
    courseCode: '',
    courseName: '',
    name: '',
    sec: 'Sec 1',
    category: '',
    instructor: '',
    day: 'จันทร์',
    startTime: '09:00',
    endTime: '12:00',
    room: '',
    slideUrl: ''
  });

  // Open Add Schedule Modal (Modal 2)
  const handleOpenAddModal = () => {
    setAddFormData({
      courseName: '',
      courseId: '',
      code: '',
      name: '',
      sec: 'Sec 1',
      category: '',
      instructor: '',
      day: 'จันทร์',
      startTime: '09:00',
      endTime: '12:00',
      room: '',
      slideUrl: ''
    });
    setIsAddModalOpen(true);
  };

  // Open Course Detail Modal (Modal 1)
  const handleOpenDetailModal = (course) => {
    if (!course || course.isEmpty) return;
    setSelectedCourseForDetail(course);
    setIsDetailModalOpen(true);
  };

  // Open Edit Schedule Modal (Modal 3)
  const handleOpenEditModal = (course) => {
    if (!course) return;
    const timeParts = (course.time || '').replace(' น.', '').split(/[–-]/);
    const start = timeParts[0] ? timeParts[0].trim() : '09:00';
    const end = timeParts[1] ? timeParts[1].trim() : '12:00';

    setSelectedCourseForEdit(course);
    setEditFormData({
      id: course.id,
      courseCode: course.code,
      courseName: `${course.code} ${course.name}`,
      name: course.name,
      sec: course.sec || 'Sec 1',
      category: course.category || '',
      instructor: course.instructor || '',
      day: course.day || 'จันทร์',
      startTime: course.startTime || start,
      endTime: course.endTime || end,
      room: cleanRoom(course.room),
      slideUrl: course.slideUrl || ''
    });
    setIsEditModalOpen(true);
  };

  // Save Add Schedule (Modal 2)
  const handleSaveAddSchedule = (e) => {
    e.preventDefault();
    const courseText = (addFormData.courseName || addFormData.name || addFormData.code || '').trim();
    const instructorText = (addFormData.instructor || '').trim();
    if (!courseText || !instructorText) {
      alert('กรุณากรอกชื่อรายวิชา และชื่อผู้สอนให้ครบถ้วน');
      return;
    }

    // Parse Code and Name from typed text
    let code = '';
    let name = '';
    const match = courseText.match(/^([A-Za-z0-9]+-[A-Za-z0-9]+)\s*(.*)$/);
    if (match) {
      code = match[1].toUpperCase();
      name = match[2].trim() || code;
    } else {
      const parts = courseText.split(/\s+/);
      if (parts[0] && parts[0].length <= 8 && parts[0].match(/^[A-Za-z0-9-]+$/)) {
        code = parts[0].toUpperCase();
        name = parts.slice(1).join(' ') || code;
      } else {
        code = `SUB-${Math.floor(100 + Math.random() * 900)}`;
        name = courseText;
      }
    }

    const [sH, sM] = (addFormData.startTime || '09:00').split(':').map(Number);
    const startDec = (isNaN(sH) ? 9 : sH) + ((sM || 0) / 60);
    const isEvening = startDec >= 17;
    const isMiddaySpan = startDec >= 12 && startDec < 13;
    const isEarly = startDec < 8.5;
    const newTimeSlot = isEvening ? 'evening' : isEarly ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
    const newFormattedTime = `${addFormData.startTime || '09:00'}–${addFormData.endTime || '12:00'} น.`;

    const newScheduleItem = {
      id: `SCH-${Date.now().toString().slice(-4)}`,
      day: addFormData.day,
      dayEn:
        addFormData.day === 'จันทร์'
          ? 'Monday'
          : addFormData.day === 'อังคาร'
          ? 'Tuesday'
          : addFormData.day === 'พุธ'
          ? 'Wednesday'
          : addFormData.day === 'พฤหัส'
          ? 'Thursday'
          : 'Friday',
      dayIndex:
        addFormData.day === 'จันทร์'
          ? 1
          : addFormData.day === 'อังคาร'
          ? 2
          : addFormData.day === 'พุธ'
          ? 3
          : addFormData.day === 'พฤหัส'
          ? 4
          : 5,
      timeSlot: newTimeSlot,
      code,
      name,
      sec: addFormData.sec || 'Sec 1',
      category: addFormData.category || 'ทันตกรรม / วิทยาศาสตร์',
      instructor: instructorText,
      room: addFormData.room ? (addFormData.room.startsWith('ห้อง') ? addFormData.room : `ห้อง ${cleanRoom(addFormData.room)}`) : 'ห้อง DT-LAB 2',
      time: newFormattedTime,
      startTime: addFormData.startTime || '09:00',
      endTime: addFormData.endTime || '12:00',
      isEvening,
      isMiddaySpan,
      hasSlides: Boolean(addFormData.slideUrl),
      slideUrl: addFormData.slideUrl || 'https://example.com/slides'
    };

    setSchedules((prev) => [newScheduleItem, ...prev]);
    setIsAddModalOpen(false);
    showToast(`เพิ่มรายวิชา ${code} ${name} สำเร็จ`);
  };

  // Save Edit Schedule (Modal 3)
  const handleSaveEditSchedule = (e) => {
    e.preventDefault();
    const courseText = (editFormData.courseName || editFormData.name || editFormData.courseCode || '').trim();
    const instructorText = (editFormData.instructor || '').trim();
    if (!courseText || !instructorText) {
      alert('กรุณากรอกชื่อรายวิชา และชื่อผู้สอนให้ครบถ้วน');
      return;
    }

    let code = editFormData.courseCode || '';
    let name = editFormData.name || courseText;
    const match = courseText.match(/^([A-Za-z0-9]+-[A-Za-z0-9]+)\s*(.*)$/);
    if (match) {
      code = match[1].toUpperCase();
      name = match[2].trim() || code;
    } else if (courseText) {
      name = courseText;
      if (!code) code = `SUB-${Math.floor(100 + Math.random() * 900)}`;
    }

    const [sH, sM] = (editFormData.startTime || '09:00').split(':').map(Number);
    const startDec = (isNaN(sH) ? 9 : sH) + ((sM || 0) / 60);
    const isEvening = startDec >= 17;
    const isMiddaySpan = startDec >= 12 && startDec < 13;
    const isEarly = startDec < 8.5;
    const newTimeSlot = isEvening ? 'evening' : isEarly ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
    const newFormattedTime = `${editFormData.startTime || '09:00'}–${editFormData.endTime || '12:00'} น.`;

    setSchedules((prev) =>
      prev.map((item) => {
        if (item.id === selectedCourseForEdit.id) {
          return {
            ...item,
            code,
            name,
            category: editFormData.category || item.category,
            sec: editFormData.sec || 'Sec 1',
            instructor: instructorText,
            day: editFormData.day,
            timeSlot: newTimeSlot,
            time: newFormattedTime,
            startTime: editFormData.startTime,
            endTime: editFormData.endTime,
            isEvening,
            isMiddaySpan,
            room: editFormData.room ? (editFormData.room.startsWith('ห้อง') ? editFormData.room : `ห้อง ${cleanRoom(editFormData.room)}`) : item.room,
            hasSlides: Boolean(editFormData.slideUrl),
            slideUrl: editFormData.slideUrl || item.slideUrl
          };
        }
        return item;
      })
    );

    setIsEditModalOpen(false);
    showToast(`บันทึกการแก้ไข ${code} ${name} เรียบร้อยแล้ว`);
  };

  // Delete Schedule Item Completely
  const handleDeleteSchedule = (id) => {
    const courseToDelete = schedules.find((s) => s.id === id);
    if (!courseToDelete) return;
    if (window.confirm(`คุณแน่ใจหรือไม่ว่าต้องการลบตารางสอนวิชา "${courseToDelete.code} ${courseToDelete.name}" ออกจากระบบ?`)) {
      setSchedules((prev) => prev.filter((item) => item.id !== id));
      setIsDetailModalOpen(false);
      showToast(`ลบตารางสอน ${courseToDelete.code} ออกจากผังเรียบร้อยแล้ว`);
    }
  };"""

p_states_start = text.find("  // 2. Add Schedule Modal")
p_del_end = text.find("  // Days list for structured row rendering", p_states_start)
if p_states_start != -1 and p_del_end != -1:
    text = text[:p_states_start] + orig_states_and_handlers + "\n\n" + text[p_del_end:]
    print("6. Restored original modal states and handlers!")
else:
    print("Could not find states and handlers markers:", p_states_start, p_del_end)

# =========================================================================
# 6. Remove getCoursesForDate if present
# =========================================================================
p_helper = text.find("  // Dynamic helper to retrieve courses for any date in the calendar")
if p_helper != -1:
    p_helper_end = text.find("  const DAYS = [", p_helper)
    text = text[:p_helper] + text[p_helper_end:]
    print("7. Removed getCoursesForDate helper!")

# =========================================================================
# 7. Restore manage-schedule section from exact_orig_manage_schedule.txt
# =========================================================================
with open('exact_orig_manage_schedule.txt', 'r', encoding='utf-8') as f:
    orig_schedule_jsx = f.read()

start_marker = ") : activeMenu === 'manage-schedule' ? (\n"
end_marker = "\n            ) : (\n              <AdminModules activeMenu={activeMenu}"

s_pos = text.find(start_marker)
e_pos = text.find(end_marker, s_pos)

if s_pos != -1 and e_pos != -1:
    text = text[:s_pos + len(start_marker)] + orig_schedule_jsx + text[e_pos:]
    print("8. Restored original manage-schedule section!")
else:
    print("Could not find manage-schedule markers:", s_pos, e_pos)

# =========================================================================
# 8. Restore Modal 1 Details & Footer
# =========================================================================
# Restore Modal 1 (Course Details)
p_m1_date = text.find('<span>กำหนดการเรียนและห้องเรียน</span>')
if p_m1_date != -1:
    p_grid = text.find('<div className="grid grid-cols-2 gap-3 text-[17px]">', p_m1_date)
    p_grid_end = text.find('</div>\n            </div>', p_grid)
    orig_m1_grid = """<div className="grid grid-cols-2 gap-3 text-[17px]">
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">วันเรียน:</span>
                  <span className="font-bold text-slate-800">
                    {selectedCourseForDetail.day?.startsWith('วัน') ? selectedCourseForDetail.day : `วัน${selectedCourseForDetail.day}`}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">เวลาเรียน:</span>
                  <span className="font-bold text-slate-800 font-mono">
                    {selectedCourseForDetail.time}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">ห้องเรียน:</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {cleanRoom(selectedCourseForDetail.room)}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">กลุ่มเรียน:</span>
                  <span className="font-bold text-slate-800">
                    {selectedCourseForDetail.sec || 'Sec 1'}
                  </span>
                </div>"""
    text = text[:p_grid] + orig_m1_grid + text[p_grid_end:]
    print("9. Restored Modal 1 details grid!")

# Restore Modal 1 footer edit button
p_m1_edit = text.find("<span>แก้ไขวิชาและตารางเรียน</span>")
if p_m1_edit != -1:
    text = text.replace("<span>แก้ไขวิชาและตารางเรียน</span>", "<span>แก้ไขตารางสอน</span>", 1)
    print("10. Restored Modal 1 edit button text to 'แก้ไขตารางสอน'!")

# =========================================================================
# 9. Restore Modal 2 (Add Modal) and Modal 3 (Edit Modal) Row 2 (Day dropdown)
# =========================================================================
row2_add_old = """              {/* Row 2: Day & Time Range (Dropdown Selector matching Image 1) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4">
                  <label className="text-[18px] font-semibold text-slate-700 mb-1.5 block">
                    เลือกวันเรียน
                  </label>
                  <div className="relative">
                    <select
                      value={addFormData.day}
                      onChange={(e) => setAddFormData({ ...addFormData, day: e.target.value })}
                      required
                      className="w-full px-3.5 py-2 text-[18px] bg-white border border-slate-200 rounded-xl text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer"
                    >
                      <option value="จันทร์">จันทร์</option>
                      <option value="อังคาร">อังคาร</option>
                      <option value="พุธ">พุธ</option>
                      <option value="พฤหัส">พฤหัส</option>
                      <option value="ศุกร์">ศุกร์</option>
                    </select>
                    <ChevronDown className="w-4.5 h-4.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="sm:col-span-8">
                  <label className="text-[18px] font-semibold text-slate-700 mb-1.5 block">
                    เวลาเรียน (เลือกเวลาเริ่มต้น – สิ้นสุด จากเมนู)
                  </label>
                  <TimeRangeSelector
                    value={`${addFormData.startTime || '09:00'}–${addFormData.endTime || '12:00'}`}
                    onChange={(val) => {
                      const clean = (val || '').replace(' น.', '').replace(/\\s+/g, '');
                      const [start, end] = clean.split(/[–-]/);
                      setAddFormData((prev) => ({
                        ...prev,
                        startTime: start || '09:00',
                        endTime: end || '12:00'
                      }));
                    }}
                  />
                </div>
              </div>"""

row2_edit_old = """              {/* Row 2: Day & Time Range (Dropdown Selector matching Image 1) */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-4">
                  <label className="text-[18px] font-semibold text-slate-700 mb-1.5 block">
                    เลือกวันเรียน
                  </label>
                  <div className="relative">
                    <select
                      value={editFormData.day}
                      onChange={(e) => setEditFormData({ ...editFormData, day: e.target.value })}
                      required
                      className="w-full px-3.5 py-2 text-[18px] bg-white border border-slate-200 rounded-xl text-slate-800 appearance-none focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer"
                    >
                      <option value="จันทร์">จันทร์</option>
                      <option value="อังคาร">อังคาร</option>
                      <option value="พุธ">พุธ</option>
                      <option value="พฤหัส">พฤหัส</option>
                      <option value="ศุกร์">ศุกร์</option>
                    </select>
                    <ChevronDown className="w-4.5 h-4.5 text-slate-400 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div className="sm:col-span-8">
                  <label className="text-[18px] font-semibold text-slate-700 mb-1.5 block">
                    เวลาเรียน (เลือกเวลาเริ่มต้น – สิ้นสุด จากเมนู)
                  </label>
                  <TimeRangeSelector
                    value={`${editFormData.startTime || '09:00'}–${editFormData.endTime || '12:00'}`}
                    onChange={(val) => {
                      const clean = (val || '').replace(' น.', '').replace(/\\s+/g, '');
                      const [start, end] = clean.split(/[–-]/);
                      setEditFormData((prev) => ({
                        ...prev,
                        startTime: start || '09:00',
                        endTime: end || '12:00'
                      }));
                    }}
                  />
                </div>
              </div>"""

# Replace in Modal 2 (Add Modal)
idx1 = text.find('label="วันที่เรียน (วัน เดือน ปี พ.ศ.)"')
if idx1 != -1:
    p_start = text.rfind('{/* Row 2:', 0, idx1)
    p_end = text.find('</div>\n              </div>', idx1) + len('</div>\n              </div>')
    text = text[:p_start] + row2_add_old + text[p_end:]
    print('11. Reverted Modal 2 (Add Modal) row 2!')

# Replace in Modal 3 (Edit Modal)
idx2 = text.find('label="วันที่เรียน (วัน เดือน ปี พ.ศ.)"')
if idx2 != -1:
    p_start = text.rfind('{/* Row 2:', 0, idx2)
    p_end = text.find('</div>\n              </div>', idx2) + len('</div>\n              </div>')
    text = text[:p_start] + row2_edit_old + text[p_end:]
    print('12. Reverted Modal 3 (Edit Modal) row 2!')

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(text)

print("Full complete revert executed successfully!")
