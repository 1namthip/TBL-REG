with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

idx_m1 = text.find('{isDetailModalOpen && selectedCourseForDetail && (')
idx_m4 = text.find('{isPrintModalOpen && (')

if idx_m1 == -1 or idx_m4 == -1:
    print("Modal boundaries not found!")
    exit(1)

new_modals_jsx = '''{isDetailModalOpen && selectedCourseForDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-lg w-full p-6 space-y-4 animate-in zoom-in-95 duration-200">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <span className="px-2.5 py-0.5 rounded-md font-bold font-mono text-[16px] bg-slate-100 text-slate-800 border border-slate-200">
                    {selectedCourseForDetail.code}
                  </span>
                  {selectedCourseForDetail.status === 'cancelled' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[14px] font-semibold bg-slate-100 text-slate-600 border border-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-slate-400" />
                      ยกเลิกการสอน
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[14px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200/80">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      ตามกำหนด
                    </span>
                  )}
                  {selectedCourseForDetail.isMiddaySpan && (
                    <span className="px-2 py-0.5 rounded text-[13px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">
                      ☀️ คาบเริ่มเที่ยง
                    </span>
                  )}
                  {selectedCourseForDetail.isEvening && (
                    <span className="px-2 py-0.5 rounded text-[13px] font-semibold bg-indigo-50 text-indigo-800 border border-indigo-200">
                      🌙 ภาคค่ำ
                    </span>
                  )}
                </div>
                <h3 className="text-[21px] font-bold text-slate-900 leading-snug">
                  {selectedCourseForDetail.name}
                </h3>
                <p className="text-[16px] text-slate-500 mt-0.5">
                  ภาคเรียนที่ 2/2569 • โรงเรียนครูพลวัตน์ Online
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsDetailModalOpen(false)}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
                title="ปิด"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Structured Card 1: กำหนดการและสถานที่ (Schedule & Location with Thai Date) */}
            <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5 space-y-3">
              <div className="text-[16px] font-bold text-slate-700 flex items-center gap-1.5 border-b border-slate-200/60 pb-1.5">
                <Calendar className="w-4 h-4 text-blue-600" />
                <span>กำหนดการเรียนและห้องเรียน</span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[17px]">
                <div className="flex items-start gap-2 sm:col-span-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">วันที่เรียน:</span>
                  <span className="font-bold text-blue-700">
                    {formatThaiDateWithDay(selectedCourseForDetail.date || selectedCourseForDetail.startDate) || (selectedCourseForDetail.day?.startsWith('วัน') ? selectedCourseForDetail.day : `วัน${selectedCourseForDetail.day}`)}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">เวลาเรียน:</span>
                  <span className="font-bold text-slate-800 font-mono">
                    {selectedCourseForDetail.time}
                  </span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">ห้องเรียน:</span>
                  <span className="font-bold text-slate-800 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    {cleanRoom(selectedCourseForDetail.room)}
                  </span>
                </div>
              </div>
            </div>

            {/* Structured Card 2: ผู้สอนและเอกสารการสอน (Instructor & Materials) */}
            <div className="bg-slate-50/70 border border-slate-200/70 rounded-xl p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 text-[16px] min-w-[70px]">อาจารย์ผู้สอน:</span>
                  <span className="font-bold text-slate-800 text-[17px] flex items-center gap-1">
                    <User className="w-3.5 h-3.5 text-slate-400" />
                    {selectedCourseForDetail.instructor}
                  </span>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[16px]">
                <div className="flex items-center gap-2">
                  <span className="text-slate-500 min-w-[70px]">เอกสารการสอน:</span>
                  <span className="font-medium text-slate-700">
                    {selectedCourseForDetail.hasSlides ? (
                      <span className="flex items-center gap-1 text-slate-800 font-mono text-[15px]">
                        <FileText className="w-3.5 h-3.5 text-blue-600" />
                        {selectedCourseForDetail.slideUrl || `${selectedCourseForDetail.code}-Lecture.pdf`}
                      </span>
                    ) : (
                      <span className="text-slate-400 italic">ไม่มีเอกสารในระบบ</span>
                    )}
                  </span>
                </div>

                {selectedCourseForDetail.hasSlides && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsDetailModalOpen(false);
                      handleViewSlide(selectedCourseForDetail);
                    }}
                    className="px-2.5 py-1 rounded-lg text-[15px] font-semibold text-blue-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 transition-colors cursor-pointer shrink-0"
                  >
                    เปิดดูสไลด์
                  </button>
                )}
              </div>
            </div>

            {/* Modal Action Footer: Delete, Toggle Status, Edit */}
            <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2.5">
              {/* Delete Button */}
              <button
                type="button"
                onClick={() => handleDeleteSchedule(selectedCourseForDetail.id)}
                className="py-2 px-3 rounded-xl text-[16px] font-semibold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100/80 border border-rose-200 transition-colors flex items-center gap-1.5 cursor-pointer shadow-2xs"
                title="ลบตารางสอนวิชานี้ออกจากระบบ"
              >
                <Trash2 className="w-4 h-4 text-rose-500" />
                <span>ลบตารางสอน</span>
              </button>

              {/* Status Toggle & Edit Buttons */}
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(selectedCourseForDetail.id)}
                  className={`py-2 px-3 rounded-xl border text-[16px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs ${
                    selectedCourseForDetail.status === 'cancelled'
                      ? 'border-blue-200 text-blue-700 bg-blue-50/70 hover:bg-blue-100'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {selectedCourseForDetail.status === 'cancelled' ? (
                    <>
                      <RotateCcw className="w-4 h-4 text-blue-600" />
                      <span>คืนสถานะ</span>
                    </>
                  ) : (
                    <>
                      <X className="w-4 h-4 text-slate-400" />
                      <span>ยกเลิกการสอน</span>
                    </>
                  )}
                </button>

                <button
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
                  <span>แก้ไขตารางสอน</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 2: ADD SCHEDULE MODAL WITH THAI DATE PICKER         */}
      {/* ========================================================= */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-slate-900">
                  เพิ่มตารางสอน / กิจกรรมการเรียน
                </h3>
                
              </div>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveAddSchedule} className="space-y-4">
              {/* Row 1: Course & Instructor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อรายวิชา / รหัสวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addFormData.courseName}
                    onChange={(e) => setAddFormData({ ...addFormData, courseName: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อวิชา เช่น DT-301 ทันตกรรมหัตถการพื้นฐาน"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อผู้สอน / วิทยากร <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={addFormData.instructor}
                    onChange={(e) => setAddFormData({ ...addFormData, instructor: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อผู้สอน เช่น ดร.A123"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 2: Date Picker (เลือกวันที่จริง พร้อมคำนวณวันในสัปดาห์อัตโนมัติ) */}
              <div className="p-3.5 rounded-xl border border-blue-100 bg-blue-50/40 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <label className="text-[17px] font-bold text-slate-800 flex items-center gap-1.5">
                    <Calendar className="w-4.5 h-4.5 text-blue-600" />
                    <span>วันที่เรียน / วันที่จัดกิจกรรม <span className="text-rose-500">*</span></span>
                  </label>
                  {addFormData.date && (
                    <span className="text-[15px] font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded-lg border border-blue-200 shadow-2xs">
                      {formatThaiDateWithDay(addFormData.date)}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6">
                    <input
                      type="date"
                      value={addFormData.date || '2026-11-18'}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cDay = getThaiDayFromDateStr(val);
                        setAddFormData((prev) => ({
                          ...prev,
                          date: val,
                          day: cDay
                        }));
                      }}
                      required
                      className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer font-sans"
                    />
                  </div>

                  <div className="sm:col-span-6 flex items-center gap-2">
                    <div className="flex-1">
                      <div className="text-[13px] text-slate-500 font-semibold mb-0.5">เวลาเริ่มต้น</div>
                      <input
                        type="time"
                        value={addFormData.startTime || '08:30'}
                        onChange={(e) => setAddFormData((prev) => ({ ...prev, startTime: e.target.value }))}
                        className="w-full px-3 py-1.5 text-[16px] bg-white border border-slate-200 rounded-lg text-slate-800 font-mono"
                      />
                    </div>
                    <span className="text-slate-400 mt-4">–</span>
                    <div className="flex-1">
                      <div className="text-[13px] text-slate-500 font-semibold mb-0.5">เวลาสิ้นสุด</div>
                      <input
                        type="time"
                        value={addFormData.endTime || '12:00'}
                        onChange={(e) => setAddFormData((prev) => ({ ...prev, endTime: e.target.value }))}
                        className="w-full px-3 py-1.5 text-[16px] bg-white border border-slate-200 rounded-lg text-slate-800 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3: Room & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ห้องเรียน / สถานที่
                  </label>
                  <input
                    type="text"
                    value={addFormData.room}
                    onChange={(e) => setAddFormData({ ...addFormData, room: e.target.value })}
                    required
                    placeholder="เช่น ห้อง DT-LAB 2 หรือ ออนไลน์"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    หมวดหมู่
                  </label>
                  <select
                    value={addFormData.category}
                    onChange={(e) => setAddFormData({ ...addFormData, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer"
                  >
                    <option value="วิชาบังคับ">วิชาบังคับ</option>
                    <option value="ทันตกรรม / วิทยาศาสตร์">ทันตกรรม / วิทยาศาสตร์</option>
                    <option value="เทคโนโลยีสารสนเทศ IT">เทคโนโลยีสารสนเทศ IT</option>
                    <option value="บริหารธุรกิจ & Logistics">บริหารธุรกิจ & Logistics</option>
                    <option value="ประชุม / แผนงาน">ประชุม / แผนงาน</option>
                    <option value="การฝึกอบรม">การฝึกอบรม</option>
                    <option value="กิจกรรมพิเศษ">กิจกรรมพิเศษ</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Theme Color for Calendar Pill */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  สีป้ายในปฏิทิน
                </label>
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { id: 'blue', name: 'สีฟ้า (ทั่วไป/วิชาเรียน)', bg: 'bg-[#2563EB]' },
                    { id: 'amber', name: 'สีส้ม (ประชุม/แผนงาน)', bg: 'bg-[#D97706]' },
                    { id: 'purple', name: 'สีม่วง (กิจการ/สุขภาพ)', bg: 'bg-[#7C3AED]' },
                    { id: 'teal', name: 'สีเขียวมินต์ (ประจำเดือน)', bg: 'bg-[#0D9488]' },
                    { id: 'magenta', name: 'สีชมพู (สัมมนา)', bg: 'bg-[#DB2777]' },
                    { id: 'rose', name: 'สีแดง (จิตอาสา/ด่วน)', bg: 'bg-[#E11D48]' }
                  ].map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setAddFormData((prev) => ({ ...prev, color: c.id }))}
                      className={`px-3 py-1 rounded-xl text-[14px] font-bold text-white transition-all cursor-pointer flex items-center gap-1.5 ${c.bg} ${
                        addFormData.color === c.id ? 'ring-2 ring-offset-2 ring-blue-600 scale-105 shadow-xs' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      {addFormData.color === c.id && <Check className="w-3.5 h-3.5 text-white" />}
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 5: Slide Link */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  ลิงก์สไลด์ประกอบการสอน (ถ้ามี)
                </label>
                <div className="relative">
                  <Link2 className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={addFormData.slideUrl}
                    onChange={(e) => setAddFormData({ ...addFormData, slideUrl: e.target.value })}
                    placeholder="วางลิงก์เอกสาร หรือสไลด์ประกอบการสอน"
                    className="w-full pl-10 pr-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <p className="text-[16px] text-slate-400">
                  รายการจะปรากฏในปฏิทินของวันที่เลือกทันทีหลังบันทึก
                </p>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setIsAddModalOpen(false)}
                    className="px-4 py-2 text-[17px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-[17px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    บันทึกตารางสอน
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* MODAL 3: EDIT SCHEDULE MODAL WITH THAI DATE PICKER        */}
      {/* ========================================================= */}
      {isEditModalOpen && selectedCourseForEdit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-100 max-w-2xl w-full p-6 sm:p-8 space-y-5 animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <h3 className="text-[22px] font-bold text-slate-900">
                  แก้ไขตารางสอน / กิจกรรมการเรียน
                </h3>
                <p className="text-[17px] text-slate-500 mt-0.5">
                  แก้ไขรายละเอียดตารางสอนสำหรับ {selectedCourseForEdit.code} {selectedCourseForEdit.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
                title="ปิด"
              >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveEditSchedule} className="space-y-4">
              {/* Row 1: Course & Instructor */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อรายวิชา / รหัสวิชา <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editFormData.courseName}
                    onChange={(e) => setEditFormData({ ...editFormData, courseName: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อวิชา เช่น DT-301 ทันตกรรมหัตถการพื้นฐาน"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ชื่อผู้สอน / วิทยากร <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={editFormData.instructor}
                    onChange={(e) => setEditFormData({ ...editFormData, instructor: e.target.value })}
                    required
                    placeholder="พิมพ์ชื่อผู้สอน เช่น ดร.A123"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Row 2: Date Picker (เลือกวันที่จริง พร้อมคำนวณวันในสัปดาห์อัตโนมัติ) */}
              <div className="p-3.5 rounded-xl border border-blue-100 bg-blue-50/40 space-y-2">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <label className="text-[17px] font-bold text-slate-800 flex items-center gap-1.5">
                    <Calendar className="w-4.5 h-4.5 text-blue-600" />
                    <span>วันที่เรียน / วันที่จัดกิจกรรม <span className="text-rose-500">*</span></span>
                  </label>
                  {editFormData.date && (
                    <span className="text-[15px] font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded-lg border border-blue-200 shadow-2xs">
                      {formatThaiDateWithDay(editFormData.date)}
                    </span>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                  <div className="sm:col-span-6">
                    <input
                      type="date"
                      value={editFormData.date || '2026-11-18'}
                      onChange={(e) => {
                        const val = e.target.value;
                        const cDay = getThaiDayFromDateStr(val);
                        setEditFormData((prev) => ({
                          ...prev,
                          date: val,
                          day: cDay
                        }));
                      }}
                      required
                      className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer font-sans"
                    />
                  </div>

                  <div className="sm:col-span-6 flex items-center gap-2">
                    <div className="flex-1">
                      <div className="text-[13px] text-slate-500 font-semibold mb-0.5">เวลาเริ่มต้น</div>
                      <input
                        type="time"
                        value={editFormData.startTime || '08:30'}
                        onChange={(e) => setEditFormData((prev) => ({ ...prev, startTime: e.target.value }))}
                        className="w-full px-3 py-1.5 text-[16px] bg-white border border-slate-200 rounded-lg text-slate-800 font-mono"
                      />
                    </div>
                    <span className="text-slate-400 mt-4">–</span>
                    <div className="flex-1">
                      <div className="text-[13px] text-slate-500 font-semibold mb-0.5">เวลาสิ้นสุด</div>
                      <input
                        type="time"
                        value={editFormData.endTime || '12:00'}
                        onChange={(e) => setEditFormData((prev) => ({ ...prev, endTime: e.target.value }))}
                        className="w-full px-3 py-1.5 text-[16px] bg-white border border-slate-200 rounded-lg text-slate-800 font-mono"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Row 3: Room & Category */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    ห้องเรียน / สถานที่
                  </label>
                  <input
                    type="text"
                    value={editFormData.room}
                    onChange={(e) => setEditFormData({ ...editFormData, room: e.target.value })}
                    required
                    placeholder="พิมพ์ห้องเรียน เช่น DT-LAB 2"
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>

                <div>
                  <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                    หมวดหมู่
                  </label>
                  <select
                    value={editFormData.category}
                    onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                    className="w-full px-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs cursor-pointer"
                  >
                    <option value="วิชาบังคับ">วิชาบังคับ</option>
                    <option value="ทันตกรรม / วิทยาศาสตร์">ทันตกรรม / วิทยาศาสตร์</option>
                    <option value="เทคโนโลยีสารสนเทศ IT">เทคโนโลยีสารสนเทศ IT</option>
                    <option value="บริหารธุรกิจ & Logistics">บริหารธุรกิจ & Logistics</option>
                    <option value="ประชุม / แผนงาน">ประชุม / แผนงาน</option>
                    <option value="การฝึกอบรม">การฝึกอบรม</option>
                    <option value="กิจกรรมพิเศษ">กิจกรรมพิเศษ</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Theme Color for Calendar Pill */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  สีป้ายในปฏิทิน
                </label>
                <div className="flex items-center gap-2 flex-wrap">
                  {[
                    { id: 'blue', name: 'สีฟ้า (ทั่วไป/วิชาเรียน)', bg: 'bg-[#2563EB]' },
                    { id: 'amber', name: 'สีส้ม (ประชุม/แผนงาน)', bg: 'bg-[#D97706]' },
                    { id: 'purple', name: 'สีม่วง (กิจการ/สุขภาพ)', bg: 'bg-[#7C3AED]' },
                    { id: 'teal', name: 'สีเขียวมินต์ (ประจำเดือน)', bg: 'bg-[#0D9488]' },
                    { id: 'magenta', name: 'สีชมพู (สัมมนา)', bg: 'bg-[#DB2777]' },
                    { id: 'rose', name: 'สีแดง (จิตอาสา/ด่วน)', bg: 'bg-[#E11D48]' }
                  ].map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => setEditFormData((prev) => ({ ...prev, color: c.id }))}
                      className={`px-3 py-1 rounded-xl text-[14px] font-bold text-white transition-all cursor-pointer flex items-center gap-1.5 ${c.bg} ${
                        editFormData.color === c.id ? 'ring-2 ring-offset-2 ring-blue-600 scale-105 shadow-xs' : 'opacity-80 hover:opacity-100'
                      }`}
                    >
                      {editFormData.color === c.id && <Check className="w-3.5 h-3.5 text-white" />}
                      <span>{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Row 5: Slide Link */}
              <div>
                <label className="text-[17px] font-semibold text-slate-700 mb-1.5 block">
                  ลิงก์สไลด์ประกอบการสอน (ถ้ามี)
                </label>
                <div className="relative">
                  <Link2 className="w-4.5 h-4.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={editFormData.slideUrl}
                    onChange={(e) => setEditFormData({ ...editFormData, slideUrl: e.target.value })}
                    placeholder="วางลิงก์สไลด์ประกอบการสอน (ถ้ามี)"
                    className="w-full pl-10 pr-3.5 py-2 text-[17px] bg-white border border-slate-200 rounded-xl text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 shadow-2xs"
                  />
                </div>
              </div>

              {/* Modal Footer */}
              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-slate-100">
                <p className="text-[16px] text-slate-400">
                  ข้อมูลจะถูกบันทึกและอัปเดตลงในปฏิทินทันที
                </p>
                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    type="button"
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 text-[17px] font-semibold text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                  >
                    ยกเลิก
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 text-[17px] font-bold bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-xl shadow-xs transition-colors cursor-pointer"
                  >
                    บันทึกการแก้ไข
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      '''

text = text[:idx_m1] + new_modals_jsx + text[idx_m4:]

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(text)

print("Applied Date Picker modals successfully.")
