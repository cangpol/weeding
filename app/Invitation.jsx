'use client';
import { useEffect, useRef } from 'react';
import startInvitation from './invitation-engine';

export default function Invitation({ tvri = false }) {
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    startInvitation({ tvri });
  }, [tvri]);

  return (
    <>
<div id="kawung" />
<canvas id="fx" />
<div id="opener">
<div className="r" id="rb1" style={{width:"46vw",top:"-6vh",left:"-14vw"}} />
<div className="r" id="rb2" style={{width:"40vw",bottom:"-4vh",right:"-12vw"}} />
<div id="scene">
<div className="book" id="book" role="button" tabIndex="0" aria-label="Ketuk buku untuk membuka">
<div className="bk">
<div className="pages" />
<div className="page1"><div><b>{"Kenedy & Fera"}</b><small>22 · 01 · 2027</small></div></div>
<div className="cover">
<div className="cf"><div className="fr" /><div className="in-c"><div className="emb"><img data-o="ring" alt="" /></div><small>The Wedding of</small><b>Kenedy<br />{"& Fera"}</b></div></div>
<div className="cb" />
</div>
</div>
</div>
<div className="loader" id="loader">{tvri ? "Menyiapkan… " : "Menyiapkan undangan… "}<span id="pct">0%</span><i><b id="bar" /></i></div>
<div className="guest" id="guest">Kepada Yth.<b id="gname">Bapak/Ibu/Saudara/i</b></div>
<div className="hint" id="hint" hidden>Ketuk buku untuk membuka</div>
</div>
<div className="r" id="rf1" style={{width:"58vw",bottom:"-10vh",left:"-20vw",zIndex:"3"}} />
<div className="r" id="rf2" style={{width:"44vw",top:"-8vh",right:"-16vw",zIndex:"3"}} />
</div>
<div className="corner c1"><img data-o="corner" alt="" /></div><div className="corner c2"><img data-o="corner" alt="" /></div>
<div className="corner c3"><img data-o="corner" alt="" /></div><div className="corner c4"><img data-o="corner" alt="" /></div>
<main>
<section className="hero" id="hero">
<div className="arch">
<div className="photo"><div className="ph" style={{backgroundImage:"url(photo1.jpg)"}} /></div>
<div className="hc">
<div className="emb fade"><img data-o="ring" alt="" /></div>
<h1 className="nm" id="n1" aria-label="Kenedy Abednico Natanael, S.Kom" />
<p className="job fade">Software Developer, Universitas Pignatelli Triputra</p>
<p className="par fade">{"Putra dari Bapak Nur Machfud, S.Pd. & Ibu Soetji Purbowati, S.Pd."}</p>
<div className="amp gt fade">{"&"}</div>
<h1 className="nm" id="n2" aria-label="Maria Esfera Dyah Untari, S.Tr.I.Kom" />
<p className="job fade">{tvri ? "Pegawai Negeri" : "ASN"}, TVRI Jawa Tengah</p>
<p className="par fade">{"Putri dari Bapak Dr. Ir. Damas Riyanto, M.Sc. & Ibu Theresina Nunung Haryati, S.Pd."}</p>
<p className="inv fade" style={tvri ? { textAlign: "center" } : undefined}>{tvri ? "Dengan penuh syukur atas kasih Tuhan, kami memberitahukan pemberkatan pernikahan kami." : "Dengan penuh syukur atas kasih Tuhan, kami ingin berbagi kebahagiaan di hari pemberkatan pernikahan kami bersama orang-orang terdekat."}</p>
<button className="arrow fade" id="goDown" type="button" aria-label="Gulir ke bawah"><svg viewBox="0 0 12 8"><path d="M1 1l5 5 5-5" fill="none" stroke="#6e1f2f" strokeWidth="1.5" /></svg></button>
</div>
</div>
</section>
<section id="ayat">
<div data-r=""><img className="duo" src="hands.jpg" alt="Kenedy dan Fera menyatukan tangan" /><p className="quote bi">Kita mengasihi, karena Allah lebih dahulu mengasihi kita.</p><div className="ref bi">1 Yohanes 4:19 (TB)</div></div>
</section>
<section id="date">
<i className="rose" data-k=".12" style={{width:"120px",left:"-46px",top:"30px"}}><span><img data-o="rose" alt="" /></span></i>
<i className="rose" data-k="-.1" style={{width:"96px",right:"-38px",top:"330px"}}><span><img data-o="rose2" alt="" /></span></i>
<div data-r=""><h2 className="bi">Simpan Tanggal</h2><p className="sub bi">Tarik rumbai untuk membuka gulungan</p></div>
<div className="std" id="std" data-r="">
<div className="rod" />
<div className="paper" id="paper">
<div className="pf2">
<img className="cr a" data-o="rose" alt="" /><img className="cr b" data-o="rose" alt="" /><img className="cr c" data-o="rose2" alt="" /><img className="cr d" data-o="rose2" alt="" />
<div className="dy">Jum'at</div><div className="dd gt">22</div><div className="mo">Januari 2027</div><div className="tm">{tvri ? "Pemberkatan Nikah" : "Pemberkatan Nikah · 10.00 WIB"}</div>
</div>
</div>
<div className="roll" id="roll">
<svg className="tassel" id="tassel" viewBox="0 0 40 90" aria-label="Tarik rumbai"><path d="M20 0v34" stroke="#b8924a" strokeWidth="2" /><circle cx="20" cy="38" r="7" fill="#c9a45c" stroke="#8d6a2c" /><path d="M13 44h14l4 38H9z" fill="#6e1f2f" /><path d="M12 48h16M11 58h18M10 68h20M10 78h20" stroke="#c9a45c" strokeWidth=".8" opacity=".7" /><path d="M14 45v38M18 45v38M22 45v38M26 45v38" stroke="#4a1220" strokeWidth=".8" /></svg>
</div>
<svg className="finger" viewBox="0 0 40 50"><path d="M16 4c0-3 5-3 5 0v17l1-.5c2-1 4 0 4 2v1c2-1 4 0 4 2v1c2-1 4 1 4 3v8c0 6-4 10-10 10h-4c-4 0-7-2-9-6l-5-9c-1-2 1-4 3-3l3 3V4z" fill="#fff" stroke="#6e1f2f" strokeWidth="1.6" /></svg>
<div className="lbl">Tarik ke bawah</div>
</div>
<div data-r="">
<div className="cd" id="cd">{"— "}<small>hari</small></div>
{!tvri && (
<div className="btns"><a className="btn" target="_blank" rel="noopener" href="https://calendar.google.com/calendar/render?action=TEMPLATE&text=Pemberkatan%20Nikah%20Kenedy%20%26%20Fera&dates=20270122T030000Z/20270122T050000Z&location=Ruang%20EK4%2C%20GMS%20Semarang%2C%20Jl.%20Madukoro%20Raya%20No.8%20Kav.1%2C%20Semarang&details=Intimate%20Holy%20Matrimony%20Kenedy%20%26%20Fera%20%E2%80%94%20https%3A%2F%2Fmaps.app.goo.gl%2FNtyGhcpEHaGk5mFE9">
<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4M12 13v5M9.5 15.5h5" /></svg>Add to Calendar</a></div>
)}
</div>
</section>
{!tvri && (<>
<section id="acara">
<i className="rose" data-k="-.12" style={{width:"110px",right:"-44px",top:"10px"}}><span><img data-o="rose" alt="" /></span></i>
<div data-r=""><h2 className="bi">Acara</h2><p className="sub bi tutup"><b>(Acara ini Tertutup-Sederhana)</b>Dikarenakan keterbatasan tempat dan konsep intimate, maka undangan ini khusus bagi tamu perwakilan relasi terdekat kami.</p></div>
<div className="ev" data-r="">
<img className="evr l" data-o="rose" alt="" /><img className="evr r" data-o="rose2" alt="" />
<img className="evring" data-o="ring" alt="" />
<div className="evk">Holy Matrimony</div>
<h3>Pemberkatan Nikah</h3>
<div className="evd"><span>Jum'at</span><b>22</b><span>Januari<br />2027</span></div>
<div className="evt">Pukul 10.00 WIB</div>
<div className="evp"><b>GMS Semarang</b>Ruang EK4</div>
<a className="btn" href="https://maps.app.goo.gl/NtyGhcpEHaGk5mFE9" target="_blank" rel="noopener">Lihat Lokasi</a>
</div>
</section>
</>)}
<section id="kisah">
<i className="rose" data-k=".14" style={{width:"120px",left:"-50px",top:"60px"}}><span><img data-o="rose2" alt="" /></span></i>
<div data-r=""><h2 className="bi">Kisah Kami</h2><p className="sub bi">Potongan kecil perjalanan kami</p></div>
<div className="car" id="phc" style={{"--h":"calc(min(70vw,300px) * 1.25 + 82px)","--w":"min(70vw,300px)"}} data-r="" />
<div className="dots" id="dots" />
</section>
{!tvri && (<>
<section id="intimate">
<div className="rcard" data-r="">
<img className="bloom l" data-o="rose" alt="" /><img className="bloom r" data-o="rose" alt="" />
<i className="tw" style={{top:"22%",left:"18%"}} /><i className="tw" style={{top:"30%",right:"16%",animationDelay:"-.9s"}} /><i className="tw" style={{bottom:"24%",left:"26%",animationDelay:"-1.7s"}} /><i className="tw" style={{bottom:"34%",right:"24%",animationDelay:"-2.2s"}} />
<img data-o="medalw" alt="" style={{width:"40px"}} />
<h3 className="gt">Intimate Wedding</h3>
<p className="big">{"Acara tertutup & sederhana"}</p>
<p>Dihadiri keluarga dan sahabat terdekat. Kami tidak mengadakan resepsi.</p>
<p>Doa restu Anda, dari mana pun, sangat berarti bagi kami.</p>
</div>
<div className="info" data-r="">
<div>Undangan ini khusus untuk nama yang tertera di sampul.</div>
<div>Mohon kabari kehadiran agar kami dapat mempersiapkan tempat.</div>
</div>
</section>
<section id="lokasi">
<i className="rose" data-k="-.12" style={{width:"100px",left:"-40px",top:"20px"}}><span><img data-o="rose" alt="" /></span></i>
<div data-r=""><h2 className="bi">Lokasi</h2><p className="sub bi">Ketuk peta untuk membuka Google Maps</p></div>
<a className="map" data-r="" href="https://maps.app.goo.gl/NtyGhcpEHaGk5mFE9" target="_blank" rel="noopener" aria-label="Buka lokasi GMS Semarang di Google Maps">
<svg viewBox="0 0 320 210">
<rect width="320" height="210" fill="#f6eedf" />
<g fill="#eadbc0"><rect x="14" y="14" width="70" height="46" rx="6" /><rect x="100" y="14" width="96" height="46" rx="6" /><rect x="212" y="14" width="94" height="46" rx="6" /><rect x="14" y="88" width="70" height="56" rx="6" /><rect x="212" y="88" width="94" height="56" rx="6" /><rect x="14" y="166" width="120" height="32" rx="6" /><rect x="150" y="166" width="156" height="32" rx="6" /></g>
<rect x="100" y="88" width="96" height="56" rx="8" fill="#e6c9c9" />
<path d="M0 74h320M0 155h320M92 0v210M204 0v210" stroke="#fffaf0" strokeWidth="12" />
<path d="M0 74h320M0 155h320M92 0v210M204 0v210" stroke="#e1cba0" strokeWidth=".8" strokeDasharray="4 6" />
<path d="M-10 196 C80 186 120 206 200 192 S300 186 330 196" stroke="#c9dbe0" strokeWidth="7" fill="none" />
<text x="236" y="70" fontSize="8" fill="#9a7f6a" fontFamily="Montserrat">Jl. Madukoro Raya</text>
<circle cx="30" cy="155" r="6" fill="#fff" stroke="#6e1f2f" strokeWidth="2.5" />
<path className="route" d="M30 155H92V74H148V104" fill="none" stroke="#6e1f2f" strokeWidth="3" strokeLinecap="round" />
<circle className="pulse" cx="148" cy="112" r="10" fill="#6e1f2f" opacity=".5" />
<g className="pin"><path d="M148 116c-10-12-16-20-16-28a16 16 0 0 1 32 0c0 8-6 16-16 28z" fill="#6e1f2f" stroke="#e6cf98" strokeWidth="1.5" /><circle cx="148" cy="88" r="6" fill="#e6cf98" /></g>
<rect x="104" y="124" width="88" height="16" rx="8" fill="#fffaf0" stroke="#c9a45c" strokeWidth=".8" />
<text x="148" y="135" fontSize="8.5" textAnchor="middle" fill="#6e1f2f" fontFamily="Montserrat" fontWeight="600">GMS Semarang</text>
</svg>
</a>
<p className="addr" data-r=""><b>Ruang EK4, GMS Semarang</b>Jl. Madukoro Raya No.8 Kav.1, RT.3/RW.5, Tawangsari, Kec. Semarang Barat, Kota Semarang, Jawa Tengah 50144</p>
<div className="btns" data-r="">
<a className="btn" href="https://maps.app.goo.gl/NtyGhcpEHaGk5mFE9" target="_blank" rel="noopener">Petunjuk Arah</a>
<button className="btn ghost" id="copy" type="button">Salin Alamat</button>
</div>
</section>
</>)}
<section id="rsvp">
<div data-r="">
{tvri ? (<>
<h2 className="bi">Pemberitahuan</h2><p className="sub bi">Pemberkatan secara Intimate (Tidak Perlu Hadir)</p>
<div className="evd"><span>Jum'at</span><b>22</b><span>Januari<br />2027</span></div>
<h2 className="bi">IG Streaming</h2>
</>) : (<>
<h2 className="bi">Konfirmasi Kehadiran</h2><p className="sub bi" id="rsub">Ketuk salah satu untuk konfirmasi kehadiran ya</p>
<div className="btns"><a className="btn" id="rY" href="#" role="button">Saya hadir</a><a className="btn ghost" id="rN" href="#" role="button">Berhalangan hadir</a></div>
<p className="note" id="rnote">Apabila berhalangan hadir, Anda dapat mengikuti siaran langsung pemberkatan kami di Instagram.</p>
</>)}
<a className="igc" href="https://www.instagram.com/gaadadekengan/" target="_blank" rel="noopener" aria-label="Tonton siaran langsung di Instagram @gaadadekengan">
<span className="igh"><span className="igav"><img src="igav.jpg" alt="Foto profil gaadadekengan" /></span>
<span className="ign"><b>gaadadekengan</b><span className="igst"><span><em>146</em>postingan</span><span><em>4.328</em>pengikut</span><span><em>4.037</em>diikuti</span></span></span></span>
<span className="igbio"><b>Hanya Orang Biasa✨</b>@kenedy.a.n 🤍 Maria Esfera<br />Akun bagi tamu undangan online<br />Live Streaming Holy Matrimony 22 Januari 2027</span>
<span className="ighl"><span><img src="ig1.jpg" alt="" />JUALAN</span><span><img src="ig2.jpg" alt="" />JOY✨</span><span><img src="ig3.jpg" alt="" />CPNS✨</span><span><img src="ig4.jpg" alt="" />Jasa Editing</span></span>
<img className="iggrid" src="iggrid.jpg" alt="Postingan terbaru gaadadekengan" />
<span className="iglive"><span className="live"><i />LIVE</span>22 Januari 2027{!tvri && " · 10.00 WIB"}</span>
<span className="igb">
<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="1" /></svg>Tonton Live di Instagram</span>
</a></div>
</section>
<section className="closing" id="penutup">
<i className="rose" data-k=".1" style={{width:"110px",right:"-44px",top:"40px"}}><span><img data-o="rose2" alt="" /></span></i>
<i className="rose" data-k="-.1" style={{width:"90px",left:"-42px",bottom:"8px"}}><span><img data-o="rose" alt="" /></span></i>
<div data-r="">
<img data-o="flower" alt="" style={{width:"120px"}} />
<div className="emb"><img data-o="ring" alt="" /></div>
<h2 className="bi">Terima kasih atas doa restu Anda</h2>
<p className="sub bi" style={{margin:"14px auto 22px",maxWidth:"30ch"}}>Kami yang berbahagia secara intimate ingin berbagi kebahagiaan</p>
<div className="sig gt bi">{"Kenedy & Fera"}</div>
<p className="fam bi">Keluarga besar<br /><b>{"Bapak Nur Machfud, S.Pd. & Ibu Soetji Purbowati, S.Pd."}</b><br />{"&"}<br /><b>{"Bapak Dr. Ir. Damas Riyanto, M.Sc. & Ibu Theresina Nunung Haryati, S.Pd."}</b></p>
</div>
</section>
</main>
<button id="mbtn" type="button" aria-label="Putar atau jeda musik"><svg viewBox="0 0 24 24" fill="none" stroke="#e6cf98" strokeWidth="1.6"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="2.5" /><path d="M12 3a9 9 0 0 1 9 9" strokeDasharray="2 3" /></svg></button>
<div id="toast" role="status" />
</>
  );
}
