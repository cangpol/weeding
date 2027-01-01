'use client';
import { useEffect, useRef, useState } from 'react';
import { DEF, SAP, clean, digits, duplicates, full, link, load, newGuest, restore } from '../../lib/guests';

// kunci yang sama dengan admin.html lama, jadi daftar tamu di browser itu tetap terbaca
const KEY = 'inv_admin_v1';

const Options = () => SAP.map((x) => <option key={x} value={x}>{x || 'Tanpa sapaan'}</option>);

// menutup menu "⋯" tempat tombol yang diklik berada
const closeMenu = (e) => { e.currentTarget.closest('details').open = false; };

export default function Dashboard() {
  const [st, setSt] = useState(null);
  const [broken, setBroken] = useState('');
  const [saveFailed, setSaveFailed] = useState(false);
  const [origin, setOrigin] = useState('');
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState('');
  const [sapaan, setSapaan] = useState('Bapak/Ibu');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [bulk, setBulk] = useState('');
  const [backup, setBackup] = useState('');
  const [confirm, setConfirm] = useState('');
  const [msg, setMsg] = useState('');
  const timer = useRef();

  useEffect(() => {
    let raw = null;
    try { raw = localStorage.getItem(KEY); } catch {}
    const { data, broken } = load(raw);
    setOrigin(location.origin);
    // data rusak: st tetap null, jadi tidak ada yang ditimpa
    if (broken) setBroken(raw);
    else setSt(data);
  }, []);
  useEffect(() => {
    if (!st) return;
    try { localStorage.setItem(KEY, JSON.stringify(st)); setSaveFailed(false); } catch { setSaveFailed(true); }
  }, [st]);

  const toast = (m) => {
    setMsg(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setMsg(''), 4000);
  };
  const copy = async (text, ok) => {
    try { await navigator.clipboard.writeText(text); toast(ok); return true; } catch { toast('Gagal menyalin'); return false; }
  };
  // klik pertama minta konfirmasi, klik kedua (dalam 3 detik) menjalankan
  const twice = (key, run) => {
    if (confirm !== key) {
      setConfirm(key);
      setTimeout(() => setConfirm((c) => (c === key ? '' : c)), 3000);
      return;
    }
    setConfirm('');
    run();
  };
  const toaster = <div id="toast" role="status" className={msg ? 'on' : ''}>{msg}</div>;

  if (broken) {
    return (
      <>
        <div className="w">
          <div className="card" role="alert">
            <h2>Daftar tamu tidak terbaca</h2>
            <p>Data tersimpan di browser ini rusak. Data itu belum diubah. Salin dulu sebelum memulai daftar kosong.</p>
            <div className="row">
              <button className="btn" type="button" onClick={() => copy(broken, 'Data mentah disalin')}>Salin data mentah</button>
              <button className="btn d" type="button" onClick={() => twice('reset', () => { setBroken(''); setSt(load(null).data); })}>{confirm === 'reset' ? 'Yakin? Data lama dihapus' : 'Mulai daftar kosong'}</button>
            </div>
          </div>
        </div>
        {toaster}
      </>
    );
  }
  if (!st) return <div className="w">Memuat…</div>;

  const setGuests = (fn) => setSt((s) => ({ ...s, g: fn(s.g) }));
  const patch = (id, change) => setGuests((g) => g.map((x) => (x.id === id ? { ...x, ...change } : x)));
  const linkOf = (g) => link(g, st.base, origin);
  const messageOf = (g) => st.tpl.replace(/\{nama\}/g, () => full(g)).replace(/\{link\}/g, () => linkOf(g));

  const addGuests = (list) => {
    const dup = duplicates(st.g, list);
    setGuests((g) => [...list, ...g]);
    toast(list.length + ' tamu ditambahkan' + (dup.length ? `. Nama ganda: ${dup.join(', ')}` : ''));
  };
  const add = (e) => {
    e.preventDefault();
    const g = newGuest(name, phone, sapaan);
    if (!g) return toast('Isi nama dulu');
    addGuests([g]);
    setName('');
    setPhone('');
    // daftar yang tadinya kosong membuka form otomatis; jangan tutup setelah tamu pertama
    setAdding(true);
  };
  const addBulk = () => {
    const list = bulk.split('\n').map((l) => {
      const [n, p] = l.split('|');
      return newGuest(n, p, sapaan);
    }).filter(Boolean);
    addGuests(list);
    setBulk('');
    setAdding(true);
  };
  const doRestore = () => {
    let data;
    try { data = restore(backup); } catch { return toast('Format cadangan tidak valid'); }
    twice('restore', () => { setSt(data); setBackup(''); toast('Data dipulihkan'); });
  };
  const copyMessage = async (g) => {
    if (await copy(messageOf(g), 'Pesan disalin')) patch(g.id, { s: true });
  };

  const sent = st.g.filter((g) => g.s).length;
  // baris yang sedang diubah tetap tampil walau tidak lagi cocok dengan pencarian
  const items = st.g.filter((g) => g.id === editing || (full(g).toLowerCase().includes(q.toLowerCase()) && (filter === 'all' || (filter === 'sent') === !!g.s)));
  const showAdd = adding || !st.g.length;
  const days = Math.round((new Date(2027, 0, 22) - new Date().setHours(0, 0, 0, 0)) / 864e5);

  return (
    <>
      <div className="w">
        <header className="hero">
          <div className="head">
            <div>
              <h1>Kenedy &amp; Fera</h1>
              <p>Pemberkatan 22 Januari 2027</p>
              {days > 0 && <p>{days} hari lagi</p>}
            </div>
            <form method="post" action="/api/logout"><button className="btn s" type="submit">Keluar</button></form>
          </div>
          <p className="prog"><b>{sent}</b> dari {st.g.length} undangan terkirim</p>
          <div className="bar" aria-hidden="true"><i style={{ width: `${st.g.length ? (sent / st.g.length) * 100 : 0}%` }} /></div>
        </header>
        {saveFailed && <p className="err" role="alert">Perubahan tidak tersimpan di browser ini. Salin cadangan di Pengaturan.</p>}

        <div className="tools">
          <div className="top">
            <input type="search" aria-label="Cari nama" placeholder="Cari nama…" autoComplete="off" value={q} onChange={(e) => setQ(e.target.value)} />
            {!!st.g.length && <button className="btn" type="button" aria-expanded={showAdd} onClick={() => setAdding(!adding)}>{adding ? 'Tutup' : '+ Tambah'}</button>}
          </div>
          <div className="seg">
            {[['all', 'Semua', st.g.length], ['wait', 'Belum', st.g.length - sent], ['sent', 'Terkirim', sent]].map(([k, l, v]) => (
              <button key={k} type="button" aria-pressed={filter === k} onClick={() => setFilter(k)}>{l} <b>{v}</b></button>
            ))}
          </div>
        </div>

        {showAdd && (
          <div className="card add">
            <h2>Tambah tamu</h2>
            <form className="row" onSubmit={add}>
              <select aria-label="Sapaan" value={sapaan} onChange={(e) => setSapaan(e.target.value)}><Options /></select>
              <input aria-label="Nama tamu" placeholder="Nama, mis. Budi Santoso" maxLength={60} autoComplete="off" value={name} onChange={(e) => setName(e.target.value)} />
              <input type="tel" inputMode="tel" aria-label="Nomor WhatsApp" placeholder="No. WhatsApp (opsional)" autoComplete="off" value={phone} onChange={(e) => setPhone(e.target.value)} />
              <button className="btn" type="submit">Simpan</button>
            </form>
            <p className="pv">Kepada Yth.<b>{clean(name) ? full({ sp: sapaan, n: name }) : 'Bapak/Ibu/Saudara/i'}</b></p>
            <details style={{ marginTop: 12 }}>
              <summary>Tempel banyak nama sekaligus</summary>
              <label htmlFor="bulk">Satu nama per baris (nomor WhatsApp boleh ditulis setelah tanda | )</label>
              <textarea id="bulk" placeholder={'Bapak Budi Santoso | 08123456789\nIbu Ani\nKeluarga Bapak Joko'} value={bulk} onChange={(e) => setBulk(e.target.value)} />
              <div style={{ marginTop: 8 }}><button className="btn g" type="button" onClick={addBulk}>Tambahkan semua</button></div>
            </details>
          </div>
        )}

        <div className="card">
          <div className="top">
            <h2 style={{ margin: 0, flex: 1, whiteSpace: 'nowrap' }}>Daftar tamu</h2>
            <button className="btn g s" type="button" onClick={() => (st.g.length ? copy([...st.g].reverse().map((g) => full(g) + ' : ' + linkOf(g)).join('\n'), 'Semua link disalin') : toast('Daftar kosong'))}>Salin semua link</button>
          </div>
          {!items.length && <div className="empty">{st.g.length ? 'Tidak ada tamu yang cocok.' : 'Belum ada tamu. Tambahkan nama di atas.'}</div>}
          {items.map((g) => (
            <div className="g-item" key={g.id}>
              {editing === g.id ? (
                <div className="nm">
                  <select aria-label="Sapaan" value={g.sp || ''} onChange={(e) => patch(g.id, { sp: e.target.value })}><Options /></select>
                  <input className="n" aria-label="Nama tamu" maxLength={60} autoFocus value={g.n} onChange={(e) => patch(g.id, { n: e.target.value })} onBlur={(e) => patch(g.id, { n: clean(e.target.value) || 'Tamu' })} />
                  <input type="tel" inputMode="tel" aria-label="Nomor WhatsApp" placeholder="No. WhatsApp" value={g.p || ''} onChange={(e) => patch(g.id, { p: e.target.value })} />
                  <button className="btn s" type="button" onClick={() => setEditing('')}>Selesai</button>
                </div>
              ) : (
                <div className="who">
                  <b>{full(g)}</b>
                  <span className={g.s ? 'st on' : 'st'}>{g.s ? 'Terkirim' : 'Belum'}</span>
                </div>
              )}
              <div className="acts">
                {digits(g.p) && <a className="btn s" target="_blank" rel="noopener" href={`https://wa.me/${digits(g.p)}?text=${encodeURIComponent(messageOf(g))}`} onClick={() => patch(g.id, { s: true })}>Kirim WA</a>}
                <button className={digits(g.p) ? 'btn s g' : 'btn s'} type="button" onClick={() => copyMessage(g)}>Salin pesan</button>
                <details className="more">
                  <summary className="btn s g" aria-label={'Menu lain untuk ' + full(g)}>⋯</summary>
                  <div className="acts">
                    <button className="btn s g" type="button" onClick={(e) => { setEditing(g.id); closeMenu(e); }}>Ubah</button>
                    <button className="btn s g" type="button" onClick={(e) => { patch(g.id, { s: !g.s }); closeMenu(e); }}>{g.s ? 'Tandai belum dikirim' : 'Tandai sudah dikirim'}</button>
                    <button className="btn s g" type="button" onClick={(e) => { copy(linkOf(g), 'Link disalin'); closeMenu(e); }}>Salin link</button>
                    <a className="btn s g" target="_blank" rel="noopener" href={linkOf(g)}>Lihat</a>
                    <button className="btn s d" type="button" onClick={() => twice(g.id, () => { setGuests((list) => list.filter((x) => x.id !== g.id)); toast('Tamu dihapus'); })}>{confirm === g.id ? 'Yakin hapus?' : 'Hapus'}</button>
                  </div>
                </details>
              </div>
            </div>
          ))}
        </div>

        <div className="card">
          <details>
            <summary>Pengaturan</summary>
            <label htmlFor="base">Alamat situs undangan. Kosongkan jika sama dengan alamat dashboard ini.</label>
            <input id="base" type="url" inputMode="url" placeholder={origin} autoComplete="off" value={st.base} onChange={(e) => setSt({ ...st, base: e.target.value })} />
            <label htmlFor="tpl">Pesan WhatsApp. Gunakan {'{nama}'} dan {'{link}'}. Perubahan tersimpan otomatis.</label>
            <textarea id="tpl" value={st.tpl} onChange={(e) => setSt({ ...st, tpl: e.target.value })} />
            <p className="cnt">Daftar tersimpan di browser ini saja. Salin cadangan untuk memindahkannya ke HP atau komputer lain.</p>
            <div className="row"><button className="btn g s" type="button" onClick={() => copy(JSON.stringify(st), 'Cadangan disalin')}>Salin cadangan</button></div>
            <label htmlFor="rs">Pulihkan dari cadangan (tempel di sini)</label>
            <textarea id="rs" style={{ minHeight: 70 }} value={backup} onChange={(e) => setBackup(e.target.value)} />
            <div style={{ marginTop: 8 }}><button className="btn g s" type="button" onClick={doRestore}>{confirm === 'restore' ? `Yakin? ${st.g.length} tamu akan diganti` : 'Pulihkan'}</button></div>
          </details>
        </div>
      </div>
      {toaster}
    </>
  );
}
