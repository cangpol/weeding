export const SAP = ['', 'Bapak', 'Ibu', 'Bapak/Ibu', 'Saudara', 'Saudari', 'Keluarga Bapak'];
export const DEF = 'Kepada Yth. {nama},\n\nDengan penuh syukur, kami ingin berbagi kebahagiaan di hari pemberkatan pernikahan kami. Berikut undangan kami:\n{link}\n\nTerima kasih atas doa restu Anda.\nKenedy & Fera';

export const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
export const clean = (n) => n.replace(/\s+/g, ' ').trim().slice(0, 60);
export const digits = (p) => {
  const d = (p || '').replace(/\D/g, '');
  return d.startsWith('0') ? '62' + d.slice(1) : d;
};
export const full = (g) => clean((g.sp ? g.sp + ' ' : '') + g.n);
export const newGuest = (name, phone, sapaan) => {
  const n = clean(name);
  if (!n) return null;
  const hasTitle = /^(bapak|ibu|bpk|saudara|saudari|sdr|keluarga|kel\.)/i.test(n);
  return { id: uid(), n, p: (phone || '').trim(), sp: hasTitle ? '' : sapaan, s: false };
};
// spasi jadi "+" agar link rapi; halaman undangan membacanya kembali sebagai spasi
export const link = (g, base, origin) => {
  let b = (base || '').trim() || origin;
  if (!/^https?:\/\//i.test(b)) b = 'https://' + b;
  b = b.replace(/[?#].*$/, '').replace(/\/(index\.html|admin(\.html)?|login)\/?$/, '').replace(/\/?$/, '/');
  return b + '?to=' + encodeURIComponent(full(g)).replace(/%20/g, '+');
};
// broken: data ada tapi tidak terbaca, jangan pernah ditimpa
export const load = (raw) => {
  const data = { g: [], tpl: DEF, base: '' };
  if (!raw) return { data, broken: false };
  try {
    const r = JSON.parse(raw);
    if (Array.isArray(r.g)) return { data: { g: r.g, tpl: r.tpl || DEF, base: r.base || '' }, broken: false };
  } catch {}
  return { data, broken: true };
};
export const duplicates = (existing, added) => {
  const seen = new Set(existing.map((g) => g.n.toLowerCase()));
  return added.filter((g) => {
    const key = g.n.toLowerCase();
    const dup = seen.has(key);
    seen.add(key);
    return dup;
  }).map((g) => g.n);
};
export const restore = (text) => {
  const r = JSON.parse(text);
  if (!Array.isArray(r.g)) throw new Error('format');
  return {
    g: r.g.map((x) => ({ id: uid(), n: clean(String(x.n || '')), p: String(x.p || ''), sp: SAP.includes(x.sp) ? x.sp : '', s: !!x.s })).filter((x) => x.n),
    tpl: String(r.tpl || DEF),
    base: String(r.base || ''),
  };
};
