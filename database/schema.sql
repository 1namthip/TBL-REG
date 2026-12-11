-- =============================================================================
-- ระบบบริหารจัดการการอบรม TBL REG (Training & Learning Management)
-- Database Schema Script for MySQL 8.0
-- จัดทำจากเอกสารออกแบบฐานข้อมูล: ออกแบบตารางdatdbase.docx
-- ตารางทั้งหมด: 18 ตาราง แบ่งเป็น 4 กลุ่มข้อมูล
-- ฉบับปรับปรุงสำหรับเริ่มพัฒนา Backend (ไม่ลบตารางหรือข้อมูลเดิม)
-- หมายเหตุ: CREATE TABLE IF NOT EXISTS ไม่ใช่ migration สำหรับตารางที่มีอยู่แล้ว
-- สร้างบัญชี Admin ผ่าน Backend โดย hash รหัสผ่านด้วย bcrypt เท่านั้น ห้ามบันทึกรหัสผ่านจริงลง SQL
-- =============================================================================

CREATE DATABASE IF NOT EXISTS `tbl_reg` 
  DEFAULT CHARACTER SET utf8mb4 
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE `tbl_reg`;

-- ใช้ SQL mode ที่ตรวจสอบข้อมูลอย่างเข้มงวด
SET @OLD_SQL_MODE = @@SQL_MODE;
SET SQL_MODE = 'STRICT_TRANS_TABLES,ERROR_FOR_DIVISION_BY_ZERO,NO_ENGINE_SUBSTITUTION';

-- สคริปต์นี้ไม่ DROP TABLE เพื่อป้องกันข้อมูลเดิมสูญหาย
-- หากเคยสร้างตารางไว้แล้ว CREATE TABLE IF NOT EXISTS จะไม่แก้โครงสร้างเดิม

-- =============================================================================
-- กลุ่มที่ 1: ข้อมูลผู้ใช้งานและพนักงาน (Users & Employees)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- ตารางที่ 1: departments (ข้อมูลแผนก)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `departments` (
  `department_id` INT AUTO_INCREMENT COMMENT 'รหัสแผนก',
  `department_code` VARCHAR(30) NOT NULL COMMENT 'รหัสแผนก เช่น IT, HR, OPS',
  `department_name` VARCHAR(150) NOT NULL COMMENT 'ชื่อแผนก',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่สร้างข้อมูลแผนก',
  PRIMARY KEY (`department_id`),
  UNIQUE KEY `uk_departments_code` (`department_code`),
  INDEX `idx_departments_name` (`department_name`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ข้อมูลแผนกและฝ่ายงานในองค์กร';

-- -----------------------------------------------------------------------------
-- ตารางที่ 2: employees (ข้อมูลพนักงาน)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `employees` (
  `employee_id` INT AUTO_INCREMENT COMMENT 'รหัสพนักงานในระบบ (Internal ID)',
  `employee_code` VARCHAR(30) NOT NULL COMMENT 'รหัสพนักงานบริษัท เช่น EMP001, DRI-0001',
  `first_name` VARCHAR(100) NOT NULL COMMENT 'ชื่อพนักงาน',
  `last_name` VARCHAR(100) NOT NULL COMMENT 'นามสกุลพนักงาน',
  `department_id` INT NULL COMMENT 'รหัสแผนกที่สังกัด (FK)',
  `company_name` VARCHAR(150) NULL COMMENT 'บริษัทหรือหน่วยงานที่สังกัด',
  `profile_photo_url` VARCHAR(500) NULL COMMENT 'URL รูปโปรไฟล์พนักงาน',
  `license_type` VARCHAR(100) NULL COMMENT 'ประเภทใบอนุญาต (ถ้ามี)',
  `position` VARCHAR(100) NULL COMMENT 'ตำแหน่งงาน',
  `email` VARCHAR(150) NULL COMMENT 'อีเมลสำหรับติดต่อ',
  `phone` VARCHAR(20) NULL COMMENT 'เบอร์โทรศัพท์ติดต่อ',
  `employment_status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active' COMMENT 'สถานะการทำงาน: active=ทำงานอยู่, inactive=พ้นสภาพ',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่เพิ่มข้อมูลพนักงาน',
  `regional` VARCHAR(100) NULL COMMENT 'ภูมิภาคหรือเขตที่พนักงานสังกัด เช่น สำนักงานใหญ่, ภาคกลาง (DC วังน้อย)',
  PRIMARY KEY (`employee_id`),
  UNIQUE KEY `uk_employees_code` (`employee_code`),
  INDEX `idx_employees_department` (`department_id`),
  INDEX `idx_employees_name` (`first_name`, `last_name`),
  INDEX `idx_employees_regional` (`regional`),
  INDEX `idx_employees_status` (`employment_status`),
  CONSTRAINT `fk_employees_department` 
    FOREIGN KEY (`department_id`) REFERENCES `departments` (`department_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ข้อมูลพนักงานและผู้ปฏิบัติงาน TBL';

-- -----------------------------------------------------------------------------
-- ตารางที่ 3: users (บัญชีผู้ใช้งาน)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `users` (
  `user_id` INT AUTO_INCREMENT COMMENT 'รหัสผู้ใช้',
  `employee_id` INT NULL COMMENT 'รหัสพนักงานเจ้าของบัญชี (FK, 1 พนักงาน มี 1 บัญชีผู้ใช้)',
  `username` VARCHAR(50) NOT NULL COMMENT 'ชื่อเข้าสู่ระบบ',
  `password_hash` VARCHAR(255) NOT NULL COMMENT 'รหัสผ่านแบบ Hash ด้วยอัลกอริทึม bcrypt',
  `role` ENUM('admin', 'employee') NOT NULL DEFAULT 'employee' COMMENT 'สิทธิ์การใช้งาน: admin=ผู้ดูแลระบบ, employee=พนักงานทั่วไป',
  `is_active` BOOLEAN NOT NULL DEFAULT 1 COMMENT 'สถานะบัญชี: 1=เปิดใช้งาน, 0=ระงับบัญชี',
  `last_login` DATETIME NULL COMMENT 'วันเวลาที่เข้าสู่ระบบล่าสุด',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่สร้างบัญชีผู้ใช้งาน',
  PRIMARY KEY (`user_id`),
  UNIQUE KEY `uk_users_username` (`username`),
  UNIQUE KEY `uk_users_employee` (`employee_id`),
  INDEX `idx_users_role` (`role`),
  INDEX `idx_users_is_active` (`is_active`),
  CONSTRAINT `fk_users_employee` 
    FOREIGN KEY (`employee_id`) REFERENCES `employees` (`employee_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='บัญชีผู้ใช้งานระบบและสิทธิ์การเข้าถึง';

-- =============================================================================
-- กลุ่มที่ 2: ข้อมูลวิชาและการเรียน (Courses & Learning Records)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- ตารางที่ 4: courses (ข้อมูลวิชาอบรม)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `courses` (
  `course_id` INT AUTO_INCREMENT COMMENT 'รหัสวิชา',
  `course_code` VARCHAR(30) NOT NULL COMMENT 'รหัสวิชา เช่น TRN-101, IT-204',
  `course_name` VARCHAR(200) NOT NULL COMMENT 'ชื่อวิชาหลักสูตร',
  `description` TEXT NULL COMMENT 'รายละเอียดเนื้อหาหลักสูตร',
  `course_category` ENUM('general', 'mandatory') NOT NULL DEFAULT 'general' COMMENT 'ประเภทหลักสูตร: general=วิชาทั่วไป, mandatory=วิชาบังคับ',
  `pre_passing_score` DECIMAL(5,2) NOT NULL DEFAULT 60.00 COMMENT 'คะแนนผ่าน Pre-test (%)',
  `post_passing_score` DECIMAL(5,2) NOT NULL DEFAULT 70.00 COMMENT 'คะแนนผ่าน Post-test (%)',
  `validity_months` INT NOT NULL DEFAULT 12 COMMENT 'อายุการรับรองการอบรม (เดือน)',
  `external_course_id` VARCHAR(100) NULL COMMENT 'รหัสวิชาจากระบบหรือเว็บภายนอก',
  `course_status` ENUM('active', 'inactive') NOT NULL DEFAULT 'active' COMMENT 'สถานะหลักสูตร: active=เปิดใช้งาน, inactive=ปิดใช้งาน',
  PRIMARY KEY (`course_id`),
  UNIQUE KEY `uk_courses_code` (`course_code`),
  INDEX `idx_courses_status` (`course_status`),
  INDEX `idx_courses_name` (`course_name`),
  INDEX `idx_courses_category` (`course_category`),
  CONSTRAINT `chk_courses_pre_score` CHECK (`pre_passing_score` BETWEEN 0 AND 100),
  CONSTRAINT `chk_courses_post_score` CHECK (`post_passing_score` BETWEEN 0 AND 100),
  CONSTRAINT `chk_courses_validity` CHECK (`validity_months` >= 0)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ข้อมูลวิชาและหลักสูตรการอบรม';

-- -----------------------------------------------------------------------------
-- ตารางที่ 5: course_sessions (รอบการอบรม)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `course_sessions` (
  `session_id` INT AUTO_INCREMENT COMMENT 'รหัสรอบอบรม',
  `course_id` INT NOT NULL COMMENT 'รหัสวิชา (FK)',
  `session_name` VARCHAR(150) NOT NULL COMMENT 'ชื่อรอบอบรม เช่น รุ่นที่ 1/2569',
  `start_at` DATETIME NULL COMMENT 'วันและเวลาเริ่มอบรม',
  `end_at` DATETIME NULL COMMENT 'วันและเวลาสิ้นสุดการอบรม',
  `capacity` INT NOT NULL DEFAULT 50 COMMENT 'จำนวนที่นั่งรับผู้เข้าอบรมสูงสุด',
  `session_status` ENUM('open', 'closed', 'completed', 'cancelled') NOT NULL DEFAULT 'open' COMMENT 'สถานะรอบอบรม: open=เปิดรับ, closed=ปิดรับ, completed=เสร็จสิ้น, cancelled=ยกเลิก',
  PRIMARY KEY (`session_id`),
  UNIQUE KEY `uk_session_course` (`session_id`, `course_id`),
  INDEX `idx_sessions_course` (`course_id`),
  INDEX `idx_sessions_status` (`session_status`),
  INDEX `idx_sessions_start_at` (`start_at`),
  CONSTRAINT `chk_sessions_capacity` CHECK (`capacity` > 0),
  CONSTRAINT `chk_sessions_datetime` CHECK (`end_at` IS NULL OR `start_at` IS NULL OR `end_at` >= `start_at`),
  CONSTRAINT `fk_sessions_course` 
    FOREIGN KEY (`course_id`) REFERENCES `courses` (`course_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='รอบและตารางการจัดฝึกอบรมในแต่ละรุ่น';

-- -----------------------------------------------------------------------------
-- ตารางที่ 6: employee_course_assignments (การกำหนดวิชาที่พนักงานต้องเรียน)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `employee_course_assignments` (
  `assignment_id` INT AUTO_INCREMENT COMMENT 'รหัสการกำหนดวิชา',
  `employee_id` INT NOT NULL COMMENT 'รหัสพนักงานที่ได้รับมอบหมาย (FK)',
  `course_id` INT NOT NULL COMMENT 'รหัสวิชาที่ต้องเรียน (FK)',
  `assigned_by` INT NULL COMMENT 'รหัส Admin ผู้กำหนดวิชา (FK)',
  `assigned_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่กำหนดวิชา',
  `due_date` DATE NULL COMMENT 'วันครบกำหนดเรียน',
  `assignment_status` ENUM('assigned', 'in_progress', 'completed', 'expired', 'cancelled') NOT NULL DEFAULT 'assigned' COMMENT 'สถานะการกำหนดวิชา',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่สร้างรายการ',
  PRIMARY KEY (`assignment_id`),
  INDEX `idx_assignment_emp_course` (`employee_id`, `course_id`),
  INDEX `idx_assignments_employee` (`employee_id`),
  INDEX `idx_assignments_course` (`course_id`),
  INDEX `idx_assignments_status` (`assignment_status`),
  INDEX `idx_assignments_due_date` (`due_date`),
  CONSTRAINT `fk_assignments_employee` 
    FOREIGN KEY (`employee_id`) REFERENCES `employees` (`employee_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_assignments_course` 
    FOREIGN KEY (`course_id`) REFERENCES `courses` (`course_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_assignments_assigned_by` 
    FOREIGN KEY (`assigned_by`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='การมอบหมายวิชาบังคับหรือวิชาเลือกให้พนักงาน';

-- -----------------------------------------------------------------------------
-- ตารางที่ 7: registrations (การลงทะเบียน)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `registrations` (
  `registration_id` INT AUTO_INCREMENT COMMENT 'รหัสลงทะเบียน',
  `employee_id` INT NOT NULL COMMENT 'รหัสพนักงานผู้ลงทะเบียน (FK)',
  `course_id` INT NOT NULL COMMENT 'รหัสวิชา (FK)',
  `session_id` INT NOT NULL COMMENT 'รหัสรอบอบรม (FK)',
  `requested_by` INT NULL COMMENT 'ผู้ดำเนินการลงทะเบียน (user_id)',
  `approved_by` INT NULL COMMENT 'ผู้อนุมัติการลงทะเบียน (user_id)',
  `registration_status` ENUM('pending', 'approved', 'rejected', 'cancelled') NOT NULL DEFAULT 'pending' COMMENT 'สถานะการลงทะเบียน',
  `registered_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่ลงทะเบียน',
  `approved_at` DATETIME NULL COMMENT 'วันที่อนุมัติ',
  `note` TEXT NULL COMMENT 'หมายเหตุการลงทะเบียน',
  PRIMARY KEY (`registration_id`),
  INDEX `idx_reg_employee` (`employee_id`),
  INDEX `idx_reg_course` (`course_id`),
  INDEX `idx_reg_session` (`session_id`),
  INDEX `idx_reg_status` (`registration_status`),
  INDEX `idx_reg_registered_at` (`registered_at`),
  UNIQUE KEY `uk_registration_employee_session` (`employee_id`, `session_id`),
  CONSTRAINT `fk_reg_employee` 
    FOREIGN KEY (`employee_id`) REFERENCES `employees` (`employee_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_reg_course` 
    FOREIGN KEY (`course_id`) REFERENCES `courses` (`course_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_reg_session_course` 
    FOREIGN KEY (`session_id`, `course_id`) REFERENCES `course_sessions` (`session_id`, `course_id`) 
    ON DELETE RESTRICT ON UPDATE CASCADE,
  CONSTRAINT `fk_reg_requested_by` 
    FOREIGN KEY (`requested_by`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE,
  CONSTRAINT `fk_reg_approved_by` 
    FOREIGN KEY (`approved_by`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='รายการลงทะเบียนเข้ารับการอบรมของพนักงาน';

-- -----------------------------------------------------------------------------
-- ตารางที่ 8: training_records (ประวัติการเรียนและอบรม)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `training_records` (
  `record_id` INT AUTO_INCREMENT COMMENT 'รหัสประวัติการเรียน',
  `registration_id` INT NOT NULL COMMENT 'รหัสลงทะเบียน (FK)',
  `learning_status` ENUM('not_started', 'in_progress', 'completed') NOT NULL DEFAULT 'not_started' COMMENT 'สถานะการเรียน: not_started=ยังไม่เริ่ม, in_progress=กำลังเรียน, completed=เรียนจบ',
  `started_at` DATETIME NULL COMMENT 'วันเวลาที่เริ่มเรียน',
  `completed_at` DATETIME NULL COMMENT 'วันเวลาที่เรียนจบ',
  `expiry_date` DATE NULL COMMENT 'วันหมดอายุการรับรอง',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่บันทึกประวัติ',
  PRIMARY KEY (`record_id`),
  UNIQUE KEY `uk_training_registration` (`registration_id`),
  INDEX `idx_training_status` (`learning_status`),
  INDEX `idx_training_expiry` (`expiry_date`),
  CONSTRAINT `fk_training_registration` 
    FOREIGN KEY (`registration_id`) REFERENCES `registrations` (`registration_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ประวัติการเรียนและสถานะความคืบหน้ารายบุคคล';

-- -----------------------------------------------------------------------------
-- ตารางที่ 9: test_results (ผลคะแนนสอบ)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `test_results` (
  `test_id` INT AUTO_INCREMENT COMMENT 'รหัสผลสอบ',
  `record_id` INT NOT NULL COMMENT 'รหัสประวัติการเรียน (FK)',
  `external_attempt_id` VARCHAR(150) NULL COMMENT 'รหัสรายการสอบจาก API หรือระบบภายนอก',
  `test_type` ENUM('pre_test', 'post_test') NOT NULL COMMENT 'ประเภทการทดสอบ: pre_test=ก่อนเรียน, post_test=หลังเรียน',
  `attempt_no` INT NOT NULL DEFAULT 1 COMMENT 'ครั้งที่ทำการสอบ',
  `score` DECIMAL(7,2) NOT NULL COMMENT 'คะแนนที่สอบได้',
  `total_score` DECIMAL(7,2) NOT NULL DEFAULT 100.00 COMMENT 'คะแนนเต็ม',
  `passing_score_snapshot` DECIMAL(7,2) NOT NULL COMMENT 'เกณฑ์คะแนนผ่าน ณ วันที่สอบ',
  `result_status` ENUM('passed', 'failed') NOT NULL COMMENT 'ผลการสอบ: passed=ผ่าน, failed=ไม่ผ่าน',
  `tested_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันเวลาที่ทำการสอบ',
  `received_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันเวลาที่ระบบได้รับข้อมูลคะแนน',
  PRIMARY KEY (`test_id`),
  INDEX `idx_tests_record` (`record_id`),
  INDEX `idx_tests_type` (`test_type`),
  INDEX `idx_tests_result` (`result_status`),
  INDEX `idx_tests_tested_at` (`tested_at`),
  INDEX `idx_tests_external_id` (`external_attempt_id`),
  UNIQUE KEY `uk_test_attempt` (`record_id`, `test_type`, `attempt_no`),
  CONSTRAINT `chk_test_score` CHECK (`score` >= 0 AND `total_score` > 0 AND `score` <= `total_score`),
  CONSTRAINT `chk_test_passing_score` CHECK (`passing_score_snapshot` BETWEEN 0 AND 100),
  CONSTRAINT `chk_test_attempt_no` CHECK (`attempt_no` > 0),
  CONSTRAINT `fk_tests_record` 
    FOREIGN KEY (`record_id`) REFERENCES `training_records` (`record_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ผลคะแนนสอบ Pre-test และ Post-test';

-- =============================================================================
-- กลุ่มที่ 3: ข่าวสารและการแจ้งเตือน (News & Notifications)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- ตารางที่ 10: news (ข่าวสารและประกาศ)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `news` (
  `news_id` INT AUTO_INCREMENT COMMENT 'รหัสข่าว',
  `created_by` INT NULL COMMENT 'แอดมินผู้สร้างข่าว (user_id FK)',
  `title` VARCHAR(255) NOT NULL COMMENT 'หัวข้อข่าว',
  `content` LONGTEXT NULL COMMENT 'รายละเอียดเนื้อหาข่าว',
  `image_url` VARCHAR(500) NULL COMMENT 'ที่อยู่ URL รูปภาพประกอบข่าว',
  `status` ENUM('draft', 'published', 'archived') NOT NULL DEFAULT 'draft' COMMENT 'สถานะข่าว: draft=ร่าง, published=เผยแพร่, archived=เก็บถาวร',
  `published_at` DATETIME NULL COMMENT 'วันเวลาที่เผยแพร่ข่าว',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่สร้างข่าว',
  PRIMARY KEY (`news_id`),
  INDEX `idx_news_created_by` (`created_by`),
  INDEX `idx_news_status` (`status`),
  INDEX `idx_news_published_at` (`published_at`),
  CONSTRAINT `fk_news_created_by` 
    FOREIGN KEY (`created_by`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ข่าวสาร ประกาศ และประชาสัมพันธ์';

-- -----------------------------------------------------------------------------
-- ตารางที่ 11: notifications (รายการแจ้งเตือน)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `notifications` (
  `notification_id` INT AUTO_INCREMENT COMMENT 'รหัสการแจ้งเตือน',
  `created_by` INT NULL COMMENT 'ผู้สร้างการแจ้งเตือน (user_id FK)',
  `title` VARCHAR(255) NOT NULL COMMENT 'หัวข้อการแจ้งเตือน',
  `message` TEXT NULL COMMENT 'รายละเอียดข้อความแจ้งเตือน',
  `notification_type` VARCHAR(50) NOT NULL DEFAULT 'system' COMMENT 'ประเภทการแจ้งเตือน เช่น system, course, exam, reminder',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่สร้างการแจ้งเตือน',
  PRIMARY KEY (`notification_id`),
  INDEX `idx_notifications_created_by` (`created_by`),
  INDEX `idx_notifications_type` (`notification_type`),
  INDEX `idx_notifications_created_at` (`created_at`),
  CONSTRAINT `fk_notifications_created_by` 
    FOREIGN KEY (`created_by`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='รายการแจ้งเตือนกลางของระบบ';

-- -----------------------------------------------------------------------------
-- ตารางที่ 12: notification_recipients (ผู้รับการแจ้งเตือน)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `notification_recipients` (
  `recipient_id` INT AUTO_INCREMENT COMMENT 'รหัสผู้รับการแจ้งเตือน',
  `notification_id` INT NOT NULL COMMENT 'รหัสการแจ้งเตือน (FK)',
  `user_id` INT NOT NULL COMMENT 'รหัสบัญชีผู้ใช้งานที่ได้รับแจ้งเตือน (FK)',
  `is_read` BOOLEAN NOT NULL DEFAULT 0 COMMENT 'สถานะการอ่าน: 1=อ่านแล้ว, 0=ยังไม่อ่าน',
  `sent_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่ส่งการแจ้งเตือน',
  `read_at` DATETIME NULL COMMENT 'วันที่และเวลาที่อ่านการแจ้งเตือน',
  PRIMARY KEY (`recipient_id`),
  UNIQUE KEY `uk_notification_recipient` (`notification_id`, `user_id`),
  INDEX `idx_recipients_user_read` (`user_id`, `is_read`),
  INDEX `idx_recipients_sent_at` (`sent_at`),
  CONSTRAINT `fk_recipients_notification` 
    FOREIGN KEY (`notification_id`) REFERENCES `notifications` (`notification_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_recipients_user` 
    FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='รายชื่อและสถานะการรับแจ้งเตือนของผู้ใช้แต่ละคน';


-- -----------------------------------------------------------------------------
-- ตารางที่ 13: login_logs (ประวัติการเข้าสู่ระบบ)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `login_logs` (
  `login_id` BIGINT AUTO_INCREMENT COMMENT 'รหัสประวัติการเข้าสู่ระบบ',
  `user_id` INT NULL COMMENT 'รหัสบัญชีผู้ใช้งาน (FK, NULL ถ้าล็อกอินไม่สำเร็จ)',
  `login_status` ENUM('success', 'failed', 'blocked') NOT NULL COMMENT 'สถานะการเข้าสู่ระบบ: success, failed, blocked',
  `ip_address` VARCHAR(45) NULL COMMENT 'IP Address ของผู้ใช้งาน',
  `user_agent` VARCHAR(255) NULL COMMENT 'ข้อมูล Browser หรืออุปกรณ์ที่ใช้งาน',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่และเวลาเข้าสู่ระบบ',
  PRIMARY KEY (`login_id`),
  INDEX `idx_login_logs_user` (`user_id`),
  INDEX `idx_login_logs_status` (`login_status`),
  INDEX `idx_login_logs_created_at` (`created_at`),
  CONSTRAINT `fk_login_logs_user` 
    FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ประวัติการล็อกอินเข้าใช้งานระบบเพื่อความปลอดภัย';

-- =============================================================================
-- กลุ่มที่ 4: ระบบหลังบ้านและ API (System, Settings & Logs)
-- =============================================================================

-- -----------------------------------------------------------------------------
-- ตารางที่ 14: audit_logs (ประวัติการใช้งานระบบ)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `audit_logs` (
  `log_id` BIGINT AUTO_INCREMENT COMMENT 'รหัสประวัติการทำรายการ',
  `user_id` INT NULL COMMENT 'ผู้ใช้งานที่ทำรายการ (FK)',
  `action` VARCHAR(100) NOT NULL COMMENT 'การกระทำ เช่น CREATE, UPDATE, DELETE, EXPORT',
  `module` VARCHAR(100) NOT NULL COMMENT 'เมนูที่ใช้งาน เช่น Employee, Course, Grade, Status',
  `description` TEXT NULL COMMENT 'รายละเอียดของกิจกรรมที่เกิดขึ้น',
  `ip_address` VARCHAR(45) NULL COMMENT 'IP Address ของผู้ใช้งาน',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันเวลาที่ใช้งาน',
  PRIMARY KEY (`log_id`),
  INDEX `idx_audit_logs_user` (`user_id`),
  INDEX `idx_audit_logs_module` (`module`),
  INDEX `idx_audit_logs_action` (`action`),
  INDEX `idx_audit_logs_created_at` (`created_at`),
  CONSTRAINT `fk_audit_logs_user` 
    FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='บันทึกประวัติการกระทำสำคัญในระบบ (Audit Trail)';

-- -----------------------------------------------------------------------------
-- ตารางที่ 15: system_settings (ตั้งค่าระบบ)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `system_settings` (
  `setting_id` INT AUTO_INCREMENT COMMENT 'รหัสตั้งค่า',
  `setting_key` VARCHAR(100) NOT NULL COMMENT 'ชื่อคีย์การตั้งค่า เช่น system_name, pass_threshold, logo_url',
  `setting_value` TEXT NULL COMMENT 'ค่าการตั้งค่า',
  `description` VARCHAR(255) NULL COMMENT 'คำอธิบายรายละเอียดการตั้งค่า',
  `updated_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP COMMENT 'วันที่แก้ไขล่าสุด',
  PRIMARY KEY (`setting_id`),
  UNIQUE KEY `uk_settings_key` (`setting_key`),
  INDEX `idx_settings_key` (`setting_key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='การตั้งค่าพารามิเตอร์และการทำงานของระบบ';

-- -----------------------------------------------------------------------------
-- ตารางที่ 16: terms_conditions (ข้อตกลงและเงื่อนไข)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `terms_conditions` (
  `term_id` INT AUTO_INCREMENT COMMENT 'รหัสข้อตกลง',
  `title` VARCHAR(255) NOT NULL COMMENT 'หัวข้อข้อตกลงและเงื่อนไข',
  `content` LONGTEXT NOT NULL COMMENT 'รายละเอียดเนื้อหาข้อตกลงและนโยบาย',
  `version` VARCHAR(30) NOT NULL COMMENT 'เวอร์ชันข้อตกลง เช่น 1.0, 2.0',
  `is_active` BOOLEAN NOT NULL DEFAULT 1 COMMENT 'สถานะการใช้งาน: 1=ใช้งาน, 0=ยกเลิก',
  `effective_at` DATETIME NULL COMMENT 'วันที่มีผลบังคับใช้',
  `created_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันที่สร้างข้อตกลง',
  PRIMARY KEY (`term_id`),
  INDEX `idx_terms_version` (`version`),
  INDEX `idx_terms_is_active` (`is_active`),
  INDEX `idx_terms_effective_at` (`effective_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ข้อตกลง นโยบายความเป็นส่วนตัว และเงื่อนไขการใช้งาน';

-- -----------------------------------------------------------------------------
-- ตารางที่ 17: user_term_acceptances (การยอมรับข้อตกลง)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `user_term_acceptances` (
  `acceptance_id` INT AUTO_INCREMENT COMMENT 'รหัสการยอมรับ',
  `user_id` INT NOT NULL COMMENT 'รหัสผู้ใช้ที่กดยอมรับ (FK)',
  `term_id` INT NOT NULL COMMENT 'รหัสข้อตกลงที่ยอมรับ (FK)',
  `accepted_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'วันเวลาที่กดยอมรับข้อตกลง',
  PRIMARY KEY (`acceptance_id`),
  UNIQUE KEY `uk_user_term_acceptance` (`user_id`, `term_id`),
  INDEX `idx_acceptances_user` (`user_id`),
  INDEX `idx_acceptances_term` (`term_id`),
  INDEX `idx_acceptances_accepted_at` (`accepted_at`),
  CONSTRAINT `fk_acceptances_user` 
    FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE,
  CONSTRAINT `fk_acceptances_term` 
    FOREIGN KEY (`term_id`) REFERENCES `terms_conditions` (`term_id`) 
    ON DELETE CASCADE ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ประวัติการกดยอมรับข้อตกลงและเงื่อนไขของผู้ใช้';

-- -----------------------------------------------------------------------------
-- ตารางที่ 18: api_sync_logs (ประวัติการรับข้อมูลจาก API)
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS `api_sync_logs` (
  `sync_id` BIGINT AUTO_INCREMENT COMMENT 'รหัสการรับข้อมูล',
  `source_system` VARCHAR(100) NOT NULL COMMENT 'ระบบต้นทาง เช่น HR_CORE, LMS_API, TBL_PORTAL',
  `sync_type` VARCHAR(50) NOT NULL COMMENT 'ประเภทข้อมูล เช่น employee_sync, exam_score_sync, course_sync',
  `sync_status` ENUM('success', 'failed', 'partial') NOT NULL COMMENT 'สถานะการเชื่อมโยงข้อมูล: success, failed, partial',
  `records_received` INT NOT NULL DEFAULT 0 COMMENT 'จำนวนข้อมูลที่ได้รับ',
  `records_success` INT NOT NULL DEFAULT 0 COMMENT 'จำนวนข้อมูลที่บันทึกสำเร็จ',
  `records_failed` INT NOT NULL DEFAULT 0 COMMENT 'จำนวนข้อมูลที่ผิดพลาด',
  `error_message` TEXT NULL COMMENT 'รายละเอียดข้อผิดพลาดถ้ามี',
  `started_at` DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT 'เวลาเริ่มต้นการซิงก์ข้อมูล',
  `completed_at` DATETIME NULL COMMENT 'เวลาสิ้นสุดการซิงก์ข้อมูล',
  `triggered_by` INT NULL COMMENT 'ผู้ดำเนินการ หรือ NULL ถ้ารันจาก Scheduler (user_id FK)',
  PRIMARY KEY (`sync_id`),
  INDEX `idx_sync_source` (`source_system`),
  INDEX `idx_sync_type` (`sync_type`),
  INDEX `idx_sync_status` (`sync_status`),
  INDEX `idx_sync_started_at` (`started_at`),
  CONSTRAINT `fk_sync_logs_user` 
    FOREIGN KEY (`triggered_by`) REFERENCES `users` (`user_id`) 
    ON DELETE SET NULL ON UPDATE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='ประวัติการรับและเชื่อมโยงข้อมูลผ่าน API ภายนอก';

-- =============================================================================
-- คืนค่า SQL Mode เดิม
-- =============================================================================
SET SQL_MODE = @OLD_SQL_MODE;

-- สิ้นสุดสคริปต์โครงสร้างฐานข้อมูล tbl_reg (18 ตาราง)
