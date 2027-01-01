// Animasi undangan (buku, tarik rumbai, kelopak, slider, musik). Dipanggil sekali setelah React menampilkan markup.
export default function startInvitation({ tvri = false } = {}) {
document.body.classList.add('locked');
{
// selalu mulai dari sampul: tanpa memulihkan posisi gulir atau halaman dari cache 'kembali'
history.scrollRestoration='manual';scrollTo(0,0);
addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const DPR=Math.min(window.devicePixelRatio||1,2);

/* ---------- SVG clip-art, baked to bitmaps once ---------- */
const G=`<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#9c7536"/><stop offset=".35" stop-color="#f1dda6"/><stop offset=".6" stop-color="#b8924a"/><stop offset="1" stop-color="#e9d39a"/></linearGradient>`;
const rose=(c1,c2,c3,blur=0)=>{
  const P='M0 0C-38-10-44-62 0-78C44-62 38-10 0 0Z';let s='';
  [[0,1],[60,1],[120,1],[180,1],[240,1],[300,1]].forEach(([a])=>s+=`<path d="${P}" transform="rotate(${a}) scale(.98)" fill="url(#o)" stroke="${c3}" stroke-width="1.2"/>`);
  [30,102,174,246,318].forEach(a=>s+=`<path d="${P}" transform="rotate(${a}) scale(.7)" fill="url(#m)" stroke="${c3}" stroke-width="1.2"/>`);
  [0,90,180,270].forEach(a=>s+=`<path d="${P}" transform="rotate(${a+45}) scale(.42)" fill="url(#m)" stroke="${c3}" stroke-width="1"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs>
  <radialGradient id="o" cx="50%" cy="100%" r="110%" fx="50%" fy="100%"><stop offset="0" stop-color="${c3}"/><stop offset=".55" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient>
  <radialGradient id="m" cx="50%" cy="100%" r="100%"><stop offset="0" stop-color="${c3}"/><stop offset=".6" stop-color="${c2}"/><stop offset="1" stop-color="${c1}"/></radialGradient>
  <radialGradient id="c" cx="45%" cy="40%"><stop offset="0" stop-color="${c2}"/><stop offset="1" stop-color="${c3}"/></radialGradient>
  <linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="#3f6b46"/><stop offset="1" stop-color="#8db07a"/></linearGradient>
  <filter id="b"><feGaussianBlur stdDeviation="${blur}"/></filter></defs>
  <g filter="${blur?'url(#b)':''}"><g transform="translate(100 100)">
  <path d="M0 0C30-20 70-20 100 0C70 20 30 20 0 0Z" transform="rotate(30) translate(30 0)" fill="url(#l)"/>
  <path d="M0 0C30-20 70-20 100 0C70 20 30 20 0 0Z" transform="rotate(160) translate(34 0) scale(.85)" fill="url(#l)"/>
  <path d="M0 0C30-20 70-20 100 0C70 20 30 20 0 0Z" transform="rotate(255) translate(36 0) scale(.7)" fill="url(#l)"/>
  ${s}<circle r="18" fill="url(#c)"/>
  <path d="M-12-2C-12-18 12-18 12-2C12 10-7 12-7 0C-7-9 5-9 5-2" fill="none" stroke="${c3}" stroke-width="2" stroke-linecap="round"/>
  </g></g></svg>`};
const RING=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="-12 0 124 124"><defs>${G}</defs>
<circle cx="50" cy="82" r="34" fill="none" stroke="url(#g)" stroke-width="9"/>
<circle cx="50" cy="82" r="39" fill="none" stroke="#e6cf98" stroke-width="1" opacity=".8"/>
<circle cx="50" cy="82" r="29.5" fill="none" stroke="#7c5a22" stroke-width="1" opacity=".6"/>
<path d="M30 60A34 34 0 0 1 48 49" fill="none" stroke="#fffbe8" stroke-width="2.2" stroke-linecap="round" opacity=".8"/>
<path d="M50 6L66 22L50 44L34 22Z" fill="url(#g)" fill-opacity=".35" stroke="url(#g)" stroke-width="2.6" stroke-linejoin="round"/>
<path d="M34 22H66M50 6L42 22L50 44L58 22Z" fill="none" stroke="url(#g)" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M38 46Q50 56 62 46" fill="none" stroke="url(#g)" stroke-width="5" stroke-linecap="round"/></svg>`;
const flowerG=(w)=>{let p='';for(let i=0;i<8;i++)p+=`<ellipse cx="50" cy="26" rx="9" ry="20" transform="rotate(${i*45} 50 50)" fill="url(#g)" fill-opacity="${w?.35:.25}" stroke="url(#g)" stroke-width="1.4"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs>${G}</defs><circle cx="50" cy="50" r="47" fill="none" stroke="url(#g)" stroke-width="1.2"/><circle cx="50" cy="50" r="43" fill="none" stroke="url(#g)" stroke-width=".5" stroke-dasharray="2 3"/>${p}<circle cx="50" cy="50" r="8" fill="url(#g)"/></svg>`};
const ORN=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 100"><defs>${G}</defs><g fill="none" stroke="url(#g)" stroke-width="1.6" stroke-linecap="round">
<path d="M120 60C100 40 70 40 50 54C36 64 20 60 14 48c-4-8 4-16 12-12"/><path d="M120 60C140 40 170 40 190 54C204 64 220 60 226 48c4-8-4-16-12-12"/>
<path d="M78 44c-6-12 2-22 12-20M162 44c6-12-2-22-12-20"/></g>
${[...Array(5)].map((_,i)=>`<ellipse cx="120" cy="38" rx="7" ry="16" transform="rotate(${-60+i*30} 120 60)" fill="url(#g)" fill-opacity=".4" stroke="url(#g)"/>`).join('')}
<circle cx="120" cy="60" r="7" fill="url(#g)"/><g fill="#fff" stroke="url(#g)" stroke-width=".8">${[[40,46],[200,46],[90,30],[150,30]].map(([x,y])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-5}" rx="2.6" ry="5" transform="rotate(${a} ${x} ${y})"/>`).join('')).join('')}</g></svg>`;
const jas=(x,y,r)=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-r}" rx="${r*.5}" ry="${r}" transform="rotate(${a} ${x} ${y})" fill="#fffdf6" stroke="#c9a45c" stroke-width=".7"/>`).join('')+`<circle cx="${x}" cy="${y}" r="${r*.35}" fill="#d9b765"/>`;
const CORNER=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs>${G}</defs><g fill="none" stroke="url(#g)" stroke-width="2" stroke-linecap="round">
<path d="M4 4C50 8 92 30 112 78c6 14 2 28-10 30-10 2-14-10-6-14"/><path d="M4 4C8 50 30 92 78 112c14 6 28 2 30-10 2-10-10-14-14-6"/>
<path d="M40 14c10 4 16 14 12 24-3 7-12 6-12 0"/><path d="M14 40c4 10 14 16 24 12 7-3 6-12 0-12"/>
<path d="M70 32c14-2 26 6 26 18" stroke-width="1.2"/><path d="M32 70c-2 14 6 26 18 26" stroke-width="1.2"/></g>
<g fill="url(#g)" fill-opacity=".55"><path d="M60 22c10-10 22-8 26 0-10 6-20 6-26 0z"/><path d="M22 60c-10 10-8 22 0 26 6-10 6-20 0-26z"/><path d="M92 58c12-2 20 6 18 16-10-2-16-8-18-16z"/><path d="M58 92c-2 12 6 20 16 18-2-10-8-16-16-18z"/></g>
${jas(30,30,7)}${jas(66,50,5)}${jas(50,66,5)}${jas(100,96,4.5)}</svg>`;
const KAWUNG=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><g fill="none" stroke="#d6b97a" stroke-width=".9" opacity=".55">
<ellipse cx="12" cy="12" rx="11" ry="5.5" transform="rotate(45 12 12)"/><ellipse cx="36" cy="12" rx="11" ry="5.5" transform="rotate(-45 36 12)"/>
<ellipse cx="12" cy="36" rx="11" ry="5.5" transform="rotate(-45 12 36)"/><ellipse cx="36" cy="36" rx="11" ry="5.5" transform="rotate(45 36 36)"/></g>
<g fill="#d6b97a" opacity=".5"><circle cx="24" cy="24" r="1.6"/><circle cx="0" cy="0" r="1.6"/><circle cx="48" cy="0" r="1.6"/><circle cx="0" cy="48" r="1.6"/><circle cx="48" cy="48" r="1.6"/></g></svg>`;
const VELVET=`<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 .5 0 0 0 0 .5 0 0 0 0 .5 0 0 0 .6 0"/></filter><rect width="200" height="200" filter="url(#n)"/></svg>`;

async function bake(svg,w,h){
  const src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  try{const img=new Image();img.src=src;await img.decode();
    const c=document.createElement('canvas');c.width=Math.round(w*DPR);c.height=Math.round(h*DPR);
    c.getContext('2d').drawImage(img,0,0,c.width,c.height);
    return await new Promise(r=>c.toBlob(b=>r(b?URL.createObjectURL(b):src),'image/png'));
  }catch(e){return src}
}

/* ---------- content ---------- */
// foto kisah: simpan sebagai kisah01.jpg … kisah10.jpg di folder yang sama; yang belum ada tampil sebagai bingkai kosong
const PH=[['kisah01.jpg','Berawal dari satu sapa.'],['kisah02.jpg','Semarang–Boyolali, jarak yang mendekatkan.'],['kisah03.jpg','Jauh di mata, dekat dalam doa.'],['kisah04.jpg','31 Mei 2026, kami memilih serius.'],['kisah05.jpg','Dalam air mata, kami dipulihkan.'],['kisah06.jpg','Satu gereja, bukan kebetulan.'],['kisah07.jpg','Belajar saling mengenal, bersama restu orang tua.'],['kisah08.jpg','Mukjizat-Nya nyata dalam pekerjaan kami.'],['kisah09.jpg','Sederhana, mandiri, sepenuh hati.'],['kisah10.jpg','Setahun berjumpa, selamanya bersama.']];
if(tvri)PH[7][1]='Meski LDR karena pekerjaan, bukan halangan.';
$('#phc').innerHTML=PH.map(([f,c],i)=>`<div class="it"><figure class="ph3" style="margin:0"><div class="slot"><b>${i+1}</b>Foto menyusul<img src="${f}" alt="${c}" onerror="this.remove()"></div><p>${c}</p></figure></div>`).join('')+`<button class="nav p" aria-label="Foto sebelumnya">‹</button><button class="nav n" aria-label="Foto berikutnya">›</button>`;
$('#dots').innerHTML=PH.map((_,i)=>`<button aria-label="Foto ${i+1}"></button>`).join('');

/* ---------- looping 3D carousel ---------- */
function carousel(root,onChange){
  const its=[...root.querySelectorAll('.it')],N=its.length;let cur=0;
  const draw=()=>{its.forEach((el,i)=>{const p=i-cur;
    el.dataset.p=Math.abs(p)<=1?p:'x';
    el.style.transform=p===0?'translateZ(0)':Math.abs(p)===1?`translateX(${p*68}%) translateZ(-160px) rotateY(${-p*28}deg) scale(.86)`:`translateX(${p*90}%) scale(.6)`});root.querySelector('.p').disabled=cur===0;root.querySelector('.n').disabled=cur===N-1;onChange&&onChange(cur)};
  const go=d=>{cur=Math.max(0,Math.min(N-1,cur+d));draw()};
  root.querySelector('.p').onclick=()=>go(-1);root.querySelector('.n').onclick=()=>go(1);
  let x0=null,y0=0;
  root.addEventListener('pointerdown',e=>{if(e.target.closest('.nav'))return;x0=e.clientX;y0=e.clientY});
  root.addEventListener('pointerup',e=>{if(x0==null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>36)go(dx<0?1:-1)});
  root.addEventListener('pointercancel',()=>x0=null);
  root.addEventListener('dragstart',e=>e.preventDefault());root.tabIndex=0;root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
  if(N<2)root.querySelectorAll('.nav').forEach(n=>n.hidden=true);
  draw();return{go:i=>{cur=i;draw()}};
}
const dots=$$('#dots button');
const pc=carousel($('#phc'),c=>dots.forEach((d,i)=>d.classList.toggle('on',i===c)));
dots.forEach((d,i)=>d.onclick=()=>pc.go(i));

/* ---------- particles: petals, jasmine, gold flakes, confetti ---------- */
const cv=$('#fx'),cx=cv.getContext('2d');let W=0,H=0,parts=[],sprites=[],running=true;
const resize=()=>{W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0)};
addEventListener('resize',resize);resize();
function mkSprite(draw,s){const c=document.createElement('canvas');c.width=c.height=s*DPR;const g=c.getContext('2d');g.scale(DPR,DPR);draw(g,s);return c}
function makeSprites(){
  const petal=(col)=>mkSprite((g,s)=>{const gr=g.createRadialGradient(s*.5,s*.7,1,s*.5,s*.5,s*.5);gr.addColorStop(0,col[0]);gr.addColorStop(1,col[1]);g.fillStyle=gr;g.beginPath();g.moveTo(s*.5,s*.95);g.bezierCurveTo(s*.05,s*.6,s*.2,s*.05,s*.5,s*.18);g.bezierCurveTo(s*.8,s*.05,s*.95,s*.6,s*.5,s*.95);g.fill()},22);
  const jasmine=mkSprite((g,s)=>{g.translate(s/2,s/2);g.fillStyle='#fffdf6';g.strokeStyle='rgba(201,164,92,.6)';for(let i=0;i<5;i++){g.rotate(Math.PI*2/5);g.beginPath();g.ellipse(0,-s*.22,s*.11,s*.22,0,0,7);g.fill();g.stroke()}g.fillStyle='#e0c070';g.beginPath();g.arc(0,0,s*.07,0,7);g.fill()},22);
  const flake=mkSprite((g,s)=>{const gr=g.createLinearGradient(0,0,s,s);gr.addColorStop(0,'#f6e3a8');gr.addColorStop(.5,'#b8924a');gr.addColorStop(1,'#f3dfa5');g.fillStyle=gr;g.beginPath();g.moveTo(s*.5,0);g.lineTo(s,s*.4);g.lineTo(s*.6,s);g.lineTo(0,s*.7);g.fill()},10);
  sprites={pet:[petal(['#fffdfa','#ecd9cc']),petal(['#fff8ee','#e2c9a4']),petal(['#ffffff','#f1dfda'])],jas:[jasmine],gold:[flake]};
}
const pick=a=>a[Math.random()*a.length|0];
function spawn(x,y,vx,vy,kind){const t=kind||pick(['pet','pet','jas','gold']);
  parts.push({x,y,vx,vy,t,img:t==='conf'?null:pick(sprites[t]),s:t==='gold'?.6+Math.random()*.6:.6+Math.random()*.7,r:Math.random()*6,vr:(Math.random()-.5)*.08,ph:Math.random()*6,col:pick(['#6e1f2f','#c9a45c','#e6cf98','#f2b3bf','#fff']),life:1});}
function burst(x,y,n=70,conf=false){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=2+Math.random()*6;spawn(x,y,Math.cos(a)*v,Math.sin(a)*v-3,conf&&i%2?'conf':null)}}
let ambient=false,last=0;
function tick(t){
  if(!running)return;
  const dt=Math.min(2,(t-last)/16.7||1);last=t;
  if(ambient&&parts.length<14&&Math.random()<.06)spawn(Math.random()*W,-20,(Math.random()-.5)*.4,.4+Math.random()*.5);
  cx.clearRect(0,0,W,H);
  for(let i=parts.length-1;i>=0;i--){const p=parts[i];
    p.vx*=.985;p.vy=p.vy*.985+.06*dt;if(p.vy>1.6)p.vy=1.6;p.ph+=.03*dt;
    p.x+=(p.vx+Math.sin(p.ph)*.5)*dt;p.y+=p.vy*dt;p.r+=p.vr*dt;
    if(p.y>H+30||p.x<-40||p.x>W+40){parts.splice(i,1);continue}
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);
    if(p.t==='conf'){cx.fillStyle=p.col;cx.scale(1,Math.cos(p.ph*3));cx.fillRect(-4,-2,8,4)}
    else{const sz=p.img.width/DPR*p.s;cx.scale(1,.6+.4*Math.abs(Math.cos(p.ph)));cx.drawImage(p.img,-sz/2,-sz/2,sz,sz)}
    cx.restore()}
  requestAnimationFrame(tick);
}
/* ---------- config, guest name, RSVP, link generator ---------- */
const WA='';// isi nomor WhatsApp format 628xxxxxxxxxx; kosong = pesan disalin saja
const ARTIFACT='https://claude.ai/artifact/6o5NqaEGRgZ7xSJXqDzNYF';
const isArt=/claude/i.test(location.hostname);
const cap=t=>t.replace(/(^|\s)(\S)/g,(m,a,b)=>a+b.toUpperCase());
const guestName=()=>{let n=new URLSearchParams(location.search).get('to')||(tvri?'Tim Berita TVRI Jawa Tengah':'');
  if(!n){try{const h=decodeURIComponent(location.hash.slice(1));if(h&&h!=='buat-link')n=cap(h.replace(/-/g,' '))}catch(e){}}
  return n.replace(/\s+/g,' ').trim().slice(0,60)};
const showGuest=()=>{const n=guestName();$('#gname').textContent=n||'Bapak/Ibu/Saudara/i';
  const y=n?`Halo Kenedy & Fera, saya ${n} ingin mengonfirmasi: saya akan hadir di pemberkatan nikah pada 22 Januari 2027.`:'Halo Kenedy & Fera, saya ingin mengonfirmasi: saya akan hadir di pemberkatan nikah pada 22 Januari 2027.';
  const t=n?`Halo Kenedy & Fera, saya ${n} ingin mengonfirmasi: mohon maaf, saya belum dapat hadir di pemberkatan nikah pada 22 Januari 2027. Doa terbaik untuk kalian.`:'Halo Kenedy & Fera, mohon maaf, saya belum dapat hadir di pemberkatan nikah pada 22 Januari 2027. Doa terbaik untuk kalian.';
  if(!tvri)[['rY',y],['rN',t]].forEach(([id,m])=>{const a=$('#'+id);a.dataset.m=m;if(WA){a.href='https://wa.me/'+WA+'?text='+encodeURIComponent(m);a.target='_blank';a.rel='noopener'}});};
showGuest();addEventListener('hashchange',showGuest);
if(!WA&&!tvri){$('#rsub').textContent='Ketuk salah satu untuk konfirmasi kehadiran ya';}
if(!tvri)['rY','rN'].forEach(id=>$('#'+id).addEventListener('click',e=>{if(WA)return;e.preventDefault();copyText(e.currentTarget.dataset.m,'Pesan disalin, kirim ke Kenedy atau Fera ya')}));
$('#goDown').onclick=()=>$('#ayat').scrollIntoView({behavior:'smooth'});
if(new URLSearchParams(location.search).has('buat-link')||location.hash==='#buat-link')location.replace('/admin');

document.addEventListener('visibilitychange',()=>{running=!document.hidden;if(running){last=performance.now();requestAnimationFrame(tick)}});
let lastTouch=0;
addEventListener('pointermove',e=>{if(!ambient||e.pointerType==='mouse'&&!e.buttons)return;const n=performance.now();if(n-lastTouch<45)return;lastTouch=n;spawn(e.clientX,e.clientY,(Math.random()-.5)*2,-1-Math.random())},{passive:true});
addEventListener('pointerdown',e=>{if(ambient)for(let i=0;i<4;i++)spawn(e.clientX,e.clientY,(Math.random()-.5)*4,-2-Math.random()*2)},{passive:true});

/* ---------- music with fade-in ---------- */
const au=new Audio();au.loop=true;au.preload='auto';let gain=null,actx=null,playing=false;
const mb=$('#mbtn');
function fadeIn(){
  try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    if(!gain){const s=actx.createMediaElementSource(au);gain=actx.createGain();s.connect(gain).connect(actx.destination)}
    actx.resume();gain.gain.cancelScheduledValues(actx.currentTime);gain.gain.setValueAtTime(0.0001,actx.currentTime);gain.gain.exponentialRampToValueAtTime(.7,actx.currentTime+4);
  }catch(e){au.volume=0;let v=0;const iv=setInterval(()=>{v+=.05;au.volume=Math.min(.7,v);if(v>=.7)clearInterval(iv)},200)}
  au.play().then(()=>{playing=true;mb.classList.add('play')}).catch(()=>{});
}
mb.onclick=()=>{if(playing){au.pause();playing=false;mb.classList.remove('play')}else fadeIn()};

/* ---------- loader ---------- */
const bar=$('#bar'),pct=$('#pct');let prog={m:0,o:0};
const setP=()=>{const v=Math.round(prog.m*60+prog.o*40);bar.style.width=v+'%';pct.textContent=v+'%'};
async function loadMusic(){
  try{const r=await fetch('music.mp3');const len=+r.headers.get('content-length')||4330000;const rd=r.body.getReader();const ch=[];let got=0;
    for(;;){const {done,value}=await rd.read();if(done)break;ch.push(value);got+=value.length;prog.m=Math.min(1,got/len);setP()}
    au.src=URL.createObjectURL(new Blob(ch,{type:'audio/mpeg'}));
  }catch(e){au.src='music.mp3'}
  prog.m=1;setP();
}
async function loadOther(){
  let done=0;const jobs=[];const step=()=>{done++;prog.o=done/jobs.length;setP()};
  const img=s=>new Promise(r=>{const i=new Image();i.onload=i.onerror=r;i.src=s}).then(step);
  const map={};
  const add=(k,p)=>jobs.push(p.then(u=>{map[k]=u;step()}));
  ['photo1.jpg','frame.jpg','hands.jpg','kisah01.jpg','kisah02.jpg','kisah03.jpg','kisah04.jpg','kisah05.jpg','kisah06.jpg','kisah07.jpg','kisah08.jpg','kisah09.jpg','kisah10.jpg'].forEach(s=>jobs.push(img(s)));
  jobs.push(Promise.all(['500 20px "Cormorant Garamond"','italic 500 20px "Cormorant Garamond"','400 14px Montserrat','500 14px Montserrat'].map(f=>document.fonts.load(f))).catch(()=>{}).then(step));
  add('rose',bake(rose('#ffffff','#f7ebe3','#cfae93'),160,160));
  add('rose2',bake(rose('#fffdfa','#f3e4d6','#c4a072'),160,160));
  add('roseB',bake(rose('#ffffff','#f7ebe3','#cfae93',5),220,220));
  add('roseB2',bake(rose('#fffdfa','#f3e4d6','#c4a072',4),220,220));
  add('ring',bake(RING,220,220));add('medalw',bake(flowerG(1),80,80));
  add('flower',bake(ORN,240,100));add('corner',bake(CORNER,110,110));add('kawung',bake(KAWUNG,56,56));add('velvet',bake(VELVET,200,200));
  await Promise.all(jobs);return map;
}
let ready=false;
Promise.all([loadMusic(),loadOther()]).then(([,m])=>{
  makeSprites();
  $$('img[data-o]').forEach(i=>i.src=m[i.dataset.o]);
  $('#kawung').style.backgroundImage=`url(${m.kawung})`;
  document.documentElement.style.setProperty('--velvet',`url(${m.velvet})`);
  [['rb1','roseB'],['rb2','roseB2'],['rf1','roseB'],['rf2','roseB2']].forEach(([id,k],n)=>{$('#'+id).innerHTML=`<img src="${m[k]}" alt="" style="animation-delay:-${n*2}s">`});
  $('#loader').hidden=true;$('#hint').hidden=false;ready=true;
  requestAnimationFrame(tick);
});
// gentle parallax of opener roses with pointer / tilt-free
$('#opener').addEventListener('pointermove',e=>{const dx=e.clientX/innerWidth-.5,dy=e.clientY/innerHeight-.5;
  ['rb1','rb2'].forEach(id=>$('#'+id).style.transform=`translate(${dx*-10}px,${dy*-10}px)`);['rf1','rf2'].forEach(id=>$('#'+id).style.transform=`translate(${dx*24}px,${dy*24}px)`)});

/* ---------- open the book ---------- */
let opened=false;
function openBook(){
  if(!ready||opened)return;opened=true;
  fadeIn();
  const op=$('#opener'),bk=$('#book'),sc=$('#scene');
  $('#hint').hidden=true;bk.classList.add('open');
  const r=bk.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,90);
  setTimeout(()=>{sc.style.transform='scale(3.4)';sc.style.opacity='0'},1300);
  setTimeout(()=>{document.body.classList.add('opened');document.body.classList.remove('locked');scrollTo(0,0);ambient=true;observe();op.classList.add('gone');heroIn()},2300);
  setTimeout(()=>op.remove(),3400);
}
$('#book').addEventListener('click',openBook);
$('#book').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openBook()}});

function typeName(el,txt,ms){return new Promise(res=>{el.innerHTML=txt.split(' ').map(w=>`<span class="w${/^S\./.test(w)?' gl':''}">${[...w].map(c=>`<span>${c}</span>`).join('')}</span>`).join(' ');
  const sp=[...el.querySelectorAll('.w span')];sp.forEach((s,i)=>setTimeout(()=>{s.classList.add('on');if(i===sp.length-1)setTimeout(res,300)},i*ms))})}
async function heroIn(){
  const f=$$('#hero .fade');const show=i=>f[i]&&f[i].classList.add('on');
  show(0);await wait(300);show(1);await wait(300);
  await typeName($('#n1'),'Kenedy Abednico Natanael, S.Kom',50);show(2);await wait(200);show(3);await wait(200);show(4);await wait(250);
  await typeName($('#n2'),'Maria Esfera Dyah Untari, S.Tr.I.Kom',50);show(5);await wait(200);show(6);await wait(300);show(7);await wait(400);show(8);
}
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- reveal, offscreen pausing, rose parallax ---------- */
function observe(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.18});
  $$('[data-r],.rose').forEach(el=>io.observe(el));
  const vo=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('vis',e.isIntersecting)),{rootMargin:'80px 0px'});
  $$('section').forEach(s=>vo.observe(s));
}
const roses=$$('.rose');let tk=false;
const para=()=>{tk=false;const vh=innerHeight;roses.forEach(r=>{const b=r.parentElement.getBoundingClientRect();if(b.bottom<-100||b.top>vh+100)return;
  r.style.transform=`translate3d(0,${((b.top+b.height/2)-vh/2)*+r.dataset.k}px,0)`})};
addEventListener('scroll',()=>{if(!tk){tk=true;requestAnimationFrame(para)}},{passive:true});

/* ---------- save the date: pull the tassel ---------- */
const std=$('#std'),paper=$('#paper'),roll=$('#roll'),tas=$('#tassel'),PH_=340;
const setO=(v,anim)=>{paper.classList.toggle('anim',anim);roll.classList.toggle('anim',anim);std.style.setProperty('--o',v+'px')};
let py=null,moved=0;
function finish(){setO(PH_,true);std.classList.add('done');setTimeout(()=>{const r=paper.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,110,true)},500)}
tas.addEventListener('pointerdown',e=>{if(std.classList.contains('done'))return;py=e.clientY;moved=0;tas.setPointerCapture(e.pointerId);e.preventDefault()});
tas.addEventListener('pointermove',e=>{if(py==null)return;moved=Math.max(0,Math.min(PH_,e.clientY-py));setO(moved,false)});
const up=()=>{if(py==null)return;py=null;if(moved<8||moved>PH_*.3)finish();else setO(0,true)};
tas.addEventListener('pointerup',up);tas.addEventListener('pointercancel',up);

/* ---------- countdown ---------- */
const T=new Date(tvri?'2027-01-22T00:00:00+07:00':'2027-01-22T10:00:00+07:00').getTime();
const cd=$('#cd');const p2=n=>String(n).padStart(2,'0');
const cdt=()=>{let s=Math.max(0,Math.floor((T-Date.now())/1000));const d=Math.floor(s/86400);s%=86400;
  cd.innerHTML=s+d===0?'Hari bahagia telah tiba':`${d} <small>hari</small><span class="d">·</span>${p2(Math.floor(s/3600))} <small>jam</small><span class="d">·</span>${p2(Math.floor(s%3600/60))} <small>menit</small><span class="d">·</span>${p2(s%60)} <small>detik</small>`};
cdt();setInterval(cdt,1000);

/* ---------- copy address ---------- */
const ADDR='Ruang EK4, GMS Semarang, Jl. Madukoro Raya No.8 Kav.1, RT.3/RW.5, Tawangsari, Kec. Semarang Barat, Kota Semarang, Jawa Tengah 50144';
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),2200)};
async function copyText(txt,ok){
  try{await navigator.clipboard.writeText(txt);toast(ok)}
  catch(e){const ta=document.createElement('textarea');ta.value=txt;ta.style.cssText='position:fixed;opacity:0';document.body.appendChild(ta);ta.select();
    let r=false;try{r=document.execCommand('copy')}catch(_){}ta.remove();toast(r?ok:'Gagal menyalin, salin manual')}}
if(!tvri)$('#copy').onclick=()=>copyText(ADDR,'Alamat disalin');
}
}
