// Login untuk dashboard admin. Akun diisi di Vercel: Settings > Environment Variables.
export const config = { matcher: ['/((?!.*\\.(?:jpg|mp3)$).*)'] };

const next = () => new Response(null, { headers: { 'x-middleware-next': '1' } });

export default function middleware(request) {
  let path = new URL(request.url).pathname;
  try { path = decodeURIComponent(path); } catch {}
  if (!path.toLowerCase().replace(/\/+/g, '/').startsWith('/admin')) return next();

  const user = process.env.ADMIN_USER || 'admin';
  const pass = process.env.ADMIN_PASSWORD;
  // tanpa password, dashboard tetap terkunci
  if (!pass) return new Response('Akun admin belum diatur. Isi ADMIN_PASSWORD di Vercel lalu deploy ulang.', { status: 503, headers: { 'content-type': 'text/plain; charset=utf-8' } });

  const [type, value] = (request.headers.get('authorization') || '').split(' ');
  if (type === 'Basic' && value) {
    try {
      const text = new TextDecoder().decode(Uint8Array.from(atob(value), c => c.charCodeAt(0)));
      if (text === `${user}:${pass}`) return next();
    } catch {}
  }
  return new Response('Perlu login.', { status: 401, headers: { 'www-authenticate': 'Basic realm="Dashboard Undangan", charset="UTF-8"', 'cache-control': 'no-store' } });
}
