const crypto = require('crypto');

const ALLOWED_ADMIN_NAMES = new Set(['NISHANTH BL', 'NISAHNTH BL']);
const ALLOWED_ADMIN_REGS = new Set(['25UINT033', '25UNIT033']);

function normalizeRegNumber(value) {
  return String(value || '')
    .replace(/\s+/g, '')
    .toUpperCase()
    .trim();
}

function normalizeName(value) {
  return String(value || '')
    .trim()
    .replace(/\s+/g, ' ')
    .toUpperCase();
}

function isAuthorizedAdminIdentity(name, registerNumber) {
  return (
    ALLOWED_ADMIN_NAMES.has(normalizeName(name)) &&
    ALLOWED_ADMIN_REGS.has(normalizeRegNumber(registerNumber))
  );
}

function hashPassword(password) {
  const pwd = String(password || '');
  if (pwd.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(pwd, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, expectedHex] = storedHash.split(':');
  const derived = crypto.scryptSync(String(password || ''), salt, 64);
  const expected = Buffer.from(expectedHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
}

function signToken(payload, secret, ttlMs = 7 * 24 * 60 * 60 * 1000) {
  const body = {
    ...payload,
    iat: Date.now(),
    exp: Date.now() + ttlMs,
  };
  const encoded = Buffer.from(JSON.stringify(body), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

function verifyToken(token, secret) {
  if (!token || typeof token !== 'string' || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', secret)
    .update(encoded)
    .digest('base64url');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return null;

  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (!parsed || typeof parsed.exp !== 'number' || Date.now() > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

module.exports = {
  normalizeRegNumber,
  normalizeName,
  isAuthorizedAdminIdentity,
  hashPassword,
  verifyPassword,
  signToken,
  verifyToken,
};
