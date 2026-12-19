import http from 'node:http';
import crypto from 'node:crypto';
import { createDatabase } from './db.mjs';
import { sendContactEmails } from './email.mjs';
import {
  createRateLimiter,
  createSessionToken,
  parseCookies,
  validateContactPayload,
  verifyPassword,
  verifySessionToken,
} from './security.mjs';

const PORT = Number(process.env.PORT || 3001);
const IS_PROD = process.env.NODE_ENV === 'production';
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';
const SESSION_COOKIE = 'portfolio_admin_session';
const MAX_BODY_BYTES = 64 * 1024;
const VALID_STATUSES = new Set(['new', 'read', 'replied', 'archived']);

// Ephemeral fallback secret for local development only if SESSION_SECRET is unset.
const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  (IS_PROD ? '' : crypto.randomBytes(32).toString('hex'));

const db = createDatabase();

const contactLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 8 });
const loginLimiter = createRateLimiter({ windowMs: 15 * 60 * 1000, max: 6 });

function sendJson(res, status, data, extraHeaders = {}) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Access-Control-Allow-Origin': CORS_ORIGIN,
    'Access-Control-Allow-Credentials': 'true',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    ...extraHeaders,
  });
  res.end(body);
}

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let total = 0;
    const chunks = [];

    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const text = Buffer.concat(chunks).toString('utf8');
        resolve(text ? JSON.parse(text) : {});
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
}

function getClientIp(req) {
  return (
    String(req.headers['x-forwarded-for'] ?? '').split(',')[0].trim() ||
    req.socket.remoteAddress ||
    'unknown'
  );
}

function getAdminSession(req) {
  if (!SESSION_SECRET) return null;
  const cookies = parseCookies(req.headers.cookie);
  return verifySessionToken(cookies[SESSION_COOKIE], SESSION_SECRET);
}

function buildCookieHeader(token, maxAgeSeconds) {
  const attrs = [
    `${SESSION_COOKIE}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${maxAgeSeconds}`,
  ];
  if (IS_PROD) attrs.push('Secure');
  return attrs.join('; ');
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`);
  const pathname = url.pathname;
  const method = req.method || 'GET';

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': CORS_ORIGIN,
      'Access-Control-Allow-Credentials': 'true',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'GET,POST,PATCH,DELETE,OPTIONS',
    });
    res.end();
    return;
  }

  try {
    // Health endpoint
    if (method === 'GET' && pathname === '/api/health') {
      sendJson(res, 200, { ok: true });
      return;
    }

    // Public contact submission
    if (method === 'POST' && pathname === '/api/contact') {
      const ip = getClientIp(req);
      if (!contactLimiter(ip)) {
        sendJson(res, 429, { error: 'Too many submissions. Please try again later.' });
        return;
      }

      const body = await readJsonBody(req);
      const result = validateContactPayload(body);

      if (result.isSpam) {
        // Silently accept honeypot traps so bots do not adapt
        sendJson(res, 200, { ok: true, message: 'Message received.' });
        return;
      }

      if (!result.data) {
        sendJson(res, 400, { error: 'Validation failed.', fieldErrors: result.errors });
        return;
      }

      const duplicate = db.findRecentDuplicate(result.data);
      if (duplicate) {
        sendJson(res, 409, {
          error: 'This exact message was already submitted recently.',
        });
        return;
      }

      const saved = db.createInquiry(result.data);
      const emailStatus = await sendContactEmails(saved);

      sendJson(res, 201, {
        ok: true,
        id: saved.id,
        message: 'Thank you for reaching out. Your message has been received.',
        emailStatus,
      });
      return;
    }

    // Admin Login
    if (method === 'POST' && pathname === '/api/admin/login') {
      const ip = getClientIp(req);
      if (!loginLimiter(ip)) {
        sendJson(res, 429, { error: 'Too many login attempts. Try again later.' });
        return;
      }

      const adminEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();
      const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH || '';

      if (!adminEmail || !adminPasswordHash || !SESSION_SECRET) {
        sendJson(res, 503, {
          error:
            'Admin authentication is not configured. Set ADMIN_EMAIL, ADMIN_PASSWORD_HASH, and SESSION_SECRET on the server.',
        });
        return;
      }

      const body = await readJsonBody(req);
      const email = String(body?.email ?? '').trim().toLowerCase();
      const password = String(body?.password ?? '');

      if (email !== adminEmail || !verifyPassword(password, adminPasswordHash)) {
        sendJson(res, 401, { error: 'Invalid credentials.' });
        return;
      }

      const token = createSessionToken(email, SESSION_SECRET);
      sendJson(
        res,
        200,
        { ok: true, admin: { email } },
        { 'Set-Cookie': buildCookieHeader(token, 8 * 60 * 60) }
      );
      return;
    }

    // Admin Logout
    if (method === 'POST' && pathname === '/api/admin/logout') {
      sendJson(
        res,
        200,
        { ok: true },
        { 'Set-Cookie': buildCookieHeader('', 0) }
      );
      return;
    }

    // Admin Session Check
    if (method === 'GET' && pathname === '/api/admin/me') {
      const session = getAdminSession(req);
      if (!session) {
        sendJson(res, 401, { authenticated: false });
        return;
      }
      sendJson(res, 200, { authenticated: true, admin: session });
      return;
    }

    // Protected Admin Routes
    if (pathname.startsWith('/api/admin/')) {
      const session = getAdminSession(req);
      if (!session) {
        sendJson(res, 401, { error: 'Unauthorized.' });
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/analytics') {
        sendJson(res, 200, db.getAnalytics());
        return;
      }

      if (method === 'GET' && pathname === '/api/admin/inquiries') {
        const inquiries = db.listInquiries({
          search: url.searchParams.get('search') || '',
          status: url.searchParams.get('status') || 'all',
          sort: url.searchParams.get('sort') || 'newest',
        });
        sendJson(res, 200, { inquiries });
        return;
      }

      const idMatch = pathname.match(/^\/api\/admin\/inquiries\/(\d+)$/);
      if (idMatch) {
        const id = Number(idMatch[1]);

        if (method === 'PATCH') {
          const body = await readJsonBody(req);
          const status = String(body?.status ?? '');
          if (!VALID_STATUSES.has(status)) {
            sendJson(res, 400, { error: 'Invalid status value.' });
            return;
          }
          const updated = db.updateStatus(id, status);
          if (!updated) {
            sendJson(res, 404, { error: 'Inquiry not found.' });
            return;
          }
          sendJson(res, 200, { inquiry: updated });
          return;
        }

        if (method === 'DELETE') {
          const deleted = db.deleteInquiry(id);
          if (!deleted) {
            sendJson(res, 404, { error: 'Inquiry not found.' });
            return;
          }
          sendJson(res, 200, { ok: true });
          return;
        }
      }
    }

    sendJson(res, 404, { error: 'Not found.' });
  } catch (err) {
    if (err.message === 'PAYLOAD_TOO_LARGE') {
      sendJson(res, 413, { error: 'Request payload is too large.' });
      return;
    }
    if (err.message === 'INVALID_JSON') {
      sendJson(res, 400, { error: 'Invalid JSON request body.' });
      return;
    }
    console.error('[server] Request error:', err.message);
    sendJson(res, 500, { error: 'Internal server error.' });
  }
});

server.listen(PORT, () => {
  console.log(`[api] Portfolio server listening on http://localhost:${PORT}`);
});
