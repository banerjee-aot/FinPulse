export function generateDeterministicUserId(email, phone, role = 'user') {
  const seed = `${String(email).trim().toLowerCase()}|${String(phone).replace(/[^0-9+]/g, '')}`;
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
  const prefix = role === 'client' ? 'CLI' : role === 'developer' ? 'DEV' : 'USR';
  return `UKF-${prefix}-${hex}`;
}
