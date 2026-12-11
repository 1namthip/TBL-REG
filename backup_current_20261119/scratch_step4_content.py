# -*- coding: utf-8 -*-
import sys

with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    content = f.read()

# 1. Update Modal 1 (Course Details Modal): Show Date, change button to แก้ไขตารางเรียน, add ปิด button
details_old = """                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">วันเรียน:</span>
                  <span className="font-bold text-slate-800">
                    {selectedCourseForDetail.day.startsWith('วัน') ? selectedCourseForDetail.day : `วัน${selectedCourseForDetail.day}`}
                  </span>
                </div>"""

details_new = """                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[55px]">วันที่เรียน:</span>
                  <span className="font-bold text-slate-800">
                    {selectedCourseForDetail.date ? formatThaiDate(selectedCourseForDetail.date) : (selectedCourseForDetail.day?.startsWith('วัน') ? selectedCourseForDetail.day : `วัน${selectedCourseForDetail.day}`)}
                  </span>
                </div>"""

content = content.replace(details_old, details_new)

# Update Modal 1 footer
modal1_footer_old = """                <button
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

modal1_footer_new = """                <button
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

content = content.replace(modal1_footer_old, modal1_footer_new)
print("Updated Modal 1!")

# 2. Update Modal 2 (Add Modal): Replace row 2 with ThaiDatePicker
add_row2_old = """              {/* Row 2: Day & Time Range (Dropdown Selector matching Image 1) */}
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

add_row2_new = """              {/* Row 2: Date Picker & Time Range */}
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

content = content.replace(add_row2_old, add_row2_new)
print("Updated Modal 2 Add Form!")

# 3. Update Modal 3 (Edit Modal): Replace row 2 with ThaiDatePicker
edit_row2_old = """              {/* Row 2: Day & Time Range (Dropdown Selector matching Image 1) */}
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

edit_row2_new = """              {/* Row 2: Date Picker & Time Range */}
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

content = content.replace(edit_row2_old, edit_row2_new)
print("Updated Modal 3 Edit Form!")

# 4. Now Replace manage-schedule view with Monthly Calendar View
calendar_view_jsx = '''              <>
                {/* Top Title & Primary Actions */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-[24px] font-bold text-[#142B4A] tracking-tight">
                      จัดการเรียน
                    </h1>
                    <p className="text-[18px] text-slate-500 mt-0.5">
                      วางแผนและจัดสรรตารางการเรียนการสอน
                    </p>
                  </div>

                  {/* Action Buttons: Secondary Print + Primary Add Schedule */}
                  <div className="flex items-center gap-2.5 flex-shrink-0">
                    <button
                      type="button"
                      onClick={() => setIsPrintModalOpen(true)}
                      className="px-4 py-2 text-[18px] font-semibold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-xl transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
                    >
                      <Printer className="w-4.5 h-4.5 text-slate-500" />
                      <span>พิมพ์ตารางสอน</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenAddModal(selectedCalendarDate)}
                      className="px-4 py-2 text-[18px] font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-xl transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
                    >
                      <Plus className="w-4.5 h-4.5" />
                      <span>+ จัดตารางเรียน</span>
                    </button>
                  </div>
                </div>

                {/* Semester Information Bar */}
                <div className="bg-white border border-slate-200/90 rounded-xl p-3.5 shadow-xs">
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                    {/* Left Badges */}
                    <div className="flex items-center gap-2 flex-wrap text-[17px]">
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-50 text-blue-700 border border-blue-200/60 font-semibold">
                        <GraduationCap className="w-4 h-4 text-blue-600" />
                        <span>ภาคเรียนที่ 1/2568</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-100 text-slate-700 border border-slate-200/70 font-semibold">
                        <Calendar className="w-4 h-4 text-slate-600" />
                        <span>ปีการศึกษา 2569</span>
                      </div>
                      
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200/60 font-semibold">
                        <Layers className="w-4 h-4 text-amber-600" />
                        <span>{schedules.filter((s) => !s.isEmpty).length} รายวิชาในระบบ</span>
                      </div>
                      <div className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span>กำลังเปิดสอน</span>
                      </div>
                    </div>

                    {/* Right Status Filter */}
                    <div className="flex items-center gap-2 shrink-0">
                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value)}
                        className="px-3 py-1.5 text-[17px] font-medium bg-slate-50 border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                      >
                        <option value="all">สถานะ: ทั้งหมด</option>
                        <option value="scheduled">เฉพาะที่เปิดสอน</option>
                        <option value="cancelled">เฉพาะที่ยกเลิก</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Monthly Calendar View Card */}
                {(() => {
                  const currentMonth = calendarDate.getMonth();
                  const currentYear = calendarDate.getFullYear();
                  const currentMonthThai = THAI_MONTH_NAMES[currentMonth] || 'พฤศจิกายน';
                  const currentYearBE = currentYear + 543;

                  // Build 42-cell calendar matrix (6 weeks of 7 days)
                  const firstDayOfWeek = new Date(currentYear, currentMonth, 1).getDay(); // 0 is Sunday
                  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
                  const prevMonthDays = new Date(currentYear, currentMonth, 0).getDate();

                  const cells = [];
                  for (let i = firstDayOfWeek - 1; i >= 0; i--) {
                    const dNum = prevMonthDays - i;
                    const dObj = new Date(currentYear, currentMonth - 1, dNum);
                    cells.push({
                      date: dObj,
                      dayNum: dNum,
                      isCurrentMonth: false,
                      isPrevMonth: true,
                      dayOfWeek: dObj.getDay()
                    });
                  }
                  for (let d = 1; d <= daysInMonth; d++) {
                    const dObj = new Date(currentYear, currentMonth, d);
                    cells.push({
                      date: dObj,
                      dayNum: d,
                      isCurrentMonth: true,
                      dayOfWeek: dObj.getDay()
                    });
                  }
                  const remaining = 42 - cells.length;
                  for (let d = 1; d <= remaining; d++) {
                    const dObj = new Date(currentYear, currentMonth + 1, d);
                    cells.push({
                      date: dObj,
                      dayNum: d,
                      isCurrentMonth: false,
                      isNextMonth: true,
                      dayOfWeek: dObj.getDay()
                    });
                  }

                  const weeks = [];
                  for (let i = 0; i < cells.length; i += 7) {
                    weeks.push(cells.slice(i, i + 7));
                  }

                  const isTodayDate = (dateObj) => {
                    return (
                      dateObj.getDate() === 18 &&
                      dateObj.getMonth() === 10 &&
                      dateObj.getFullYear() === 2026
                    );
                  };

                  const isSelectedDate = (dateObj) => {
                    return (
                      selectedCalendarDate &&
                      dateObj.getDate() === selectedCalendarDate.getDate() &&
                      dateObj.getMonth() === selectedCalendarDate.getMonth() &&
                      dateObj.getFullYear() === selectedCalendarDate.getFullYear()
                    );
                  };

                  // Category color mapping: Blue, Purple, Orange, Green, Slate
                  const getCategoryColor = (c) => {
                    if (c.status === 'cancelled') {
                      return 'bg-slate-200 text-slate-600 line-through border border-slate-300';
                    }
                    const cat = (c.category || '').toLowerCase();
                    const code = (c.code || '').toLowerCase();

                    if (cat.includes('สารสนเทศ') || cat.includes('it') || code.startsWith('cp') || code.startsWith('it')) {
                      return 'bg-[#2563EB] text-white hover:bg-blue-700'; // Royal Blue
                    }
                    if (cat.includes('ทันตกรรม') || cat.includes('วิทยาศาสตร์') || code.startsWith('dt') || code.startsWith('sc')) {
                      return 'bg-[#7C3AED] text-white hover:bg-purple-700'; // Purple
                    }
                    if (cat.includes('บริหาร') || cat.includes('จัดการ') || cat.includes('logistics') || code.startsWith('ba') || code.startsWith('lg')) {
                      return 'bg-[#F59E0B] text-white hover:bg-amber-600'; // Orange
                    }
                    if (cat.includes('ภาษา') || cat.includes('กิจกรรม') || cat.includes('ปฏิบัติ')) {
                      return 'bg-[#059669] text-white hover:bg-emerald-700'; // Green
                    }
                    return 'bg-[#2563EB] text-white hover:bg-blue-700';
                  };

                  // Retrieve matching courses for this cell date
                  const getCoursesForDay = (cell) => {
                    const y = cell.date.getFullYear();
                    const m = String(cell.date.getMonth() + 1).padStart(2, '0');
                    const d = String(cell.date.getDate()).padStart(2, '0');
                    const cellDateStr = `${y}-${m}-${d}`;
                    const cellDayName = THAI_DAYS_LIST[cell.dayOfWeek];

                    const matched = schedules.filter((s) => {
                      if (s.isEmpty) return false;
                      // If course has a specific date, match exactly
                      if (s.date) {
                        if (s.date !== cellDateStr) return false;
                      } else {
                        // Recurring course from initial catalog: matches by day of week
                        if (s.day !== cellDayName) return false;
                      }

                      if (statusFilter !== 'all' && s.status !== statusFilter) return false;
                      if (categoryFilter !== 'all' && (!s.category || !s.category.includes(categoryFilter))) return false;
                      if (calendarRoomFilter !== 'all' && s.room !== calendarRoomFilter) return false;
                      if (searchQuery.trim() && !matchesSearch(s)) return false;
                      return true;
                    });

                    // Sort chronologically by startTime (so courses never overlap and list in order)
                    return matched.sort((a, b) => {
                      const tA = a.startTime || '09:00';
                      const tB = b.startTime || '09:00';
                      return tA.localeCompare(tB);
                    });
                  };

                  const handlePrevMonth = () => {
                    setCalendarDate(new Date(currentYear, currentMonth - 1, 1));
                  };

                  const handleNextMonth = () => {
                    setCalendarDate(new Date(currentYear, currentMonth + 1, 1));
                  };

                  const handleJumpToToday = () => {
                    const today = new Date(2026, 10, 18);
                    setCalendarDate(today);
                    setSelectedCalendarDate(today);
                  };

                  const activeFilterCount =
                    (categoryFilter !== 'all' ? 1 : 0) +
                    (calendarRoomFilter !== 'all' ? 1 : 0) +
                    (searchQuery.trim() ? 1 : 0);

                  return (
                    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                      {/* Calendar Navigation & Mode Switcher Header */}
                      <div className="px-5 py-3.5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white">
                        {/* Left: Month Navigation */}
                        <div className="flex items-center gap-3">
                          <h2 className="text-[24px] font-bold text-[#142B4A]">
                            {currentMonthThai} {currentYearBE}
                          </h2>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={handlePrevMonth}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                              title="เดือนก่อนหน้า"
                            >
                              <ChevronLeft className="w-4.5 h-4.5" />
                            </button>
                            <button
                              type="button"
                              onClick={handleNextMonth}
                              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                              title="เดือนถัดไป"
                            >
                              <ChevronRight className="w-4.5 h-4.5" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={handleJumpToToday}
                            className="px-3 py-1 text-[17px] font-semibold text-slate-700 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                          >
                            วันนี้
                          </button>
                        </div>

                        {/* Right: Filter & View Switcher */}
                        <div className="flex items-center gap-2.5">
                          <button
                            type="button"
                            onClick={() => setIsFilterDropdownOpen(!isFilterDropdownOpen)}
                            className={`px-3 py-1.5 text-[17px] font-semibold rounded-lg border transition-colors flex items-center gap-1.5 cursor-pointer ${
                              isFilterDropdownOpen
                                ? 'bg-blue-50 border-blue-300 text-blue-700'
                                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                            }`}
                          >
                            <Filter className="w-4 h-4 text-blue-600" />
                            <span>ตัวกรอง</span>
                            {activeFilterCount > 0 && (
                              <span className="w-2 h-2 rounded-full bg-blue-600" />
                            )}
                          </button>

                          {/* Tabs: เดือน | สัปดาห์ | วัน */}
                          <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200/80 text-[17px] font-semibold">
                            <button
                              type="button"
                              onClick={() => setCalendarViewMode('month')}
                              className={`px-3.5 py-1 rounded-lg transition-all cursor-pointer ${
                                calendarViewMode === 'month'
                                  ? 'bg-white text-blue-600 font-bold shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              เดือน
                            </button>
                            <button
                              type="button"
                              onClick={() => setCalendarViewMode('week')}
                              className={`px-3.5 py-1 rounded-lg transition-all cursor-pointer ${
                                calendarViewMode === 'week'
                                  ? 'bg-white text-blue-600 font-bold shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              สัปดาห์
                            </button>
                            <button
                              type="button"
                              onClick={() => setCalendarViewMode('day')}
                              className={`px-3.5 py-1 rounded-lg transition-all cursor-pointer ${
                                calendarViewMode === 'day'
                                  ? 'bg-white text-blue-600 font-bold shadow-xs'
                                  : 'text-slate-600 hover:text-slate-900'
                              }`}
                            >
                              วัน
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Filter Collapsible Panel */}
                      {isFilterDropdownOpen && (
                        <div className="p-4 bg-slate-50 border-b border-slate-200 grid grid-cols-1 sm:grid-cols-4 gap-3 text-[17px] animate-in fade-in duration-150">
                          <div>
                            <label className="text-slate-600 text-[15px] font-semibold block mb-1">
                              ค้นหารายการ
                            </label>
                            <div className="relative">
                              <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="ค้นหารหัสวิชา, ชื่อวิชา, ผู้สอน..."
                                className="w-full pl-8 pr-3 py-1.5 text-[16px] bg-white border border-slate-200 rounded-lg text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500"
                              />
                              <Search className="w-4 h-4 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                            </div>
                          </div>
                          <div>
                            <label className="text-slate-600 text-[15px] font-semibold block mb-1">
                              กลุ่มวิชา / หมวดหมู่
                            </label>
                            <select
                              value={categoryFilter}
                              onChange={(e) => setCategoryFilter(e.target.value)}
                              className="w-full px-3 py-1.5 text-[16px] bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                            >
                              <option value="all">ทุกกลุ่มวิชา</option>
                              <option value="เทคโนโลยีสารสนเทศ IT">เทคโนโลยีสารสนเทศ IT</option>
                              <option value="ทันตกรรม / วิทยาศาสตร์">ทันตกรรม / วิทยาศาสตร์</option>
                              <option value="บริหารธุรกิจ">บริหารธุรกิจ & Logistics</option>
                            </select>
                          </div>
                          <div>
                            <label className="text-slate-600 text-[15px] font-semibold block mb-1">
                              ห้องเรียน / สถานที่
                            </label>
                            <select
                              value={calendarRoomFilter}
                              onChange={(e) => setCalendarRoomFilter(e.target.value)}
                              className="w-full px-3 py-1.5 text-[16px] bg-white border border-slate-200 rounded-lg text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500 cursor-pointer"
                            >
                              <option value="all">ทุกห้องเรียน</option>
                              <option value="ห้อง DT-LAB 1">ห้อง DT-LAB 1</option>
                              <option value="ห้อง DT-LAB 2">ห้อง DT-LAB 2</option>
                              <option value="ห้อง IT-302">ห้อง IT-302</option>
                            </select>
                          </div>
                          <div className="flex items-end">
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery('');
                                setCategoryFilter('all');
                                setCalendarRoomFilter('all');
                                setStatusFilter('all');
                              }}
                              className="w-full py-1.5 px-3 text-[16px] font-semibold text-slate-600 hover:text-slate-900 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                            >
                              ล้างตัวกรองทั้งหมด
                            </button>
                          </div>
                        </div>
                      )}

                      {/* MODE 1: MONTH VIEW (เดือน) */}
                      {calendarViewMode === 'month' && (
                        <div>
                          {/* 7 Columns Header */}
                          <div className="grid grid-cols-7 border-b border-slate-200 bg-slate-50/80 text-center text-[20px] font-semibold text-slate-700">
                            {THAI_DAYS_LIST.map((name) => (
                              <div
                                key={name}
                                className="py-2.5 border-r last:border-r-0 border-slate-200/80"
                              >
                                {name}
                              </div>
                            ))}
                          </div>

                          {/* 6 Weeks Grid Matrix */}
                          <div className="divide-y divide-slate-200/70">
                            {weeks.map((week, wIdx) => (
                              <div
                                key={wIdx}
                                className="grid grid-cols-7 divide-x divide-slate-200/70 min-h-[110px] sm:min-h-[125px]"
                              >
                                {week.map((cell) => {
                                  const isToday = isTodayDate(cell.date);
                                  const isSelected = isSelectedDate(cell.date);
                                  const dayCourses = getCoursesForDay(cell);

                                  return (
                                    <div
                                      key={cell.date.toISOString()}
                                      onClick={() => {
                                        setSelectedCalendarDate(cell.date);
                                      }}
                                      className={`p-2 flex flex-col justify-between transition-colors relative cursor-pointer ${
                                        !cell.isCurrentMonth
                                          ? 'bg-slate-50/40 text-slate-300'
                                          : isSelected
                                          ? 'bg-blue-50/20'
                                          : 'bg-white hover:bg-slate-50/50'
                                      }`}
                                    >
                                      {/* Top Row: Date Number */}
                                      <div className="flex items-center justify-end mb-1">
                                        {isToday ? (
                                          <span className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[17px] shadow-xs">
                                            {cell.dayNum}
                                          </span>
                                        ) : (
                                          <span
                                            className={`text-[18px] ${
                                              cell.isCurrentMonth
                                                ? 'font-semibold text-slate-700'
                                                : 'font-normal text-slate-300'
                                            }`}
                                          >
                                            {cell.dayNum}
                                          </span>
                                        )}
                                      </div>

                                      {/* Middle: Event Pills (Strictly formatted: startTime code name) */}
                                      <div className="space-y-1 flex-1">
                                        {dayCourses.slice(0, 3).map((c) => (
                                          <div
                                            key={c.id}
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              handleOpenDetailModal(c, cell.date);
                                            }}
                                            className={`px-1.5 py-0.5 rounded-md text-[14px] font-medium truncate flex items-center gap-1 transition-all cursor-pointer shadow-2xs hover:scale-[1.01] hover:brightness-95 ${getCategoryColor(
                                              c
                                            )}`}
                                            title={`${c.startTime || '09:00'} ${c.code} ${c.name} (${cleanRoom(
                                              c.room
                                            )})`}
                                          >
                                            <span className="font-bold shrink-0 font-mono text-[13.5px]">
                                              {c.startTime || (c.time ? c.time.split('–')[0].replace(' น.', '') : '09:00')}
                                            </span>
                                            <span className="font-semibold shrink-0 font-mono text-[13.5px]">
                                              {c.code}
                                            </span>
                                            <span className="truncate">{c.name}</span>
                                          </div>
                                        ))}

                                        {dayCourses.length > 3 && (
                                          <div
                                            onClick={(e) => {
                                              e.stopPropagation();
                                              setSelectedCalendarDate(cell.date);
                                              setCalendarViewMode('day');
                                            }}
                                            className="text-[13px] font-semibold text-blue-600 hover:text-blue-800 hover:underline px-1 cursor-pointer"
                                          >
                                            + อีก {dayCourses.length - 3} รายการ
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* MODE 2: WEEK VIEW (สัปดาห์) */}
                      {calendarViewMode === 'week' && (
                        <div>
                          {(() => {
                            const sel = selectedCalendarDate || new Date(2026, 10, 18);
                            const dayOfW = sel.getDay();
                            const startOfWeek = new Date(sel);
                            startOfWeek.setDate(sel.getDate() - dayOfW);

                            const weekDays = [];
                            for (let i = 0; i < 7; i++) {
                              const d = new Date(startOfWeek);
                              d.setDate(startOfWeek.getDate() + i);
                              weekDays.push(d);
                            }

                            return (
                              <div>
                                <div className="p-3 bg-slate-50 border-b border-slate-200 flex items-center justify-between text-[17px]">
                                  <span className="font-bold text-[#142B4A]">
                                    สัปดาห์ที่เลือก: {weekDays[0].getDate()} {THAI_MONTH_NAMES[weekDays[0].getMonth()]} –{' '}
                                    {weekDays[6].getDate()} {THAI_MONTH_NAMES[weekDays[6].getMonth()]}{' '}
                                    {weekDays[6].getFullYear() + 543}
                                  </span>
                                  <div className="flex items-center gap-1.5">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const prevW = new Date(sel);
                                        prevW.setDate(sel.getDate() - 7);
                                        setSelectedCalendarDate(prevW);
                                        setCalendarDate(prevW);
                                      }}
                                      className="px-2.5 py-1 text-[15px] font-semibold border border-slate-200 bg-white rounded-lg hover:bg-slate-50 cursor-pointer"
                                    >
                                      สัปดาห์ก่อนหน้า
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const nextW = new Date(sel);
                                        nextW.setDate(sel.getDate() + 7);
                                        setSelectedCalendarDate(nextW);
                                        setCalendarDate(nextW);
                                      }}
                                      className="px-2.5 py-1 text-[15px] font-semibold border border-slate-200 bg-white rounded-lg hover:bg-slate-50 cursor-pointer"
                                    >
                                      สัปดาห์ถัดไป
                                    </button>
                                  </div>
                                </div>

                                <div className="grid grid-cols-7 divide-x divide-slate-200/80 min-h-[360px]">
                                  {weekDays.map((d) => {
                                    const thaiDayName = THAI_DAYS_LIST[d.getDay()];
                                    const isToday = isTodayDate(d);
                                    const dayObj = {
                                      date: d,
                                      dayNum: d.getDate(),
                                      isCurrentMonth: d.getMonth() === currentMonth,
                                      dayOfWeek: d.getDay()
                                    };
                                    const dayCourses = getCoursesForDay(dayObj);

                                    return (
                                      <div key={d.toISOString()} className="p-3 bg-white space-y-2.5">
                                        <div className="text-center pb-2 border-b border-slate-100">
                                          <div className="font-semibold text-slate-600 text-[16px]">
                                            {thaiDayName}
                                          </div>
                                          <div
                                            className={`inline-flex items-center justify-center font-bold text-[18px] mt-0.5 ${
                                              isToday
                                                ? 'w-7 h-7 rounded-full bg-[#2563EB] text-white shadow-xs'
                                                : 'text-slate-800'
                                            }`}
                                          >
                                            {d.getDate()}
                                          </div>
                                        </div>

                                        <div className="space-y-2">
                                          {dayCourses.map((c) => (
                                            <div
                                              key={c.id}
                                              onClick={() => handleOpenDetailModal(c, d)}
                                              className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer bg-slate-50/60 space-y-1"
                                            >
                                              <div className="flex items-center justify-between text-[14px]">
                                                <span className="font-mono font-bold text-blue-700 bg-blue-50 px-1.5 py-0.2 rounded border border-blue-200/60">
                                                  {c.code}
                                                </span>
                                                <span className="font-semibold text-slate-500 font-mono text-[13px]">
                                                  {c.startTime || '09:00'}
                                                </span>
                                              </div>
                                              <div className="font-bold text-slate-900 text-[16px] leading-tight line-clamp-2">
                                                {c.name}
                                              </div>
                                              <div className="text-[14px] text-slate-500 truncate flex items-center gap-1">
                                                <MapPin className="w-3 h-3 text-slate-400 shrink-0" />
                                                <span>{cleanRoom(c.room)}</span>
                                              </div>
                                            </div>
                                          ))}

                                          {dayCourses.length === 0 && (
                                            <div className="text-center py-8 text-[15px] text-slate-400 italic">
                                              ไม่มีตารางเรียน
                                            </div>
                                          )}
                                        </div>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                      )}

                      {/* MODE 3: DAY VIEW (วัน) */}
                      {calendarViewMode === 'day' && (
                        <div>
                          {(() => {
                            const sel = selectedCalendarDate || new Date(2026, 10, 18);
                            const thaiDayName = THAI_DAYS_LIST[sel.getDay()];
                            const dayObj = {
                              date: sel,
                              dayNum: sel.getDate(),
                              isCurrentMonth: sel.getMonth() === currentMonth,
                              dayOfWeek: sel.getDay()
                            };
                            const dayCourses = getCoursesForDay(dayObj);

                            return (
                              <div className="p-6 space-y-4">
                                {/* Day View Header */}
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-slate-200 gap-3">
                                  <div>
                                    <div className="text-[16px] font-semibold text-blue-600">
                                      ตารางเรียนและการปฏิบัติงานประจำวัน
                                    </div>
                                    <h3 className="text-[22px] font-bold text-[#142B4A]">
                                      วัน{thaiDayName}ที่ {sel.getDate()} {THAI_MONTH_NAMES[sel.getMonth()]}{' '}
                                      {sel.getFullYear() + 543}
                                    </h3>
                                  </div>
                                  <div className="flex items-center gap-2">
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const prevD = new Date(sel);
                                        prevD.setDate(sel.getDate() - 1);
                                        setSelectedCalendarDate(prevD);
                                        setCalendarDate(prevD);
                                      }}
                                      className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 text-slate-700 cursor-pointer"
                                      title="วันก่อนหน้า"
                                    >
                                      <ChevronLeft className="w-4.5 h-4.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => {
                                        const nextD = new Date(sel);
                                        nextD.setDate(sel.getDate() + 1);
                                        setSelectedCalendarDate(nextD);
                                        setCalendarDate(nextD);
                                      }}
                                      className="p-2 border border-slate-200 bg-white rounded-lg hover:bg-slate-50 text-slate-700 cursor-pointer"
                                      title="วันถัดไป"
                                    >
                                      <ChevronRight className="w-4.5 h-4.5" />
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => handleOpenAddModal(sel)}
                                      className="px-3.5 py-1.5 text-[16px] font-semibold text-white bg-[#2563EB] hover:bg-blue-700 rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
                                    >
                                      <Plus className="w-4 h-4" />
                                      <span>เพิ่มตารางสอนวันนี้</span>
                                    </button>
                                  </div>
                                </div>

                                {/* Courses List for This Day */}
                                <div className="space-y-3">
                                  {dayCourses.map((c) => (
                                    <div
                                      key={c.id}
                                      onClick={() => handleOpenDetailModal(c, sel)}
                                      className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-400 hover:shadow-sm transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                                    >
                                      <div className="space-y-1">
                                        <div className="flex items-center gap-2">
                                          <span className="px-2 py-0.5 rounded-md font-mono font-bold text-[15px] bg-slate-100 text-slate-800 border border-slate-200">
                                            {c.code}
                                          </span>
                                          <span
                                            className={`px-2 py-0.5 rounded-full text-[13px] font-semibold ${
                                              c.status === 'cancelled'
                                                ? 'bg-rose-50 text-rose-700 border border-rose-200'
                                                : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                            }`}
                                          >
                                            {c.status === 'cancelled' ? 'ยกเลิกการสอน' : 'เปิดสอนตามปกติ'}
                                          </span>
                                          <span className="text-[14px] text-slate-500 font-medium">
                                            {c.sec || 'Sec 1'}
                                          </span>
                                        </div>
                                        <h4 className="text-[19px] font-bold text-slate-900">{c.name}</h4>
                                        <div className="flex items-center gap-4 text-[16px] text-slate-600 flex-wrap">
                                          <span className="flex items-center gap-1">
                                            <User className="w-3.5 h-3.5 text-slate-400" />
                                            {c.instructor}
                                          </span>
                                          <span className="flex items-center gap-1">
                                            <MapPin className="w-3.5 h-3.5 text-slate-400" />
                                            {cleanRoom(c.room)}
                                          </span>
                                          <span>
                                            ผู้เรียน: {c.enrolled || 40}/{c.capacity || 45} คน
                                          </span>
                                        </div>
                                      </div>

                                      <div className="flex sm:flex-col items-center sm:items-end justify-between shrink-0 gap-2">
                                        <span className="text-[18px] font-bold font-mono text-blue-700 bg-blue-50 px-3 py-1 rounded-lg border border-blue-200/60">
                                          {c.time}
                                        </span>
                                        <button
                                          type="button"
                                          onClick={(e) => {
                                            e.stopPropagation();
                                            handleOpenDetailModal(c, sel);
                                          }}
                                          className="text-[16px] font-semibold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                                        >
                                          ดูรายละเอียด &rarr;
                                        </button>
                                      </div>
                                    </div>
                                  ))}

                                  {dayCourses.length === 0 && (
                                    <div className="p-12 text-center rounded-xl bg-slate-50 border border-slate-200">
                                      <Calendar className="w-10 h-10 text-slate-300 mx-auto mb-2" />
                                      <p className="text-[18px] font-semibold text-slate-600">
                                        ไม่มีรายการเรียนการสอนในวันนี้
                                      </p>
                                      <p className="text-[16px] text-slate-400 mt-1">
                                        สามารถคลิกปุ่ม "+ เพิ่มตารางสอนวันนี้" เพื่อจัดตารางใหม่ได้ทันที
                                      </p>
                                    </div>
                                  )}
                                </div>
                              </div>
                            );
                          })()}
                        </div>
                      )}

                      {/* Footer Legend & Summary inside Card */}
                      <div className="px-6 py-3.5 bg-slate-50/80 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between text-[17px] text-slate-500 gap-3">
                        <div className="font-medium text-slate-700">
                          แสดงข้อมูลจากตารางสอนเดิม • ภาคเรียนที่ 1/2568
                        </div>
                        <div className="flex items-center gap-4 flex-wrap">
                          <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-[#2563EB]" />
                            <span className="text-slate-700 font-semibold">IT & เทคโนโลยี</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-[#7C3AED]" />
                            <span className="text-slate-700 font-semibold">ทันตกรรม & วิทย์</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-[#F59E0B]" />
                            <span className="text-slate-700 font-semibold">บริหาร & วางแผน</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-[#059669]" />
                            <span className="text-slate-700 font-semibold">ภาษา & ปฏิบัติการ</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <span className="w-3 h-3 rounded-full bg-slate-300" />
                            <span className="text-slate-600">ยกเลิกการสอน</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })()}
              </>'''

start_marker = ") : activeMenu === 'manage-schedule' ? (\n              <>"
end_marker = "              </>\n\n            ) : (\n              <AdminModules"

s_pos = content.find(start_marker)
e_pos = content.find(end_marker, s_pos)

if s_pos != -1 and e_pos != -1:
    content = content[:s_pos + len(") : activeMenu === 'manage-schedule' ? (\n")] + calendar_view_jsx + content[e_pos + len("              </>"): ]
    print("Replaced manage-schedule with Monthly Calendar View!")
else:
    print("Could not find start/end markers:", s_pos, e_pos)
    sys.exit(1)

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Step 4 complete!")
