# -*- coding: utf-8 -*-
with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update handleSaveAddSchedule
old_save_add = """  // Save New Schedule (Modal 2)
  const handleSaveAddSchedule = (e) => {
    e.preventDefault();
    const courseText = (addFormData.courseName || addFormData.name || addFormData.code || '').trim();
    const instructorText = (addFormData.instructor || '').trim();
    if (!courseText || !instructorText || !addFormData.day) {
      alert('กรุณากรอกชื่อรายวิชา, ชื่อผู้สอน และเลือกวันเรียนให้ครบถ้วน');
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
        name = parts.slice(1).join(' ').trim() || code;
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
      slideUrl: addFormData.slideUrl || `${code}-Material.pdf`,
      status: 'scheduled',
      capacity: 45,
      enrolled: 0
    };

    // Conflict Check: Alert if same room + overlapping time on the same day
    const conflict = checkTimeConflict(newScheduleItem, schedules);
    if (conflict) {
      alert(`⚠️ เกิดข้อขัดข้องเรื่องสถานที่เรียน:\nเวลาเรียนซ้ำซ้อนกับวิชา "${conflict.code} ${conflict.name}"\nในวัน${conflict.day} ช่วงเวลา ${conflict.time} (${conflict.room})\n\nกรุณาเลือกช่วงเวลาหรือห้องเรียนอื่น`);
      return;
    }

    setSchedules((prev) => {
      // Remove placeholder empty slot if this new item fills it
      const filtered = prev.filter(
        (it) => !(it.day === addFormData.day && it.timeSlot === newTimeSlot && it.isEmpty)
      );
      return [...filtered, newScheduleItem];
    });

    setIsAddModalOpen(false);
    showToast(`เพิ่มตารางสอน ${newScheduleItem.code} ${newScheduleItem.name} เรียบร้อยแล้ว`);
  };"""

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
        name = parts.slice(1).join(' ').trim() || code;
      } else {
        code = `SUB-${Math.floor(100 + Math.random() * 900)}`;
        name = courseText;
      }
    }

    const dayName = getThaiDayFromDateStr(addFormData.date);
    const dayIndex = THAI_DAYS_LIST.indexOf(dayName);
    const startDec = (isNaN(sH) ? 9 : sH) + ((sM || 0) / 60);
    const isEvening = startDec >= 17;
    const isMiddaySpan = startDec >= 12 && startDec < 13;
    const isEarly = startDec < 8.5;
    const newTimeSlot = isEvening ? 'evening' : isEarly ? 'early' : startDec < 12 ? 'morning' : 'afternoon';
    const newFormattedTime = `${addFormData.startTime || '09:00'}–${addFormData.endTime || '12:00'} น.`;

    const newScheduleItem = {
      id: `SCH-${Date.now().toString().slice(-4)}`,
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
      room: addFormData.room ? (addFormData.room.startsWith('ห้อง') ? addFormData.room : `ห้อง ${cleanRoom(addFormData.room)}`) : 'ห้อง DT-LAB 2',
      time: newFormattedTime,
      startTime: addFormData.startTime || '09:00',
      endTime: addFormData.endTime || '12:00',
      isEvening,
      isMiddaySpan,
      hasSlides: Boolean(addFormData.slideUrl),
      slideUrl: addFormData.slideUrl || `${code}-Material.pdf`,
      status: 'scheduled',
      capacity: 45,
      enrolled: 0
    };

    // Conflict Check: Alert if same room + overlapping time on the same date/day
    const conflict = checkTimeConflict(newScheduleItem, schedules);
    if (conflict) {
      alert(`⚠️ เกิดข้อขัดข้องเรื่องสถานที่เรียน:\nเวลาเรียนซ้ำซ้อนกับวิชา "${conflict.code} ${conflict.name}"\nในวัน${conflict.day} ช่วงเวลา ${conflict.time} (${conflict.room})\n\nกรุณาเลือกช่วงเวลาหรือห้องเรียนอื่น`);
      return;
    }

    setSchedules((prev) => [...prev, newScheduleItem]);
    setIsAddModalOpen(false);
    showToast(`เพิ่มตารางสอน ${newScheduleItem.code} ${newScheduleItem.name} สำหรับวันที่ ${formatThaiDate(addFormData.date)} เรียบร้อยแล้ว`);
  };"""

content = content.replace(old_save_add, new_save_add)
print("Updated handleSaveAddSchedule!")

# 2. Update handleSaveEditSchedule
old_save_edit = """  // Save Edit Schedule (Modal 3)
  const handleSaveEditSchedule = (e) => {
    e.preventDefault();
    const courseText = (editFormData.courseName || editFormData.name || editFormData.courseCode || '').trim();
    const instructorText = (editFormData.instructor || '').trim();
    if (!courseText || !instructorText) {
      alert('กรุณากรอกชื่อรายวิชาและชื่อผู้สอนให้ครบถ้วน');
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
  };"""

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

    const dayName = getThaiDayFromDateStr(editFormData.date);
    const dayIndex = THAI_DAYS_LIST.indexOf(dayName);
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
            date: editFormData.date,
            day: dayName,
            dayEn: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][dayIndex] || 'Monday',
            dayIndex: dayIndex >= 0 ? dayIndex : 1,
            category: editFormData.category || item.category,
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
    );

    setIsEditModalOpen(false);
    showToast(`บันทึกการแก้ไข ${code} ${name} ย้ายไปยังวันที่ ${formatThaiDate(editFormData.date)} เรียบร้อยแล้ว`);
  };"""

content = content.replace(old_save_edit, new_save_edit)
print("Updated handleSaveEditSchedule!")

# 3. Update handleDeleteSchedule to include window.confirm
old_del = """  // Delete Schedule Item Completely
  const handleDeleteSchedule = (id) => {
    const courseToDelete = schedules.find((s) => s.id === id);
    if (!courseToDelete) return;
    setSchedules((prev) => prev.filter((s) => s.id !== id));
    if (selectedCourseForDetail?.id === id) {
      setIsDetailModalOpen(false);
      showToast(`ลบตารางสอน ${courseToDelete.code} ออกจากผังเรียบร้อยแล้ว`);
    }
  };"""

new_del = """  // Delete Schedule Item Completely with Confirmation Window
  const handleDeleteSchedule = (id) => {
    const courseToDelete = schedules.find((s) => s.id === id);
    if (!courseToDelete) return;
    const confirmed = window.confirm(`คุณต้องการลบรายวิชา "${courseToDelete.code} ${courseToDelete.name}" ออกจากตารางเรียนใช่หรือไม่?`);
    if (!confirmed) return;
    setSchedules((prev) => prev.filter((s) => s.id !== id));
    setIsDetailModalOpen(false);
    showToast(`ลบตารางสอน ${courseToDelete.code} ${courseToDelete.name} ออกจากระบบเรียบร้อยแล้ว`);
  };"""

content = content.replace(old_del, new_del)
print("Updated handleDeleteSchedule with confirmation!")

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Step 3 complete!")
