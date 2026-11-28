import type { UserRole } from '@/types/finance';

/**
 * Deterministic Unique User ID generator based on normalized Email + UK Phone Number.
 * Uses FNV-1a 32-bit dual-pass hash for synchronous UI previews and matches the Node.js
 * server contract so identical email+phone pairs always map to the same canonical ID.
 */
export function normalizeEmailPhoneKey(email: string, phone: string): string {
  const cleanEmail = email.trim().toLowerCase();
  const cleanPhone = phone.replace(/[^0-9+]/g, '');
  return `${cleanEmail}|${cleanPhone}`;
}

export function generateDeterministicUserId(
  email: string,
  phone: string,
  role: UserRole = 'user'
): string {
  const seed = normalizeEmailPhoneKey(email, phone);
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;

  for (let i = 0; i < seed.length; i += 1) {
    const ch = seed.charCodeAt(i);
    h1 ^= ch;
    h1 = Math.imul(h1, 0x01000193);
    h2 ^= ch + i;
    h2 = Math.imul(h2, 0x85ebca6b);
  }

  const hex = ((h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(4, '0'))
    .slice(0, 8)
    .toUpperCase();

  const rolePrefix = role === 'client' ? 'CLI' : role === 'developer' ? 'DEV' : 'USR';
  return `UKF-${rolePrefix}-${hex}`;
}
