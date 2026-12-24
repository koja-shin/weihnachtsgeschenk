'use strict';
const gift = document.getElementById('gift');
const message = document.getElementById('message');
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
let opened = false;
// Nur der angeforderte Datensatz wird geladen. Es gibt keine Empfängerliste.
gift.disabled = true;
const status = document.getElementById('status');
async function loadGift() {
  const code = new URLSearchParams(location.search).get('gift');
  try {
    if (!code || !/^[a-f0-9]{32}$/.test(code)) throw new Error('invalid');
    const response = await fetch('gifts/' + code + '.json', {cache: 'no-store'});
    if (!response.ok) throw new Error('missing');
    const data = await response.json();
    if (typeof data.name !== 'string' || typeof data.message !== 'string') throw new Error('invalid');
    document.getElementById('subtitle').textContent = 'Für dich, ' + data.name + ' – unter dem Weihnachtsbaum wartet etwas Besonderes.';
    document.getElementById('personal-message').textContent = data.message;
    const link = document.getElementById('download');
    link.href = 'assets/' + code + '.mp3';
    link.download = 'Weihnachtsgeschenk.mp3';
    gift.disabled = false;
  } catch (error) {
    status.hidden = false;
    status.textContent = 'Dieses Geschenk wurde nicht gefunden. Bitte prüfe deinen persönlichen Link.';
    document.querySelector('.stage').hidden = true;
    document.getElementById('hint').hidden = true;
  }
}
loadGift();
gift.addEventListener('click', () => {
  if (opened) return;
  opened = true;
  gift.classList.add('open');
  gift.disabled = true;
  document.getElementById('hint').hidden = true;
  if (!reduced.matches) {
    const stage = document.querySelector('.stage');
    for (let i = 0; i < 36; i++) {
      const spark = document.createElement('span');
      spark.className = 'spark';
      const angle = Math.random() * Math.PI * 2;
      const distance = 55 + Math.random() * 145;
      spark.style.setProperty('--dx', Math.cos(angle) * distance + 'px');
      spark.style.setProperty('--dy', (Math.sin(angle) * distance - 70) + 'px');
      spark.style.animationDelay = Math.random() * .15 + 's';
      spark.addEventListener('animationend', () => spark.remove(), {once:true});
      stage.appendChild(spark);
    }
  }
  window.setTimeout(() => {
    message.hidden = false;
    message.classList.add('show');
    document.getElementById('message-title').focus({preventScroll:true});
    message.scrollIntoView({behavior:reduced.matches ? 'auto' : 'smooth', block:'nearest'});
  }, reduced.matches ? 0 : 650);
});
// Leichter Canvas-Schnee; pausiert in inaktiven Tabs und bei reduzierter Bewegung.
const canvas = document.getElementById('snow');
const ctx = canvas.getContext('2d');
let flakes = [], width = 0, height = 0, frame = 0, last = 0;
function resize() {
  width = window.innerWidth; height = window.innerHeight;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * dpr; canvas.height = height * dpr;
  if (ctx) ctx.setTransform(dpr,0,0,dpr,0,0);
  flakes = Array.from({length:Math.min(110,Math.floor(width * height / 11000))}, () => ({x:Math.random()*width,y:Math.random()*height,r:Math.random()*1.8+.5,s:Math.random()*20+10,phase:Math.random()*6.28}));
}
function draw(t) {
  if (!ctx || reduced.matches || document.hidden) { frame = 0; return; }
  const dt = last ? Math.min((t-last)/1000,.05) : 0; last = t;
  ctx.clearRect(0,0,width,height);
  for (const f of flakes) {
    f.y += f.s*dt; f.x += Math.sin(t/1800+f.phase)*8*dt;
    if (f.y > height+4) { f.y = -4; f.x = Math.random()*width; }
    if (f.x < -5) f.x = width+4; if (f.x > width+5) f.x = -4;
    ctx.beginPath(); ctx.arc(f.x,f.y,f.r,0,Math.PI*2); ctx.fillStyle = 'rgba(255,249,232,.72)'; ctx.fill();
  }
  frame = requestAnimationFrame(draw);
}
function updateMotion() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0; last = 0;
  if (ctx) ctx.clearRect(0,0,width,height);
  if (!reduced.matches && !document.hidden && ctx) frame = requestAnimationFrame(draw);
}
resize(); updateMotion();
window.addEventListener('resize', resize);
document.addEventListener('visibilitychange', updateMotion);
if (reduced.addEventListener) reduced.addEventListener('change', updateMotion);
