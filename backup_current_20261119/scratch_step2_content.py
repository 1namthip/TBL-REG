# -*- coding: utf-8 -*-
with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. State updates in AdminSchedule
old_states = """  // Modals & Active Selections
  // 1. Details Modal (media_1794536590246_21652c3d.jpg)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedCourseForDetail, setSelectedCourseForDetail] = useState(null);


  // 2. Add Schedule Modal (media_1794536606638_3403849b.jpg)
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
  });"""

new_states = """  // Modals & Active Selections
  // 1. Details Modal (media_1794536590246_21652c3d.jpg)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [selectedCourseForDetail, setSelectedCourseForDetail] = useState(null);

  // Monthly Calendar Navigation & Controls
  const [calendarDate, setCalendarDate] = useState(new Date(2026, 10, 18)); // November 18, 2026 (2569)
  const [selectedCalendarDate, setSelectedCalendarDate] = useState(new Date(2026, 10, 18));
  const [calendarViewMode, setCalendarViewMode] = useState('month'); // 'month' | 'week' | 'day'
  const [isFilterDropdownOpen, setIsFilterDropdownOpen] = useState(false);
  const [calendarRoomFilter, setCalendarRoomFilter] = useState('all');

  // 2. Add Schedule Modal (media_1794536606638_3403849b.jpg)
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [addFormData, setAddFormData] = useState({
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
    date: '2026-11-18',
    day: 'พุธ',
    startTime: '09:00',
    endTime: '12:00',
    room: '',
    slideUrl: ''
  });"""

content = content.replace(old_states, new_states)
print("Updated states!")

# 2. Update handleOpenDetailModal, handleOpenAddModal, handleOpenEditModal
old_handlers = """  // Open Course Detail Modal (Modal 1)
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

new_handlers = """  // Open Course Detail Modal (Modal 1)
  const handleOpenDetailModal = (course, cellDateObj = null) => {
    if (!course || course.isEmpty) return;
    let computedDateStr = course.date || '';
    if (!computedDateStr && cellDateObj instanceof Date) {
      const y = cellDateObj.getFullYear();
      const m = String(cellDateObj.getMonth() + 1).padStart(2, '0');
      const d = String(cellDateObj.getDate()).padStart(2, '0');
      computedDateStr = `${y}-${m}-${d}`;
    }
    setSelectedCourseForDetail({
      ...course,
      date: computedDateStr,
      clickedDate: cellDateObj || (course.date ? new Date(course.date) : null)
    });
    setIsDetailModalOpen(true);
  };

  // Open Add Schedule Modal (Modal 2)
  const handleOpenAddModal = (targetDate = null) => {
    let dateStr = '2026-11-18';
    if (targetDate instanceof Date) {
      const y = targetDate.getFullYear();
      const m = String(targetDate.getMonth() + 1).padStart(2, '0');
      const d = String(targetDate.getDate()).padStart(2, '0');
      dateStr = `${y}-${m}-${d}`;
    }
    const dayName = getThaiDayFromDateStr(dateStr);
    setAddFormData({
      courseName: '',
      courseId: '',
      code: '',
      name: '',
      sec: 'Sec 1',
      category: 'ทันตกรรม / วิทยาศาสตร์',
      instructor: '',
      date: dateStr,
      day: dayName,
      startTime: '09:00',
      endTime: '12:00',
      room: 'ห้อง DT-LAB 2',
      slideUrl: ''
    });
    setIsAddModalOpen(true);
  };"""

content = content.replace(old_handlers, new_handlers)
print("Updated handleOpenDetailModal & handleOpenAddModal!")

# Update handleOpenEditModal
old_edit_open = """  const handleOpenEditModal = (course) => {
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
  };"""

new_edit_open = """  const handleOpenEditModal = (course) => {
    if (!course) return;
    const timeParts = (course.time || '').replace(' น.', '').split(/[–-]/);
    const start = timeParts[0] ? timeParts[0].trim() : '09:00';
    const end = timeParts[1] ? timeParts[1].trim() : '12:00';

    let courseDate = course.date || '';
    if (!courseDate && course.clickedDate instanceof Date) {
      const y = course.clickedDate.getFullYear();
      const m = String(course.clickedDate.getMonth() + 1).padStart(2, '0');
      const d = String(course.clickedDate.getDate()).padStart(2, '0');
      courseDate = `${y}-${m}-${d}`;
    }
    if (!courseDate) {
      const dayMap = { 'อาทิตย์': 1, 'จันทร์': 2, 'อังคาร': 3, 'พุธ': 4, 'พฤหัส': 5, 'ศุกร์': 6, 'เสาร์': 7 };
      const dayNum = dayMap[course.day] || 18;
      courseDate = `2026-11-${String(dayNum).padStart(2, '0')}`;
    }
    const dayName = getThaiDayFromDateStr(courseDate);

    setSelectedCourseForEdit(course);
    setEditFormData({
      id: course.id,
      courseCode: course.code,
      courseName: `${course.code} ${course.name}`,
      name: course.name,
      sec: course.sec || 'Sec 1',
      category: course.category || '',
      instructor: course.instructor || '',
      date: courseDate,
      day: dayName,
      startTime: course.startTime || start,
      endTime: course.endTime || end,
      room: cleanRoom(course.room),
      slideUrl: course.slideUrl || ''
    });
    setIsEditModalOpen(true);
  };"""

content = content.replace(old_edit_open, new_edit_open)
print("Updated handleOpenEditModal!")

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Step 2 complete!")
