/* Ganti nomor di bawah dengan WhatsApp resmi Talenta Galaxy (format 62..., tanpa + atau spasi) */
const WA_PHONE = '628XXXXXXXXXX';

const $=s=>document.querySelector(s);
$('#yr').textContent=new Date().getFullYear();
$('#menuBtn').onclick=()=>$('#nav').classList.toggle('open');
document.querySelectorAll('#nav a').forEach(a=>a.onclick=()=>$('#nav').classList.remove('open'));

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.fade').forEach(el=>io.observe(el));

function say(t){if(!('speechSynthesis' in window))return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='en-US';u.rate=.85;speechSynthesis.speak(u)}
const SPK='<svg class="spk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16 9c1.5 1.5 1.5 4.500 0 6M19 6.500c3 3 3 8 0 11"/></svg>';

let stars=0;try{stars=+localStorage.getItem('tg_stars')||0}catch(e){}
const addStar=()=>{stars++;$('#skor').textContent=stars;try{localStorage.setItem('tg_stars',stars)}catch(e){}};
$('#skor').textContent=stars;

const vocab=[['🍎','Apple','Apel'],['🐱','Cat','Kucing'],['☀️','Sun','Matahari'],['📚','Book','Buku'],['🐟','Fish','Ikan'],['🚗','Car','Mobil'],['⭐','Star','Bintang'],['🌙','Moon','Bulan'],['🐶','Dog','Anjing'],['🚀','Rocket','Roket'],['🍌','Banana','Pisang'],['🌳','Tree','Pohon'],['🏠','House','Rumah'],['⚽','Ball','Bola'],['🌸','Flower','Bunga'],['🐦','Bird','Burung']];
const shuf=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};

const N=5;let qi,qs,set,lock;
function start(){qi=0;qs=0;set=shuf(vocab).slice(0,N);$('#qScore').textContent=0;$('#qPlay').classList.remove('hidden');$('#qEnd').classList.add('hidden');show()}
function show(){
  lock=false;const [e,w]=set[qi];
  $('#qPic').textContent=e;$('#qNum').textContent=(qi+1)+' / '+N;$('#qBar').style.width=(qi/N*100)+'%';$('#qFb').textContent='';
  $('#qOpts').innerHTML='';
  shuf([w,...shuf(vocab.filter(v=>v[1]!==w)).slice(0,3).map(v=>v[1])]).forEach(o=>{const b=document.createElement('button');b.className='opt';b.textContent=o;b.onclick=()=>pick(b,o===w,w);$('#qOpts').appendChild(b)});
}
function pick(b,ok,w){
  if(lock)return;lock=true;
  document.querySelectorAll('.opt').forEach(x=>{x.disabled=true;if(x.textContent===w)x.classList.add('right')});
  if(ok){qs++;$('#qScore').textContent=qs;addStar();$('#qFb').textContent=['Betul!','Pintar!','Keren!','Yes!'][Math.random()*4|0]}
  else{b.classList.add('wrong');$('#qFb').textContent='Hampir. Jawabannya: '+w}
  say(w);setTimeout(()=>{++qi<N?show():end()},1400);
}
function end(){
  $('#qPlay').classList.add('hidden');$('#qEnd').classList.remove('hidden');
  const t=qs===N?['Sempurna!','Semua benar','Kamu hebat sekali.']:qs>=3?['Bagus!','Hampir sempurna','Coba sekali lagi, pasti bisa.']:['Semangat!','Masih belajar','Tidak apa-apa, ulangi saja pelan-pelan.'];
  $('#endHand').textContent=t[0];$('#endTitle').textContent=t[1];$('#endText').textContent=`Skor ${qs} dari ${N}. ${t[2]}`;
  if(qs===N)confetti();
}
$('#again').onclick=start;start();

const bg=['#ffe1e5','#ffd3da','#ffc2cb','#ffd3da','#ffe1e5','#ffe9d3'];
$('#cards').innerHTML=vocab.slice(0,8).map((v,i)=>`<button class="card" style="--bg:${bg[i%6]}" aria-label="${v[1]}"><div class="ci"><div class="face front">${v[0]}</div><div class="face back"><b>${v[1]}</b><small>${v[2]}</small></div></div></button>`).join('');
document.querySelectorAll('.card').forEach((c,i)=>c.onclick=()=>{c.classList.toggle('flip');if(c.classList.contains('flip')){say(vocab[i][1]);if(!c.dataset.g){c.dataset.g=1;addStar()}}});

const ph=[['I can speak English.','Aku bisa berbahasa Inggris.'],['It is okay to make mistakes.','Salah itu tidak apa-apa.'],['I am brave and I try again.','Aku berani dan mencoba lagi.'],['Learning is fun!','Belajar itu menyenangkan!']];
$('#phrases').innerHTML=ph.map(p=>`<button class="phrase"><span>${p[0]}<small>${p[1]}</small></span>${SPK}</button>`).join('');
document.querySelectorAll('.phrase').forEach((b,i)=>b.onclick=()=>{document.querySelectorAll('.phrase').forEach(x=>x.classList.remove('on'));b.classList.add('on');say(ph[i][0])});

/* progress scroll + header mengecil */
const hd=document.querySelector('header');
addEventListener('scroll',()=>{
  const h=document.documentElement;
  $('#pbar').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%';
  hd.classList.toggle('sm',scrollY>40);
},{passive:true});

/* carousel */
(function(){
  const view=$('.car-view'),tr=$('#carTrack'),sl=[...tr.children],dots=$('#dots');
  let ci=0,timer,reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  sl.forEach((_,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Slide '+(i+1));b.onclick=()=>{go(i);auto()};dots.appendChild(b)});
  function offset(i){const s=sl[i];return s.offsetLeft-(view.clientWidth-s.offsetWidth)/2}
  function go(i){
    ci=(i+sl.length)%sl.length;
    tr.style.transform=`translateX(${-offset(ci)}px)`;
    sl.forEach((s,k)=>s.classList.toggle('act',k===ci));
    [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===ci));
  }
  function auto(){clearInterval(timer);if(!reduce)timer=setInterval(()=>go(ci+1),4500)}
  $('#prev').onclick=()=>{go(ci-1);auto()};$('#next').onclick=()=>{go(ci+1);auto()};
  const car=$('#car');
  car.addEventListener('mouseenter',()=>clearInterval(timer));car.addEventListener('mouseleave',auto);
  car.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){go(ci-1);auto()}if(e.key==='ArrowRight'){go(ci+1);auto()}});
  let sx=0,dx=0,down=false;
  tr.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;dx=0;tr.classList.add('drag');clearInterval(timer)});
  addEventListener('pointermove',e=>{if(!down)return;dx=e.clientX-sx;tr.style.transform=`translateX(${-offset(ci)+dx}px)`});
  addEventListener('pointerup',()=>{if(!down)return;down=false;tr.classList.remove('drag');if(dx<-50)go(ci+1);else if(dx>50)go(ci-1);else go(ci);auto()});
  addEventListener('resize',()=>go(ci));addEventListener('load',()=>go(ci));
  new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)auto();else clearInterval(timer)})).observe(car);
  go(0);
})();

/* kata hari ini (berganti tiap hari) */
(function(){
  const w=[['Brave','berani'],['Friend','teman'],['Happy','senang'],['Try','mencoba'],['Smile','tersenyum'],['Shine','bersinar'],['Kind','baik hati'],['Curious','penasaran'],['Together','bersama'],['Proud','bangga']];
  const day=Math.floor(Date.now()/864e5),x=w[day%w.length];
  $('#wodW').textContent=x[0];$('#wodM').textContent='= '+x[1];$('#wodS').onclick=()=>say(x[0]);
})();

/* confetti kertas, hanya saat skor sempurna */
const cv=$('#confetti'),cx=cv.getContext('2d');let P=[],raf;
function confetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  cv.width=innerWidth;cv.height=innerHeight;
  const c=['#c8213a','#ffc2cb','#9c1329','#2b1a1e'];
  for(let i=0;i<110;i++)P.push({x:innerWidth/2,y:innerHeight*.45,vx:(Math.random()-.5)*14,vy:-Math.random()*13-2,r:Math.random()*6,w:Math.random()*8+5,c:c[i%4],l:110});
  if(!raf)tick();
}
function tick(){
  cx.clearRect(0,0,cv.width,cv.height);P=P.filter(p=>p.l>0);
  P.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.r+=.2;p.l--;cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=Math.min(1,p.l/25);cx.fillRect(-p.w/2,-p.w/4,p.w,p.w/2);cx.restore()});
  raf=P.length?requestAnimationFrame(tick):null;
}

$('#form').addEventListener('submit',e=>{
  e.preventDefault();
  const phone=WA_PHONE;
  const t=`Halo Talenta Galaxy, saya ingin konsultasi.\nNama: ${$('#nama').value}\nWhatsApp: ${$('#telp').value}\nProgram: ${$('#prog').value}\nPesan: ${$('#pesan').value}`;
  if(phone.includes('X')){alert('Form sudah siap. Ganti nomor placeholder 628XXXXXXXXXX di kode website dengan nomor WhatsApp resmi Talenta Galaxy.');return}
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(t)}`,'_blank');
});

/* ================= ELEMEN LUCU ================= */

/* klik hiasan: memantul lalu dibacakan namanya */
document.querySelectorAll('.cute.pop').forEach((el) => {
  el.addEventListener('click', () => {
    el.classList.remove('boing');
    void el.getBoundingClientRect();
    el.classList.add('boing');
    say(el.dataset.say || 'Hello');
    setTimeout(() => el.classList.remove('boing'), 650);
  });
});

/* Galy si bintang: menyapa, matanya mengikuti kursor */
(function () {
  const galy = $('#galy'), bub = $('#gbub');
  const lines = ['Hello!', 'Hi, friend!', 'You can do it!', "Let's learn!", 'Great job!', 'Be brave!', 'Ayo main!'];
  let hide;
  function talk(t) {
    bub.textContent = t;
    bub.classList.add('show');
    clearTimeout(hide);
    hide = setTimeout(() => bub.classList.remove('show'), 2400);
  }
  galy.addEventListener('click', () => {
    const t = lines[(Math.random() * lines.length) | 0];
    talk(t);
    say(t);
  });
  setTimeout(() => talk('Hi!'), 1600);
  addEventListener('mousemove', (e) => {
    const r = galy.getBoundingClientRect();
    const a = Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
    galy.querySelectorAll('.pupil').forEach((p) => {
      p.style.transform = `translate(${Math.cos(a) * 2.2}px, ${Math.sin(a) * 2.2}px)`;
    });
  });
})();

/* roket kecil mengikuti garis progres scroll */
addEventListener('scroll', () => {
  const h = document.documentElement;
  const pct = scrollY / (h.scrollHeight - innerHeight || 1);
  $('.pbar-r').style.left = pct * innerWidth + 'px';
}, { passive: true });

/* ================= HERO V2 ================= */

/* kata di judul berganti-ganti */
(function () {
  const w = $('#rotW');
  const list = ['bicara', 'bertanya', 'mencoba', 'tampil', 'bermimpi'];
  let i = 0;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  setInterval(() => {
    w.classList.add('out');
    setTimeout(() => {
      i = (i + 1) % list.length;
      w.textContent = list[i];
      w.classList.remove('out');
    }, 300);
  }, 2800);
})();

/* gelembung kata di hero: klik untuk mendengar */
document.querySelectorAll('.sbub').forEach((b) => {
  b.addEventListener('click', () => {
    say(b.dataset.say);
    b.classList.remove('boing');
    void b.offsetWidth;
    b.classList.add('boing');
    setTimeout(() => b.classList.remove('boing'), 650);
  });
});

/* ================= V3 ================= */

/* ikon kecil di atas judul: klik untuk mendengar */
document.querySelectorAll('.ic').forEach((b) => {
  b.addEventListener('click', () => say(b.dataset.say));
});

/* tautan WhatsApp aktif otomatis setelah nomor resmi diisi di WA_PHONE */
(function () {
  if (WA_PHONE.includes('X')) return;
  const url = `https://wa.me/${WA_PHONE}?text=` + encodeURIComponent('Halo Talenta Galaxy, saya ingin bertanya tentang program belajar.');
  ['#waFloat', '#waCta'].forEach((s) => {
    const a = $(s);
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
  });
})();

/* ================= NAVBAR ================= */

/* menu yang sedang dilihat ikut menyala */
(function () {
  const links = [...document.querySelectorAll('#nav a')];
  const map = links.map((a) => ({ a, s: document.querySelector(a.getAttribute('href')) })).filter((m) => m.s);
  const rocket = $('.pbar-r');
  function spy() {
    const y = scrollY + innerHeight * 0.35;
    let cur = null;
    map.forEach((m) => { if (m.s.offsetTop <= y) cur = m; });
    map.forEach((m) => m.a.classList.toggle('on', m === cur));
    rocket.classList.toggle('show', scrollY > 30);
  }
  addEventListener('scroll', spy, { passive: true });
  spy();
})();
