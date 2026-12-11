import os

# Prepare the complete new manage-schedule JSX
manage_schedule_jsx = ''') : activeMenu === 'manage-schedule' ? (
              <div className="space-y-4">
                {/* 1. Header & Summary Badges (ตามภาพตัวอย่าง media_1794976080192_19cb9746.jpg) */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div>
                    <h1 className="text-[26px] font-bold text-[#142B4A] tracking-tight leading-tight">
                      ปฏิทินการปฏิบัติงาน
                    </h1>
                    
                  </div>

                  {/* Primary & Secondary Action Buttons */}
                  <div className="flex items-center gap-2.5 flex-wrap sm:flex-nowrap shrink-0">
                    <button
                      type="button"
                      onClick={() => handleOpenAddModal('2026-11-18')}
                      className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white font-bold text-[17px] shadow-xs hover:shadow transition-all cursor-pointer"
                    >
                      <Plus className="w-5 h-5" />
                      <span>+ เพิ่มกิจกรรม</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsPrintModalOpen(true)}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 font-semibold text-[17px] shadow-2xs hover:shadow-xs transition-all cursor-pointer"
                    >
                      <Printer className="w-4.5 h-4.5 text-slate-500" />
                      <span>ส่งออก/พิมพ์</span>
                    </button>
                  </div>
                </div>

                {/* 2. Top Summary Badges Bar (ตามแบบในภาพ) */}
                <div className="flex items-center gap-2.5 overflow-x-auto pb-1 custom-scrollbar text-[15.5px] font-semibold text-slate-700">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <GraduationCap className="w-4 h-4 text-blue-600" />
                    <span>ภาคเรียนที่ 2</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <Calendar className="w-4 h-4 text-blue-600" />
                    <span>ปีการศึกษา 2569</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <FileText className="w-4 h-4 text-blue-600" />
                    <span>ปีงบประมาณ 2570</span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <Layers className="w-4 h-4 text-blue-600" />
                    <span>
                      {schedules.filter((s) => !s.isEmpty && s.date && s.date.startsWith(`${calendarDate.getFullYear()}-${String(calendarDate.getMonth() + 1).padStart(2, '0')}`)).length + (schedules.some((s) => s.isSpanning) ? 1 : 0)} กิจกรรมเดือนนี้
                    </span>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/90 shadow-2xs shrink-0">
                    <Clock className="w-4 h-4 text-blue-600" />
                    <span>
                      {schedules.filter((s) => !s.isEmpty && s.date === '2026-11-08').length} กิจกรรมวันนี้
                    </span>
                  </div>
                </div>

                {/* 3. Calendar Controls Bar (Month Navigation & View Mode Switcher) */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  {/* Left: Month Title + Nav Buttons */}
                  <div className="flex items-center gap-2.5 flex-wrap">
                    <h2 className="text-[22px] font-bold text-[#142B4A] min-w-[170px]">
                      {THAI_MONTHS_FULL[calendarDate.getMonth()]} {calendarDate.getFullYear() + 543}
                    </h2>

                    <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50 p-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() - 1, 1));
                        }}
                        className="p-1.5 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                        title="เดือนก่อนหน้า"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setCalendarDate(new Date(calendarDate.getFullYear(), calendarDate.getMonth() + 1, 1));
                        }}
                        className="p-1.5 rounded-lg hover:bg-white text-slate-600 hover:text-slate-900 transition-all cursor-pointer"
                        title="เดือนถัดไป"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setCalendarDate(new Date(2026, 10, 8));
                        setSelectedCalendarDate(new Date(2026, 10, 8));
                      }}
                      className="px-3.5 py-1.5 rounded-xl border border-blue-200 bg-blue-50/80 hover:bg-blue-100 text-blue-700 font-bold text-[16px] transition-all cursor-pointer shadow-2xs"
                    >
                      วันนี้
                    </button>
                  </div>

                  {/* Right: Filter & View Mode Switcher */}
                  <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                    {/* Filter Dropdown */}
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => setIsFilterDropdownOpen((prev) => !prev)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-[16px] font-semibold transition-all cursor-pointer ${
                          calendarRoomFilter !== 'all'
                            ? 'bg-blue-50 border-blue-400 text-blue-700'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <Filter className="w-4 h-4 text-blue-600" />
                        <span>ตัวกรอง</span>
                        {calendarRoomFilter !== 'all' && (
                          <span className="w-2 h-2 rounded-full bg-blue-600" />
                        )}
                      </button>

                      {isFilterDropdownOpen && (
                        <div className="absolute right-0 mt-1.5 w-64 bg-white rounded-xl shadow-xl border border-slate-200 p-3 z-30 space-y-2 animate-in fade-in zoom-in-95 duration-150">
                          <div className="text-[15px] font-bold text-slate-800">กรองตามห้องเรียน</div>
                          <select
                            value={calendarRoomFilter}
                            onChange={(e) => {
                              setCalendarRoomFilter(e.target.value);
                              setIsFilterDropdownOpen(false);
                            }}
                            className="w-full text-[15px] p-2 rounded-lg border border-slate-200 bg-slate-50 text-slate-700 focus:outline-none focus:ring-1 focus:ring-blue-500"
                          >
                            <option value="all">ห้องเรียนทั้งหมด</option>
                            <option value="DT-LAB 2">DT-LAB 2</option>
                            <option value="IT-302">IT-302</option>
                            <option value="COM-LAB 4">COM-LAB 4</option>
                            <option value="COLA 209">COLA 209</option>
                            <option value="ประชุมใหญ่">ห้องประชุมใหญ่</option>
                          </select>
                        </div>
                      )}
                    </div>

                    {/* View Mode Switcher: เดือน / สัปดาห์ / วัน */}
                    <div className="inline-flex p-1 bg-slate-100 rounded-xl border border-slate-200 text-[16px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setCalendarViewMode('month')}
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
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
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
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
                        className={`px-3 py-1 rounded-lg transition-all cursor-pointer ${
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

                {/* 4. Main Calendar Views */}
                {calendarViewMode === 'month' ? (
                  /* ==============================================================
                     VIEW 1: MONTHLY CALENDAR GRID (ตามภาพตัวอย่าง media_1794976080192_19cb9746.jpg)
                     ============================================================== */
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto">
                      <div className="min-w-[980px]">
                        {/* 7 Columns Day Header: อาทิตย์ ถึง เสาร์ */}
                        <div className="grid grid-cols-7 border-b border-slate-200 bg-[#FAFBFD] text-center text-[17px] font-bold text-slate-600">
                          {['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'].map((dName, idx) => (
                            <div
                              key={dName}
                              className={`py-3 px-2 border-r border-slate-200/70 last:border-r-0 ${
                                idx === 0 ? 'text-rose-600' : idx === 6 ? 'text-indigo-600' : 'text-slate-700'
                              }`}
                            >
                              {dName}
                            </div>
                          ))}
                        </div>

                        {/* Calendar 7x5 or 7x6 Grid Cells */}
                        <div className="grid grid-cols-7 divide-y divide-slate-200">
                          {(() => {
                            const curYear = calendarDate.getFullYear();
                            const curMonth = calendarDate.getMonth();
                            const firstDayIndex = new Date(curYear, curMonth, 1).getDay(); // 0 = Sun
                            const daysInMonth = new Date(curYear, curMonth + 1, 0).getDate();
                            const prevMonthDays = new Date(curYear, curMonth, 0).getDate();

                            const totalCells = Math.ceil((firstDayIndex + daysInMonth) / 7) * 7;
                            const cells = [];

                            for (let i = 0; i < totalCells; i++) {
                              const colIdx = i % 7;
                              const isPrevMonth = i < firstDayIndex;
                              const isNextMonth = i >= firstDayIndex + daysInMonth;

                              let dayNum = 0;
                              let cellYear = curYear;
                              let cellMonth = curMonth;

                              if (isPrevMonth) {
                                dayNum = prevMonthDays - firstDayIndex + i + 1;
                                cellMonth = curMonth - 1;
                              } else if (isNextMonth) {
                                dayNum = i - (firstDayIndex + daysInMonth) + 1;
                                cellMonth = curMonth + 1;
                              } else {
                                dayNum = i - firstDayIndex + 1;
                              }

                              const cellDateObj = new Date(cellYear, cellMonth, dayNum);
                              const cellDateStr = `${cellDateObj.getFullYear()}-${String(cellDateObj.getMonth() + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                              const isToday = curYear === 2026 && curMonth === 10 && dayNum === 8 && !isPrevMonth && !isNextMonth;

                              // Filter items for this date
                              const dayItems = schedules.filter((s) => {
                                if (s.isEmpty) return false;
                                if (calendarRoomFilter !== 'all' && (!s.room || !s.room.includes(calendarRoomFilter))) return false;
                                if (s.date) return s.date === cellDateStr;
                                return false;
                              });

                              // Check if date falls in Multi-day Exam Period (Nov 22-25, 2026)
                              const isExamSpanDay = !isPrevMonth && !isNextMonth && dayNum >= 22 && dayNum <= 25;
                              const isExamSpanStart = !isPrevMonth && !isNextMonth && dayNum === 22;

                              cells.push(
                                <div
                                  key={`cell-${i}`}
                                  className={`min-h-[125px] p-1.5 border-r border-slate-200/70 last:border-r-0 flex flex-col justify-between transition-colors relative group ${
                                    isPrevMonth || isNextMonth ? 'bg-slate-50/40 text-slate-300' : 'bg-white hover:bg-blue-50/20'
                                  } ${isToday ? 'bg-blue-50/30' : ''}`}
                                >
                                  {/* Day Number Row */}
                                  <div className="flex items-center justify-between mb-1">
                                    {/* Quick Add Button on cell hover */}
                                    {!isPrevMonth && !isNextMonth ? (
                                      <button
                                        type="button"
                                        onClick={() => handleOpenAddModal(cellDateStr)}
                                        className="w-5 h-5 rounded-md hover:bg-blue-100 text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-xs"
                                        title={`เพิ่มกิจกรรมวันที่ ${dayNum} ${THAI_MONTHS_SHORT[curMonth]}`}
                                      >
                                        <Plus className="w-3.5 h-3.5" />
                                      </button>
                                    ) : (
                                      <span />
                                    )}

                                    {/* Number pill */}
                                    {isToday ? (
                                      <div className="w-7 h-7 rounded-full bg-[#2563EB] text-white flex items-center justify-center font-bold text-[15px] shadow-xs">
                                        {dayNum}
                                      </div>
                                    ) : (
                                      <span
                                        className={`text-[16px] font-semibold px-1 select-none ${
                                          isPrevMonth || isNextMonth
                                            ? 'text-slate-300'
                                            : colIdx === 0
                                            ? 'text-rose-600'
                                            : colIdx === 6
                                            ? 'text-indigo-600'
                                            : 'text-slate-700'
                                        }`}
                                      >
                                        {dayNum}
                                      </span>
                                    )}
                                  </div>

                                  {/* Event Items inside day cell */}
                                  <div className="space-y-1 flex-1">
                                    {/* Spanning Bar for Multi-day Exam (Nov 22 - 25) */}
                                    {isExamSpanDay && (
                                      <div
                                        onClick={() =>
                                          handleOpenDetailModal({
                                            id: 'EVT-EXAM-FINAL',
                                            code: 'EXAM-FINAL',
                                            name: 'สอบปลายภาคเรียน (Final Examination)',
                                            date: '22 - 25 พ.ย. 2569',
                                            time: '08:30 – 16:30 น.',
                                            instructor: 'คณะกรรมการฝ่ายวิชาการและการสอบ',
                                            room: 'ห้องสอบ DT-HALL 1 & COM-LAB 4',
                                            status: 'scheduled'
                                          })
                                        }
                                        className={`cursor-pointer text-[13.5px] font-bold text-white bg-[#2563EB] py-1 px-2 shadow-2xs hover:bg-[#1D4ED8] transition-all flex items-center gap-1.5 ${
                                          isExamSpanStart ? 'rounded-l-lg' : ''
                                        } ${dayNum === 25 ? 'rounded-r-lg' : ''}`}
                                        title="สอบปลายภาคเรียน (22-25 พ.ย. 2569)"
                                      >
                                        {isExamSpanStart && <span>สอบปลายภาคเรียน</span>}
                                        {!isExamSpanStart && (
                                          <span className="opacity-75 truncate text-[12px]">สอบปลายภาค...</span>
                                        )}
                                      </div>
                                    )}

                                    {/* Single-day Event Pills */}
                                    {dayItems.map((evt) => {
                                      // Determine badge theme color matching the user's reference photo
                                      let colorClass = 'bg-[#2563EB] text-white hover:bg-blue-700'; // Default Blue
                                      if (evt.color === 'amber' || evt.category?.includes('แผนงาน') || evt.category?.includes('พัสดุ')) {
                                        colorClass = 'bg-[#D97706] text-white hover:bg-amber-700'; // Amber/Orange
                                      } else if (evt.color === 'purple' || evt.category?.includes('สุขอนามัย') || evt.category?.includes('ผู้ปกครอง')) {
                                        colorClass = 'bg-[#7C3AED] text-white hover:bg-purple-700'; // Purple
                                      } else if (evt.color === 'teal' || evt.category?.includes('ประชุมประจำเดือน')) {
                                        colorClass = 'bg-[#0D9488] text-white hover:bg-teal-700'; // Teal/Mint
                                      } else if (evt.color === 'magenta' || evt.color === 'pink' || evt.category?.includes('สัมมนา')) {
                                        colorClass = 'bg-[#DB2777] text-white hover:bg-pink-700'; // Magenta
                                      } else if (evt.color === 'rose' || evt.category?.includes('จิตอาสา')) {
                                        colorClass = 'bg-[#E11D48] text-white hover:bg-rose-700'; // Rose
                                      }

                                      const displayTime = (evt.startTime || evt.time || '').replace(' น.', '').split(/[–-]/)[0];

                                      return (
                                        <div
                                          key={evt.id}
                                          onClick={() => handleOpenDetailModal(evt)}
                                          className={`px-2 py-0.5 rounded-lg text-[13px] font-semibold cursor-pointer truncate shadow-2xs flex items-center gap-1 transition-all ${colorClass}`}
                                          title={`${evt.startTime || evt.time || ''} ${evt.name} (${evt.room || ''})`}
                                        >
                                          {displayTime && (
                                            <span className="font-mono font-bold opacity-90 shrink-0">
                                              {displayTime}
                                            </span>
                                          )}
                                          <span className="truncate">{evt.name}</span>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              );
                            }
                            return cells;
                          })()}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : calendarViewMode === 'week' ? (
                  /* ==============================================================
                     VIEW 2: WEEKLY TIMETABLE VIEW WITH DATES
                     ============================================================== */
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden">
                    <div className="overflow-x-auto p-4 custom-scrollbar">
                      <div className="min-w-[960px]">
                        <div className="grid grid-cols-7 border-b border-slate-200 pb-3 text-center">
                          {['อาทิตย์ (8 พ.ย.)', 'จันทร์ (9 พ.ย.)', 'อังคาร (10 พ.ย.)', 'พุธ (11 พ.ย.)', 'พฤหัส (12 พ.ย.)', 'ศุกร์ (13 พ.ย.)', 'เสาร์ (14 พ.ย.)'].map((dName, idx) => (
                            <div key={dName} className={`font-bold text-[17px] ${idx === 0 ? 'text-rose-600' : 'text-slate-800'}`}>
                              {dName}
                            </div>
                          ))}
                        </div>

                        {/* Week Period Rows */}
                        <div className="divide-y divide-slate-100 mt-2">
                          {['ช่วงเช้า (08:30–12:00 น.)', 'ช่วงบ่าย (13:00–16:30 น.)', 'ช่วงค่ำ (17:00–20:00 น.)'].map((periodName, pIdx) => {
                            const slotKey = pIdx === 0 ? 'morning' : pIdx === 1 ? 'afternoon' : 'evening';
                            const weekDays = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];

                            return (
                              <div key={periodName} className="py-2.5">
                                <div className="text-[15px] font-bold text-slate-500 mb-1.5 flex items-center gap-1.5">
                                  <Clock className="w-4 h-4 text-blue-500" />
                                  <span>{periodName}</span>
                                </div>
                                <div className="grid grid-cols-7 gap-2">
                                  {weekDays.map((dName) => {
                                    const matching = schedules.filter((s) => !s.isEmpty && s.day === dName && s.timeSlot === slotKey);
                                    return (
                                      <div key={dName} className="min-h-[75px] p-2 rounded-xl bg-slate-50/70 border border-slate-200/70 flex flex-col gap-1.5">
                                        {matching.length > 0 ? (
                                          matching.map((item) => (
                                            <div
                                              key={item.id}
                                              onClick={() => handleOpenDetailModal(item)}
                                              className="p-1.5 rounded-lg bg-white border border-blue-200 shadow-2xs hover:border-blue-400 cursor-pointer text-[13.5px]"
                                            >
                                              <div className="font-bold text-slate-800 truncate">{item.name}</div>
                                              <div className="text-slate-500 text-[12px] flex items-center justify-between mt-0.5">
                                                <span>{item.room}</span>
                                                <span className="font-mono text-blue-600 font-semibold">{item.time?.split(/[–-]/)[0]}</span>
                                              </div>
                                            </div>
                                          ))
                                        ) : (
                                          <span className="text-[13px] text-slate-300 self-center my-auto">-</span>
                                        )}
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* ==============================================================
                     VIEW 3: DAY AGENDA VIEW (มุมมองรายวัน)
                     ============================================================== */
                  <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-4">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-[20px] font-bold text-slate-900">
                          กำหนดการประจำวัน • {formatThaiDateWithDay(selectedCalendarDate)}
                        </h3>
                        <p className="text-[16px] text-slate-500">
                          รายการวิชาเรียน การฝึกอบรม และกิจกรรมที่จัดขึ้นในวันนี้
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleOpenAddModal('2026-11-18')}
                        className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white font-bold text-[16px] hover:bg-blue-700 flex items-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <Plus className="w-4 h-4" />
                        <span>เพิ่มในวันนี้</span>
                      </button>
                    </div>

                    {/* Agenda items list */}
                    <div className="space-y-3">
                      {schedules.filter((s) => !s.isEmpty && (s.date === '2026-11-08' || s.date === '2026-11-18' || s.day === 'พุธ')).length > 0 ? (
                        schedules
                          .filter((s) => !s.isEmpty && (s.date === '2026-11-08' || s.date === '2026-11-18' || s.day === 'พุธ'))
                          .map((item) => (
                            <div
                              key={item.id}
                              className="p-4 rounded-xl border border-slate-200 bg-white hover:border-blue-300 hover:shadow-xs transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                            >
                              <div className="flex items-start gap-3.5">
                                <div className="px-3 py-1.5 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 font-bold font-mono text-[16px] shrink-0">
                                  {item.time || '09:00 - 12:00'}
                                </div>
                                <div>
                                  <h4 className="text-[19px] font-bold text-slate-900 leading-snug">
                                    {item.name}
                                  </h4>
                                  <div className="flex items-center gap-3 text-[15px] text-slate-500 mt-1 flex-wrap">
                                    <span className="flex items-center gap-1 font-mono text-slate-700">
                                      <BookOpen className="w-4 h-4 text-slate-400" />
                                      {item.code}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <User className="w-4 h-4 text-slate-400" />
                                      {item.instructor}
                                    </span>
                                    <span className="flex items-center gap-1">
                                      <MapPin className="w-4 h-4 text-slate-400" />
                                      {item.room}
                                    </span>
                                  </div>
                                </div>
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                <button
                                  type="button"
                                  onClick={() => handleOpenDetailModal(item)}
                                  className="px-3 py-1.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-semibold text-[15px] cursor-pointer"
                                >
                                  ดูรายละเอียด
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleOpenEditModal(item)}
                                  className="px-3 py-1.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-semibold text-[15px] cursor-pointer"
                                >
                                  แก้ไข
                                </button>
                              </div>
                            </div>
                          ))
                      ) : (
                        <div className="text-center py-12 text-slate-400 text-[17px]">
                          ไม่มีตารางเรียนหรือกิจกรรมในวันนี้
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
'''

# Read original
with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

start_marker = ") : activeMenu === 'manage-schedule' ? ("
end_marker = ") : (\n              <AdminModules activeMenu={activeMenu}"

idx_s = text.find(start_marker)
idx_e = text.find(end_marker)

if idx_s == -1 or idx_e == -1:
    print("Markers not found!")
    exit(1)

# Replace the manage-schedule JSX
text = text[:idx_s] + manage_schedule_jsx + "\n            " + text[idx_e:]
print("Replaced manage-schedule JSX successfully.")

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(text)
