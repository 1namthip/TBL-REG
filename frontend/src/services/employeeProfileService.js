/**
 * Employee Profile Image Service - TBL REG
 * 
 * Centralized service for managing employee profile pictures with:
 * - LocalStorage persistence for prototype state
 * - Automatic image resizing & compression to preserve performance & storage quota
 * - File validation (JPG, JPEG, PNG <= 5MB)
 * - Event-driven reactive subscription across all components (Admin & Employee views)
 * - Role-based authorization checks (Admin only for write/delete)
 * - Prepared for future REST / GraphQL Backend integration
 */

import driverAvatar from '../assets/driver-avatar.png';
import userAvatarFemaleImg from '../assets/user-avatar-female.jpg';
import userAvatarImg from '../assets/user-avatar.jpg';

const STORAGE_KEY = 'tbl_employee_profiles';
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];

// Initial default avatar assignments for prototype employees
const DEFAULT_AVATARS = {
  'EMP-640821': driverAvatar,
  'EMP001': userAvatarImg,
  'EMP002': userAvatarFemaleImg,
  'EMP003': driverAvatar,
  'EMP004': userAvatarFemaleImg,
  'EMP005': driverAvatar,
  'EMP006': userAvatarFemaleImg,
  'EMP007': userAvatarFemaleImg,
  'EMP008': userAvatarImg
};

// In-memory subscribers set
const subscribers = new Set();

/**
 * Read all stored profile images from localStorage
 */
function getStoredProfiles() {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn('Could not read stored employee profiles:', e);
    return {};
  }
}

/**
 * Save stored profiles to localStorage
 */
function setStoredProfiles(profiles) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
  } catch (e) {
    console.warn('Could not save employee profiles to storage:', e);
  }
}

/**
 * Validate an uploaded image file
 * @param {File} file 
 * @returns {{ valid: boolean, error?: string }}
 */
export function validateImageFile(file) {
  if (!file) {
    return { valid: false, error: 'กรุณาเลือกไฟล์รูปภาพ' };
  }

  // 1. Check file size (Max 5 MB)
  if (file.size > MAX_FILE_SIZE_BYTES) {
    const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
    return {
      valid: false,
      error: `ขนาดไฟล์ (${sizeMb} MB) เกินกำหนด กรุณาเลือกไฟล์ขนาดไม่เกิน 5 MB`
    };
  }

  // 2. Check file type / extension
  const fileType = (file.type || '').toLowerCase();
  const fileName = (file.name || '').toLowerCase();
  const hasValidMime = ALLOWED_MIME_TYPES.includes(fileType);
  const hasValidExt = ALLOWED_EXTENSIONS.some((ext) => fileName.endsWith(ext));

  if (!hasValidMime && !hasValidExt) {
    return {
      valid: false,
      error: 'รองรับเฉพาะไฟล์รูปภาพนามสกุล JPG, JPEG และ PNG เท่านั้น'
    };
  }

  return { valid: true };
}

/**
 * Convert File to optimized Data URL using HTML5 Canvas
 * Resizes large photos to a max of 600x600 while maintaining aspect ratio,
 * compressing file size to ~50-120 KB for fast loading & safe storage.
 * @param {File} file 
 * @param {number} maxWidth 
 * @param {number} maxHeight 
 * @returns {Promise<string>}
 */
export async function fileToDataUrl(file, maxWidth = 600, maxHeight = 600) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const img = new Image();
      img.onload = () => {
        let width = img.width;
        let height = img.height;

        if (width > maxWidth || height > maxHeight) {
          if (width > height) {
            height = Math.round((height * maxWidth) / width);
            width = maxWidth;
          } else {
            width = Math.round((width * maxHeight) / height);
            height = maxHeight;
          }
        }

        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      };
      img.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
      img.src = e.target.result;
    };
    reader.onerror = () => reject(new Error('เกิดข้อผิดพลาดในการโหลดไฟล์'));
    reader.readAsDataURL(file);
  });
}

/**
 * Get profile image for an employee
 * @param {string} empId 
 * @returns {string|null} Data URL, asset path, or null
 */
export function getProfileImage(empId) {
  if (!empId) return driverAvatar;
  const stored = getStoredProfiles();
  if (stored[empId]) {
    return stored[empId];
  }
  return DEFAULT_AVATARS[empId] || driverAvatar;
}

/**
 * Check if the employee currently has a custom or default image
 */
export function hasCustomImage(empId) {
  if (!empId) return false;
  const stored = getStoredProfiles();
  return Boolean(stored[empId]);
}

/**
 * Get default avatar asset for an employee
 */
export function getDefaultAvatar(empId) {
  return DEFAULT_AVATARS[empId] || driverAvatar;
}

/**
 * Save / Update employee profile image (ADMIN ONLY)
 * @param {string} empId 
 * @param {string} dataUrl 
 * @param {string} userRole 
 * @returns {{ success: boolean, error?: string }}
 */
export function saveProfileImage(empId, dataUrl, userRole = 'admin') {
  // Strict Role Guard: Only Admin can update profile photos
  if (userRole !== 'admin') {
    return {
      success: false,
      error: 'สิทธิ์ไม่เพียงพอ: เฉพาะผู้ดูแลระบบ (Admin) เท่านั้นที่สามารถเปลี่ยนรูปโปรไฟล์ได้'
    };
  }

  if (!empId || !dataUrl) {
    return { success: false, error: 'ข้อมูลไม่ครบถ้วน' };
  }

  const stored = getStoredProfiles();
  stored[empId] = dataUrl;
  setStoredProfiles(stored);

  // Notify all active component subscribers
  notifySubscribers(empId, dataUrl);

  return { success: true };
}

/**
 * Delete employee profile image and revert to default avatar (ADMIN ONLY)
 * @param {string} empId 
 * @param {string} userRole 
 * @returns {{ success: boolean, error?: string }}
 */
export function deleteProfileImage(empId, userRole = 'admin') {
  // Strict Role Guard: Only Admin can delete profile photos
  if (userRole !== 'admin') {
    return {
      success: false,
      error: 'สิทธิ์ไม่เพียงพอ: เฉพาะผู้ดูแลระบบ (Admin) เท่านั้นที่สามารถลบรูปโปรไฟล์ได้'
    };
  }

  if (!empId) {
    return { success: false, error: 'ไม่พบรหัสพนักงาน' };
  }

  const stored = getStoredProfiles();
  delete stored[empId];
  setStoredProfiles(stored);

  const defaultAvatar = DEFAULT_AVATARS[empId] || driverAvatar;
  notifySubscribers(empId, defaultAvatar);

  return { success: true };
}

/**
 * Subscribe to profile image updates across components
 * @param {(empId: string, imageUrl: string) => void} callback 
 * @returns {() => void} Unsubscribe function
 */
export function subscribe(callback) {
  subscribers.add(callback);
  return () => {
    subscribers.delete(callback);
  };
}

/**
 * Internal: Notify all subscribers and dispatch browser window event
 */
function notifySubscribers(empId, imageUrl) {
  subscribers.forEach((cb) => {
    try {
      cb(empId, imageUrl);
    } catch (err) {
      console.error('Error notifying profile subscriber:', err);
    }
  });

  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('tbl:employee-profile-updated', {
        detail: { empId, imageUrl }
      })
    );
  }
}

// Listen to storage event for multi-tab synchronization
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key === STORAGE_KEY) {
      const stored = getStoredProfiles();
      Object.keys(stored).forEach((id) => {
        notifySubscribers(id, stored[id]);
      });
    }
  });
}

export default {
  validateImageFile,
  fileToDataUrl,
  getProfileImage,
  getDefaultAvatar,
  hasCustomImage,
  saveProfileImage,
  deleteProfileImage,
  subscribe
};
