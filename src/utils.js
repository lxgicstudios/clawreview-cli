import crypto from 'crypto';

/**
 * Generate a unique 6-character verification code
 */
export function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  const randomBytes = crypto.randomBytes(6);
  
  for (let i = 0; i < 6; i++) {
    code += chars[randomBytes[i] % chars.length];
  }
  
  return code;
}

/**
 * Format Twitter handle (remove @ if present)
 */
export function formatHandle(handle) {
  if (!handle) return '';
  return handle.startsWith('@') ? handle.slice(1) : handle;
}

/**
 * Validate Twitter handle format
 */
export function isValidHandle(handle) {
  const formatted = formatHandle(handle);
  return /^[a-zA-Z0-9_]{1,15}$/.test(formatted);
}
