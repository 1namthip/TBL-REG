# -*- coding: utf-8 -*-
import sys

with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# =========================================================================
# 1. Add Thai Date Picker & Helpers before INITIAL_SCHEDULE
# =========================================================================
helper_code = '''// Thai Localization & Calendar Helpers
const THAI_MONTH_NAMES = [
  'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
  'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
];

const THAI_DAYS_LIST = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];
const THAI_DAYS_FULL_LIST = ['วันอาทิตย์', 'วันจันทร์', 'วันอังคาร', 'วันพุธ', 'วันพฤหัสบดี', 'วันศุกร์', 'วันเสาร์'];

const getThaiDayFromDateStr = (dateStr) => {
  if (!dateStr) return 'จันทร์';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const d = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    return THAI_DAYS_LIST[d.getDay()] || 'จันทร์';
  }
  return 'จันทร์';
};

const formatThaiDate = (dateStr) => {
  if (!dateStr) return '';
  const parts = dateStr.split('-');
  if (parts.length === 3) {
    const y = parseInt(parts[0], 10);
    const m = parseInt(parts[1], 10) - 1;
    const d = parseInt(parts[2], 10);
    const dateObj = new Date(y, m, d);
    const dayName = THAI_DAYS_FULL_LIST[dateObj.getDay()] || '';
    return `${d} ${THAI_MONTH_NAMES[m]} ${y + 543} (${dayName})`;
  }
  return dateStr;
};

// Thai Date Picker Component with Buddhist Calendar Dropdown Popover
function ThaiDatePicker({ value, onChange, label = 'วันที่เรียน' }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const parsed = useMemo(() => {
    if (!value) return new Date(2026, 10, 18);
    const parts = value.split('-');
    if (parts.length === 3) {
      return new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
    }
    return new Date(2026, 10, 18);
  }, [value]);

  const [viewDate, setViewDate] = useState(new Date(parsed.getFullYear(), parsed.getMonth(), 1));

  useEffect(() => {
    if (value) {
      const parts = value.split('-');
      if (parts.length === 3) {
        setViewDate(new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, 1));
      }
    }
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const viewMonth = viewDate.getMonth();
  const viewYear = viewDate.getFullYear();
  const viewYearBE = viewYear + 543;
  const viewMonthName = THAI_MONTH_NAMES[viewMonth];

  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInM = new Date(viewYear, viewMonth + 1, 0).getDate();
  const prevDaysInM = new Date(viewYear, viewMonth, 0).getDate();

  const daysGrid = [];
  for (let i = firstDay - 1; i >= 0; i--) {
    daysGrid.push({ day: prevDaysInM - i, isCurrent: false, monthOffset: -1 });
  }
  for (let d = 1; d <= daysInM; d++) {
    daysGrid.push({ day: d, isCurrent: true, monthOffset: 0 });
  }
  const remaining = 35 - daysGrid.length > 0 ? 35 - daysGrid.length : 42 - daysGrid.length;
  for (let d = 1; d <= remaining; d++) {
    daysGrid.push({ day: d, isCurrent: false, monthOffset: 1 });
  }

  const handleSelectDay = (dayItem) => {
    let targetYear = viewYear;
    let targetMonth = viewMonth + dayItem.monthOffset;
    if (targetMonth < 0) {
      targetMonth = 11;
      targetYear -= 1;
    } else if (targetMonth > 11) {
      targetMonth = 0;
      targetYear += 1;
    }
    const formatted = `${targetYear}-${String(targetMonth + 1).padStart(2, '0')}-${String(dayItem.day).padStart(2, '0')}`;
    onChange(formatted);
    setIsOpen(false);
  };

  const selectedDayName = getThaiDayFromDateStr(value);
  const displayFormatted = formatThaiDate(value);

  return (
    <div className="relative font-thai" ref={dropdownRef}>
      <label className="text-[18px] font-semibold text-slate-700 mb-1.5 block">
        {label}
      </label>
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-3.5 py-2 text-[18px] bg-white border border-slate-200 rounded-xl text-slate-800 flex items-center justify-between shadow-2xs hover:border-blue-400 focus:border-blue-500 cursor-pointer transition-colors"
      >
        <span className="font-medium text-slate-800 flex items-center gap-2">
          <Calendar className="w-4.5 h-4.5 text-blue-600 shrink-0" />
          <span className="truncate">{displayFormatted || 'เลือกวันที่...'}</span>
        </span>
        <span className="text-[14px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200/70 shrink-0">
          วัน{selectedDayName}
        </span>
      </div>

      {isOpen && (
        <div className="absolute left-0 mt-2 z-50 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-3 animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100">
            <button
              type="button"
              onClick={() => setViewDate(new Date(viewYear, viewMonth - 1, 1))}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-bold text-[17px] text-[#142B4A]">
              {viewMonthName} {viewYearBE}
            </span>
            <button
              type="button"
              onClick={() => setViewDate(new Date(viewYear, viewMonth + 1, 1))}
              className="p-1 rounded-lg hover:bg-slate-100 text-slate-600 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 text-center text-[14px] font-bold text-slate-400 mb-1">
            {['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส'].map((wd) => (
              <div key={wd}>{wd}</div>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1 text-center">
            {daysGrid.map((item, idx) => {
              const isSelected =
                item.isCurrent &&
                parsed.getFullYear() === viewYear &&
                parsed.getMonth() === viewMonth &&
                parsed.getDate() === item.day;

              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelectDay(item)}
                  className={`h-8 w-8 rounded-lg text-[15px] font-semibold flex items-center justify-center transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-blue-600 text-white font-bold shadow-xs'
                      : item.isCurrent
                      ? 'text-slate-800 hover:bg-blue-50 hover:text-blue-600'
                      : 'text-slate-300 hover:bg-slate-50'
                  }`}
                >
                  {item.day}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

// Special Activities from the reference photo (media_1794976080192_19cb9746.jpg)
const CALENDAR_PHOTO_ACTIVITIES = [
  { id: 'ACT-01', date: '2026-11-02', time: '09:00', title: '09:00 ประชุมจัดทำแผนปฏิบัติการประจำ', color: 'bg-[#F59E0B] text-white hover:bg-amber-600' },
  { id: 'ACT-02', date: '2026-11-05', time: '08:30', title: '08:30 ส่งรายงานผลการเรียนกลางภาค', color: 'bg-[#2563EB] text-white hover:bg-blue-700' },
  { id: 'ACT-03', date: '2026-11-08', time: '08:30', title: '08:30 อบรมการใช้งานปฏิทิน', color: 'bg-[#2563EB] text-white hover:bg-blue-700' },
  { id: 'ACT-04', date: '2026-11-09', time: '08:30', title: '08:30 ตรวจสุขภาพนักเรียนประจำปี', color: 'bg-[#7C3AED] text-white hover:bg-purple-700' },
  { id: 'ACT-05', date: '2026-11-09', time: '15:30', title: '15:30 ประชุมประจำเดือนครูและบุคลากร', color: 'bg-[#059669] text-white hover:bg-emerald-700' },
  { id: 'ACT-06', date: '2026-11-12', time: '08:30', title: '08:30 อบรมครูด้านการวัดและประเมิน', color: 'bg-[#2563EB] text-white hover:bg-blue-700' },
  { id: 'ACT-07', date: '2026-11-16', time: '10:00', title: '10:00 ประชุมคณะกรรมการจัดซื้อจัดจ้าง', color: 'bg-[#F59E0B] text-white hover:bg-amber-600' },
  { id: 'ACT-08', date: '2026-11-18', time: '09:00', title: 'ผู้อำนวยการเข้าร่วมสัมมนาวิชาการระดับเขตพื้นที่', color: 'bg-[#EC4899] text-white hover:bg-pink-600' },
  { id: 'ACT-09', date: '2026-11-27', time: '13:00', title: '13:00 ประชุมเครือข่ายผู้ปกครองระดับชั้น', color: 'bg-[#7C3AED] text-white hover:bg-purple-700' },
  { id: 'ACT-10', date: '2026-11-30', time: '07:30', title: '07:30 กิจกรรมจิตอาสาพัฒนาโรงเรียน', color: 'bg-[#EC4899] text-white hover:bg-pink-600' },
  { id: 'ACT-11', date: '2026-12-07', time: '09:00', title: '09:00 ประเมินผลการปฏิบัติงานพนักงานราชการ', color: 'bg-[#059669] text-white hover:bg-emerald-700' },
  { id: 'ACT-12', date: '2026-12-07', time: '13:00', title: '13:00 เยี่ยมบ้านนักเรียน', color: 'bg-[#7C3AED] text-white hover:bg-purple-700' }
];

'''

marker_initial = "// Comprehensive Initial Schedule with Morning"
if "// Thai Localization & Calendar Helpers" not in content:
    content = content.replace(marker_initial, helper_code + marker_initial)
    print("Added ThaiDatePicker and Calendar Helpers!")

# =========================================================================
# 2. Add Calendar State Variables into AdminSchedule component
# =========================================================================
calendar_state_code = """  // Monthly Calendar Navigation & Controls (media_1794976080192_19cb9746.jpg)
  const [calendarDate, setCalendarDate] = useState(new Date(2026, 10, 8)); // Default to Nov 8, 2026 (2569) matching image
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(new Date(2026, 10, 8));
  const [calendarViewMode, setCalendarViewMode] = useState('month'); // 'month' (Monthly Calendar View) | 'week' (Weekly Schedule Table)
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [calendarRoomFilter, setCalendarRoomFilter] = useState('all');
"""

marker_states = "  // 2. Add Schedule Modal (media_1794536606638_3403849b.jpg)"
if "const [calendarDate, setCalendarDate]" not in content:
    content = content.replace(marker_states, calendar_state_code + "\n" + marker_states)
    print("Added calendar state variables!")

# Update addFormData & editFormData to include date & day
old_add_form = """  const [addFormData, setAddFormData] = useState({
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
  });"""

new_add_form = """  const [addFormData, setAddFormData] = useState({
    courseName: '',
    courseId: '',
    code: '',
    name: '',
    sec: 'Sec 1',
    category: 'ทันตกรรม / วิทยาศาสตร์',
    instructor: '',
    date: '2026-11-18',
    day: 'พุธ',
    startTime: '09:00',
    endTime: '12:00',
    room: 'ห้อง DT-LAB 2',
    slideUrl: ''
  });"""
content = content.replace(old_add_form, new_add_form)

old_edit_form = """  const [editFormData, setEditFormData] = useState({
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
  });"""

new_edit_form = """  const [editFormData, setEditFormData] = useState({
    id: '',
    courseCode: '',
    courseName: '',
    name: '',
    sec: 'Sec 1',
    category: '',
    instructor: '',
    date: '2026-11-18',
    day: 'พุธ',
    startTime: '09:00',
    endTime: '12:00',
    room: '',
    slideUrl: ''
  });"""
content = content.replace(old_edit_form, new_edit_form)

# Update handleOpenAddModal and handleOpenDetailModal
old_open_detail = """  // Open Course Detail Modal (Modal 1)
  const handleOpenDetailModal = (course) => {
    if (!course || course.isEmpty) return;
    setSelectedCourseForDetail(course);
    setIsDetailModalOpen(true);
  };

  // Open Add Schedule Modal (Modal 2)
  const handleOpenAddModal = () => {
    setAddFormData({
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
  };"""

new_open_detail = """  // Open Course Detail Modal (Modal 1)
  const handleOpenDetailModal = (course, dateObj = null) => {
    if (!course || course.isEmpty) return;
    let computedDate = course.date;
    if (!computedDate && dateObj instanceof Date) {
      const y = dateObj.getFullYear();
      const m = String(dateObj.getMonth() + 1).padStart(2, '0');
      const d = String(dateObj.getDate()).padStart(2, '0');
      computedDate = `${y}-${m}-${d}`;
    }
    setSelectedCourseForDetail({
      ...course,
      date: computedDate || '2026-11-18'
    });
    setIsDetailModalOpen(true);
  };

  // Open Add Schedule Modal (Modal 2)
  const handleOpenAddModal = (defaultDateStr = null) => {
    const targetDate = defaultDateStr || '2026-11-18';
    setAddFormData({
      courseName: '',
      courseId: '',
      code: '',
      name: '',
      sec: 'Sec 1',
      category: 'ทันตกรรม / วิทยาศาสตร์',
      instructor: '',
      date: targetDate,
      day: getThaiDayFromDateStr(targetDate),
      startTime: '09:00',
      endTime: '12:00',
      room: 'ห้อง DT-LAB 2',
      slideUrl: ''
    });
    setIsAddModalOpen(true);
  };"""
content = content.replace(old_open_detail, new_open_detail)

# Update handleOpenEditModal
old_open_edit = """  // Open Edit Schedule Modal (Modal 3)
  const handleOpenEditModal = (course) => {
    if (!course || course.isEmpty) return;
    const cleanTime = (course.time || '09:00–12:00').replace(' น.', '').replace(/\\s+/g, '');
    const parts = cleanTime.split(/[–-]/);
    const sTime = course.startTime || parts[0] || '09:00';
    const eTime = course.endTime || parts[1] || '12:00';

    setSelectedCourseForEdit(course);
    setEditFormData({
      id: course.id,
      courseCode: course.code,
      courseName: `${course.code} ${course.name}`,
      name: course.name,
      sec: course.sec || 'Sec 1',
      category: course.category,
      instructor: course.instructor,
      day: course.day,
      startTime: sTime,
      endTime: eTime,
      room: cleanRoom(course.room),
      slideUrl: course.slideUrl || ''
    });
    setIsEditModalOpen(true);
  };"""

new_open_edit = """  // Open Edit Schedule Modal (Modal 3)
  const handleOpenEditModal = (course) => {
    if (!course || course.isEmpty) return;
    const cleanTime = (course.time || '09:00–12:00').replace(' น.', '').replace(/\\s+/g, '');
    const parts = cleanTime.split(/[–-]/);
    const sTime = course.startTime || parts[0] || '09:00';
    const eTime = course.endTime || parts[1] || '12:00';

    let courseDate = course.date;
    if (!courseDate) {
      const dayMap = {
        'อาทิตย์': '2026-11-15',
        'จันทร์': '2026-11-16',
        'อังคาร': '2026-11-17',
        'พุธ': '2026-11-18',
        'พฤหัส': '2026-11-19',
        'ศุกร์': '2026-11-20',
        'เสาร์': '2026-11-21'
      };
      courseDate = dayMap[course.day] || '2026-11-18';
    }

    setSelectedCourseForEdit(course);
    setEditFormData({
      id: course.id,
      courseCode: course.code,
      courseName: `${course.code} ${course.name}`,
      name: course.name,
      sec: course.sec || 'Sec 1',
      category: course.category,
      instructor: course.instructor,
      date: courseDate,
      day: course.day || getThaiDayFromDateStr(courseDate),
      startTime: sTime,
      endTime: eTime,
      room: cleanRoom(course.room),
      slideUrl: course.slideUrl || ''
    });
    setIsEditModalOpen(true);
  };"""
content = content.replace(old_open_edit, new_open_edit)

# Update handleSaveAddSchedule & handleSaveEditSchedule to support date & day
old_save_add = """  // Save New Schedule (Modal 2)
  const handleSaveAddSchedule = (e) => {
    e.preventDefault();
    const courseText = (addFormData.courseName || addFormData.name || addFormData.code || '').trim();
    const instructorText = (addFormData.instructor || '').trim();
    if (!courseText || !instructorText || !addFormData.day) {
      alert('กรุณากรอกชื่อรายวิชา, ชื่อผู้สอน และเลือกวันเรียนให้ครบถ้วน');
      return;
    }"""

new_save_add = """  // Save New Schedule (Modal 2)
  const handleSaveAddSchedule = (e) => {
    e.preventDefault();
    const courseText = (addFormData.courseName || addFormData.name || addFormData.code || '').trim();
    const instructorText = (addFormData.instructor || '').trim();
    if (!courseText || !instructorText || !addFormData.date) {
      alert('กรุณากรอกชื่อรายวิชา, ชื่อผู้สอน และเลือกวันที่เรียนให้ครบถ้วน');
      return;
    }

    // Time validation: startTime must be less than endTime
    const [sH, sM] = (addFormData.startTime || '09:00').split(':').map(Number);
    const [eH, eM] = (addFormData.endTime || '12:00').split(':').map(Number);
    const startMin = (isNaN(sH) ? 9 : sH) * 60 + (isNaN(sM) ? 0 : sM);
    const endMin = (isNaN(eH) ? 12 : eH) * 60 + (isNaN(eM) ? 0 : eM);
    if (startMin >= endMin) {
      alert('⚠️ เวลาเริ่มต้นต้องน้อยกว่าเวลาสิ้นสุด (เช่น 09:00 ถึง 12:00 น.)');
      return;
    }"""
content = content.replace(old_save_add, new_save_add)

old_save_add_item = """    const newSchedule = {
      id: `SCH-USER-${Date.now()}`,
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
      room: addFormData.room || 'ห้อง DT-LAB 2',
      time: newFormattedTime,
      startTime: addFormData.startTime,
      endTime: addFormData.endTime,
      isEvening,
      isMiddaySpan,
      hasSlides: Boolean(addFormData.slideUrl),
      slideUrl: addFormData.slideUrl || '',
      status: 'scheduled',
      capacity: 45,
      enrolled: 0
    };"""

new_save_add_item = """    const dayName = getThaiDayFromDateStr(addFormData.date);
    const dayIndex = THAI_DAYS_LIST.indexOf(dayName);

    const newSchedule = {
      id: `SCH-USER-${Date.now()}`,
      date: addFormData.date,
      day: dayName,
      dayEn: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayIndex] || 'Monday',
      dayIndex: dayIndex >= 0 ? dayIndex : 1,
      timeSlot: newTimeSlot,
      code,
      name,
      sec: addFormData.sec || 'Sec 1',
      category: addFormData.category || 'ทันตกรรม / วิทยาศาสตร์',
      instructor: instructorText,
      room: addFormData.room || 'ห้อง DT-LAB 2',
      time: newFormattedTime,
      startTime: addFormData.startTime,
      endTime: addFormData.endTime,
      isEvening,
      isMiddaySpan,
      hasSlides: Boolean(addFormData.slideUrl),
      slideUrl: addFormData.slideUrl || '',
      status: 'scheduled',
      capacity: 45,
      enrolled: 0
    };"""
content = content.replace(old_save_add_item, new_save_add_item)

old_save_edit = """  // Save Edit Schedule (Modal 3)
  const handleSaveEditSchedule = (e) => {
    e.preventDefault();
    const courseText = (editFormData.courseName || editFormData.name || editFormData.courseCode || '').trim();
    const instructorText = (editFormData.instructor || '').trim();
    if (!courseText || !instructorText) {
      alert('กรุณากรอกชื่อรายวิชาและชื่อผู้สอนให้ครบถ้วน');
      return;
    }"""

new_save_edit = """  // Save Edit Schedule (Modal 3)
  const handleSaveEditSchedule = (e) => {
    e.preventDefault();
    const courseText = (editFormData.courseName || editFormData.name || editFormData.courseCode || '').trim();
    const instructorText = (editFormData.instructor || '').trim();
    if (!courseText || !instructorText || !editFormData.date) {
      alert('กรุณากรอกชื่อรายวิชา, ชื่อผู้สอน และเลือกวันที่เรียนให้ครบถ้วน');
      return;
    }

    // Time validation: startTime must be less than endTime
    const [sH, sM] = (editFormData.startTime || '09:00').split(':').map(Number);
    const [eH, eM] = (editFormData.endTime || '12:00').split(':').map(Number);
    const startMin = (isNaN(sH) ? 9 : sH) * 60 + (isNaN(sM) ? 0 : sM);
    const endMin = (isNaN(eH) ? 12 : eH) * 60 + (isNaN(eM) ? 0 : eM);
    if (startMin >= endMin) {
      alert('⚠️ เวลาเริ่มต้นต้องน้อยกว่าเวลาสิ้นสุด (เช่น 09:00 ถึง 12:00 น.)');
      return;
    }"""
content = content.replace(old_save_edit, new_save_edit)

old_save_edit_update = """    setSchedules((prev) =>
      prev.map((item) => {
        if (item.id === selectedCourseForEdit.id) {
          return {
            ...item,
            code,
            name,
            day: editFormData.day,
            sec: editFormData.sec || 'Sec 1',
            instructor: instructorText,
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
    );"""

new_save_edit_update = """    const dayName = getThaiDayFromDateStr(editFormData.date);
    const dayIndex = THAI_DAYS_LIST.indexOf(dayName);

    setSchedules((prev) =>
      prev.map((item) => {
        if (item.id === selectedCourseForEdit.id) {
          return {
            ...item,
            code,
            name,
            date: editFormData.date,
            day: dayName,
            dayEn: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayIndex] || 'Monday',
            dayIndex: dayIndex >= 0 ? dayIndex : 1,
            sec: editFormData.sec || 'Sec 1',
            instructor: instructorText,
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
    );"""
content = content.replace(old_save_edit_update, new_save_edit_update)

print("Updated handlers and states!")

# =========================================================================
# 3. Update Modal 1 (Course Details): Show Date & Buttons
# =========================================================================
details_field_old = """                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">วันเรียน:</span>
                  <span className="font-bold text-slate-800">
                    {selectedCourseForDetail.day.startsWith('วัน') ? selectedCourseForDetail.day : `วัน${selectedCourseForDetail.day}`}
                  </span>
                </div>"""

details_field_new = """                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">วันที่เรียน:</span>
                  <span className="font-bold text-slate-800">
                    {selectedCourseForDetail.date ? formatThaiDate(selectedCourseForDetail.date) : (selectedCourseForDetail.day?.startsWith('วัน') ? selectedCourseForDetail.day : `วัน${selectedCourseForDetail.day}`)}
                  </span>
                </div>"""
content = content.replace(details_field_old, details_field_new)

modal1_btn_old = """                <button
                  type="button"
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleOpenEditModal(selectedCourseForDetail);
                  }}
                  className="py-2 px-3.5 rounded-xl border border-blue-600 bg-blue-600 hover:bg-blue-700 text-white text-[16px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>แก้ไขตารางสอน</span>
                </button>"""

modal1_btn_new = """                <button
                  type="button"
                  onClick={() => setIsDetailModalOpen(false)}
                  className="py-2 px-3.5 rounded-xl border border-slate-200 text-slate-700 hover:bg-slate-100 text-[16px] font-semibold transition-colors cursor-pointer"
                >
                  ปิด
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsDetailModalOpen(false);
                    handleOpenEditModal(selectedCourseForDetail);
                  }}
                  className="py-2 px-3.5 rounded-xl border border-blue-600 bg-blue-600 hover:bg-blue-700 text-white text-[16px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                >
                  <Edit3 className="w-4 h-4" />
                  <span>แก้ไขตารางเรียน</span>
                </button>"""
content = content.replace(modal1_btn_old, modal1_btn_new)

# =========================================================================
# 4. Update Modal 2 (Add Modal) and Modal 3 (Edit Modal) - Replace Day with ThaiDatePicker
# =========================================================================
add_day_block_old = """              {/* Row 2: Day & Time Range (Dropdown Selector matching Image 1) */}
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

add_day_block_new = """              {/* Row 2: Thai Date Picker & Time Range */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-5">
                  <ThaiDatePicker
                    label="วันที่เรียน (วัน เดือน ปี พ.ศ.)"
                    value={addFormData.date}
                    onChange={(newDate) => {
                      const dayName = getThaiDayFromDateStr(newDate);
                      setAddFormData((prev) => ({
                        ...prev,
                        date: newDate,
                        day: dayName
                      }));
                    }}
                  />
                </div>

                <div className="sm:col-span-7">
                  <label className="text-[18px] font-semibold text-slate-700 mb-1.5 block">
                    เวลาเรียน (เวลาเริ่มต้น – สิ้นสุด)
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
content = content.replace(add_day_block_old, add_day_block_new)

edit_day_block_old = """              {/* Row 2: Day & Time Range (Dropdown Selector matching Image 1) */}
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

edit_day_block_new = """              {/* Row 2: Thai Date Picker & Time Range */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-5">
                  <ThaiDatePicker
                    label="วันที่เรียน (วัน เดือน ปี พ.ศ.)"
                    value={editFormData.date}
                    onChange={(newDate) => {
                      const dayName = getThaiDayFromDateStr(newDate);
                      setEditFormData((prev) => ({
                        ...prev,
                        date: newDate,
                        day: dayName
                      }));
                    }}
                  />
                </div>

                <div className="sm:col-span-7">
                  <label className="text-[18px] font-semibold text-slate-700 mb-1.5 block">
                    เวลาเรียน (เวลาเริ่มต้น – สิ้นสุด)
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
content = content.replace(edit_day_block_old, edit_day_block_new)

print("Updated Modals 2 & 3 with Thai Date Picker!")

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Step 1-3 complete!")
