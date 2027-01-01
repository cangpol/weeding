'use client';
import { useEffect, useRef, useState } from 'react';
import { DEF, SAP, clean, digits, full, link, newGuest, restore } from '../../lib/guests';

// kunci yang sama dengan admin.html lama, jadi daftar tamu di browser itu tetap terbaca
const KEY = 'inv_admin_v1';

const Options = () => SAP.map((x) => <option key={x} value={x}>{x || 'Tanpa sapaan'}</option>);

export default function Dashboard() {
  const [st, setSt] = useState(null);
  const [origin, setOrigin] = useState('');
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [sapaan, setSapaan] = useState('Bapak/Ibu');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bulk, setBulk] = useState('');
  const [backup, setBackup] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const timer = useRef();

  useEffect(() => {
    let data = { g: [], tpl: DEF, base: '' };
    try {
      const r = JSON.parse(localStorage.getItem(KEY));
      if (r && Array.isArray(r.g)) data = { g: r.g, tpl: r.tpl || DEF, base: r.base || '' };
    } catch {}
    setOrigin(location.origin);
    setSt(data);
  }, []);
  useEffect(() => {
    if (st) try { localStorage.setItem(KEY, JSON.stringify(st)); } catch {}
  }, [st]);

  if (!st) return <div className="w">Memuat…</div>;

  const toast = (m) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(''), 2000);
  };
  const copy = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); toast(ok); } catch { toast('Gagal menyalin'); }
  };
  const setGuests = (fn) => setSt((s) => ({ ...s, g: fn(s.g) }));
  const patch = (id, change) => setGuests((g) => g.map((x) => (x.id === id ? { ...x, ...change } : x)));
  const linkOf = (g) => link(g, st.base, origin);
  const messageOf = (g) => st.tpl.replace(/\{nama\}/g, () => full(g)).replace(/\{link\}/g, () => linkOf(g));

  const add = () => {
    const g = newGuest(name, phone, sapaan);
    if (!g) return toast('Isi nama dulu');
    setGuests((list) => [g, ...list]);
    setName('');
    setPhone('');
    toast('Tamu ditambahkan');
  };
  const addBulk = () => {
    const list = bulk.split('\n').map((l) => newGuest(...((p) => [p[0] || '', p[1], sapaan])(l.split('|')))).filter(Boolean);
    setGuests((g) => [...list, ...g]);
    setBulk('');
    toast(list.length + ' tamu ditambahkan');
  };
  const remove = (id) => {
    if (confirm !== id) {
      setConfirm(id);
      setTimeout(() => setConfirm((c) => (c === id ? '' : c)), 3000);
      return;
    }
    setGuests((g) => g.filter((x) => x.id !== id));
    toast('Tamu dihapus');
  };
  const doRestore = () => {
    try { setSt(restore(backup)); setBackup(''); toast('Data dipulihkan'); } catch { toast('Format cadangan tidak valid'); }
  };

  const sent = st.g.filter((g) => g.s).length;
  const items = st.g.filter((g) => full(g).toLowerCase().includes(q.toLowerCase()) && (filter === 'all' || (filter === 'sent') === !!g.s));

  return (
    <>
      <div className="w">
        <div className="head">
          <h1>Dashboard Undangan</h1>
          <form method="post" action="/api/logout"><button className="btn g s" type="submit">Keluar</button></form>
        </div>
        <p className="sub">Daftar tamu Kenedy &amp; Fera. Tiap tamu punya link sendiri yang menampilkan namanya di sampul.</p>

        <div className="stats">
          {[['all', 'Total tamu', st.g.length], ['sent', 'Sudah dikirim', sent], ['wait', 'Belum dikirim', st.g.length - sent]].map(([k, l, v]) => (
            <button key={k} type="button" className={filter === k ? 'on' : ''} onClick={() => setFilter(k)}><b>{v}</b>{l}</button>
          ))}
        </div>

        <div className="card">
          <h2>Alamat situs undangan</h2>
          <input type="url" inputMode="url" placeholder={origin} aria-label="Alamat situs undangan" autoComplete="off" value={st.base} onChange={(e) => setSt({ ...st, base: e.target.value })} />
          <p className="cnt" style={{ margin: '6px 0 0' }}>Kosongkan jika sama dengan alamat dashboard ini.</p>
        </div>

        <div className="card">
          <h2>Tambah tamu</h2>
          <div className="row">
            <select aria-label="Sapaan" value={sapaan} onChange={(e) => setSapaan(e.target.value)}><Options /></select>
            <input placeholder="Nama, mis. Budi Santoso" maxLength={60} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && add()} />
            <input type="tel" inputMode="tel" placeholder="No. WhatsApp (opsional)" autoComplete="off" value={phone} onChange={(e) => setPhone(e.target.value)} />
            <button className="btn" type="button" onClick={add}>Tambah</button>
          </div>
          <p className="pv">Kepada Yth.<b>{clean(name) ? full({ sp: sapaan, n: name }) : 'Bapak/Ibu/Saudara/i'}</b></p>
          <details style={{ marginTop: 12 }}>
            <summary>Tempel banyak nama sekaligus</summary>
            <label htmlFor="bulk">Satu nama per baris (nomor WhatsApp boleh ditulis setelah tanda | )</label>
            <textarea id="bulk" placeholder={'Bapak Budi Santoso | 08123456789\nIbu Ani\nKeluarga Bapak Joko'} value={bulk} onChange={(e) => setBulk(e.target.value)} />
            <div style={{ marginTop: 8 }}><button className="btn g" type="button" onClick={addBulk}>Tambahkan semua</button></div>
          </details>
        </div>

        <div className="card">
          <div className="top"><h2 style={{ margin: 0 }}>Daftar tamu</h2><span className="cnt">{items.length} ditampilkan</span></div>
          <div className="top">
            <input placeholder="Cari nama…" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
            <button className="btn g s" type="button" onClick={() => (st.g.length ? copy([...st.g].reverse().map((g) => full(g) + ' : ' + linkOf(g)).join('\n'), 'Semua link disalin') : toast('Daftar kosong'))}>Salin semua link</button>
          </div>
          {!items.length && <div className="empty">{st.g.length ? 'Tidak ada tamu yang cocok.' : 'Belum ada tamu. Tambahkan nama di atas.'}</div>}
          {items.map((g) => (
            <div className="g-item" key={g.id}>
              <div className="nm">
                <select aria-label="Sapaan" value={g.sp || ''} onChange={(e) => patch(g.id, { sp: e.target.value })}><Options /></select>
                <input className="n" aria-label="Nama tamu" maxLength={60} value={g.n} onChange={(e) => patch(g.id, { n: e.target.value })} onBlur={(e) => patch(g.id, { n: clean(e.target.value) || 'Tamu' })} />
                <input type="tel" inputMode="tel" aria-label="Nomor WhatsApp" placeholder="No. WhatsApp" value={g.p || ''} onChange={(e) => patch(g.id, { p: e.target.value })} />
              </div>
              <p className="lnk">{linkOf(g)}</p>
              <label className="tag"><input type="checkbox" checked={!!g.s} onChange={(e) => patch(g.id, { s: e.target.checked })} />Sudah dikirim</label>
              <div className="acts">
                <button className="btn s" type="button" onClick={() => copy(linkOf(g), 'Link disalin')}>Salin link</button>
                <button className="btn s g" type="button" onClick={() => { copy(messageOf(g), 'Pesan disalin'); patch(g.id, { s: true }); }}>Salin pesan</button>
                {digits(g.p) && <a className="btn s g" target="_blank" rel="noopener" href={`https://wa.me/${digits(g.p)}?text=${encodeURIComponent(messageOf(g))}`} onClick={() => patch(g.id, { s: true })}>Kirim WA</a>}
                <a className="btn s g" target="_blank" rel="noopener" href={linkOf(g)}>Lihat</a>
                <button className="btn s d" type="button" onClick={() => remove(g.id)}>{confirm === g.id ? 'Yakin hapus?' : 'Hapus'}</button>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <h2>Pesan WhatsApp</h2>
          <label htmlFor="tpl">Gunakan {'{nama}'} dan {'{link}'}. Perubahan tersimpan otomatis.</label>
          <textarea id="tpl" value={st.tpl} onChange={(e) => setSt({ ...st, tpl: e.target.value })} />
        </div>

        <div className="card">
          <details>
            <summary>Cadangan data</summary>
            <p className="cnt">Daftar tersimpan di browser ini saja. Salin cadangan untuk memindahkannya ke HP atau komputer lain.</p>
            <div className="row"><button className="btn g s" type="button" onClick={() => copy(JSON.stringify(st), 'Cadangan disalin')}>Salin cadangan</button></div>
            <label htmlFor="rs">Pulihkan dari cadangan (tempel di sini)</label>
            <textarea id="rs" style={{ minHeight: 70 }} value={backup} onChange={(e) => setBackup(e.target.value)} />
            <div style={{ marginTop: 8 }}><button className="btn g s" type="button" onClick={doRestore}>Pulihkan</button></div>
          </details>
        </div>
      </div>
      <div id="toast" role="status" className={msg ? 'on' : ''}>{msg}</div>
    </>
  );
}
