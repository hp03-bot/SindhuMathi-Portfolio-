import crypto from 'node:crypto';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function stripHeaderInjection(value) {
  return String(value ?? '').replace(/[\r\n]+/g, ' ').trim();
}

export function sanitizeText(value, maxLength) {
  return String(value ?? '')
    .replace(/\0/g, '')
    .trim()
    .slice(0, maxLength);
}

export function validateContactPayload(payload) {
  const errors = {};

  const honeypot = String(payload?.website ?? '').trim();
  if (honeypot.length > 0) {
    return { isSpam: true, errors: {}, data: null };
  }

  const name = stripHeaderInjection(sanitizeText(payload?.name, 100));
  const email = stripHeaderInjection(sanitizeText(payload?.email, 160)).toLowerCase();
  const phone = stripHeaderInjection(sanitizeText(payload?.phone ?? '', 30));
  const subject = stripHeaderInjection(sanitizeText(payload?.subject, 140));
  const message = sanitizeText(payload?.message, 2000);

  if (name.length < 2) errors.name = 'Please enter your full name (at least 2 characters).';
  if (!EMAIL_REGEX.test(email)) errors.email = 'Please enter a valid email address.';
  if (phone && !/^[0-9+\-()\s]{7,25}$/.test(phone)) {
    errors.phone = 'Phone number format looks invalid.';
  }
  if (subject.length < 3) errors.subject = 'Subject must be at least 3 characters.';
  if (message.length < 10) errors.message = 'Message must be at least 10 characters.';

  if (Object.keys(errors).length > 0) {
    return { isSpam: false, errors, data: null };
  }

  return {
    isSpam: false,
    errors: {},
    data: { name, email, phone, subject, message },
  };
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

export function verifyPassword(password, storedHash) {
  if (!password || !storedHash || !storedHash.includes(':')) return false;
  const [salt, keyHex] = storedHash.split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const stored = Buffer.from(keyHex, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
}

export function createSessionToken(email, secret, ttlMs = 8 * 60 * 60 * 1000) {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + ttlMs }),
    'utf8'
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');
  return `${payload}.${signature}`;
}

export function verifySessionToken(token, secret) {
  if (!token || !secret || !token.includes('.')) return null;
  const [payload, signature] = token.split('.');
  if (!payload || !signature) return null;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(payload)
    .digest('base64url');

  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!parsed?.exp || parsed.exp < Date.now()) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}

export function parseCookies(header = '') {
  const cookies = {};
  for (const part of String(header).split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    cookies[key] = decodeURIComponent(val);
  }
  return cookies;
}

export function createRateLimiter({ windowMs, max }) {
  const hits = new Map();

  return function check(key) {
    const now = Date.now();
    const entry = hits.get(key) ?? [];
    const recent = entry.filter((ts) => now - ts < windowMs);
    recent.push(now);
    hits.set(key, recent);
    return recent.length <= max;
  };
}
