const API_BASE = 'http://localhost:5000';
const STORAGE_KEY = 'tbl_pdpa_terms_store_v1';
const USER_ACCEPT_KEY = 'tbl_pdpa_user_acceptance_v1';
export const TERMS_UPDATED_EVENT = 'tbl-terms-updated';

export const DEFAULT_TERMS_DOCUMENTS = [
  {
    id: 'PDPA-2569-01',
    title: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) และข้อตกลงการใช้งานระบบ TBL REG',
    category: 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
    subtitle: 'ฉบับปัจจุบัน - แสดงผลบนหน้าผู้ใช้งานและใช้ยืนยันความยินยอม PDPA ของระบบ',
    effectiveDate: '1 พ.ย. 2569',
    status: 'published',
    isCurrentActive: true,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '1 พ.ย. 2569',
    acceptedCount: 1196,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA) สำหรับบุคลากร
บริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด เก็บรวบรวม ใช้ และเปิดเผยข้อมูลส่วนบุคคล เช่น รหัสพนักงาน ชื่อ-นามสกุล สังกัด ประวัติการเรียนรู้ และผลการประเมินสมรรถนะ เพื่อประโยชน์ในการพัฒนาสายอาชีพและการบริหารจัดการทรัพยากรบุคคลเท่านั้น ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562

2. ข้อตกลงและสิทธิ์การใช้งานบัญชีระบบ TBL REG
ผู้ใช้งานต้องเก็บรักษาชื่อบัญชีและรหัสผ่านไว้เป็นความลับ ห้ามมิให้ส่งต่อหรืออนุญาตให้บุคคลอื่นเข้าถึงระบบแทน ข้อมูลการลงทะเบียนและผลการประเมินถือเป็นข้อมูลความลับขององค์กร

3. มาตรการรักษาความมั่นคงปลอดภัยสารสนเทศ
ข้อมูลทั้งหมดได้รับการคุ้มครองตามมาตรฐานการเข้ารหัสและจำกัดสิทธิ์การเข้าถึงตามระดับบทบาท (Role-Based Access Control) และมีการบันทึกประวัติการใช้งาน (Audit Log)`
  },
  {
    id: 'PDPA-2569-02',
    title: 'ข้อตกลงการใช้งานระบบ TBL REG (ฉบับปรับปรุง)',
    category: 'ข้อตกลงการใช้งานระบบ',
    subtitle: 'ปรับปรุงเงื่อนไขการลงทะเบียนและยกเลิกหลักสูตรฝึกอบรม',
    effectiveDate: '1 ธ.ค. 2569',
    status: 'draft',
    isCurrentActive: false,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '5 พ.ย. 2569',
    acceptedCount: 0,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. บทนำและวัตถุประสงค์
ระบบสารสนเทศทะเบียนและพัฒนาบุคลากร (TBL REG) จัดทำขึ้นเพื่อสนับสนุนการเรียนรู้และการฝึกอบรมของบุคลากรภายในบริษัท ไทยเบฟเวอเรจ โลจิสติกส์ จำกัด

2. การลงทะเบียนและการยกเลิกรายวิชา
ผู้เรียนสามารถลงทะเบียนเรียนได้ตามระยะเวลาที่เปิดรับสมัคร และสามารถขอยกเลิกรายวิชาได้ล่วงหน้าไม่น้อยกว่า 3 วันทำการก่อนเริ่มการฝึกอบรม`
  },
  {
    id: 'PDPA-2569-03',
    title: 'แนวปฏิบัติความปลอดภัยสารสนเทศและการรักษาความลับ',
    category: 'แนวปฏิบัติความปลอดภัย',
    subtitle: 'กำหนดมาตรฐานรหัสผ่านและการเข้าถึงข้อมูลภายในระบบสารสนเทศ',
    effectiveDate: '1 ส.ค. 2569',
    status: 'published',
    isCurrentActive: false,
    editedBy: 'กมลชนก สุขสวัสดิ์',
    lastEdited: '25 ก.ค. 2569',
    acceptedCount: 1180,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. มาตรฐานรหัสผ่าน
รหัสผ่านต้องมีความยาวไม่น้อยกว่า 8 ตัวอักษร ประกอบด้วยตัวอักษรพิมพ์ใหญ่ พิมพ์เล็ก และตัวเลข

2. การล็อกเอาต์ออกจากระบบ
เมื่อเสร็จสิ้นการใช้งานบนเครื่องคอมพิวเตอร์ส่วนกลาง ผู้ใช้ต้องกดออกจากระบบทันทีทุกครั้ง`
  },
  {
    id: 'PDPA-2569-04',
    title: 'เงื่อนไขการประเมินผลและการรับรองวุฒิบัตร',
    category: 'เงื่อนไขการประเมิน',
    subtitle: 'เกณฑ์การผ่านหลักสูตรและการออกใบรับรองพนักงาน (Employee Certify)',
    effectiveDate: '1 ม.ค. 2570',
    status: 'draft',
    isCurrentActive: false,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '4 พ.ย. 2569',
    acceptedCount: 0,
    totalTarget: 1252,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `1. เกณฑ์การประเมิน
พนักงานต้องได้คะแนนการประเมินภาคทฤษฎีไม่ต่ำกว่า 70% และผ่านการทดสอบภาคปฏิบัติ 100% สำหรับหลักสูตรด้านความปลอดภัยในการทำงาน`
  },
  {
    id: 'PDPA-2568-01',
    title: 'ข้อตกลงการใช้งานระบบ TBL REG (ฉบับก่อนหน้า)',
    category: 'ข้อตกลงการใช้งานระบบ',
    subtitle: 'ฉบับก่อนหน้า - สิ้นสุดการใช้งาน 31 ต.ค. 2569',
    effectiveDate: '1 มิ.ย. 2569',
    status: 'archived',
    isCurrentActive: false,
    editedBy: 'ศิริพร วัฒนกุล',
    lastEdited: '31 ต.ค. 2569',
    acceptedCount: 1210,
    totalTarget: 1210,
    hasFile: false,
    fileName: '',
    storedName: null,
    fileType: '',
    fileSize: 0,
    fileExt: '',
    fileUrl: '',
    content: `เอกสารฉบับนี้สิ้นสุดระยะเวลาการบังคับใช้แล้วเมื่อวันที่ 31 ตุลาคม 2569 และถูกจัดเก็บเพื่อเป็นหลักฐานอ้างอิงย้อนหลัง`
  }
];

export const DEFAULT_ACCEPTANCE_LOGS = [
  { id: 1, docId: 'PDPA-2569-01', name: 'ศิริพร วัฒนกุล', code: 'ADM001', dept: 'ฝ่ายเทคโนโลยีสารสนเทศ', date: '1 พ.ย. 2569', time: '08:30 น.', ip: '10.20.1.15', status: 'ยอมรับแล้ว' },
  { id: 2, docId: 'PDPA-2569-01', name: 'กมลชนก สุขสวัสดิ์', code: 'EMP002', dept: 'ฝ่ายทรัพยากรบุคคล', date: '1 พ.ย. 2569', time: '08:45 น.', ip: '10.20.1.22', status: 'ยอมรับแล้ว' },
  { id: 3, docId: 'PDPA-2569-01', name: 'ณัฐพล เจริญผล', code: 'EMP001', dept: 'ฝ่ายปฏิบัติการ', date: '1 พ.ย. 2569', time: '09:12 น.', ip: '10.20.2.41', status: 'ยอมรับแล้ว' },
  { id: 4, docId: 'PDPA-2569-01', name: 'ธนากร วัฒนพงษ์', code: 'EMP003', dept: 'ฝ่ายคลังสินค้าและการขนส่ง', date: '1 พ.ย. 2569', time: '09:30 น.', ip: '10.20.3.18', status: 'ยอมรับแล้ว' },
  { id: 5, docId: 'PDPA-2569-01', name: 'ปิยธิดา สุวรรณฉัตร', code: 'EMP004', dept: 'ฝ่ายความปลอดภัยและอาชีวอนามัย', date: '1 พ.ย. 2569', time: '10:05 น.', ip: '10.20.4.12', status: 'ยอมรับแล้ว' },
  { id: 6, docId: 'PDPA-2569-01', name: 'วิศรุต ปัญญาวงศ์', code: 'EMP005', dept: 'ฝ่ายปฏิบัติการ', date: '1 พ.ย. 2569', time: '10:45 น.', ip: '10.20.2.89', status: 'ยอมรับแล้ว' }
];

export function formatFileSize(bytes = 0) {
  const n = Number(bytes) || 0;
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(1)} KB`;
  return `${(n / (1024 * 1024)).toFixed(2)} MB`;
}

export function resolveTermsFileUrl(doc, { download = false } = {}) {
  if (!doc) return '';
  if (doc.localDataUrl) return doc.localDataUrl;
  const raw = doc.fileUrl || (doc.storedName ? `/api/terms/files/${encodeURIComponent(doc.storedName)}` : '');
  if (!raw) return '';
  const full = raw.startsWith('http://') || raw.startsWith('https://') || raw.startsWith('data:')
    ? raw
    : `${API_BASE}${raw.startsWith('/') ? '' : '/'}${raw}`;
  if (download && !full.startsWith('data:')) {
    return `${full}${full.includes('?') ? '&' : '?'}download=1`;
  }
  return full;
}

export function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      resolve({ base64, dataUrl: result });
    };
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์ที่เลือกได้'));
    reader.readAsDataURL(file);
  });
}

function readLocalStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.documents)) {
        return {
          documents: parsed.documents,
          acceptanceLogs: Array.isArray(parsed.acceptanceLogs) ? parsed.acceptanceLogs : DEFAULT_ACCEPTANCE_LOGS
        };
      }
    }
  } catch (err) {
    console.warn('Could not read local terms store:', err);
  }
  return { documents: DEFAULT_TERMS_DOCUMENTS, acceptanceLogs: DEFAULT_ACCEPTANCE_LOGS };
}

function writeLocalStore(store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch (err) {
    // If localDataUrl is too big for localStorage quota, store metadata without large base64 dataUrl
    try {
      const stripped = {
        ...store,
        documents: (store.documents || []).map((d) => {
          const copy = { ...d };
          if (copy.localDataUrl && copy.localDataUrl.length > 200000) {
            delete copy.localDataUrl;
          }
          return copy;
        })
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
    } catch (e) {
      console.warn('Could not persist terms store locally:', e);
    }
  }
}

export function broadcastTermsUpdated() {
  try {
    window.dispatchEvent(new CustomEvent(TERMS_UPDATED_EVENT));
  } catch {
    // ignore SSR
  }
}

export function pickActiveTermsDoc(documents = []) {
  return (
    documents.find((d) => d.isCurrentActive && d.status === 'published') ||
    documents.find((d) => d.status === 'published') ||
    documents[0] ||
    null
  );
}

export async function fetchTermsStore() {
  try {
    const res = await fetch(`${API_BASE}/api/terms`, { cache: 'no-store' });
    if (res.ok) {
      const json = await res.json();
      if (json && json.success && Array.isArray(json.data)) {
        const store = {
          documents: json.data,
          acceptanceLogs: Array.isArray(json.acceptanceLogs) ? json.acceptanceLogs : DEFAULT_ACCEPTANCE_LOGS
        };
        writeLocalStore(store);
        return {
          ...store,
          activeDoc: json.activeDoc || pickActiveTermsDoc(store.documents),
          source: 'server'
        };
      }
    }
  } catch {
    // fallback to localStorage
  }
  const local = readLocalStore();
  return {
    ...local,
    activeDoc: pickActiveTermsDoc(local.documents),
    source: 'local'
  };
}

export async function createTermsDocument(payload) {
  try {
    const res = await fetch(`${API_BASE}/api/terms`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      throw new Error(json?.error || 'ไม่สามารถอัปโหลดเอกสารได้');
    }
    const local = readLocalStore();
    writeLocalStore({ ...local, documents: json.documents });
    broadcastTermsUpdated();
    return { document: json.data, documents: json.documents, source: 'server' };
  } catch (err) {
    if (err instanceof TypeError || String(err.message).includes('Failed to fetch')) {
      const local = readLocalStore();
      const docId = `PDPA-${Date.now()}`;
      const extMatch = String(payload.fileName || '').match(/\.([a-zA-Z0-9]+)$/);
      const fileExt = extMatch ? extMatch[1].toLowerCase() : '';
      const setAsActive = Boolean(payload.isCurrentActive);
      const newDoc = {
        id: docId,
        title: payload.title,
        category: payload.category || 'นโยบายคุ้มครองข้อมูลส่วนบุคคล (PDPA)',
        subtitle: payload.subtitle || (payload.fileName ? `เอกสารแนบ ${payload.fileName}` : 'เอกสาร PDPA'),
        effectiveDate: payload.effectiveDate || 'วันนี้',
        status: setAsActive ? 'published' : (payload.status || 'published'),
        isCurrentActive: setAsActive,
        editedBy: payload.editedBy || 'ผู้ดูแลระบบ TBL',
        lastEdited: 'วันนี้',
        acceptedCount: 0,
        totalTarget: 1252,
        content: payload.content || '',
        hasFile: Boolean(payload.fileName && payload.localDataUrl),
        fileName: payload.fileName || '',
        fileType: payload.fileType || '',
        fileSize: payload.fileSize || 0,
        fileExt,
        fileUrl: '',
        localDataUrl: payload.localDataUrl || ''
      };
      const nextDocs = [
        newDoc,
        ...(setAsActive ? local.documents.map((d) => ({ ...d, isCurrentActive: false })) : local.documents)
      ];
      writeLocalStore({ ...local, documents: nextDocs });
      broadcastTermsUpdated();
      return { document: newDoc, documents: nextDocs, source: 'local' };
    }
    throw err;
  }
}

export async function updateTermsDocument(id, payload) {
  try {
    const res = await fetch(`${API_BASE}/api/terms/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      throw new Error(json?.error || 'ไม่สามารถแก้ไขเอกสารได้');
    }
    const local = readLocalStore();
    writeLocalStore({ ...local, documents: json.documents });
    broadcastTermsUpdated();
    return { document: json.data, documents: json.documents, source: 'server' };
  } catch (err) {
    if (err instanceof TypeError || String(err.message).includes('Failed to fetch')) {
      const local = readLocalStore();
      const setAsActive = Boolean(payload.isCurrentActive);
      const nextDocs = local.documents.map((d) => {
        if (String(d.id) !== String(id)) {
          return setAsActive ? { ...d, isCurrentActive: false } : d;
        }
        const extMatch = String(payload.fileName || d.fileName || '').match(/\.([a-zA-Z0-9]+)$/);
        const hasNewFile = Boolean(payload.fileName && payload.localDataUrl);
        return {
          ...d,
          title: payload.title ?? d.title,
          category: payload.category ?? d.category,
          subtitle: payload.subtitle ?? d.subtitle,
          effectiveDate: payload.effectiveDate ?? d.effectiveDate,
          status: setAsActive ? 'published' : (payload.status ?? d.status),
          isCurrentActive: setAsActive,
          content: payload.content ?? d.content,
          lastEdited: 'วันนี้',
          ...(payload.removeFile
            ? { hasFile: false, fileName: '', fileType: '', fileSize: 0, fileExt: '', fileUrl: '', localDataUrl: '' }
            : {}),
          ...(hasNewFile
            ? {
                hasFile: true,
                fileName: payload.fileName,
                fileType: payload.fileType || '',
                fileSize: payload.fileSize || 0,
                fileExt: extMatch ? extMatch[1].toLowerCase() : '',
                localDataUrl: payload.localDataUrl
              }
            : {})
        };
      });
      writeLocalStore({ ...local, documents: nextDocs });
      broadcastTermsUpdated();
      return { document: nextDocs.find((d) => String(d.id) === String(id)), documents: nextDocs, source: 'local' };
    }
    throw err;
  }
}

export async function activateTermsDocument(id) {
  try {
    const res = await fetch(`${API_BASE}/api/terms/${encodeURIComponent(id)}/activate`, {
      method: 'PATCH'
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      throw new Error(json?.error || 'ไม่สามารถตั้งเป็นเอกสารฉบับปัจจุบันได้');
    }
    const local = readLocalStore();
    writeLocalStore({ ...local, documents: json.documents });
    broadcastTermsUpdated();
    return { document: json.data, documents: json.documents };
  } catch (err) {
    if (err instanceof TypeError || String(err.message).includes('Failed to fetch')) {
      const local = readLocalStore();
      const nextDocs = local.documents.map((d) => ({
        ...d,
        isCurrentActive: String(d.id) === String(id),
        status: String(d.id) === String(id) ? 'published' : d.status
      }));
      writeLocalStore({ ...local, documents: nextDocs });
      broadcastTermsUpdated();
      return { document: nextDocs.find((d) => String(d.id) === String(id)), documents: nextDocs };
    }
    throw err;
  }
}

export async function deleteTermsDocument(id) {
  try {
    const res = await fetch(`${API_BASE}/api/terms/${encodeURIComponent(id)}`, {
      method: 'DELETE'
    });
    const json = await res.json();
    if (!res.ok || !json.success) {
      throw new Error(json?.error || 'ไม่สามารถลบเอกสารได้');
    }
    const local = readLocalStore();
    writeLocalStore({ ...local, documents: json.documents });
    broadcastTermsUpdated();
    return { documents: json.documents };
  } catch (err) {
    if (err instanceof TypeError || String(err.message).includes('Failed to fetch')) {
      const local = readLocalStore();
      const nextDocs = local.documents.filter((d) => String(d.id) !== String(id));
      writeLocalStore({ ...local, documents: nextDocs });
      broadcastTermsUpdated();
      return { documents: nextDocs };
    }
    throw err;
  }
}

export async function acceptTermsDocument(id, user = {}) {
  const payload = {
    name: user.name || 'พนักงาน TBL',
    code: user.code || user.empId || 'EMP001',
    dept: user.dept || user.department || 'ฝ่ายปฏิบัติการ'
  };
  let acceptedAtLabel = new Date().toLocaleString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  try {
    const res = await fetch(`${API_BASE}/api/terms/${encodeURIComponent(id)}/accept`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    if (res.ok) {
      const json = await res.json();
      if (json?.log) {
        acceptedAtLabel = `${json.log.date} เวลา ${json.log.time}`;
      }
      if (Array.isArray(json?.documents)) {
        const local = readLocalStore();
        writeLocalStore({ ...local, documents: json.documents });
      }
    }
  } catch {
    // local fallback ok
  }

  // Persist user acceptance map by docId
  const map = getUserAcceptedMap();
  map[String(id)] = {
    acceptedAt: acceptedAtLabel,
    userCode: payload.code,
    userName: payload.name
  };
  try {
    localStorage.setItem(USER_ACCEPT_KEY, JSON.stringify(map));
  } catch {
    // ignore
  }
  broadcastTermsUpdated();
  return map[String(id)];
}

export function getUserAcceptedMap() {
  try {
    const raw = localStorage.getItem(USER_ACCEPT_KEY);
    if (raw) return JSON.parse(raw) || {};
  } catch {
    // ignore
  }
  return {};
}
