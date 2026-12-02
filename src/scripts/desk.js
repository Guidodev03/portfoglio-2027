{
const desk = document.getElementById('desk');
// Le icone sono già nell'HTML (Desktop.astro): qui le posizioniamo e le rendiamo trascinabili.
const ICONS = [...desk.querySelectorAll('.ic')].map(el => ({ el, id: el.dataset.icon, x: +el.dataset.x, y: +el.dataset.y }));
const CLOSE = desk.dataset.close, LOCALE = desk.dataset.clock;
let z = 100, sel = null;
const phone = () => innerWidth < 700;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// --- Icone sul desktop ---
ICONS.forEach((ic, i) => {
  const b = ic.el; place(ic, i); b.classList.add('on');
  let sx, sy, ox, oy, moved = false;
  b.addEventListener('pointerdown', e => { select(b); sx = e.clientX; sy = e.clientY; ox = b.offsetLeft; oy = b.offsetTop; moved = false; b.setPointerCapture(e.pointerId); b.style.zIndex = ++z; });
  b.addEventListener('pointermove', e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) > 4) moved = true; if (moved) { b.style.left = clamp(ox + dx, 0, innerWidth - 118) + 'px'; b.style.top = clamp(oy + dy, 34, innerHeight - 160) + 'px'; ic.moved = true; } });
  b.addEventListener('pointerup', () => { sx = null; if (!moved) openWin(ic.id); });
  b.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openWin(ic.id); } });
});
function place(ic, i) {
  if (ic.moved) return;
  if (phone()) { const col = i % 3, row = Math.floor(i / 3), w = (innerWidth - 16) / 3; ic.el.style.left = (8 + col * w + (w - 118) / 2) + 'px'; ic.el.style.top = (innerHeight * .44 + row * 100) + 'px'; }
  else { ic.el.style.left = Math.round(ic.x * (innerWidth - 118)) + 'px'; ic.el.style.top = Math.round(40 + ic.y * (innerHeight - 220)) + 'px'; }
}
addEventListener('resize', () => ICONS.forEach(place));
function select(b) { if (sel) sel.classList.remove('sel'); sel = b; if (b) b.classList.add('sel'); }
desk.addEventListener('pointerdown', e => { if (e.target === desk || e.target.id === 'photo' || e.target.classList.contains('name')) select(null); });

// --- Finestre: il contenuto viene dagli <article> in <main>, indicizzabili dai motori di ricerca ---
const wins = {};
function bindOpeners(root) {
  root.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openWin(b.dataset.open); }));
}
function openWin(id) {
  if (wins[id]) { wins[id].style.zIndex = ++z; wins[id].querySelector('.x').focus(); return; }
  const src = document.getElementById(id);
  if (!src || src.tagName !== 'ARTICLE') return;
  const title = src.dataset.title;
  const w = document.createElement('section'); w.className = 'win'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', title);
  w.innerHTML = `<header><button class="x" type="button" aria-label="${CLOSE}"></button><i class="d"></i><i class="d"></i><b></b></header><div class="bd doc"></div>`;
  w.querySelector('header b').textContent = title;
  const bd = w.querySelector('.bd');
  src.childNodes.forEach(n => bd.appendChild(n.cloneNode(true)));
  desk.appendChild(w); wins[id] = w; w.style.zIndex = ++z;
  const n = Object.keys(wins).length - 1, W = w.offsetWidth, H = w.offsetHeight;
  w.style.left = clamp((innerWidth - W) / 2 + n * 28, 8, innerWidth - W - 8) + 'px';
  w.style.top = clamp((innerHeight - H) / 2 - 20 + n * 24, 38, Math.max(38, innerHeight - H - 90)) + 'px';
  w.addEventListener('pointerdown', () => { w.style.zIndex = ++z; });
  w.querySelector('.x').addEventListener('click', () => { w.remove(); delete wins[id]; });
  bindOpeners(bd);
  const hd = w.querySelector('header'); let sx, sy, ox, oy;
  hd.addEventListener('pointerdown', e => { if (phone() || e.target.classList.contains('x')) return; sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop; hd.setPointerCapture(e.pointerId); });
  hd.addEventListener('pointermove', e => { if (sx == null) return; w.style.left = clamp(ox + e.clientX - sx, -W + 120, innerWidth - 120) + 'px'; w.style.top = clamp(oy + e.clientY - sy, 32, innerHeight - 60) + 'px'; });
  hd.addEventListener('pointerup', () => { sx = null; });
  w.querySelector('.x').focus();
}
bindOpeners(document.querySelector('.bar'));
bindOpeners(document.querySelector('.dock'));
addEventListener('keydown', e => { if (e.key === 'Escape') { const top = Object.entries(wins).sort((a, b) => b[1].style.zIndex - a[1].style.zIndex)[0]; if (top) { top[1].remove(); delete wins[top[0]]; } } });
// Link diretti: /#agente apre la finestra dell'agente
addEventListener('hashchange', () => openWin(location.hash.slice(1)));

// --- Foto propria: trascinata o scelta, resta solo in questo browser ---
const photo = document.getElementById('photo'), pin = document.getElementById('ph-in');
function setPhoto(file) { if (!file || !file.type.startsWith('image/')) return; const r = new FileReader(); r.onload = () => { photo.style.backgroundImage = `url("${r.result}")`; photo.classList.add('on'); }; r.readAsDataURL(file); }
document.getElementById('ph-btn').addEventListener('click', () => pin.click());
pin.addEventListener('change', () => setPhoto(pin.files[0]));
desk.addEventListener('dragover', e => e.preventDefault());
desk.addEventListener('drop', e => { e.preventDefault(); setPhoto(e.dataTransfer.files[0]); });

// --- Lingua: ricorda la scelta e mantiene la finestra aperta (#agente) ---
document.querySelectorAll('[data-lang]').forEach(a => a.addEventListener('click', () => {
  localStorage.setItem('lang', a.dataset.lang);
  a.href = `/${a.dataset.lang}/` + location.hash;
}));

// --- Orologio ---
const ck = document.getElementById('clock');
const tick = () => { ck.textContent = new Date().toLocaleTimeString(LOCALE, { hour: '2-digit', minute: '2-digit' }); };
tick(); setInterval(tick, 20000);

// --- Finestra iniziale ---
const start = location.hash.slice(1);
if (start) openWin(start);
else if (!phone()) setTimeout(() => openWin('about'), 500);
}
