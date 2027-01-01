import { NextResponse } from 'next/server';
import { COOKIE, MAX_AGE, checkLogin, createSession } from '../../../lib/auth';

// Location relatif: tidak bergantung pada host yang dilihat server
const to = (location) => new NextResponse(null, { status: 303, headers: { location } });

export async function POST(request) {
  const form = await request.formData();
  if (!checkLogin(String(form.get('username') || ''), String(form.get('password') || ''))) {
    // shortcut: hanya jeda 1 detik tanpa pembatas percobaan, pakai password panjang dan acak
    await new Promise((r) => setTimeout(r, 1000));
    return to('/login?gagal=1');
  }
  const res = to('/admin');
  res.cookies.set(COOKIE, createSession(), { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/', maxAge: MAX_AGE });
  return res;
}
