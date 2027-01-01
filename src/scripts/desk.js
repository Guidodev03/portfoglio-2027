{
const desk = document.getElementById('desk');
// Le icone sono già nell'HTML (Desktop.astro): qui le posizioniamo e le rendiamo trascinabili.
const ICONS = [...desk.querySelectorAll('.ic')].map(el => ({ el, id: el.dataset.icon, x: +el.dataset.x, y: +el.dataset.y }));
const CLOSE = desk.dataset.close, LOCALE = desk.dataset.clock;
let z = 100;
const sel = new Set();
const phone = () => innerWidth < 700;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// --- Icone sul desktop ---
ICONS.forEach((ic, i) => {
  const b = ic.el; place(ic, i); b.classList.add('on');
  let sx, sy, ox, oy, moved = false;
  b.addEventListener('pointerdown', e => { select(b); sx = e.clientX; sy = e.clientY; ox = b.offsetLeft; oy = b.offsetTop; moved = false; b.setPointerCapture(e.pointerId); b.style.zIndex = ++z; });
  b.addEventListener('pointermove', e => { if (sx == null) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) > 4) moved = true; if (moved) { b.style.left = clamp(ox + dx, 0, innerWidth - 118) + 'px'; b.style.top = clamp(oy + dy, 34, innerHeight - 160) + 'px'; ic.moved = true; } });
  b.addEventListener('pointerup', () => { sx = null; });
  b.addEventListener('pointercancel', () => { sx = null; });
  // "click" arriva da mouse, tocco, tastiera e lettori di schermo (questi ultimi con detail 0). Dopo un trascinamento non apre.
  b.addEventListener('click', e => { if (!moved || e.detail === 0) openWin(ic.id); });
});
function place(ic, i) {
  if (ic.moved) return;
  if (phone()) { const col = i % 3, row = Math.floor(i / 3), w = (innerWidth - 16) / 3; ic.el.style.left = (8 + col * w + (w - 118) / 2) + 'px'; ic.el.style.top = (innerHeight * .44 + row * 100) + 'px'; }
  else {
    ic.el.style.left = Math.round(ic.x * (innerWidth - 118)) + 'px'; ic.el.style.top = Math.round(40 + ic.y * (innerHeight - 220)) + 'px';
    // Se l'icona finisce sotto il post-it, la spostiamo appena sotto
    const pi = desk.querySelector('.postit');
    if (pi) { const p = pi.getBoundingClientRect(), r = ic.el.getBoundingClientRect(); if (r.right > p.left && r.left < p.right && r.bottom > p.top && r.top < p.bottom) ic.el.style.top = Math.round(p.bottom + 16) + 'px'; }
  }
}
addEventListener('resize', () => ICONS.forEach(place));
function select(b, add) { if (!add) { sel.forEach(x => x.classList.remove('sel')); sel.clear(); } if (b) { sel.add(b); b.classList.add('sel'); } }
// Rettangolo di selezione: trascinando il mouse sullo sfondo, come su un desktop vero
let mq = null;
desk.addEventListener('pointerdown', e => {
  if (e.target !== desk && !e.target.classList.contains('name')) return;
  select(null);
  if (e.pointerType !== 'mouse' || e.button !== 0) return;
  mq = { x: e.clientX, y: e.clientY, el: document.createElement('div') };
  mq.el.className = 'marquee'; desk.appendChild(mq.el);
  desk.setPointerCapture(e.pointerId);
});
desk.addEventListener('pointermove', e => {
  if (!mq) return;
  const l = Math.min(mq.x, e.clientX), t = Math.min(mq.y, e.clientY), r = Math.max(mq.x, e.clientX), b = Math.max(mq.y, e.clientY);
  Object.assign(mq.el.style, { left: l + 'px', top: t + 'px', width: r - l + 'px', height: b - t + 'px' });
  ICONS.forEach(ic => { const q = ic.el.getBoundingClientRect(), hit = q.right > l && q.left < r && q.bottom > t && q.top < b; ic.el.classList.toggle('sel', hit); hit ? sel.add(ic.el) : sel.delete(ic.el); });
});
const endMq = () => { if (mq) { mq.el.remove(); mq = null; } };
desk.addEventListener('pointerup', endMq); desk.addEventListener('pointercancel', endMq);

// --- Finestre: il contenuto viene dagli <article> in <main>, indicizzabili dai motori di ricerca ---
const wins = {}, openers = {};
const topWin = () => Object.keys(wins).sort((a, b) => wins[b].style.zIndex - wins[a].style.zIndex)[0];
function bindOpeners(root) {
  root.querySelectorAll('[data-open]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); openWin(b.dataset.open); }));
  root.querySelectorAll('[data-show="projects"]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); showProjects(); }));
}
// Chiudendo una finestra il focus torna a chi l'ha aperta; se non c'è più, alla finestra in primo piano o all'icona
function closeWin(id) {
  const w = wins[id]; if (!w) return;
  const hadFocus = w.contains(document.activeElement);
  w.remove(); delete wins[id];
  const from = openers[id]; delete openers[id];
  if (!hadFocus) return;
  const next = from?.isConnected ? from : wins[topWin()]?.querySelector('.x') || ICONS.find(ic => ic.id === id)?.el || ICONS[0].el;
  next.focus();
}
// "Progetti": chiude le finestre e indica sul desktop le icone dei progetti, senza aprirne uno a caso
let hlT;
function showProjects() {
  Object.keys(wins).forEach(closeWin);
  const pr = ICONS.filter(ic => ic.el.hasAttribute('data-project'));
  pr.forEach(ic => { ic.el.classList.remove('hl'); void ic.el.offsetWidth; ic.el.classList.add('hl'); });
  if (pr[0]) pr[0].el.focus();
  clearTimeout(hlT); hlT = setTimeout(() => pr.forEach(ic => ic.el.classList.remove('hl')), 3000);
}
function openWin(id, focus = true) {
  if (wins[id]) { wins[id].style.zIndex = ++z; wins[id].querySelector('.x').focus(); return; }
  const src = document.getElementById(id);
  if (!src || src.tagName !== 'ARTICLE') return;
  const from = document.activeElement;
  if (from && from !== document.body) openers[id] = from;
  const title = src.dataset.title;
  const w = document.createElement('section'); w.className = 'win'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', title);
  w.innerHTML = `<div class="hd"><button class="x" type="button" aria-label="${CLOSE}"></button><i class="d"></i><i class="d"></i><b></b></div><div class="bd doc"></div>`;
  w.querySelector('.hd b').textContent = title;
  const bd = w.querySelector('.bd');
  src.childNodes.forEach(n => bd.appendChild(n.cloneNode(true)));
  // Il PDF si carica solo quando apri la finestra (su telefono restano i link: i PDF incorporati lì funzionano male)
  const pdf = bd.querySelector('.pdf[data-src]');
  if (pdf && !phone()) { w.classList.add('wide'); const f = document.createElement('iframe'); f.src = pdf.dataset.src + '#view=FitH'; f.title = title; pdf.appendChild(f); }
  desk.appendChild(w); wins[id] = w; w.style.zIndex = ++z;
  const n = Object.keys(wins).length - 1, W = w.offsetWidth, H = w.offsetHeight;
  w.style.left = clamp((innerWidth - W) / 2 + n * 28, 8, innerWidth - W - 8) + 'px';
  w.style.top = clamp((innerHeight - H) / 2 - 20 + n * 24, 38, Math.max(38, innerHeight - H - 110)) + 'px';
  w.addEventListener('pointerdown', () => { w.style.zIndex = ++z; });
  w.querySelector('.x').addEventListener('click', () => closeWin(id));
  bd.querySelectorAll('[data-close]').forEach(b => b.addEventListener('click', () => closeWin(id)));
  bindOpeners(bd);
  const hd = w.querySelector('.hd'); let sx, sy, ox, oy;
  hd.addEventListener('pointerdown', e => { if (phone() || e.target.classList.contains('x')) return; sx = e.clientX; sy = e.clientY; ox = w.offsetLeft; oy = w.offsetTop; hd.setPointerCapture(e.pointerId); });
  hd.addEventListener('pointermove', e => { if (sx == null) return; w.style.left = clamp(ox + e.clientX - sx, -W + 120, innerWidth - 120) + 'px'; w.style.top = clamp(oy + e.clientY - sy, 32, innerHeight - 60) + 'px'; });
  hd.addEventListener('pointerup', () => { sx = null; });
  if (focus) w.querySelector('.x').focus();
}
bindOpeners(document.querySelector('.bar'));
bindOpeners(document.querySelector('.dock'));
const postit = desk.querySelector('.postit');
if (postit) postit.addEventListener('click', () => openWin(postit.dataset.open));
addEventListener('keydown', e => { if (e.key === 'Escape') closeWin(topWin()); });
// Link diretti: /#agente apre la finestra dell'agente
addEventListener('hashchange', () => openWin(location.hash.slice(1)));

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
// Si apre da sola, quindi non ruba il focus né copre una finestra già aperta
else if (!phone()) setTimeout(() => { if (!Object.keys(wins).length) openWin('about', false); }, 2500);
}
