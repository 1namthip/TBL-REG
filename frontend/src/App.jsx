import React, { useState, useEffect, useCallback } from 'react';
import Dashboard from './components/Dashboard';
import Login from './components/Login';
import AdminSchedule from './components/AdminSchedule';

export default function App() {
  // 1. Authentication State - Loaded from persistent localStorage session
  const [currentUser, setCurrentUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('tbl_auth_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch (e) {
      console.warn('Could not parse stored session:', e);
      return null;
    }
  });

  // Track the current URL pathname
  const [pathname, setPathname] = useState(() => {
    if (typeof window !== 'undefined') {
      return window.location.pathname;
    }
    return '/login';
  });

  // Listen to browser Back/Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // 2. Strict Role-Based Access Control (RBAC) & Automatic URL Guard
  useEffect(() => {
    // A) Not logged in -> Must strictly stay on /login
    if (!currentUser) {
      if (pathname !== '/login') {
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, '', '/login');
        }
        setPathname('/login');
      }
      return;
    }

    // B) Logged in as Admin -> Can ONLY access /admin routes
    if (currentUser.role === 'admin') {
      if (!pathname.startsWith('/admin')) {
        // Redirect unauthorized attempt (e.g. /user/*, /login, or /) directly to /admin/dashboard
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, '', '/admin/dashboard');
        }
        setPathname('/admin/dashboard');
      }
      return;
    }

    // C) Logged in as Employee -> Can ONLY access /user routes
    if (currentUser.role === 'employee') {
      if (!pathname.startsWith('/user')) {
        // Redirect unauthorized attempt (e.g. /admin/*, /login, or /) directly to /user/dashboard
        if (window.history && window.history.replaceState) {
          window.history.replaceState({}, '', '/user/dashboard');
        }
        setPathname('/user/dashboard');
      }
      return;
    }
  }, [currentUser, pathname]);

  // 3. Central Login Handler: Evaluates role and routes user to appropriate dashboard
  const handleLogin = (role, userData) => {
    // Resolve role from parameters, user payload, or ID convention
    const cleanId = (userData && userData.employeeId) || '';
    const resolvedRole =
      role ||
      (userData && userData.role) ||
      (cleanId.startsWith('ADMIN') || cleanId.startsWith('ADM') ? 'admin' : 'employee');

    const user = {
      employeeId: cleanId || (resolvedRole === 'admin' ? 'ADMIN-01' : 'EMP-640821'),
      role: resolvedRole,
      name: (userData && userData.name) || (resolvedRole === 'admin' ? 'ผู้ดูแลระบบ TBL' : 'นาย สุทธิพงษ์ วิริยะสกุล'),
      department:
        (userData && userData.department) ||
        (resolvedRole === 'admin'
          ? 'สำนักบริหารการศึกษาและระบบสารสนเทศ'
          : 'สายปฏิบัติการขนส่งและกระจายสินค้า'),
      position: (userData && userData.position) || '',
      email: (userData && userData.email) || '',
      phone: (userData && userData.phone) || '',
      regional: (userData && userData.regional) || '',
      mustChangePassword: Boolean(userData && userData.mustChangePassword)
    };

    // Save session in localStorage
    setCurrentUser(user);
    try {
      localStorage.setItem('tbl_auth_user', JSON.stringify(user));
      localStorage.setItem('tbl_auth_token', `tbl_jwt_${resolvedRole}_${Date.now()}`);
    } catch (e) {
      console.warn('Could not save session to localStorage:', e);
    }

    // Direct routing: Admin -> /admin/dashboard, Employee -> /user/dashboard
    const targetPath = resolvedRole === 'admin' ? '/admin/dashboard' : '/user/dashboard';
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', targetPath);
    }
    setPathname(targetPath);
  };

  // 4 & 5. Central Logout Handler: Purges session and redirects to /login
  const handleLogout = useCallback(() => {
    // Inform backend if running
    fetch('http://localhost:5000/api/auth/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' }
    }).catch(() => null);

    // Purge local storage and session
    setCurrentUser(null);
    try {
      localStorage.removeItem('tbl_auth_user');
      localStorage.removeItem('tbl_auth_token');
      sessionStorage.clear();
    } catch (e) {
      console.warn('Could not purge localStorage session:', e);
    }

    // Navigate to central login page
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', '/login');
    }
    setPathname('/login');
  }, []);

  // Switch between Admin and Employee portals seamlessly
  const handleNavigateToEmployee = useCallback(() => {
    if (!currentUser) return;
    const switchedUser = {
      ...currentUser,
      role: 'employee',
      isOriginalAdmin: true
    };
    setCurrentUser(switchedUser);
    try {
      localStorage.setItem('tbl_auth_user', JSON.stringify(switchedUser));
    } catch (e) {
      console.warn('Could not save session to localStorage:', e);
    }
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', '/user/dashboard');
    }
    setPathname('/user/dashboard');
  }, [currentUser]);

  const handleNavigateToAdmin = useCallback(() => {
    if (!currentUser) return;
    const adminUser = {
      ...currentUser,
      role: 'admin'
    };
    delete adminUser.isOriginalAdmin;
    setCurrentUser(adminUser);
    try {
      localStorage.setItem('tbl_auth_user', JSON.stringify(adminUser));
    } catch (e) {
      console.warn('Could not save session to localStorage:', e);
    }
    if (window.history && window.history.pushState) {
      window.history.pushState({}, '', '/admin/dashboard');
    }
    setPathname('/admin/dashboard');
  }, [currentUser]);

  // 6. View Rendering strictly enforced by Role:

  // A) Unauthenticated -> Show Central Login
  if (!currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  // B) Role === 'admin' -> Show Admin Workspace only
  if (currentUser.role === 'admin') {
    return (
      <AdminSchedule
        currentUser={currentUser}
        onLogout={handleLogout}
        onNavigateToEmployee={handleNavigateToEmployee}
      />
    );
  }

  // C) Role === 'employee' -> Show Employee Portal only
  return (
    <Dashboard
      currentUser={currentUser}
      onLogout={handleLogout}
      onNavigateToAdmin={currentUser.isOriginalAdmin ? handleNavigateToAdmin : undefined}
    />
  );
}
