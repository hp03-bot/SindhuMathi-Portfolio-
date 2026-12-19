import assert from 'node:assert/strict';
import { createDatabase } from '../server/db.mjs';
import {
  createSessionToken,
  hashPassword,
  stripHeaderInjection,
  validateContactPayload,
  verifyPassword,
  verifySessionToken,
} from '../server/security.mjs';

// 1. Password hashing & verification
const hash = hashPassword('StrongPass!2026');
assert.equal(verifyPassword('StrongPass!2026', hash), true);
assert.equal(verifyPassword('wrong-password', hash), false);

// 2. Signed session token round-trip
const secret = 'test-secret-key-32-chars-minimum!';
const token = createSessionToken('admin@example.com', secret);
assert.equal(verifySessionToken(token, secret)?.email, 'admin@example.com');
assert.equal(verifySessionToken(token + 'x', secret), null);

// 3. Header injection stripping & validation
assert.equal(stripHeaderInjection('a\r\nBcc:evil@x.com'), 'a Bcc:evil@x.com');

const bad = validateContactPayload({ name: 'A', email: 'bad', subject: 'Hi', message: 'short' });
assert.equal(bad.data, null);
assert.ok(bad.errors.name && bad.errors.email && bad.errors.subject && bad.errors.message);

const spam = validateContactPayload({ name: 'Bot', email: 'b@x.com', subject: 'Hi there', message: 'Hello world!', website: 'http://spam' });
assert.equal(spam.isSpam, true);

const valid = validateContactPayload({
  name: 'Recruiter One',
  email: 'RECRUITER@EXAMPLE.COM',
  phone: '+91 98765 43210',
  subject: 'Data Analyst Interview',
  message: 'We would love to schedule a conversation.',
});
assert.equal(valid.isSpam, false);
assert.equal(valid.data.email, 'recruiter@example.com');

// 4. SQLite CRUD, duplicate guard, and real analytics
const db = createDatabase(':memory:');
const saved = db.createInquiry(valid.data);
assert.ok(saved.id);
assert.ok(db.findRecentDuplicate(valid.data));

const beforeAna = db.getAnalytics();
assert.equal(beforeAna.total, 1);
assert.equal(beforeAna.unread, 1);

const updated = db.updateStatus(saved.id, 'replied');
assert.equal(updated.status, 'replied');

const afterAna = db.getAnalytics();
assert.equal(afterAna.unread, 0);
assert.equal(afterAna.replied, 1);

assert.equal(db.deleteInquiry(saved.id), true);
assert.equal(db.getAnalytics().total, 0);

console.log('ALL_PHASE7_SECURITY_AND_DB_TESTS_PASSED=true');
