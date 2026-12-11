import React, { useState } from 'react';
import {
  User,
  Lock,
  Eye,
  EyeOff,
  LogIn,
  AlertCircle,
  HelpCircle,
  X,
  Phone,
  Mail,
  Building,
  CheckCircle2
} from 'lucide-react';
import bgImage from '../assets/login-city-night-bg.jpg';
import tblLogo from '../assets/tbl-logo.png';
import tblRegLogo from '../assets/tbl-reg-white-logo.png';
import employeeAuthService from '../services/employeeAuthService';

export default function Login({ onLogin }) {
  // Form State
  const [employeeId, setEmployeeId] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [showForgotModal, setShowForgotModal] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Login Submission Handler
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    const cleanId = employeeId.trim().toUpperCase();
    const cleanPass = password.trim();

    if (!cleanId) {
      setErrorMessage('กรุณากรอกรหัสพนักงาน หรือรหัสผู้ดูแลระบบ');
      return;
    }

    if (!cleanPass) {
      setErrorMessage('กรุณากรอกรหัสผ่าน');
      return;
    }

    setIsLoading(true);

    // 1. Check Admin-created / self-changed Employee Credentials & Directory Store (synced across all windows)
    const localAuth = await employeeAuthService.verifyEmployeeLoginAsync(cleanId, cleanPass);
    if (localAuth.matched) {
      if (!localAuth.valid) {
        setTimeout(() => {
          setIsLoading(false);
          setErrorMessage(localAuth.message || 'รหัสพนักงานหรือรหัสผ่านไม่ถูกต้อง');
        }, 300);
        return;
      }

      const acc = localAuth.account;
      setLoginSuccess(true);
      setTimeout(() => {
        setIsLoading(false);
        if (onLogin) {
          onLogin('employee', {
            employeeId: acc.employeeId,
            role: 'employee',
            name: acc.name,
            department: acc.department,
            position: acc.position,
            email: acc.email,
            phone: acc.phone,
            regional: acc.regional,
            mustChangePassword: Boolean(acc.mustChangePassword)
          });
        }
      }, 400);
      return;
    }

    // 2. Structure prepared for Node.js Backend API + MySQL Integration
    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ employeeId: cleanId, password: cleanPass })
      }).catch(() => null);

      if (response) {
        if (response.ok) {
          const backendData = await response.json();
          setLoginSuccess(true);
          setTimeout(() => {
            setIsLoading(false);
            if (onLogin) onLogin(backendData.role || (cleanId.includes('ADMIN') ? 'admin' : 'employee'), backendData.user);
          }, 450);
          return;
        } else {
          const errorData = await response.json().catch(() => ({}));
          setIsLoading(false);
          setErrorMessage(errorData.message || 'รหัสพนักงานหรือรหัสผ่านไม่ถูกต้อง');
          return;
        }
      }
    } catch {
      // Proceed to mock authentication fallback below
    }

    // Mock Authentication Logic (Dual Role Evaluation)
    setTimeout(() => {
      setIsLoading(false);

      if (cleanPass.length < 3) {
        setErrorMessage('รหัสพนักงานหรือรหัสผ่านไม่ถูกต้อง');
        return;
      }

      // Determine Role based on Employee ID pattern
      const isAdmin =
        cleanId.startsWith('ADMIN') ||
        cleanId.startsWith('ADM') ||
        cleanId === 'ADMIN';

      const userRole = isAdmin ? 'admin' : 'employee';
      const matchedEmp = !isAdmin ? employeeAuthService.findEmployeeById(cleanId) : null;
      const isDefaultDemoUser = cleanId === 'EMP-01' || cleanId === 'EMP-640821';
      const userData = {
        employeeId: matchedEmp?.id || cleanId,
        role: userRole,
        name: isAdmin
          ? 'ผู้ดูแลระบบ TBL'
          : (matchedEmp?.name || (isDefaultDemoUser ? 'นาย สุทธิพงษ์ วิริยะสกุล' : `พนักงาน (${cleanId})`)),
        department: isAdmin
          ? 'สำนักบริหารการศึกษาและระบบสารสนเทศ'
          : (matchedEmp?.dept || 'สายปฏิบัติการขนส่งและกระจายสินค้า'),
        position: matchedEmp?.position,
        email: matchedEmp?.email,
        phone: matchedEmp?.phone,
        regional: matchedEmp?.regional
      };

      setLoginSuccess(true);

      setTimeout(() => {
        if (onLogin) {
          onLogin(userRole, userData);
        }
      }, 450);
    }, 500);
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden font-thai select-none">
      {/* 1. Fullscreen Background Image (Cover, Not Distorted) */}
      <img
        src={bgImage}
        alt="TBL Corporate Night Background"
        className="absolute inset-0 w-full h-full object-cover object-center scale-100 transition-transform duration-700"
      />

      {/* 2. Deep Blue Overlay (Enhances contrast and makes the glass card pop) */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#061833]/70 via-[#0A2347]/60 to-[#041124]/85 backdrop-blur-[2px]" />

      {/* 3. Ambient Blue Glow Accents */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-600/20 blur-[130px] pointer-events-none -top-20 -left-20" />
      <div className="absolute w-[450px] h-[450px] rounded-full bg-sky-500/15 blur-[110px] pointer-events-none -bottom-20 -right-20" />

      {/* =========================================================================
          MAIN LOGIN CARD (Modern Blue Glassmorphism - Dead Center)
          ========================================================================= */}
      <main className="relative z-20 w-full max-w-[430px] mx-4 my-8 animate-in fade-in zoom-in-95 duration-300">
        <div className="w-full bg-[#0E274A]/60 sm:bg-[#102D54]/65 backdrop-blur-2xl rounded-2xl sm:rounded-[24px] p-7 sm:p-9 shadow-[0_25px_60px_-15px_rgba(0,10,35,0.75),0_0_35px_rgba(37,99,235,0.18),inset_0_1px_1px_rgba(255,255,255,0.3)] border border-white/20 sm:border-white/25 text-white transition-all">
          {/* Brand Icon / Logo (Transparent) */}
          <div className="flex justify-center mb-7">
            <img src={tblRegLogo} alt="TBL REG Logo" className="h-13 w-auto object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.4)]" />
          </div>

          {/* Error Alert Box */}
          {errorMessage && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/20 border border-rose-400/40 text-rose-100 text-[16.5px] flex items-center gap-2 animate-in fade-in backdrop-blur-md">
              <AlertCircle className="w-4.5 h-4.5 text-rose-300 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Field 1: รหัสพนักงาน */}
            <div>
              <label className="text-[17px] text-sky-100 font-medium mb-1.5 block">
                รหัสพนักงาน
              </label>
              <div className="relative rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 focus-within:bg-white/[0.18] focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-400/25 transition-all duration-200 shadow-inner">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-sky-300">
                  <User className="w-5 h-5" />
                </div>
                <input
                  type="text"
                  value={employeeId}
                  onChange={(e) => {
                    setEmployeeId(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="กรอกรหัสพนักงาน หรือรหัสผู้ดูแลระบบ"
                  className="w-full bg-transparent text-[18px] text-white placeholder:text-sky-200/40 pl-11 pr-4 py-2.5 focus:outline-none"
                  autoComplete="username"
                  required
                />
              </div>
            </div>

            {/* Field 2: รหัสผ่าน */}
            <div>
              <label className="text-[17px] text-sky-100 font-medium mb-1.5 block">
                รหัสผ่าน
              </label>
              <div className="relative rounded-xl border border-white/25 bg-white/10 hover:bg-white/15 focus-within:bg-white/[0.18] focus-within:border-sky-400 focus-within:ring-2 focus-within:ring-sky-400/25 transition-all duration-200 shadow-inner">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-sky-300">
                  <Lock className="w-5 h-5" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (errorMessage) setErrorMessage('');
                  }}
                  placeholder="กรอกรหัสผ่านของคุณ"
                  className="w-full bg-transparent text-[18px] text-white placeholder:text-sky-200/40 pl-11 pr-11 py-2.5 focus:outline-none"
                  autoComplete="current-password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-sky-300 hover:text-white transition-colors cursor-pointer"
                  title={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            {/* Remember Me & Forgot Password Row */}
            <div className="flex items-center justify-between pt-1">
              {/* Remember Me */}
              <label className="flex items-center gap-2 cursor-pointer select-none text-[16.5px] text-sky-100/90 font-normal">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-white/15 border-white/30 text-blue-600 focus:ring-sky-400 cursor-pointer"
                />
                <span>จดจำการเข้าสู่ระบบ</span>
              </label>

              {/* Forgot Password Link */}
              <button
                type="button"
                onClick={() => setShowForgotModal(true)}
                className="text-[16.5px] text-sky-300 hover:text-white hover:underline font-medium cursor-pointer transition-colors"
              >
                ลืมรหัสผ่าน?
              </button>
            </div>

            {/* Submit Button (Primary Action: Royal Blue #2563EB) */}
            <button
              type="submit"
              disabled={isLoading || loginSuccess}
              className="w-full mt-2 py-3 px-6 rounded-xl font-semibold text-[18px] text-white bg-[#2563EB] hover:bg-[#1D4ED8] shadow-md shadow-blue-900/40 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer transform hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-75 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>กำลังเข้าสู่ระบบ...</span>
                </div>
              ) : loginSuccess ? (
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-emerald-300 animate-bounce" />
                  <span>เข้าสู่ระบบสำเร็จ</span>
                </div>
              ) : (
                <>
                  <LogIn className="w-5 h-5" />
                  <span>เข้าสู่ระบบ TBL REG</span>
                </>
              )}
            </button>
          </form>
        </div>
      </main>

      {/* Bottom Footer Watermark */}
      <footer className="absolute bottom-0 left-0 right-0 py-3 text-center text-[16px] text-sky-200/60 z-10 pointer-events-none">
        © 2026 Thai Beverage Logistics Co., Ltd. • สงวนลิขสิทธิ์
      </footer>

      {/* =========================================================================
          FORGOT PASSWORD MODAL (Contact Administrator Dialog)
          ========================================================================= */}
      {showForgotModal && (
        <div
          className="fixed inset-0 bg-[#051326]/75 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setShowForgotModal(false)}
        >
          <div
            className="w-full max-w-md bg-[#0F2647] rounded-2xl p-6 sm:p-7 shadow-2xl border border-white/20 text-white relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setShowForgotModal(false)}
              className="absolute top-5 right-5 p-1.5 rounded-full text-sky-200/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              title="ปิด"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-500/20 border border-blue-400/30 flex items-center justify-center text-sky-300">
                <HelpCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-[20px] font-bold text-white">ลืมรหัสผ่าน?</h3>
                <p className="text-[16px] text-sky-200/80">ติดต่อผู้ดูแลระบบเพื่อรีเซ็ตรหัสผ่าน</p>
              </div>
            </div>

            <p className="text-[18px] text-sky-100 leading-relaxed mb-4">
              เนื่องจากระบบ TBL REG เป็นระบบภายในองค์กร การรีเซ็ตรหัสผ่านจะต้องดำเนินการผ่านฝ่ายสารสนเทศหรือผู้ดูแลระบบเท่านั้น:
            </p>

            {/* Contact Information Cards */}
            <div className="space-y-3 mb-5">
              <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 flex items-start gap-3">
                <Building className="w-5 h-5 text-sky-300 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[18px] font-semibold text-white">ฝ่ายเทคโนโลยีสารสนเทศ (IT Service Desk)</div>
                  <div className="text-[16px] text-sky-200/80">อาคารสำนักงานใหญ่ TBL ชั้น 4</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 flex items-start gap-3">
                <Phone className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[18px] font-semibold text-white">หมายเลขโทรศัพท์ภายใน</div>
                  <div className="text-[16px] text-sky-200/80">โทร. 02-785-5555 ต่อ 4082 หรือ 4083</div>
                  <div className="text-[14px] text-sky-300/60">เวลาทำการ: จันทร์ - ศุกร์ 08:30 – 17:30 น.</div>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-white/5 border border-white/15 flex items-start gap-3">
                <Mail className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[18px] font-semibold text-white">อีเมลแจ้งปัญหา</div>
                  <div className="text-[16px] text-sky-200/80">admin-reg@thaibev.com</div>
                </div>
              </div>
            </div>

            {/* Close action */}
            <button
              type="button"
              onClick={() => setShowForgotModal(false)}
              className="w-full py-2.5 rounded-xl text-[18px] font-semibold text-white bg-blue-600 hover:bg-blue-700 transition-colors cursor-pointer shadow-md"
            >
              รับทราบและปิดหน้าต่าง
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
