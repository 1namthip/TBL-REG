// Shared Employee Credentials & Directory Store
// Persists in BOTH localStorage AND Vite disk sync (/__tbl_employees_sync -> backend/data/employees_auth.json)
// so Admin-created employees & passwords work across all browser tabs, Incognito windows, and reloads.

const CREDENTIALS_STORAGE_KEY = 'tbl_employee_credentials_v1';
const EMPLOYEES_STORAGE_KEY = 'tbl_admin_employees_v1';

const normalizeId = (id) => String(id || '').trim().toUpperCase();

const readAllCredentials = () => {
  try {
    const raw = localStorage.getItem(CREDENTIALS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

const readLocalEmployees = () => {
  try {
    const raw = localStorage.getItem(EMPLOYEES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const pushToDiskSync = (payload) => {
  try {
    fetch('/__tbl_employees_sync', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).catch(() => null);
  } catch {
    // ignore offline sync
  }
};

const writeAllCredentials = (map) => {
  pushToDiskSync({ credentials: map });
  try {
    localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(map));
    window.dispatchEvent(new Event('tbl-employee-credentials-updated'));
  } catch (e) {
    console.warn('Could not save employee credentials to localStorage:', e);
  }
};

const employeeAuthService = {
  syncEmployeesDirectory(employeesList) {
    if (!Array.isArray(employeesList)) return;
    // Strip heavy base64 images when persisting directory to disk/localStorage to avoid quota issues
    const lightList = employeesList.map((e) => ({
      id: e.id,
      name: e.name,
      dept: e.dept,
      pos: e.pos,
      email: e.email,
      phone: e.phone,
      regional: e.regional,
      status: e.status,
      hours: e.hours,
      coursesCount: e.coursesCount,
      hasPassword: e.hasPassword
    }));
    pushToDiskSync({ employees: lightList });
    try {
      localStorage.setItem(EMPLOYEES_STORAGE_KEY, JSON.stringify(lightList));
    } catch {
      // ignore localStorage quota error since disk sync succeeded
    }
  },

  async fetchSharedStore() {
    const localCreds = readAllCredentials();
    const localEmps = readLocalEmployees();
    try {
      const res = await fetch('/__tbl_employees_sync');
      if (res.ok) {
        const json = await res.json();
        if (json?.success) {
          const diskCreds = json.credentials && typeof json.credentials === 'object' ? json.credentials : {};
          const diskEmps = Array.isArray(json.employees) ? json.employees : [];
          const mergedCreds = { ...localCreds, ...diskCreds };
          const diskEmpMap = new Map(diskEmps.map((e) => [normalizeId(e.id), e]));
          localEmps.forEach((e) => {
            const k = normalizeId(e.id);
            if (k && !diskEmpMap.has(k)) diskEmpMap.set(k, e);
          });
          const mergedEmps = Array.from(diskEmpMap.values());

          // If this browser's localStorage has credentials or employees not yet on disk, auto-migrate them to disk!
          const missingCredOnDisk = Object.keys(localCreds).some((k) => !diskCreds[k]);
          const missingEmpOnDisk = localEmps.length > 0 && diskEmps.length === 0;
          if (missingCredOnDisk || missingEmpOnDisk) {
            pushToDiskSync({
              employees: mergedEmps.length > 0 ? mergedEmps : undefined,
              credentials: mergedCreds
            });
          }

          try {
            localStorage.setItem(CREDENTIALS_STORAGE_KEY, JSON.stringify(mergedCreds));
          } catch {
            // ignore
          }
          return {
            employees: mergedEmps,
            credentials: mergedCreds
          };
        }
      }
    } catch {
      // fallback to localStorage
    }
    return {
      employees: localEmps,
      credentials: localCreds
    };
  },

  saveEmployeeCredential({
    employeeId,
    password,
    mustChangePassword = true,
    name = '',
    department = '',
    position = '',
    email = '',
    phone = '',
    regional = '',
    status = 'active'
  }) {
    const key = normalizeId(employeeId);
    if (!key) return null;

    const all = readAllCredentials();
    const existing = all[key] || {};
    const nextPassword =
      typeof password === 'string' && password.trim() !== ''
        ? password.trim()
        : existing.password || '';

    if (!nextPassword) {
      if (all[key]) {
        all[key] = {
          ...existing,
          employeeId: key,
          name: name || existing.name || '',
          department: department || existing.department || '',
          position: position || existing.position || '',
          email: email || existing.email || '',
          phone: phone || existing.phone || '',
          regional: regional || existing.regional || '',
          status: status || existing.status || 'active',
          updatedAt: new Date().toISOString()
        };
        writeAllCredentials(all);
        return all[key];
      }
      return null;
    }

    all[key] = {
      ...existing,
      employeeId: key,
      password: nextPassword,
      mustChangePassword: Boolean(mustChangePassword),
      name: name || existing.name || key,
      department: department || existing.department || 'ฝ่ายปฏิบัติการ',
      position: position || existing.position || 'พนักงาน',
      email: email || existing.email || '',
      phone: phone || existing.phone || '',
      regional: regional || existing.regional || 'สำนักงานใหญ่',
      status: status || existing.status || 'active',
      updatedAt: new Date().toISOString()
    };

    writeAllCredentials(all);
    return all[key];
  },

  getEmployeeCredential(employeeId) {
    const key = normalizeId(employeeId);
    if (!key) return null;
    const all = readAllCredentials();
    return all[key] || null;
  },

  findEmployeeById(employeeId) {
    const key = normalizeId(employeeId);
    if (!key) return null;
    const list = readLocalEmployees();
    const found = list.find((e) => normalizeId(e.id) === key);
    if (found) {
      return {
        id: normalizeId(found.id),
        name: found.name,
        dept: found.dept,
        position: found.pos || found.position,
        email: found.email,
        phone: found.phone,
        regional: found.regional,
        status: found.status
      };
    }
    const cred = this.getEmployeeCredential(key);
    if (cred) {
      return {
        id: normalizeId(cred.employeeId),
        name: cred.name,
        dept: cred.department,
        position: cred.position,
        email: cred.email,
        phone: cred.phone,
        regional: cred.regional,
        status: cred.status
      };
    }
    return null;
  },

  verifyEmployeeLogin(employeeId, password, customStore = null) {
    const key = normalizeId(employeeId);
    const cleanPass = String(password || '').trim();
    const all = customStore?.credentials || readAllCredentials();
    const account = all[key];

    if (account) {
      if (account.status === 'inactive') {
        return {
          matched: true,
          valid: false,
          reason: 'suspended',
          message: 'บัญชีพนักงานนี้ถูกระงับการใช้งาน กรุณาติดต่อผู้ดูแลระบบ'
        };
      }

      if (account.password !== cleanPass) {
        return {
          matched: true,
          valid: false,
          reason: 'wrong_password',
          message: 'รหัสพนักงานหรือรหัสผ่านไม่ถูกต้อง'
        };
      }

      return {
        matched: true,
        valid: true,
        account
      };
    }

    // Fallback: match against Admin's employee directory (e.g. EMP001..EMP016 or employees without custom password)
    const dir = customStore?.employees || readLocalEmployees();
    const foundEmp = dir.find((e) => normalizeId(e.id) === key);
    if (foundEmp) {
      if (foundEmp.status === 'inactive') {
        return {
          matched: true,
          valid: false,
          reason: 'suspended',
          message: 'บัญชีพนักงานนี้ถูกระงับการใช้งาน กรุณาติดต่อผู้ดูแลระบบ'
        };
      }
      if (cleanPass.length < 3) {
        return {
          matched: true,
          valid: false,
          reason: 'wrong_password',
          message: 'รหัสพนักงานหรือรหัสผ่านไม่ถูกต้อง'
        };
      }
      return {
        matched: true,
        valid: true,
        account: {
          employeeId: normalizeId(foundEmp.id),
          name: foundEmp.name,
          department: foundEmp.dept,
          position: foundEmp.pos,
          email: foundEmp.email,
          phone: foundEmp.phone,
          regional: foundEmp.regional,
          status: foundEmp.status,
          mustChangePassword: false
        }
      };
    }

    return { matched: false, valid: false };
  },

  async verifyEmployeeLoginAsync(employeeId, password) {
    const store = await this.fetchSharedStore();
    return this.verifyEmployeeLogin(employeeId, password, store);
  },

  changeEmployeePassword(employeeId, currentPassword, newPassword, fallbackProfile = {}) {
    const key = normalizeId(employeeId);
    const cleanCurrent = String(currentPassword || '').trim();
    const cleanNew = String(newPassword || '').trim();

    if (!key) {
      return { success: false, error: 'ไม่พบรหัสพนักงานในระบบ' };
    }
    if (cleanNew.length < 4) {
      return { success: false, error: 'รหัสผ่านใหม่ต้องมีอย่างน้อย 4 ตัวอักษร' };
    }

    const all = readAllCredentials();
    const existing = all[key];

    if (existing && existing.password) {
      if (!cleanCurrent || existing.password !== cleanCurrent) {
        return { success: false, error: 'รหัสผ่านปัจจุบันไม่ถูกต้อง' };
      }
      if (cleanNew === existing.password) {
        return { success: false, error: 'รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านเดิม' };
      }
    } else if (!cleanCurrent) {
      return { success: false, error: 'กรุณากรอกรหัสผ่านปัจจุบัน' };
    }

    all[key] = {
      ...(existing || {}),
      employeeId: key,
      name: existing?.name || fallbackProfile.name || key,
      department: existing?.department || fallbackProfile.department || 'สายปฏิบัติการขนส่งและกระจายสินค้า',
      position: existing?.position || fallbackProfile.position || 'พนักงาน',
      email: existing?.email || fallbackProfile.email || '',
      phone: existing?.phone || fallbackProfile.phone || '',
      regional: existing?.regional || fallbackProfile.regional || 'สำนักงานใหญ่',
      status: existing?.status || 'active',
      password: cleanNew,
      mustChangePassword: false,
      passwordChangedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    writeAllCredentials(all);
    return { success: true, account: all[key] };
  },

  generateRandomPassword() {
    const digits = Math.floor(1000 + Math.random() * 9000);
    return `TBL@${digits}`;
  }
};

export default employeeAuthService;
