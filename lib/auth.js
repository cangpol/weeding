// Akun admin dari Environment Variables: ADMIN_USER (default "admin") dan ADMIN_PASSWORD.
// Sesi = cookie bertanda tangan HMAC dengan password sebagai kunci, jadi ganti password = semua sesi keluar.
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';

export const COOKIE = 'admin_session';
export const MAX_AGE = 60 * 60 * 24 * 7;

const user = () => process.env.ADMIN_USER || 'admin';
const pass = () => process.env.ADMIN_PASSWORD || '';
const same = (a, b) => timingSafeEqual(createHash('sha256').update(a).digest(), createHash('sha256').update(b).digest());
const sign = (exp) => createHmac('sha256', pass()).update(`${user()}:${exp}`).digest('hex');

export const configured = () => pass() !== '';

export function checkLogin(u, p) {
  const okUser = same(u, user());
  const okPass = same(p, pass());
  return configured() && okUser && okPass;
}

export function createSession(now = Date.now()) {
  const exp = now + MAX_AGE * 1000;
  return `${exp}.${sign(exp)}`;
}

export function validSession(token, now = Date.now()) {
  if (!configured() || !token) return false;
  const [exp, sig] = token.split('.');
  return Number(exp) > now && !!sig && same(sig, sign(Number(exp)));
}
