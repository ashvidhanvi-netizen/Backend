// Frontend-only demonstration password hashing & validation helpers.
// Note: This does NOT replace server-side authentication or production cryptography.

export function validateEmail(email) {
  const trimmed = String(email || '').trim();
  if (!trimmed) return 'Email address is required.';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(trimmed)) return 'Please enter a valid email address.';
  return '';
}

export function evaluatePasswordStrength(password) {
  const value = String(password || '');
  const checks = {
    length: value.length >= 8,
    upper: /[A-Z]/.test(value),
    lower: /[a-z]/.test(value),
    number: /\d/.test(value),
    symbol: /[^A-Za-z0-9]/.test(value),
  };
  const score = Object.values(checks).filter(Boolean).length;

  let label = 'Too weak';
  let tone = 'weak';
  if (score >= 5) {
    label = 'Strong';
    tone = 'strong';
  } else if (score >= 4) {
    label = 'Good';
    tone = 'good';
  } else if (score >= 3) {
    label = 'Fair';
    tone = 'fair';
  } else if (value.length > 0) {
    label = 'Weak';
    tone = 'weak';
  }

  return { score, maxScore: 5, label, tone, checks };
}

function fallbackHash(input) {
  let h1 = 0xdeadbeef ^ input.length;
  let h2 = 0x41c6ce57 ^ input.length;
  for (let i = 0; i < input.length; i += 1) {
    const ch = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `demo_${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

export async function hashDemoPassword(password, salt = 'accessable-demo-v1') {
  const payload = `${salt}:${password}`;
  try {
    if (typeof window !== 'undefined' && window.crypto?.subtle) {
      const encoded = new TextEncoder().encode(payload);
      const buffer = await window.crypto.subtle.digest('SHA-256', encoded);
      return Array.from(new Uint8Array(buffer))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
  } catch {
    // Fall back to deterministic hash if Web Crypto is unavailable
  }
  return fallbackHash(payload);
}
