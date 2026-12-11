with open('frontend/src/components/AdminSchedule.jsx', 'r', encoding='utf-8') as f:
    text = f.read()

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
p_emp_start = text.find("const INITIAL_EMPLOYEES = [", p_sched_start)

if p_sched_start != -1 and p_emp_start != -1:
    text = text[:p_sched_start] + orig_sched_code + "\n\n" + orig_exams_code + "\n\n" + text[p_emp_start:]
    print("Successfully replaced with original INITIAL_SCHEDULE and INITIAL_EXAMS!")

with open('frontend/src/components/AdminSchedule.jsx', 'w', encoding='utf-8') as f:
    f.write(text)

print("Saved AdminSchedule.jsx!")
