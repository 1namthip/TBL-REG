# คู่มือโครงสร้างฐานข้อมูลระบบ TBL REG (Database Documentation)

เอกสารกำกับและคำอธิบายโครงสร้างฐานข้อมูลสำหรับ **ระบบบริหารจัดการการอบรมและการเรียนรู้ (TBL REG - Training & Learning Management System)**
ออกแบบตามมาตรฐาน **MySQL 8.0** โดยอ้างอิงจากเอกสารข้อกำหนด `ออกแบบตารางdatdbase.docx`

---

## 1. ข้อมูลภาพรวม (Overview)

- **Database Name:** `tbl_reg`
- **Database Engine:** `InnoDB`
- **Character Set:** `utf8mb4`
- **Collation:** `utf8mb4_unicode_ci`
- **จำนวนตารางทั้งหมด:** 19 ตาราง
- **การจัดกลุ่ม:** แบ่งออกเป็น 4 กลุ่มฟังก์ชันหลัก

---

## 2. โครงสร้างตารางทั้ง 19 ตาราง (แบ่งตามกลุ่มข้อมูล)

### กลุ่มที่ 1: ข้อมูลผู้ใช้งานและพนักงาน (Users & Employees)
1. **`departments` (ข้อมูลแผนก)**
   - บทบาท: จัดเก็บรายชื่อแผนกและฝ่ายงาน เช่น IT, HR, ฝ่ายปฏิบัติการ (OPS), ฝ่ายควบคุมคุณภาพ (QA)
   - คีย์หลัก: `department_id` (INT Auto Increment)
   - ดัชนีเอกลักษณ์: `department_code` (UNIQUE)

2. **`employees` (ข้อมูลพนักงาน)**
   - บทบาท: จัดเก็บข้อมูลพนักงานและผู้ปฏิบัติงานของ TBL รองรับการระบุสังกัด และฟิลด์ `Regional` ตามข้อกำหนด UI
   - คีย์หลัก: `employee_id` (INT Auto Increment)
   - คีย์นอก: `department_id` เชื่อมโยงไปยัง `departments(department_id)`
   - คอลัมน์สำคัญ: `employee_code` (UNIQUE), `first_name`, `last_name`, `position`, `email`, `phone`, `employment_status`, `Regional`

3. **`users` (บัญชีผู้ใช้งานระบบ)**
   - บทบาท: จัดเก็บบัญชีสำหรับ Login เข้าสู่ระบบ แยกบทบาทตามสิทธิ์ `admin` และ `employee`
   - คีย์หลัก: `user_id` (INT Auto Increment)
   - คีย์นอก: `employee_id` (UNIQUE FK 1:1) เชื่อมโยงไปยัง `employees(employee_id)`
   - คอลัมน์สำคัญ: `username` (UNIQUE), `password_hash` (bcrypt), `role`, `is_active`, `last_login`

---

### กลุ่มที่ 2: ข้อมูลวิชาและการเรียน (Courses & Learning Records)
4. **`courses` (ข้อมูลวิชาอบรม)**
   - บทบาท: หลักสูตรการอบรม เกณฑ์คะแนนสอบผ่าน Pre-test, Post-test และอายุการรับรอง
   - คีย์หลัก: `course_id` (INT Auto Increment)
   - คอลัมน์สำคัญ: `course_code` (UNIQUE), `course_name`, `pre_passing_score`, `post_passing_score`, `validity_months`, `course_status`

5. **`course_sessions` (รอบการอบรม)**
   - บทบาท: รอบหรือรุ่นที่เปิดอบรม วันเวลาที่จัด และจำนวนที่นั่งรองรับ (`capacity`)
   - คีย์หลัก: `session_id` (INT Auto Increment)
   - คีย์นอก: `course_id` เชื่อมโยงไปยัง `courses(course_id)`
   - คอลัมน์สำคัญ: `session_name`, `start_at`, `end_at`, `capacity`, `session_status` ('open', 'closed', 'completed', 'cancelled')

6. **`employee_course_assignments` (การกำหนดวิชาที่พนักงานต้องเรียน)**
   - บทบาท: บันทึกการมอบหมายวิชาบังคับหรือวิชาเลือกให้พนักงานรายบุคคล พร้อมกำหนดวันครบกำหนด (`due_date`)
   - คีย์หลัก: `assignment_id` (INT Auto Increment)
   - คีย์นอก: `employee_id` เชื่อมโยง `employees`, `course_id` เชื่อมโยง `courses`, `assigned_by` เชื่อมโยง `users`
   - คอลัมน์สำคัญ: `due_date`, `assignment_status` ('assigned', 'in_progress', 'completed', 'expired', 'cancelled')

7. **`registrations` (การลงทะเบียนเข้ารับการอบรม)**
   - บทบาท: การลงทะเบียนรอบอบรมของพนักงาน สถานะการอนุมัติ และผู้ดำเนินการ
   - คีย์หลัก: `registration_id` (INT Auto Increment)
   - คีย์นอก: `employee_id`, `course_id`, `session_id`, `requested_by`, `approved_by`
   - คอลัมน์สำคัญ: `registration_status` ('pending', 'approved', 'rejected', 'cancelled'), `registered_at`, `approved_at`, `note`

8. **`training_records` (ประวัติการเรียนรายบุคคล)**
   - บทบาท: ติดตามสถานะความคืบหน้า วันที่เริ่มเรียน วันที่สำเร็จหลักสูตร และวันหมดอายุของใบรับรอง
   - คีย์หลัก: `record_id` (INT Auto Increment)
   - คีย์นอก: `registration_id` (UNIQUE FK 1:1) เชื่อมโยงไปยัง `registrations(registration_id)`
   - คอลัมน์สำคัญ: `learning_status` ('not_started', 'in_progress', 'completed'), `started_at`, `completed_at`, `expiry_date`

9. **`test_results` (ผลคะแนนสอบ)**
   - บทบาท: ผลการทดสอบ Pre-test / Post-test บันทึกครั้งที่สอบ คะแนนที่ได้ และสถานะผ่าน/ตก
   - คีย์หลัก: `test_id` (INT Auto Increment)
   - คีย์นอก: `record_id` เชื่อมโยงไปยัง `training_records(record_id)`
   - คอลัมน์สำคัญ: `test_type` ('pre_test', 'post_test'), `attempt_no`, `score`, `total_score`, `passing_score_snapshot`, `result_status`

---

### กลุ่มที่ 3: ข่าวสารและการแจ้งเตือน (News & Notifications)
10. **`news` (ข่าวสารและประกาศ)**
    - บทบาท: จัดเก็บข่าวสาร ประกาศ และประชาสัมพันธ์กิจกรรมอบรม
    - คีย์หลัก: `news_id` (INT Auto Increment)
    - คีย์นอก: `created_by` เชื่อมโยงไปยัง `users(user_id)`
    - คอลัมน์สำคัญ: `title`, `content`, `image_url`, `status`, `published_at`

11. **`notifications` (รายการแจ้งเตือนกลาง)**
    - บทบาท: การแจ้งเตือนจากระบบ การแจ้งเตือนเตือนหลักสูตร และผลสอบ
    - คีย์หลัก: `notification_id` (INT Auto Increment)
    - คีย์นอก: `created_by` เชื่อมโยงไปยัง `users(user_id)`
    - คอลัมน์สำคัญ: `title`, `message`, `notification_type` ('system', 'course', 'exam', 'reminder')

12. **`notification_recipients` (ผู้รับการแจ้งเตือน)**
    - บทบาท: รายชื่อผู้ใช้ที่ต้องได้รับการแจ้งเตือน พร้อมสถานะการอ่าน
    - คีย์หลัก: `recipient_id` (INT Auto Increment)
    - คีย์นอก: `notification_id`, `user_id`
    - คอลัมน์สำคัญ: `is_read`, `sent_at`, `read_at`

13. **`notification_reads` (ประวัติการอ่านการแจ้งเตือน)**
    - บทบาท: บันทึกวันเวลาที่ผู้ใช้งานเปิดอ่านการแจ้งเตือน
    - คีย์หลัก: `notification_read_id` (INT Auto Increment)
    - คีย์นอก: `notification_id`, `user_id`
    - คอลัมน์สำคัญ: `read_at`

14. **`login_logs` (ประวัติการเข้าสู่ระบบ)**
    - บทบาท: บันทึกความปลอดภัยในการล็อกอิน (Audit Security)
    - คีย์หลัก: `login_id` (BIGINT Auto Increment)
    - คีย์นอก: `user_id` (NULL ได้ หากล็อกอินไม่สำเร็จ)
    - คอลัมน์สำคัญ: `login_status` ('success', 'failed', 'blocked'), `ip_address`, `user_agent`, `created_at`

---

### กลุ่มที่ 4: ระบบหลังบ้านและ API (System, Settings & Logs)
15. **`audit_logs` (ประวัติการทำรายการในระบบ)**
    - บทบาท: บันทึกประวัติกิจกรรมและการเปลี่ยนแปลงข้อมูลสำคัญ (Audit Trail)
    - คีย์หลัก: `log_id` (BIGINT Auto Increment)
    - คีย์นอก: `user_id` เชื่อมโยงไปยัง `users(user_id)`
    - คอลัมน์สำคัญ: `action`, `module`, `description`, `ip_address`, `created_at`

16. **`system_settings` (การตั้งค่าระบบ)**
    - บทบาท: คีย์-ค่าสำหรับปรับแต่งพารามิเตอร์ของระบบ เช่น เกณฑ์คะแนนสอบผ่าน, ขนาดไฟล์อัปโหลด
    - คีย์หลัก: `setting_id` (INT Auto Increment)
    - คอลัมน์สำคัญ: `setting_key` (UNIQUE), `setting_value`, `description`, `updated_at`

17. **`terms_conditions` (ข้อตกลงและเงื่อนไข)**
    - บทบาท: ข้อกำหนด นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) และเวอร์ชัน
    - คีย์หลัก: `term_id` (INT Auto Increment)
    - คอลัมน์สำคัญ: `title`, `content`, `version`, `is_active`, `effective_at`

18. **`user_term_acceptances` (การยอมรับข้อตกลง)**
    - บทบาท: บันทึกประวัติการกดยินยอมข้อตกลงของผู้ใช้แต่ละคน
    - คีย์หลัก: `acceptance_id` (INT Auto Increment)
    - คีย์นอก: `user_id`, `term_id`
    - คอลัมน์สำคัญ: `accepted_at`

19. **`api_sync_logs` (ประวัติการเชื่อมโยงข้อมูล API)**
    - บทบาท: ติดตามผลการซิงก์ข้อมูลจากระบบภายนอก เช่น HR Core, LMS
    - คีย์หลัก: `sync_id` (BIGINT Auto Increment)
    - คีย์นอก: `triggered_by` (NULL ได้ หากรันจาก CRON/Scheduler)
    - คอลัมน์สำคัญ: `source_system`, `sync_type`, `sync_status`, `records_received`, `records_success`, `records_failed`, `error_message`, `started_at`, `completed_at`

---

## 3. แผนภาพความสัมพันธ์ของเอนทิตี (Entity-Relationship Diagram)

```mermaid
erDiagram
    departments ||--o{ employees : "มีพนักงานสังกัด"
    employees ||--o| users : "เป็นเจ้าของบัญชี (1:1)"
    
    employees ||--o{ employee_course_assignments : "ได้รับมอบหมายวิชา"
    courses ||--o{ employee_course_assignments : "ถูกมอบหมาย"
    users ||--o{ employee_course_assignments : "กำหนดโดย (assigned_by)"

    courses ||--o{ course_sessions : "เปิดรอบอบรม"
    
    employees ||--o{ registrations : "ลงทะเบียนเรียน"
    courses ||--o{ registrations : "ถูกลงทะเบียน"
    course_sessions ||--o{ registrations : "รอบที่ลงทะเบียน"
    users ||--o{ registrations : "อนุมัติโดย (approved_by)"

    registrations ||--|| training_records : "สร้างประวัติการเรียน (1:1)"
    training_records ||--o{ test_results : "มีผลสอบ Pre/Post"

    users ||--o{ news : "เผยแพร่ข่าว"
    users ||--o{ notifications : "สร้างการแจ้งเตือน"
    notifications ||--o{ notification_recipients : "ส่งให้ผู้ใช้"
    users ||--o{ notification_recipients : "รับการแจ้งเตือน"
    notifications ||--o{ notification_reads : "ประวัติการอ่าน"
    users ||--o{ notification_reads : "อ่านการแจ้งเตือน"

    users ||--o{ login_logs : "บันทึกการล็อกอิน"
    users ||--o{ audit_logs : "บันทึกการทำรายการ"
    
    users ||--o{ user_term_acceptances : "กดยอมรับ"
    terms_conditions ||--o{ user_term_acceptances : "ข้อตกลงที่ยอมรับ"
    users ||--o{ api_sync_logs : "สั่งรันการซิงก์ข้อมูล"
```

---

## 4. วิธีการนำเข้าฐานข้อมูลใน MySQL 8.0 (Import Guide)

### วิธีที่ 1: ผ่านทาง Command Line (MySQL CLI)
1. เปิด Command Prompt หรือ PowerShell ในโฟลเดอร์โปรเจกต์ `c:\MyProjecttbl`
2. ล็อกอินและรันสร้าง Schema:
   ```bash
   mysql -u root -p < database/schema.sql
   ```
3. รันนำเข้าข้อมูลตัวอย่าง (Seed Data):
   ```bash
   mysql -u root -p < database/seed.sql
   ```

### วิธีที่ 2: ผ่าน MySQL Workbench / DBeaver
1. เชื่อมต่อไปยัง MySQL Server 8.0 ของท่าน
2. ไปที่เมนู **File** -> **Open SQL Script...**
3. เลือกไฟล์ `database/schema.sql` แล้วกดปุ่ม Execute (ไอคอนสายฟ้า ⚡)
4. เปิดไฟล์ `database/seed.sql` แล้วกดปุ่ม Execute (ไอคอนสายฟ้า ⚡) อีกครั้ง
5. รีเฟรชดูในแถบ Schemas จะพบฐานข้อมูล `tbl_reg` พร้อม 19 ตารางครบถ้วน

### วิธีที่ 3: ผ่านส่วนขยาย Database Client บน VS Code
1. ติดตั้ง Extension: **Database Client** หรือ **MySQL** ใน VS Code
2. สร้าง Connection ไปยัง MySQL Server
3. เปิดไฟล์ `database/schema.sql` คลิกขวาเลือก **Run SQL Query**
4. เปิดไฟล์ `database/seed.sql` คลิกขวาเลือก **Run SQL Query**

---

## 5. รายการไฟล์ในโฟลเดอร์ `database/`
- [schema.sql](file:///c:/MyProjecttbl/database/schema.sql) : สคริปต์ DDL สำหรับสร้างฐานข้อมูล `tbl_reg` และ 19 ตาราง พร้อม Constraints, Indexes, Foreign Keys และ Comment ภาษาไทย
- [seed.sql](file:///c:/MyProjecttbl/database/seed.sql) : สคริปต์ DML สำหรับ Insert ข้อมูลตัวอย่างจำลอง สำหรับทดสอบทั้ง 19 ตาราง
- [README.md](file:///c:/MyProjecttbl/database/README.md) : เอกสารคำอธิบายตาราง ความสัมพันธ์ และคู่มือการนำเข้า
