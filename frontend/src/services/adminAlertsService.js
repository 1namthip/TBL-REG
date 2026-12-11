// Shared Admin Bell Alerts Store (e.g., User Project/Work Updates -> Admin Bell & AdminProjects Sync)
// Persists in BOTH localStorage AND Vite same-origin disk sync (/__tbl_admin_alerts_sync -> backend/data/admin_alerts.json)
// so User Portal updates & uploaded files sync to Admin across all browser tabs and Incognito windows.

const STORAGE_KEY = 'tbl_admin_bell_alerts_v1';
const EVENT_NAME = 'tbl-admin-alerts-updated';
const SYNC_URL = '/__tbl_admin_alerts_sync';

const readLocalAlerts = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const stripFileDataUrls = (alerts) =>
  alerts.map((a) => ({
    ...a,
    files: Array.isArray(a.files) ? a.files.map(({ dataUrl, ...meta }) => meta) : []
  }));

const writeLocalAlerts = (alerts) => {
  const trimmed = alerts.slice(0, 50);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(trimmed));
    window.dispatchEvent(new Event(EVENT_NAME));
  } catch {
    // Fallback without heavy file dataUrls in localStorage (full files remain in disk sync)
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stripFileDataUrls(trimmed)));
      window.dispatchEvent(new Event(EVENT_NAME));
    } catch {
      // ignore quota errors
    }
  }
};

const formatThaiNow = () => {
  const now = new Date();
  const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
  const d = now.getDate();
  const m = months[now.getMonth()];
  const y = now.getFullYear() + 543;
  const hh = String(now.getHours()).padStart(2, '0');
  const mm = String(now.getMinutes()).padStart(2, '0');
  return `${d} ${m} ${y} เวลา ${hh}:${mm} น.`;
};

const dataUrlToBlob = (dataUrl) => {
  try {
    const [header, base64] = String(dataUrl).split(',');
    if (!base64) return null;
    const mimeMatch = header.match(/data:([^;]+);base64/i);
    const mime = mimeMatch ? mimeMatch[1] : 'application/octet-stream';
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  } catch {
    return null;
  }
};

const adminAlertsService = {
  EVENT_NAME,
  STORAGE_KEY,

  getLocalAlerts() {
    return readLocalAlerts();
  },

  openOrDownloadFile(fileObj, forceDownload = false) {
    if (!fileObj) return;
    const href = fileObj.dataUrl || '';
    if (!href) {
      alert(`ไฟล์ "${fileObj.name}" ถูกบันทึกชื่อไว้ในระบบแล้ว (ขนาดไฟล์เกินโควต้าพรีวิวอัตโนมัติ)`);
      return;
    }

    const blob = dataUrlToBlob(href);
    const objectUrl = blob ? URL.createObjectURL(blob) : href;
    const isPdf = fileObj.type === 'pdf' || String(fileObj.ext || '').toLowerCase() === 'pdf' || String(fileObj.name || '').toLowerCase().endsWith('.pdf');

    if (!forceDownload && isPdf && blob) {
      window.open(objectUrl, '_blank', 'noopener,noreferrer');
      setTimeout(() => URL.revokeObjectURL(objectUrl), 60000);
      return;
    }

    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = fileObj.name || 'document';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    if (blob) {
      setTimeout(() => URL.revokeObjectURL(objectUrl), 10000);
    }
  },

  async fetchAlerts() {
    const local = readLocalAlerts();
    try {
      const res = await fetch(SYNC_URL);
      if (res.ok) {
        const json = await res.json();
        if (json?.success && Array.isArray(json.alerts)) {
          const diskAlerts = json.alerts;
          // Merge by id, preferring disk (which preserves read state + full file dataUrls across windows)
          const map = new Map();
          diskAlerts.forEach((a) => map.set(a.id, a));
          local.forEach((a) => {
            if (!map.has(a.id)) map.set(a.id, a);
          });
          const merged = Array.from(map.values())
            .sort((a, b) => Number(b.createdAt || 0) - Number(a.createdAt || 0))
            .slice(0, 50);
          writeLocalAlerts(merged);
          return merged;
        }
      }
    } catch {
      // fallback to localStorage
    }
    return local;
  },

  pushProjectUpdateAlert({
    employeeId = '',
    employeeName = 'พนักงาน',
    department = '',
    projectCode = '',
    projectName = '',
    updateTitle = '',
    advisor = '',
    dept = '',
    dueLabel = '',
    status = 'in_progress',
    description = '',
    targetPercent = 85,
    periodTarget = 85,
    prevProgress = 0,
    newProgress = 0,
    period = '',
    note = '',
    files = [],
    filesCount = 0,
    updateType = 'progress'
  }) {
    const now = Date.now();
    const cleanId = String(employeeId || '').trim() || 'EMP';
    const cleanName = String(employeeName || '').trim() || cleanId;
    const progressText =
      prevProgress !== newProgress
        ? `${prevProgress}% → ${newProgress}%`
        : `${newProgress}%`;

    const normalizedFiles = Array.isArray(files)
      ? files.map((f) => ({
          id: f.id || `F-${now}`,
          name: f.name || 'เอกสารแนบ',
          size: Number(f.size) || 0,
          ext: f.ext || '',
          type: f.type || (String(f.name || '').toLowerCase().endsWith('.pdf') ? 'pdf' : 'excel'),
          uploadedAt: f.uploadedAt || formatThaiNow(),
          dataUrl: typeof f.dataUrl === 'string' ? f.dataUrl : undefined
        }))
      : [];

    const totalFiles = normalizedFiles.length || Number(filesCount) || 0;

    const detailParts = [
      `${cleanName} (${cleanId}) อัปเดตโครงการ "${projectName || projectCode}"`,
      `ความคืบหน้า ${progressText}`
    ];
    if (period) detailParts.push(`งวด ${period}`);
    if (totalFiles > 0) detailParts.push(`แนบไฟล์ ${totalFiles} ไฟล์`);
    if (note && note.trim()) detailParts.push(`หมายเหตุ: ${note.trim()}`);

    const alert = {
      id: `proj-upd-${now}-${Math.random().toString(36).slice(2, 7)}`,
      type: 'project_update',
      title:
        newProgress >= 100
          ? 'พนักงานอัปเดตผลงาน / โครงการเสร็จสมบูรณ์ 100%'
          : updateType === 'detail'
            ? 'พนักงานอัปเดตรายละเอียดผลงาน / โครงการ'
            : 'พนักงานอัปเดตความคืบหน้าผลงาน / โครงการ',
      message: detailParts.join(' • '),
      employeeId: cleanId,
      employeeName: cleanName,
      department: department || dept || '',
      projectCode: projectCode || '',
      projectName: projectName || '',
      updateTitle: updateTitle || '',
      advisor: advisor || '',
      dept: dept || department || '',
      dueLabel: dueLabel || '',
      status: status || (newProgress >= 100 ? 'completed' : 'in_progress'),
      description: description || '',
      targetPercent: Number(targetPercent) || 85,
      periodTarget: Number(periodTarget) || 0,
      prevProgress: Number(prevProgress) || 0,
      newProgress: Number(newProgress) || 0,
      period: period || '',
      note: note ? note.trim() : '',
      files: normalizedFiles,
      filesCount: totalFiles,
      time: formatThaiNow(),
      createdAt: now,
      read: false,
      targetMenu: 'manage-projects'
    };

    // 1. Push full alert (including file dataUrls) to Vite disk sync first
    try {
      fetch(SYNC_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'append', alert })
      }).catch(() => null);
    } catch {
      // ignore offline
    }

    // 2. Also persist locally for instant same-browser feedback
    const next = [alert, ...readLocalAlerts().filter((a) => a.id !== alert.id)].slice(0, 50);
    writeLocalAlerts(next);
    return alert;
  },

  markRead(alertId) {
    if (!alertId) return;
    const next = readLocalAlerts().map((a) => (a.id === alertId ? { ...a, read: true } : a));
    writeLocalAlerts(next);
    try {
      fetch(SYNC_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'markRead', id: alertId })
      }).catch(() => null);
    } catch {
      // ignore
    }
  },

  markAllRead() {
    const next = readLocalAlerts().map((a) => ({ ...a, read: true }));
    writeLocalAlerts(next);
    try {
      fetch(SYNC_URL, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'markAllRead' })
      }).catch(() => null);
    } catch {
      // ignore
    }
  }
};

export default adminAlertsService;
