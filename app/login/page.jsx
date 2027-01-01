import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { COOKIE, configured, validSession } from '../../lib/auth';
import '../admin.css';

export const metadata = { title: 'Masuk Admin' };

export default async function Login({ searchParams }) {
  if (validSession((await cookies()).get(COOKIE)?.value)) redirect('/admin');
  const failed = (await searchParams).gagal;
  return (
    <main className="login">
      <div className="card">
        <h1>Masuk Admin</h1>
        <p className="sub">Dashboard undangan Kenedy &amp; Fera</p>
        {!configured() && <p className="err" role="alert">Akun admin belum diatur. Isi ADMIN_PASSWORD di Vercel lalu deploy ulang.</p>}
        {failed && <p className="err" role="alert">Nama pengguna atau password salah.</p>}
        <form method="post" action="/api/login">
          <label htmlFor="u">Nama pengguna</label>
          <input id="u" name="username" autoComplete="username" required />
          <label htmlFor="p">Password</label>
          <input id="p" name="password" type="password" autoComplete="current-password" required />
          <button className="btn" type="submit">Masuk</button>
        </form>
      </div>
    </main>
  );
}
