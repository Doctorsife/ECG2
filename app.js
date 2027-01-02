/* ECG Study. Plain JavaScript, no build step; runs over HTTP and from a file. */
(function () {
'use strict';
const D = window.ECG_DATA, L = window.ECG_LITFL, wave = window.ECG_WAVE, EX = window.ECG_EXPLAIN || {}, {Sim, R: RH} = window.ECG_SIM, KEY = 'ecgstudy.v2';
const IMG = window.ECG_IMG || 'images/', LIT = window.ECG_LIT || 'litfl/', CASES = 'LITFL cases';
/* The books' questions and the LITFL cases play as one set. A case has `n`, its LITFL number. */
D.questions.forEach(q => { q.topics = q.topics.map(t => t === 'Hypertrophy' ? 'Hypertrophy and heart muscle' : t); });
L.cases.forEach(c => { c.test = CASES; c.src = 'litfl'; c.claim = c.im.length === 1 && /^What is (the|this)( most likely)? (diagnosis|rhythm)\?$/.test(c.stem); });
L.dx.forEach(d => { d.t = d.t.replace(/type (I+)/g, 'type\u00a0$1'); });
const QS = [...D.questions, ...L.cases], byQ = Object.fromEntries(QS.map(q => [q.qid, q])), byE = Object.fromEntries(D.ecgs.map(e => [e.ecg_id, e])), byD = Object.fromEntries(L.dx.map(d => [d.id, d]));
const BOOKT = [...new Set(D.questions.map(q => q.test))].sort(), TESTS = [...BOOKT, CASES], TOPICS = [...new Set(QS.flatMap(q => q.topics))].sort();
const K2D = {}; L.dx.forEach(d => d.kb.forEach(k => (K2D[k] = K2D[k] || []).push(d.id)));
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- saved state: the key and fields from earlier versions still load ---------- */
const blank = () => ({attempts: [], notes: {}, marks: [], seen: {}, cards: {}, streak: 0, best: 0, last: null, look: 'light', sound: false, swipes: 0, sprint: 0, path: {}, lab: 0, round: null, dx: {}, today: null});
let S = blank();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- helpers ---------- */
const nb = x => typeof x === 'string' ? x.replace(/(\d)–(?=V?\d)/g, '$1\u2060–\u2060') : x; /* keeps ranges such as V2–3 on one line */
function h(tag, a, ...kids) {
  const n = document.createElement(tag);
  for (const k in a || {}) { const v = a[k]; if (v == null || v === false) continue;
    if (k === 'cls') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v); }
  n.append(...kids.flat().filter(x => x != null && x !== false).map(nb)); return n;
}
const SV = 'http://www.w3.org/2000/svg';
function svg(markup, vb, cls) { const s = document.createElementNS(SV, 'svg'); s.setAttribute('viewBox', vb); if (cls) s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); s.innerHTML = markup; return s; }
const IC = {home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>', play: '<path d="M7 4l13 8-13 8z"/>', lab: '<path d="M2 12h5l3-8 4 16 3-8h5"/>', learn: '<path d="M4 4h7v16H4zM13 4h7v16h-7z"/>', me: '<path d="M5 21v-8M12 21V4M19 21V9"/>',
  swipe: '<path d="M7 8L3 12l4 4M17 8l4 4-4 4M3 12h18"/>', clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', again: '<path d="M4 12a8 8 0 108-8H6M9 1L6 4l3 3"/>', card: '<path d="M3 7h13v13H3zM7 3h14v13"/>',
  cases: '<circle cx="12" cy="7.500" r="4"/><path d="M4 21c0-4.600 3.400-7 8-7s8 2.400 8 7"/>', alike: '<circle cx="9" cy="12" r="6"/><circle cx="15" cy="12" r="6"/>', steps: '<path d="M10 6h11M10 12h11M10 18h11M3 6l1.500 1.500L7 4.500M3 12l1.500 1.500L7 10.500M3 18l1.500 1.500L7 16.500"/>', photo: '<path d="M3 4h18v16H3zM3 13h4l2-5 3 9 2-4h7"/>', find: '<circle cx="10.500" cy="10.500" r="6.500"/><path d="M15.500 15.500L21 21"/>',
  atlas: '<path d="M12 6.500C10 4.700 7 4 3 4v14.500c4 0 7 .7 9 2.500 2-1.800 5-2.500 9-2.500V4c-4 0-7 .7-9 2.500zM12 6.500V21"/>'};
IC.settings = '<path d="M10.3 5.1L10.6 2.5L13.4 2.5L13.7 5.1L15.7 5.9L17.7 4.3L19.7 6.3L18.1 8.3L18.9 10.3L21.5 10.6L21.5 13.4L18.9 13.7L18.1 15.7L19.7 17.7L17.7 19.7L15.7 18.1L13.7 18.9L13.4 21.5L10.6 21.5L10.3 18.9L8.3 18.1L6.3 19.7L4.3 17.7L5.9 15.7L5.1 13.7L2.5 13.4L2.5 10.6L5.1 10.3L5.9 8.3L4.3 6.3L6.3 4.3L8.3 5.9z"/><circle cx="12" cy="12" r="3.200"/>';
const ic = k => svg(IC[k], '0 0 24 24');
const shuf = a => { a = a.slice(); for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
/* His wish: no book is named anywhere on the site. Tracings are called by their number here. */
const tn = id => 'Tracing ' + (D.ecgs.findIndex(e => e.ecg_id === id) + 1);
const nm = q => q.n ? 'Case ' + q.n : 'Question ' + q.qid.slice(5), from = q => q.n ? 'LITFL ECG Library, case ' + q.n : '';
const btn = (t, f, c) => h('button', {cls: 'btn ' + (c || ''), type: 'button', onclick: f}, t);
const day = t => { const d = new Date(t); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); };
const state = () => { const m = {}; S.attempts.forEach(a => { if (a.correct != null) m[a.qid] = a.correct; }); return m; };
const right = () => S.attempts.filter(a => a.correct).length;
const xp = () => right() * 10 + S.swipes * 4 + S.lab * 4;
const level = () => { const x = xp(); let l = 1, need = 60, base = 0; while (x >= base + need) { base += need; l++; need += 40; } return {l, p: (x - base) / need, left: need - (x - base)}; };
function days() { const set = new Set(S.attempts.map(a => day(a.t))); let n = 0, d = new Date(); if (!set.has(day(d))) d.setDate(d.getDate() - 1); while (set.has(day(d))) { n++; d.setDate(d.getDate() - 1); } return {n, set}; }
let tT; function toast(msg, act, f) { const t = document.getElementById('toast'); t.replaceChildren(h('span', {}, msg), act ? h('button', {type: 'button', onclick: () => { t.className = ''; f(); }}, act) : ''); t.className = 'on'; clearTimeout(tT); tT = setTimeout(() => t.className = '', act ? 8000 : 2600); }
const dlg = document.getElementById('dlg');
function ask(title, body, yes, f, no) { dlg.className = ''; dlg.replaceChildren(h('h3', {}, title), h('p', {cls: 'mut'}, body), h('div', {cls: 'row'}, btn(yes, () => { dlg.close(); f(); }, 'red'), btn(no || 'Keep it', () => dlg.close(), 'q'))); dlg.showModal(); }

/* ---------- sound and particles ---------- */
let AC; function beep(f, d, at, vol) { if (!S.sound) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); AC.resume(); const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime + (at || 0); o.frequency.value = f; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol || .12, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(AC.destination); o.start(t); o.stop(t + d + .02); } catch (e) {} }
const buzz = p => { try { navigator.vibrate && navigator.vibrate(p); } catch (e) {} };
const fx = document.getElementById('fx'); let parts = [], fxOn = false;
function burst(x, y, n, pow) {
  if (still) return; const cs = getComputedStyle(document.documentElement), col = ['--blue', '--ok', '--no', '--grid2'].map(c => cs.getPropertyValue(c).trim());
  for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, v = pow * (.35 + Math.random()); parts.push({x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - pow * .7, r: 4 + Math.random() * 5, s: Math.random() * 6, c: col[i % 4], h: i % 3 === 0, l: 1}); }
  if (!fxOn) { fxOn = true; fx.width = innerWidth; fx.height = innerHeight; let last = 0; const g = fx.getContext('2d');
    const run = ts => { const dt = Math.min(.04, (ts - (last || ts)) / 1000); last = ts; g.clearRect(0, 0, fx.width, fx.height);
      parts = parts.filter(p => (p.l -= dt * .8) > 0 && p.y < fx.height + 20);
      parts.forEach(p => { p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.s += dt * 6; g.save(); g.globalAlpha = Math.min(1, p.l * 2); g.translate(p.x, p.y); g.rotate(p.s); g.fillStyle = p.c; if (p.h) { g.beginPath(); g.arc(0, 0, p.r * .7, 0, 7); g.fill(); } else g.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * .6); g.restore(); });
      if (parts.length) requestAnimationFrame(run); else { fxOn = false; g.clearRect(0, 0, fx.width, fx.height); } }; requestAnimationFrame(run); }
}
let combo = 0;
function vital() { const b = Math.min(150, 64 + combo * 8); document.getElementById('bpm').textContent = b; document.documentElement.style.setProperty('--rr', (60 / b).toFixed(2) + 's'); }

/* ---------- navigation ---------- */
const view = document.getElementById('view'), NAV = [['home', 'Home'], ['play', 'Play'], ['cases', 'Cases'], ['atlas', 'Atlas'], ['learn', 'Learn'], ['me', 'Progress']];
const PARENT = {lab: 'learn', lessons: 'learn', compare: 'learn', pathway: 'learn', cards: 'learn', search: 'learn', library: 'learn', credits: 'settings'};
const R = {}; let off = null, here = null; const spot = {};
/* Every page has a #name, so the phone's Back button works and returns to the same place on the page. */
const slug = (tab, arg) => !arg ? tab : tab + '-' + (tab === 'library' ? D.ecgs.findIndex(e => e.ecg_id === arg) : arg);
function at(name, swap) { /* swap: take the place of the current history entry instead of adding one */
  if (here != null) spot[here] = scrollY; here = name; if (location.hash.slice(1) === name) return;
  if (swap) try { history.replaceState(null, '', location.href.split('#')[0] + '#' + name); return; } catch (e) {}
  location.hash = name; }
function go(tab, arg, keep, swap) {
  const name = slug(tab, tab === 'pathway' ? '' : arg); at(name, swap);
  if (off) { off(); off = null; } document.body.classList.remove('focus'); if (dlg.open) dlg.close();
  document.querySelectorAll('#nav button, #set').forEach(b => b.setAttribute('aria-current', b.dataset.t === (PARENT[tab] || tab)));
  view.replaceChildren(); view.classList.remove('in'); view.classList.toggle('roomy', tab !== 'home' && (tab !== 'atlas' || !!byD[arg])); R[tab](view, arg); levelChip(); void view.offsetWidth; view.classList.add('in'); scrollTo(0, keep ? spot[name] || 0 : 0);
}
let kept = null; /* the question on screen, so Back from an atlas page returns to it */
function open(name) {
  const i = name.indexOf('-'), t = i < 0 ? name : name.slice(0, i), a = i < 0 ? '' : name.slice(i + 1);
  if (t === 'round' && kept) { at('round'); if (off) { off(); off = null; } if (dlg.open) dlg.close(); document.body.classList.add('focus'); view.classList.remove('in'); view.classList.add('roomy'); view.replaceChildren(kept); scrollTo(0, spot.round || 0); }
  else if (t === 'round' && S.round) resume(); else if (t === 'swipe') swipe(); else if (t === 'sprint') sprint();
  else if (R[t]) go(t, t === 'library' && a ? (D.ecgs[a] || {}).ecg_id : a, true, name === 'home'); else go('home', '', false, true);
}
addEventListener('hashchange', () => { const n = location.hash.slice(1) || 'home'; if (n !== here) open(n); });
NAV.forEach(([k, t]) => document.getElementById('nav').append(h('button', {type: 'button', 'data-t': k, onclick: () => go(k)}, ic(k), t)));
document.getElementById('brand').onclick = () => go('home'); document.getElementById('lv').onclick = () => go('me');
document.getElementById('set').append(ic('settings')); document.getElementById('set').onclick = () => go('settings');
function levelChip() { const x = level(), c = document.getElementById('lv'); c.textContent = x.l; c.style.setProperty('--p', Math.round(x.p * 100) + '%'); c.setAttribute('aria-label', 'Level ' + x.l + '. Open your progress'); }
const back = (t, to, arg) => h('button', {cls: 'link', type: 'button', onclick: () => go(to, arg)}, '← ' + t);

function ring(p, label, r) { const c = 2 * Math.PI * 40, s = svg('<circle cx="50" cy="50" r="40"/><circle class="v" cx="50" cy="50" r="40"/><text x="50" y="50"></text>', '0 0 100 100', 'ring'), v = s.querySelector('.v'); s.querySelector('text').textContent = label; v.style.strokeDasharray = c; v.style.strokeDashoffset = c; if (r) v.style.stroke = r; requestAnimationFrame(() => requestAnimationFrame(() => v.style.strokeDashoffset = c * (1 - Math.max(.001, p)))); return s; }
function monitor(sim, hint, onE) { const tag = h('div', {cls: 'tag'}, RH[sim.kind].n), cv = h('canvas', {role: 'img', 'aria-label': 'Live drawn rhythm strip'}), box = h('div', {cls: 'mon'}, cv, tag, hint && h('div', {cls: 'hint'}, hint)); requestAnimationFrame(() => sim.mount(cv, e => { if (e.k === 'QRS' || e.k === 'V') beep(e.k === 'V' ? 520 : 880, .07, 0, .05); onE && onE(e); }, still)); return {box, cv, tag}; }

const big = (k, t, s, f) => h('button', {type: 'button', onclick: f}, ic(k), h('b', {}, t), h('span', {}, s));

/* ================= HOME ================= */
R.home = v => {
  const sim = new Sim(), st = state(), wrong = Object.values(st).filter(x => !x).length, lv = level(), ds = days(), today = S.attempts.filter(a => day(a.t) === day(Date.now())).length;
  const m = monitor(sim, 'Tap the strip'); let tapT;
  m.cv.onclick = () => { sim.ectopic(); buzz(15); m.tag.textContent = 'You added a premature ventricular beat'; clearTimeout(tapT); tapT = setTimeout(() => m.tag.textContent = RH.sinus.n, 3800); if (still) { sim.tick(.8); sim.redraw(); } };
  v.append(h('div', {cls: 'hero'}, h('div', {}, h('h1', {}, today ? 'Good rhythm. Keep it going.' : 'Read one tracing today.'), h('p', {cls: 'lede', style: 'margin-bottom:0'}, QS.length + ' questions, ' + L.dx.length + ' diagnoses, and ' + (D.ecgs.length + Object.keys(L.img).length).toLocaleString('en') + ' tracings and pictures.')), m.box));
  v.append(h('div', {cls: 'go'},
    S.round ? big('play', 'Continue your round', 'Question ' + (S.round.i + 1) + ' of ' + S.round.ids.length, () => resume()) : big('play', 'Play 10 questions', 'New ones first, then the ones you missed', () => round(pick({n: 10}))),
    big('cases', 'Cases', L.cases.length + ' patients, one tracing each', () => go('cases')), big('atlas', 'Atlas', L.dx.length + ' diagnoses, what gives each away', () => go('atlas')),
    big('swipe', 'Swipe', 'Right if the finding is there, left if not', swipe), big('clock', '90-second sprint', S.sprint ? 'Your best: ' + S.sprint : 'How many can you read?', sprint),
    big('lab', 'Name the rhythm', 'A moving strip, four choices', () => go('lab', 'guess')), big('card', 'Flashcards', 'Flip, then grade yourself', () => go('cards'))));
  v.append(patient(st));
  v.append(h('section', {cls: 'gap'}, h('div', {cls: 'split'}, h('h2', {}, 'The atlas'), h('button', {cls: 'link', type: 'button', onclick: () => go('atlas')}, 'See all ' + L.dx.length)), h('p', {cls: 'lede'}, 'Each drawing shows the part to look for in blue.'),
    h('div', {cls: 'shelf'}, L.groups.map(g => { const l = L.dx.filter(d => d.g === g.k), c = byD[COVER[g.k]] || l[0]; return h('button', {cls: 'plate', type: 'button', onclick: () => go('atlas', g.k)}, sketch(c.id), h('b', {}, g.t), h('span', {}, l.length + (l.length === 1 ? ' page' : ' pages'))); }))));
  const wk = h('div', {cls: 'week', 'aria-label': 'Days you practised in the last week'}); for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); wk.append(h('i', {cls: (ds.set.has(day(d)) ? 'on ' : '') + (i ? '' : 'now')}, 'SMTWTFS'[d.getDay()])); }
  v.append(h('div', {cls: 'level gap'}, ring(lv.p, 'L' + lv.l), h('div', {}, h('h3', {}, ds.n > 1 ? ds.n + ' days in a row' : 'Level ' + lv.l), h('p', {cls: 'mut sm'}, lv.left + ' points to level ' + (lv.l + 1) + '. ' + today + ' answered today.'), wk)),
    h('div', {cls: 'row'}, wrong ? btn('Fix ' + wrong + (wrong === 1 ? ' miss' : ' misses'), () => round(pick({n: 10, only: 'wrong'}))) : null, btn('See your progress', () => go('me'), 'q')));
};
const COVER = {I: 'd112', N: 'd94', B: 'd7', T: 'd39', V: 'd117', R: 'd97', W: 'd44', H: 'd85', S: 'd50', E: 'd66', O: 'd32', P: 'd30', A: 'd12', L: 'd77'};
/* One LITFL patient a day, the same one until midnight, and never the one from the day before. Patients already answered on an earlier day are passed over. */
const dayNo = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
function ofDay() {
  const d = dayNo(), n = L.cases.length, was = S.today; if (was && was.d === d && byQ[was.q]) return byQ[was.q];
  const t = day(Date.now()), old = new Set(S.attempts.filter(a => day(a.t) !== t).map(a => a.qid)), row = L.cases.map((_, k) => L.cases[(d + k) * 53 % n]).filter(c => !was || c.qid !== was.q), c = row.find(c => !old.has(c.qid)) || row[0];
  S.today = {d, q: c.qid}; save(); return c;
}
function untilNext() { /* the time to midnight. At midnight Home is drawn again with the new patient. */
  const d = dayNo(), p = h('p', {cls: 'next'}), set = () => { const m = new Date(); m.setHours(24, 0, 0, 0); const k = Math.max(1, Math.ceil((m - Date.now()) / 6e4)), a = Math.floor(k / 60), b = k % 60; p.textContent = 'A new patient in ' + (a ? a + ' h ' : '') + b + ' min'; };
  set(); const id = setInterval(() => { if (!p.isConnected) return clearInterval(id); if (dayNo() !== d) { clearInterval(id); go('home', '', true); } else set(); }, 15000); return p;
}
function patient(st) {
  const c = ofDay(), s = st[c.qid];
  return h('section', {cls: 'band'}, h('div', {cls: 'wrap'}, h('div', {}, h('h2', {}, 'Today’s patient'), h('p', {cls: 'say'}, c.v), s == null ? btn('Answer this case', () => round([c.qid]), 'w0') : h('p', {cls: 'say2'}, s ? 'You got this one: ' + c.nm + '.' : 'You missed this one. It is worth another look.'), s == null ? null : btn(s ? 'Another patient' : 'Try it again', () => round(s ? pick({test: CASES, n: 1}) : [c.qid]), 'w0'), untilNext()),
    h('button', {cls: 'paper', type: 'button', 'aria-label': 'Open case ' + c.n, onclick: () => round([c.qid])}, shot(c, {}, true))));
}
function map() {
  const st = state(), box = h('div', {cls: 'map'}, h('h3', {}, 'Every question, one square each'), h('div', {cls: 'key'}, h('span', {}, 'Green: right last time'), h('span', {}, 'Red, notched: missed'), h('span', {}, 'Grey: not tried')));
  TESTS.forEach(t => { const d = h('div', {cls: 'dots'}); QS.filter(q => q.test === t).forEach(q => { const n = q.n || q.qid.slice(5), s = st[q.qid]; d.append(h('button', {type: 'button', cls: s == null ? '' : s ? 'r' : 'w', 'aria-label': nm(q) + (s == null ? ', not tried' : s ? ', right' : ', missed'), title: n, onclick: () => round([q.qid])})); }); box.append(h('section', {}, h('b', {}, t === CASES ? 'Cases' : t.replace('Self-Assessment ', '')), d)); }); return box;
}

/* ================= PLAY ================= */
/* the drawing that stands for each topic */
const TPIC = {'Axis and basics': 'd12', 'Concepts': 'lessons', 'Conduction blocks': 'd7', 'Electrolytes, drugs, temperature': 'd66', 'Hypertrophy and heart muscle': 'd85', 'Infarction and ST changes': 'd112', 'Leads and artefacts': 'd77', 'Lungs, brain, pericardium': 'd94', 'Pacemakers': 'd30', 'Pre-excitation (WPW)': 'd44', 'Syncope and inherited disease': 'd50', 'Tachycardia and rhythm': 'd39'};
const F = {topic: '', test: '', only: '', n: 10};
function pool(o) { const st = state(); return QS.filter(q => (!o.topic || q.topics.includes(o.topic)) && (!o.test || (o.test === 'books' ? !q.n : q.test === o.test)) && (!o.only || (o.only === 'new' ? st[q.qid] == null : o.only === 'wrong' ? st[q.qid] === false : o.only === 'marks' ? S.marks.includes(q.qid) : !!(q.image || q.n)))); }
function pick(o) { const st = state(), p = shuf(pool(o)), rank = q => st[q.qid] == null ? 0 : st[q.qid] ? 2 : 1; return p.sort((a, b) => rank(a) - rank(b)).slice(0, o.n || 999).map(q => q.qid); }
R.play = v => {
  v.append(h('h2', {}, 'Build your round'), h('p', {cls: 'lede'}, 'Pick what you want to work on, or just press start.'));
  const box = h('div'), start = btn('', () => round(pick(F)));
  const groups = [['test', 'From', [['', 'Everything'], [CASES, 'LITFL cases'], ['books', 'All six tests'], ...BOOKT.map(t => [t, t.replace('Self-Assessment ', '')])]], ['only', 'Which ones', [['', 'New first'], ['wrong', 'Ones I missed'], ['marks', 'Marked'], ['img', 'Tracings only']]], ['n', 'How many', [[5, '5'], [10, '10'], [20, '20'], [999, 'All']]]];
  const draw = () => { const n = Math.min(F.n, pool(F).length); start.textContent = n ? 'Start ' + n + (n === 1 ? ' question' : ' questions') : 'Nothing matches'; start.disabled = !n; box.querySelectorAll('[data-g]').forEach(c => c.setAttribute('aria-pressed', String(F[c.dataset.g]) === c.dataset.v)); };
  const one = (k, val, l, pic) => h('button', {cls: pic ? 'plate' : 'chip', type: 'button', 'data-g': k, 'data-v': val, onclick: () => { F[k] = val; draw(); }}, pic ? [scene(pic), h('b', {}, l)] : l);
  box.append(h('h3', {style: 'margin:20px 0 10px'}, 'Topic'), h('div', {cls: 'shelf topics'}, one('topic', '', 'Everything', 'all'), TOPICS.map(t => one('topic', t, t, TPIC[t] || 'd106'))), h('div', {cls: 'three'}, groups.map(([k, t, o]) => h('div', {}, h('h3', {}, t), h('div', {cls: 'chips'}, o.map(([val, l]) => one(k, val, l)))))));
  v.append(box, h('div', {cls: 'dock begin'}, start), h('h3', {style: 'margin:30px 0 0'}, 'Quick games'), h('div', {cls: 'pics g3'}, show('swipe', 'Swipe', 'Is the finding there or not?', swipe), show('sprint', '90-second sprint', S.sprint ? 'Your best: ' + S.sprint : 'Fast reading', sprint), show('guess', 'Name the rhythm', 'A moving strip', () => go('lab', 'guess')))); draw();
};
function record(q, ok) { S.attempts.push({qid: q.qid, test: q.test, correct: ok, t: Date.now()}); S.streak = ok ? S.streak + 1 : 0; S.best = Math.max(S.best, S.streak); S.last = q.qid; combo = ok ? combo + 1 : 0; save(); vital(); }
const UP = ['Right.', 'Got it.', 'Well read.', 'Yes.'], PULSE = {r: 'M0 24h120l8-6 8 6h20l6 6 10-28 9 40 7-18h26q10-14 20 0h110l8-6 8 6h20l6 6 10-28 9 40 7-18h26q10-14 20 0h142', w: 'M0 24h120l8-6 8 6h20l6 6 10-28 9 40 7-18h26q10-14 20 0h366'};
function whole() { document.body.classList.add('focus'); view.replaceChildren(); view.classList.remove('in'); view.classList.add('roomy'); if (off) { off(); off = null; } const p = h('div', {cls: 'play'}); view.append(p); scrollTo(0, 0); return p; }
function resume() { const r = S.round; r.ids = r.ids.filter(i => byQ[i]); if (r.i >= r.ids.length) { S.round = null; save(); go('home'); } else round(r.ids, r); }
function round(ids, keep) {
  if (!ids.length) { toast('Nothing to play there yet'); return; }
  const r = keep || {ids, i: 0, res: [], cut: 2}, one = ids.length === 1, src = here && !/^(round|swipe|sprint)/.test(here) ? here : 'home', leave = () => { kept = null; one ? open(src) : go('home'); }; combo = 0; vital(); at('round'); show();
  function show() {
    S.round = one ? S.round : r; save();
    const q = byQ[ids[r.i]], p = kept = whole(), segs = h('div', {cls: 'segs', role: 'img', 'aria-label': 'Question ' + (r.i + 1) + ' of ' + ids.length}, ids.slice(0, 40).map((_, i) => h('i', {cls: r.res[i] == null ? (i === r.i ? 'n' : '') : r.res[i] ? 'r' : 'w'}))), cb = h('div', {cls: 'combo'}, combo > 1 ? '×' + combo : '');
    p.append(h('div', {cls: 'playbar'}, h('button', {cls: 'x', type: 'button', 'aria-label': 'Leave the round', onclick: leave}, '×'), segs, cb));
    const pa = h('div', {cls: 'pa'}), pb = h('div', {cls: 'pb'}); if (q.n || q.image) p.classList.add('duo'); p.append(pa, pb);
    if (q.n) { pa.append(h('div', {cls: 'story'}, ic('cases'), h('div', {}, h('small', {}, 'Case ' + q.n), h('p', {}, q.v)))); q.im.forEach(([n, cap]) => pa.append(h('figure', {cls: 'fig'}, viewer(lit(n, cap)), caption(n, cap)))); }
    else if (q.image) pa.append(viewer(book(q.ecg_id, q.image)));
    pb.append(h('h2', {}, q.stem)); ahead(byQ[ids[r.i + 1]]);
    const opts = h('div', {cls: 'opts'}), out = h('div', {cls: 'out'}), dock = h('div', {cls: 'dock'}); let done = false;
    q.options.forEach(o => opts.append(h('button', {cls: 'opt', type: 'button', 'data-l': o.letter, onclick: () => answer(o.letter)}, h('i', {}, o.letter.toUpperCase()), h('span', {}, o.text))));
    const mk = btn(S.marks.includes(q.qid) ? 'Marked' : 'Mark', () => { const k = S.marks.indexOf(q.qid); k < 0 ? S.marks.push(q.qid) : S.marks.splice(k, 1); save(); mk.textContent = k < 0 ? 'Marked' : 'Mark'; }, 'q');
    const cut = btn('Remove two (' + r.cut + ' left)', () => { r.cut--; save(); shuf(q.options.filter(o => o.letter !== q.correct)).slice(0, q.options.length - 2).forEach(o => { const b = opts.querySelector('[data-l=' + o.letter + ']'); b.disabled = true; b.dataset.s = 'gone'; }); cut.disabled = true; }, 'q'); cut.disabled = !r.cut || q.options.length < 4;
    dock.append(mk, cut); pb.append(opts, out, dock);
    function answer(l) {
      if (done) return; done = true; const ok = l === q.correct; r.res[r.i] = ok; record(q, ok);
      opts.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.dataset.s = b.dataset.l === q.correct ? 'right' : b.dataset.l === l ? 'wrong' : 'dim'; });
      segs.children[r.i] && (segs.children[r.i].className = ok ? 'r' : 'w'); cb.textContent = combo > 1 ? '×' + combo : ''; if (combo > 1) cb.classList.add('up');
      if (ok) { const b = opts.querySelector('[data-s=right] i').getBoundingClientRect(); burst(b.left + 16, b.top + 16, 16 + Math.min(40, combo * 6), 330); beep(660 + 60 * Math.min(8, combo), .12); beep(990 + 60 * Math.min(8, combo), .16, .09); buzz(20); } else { beep(190, .25); buzz([40, 40, 40]); }
      const again = h('button', {cls: 'link', type: 'button', onclick: () => { S.attempts = S.attempts.filter(a => a.qid !== q.qid); r.res[r.i] = null; r.res.length = r.i; combo = 0; vital(); save(); show(); }}, 'Clear my answer and try again'), to = q.n ? q.dx : L.q2d[q.qid] || [];
      out.append(h('div', {cls: 'fb' + (ok ? '' : ' no')}, svgPulse(ok), h('b', {}, ok ? (combo > 2 ? combo + ' in a row.' : UP[Math.random() * 4 | 0]) : 'Not this one.'),
        q.n ? [h('p', {}, q.why), q.pearl ? h('p', {cls: 'pearl'}, h('strong', {}, 'Remember: '), q.pearl) : null, h('div', {cls: 'src'}, 'From LITFL ECG Library, case ' + q.n + ', ' + L.meta.licence + '. Question and notes written for this site. ', away(q.url, 'Read the case'))]
          : [h('div', {}, 'The answer: ' + q.answer + '.'), q.fix ? h('p', {cls: 'pearl'}, q.fix) : null], again));
      if (q.more && q.more.length) pa.append(h('div', {cls: 'gal one'}, q.more.map(([n, cap]) => figure(n, cap))));
      if (to.length) dock.before(h('div', {cls: 'toat'}, h('h3', {}, 'In the atlas'), h('div', {cls: 'shelf'}, to.map(id => plate(byD[id])))));
      const last = r.i + 1 >= ids.length, nx = btn(last ? (one ? 'Done' : 'See how you did') : 'Next', () => { r.i++; if (!last) return show(); if (one) return leave(); S.round = null; save(); finish(r); });
      dock.replaceChildren(mk, nx); if (!one) { r.i++; S.round = last ? null : r; save(); r.i--; }
      nx.focus({preventScroll: true}); out.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: q.n ? 'start' : 'center'});
    }
    const key = e => { if (dlg.open || e.metaKey || e.ctrlKey) return; const n = '1234'.indexOf(e.key); if (n >= 0 && q.options[n] && !done) { const b = opts.children[n]; if (!b.disabled) b.click(); } }; addEventListener('keydown', key); off = () => removeEventListener('keydown', key);
  }
}
function svgPulse(ok) { return (() => { const s = svg('<path d="' + PULSE[ok ? 'r' : 'w'] + '"/>', '0 0 600 48', 'pulse ' + (ok ? 'r' : 'w')); s.setAttribute('preserveAspectRatio', 'xMinYMid slice'); return s; })(); }
function finish(r) {
  const n = r.ids.length, k = r.res.filter(Boolean).length, p = whole(), miss = r.ids.filter((_, i) => !r.res[i]); kept = null;
  p.append(h('div', {cls: 'end'}, ring(k / n, k + '/' + n, k / n >= .8 ? 'var(--ok)' : ''), h('h2', {}, k === n ? 'Every one right.' : k / n >= .7 ? 'Strong round.' : 'Good work. The misses are the useful part.'), h('p', {cls: 'mut'}, '+' + k * 10 + ' points. You are at level ' + level().l + '.'),
    miss.length ? btn('Replay the ' + miss.length + ' you missed', () => round(shuf(miss))) : btn('Another 10', () => round(pick({...F, n: 10}))), miss.length ? btn('Another 10', () => round(pick({...F, n: 10})), 'q') : null, btn('Home', () => go('home'), 'q')));
  if (miss.length) p.append(h('div', {cls: 'miss'}, h('h3', {}, 'What you missed'), h('div', {cls: 'list'}, miss.map(i => h('button', {cls: 'li', type: 'button', onclick: () => round([i])}, h('span', {}, byQ[i].options.find(o => o.letter === byQ[i].correct).text, h('em', {}, nm(byQ[i]) + ', ' + byQ[i].topics[0])), '›')))));
  if (k / n >= .7) { for (let i = 0; i < 4; i++) setTimeout(() => burst(innerWidth * (.2 + .2 * i), innerHeight * .3, 34, 430), i * 170); [523, 659, 784, 1047].forEach((f, i) => beep(f, .2, i * .11)); }
}

/* ---------- swipe ---------- */
function swipe() {
  at('swipe'); const deck = shuf(QS.filter(q => q.claim && (q.image || q.n))).slice(0, 10); let i = 0, k = 0; const res = []; combo = 0; vital(); show();
  function show() {
    if (i >= deck.length) return end(); const q = deck[i], truth = Math.random() < .5, rt = q.options.find(o => o.letter === q.correct).text, claim = truth ? rt : shuf(q.options.filter(o => o.letter !== q.correct))[0].text;
    const p = whole(), t = h('div', {cls: 'stamp t'}, 'Yes'), f = h('div', {cls: 'stamp f'}, 'No'), c = h('div', {cls: 'card3'}, shot(q, {draggable: 'false'}), t, f, q.n ? h('small', {}, q.v) : null, h('p', {}, claim)), box = h('div', {cls: 'deck'}, c);
    ahead(deck[i + 1]); const y = btn('Yes, it is', () => fly(true)), n = btn('No', () => fly(false), 'q');
    p.append(h('div', {cls: 'playbar'}, h('button', {cls: 'x', type: 'button', 'aria-label': 'Leave', onclick: () => go('home')}, '×'), h('div', {cls: 'segs'}, deck.map((_, j) => h('i', {cls: res[j] == null ? (j === i ? 'n' : '') : res[j] ? 'r' : 'w'}))), h('div', {cls: 'combo'}, combo > 1 ? '×' + combo : '')), h('h2', {}, 'Is this what the tracing shows?'), box, h('div', {cls: 'tf'}, n, y));
    c.animate && !still && c.animate([{transform: 'translateY(50px) scale(.92)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 320, easing: 'cubic-bezier(.2,1.2,.3,1)'});
    let x0 = null, dx = 0, gone = false;
    const mv = () => { c.style.transform = 'translateX(' + dx + 'px) rotate(' + dx / 22 + 'deg)'; t.style.opacity = Math.max(0, Math.min(1, dx / 90)); f.style.opacity = Math.max(0, Math.min(1, -dx / 90)); };
    c.onpointerdown = e => { if (gone) return; x0 = e.clientX; c.style.transition = ''; c.setPointerCapture(e.pointerId); }; c.onpointermove = e => { if (x0 == null) return; dx = e.clientX - x0; mv(); };
    c.onpointerup = c.onpointercancel = e => { if (x0 == null) return; x0 = null; if (e.type === 'pointerup' && Math.abs(dx) > 90) fly(dx > 0); else { dx = 0; c.style.transition = 'transform .35s cubic-bezier(.2,1.5,.4,1)'; mv(); } };
    const key = e => { if (gone) return; if (e.key === 'ArrowRight') fly(true); if (e.key === 'ArrowLeft') fly(false); }; addEventListener('keydown', key); off = () => removeEventListener('keydown', key);
    function fly(said) {
      if (gone) return; gone = true; const ok = said === truth; res[i] = ok; if (ok) { k++; combo++; S.swipes++; } else combo = 0; save(); vital(); dx = said ? 130 : -130; c.style.transition = 'transform .25s'; mv();
      if (ok) { burst(innerWidth / 2, innerHeight * .4, 20 + combo * 4, 340); beep(780, .13); buzz(20); } else { beep(190, .25); buzz([40, 40, 40]); }
      setTimeout(() => { dx = 0; mv(); t.style.opacity = f.style.opacity = 0; i++; y.parentNode.replaceWith(h('div', {}, h('div', {cls: 'fb' + (ok ? '' : ' no')}, h('b', {}, ok ? 'Right.' : truth ? 'It was there.' : 'It was not that.'), h('div', {}, q.answer + '.' + (q.n ? ' ' + q.why : '')), q.n ? h('div', {cls: 'src'}, [from(q), owner(q.im[0][0])].filter(Boolean).join('. ')) : null), h('div', {cls: 'dock'}, btn(i < deck.length ? 'Next card' : 'See how you did', show)))); }, still ? 0 : 330);
    }
  }
  function end() { const p = whole(); p.append(h('div', {cls: 'end'}, ring(k / 10, k + '/10', k > 7 ? 'var(--ok)' : ''), h('h2', {}, k > 7 ? 'Sharp eye.' : 'That deck was tricky.'), h('p', {cls: 'mut'}, '+' + k * 4 + ' points'), btn('Swipe 10 more', swipe), btn('Home', () => go('home'), 'q'))); if (k > 7) burst(innerWidth / 2, innerHeight * .3, 90, 480); }
}

/* ---------- sprint ---------- */
function sprint() {
  at('sprint'); const deck = shuf(QS.filter(q => q.image || q.claim && q.n)); let i = 0, k = 0, n = 0, end = Date.now() + 90000, tm, hold = 0; combo = 0; vital();
  const p = whole(), bar = h('i'), sc = h('div', {cls: 'combo'}, '0'), host = h('div'); let over = false;
  p.append(h('div', {cls: 'playbar'}, h('button', {cls: 'x', type: 'button', 'aria-label': 'Leave', onclick: () => go('home')}, '×'), h('div', {cls: 'time'}, bar), sc), host);
  tm = setInterval(() => { if (hold) { end += Date.now() - hold; hold = Date.now(); } const l = Math.max(0, end - Date.now()); bar.style.transform = 'scaleX(' + l / 90000 + ')'; if (l < 15000) bar.style.background = 'var(--no)'; if (!l) stop(); }, 100); off = () => { over = true; clearInterval(tm); }; show();
  function show() { if (over) return; const q = deck[i++ % deck.length]; let done = false; ahead(deck[i % deck.length]); ahead(deck[(i + 1) % deck.length]); const im = shot(q, {style: 'width:100%;height:auto;max-height:34vh;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:14px'}); hold = Date.now(); im.onload = im.onerror = () => { hold = 0; }; const o = h('div', {cls: 'opts'}, q.options.map(x => h('button', {cls: 'opt', type: 'button', 'data-l': x.letter, onclick: () => { if (done || over) return; done = true; const ok = x.letter === q.correct; n++; if (ok) k++; record(q, ok); sc.textContent = k; sc.classList.remove('up'); void sc.offsetWidth; if (ok) sc.classList.add('up'); o.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.dataset.s = b.dataset.l === q.correct ? 'right' : b.dataset.l === x.letter ? 'wrong' : 'dim'; }); beep(ok ? 880 : 190, .12); setTimeout(show, ok ? 550 : 1500); }}, h('i', {}, x.letter.toUpperCase()), h('span', {}, x.text)))); host.replaceChildren(im, h('h2', {}, q.n ? h('small', {cls: 'vs'}, q.v) : null, q.stem), o); if (im.complete && im.naturalWidth) hold = 0; setTimeout(() => { if (im.isConnected) hold = 0; }, 8000); }
  function stop() { off(); off = null; const best = k > S.sprint; if (best) S.sprint = k; save(); const p2 = whole(); p2.append(h('div', {cls: 'end'}, ring(n ? k / n : 0, String(k)), h('h2', {}, best ? 'A new best.' : 'Time.'), h('p', {cls: 'mut'}, k + ' right out of ' + n + '. Your best is ' + S.sprint + '.'), btn('Go again', sprint), btn('Home', () => go('home'), 'q'))); if (best) burst(innerWidth / 2, innerHeight * .3, 90, 480); }
}

/* ================= CASES ================= */
const CF = {topic: '', st: '', lim: 24};
function caseCard(c, st) {
  const s = st[c.qid], k = (c.n - 1) % 48, sheet = (c.n - 1) / 48 | 0; /* cases-0.webp and so on: 48 small pictures each, 6 across and 8 down */
  return h('button', {cls: 'case', type: 'button', onclick: () => round([c.qid])}, h('i', {style: 'background-image:url(' + LIT + 'cases-' + sheet + '.webp);background-size:600% 800%;background-position:' + k % 6 * 20 + '% ' + (k / 6 | 0) / 7 * 100 + '%'}),
    h('span', {}, h('small', {cls: s == null ? '' : s ? 'r' : 'w'}, 'Case ' + c.n + (s == null ? '' : s ? ', solved' : ', missed')), h('b', {}, c.v), s ? h('em', {}, c.nm) : null));
}
R.cases = v => {
  const st = state(), topics = [...new Set(L.cases.flatMap(c => c.topics))].sort(), list = h('div', {cls: 'casesg big'}), more = h('div', {cls: 'row gap'}), count = h('p', {cls: 'mut'}), play = btn('', () => round(pick({test: CASES, topic: CF.topic, only: CF.st === 'wrong' ? 'wrong' : '', n: 10})));
  const chips = (key, o, cls) => h('div', {cls}, o.map(([k, t]) => h('button', {cls: 'chip', type: 'button', 'data-g': key, 'data-k': k, onclick: e => { CF[key] = k; CF.lim = 24; draw(); if (cls === 'scrollx') e.currentTarget.scrollIntoView({inline: 'center', block: 'nearest', behavior: still ? 'auto' : 'smooth'}); }}, t)));
  const box = h('div', {}, chips('topic', [['', 'All topics'], ...topics.map(t => [t, t])], 'scrollx'), h('div', {cls: 'split sift'}, chips('st', [['', 'All'], ['new', 'Not tried'], ['wrong', 'Missed'], ['right', 'Solved']], 'chips'), count));
  const draw = () => {
    const l = L.cases.filter(c => (!CF.topic || c.topics.includes(CF.topic)) && (!CF.st || (CF.st === 'new' ? st[c.qid] == null : st[c.qid] === (CF.st === 'right'))));
    box.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', CF[c.dataset.g] === c.dataset.k)); count.textContent = l.length + (l.length === 1 ? ' case' : ' cases');
    const n = Math.min(10, pool({test: CASES, topic: CF.topic, only: CF.st === 'wrong' ? 'wrong' : ''}).length); play.textContent = n ? 'Play ' + n + (n === 1 ? ' case' : ' cases') : 'Nothing to play here'; play.disabled = !n;
    list.replaceChildren(...l.slice(0, CF.lim).map(c => caseCard(c, st))); more.replaceChildren(l.length > CF.lim ? btn('Show ' + Math.min(24, l.length - CF.lim) + ' more', () => { CF.lim += 24; draw(); }, 'q') : '');
  };
  v.append(h('div', {cls: 'split head'}, h('div', {}, h('h2', {}, 'Cases'), h('p', {cls: 'lede'}, L.cases.length + ' patients from LITFL. Read the story and the tracing, then decide. Solve one and its diagnosis appears on the card.')), play), box, list, more); draw();
};

/* ================= ATLAS ================= */
R.atlas = (v, id) => {
  if (byD[id]) return dxPage(v, byD[id]);
  const g = L.groups.find(x => x.k === id), host = h('div'), q = h('input', {type: 'search', id: 'aq', placeholder: 'Find a diagnosis or a sign', 'aria-label': 'Find a diagnosis or a sign', oninput: () => draw()});
  const chips = h('div', {cls: 'scrollx'}, h('button', {cls: 'chip', type: 'button', 'aria-pressed': String(!g), onclick: () => go('atlas')}, 'All'), L.groups.map(x => h('button', {cls: 'chip', type: 'button', 'aria-pressed': String(x === g), onclick: () => go('atlas', x.k)}, x.t)));
  const draw = () => { const t = q.value.trim().toLowerCase(), hit = L.dx.filter(d => (!g || d.g === g.k) && [d.t, d.one, ...d.look].join(' ').toLowerCase().includes(t));
    if (t.length > 1) return host.replaceChildren(h('p', {cls: 'mut', style: 'margin:14px 0'}, hit.length ? hit.length + ' found' : 'Nothing found. Try a shorter word.'), h('div', {cls: 'plates'}, hit.map(plate)));
    if (g) return host.replaceChildren(h('div', {cls: 'plates'}, hit.map(plate)));
    host.replaceChildren(...L.groups.map(x => { const l = L.dx.filter(d => d.g === x.k); return h('section', {cls: 'grp'}, h('button', {cls: 'split', type: 'button', onclick: () => go('atlas', x.k)}, h('h3', {}, x.t), h('span', {cls: 'mut'}, l.length + ' ›')), h('div', {cls: 'shelf'}, l.map(plate))); })); };
  v.append(h('h2', {}, g ? g.t : 'Atlas'), h('p', {cls: 'lede'}, g ? 'The part to look for is in blue.' : L.dx.length + ' diagnoses. Each drawing shows the part to look for in blue. Open one for real tracings and patients.'), q, chips, host); draw();
  const on = chips.querySelector('[aria-pressed=true]'); if (g) requestAnimationFrame(() => { chips.scrollLeft = on.offsetLeft - chips.offsetLeft - 40; });
};
function dxPage(v, d) {
  const g = L.groups.find(x => x.k === d.g), sib = L.dx.filter(x => x.g === d.g), i = sib.indexOf(d), st = state(), ex = EX[d.id] || {p: [], i: {}}, ul = a => h('ul', {}, a.map(x => h('li', {}, x)));
  if (!S.dx[d.id]) { S.dx[d.id] = 1; save(); }
  v.append(h('header', {cls: 'band dx'}, h('div', {cls: 'wrap'}, h('div', {}, back(g.t, 'atlas', g.k), h('h1', {}, d.t), h('p', {cls: 'say'}, d.one)), h('figure', {cls: 'plate big'}, sketch(d.id), h('figcaption', {}, ex.s ? h('p', {}, inBlue(ex.s, ex.b)) : null, 'Drawn by this site, with the part to look for in blue')))));
  if (ex.p.length) v.append(h('section', {cls: 'plain'}, h('h2', {}, 'In plain words'), h('div', {}, ex.p.map(t => h('p', {}, t)))));
  v.append(h('div', {cls: 'two'}, h('section', {}, h('h2', {}, 'Look for'), ul(d.look)), h('section', {}, h('h2', {}, 'Know'), ul(d.know))));
  if (d.alike) v.append(h('div', {cls: 'note alike'}, h('b', {}, 'Easy to mix up. '), d.alike));
  const [a, ...rest] = d.im;
  if (a) {
    v.append(h('h2', {cls: 'gap'}, d.im.length > 1 ? 'Real tracings and pictures' : 'A real tracing'), h('figure', {cls: 'fig lead'}, viewer(lit(...a)), caption(...a, ex.i[a[0]])));
    if (rest.length) { const gal = h('div', {cls: 'gal'}), mb = h('div', {cls: 'row'}); let n = 4; const draw = () => { gal.append(...rest.slice(gal.children.length, n).map(x => figure(...x, ex.i[x[0]]))); mb.replaceChildren(rest.length > n ? btn('Show ' + (rest.length - n) + ' more', () => { n = 99; draw(); }, 'q') : ''); }; draw(); v.append(gal, mb); }
  }
  if (d.sim) { const sim = new Sim(); sim.set(d.sim); sim.tint = true; const m = monitor(sim, ''); v.append(h('h2', {cls: 'gap'}, 'Watch it move'), h('p', {cls: 'lede'}, tinted(RH[d.sim].look)), m.box); }
  if (d.cases.length) v.append(h('h2', {cls: 'gap'}, d.cases.length === 1 ? 'A patient' : 'Patients'), h('p', {cls: 'lede'}, 'From the LITFL cases. Try them as questions.'), h('div', {cls: 'casesg'}, d.cases.map(n => caseCard(L.cases[n - 1], st))));
  const qs = d.qs.filter(k => byQ[k]), ti = [...new Set(qs.map(k => byQ[k].ecg_id).filter(Boolean))];
  if (d.kb.length || qs.length) v.append(h('h2', {cls: 'gap'}, 'Read more'), ...d.kb.filter(k => D.knowledge[k]).map((k, j) => h('details', {cls: 'bk', open: !j}, h('summary', {}, D.knowledge[k].subtopic), item(k, false, true))),
    qs.length ? h('div', {cls: 'item'}, h('h3', {style: 'margin-bottom:12px'}, 'More tracings'), h('div', {cls: 'shelf'}, ti.map(e => h('button', {cls: 'thumb', type: 'button', onclick: () => go('library', e)}, h('img', {src: IMG + (byE[e].file), loading: 'lazy', alt: ''}), h('span', {}, tn(e))))), btn('Play ' + (qs.length === 1 ? 'the question' : 'the ' + qs.length + ' questions'), () => round(shuf(qs)), 'q')) : '');
  v.append(h('p', {cls: 'mut sm gap'}, 'Notes written for this site from LITFL ECG Library, ', away(L.meta.licence_url, L.meta.licence), '. ', away(d.url, 'Read the full page')),
    h('div', {cls: 'pn'}, [[sib[i - 1], '‹ '], [sib[i + 1], '']].map(([x, l], k) => x ? h('button', {cls: 'tile', type: 'button', onclick: () => go('atlas', x.id)}, h('span', {}, k ? 'Next' : 'Before'), h('b', {}, x.t)) : h('span'))));
}

/* ================= RHYTHM LAB ================= */
/* one colour for one thing. Blue: the P wave on the strip, the atria in the heart and the words that name them. Orange: the QRS and the ventricles */
const tinted = t => t.split(/(P waves?|restless baseline|saw-tooth baseline|QRS(?: complex(?:es)?)?)/).map((x, i) => i % 2 ? h('b', {cls: x[0] === 'Q' ? 'ven' : 'atr'}, x) : x);
/* the words under an Atlas drawing that name its blue part, in the same blue */
const inBlue = (t, w) => { const out = []; let at = 0; (w || []).forEach(x => { const k = t.indexOf(x, at); if (k < 0) return; out.push(t.slice(at, k), h('em', {cls: 'atr'}, x)); at = k + x.length; }); return [...out, t.slice(at)]; };
R.lab = (v, mode) => {
  const sim = new Sim(), guess = mode === 'guess'; let ans, sc = 0, tot = 0; sim.tint = !guess;
  const hs = svg(wave.heart, '0 0 336 330', 'hs'), q = s => hs.querySelectorAll(s);
  const fl = (s, d, w, c) => setTimeout(() => { q(s).forEach(n => { n.classList.add(c || 'on'); setTimeout(() => n.classList.remove(c || 'on'), d); }); }, w || 0);
  const ev = e => { if (e.k === 'P') { fl('.sa', 110); fl('.w1', 130, 50); fl('.at', 190, 30); fl('.av', 130, 110); } else if (e.k === 'blocked') { fl('.sa', 110); fl('.w1', 130, 50); fl('.at', 190, 30); fl('.av', 320, 130, 'bad'); } else if (e.k === 'QRS') { fl('.w2', 130); fl('.ve', 220, 40); } else fl('.ve', 230); };
  const m = monitor(sim, guess ? '' : 'Tap to add an ectopic beat', ev); m.cv.onclick = () => { if (!guess && (sim.kind === 'sinus' || sim.kind === 'avb1' || sim.kind === 'wpw')) { sim.ectopic(); buzz(15); } };
  const under = h('div'); v.append(h('div', {cls: 'split'}, h('h2', {}, guess ? 'Name the rhythm' : 'Rhythm lab'), btn(guess ? 'Explore' : 'Test me', () => go('lab', guess ? '' : 'guess'), 'q s')), h('p', {cls: 'lede'}, guess ? 'Watch the strip and the heart, then choose.' : ['Pick a rhythm and watch the heart that makes it. ', h('b', {cls: 'atr'}, 'Blue'), ' is the atria and their P wave. ', h('b', {cls: 'ven'}, 'Orange'), ' is the ventricles and their QRS.']), h('div', {cls: 'lab'}, m.box, hs), under, h('p', {cls: 'mut sm gap'}, 'These strips are drawn by the site to teach the pattern, at 25 mm/s. They are not patient tracings.'));
  if (!guess) {
    const look = h('p', {}), rl = h('b'), rate = h('input', {type: 'range', min: 40, max: 140, value: 72, 'aria-label': 'Rate', id: 'rate'}), rw = h('div', {}, rl, rate), ch = h('div', {cls: 'scrollx'}, Object.keys(RH).map(k => h('button', {cls: 'chip', type: 'button', 'data-k': k, onclick: e => { set(k); e.currentTarget.scrollIntoView({inline: 'center', block: 'nearest', behavior: 'smooth'}); }}, RH[k].n)));
    const lab = () => { rl.textContent = sim.rate + ' bpm'; m.tag.textContent = sim.kind === 'sinus' ? (sim.rate < 60 ? 'Sinus bradycardia' : sim.rate > 100 ? 'Sinus tachycardia' : 'Sinus rhythm') : RH[sim.kind].n; };
    const set = k => { sim.set(k); hs.dataset.k = k; look.replaceChildren(...tinted(RH[k].look)); rw.hidden = k !== 'sinus' && k !== 'af'; ch.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.k === k)); lab(); const hn = m.box.querySelector('.hint'); if (hn) hn.hidden = !['sinus', 'avb1', 'wpw'].includes(k); if (still) sim.redraw && sim.redraw(); };
    rate.oninput = () => { sim.rate = +rate.value; lab(); }; under.append(ch, look, rw); set('sinus');
  } else next();
  function next() { let k; do k = shuf(Object.keys(RH))[0]; while (k === ans); ans = k; sim.rate = 72; sim.tint = false; sim.set(k); hs.dataset.k = k; m.tag.textContent = tot ? sc + ' of ' + tot + ' right' : 'What is this?'; if (still) sim.redraw && sim.redraw(); let done = false;
    const o = h('div', {cls: 'opts'}, shuf([k, ...shuf(Object.keys(RH).filter(x => x !== k)).slice(0, 3)]).map((x, i) => h('button', {cls: 'opt', type: 'button', 'data-l': x, onclick: () => { if (done) return; done = true; tot++; const ok = x === k; if (ok) { sc++; combo++; S.lab++; const b = o.querySelector('[data-l=' + k + ']').getBoundingClientRect(); burst(b.left + 40, b.top + 20, 22, 340); beep(880, .14); buzz(20); } else { combo = 0; beep(190, .25); buzz([40, 40, 40]); } save(); vital(); o.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.dataset.s = b.dataset.l === k ? 'right' : b.dataset.l === x ? 'wrong' : 'dim'; }); m.tag.textContent = RH[k].n; sim.tint = true; if (still) sim.redraw && sim.redraw(); const nx = btn('Next rhythm', next); under.append(h('div', {cls: 'fb' + (ok ? '' : ' no')}, h('b', {}, ok ? 'Right.' : 'Not this one.'), tinted(RH[k].look)), h('div', {style: 'margin-top:14px'}, nx)); nx.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'nearest'}); }}, h('i', {}, 'ABCD'[i]), h('span', {}, RH[x].n)))); under.replaceChildren(h('div', {style: 'height:14px'}), o); if (tot) m.box.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'center'}); }
};

/* ================= PICTURES: LITFL pictures come in packs, each loaded once, when first needed ================= */
const RAW = {}, PACKS = {}, URLS = {};
window.ECG_PACK = (i, o) => { Object.assign(RAW, o); };
const pack = i => PACKS[i] || (PACKS[i] = new Promise((ok, no) => { const s = h('script', {src: LIT + String(i).padStart(2, '0') + '.js', onload: () => { s.remove(); ok(); }, onerror: () => { s.remove(); delete PACKS[i]; no(); }}); document.head.append(s); }));
const pic = n => URLS[n] ? Promise.resolve(URLS[n]) : pack(L.img[n][0]).then(() => {
  if (!URLS[n]) { const b = atob(RAW[n]), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); URLS[n] = URL.createObjectURL(new Blob([a], {type: 'image/webp'})); delete RAW[n]; }
  return URLS[n]; });
const ahead = q => { if (q && q.n) pic(q.im[0][0]).catch(() => {}); };
const lit = (n, cap) => ({n, cap, alt: cap || 'Tracing', w: L.img[n][1], h: L.img[n][2]}), book = (id, file) => { const e = byE[id] || {}; return {src: IMG + (file || e.file), alt: 'Tracing', cal: e.caliper_enabled}; };
/* L.img[n][3] is the owner when the picture is not LITFL's. His wish: no such name under the pictures. They are all on the page "Picture credits", opened from Settings. */
const owner = n => L.img[n][3] ? '' : 'Picture: LITFL ECG Library', caption = (n, cap, t) => !cap && !t && !owner(n) ? null : h('figcaption', {}, cap ? h('b', {}, cap) : null, t ? h('p', {}, t) : null, owner(n) ? h('span', {}, owner(n)) : null);
const away = (url, t) => h('a', {href: url, target: '_blank', rel: 'noopener'}, t);
const near = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { near.unobserve(e.target); e.target.ready(); } }), {rootMargin: '500px'});
const lazy = (n, f) => { n.ready = f; near.observe(n); return n; };
/* the main tracing of a question as a plain <img> */
function shot(q, a, late) { if (!q.n) return h('img', {src: IMG + q.image, alt: 'Tracing', ...a}); const n = q.im[0][0], m = h('img', {width: L.img[n][1], height: L.img[n][2], alt: 'Tracing of case ' + q.n, ...a}); const get = () => pic(n).then(u => m.src = u, () => { m.alt = 'This tracing did not load'; m.classList.add('bad'); m.dispatchEvent(new Event('error')); }); return late ? lazy(m, get) : (get(), m); }
function full(o) { dlg.className = 'full'; dlg.replaceChildren(viewer(o, true)); dlg.showModal(); dispatchEvent(new Event('resize')); }
/* a gallery picture: loads as it comes near the screen, opens full screen */
function figure(n, cap, t) {
  const [, w, ht] = L.img[n], m = h('img', {width: w, height: ht, alt: cap || 'Picture'}), b = h('button', {cls: 'pic wait', type: 'button', 'aria-label': 'Open full screen: ' + (cap || 'picture'), style: 'aspect-ratio:' + w + '/' + ht + ';max-width:' + Math.round(w * 1.15) + 'px', onclick: () => full(lit(n, cap))}, m);
  return h('figure', {cls: 'fig'}, lazy(b, () => pic(n).then(u => { m.src = u; b.classList.remove('wait'); }, () => { b.classList.remove('wait'); b.append(h('span', {cls: 'bad'}, 'Did not load. Check the connection.')); })), caption(n, cap, t));
}
/* the site's own drawing of a diagnosis */
function sketch(id) { const box = h('span', {cls: 'sk'}); return lazy(box, () => { const w = wave(id); if (w) box.append(svg('<path class="g1" d="' + w.fine + '"/><path class="g2" d="' + w.grid + '"/><path class="ln" pathLength="1" d="' + w.line + '"/><path class="tl" d="' + w.tell + '"/>' + w.splits.map(x => '<path class="sp" d="M' + x + ' 0V' + w.h + '"/>').join('') + w.marks.map(m => '<text x="' + m[0].toFixed(1) + '" y="18">' + m[1] + '</text>').join(''), w.vb)); }); }
/* a small scene for a button: a drawing from waves.js, or one that is passed in */
const scene = k => { const t = wave.scene(k); if (!t) return sketch(k); const box = h('span', {cls: 'sk'}); return lazy(box, () => box.append(svg(t, '0 0 240 138'))); };
const show = (k, t, s, f, c) => h('button', {cls: 'plate' + (c ? ' ' + c : ''), type: 'button', onclick: f}, typeof k === 'string' ? scene(k) : k, h('b', {}, t), s ? h('span', {}, s) : null);
function running() { const sim = new Sim(); sim.tint = true; const cv = h('canvas', {'aria-hidden': 'true'}); requestAnimationFrame(() => sim.mount(cv, null, still)); return h('span', {cls: 'sk live'}, cv); }
const plate = d => h('button', {cls: 'plate' + (S.dx[d.id] ? ' seen' : ''), type: 'button', onclick: () => go('atlas', d.id)}, sketch(d.id), h('b', {}, d.t));

/* ================= VIEWER: pinch, drag, double-tap, calipers ================= */
/* o: {src, alt, cal} for a book tracing, {n, cap, w, h} for a LITFL picture. In full screen on a phone a wide tracing is turned to fill the long side. */
function viewer(o, big) {
  const img = h('img', {src: o.n ? null : o.src, alt: o.alt}), box = h('div', {cls: 'vb'}, img), out = h('output'), pts = new Map();
  let s = 1, f = 1, x = 0, y = 0, W = 0, H = 0, g = null, lastTap = 0, cal = null, unit = 0, step = 0, turn = null;
  const raw = () => o.n ? [o.w, o.h] : [img.naturalWidth || 1, img.naturalHeight || 1], nat = () => { const a = raw(); return turn ? [a[1], a[0]] : a; };
  function fit() { if (!o.n && !img.naturalWidth) return; W = box.clientWidth; if (!W) return; if (turn == null) { const a = raw(); turn = !!big && innerHeight > innerWidth * 1.2 && a[0] > a[1] * 1.25; tb && tb.setAttribute('aria-pressed', turn); } const [w, n] = nat(), max = big ? innerHeight - (o.n ? 128 : 84) : Math.min(470, innerHeight * .52); f = Math.min(W / w, max / n); if (!big && w / n > 6) f = W / w; if (o.n && !big) f = Math.min(f, 1.5); H = big ? max : Math.max(90, n * f); box.style.height = H + 'px'; s = f; x = (W - w * s) / 2; y = (H - n * s) / 2; put(); }
  function put() { const [w, n] = nat(); s = Math.max(f, Math.min(f * 9, s)); const lim = (p, a, b) => b <= a ? (a - b) / 2 : Math.min(0, Math.max(a - b, p)); x = lim(x, W, w * s); y = lim(y, H, n * s); img.style.transform = turn ? 'translate(' + (x + w * s) + 'px,' + y + 'px) rotate(90deg) scale(' + s + ')' : 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; box.classList.toggle('z', s > f * 1.02 || !!cal); if (cal) cal.forEach(c => c.n.style.left = c.p * s + x + 'px'); }
  function zoom(k, cx, cy) { const o = s; s = Math.max(f, Math.min(f * 9, s * k)); x = cx - (cx - x) * s / o; y = cy - (cy - y) * s / o; put(); }
  const at = ev => { const r = box.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  box.onpointerdown = ev => { if (ev.target.classList.contains('cal')) return; pts.set(ev.pointerId, at(ev)); if (s > f * 1.02 || pts.size > 1) box.setPointerCapture(ev.pointerId); if (pts.size === 1) { const n = Date.now(), p = at(ev); if (n - lastTap < 300) { s > f * 1.1 ? fit() : zoom(2.8, p[0], p[1]); lastTap = 0; } else lastTap = n; } g = null; };
  box.onpointermove = ev => { if (!pts.has(ev.pointerId)) return; const o = pts.get(ev.pointerId), n = at(ev); pts.set(ev.pointerId, n); if (pts.size === 1) { if (s > f * 1.02) { x += n[0] - o[0]; y += n[1] - o[1]; put(); } } else { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (g) { x += c[0] - g.c[0]; y += c[1] - g.c[1]; zoom(d / g.d, c[0], c[1]); } g = {d, c}; } };
  box.onpointerup = box.onpointercancel = ev => { pts.delete(ev.pointerId); g = null; }; box.addEventListener('touchmove', ev => { if (ev.touches.length > 1) ev.preventDefault(); }, {passive: false});
  box.addEventListener('wheel', ev => { if (!ev.ctrlKey && !big && s <= f * 1.02) return; ev.preventDefault(); const p = at(ev); zoom(ev.deltaY < 0 ? 1.15 : .87, p[0], p[1]); }, {passive: false});
  const B = (t, l, fn) => h('button', {type: 'button', 'aria-label': l, onclick: fn}, t), tools = h('div', {cls: 'vt'}, B('+', 'Zoom in', () => zoom(1.5, W / 2, H / 2)), B('−', 'Zoom out', () => zoom(.67, W / 2, H / 2)), B('Fit', 'Fit to width', fit)); let tb = null;
  if (!big) tools.append(B('Expand', 'Expand to full screen', () => full(o))); else { tb = B('Turn', 'Turn the tracing on its side', () => { if (cal) return; turn = !turn; tb.setAttribute('aria-pressed', turn); fit(); }); tools.append(tb, B('Close', 'Close full screen', () => dlg.close())); }
  if (o.cal) { const ok = B('This is one large box', 'Set one large box', () => { unit = Math.abs(cal[0].p - cal[1].p); step = 1; ok.hidden = true; read(); }); ok.hidden = true;
    const read = () => { const d = Math.abs(cal[0].p - cal[1].p); if (!step) out.textContent = 'Put the lines on one large box'; else { const ms = Math.round(d / unit * 200); out.textContent = ms + ' ms' + (ms > 250 ? ' (' + Math.round(60000 / ms) + '/min)' : ''); } };
    const c = B('Calipers', 'Calipers', () => { if (turn) { turn = false; tb.setAttribute('aria-pressed', 'false'); fit(); } if (cal) { cal.forEach(k => k.n.remove()); cal = null; ok.hidden = true; out.textContent = ''; } else { step = 0; ok.hidden = false; const big1 = nat()[0]; cal = [.4, .52].map(k => { const o = {p: ((W * k) - x) / s, n: h('div', {cls: 'cal'})}; let on = false; o.n.onpointerdown = ev => { on = true; o.n.setPointerCapture(ev.pointerId); ev.stopPropagation(); }; o.n.onpointermove = ev => { if (!on) return; o.p = Math.max(0, Math.min(big1, (at(ev)[0] - x) / s)); put(); read(); }; o.n.onpointerup = o.n.onpointercancel = () => on = false; box.append(o.n); return o; }); read(); } c.setAttribute('aria-pressed', !!cal); put(); }); c.setAttribute('aria-pressed', 'false'); tools.append(c, ok, out); }
  const load = () => { box.classList.add('wait'); pic(o.n).then(u => { img.src = u; box.classList.remove('wait'); }, () => { box.classList.remove('wait'); const b = h('button', {cls: 'retry', type: 'button', onclick: () => { b.remove(); load(); }}, 'This tracing did not load. Tap to try again.'); box.append(b); }); };
  if (o.n) { img.width = o.w; img.height = o.h; load(); } img.onload = fit; let w0 = 0; const ro = new ResizeObserver(() => { if (box.clientWidth !== w0) { w0 = box.clientWidth; fit(); } }); ro.observe(box);
  return h('div', {cls: 'vw'}, box, tools, big && o.n ? caption(o.n, o.cap) : null);
}

/* ================= LEARN ================= */
const tile = (t, s, f, done) => h('button', {cls: 'tile' + (done ? ' done' : ''), type: 'button', onclick: f}, h('b', {}, t), h('span', {}, s));
R.learn = v => { v.append(h('h2', {}, 'Learn'), h('div', {cls: 'pics'},
  show(running(), 'Rhythm lab', Object.keys(RH).length + ' moving strips, and the heart that makes them', () => go('lab'), 'wide'), show('lessons', 'Lessons', D.lessons.length + ' topics, tap to reveal the numbers', () => go('lessons')), show('cards', 'Flashcards', CARDS.length + ' cards, spaced out for you', () => go('cards')),
  show('alike', 'Look-alikes', 'AF or flutter, VT or SVT', () => go('compare')), show('steps', 'Step by step', 'Eleven steps on a real tracing', () => go('pathway')), show('twelve', 'Tracings', D.ecgs.length + ' to zoom and measure', () => go('library')),
  show('find', 'Search', 'Any finding, number or question', () => go('search')))); };
function item(id, quiz, plain) { const it = D.knowledge[id]; if (!it) return '';
  return h('div', {cls: 'item'}, h('h3', {}, it.subtopic), h('p', {}, it.body), (it.criteria || []).length ? h('ul', {cls: 'crit'}, it.criteria.map(c => { const n = h('button', {type: 'button', cls: quiz ? 'hide' : '', onclick: () => n.classList.toggle('hide')}, h('b', {}, c.name), h('span', {}, c.value)); return h('li', {}, n); })) : null,
    it.conflict ? h('div', {cls: 'note'}, h('b', {}, 'Two values are in use: '), it.conflict.issue, ['abedin', 'thaler'].map((k, n) => it.conflict[k] ? h('div', {style: 'margin-top:6px'}, h('b', {}, n ? 'The other: ' : 'One: '), it.conflict[k]) : null), it.conflict.note ? h('div', {cls: 'mut', style: 'margin-top:6px'}, it.conflict.note) : null) : null,
    it.lit ? h('div', {cls: 'note'}, h('b', {}, 'LITFL uses another figure: '), it.lit) : null, it.aside ? h('div', {cls: 'note'}, h('b', {}, 'Note: '), it.aside) : null, !plain && K2D[id] ? h('div', {cls: 'row'}, K2D[id].map(k => h('button', {cls: 'link', type: 'button', onclick: () => go('atlas', k)}, 'Atlas: ' + byD[k].t + ' ›'))) : null); }
R.lessons = (v, id) => {
  if (!id) { v.append(back('Learn', 'learn'), h('h2', {}, 'Lessons'), h('p', {cls: 'lede'}, Object.keys(S.seen).length + ' of ' + D.lessons.length + ' opened.'), h('div', {cls: 'tiles'}, D.lessons.map(l => tile(l.topic, l.n_items + (l.n_items === 1 ? ' part, ' : ' parts, ') + l.n_criteria + ' numbers and signs', () => go('lessons', l.lesson_id), S.seen[l.lesson_id])))); return; }
  const l = D.lessons.find(x => x.lesson_id === id), i = D.lessons.indexOf(l); S.seen[id] = true; save(); let q = false; const host = h('div'), t = btn('', () => { q = !q; draw(); }, 'q s'), draw = () => { t.textContent = q ? 'Show all the answers' : 'Hide the answers and test me'; host.replaceChildren(...l.item_ids.map(k => item(k, q)).filter(Boolean)); };
  v.append(back('Lessons', 'lessons'), h('h2', {}, l.topic), h('div', {cls: 'row', style: 'margin:14px 0'}, t), host, D.lessons[i + 1] ? btn('Next: ' + D.lessons[i + 1].topic, () => go('lessons', D.lessons[i + 1].lesson_id)) : ''); draw();
};
const jump = id => { const l = D.lessons.find(x => x.item_ids.includes(id)); go('lessons', l && l.lesson_id); };
R.compare = v => { const cf = Object.keys(D.knowledge).filter(k => D.knowledge[k].conflict); v.append(back('Learn', 'learn'), h('h2', {}, 'Look-alikes'), h('p', {cls: 'lede'}, 'Tap any box to hide it, then see if you can say it.'), ...D.compare.map(k => item(k)).filter(Boolean), h('h2', {cls: 'gap'}, 'Where the numbers differ'), h('p', {cls: 'lede'}, 'Sources do not agree on these. Both values are shown.'), h('div', {cls: 'list'}, cf.map(k => h('button', {cls: 'li', type: 'button', onclick: () => jump(k)}, h('span', {}, D.knowledge[k].conflict.issue, h('em', {}, D.knowledge[k].topic)), '›')))); };
R.pathway = (v, qid) => {
  const steps = D.knowledge['pathway.eleven.steps'].criteria, ps = D.questions.filter(q => q.image && q.src === 'site'), q = byQ[qid || S.path.q] || shuf(ps)[0]; if (S.path.q !== q.qid) S.path = {q: q.qid, i: 0, n: {}}; save();
  const host = h('div'); v.append(back('Learn', 'learn'), h('h2', {}, 'Read it step by step'), h('p', {cls: 'lede'}, 'Eleven steps. Write a word or two at each one.'), viewer(book(q.ecg_id, q.image)), host); draw();
  function draw() { const i = S.path.i; if (i >= steps.length) { host.replaceChildren(h('div', {cls: 'fb'}, h('b', {}, 'The answer'), q.answer + '.'), h('h3', {cls: 'gap'}, 'What you wrote'), h('div', {cls: 'list'}, steps.map((s, j) => h('div', {cls: 'li'}, h('span', {}, S.path.n[j] || 'Nothing written', h('em', {}, s.name.replace(/^Step \d+ - /, '')))))), h('div', {cls: 'row gap'}, btn('Another tracing', () => go('pathway', shuf(ps.filter(z => z !== q))[0].qid)))); return; }
    const s = steps[i], ta = h('textarea', {id: 'step' + i, placeholder: 'What do you see?', 'aria-label': 'Your note', oninput: () => { S.path.n[i] = ta.value; save(); }}); ta.value = S.path.n[i] || '';
    host.replaceChildren(h('div', {cls: 'segs', style: 'margin:18px 0 14px'}, steps.map((_, j) => h('i', {cls: j < i ? 'r' : j === i ? 'n' : ''}))), h('h3', {}, s.name.replace(/^Step \d+ - /, '')), h('p', {cls: 'mut', style: 'margin:6px 0 12px'}, s.value), ta, h('div', {cls: 'row', style: 'margin-top:14px'}, i ? btn('Back', () => { S.path.i--; save(); draw(); }, 'q') : '', btn(i === steps.length - 1 ? 'See the answer' : 'Next step', () => { S.path.i++; save(); draw(); }))); }
};
const CARDS = Object.values(D.knowledge).flatMap(it => (it.criteria || []).map((c, n) => ({id: it.id + '#' + n, q: c.name, a: c.value, t: it.topic, s: it.subtopic}))).concat(L.dx.map(d => ({id: 'LI#' + d.id, q: d.t + ': what do you look for?', a: d.look, t: 'Atlas: ' + L.groups.find(g => g.k === d.g).t, s: 'Atlas', c: 'LITFL ECG Library'})));
R.cards = v => {
  const due = t => CARDS.filter(c => (!t || c.t === t) && (!S.cards[c.id] || (S.cards[c.id].due || 0) <= Date.now())), sel = h('select', {id: 'deck', 'aria-label': 'Topic', onchange: () => start()}, h('option', {value: ''}, 'All topics'), [...new Set(CARDS.map(c => c.t))].sort().map(t => h('option', {value: t}, t))), host = h('div'); let deck, i, n;
  v.append(back('Learn', 'learn'), h('h2', {}, 'Flashcards'), h('p', {cls: 'lede'}, CARDS.length + ' cards. Tap to flip, then say how it went.'), sel, host); start();
  function start() { deck = shuf(due(sel.value)); i = 0; n = 0; draw(); }
  function draw() { const c = deck[i]; if (!c) { host.replaceChildren(h('div', {cls: 'end gap'}, h('h2', {}, n ? 'Deck done.' : 'Nothing due here.'), h('p', {cls: 'mut'}, n ? n + ' cards reviewed.' : 'Come back later, or choose another topic.'))); if (n) burst(innerWidth / 2, innerHeight * .4, 60, 420); return; }
    const d = c.id.slice(0, 3) === 'LI#' ? byD[c.id.slice(3)] : null, strip = () => { const s = svg(wave.strip, '0 0 600 96'); s.setAttribute('preserveAspectRatio', 'xMidYMid slice'); return h('span', {cls: 'sk top'}, s); };
    const inn = h('button', {type: 'button', 'aria-label': 'Flip the card', onclick: () => { inn.classList.toggle('on'); g.style.visibility = 'visible'; beep(600, .05, 0, .05); }}, h('div', {cls: 'face'}, strip(), h('div', {cls: 'mid'}, h('span', {}, c.s), h('b', {}, c.q), h('span', {}, 'Tap to flip'))), h('div', {cls: 'face' + (d ? ' duet' : '')}, d ? sketch(d.id) : null, h('div', {cls: 'mid'}, Array.isArray(c.a) ? h('ul', {}, c.a.map(x => h('li', {}, x))) : h('b', {}, c.a), c.c ? h('span', {}, c.c) : null))), fl = h('div', {cls: 'flip'}, inn);
    const g = h('div', {cls: 'grades', style: 'visibility:hidden'}, ['Again', 'Hard', 'Good', 'Easy'].map((t, k) => btn(t, () => { grade(c, k); n++; if (!k) deck.push(c); i++; draw(); }, k === 2 ? 's' : 'q s'))); host.replaceChildren(fl, g, h('p', {cls: 'mut sm', style: 'text-align:center;margin-top:14px'}, (deck.length - i) + ' left')); if (fl.animate && !still) fl.animate([{transform: 'translateX(60px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 260, easing: 'ease-out'}); }
  function grade(c, k) { const s = S.cards[c.id] || {n: 0, ease: 2.4}; if (!k) { s.n = 0; s.ease = Math.max(1.3, s.ease - .2); } else { s.n++; s.ease = Math.min(3, s.ease + (k - 2) * .12); } s.due = Date.now() + (s.n === 0 ? 0 : s.n === 1 ? 1 : Math.min(365, Math.round(Math.pow(s.ease, s.n - 1)))) * 864e5; S.cards[c.id] = s; save(); }
};
R.search = v => {
  const out = h('div'), q = h('input', {type: 'search', id: 'q', placeholder: 'Wenckebach, QTc, posterior…', 'aria-label': 'Search', oninput: () => {
    const t = q.value.trim().toLowerCase(); if (t.length < 2) return out.replaceChildren(); const has = (...x) => x.join(' ').toLowerCase().includes(t), r = [], st = state();
    const dx = L.dx.filter(d => has(d.t, d.one, ...d.look, ...d.know, d.alike || '', ...(EX[d.id] || {p: []}).p)).sort((a, b) => has(b.t) - has(a.t));
    Object.values(D.knowledge).forEach(k => { if (has(k.topic, k.subtopic, k.body, ...(k.criteria || []).map(c => c.name + ' ' + c.value))) r.push([k.subtopic, 'Lesson: ' + k.topic, () => jump(k.id)]); });
    L.cases.forEach(c => { if (has(c.v, 'case ' + c.n) || st[c.qid] != null && has(c.nm, c.why, c.pearl)) r.push([c.v, 'Case ' + c.n + (st[c.qid] ? ': ' + c.nm : ''), () => round([c.qid])]); });
    D.questions.forEach(x => { if (has(x.stem, x.answer, nm(x))) r.push([nm(x), x.image ? 'Tracing, answer hidden until you try it' : x.stem, () => round([x.qid])]); });
    D.ecgs.forEach(e => { if (has(tn(e.ecg_id))) r.push([tn(e.ecg_id), 'Zoom and measure', () => go('library', e.ecg_id)]); });
    out.replaceChildren(h('p', {cls: 'mut', style: 'margin:14px 0 10px'}, dx.length + r.length ? dx.length + r.length + ' found' : 'Nothing found. Try a shorter word.'), dx.length ? h('div', {cls: 'plates'}, dx.slice(0, 12).map(plate)) : '', h('div', {cls: 'list'}, r.slice(0, 60).map(x => h('button', {cls: 'li', type: 'button', onclick: x[2]}, h('span', {}, x[0], h('em', {}, x[1])), '›')))); }});
  v.append(back('Learn', 'learn'), h('h2', {style: 'margin-bottom:14px'}, 'Search'), q, out);
};
R.library = (v, id) => {
  if (id && byE[id]) { const e = byE[id], qs = D.questions.filter(q => q.ecg_id === id); v.append(back('Tracings', 'library'), h('h2', {}, tn(id)), e.quality === 'suitable' ? '' : h('p', {cls: 'lede'}, 'The quality of this one is limited.'), viewer(book(id)), h('div', {cls: 'row gap'}, qs.map(q => btn('Try its question', () => round([q.qid])))), h('p', {cls: 'mut sm gap'}, e.caliper_enabled ? 'For calipers: set one large box on this tracing first.' : 'No calipers here: the scan is too coarse to measure.')); return; }
  let lim = 40; const l = D.ecgs, g = h('div', {cls: 'thumbs', style: 'margin-top:18px'}), more = h('div', {cls: 'row gap'});
  const draw = () => { g.replaceChildren(...l.slice(0, lim).map(e => h('button', {cls: 'thumb', type: 'button', onclick: () => go('library', e.ecg_id)}, h('img', {src: IMG + e.file, loading: 'lazy', alt: ''}), h('span', {}, tn(e.ecg_id))))); more.replaceChildren(l.length > lim ? btn('Show ' + Math.min(40, l.length - lim) + ' more', () => { lim += 40; draw(); }, 'q') : ''); };
  v.append(back('Learn', 'learn'), h('h2', {}, 'Tracings'), g, more); draw();
};
/* ================= PROGRESS ================= */
R.me = v => {
  const st = state(), a = S.attempts, ds = days(), num = (n, t) => { const b = h('b', {}, String(n)); const m = String(n).match(/^(\d+)(.*)$/); if (m && +m[1] && !still) { const t0 = performance.now(), f = z => { const k = Math.min(1, Math.max(0, (z - t0) / 800)); b.textContent = Math.round(m[1] * (1 - Math.pow(1 - k, 3))) + m[2]; if (k < 1 && b.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); } return h('div', {}, b, h('span', {cls: 'mut'}, t)); };
  v.append(h('h2', {}, 'Your progress'), h('div', {cls: 'nums'}, num(Object.keys(st).length, 'questions tried'), num(pct(right(), a.length) + '%', 'of answers right'), num(S.best, 'best run in a row'), num(ds.n, ds.n === 1 ? 'day in a row' : 'days in a row'), num(L.cases.filter(c => st[c.qid]).length + ' of ' + L.cases.length, 'patients solved'), num(Object.keys(S.dx).filter(k => byD[k]).length + ' of ' + L.dx.length, 'atlas pages opened')));
  const tp = h('div', {}, h('h3', {}, 'By topic')); TOPICS.forEach(t => { const x = a.filter(z => byQ[z.qid] && byQ[z.qid].topics.includes(t)); if (!x.length) return; const p = pct(x.filter(z => z.correct).length, x.length), b = h('i', {style: 'width:0'}); requestAnimationFrame(() => requestAnimationFrame(() => b.style.width = p + '%')); tp.append(h('button', {type: 'button', style: 'display:block;width:100%;padding:9px 0', onclick: () => round(pick({topic: t, n: 10}))}, h('div', {cls: 'split'}, h('span', {}, t), h('b', {}, p + '% of ' + x.length)), h('div', {cls: 'bar'}, b))); });
  if (a.length) v.append(tp); v.append(h('div', {cls: 'gap'}, map()));
  if (S.marks.length) v.append(h('div', {cls: 'row gap'}, btn('Play the ' + S.marks.length + ' you marked', () => round(S.marks.filter(i => byQ[i])))));
};
R.settings = v => {
  const a = S.attempts;
  v.append(h('h2', {}, 'Settings'));
  const wipe = (title, body, f, yes, done) => ask(title, body, yes || 'Clear', () => { const old = JSON.stringify(S); f(); combo = 0; vital(); save(); look(); go('settings'); toast(done || 'Cleared.', 'Undo', () => { S = Object.assign(blank(), JSON.parse(old)); save(); look(); go('settings'); }); }, yes && 'Cancel');
  const snd = btn('', () => { S.sound = !S.sound; save(); lab(); beep(880, .12); }, 'q s'), lk = btn('', () => { S.look = S.look === 'dark' ? 'light' : 'dark'; save(); look(); lab(); }, 'q s'), lab = () => { snd.textContent = S.sound ? 'Sound is on' : 'Sound is off'; lk.textContent = S.look === 'dark' ? 'Switch to light' : 'Switch to dark'; }; lab();
  const ta = h('textarea', {id: 'mv', placeholder: 'Paste the copied text here', 'aria-label': 'Progress to restore'});
  v.append(h('div', {cls: 'gap'}, h('h3', {style: 'margin-bottom:12px'}, 'Sound and look'), h('div', {cls: 'row'}, snd, lk)));
  /* how to take progress to another device: each step stands beside the button it is about */
  const copy = btn('Copy my progress', () => { const t = JSON.stringify(S); const bad = () => { ta.value = t; ta.select(); toast('Copying is blocked here. The text is in the box: copy it from there.'); }; try { navigator.clipboard.writeText(t).then(() => toast('Copied. Now do step 2.'), bad); } catch (e) { bad(); } }, 'q s');
  const put = btn('Restore', () => { let o; try { o = JSON.parse(ta.value); if (!Array.isArray(o.attempts)) throw 0; } catch (e) { toast('That is not copied progress. Copy it again and paste all of it.'); return; } const k = o.attempts.length + (o.attempts.length === 1 ? ' answer' : ' answers'), here = S.attempts.length; wipe(here ? 'Replace the progress here?' : 'Bring your progress here?', here ? k + ' will replace the ' + here + ' saved here.' : k + ' will be saved on this device.', () => { S = Object.assign(blank(), o); }, here ? 'Replace' : 'Restore', 'Your progress is here.'); }, 'q s');
  const step = (n, ...t) => h('li', {}, h('i', {}, String(n)), h('span', {}, ...t)), key = t => h('b', {}, t);
  v.append(h('div', {cls: 'gap'}, h('h3', {}, 'Move to another device'),
    h('p', {cls: 'mut', style: 'margin:6px 0 16px;max-width:66ch'}, 'Your answers are saved in this browser. Close the site, come back, and they are still here. Another phone or laptop starts from zero. To carry on there:'),
    h('div', {cls: 'mv'},
      h('section', {}, h('h4', {}, 'On this device'), h('ol', {}, step(1, 'Press ', key('Copy my progress'), '. It copies one long line of text.'), step(2, 'Paste the text in Notes, or in an email to yourself.')), copy, h('p', {cls: 'mut sm'}, 'Keep the text as a backup too. You lose your progress if you clear the browser’s data or use a private window, and Safari may clear it after a week without a visit.')),
      h('section', {}, h('h4', {}, 'On the other device'), h('ol', {}, step(3, 'Open this site and go to Settings.'), step(4, 'Paste all of the text in this box, then press ', key('Restore'), '.')), ta, put, h('p', {cls: 'mut sm'}, 'This replaces what is saved on that device.')))));
  const n = a.length, ts = TESTS.filter(t => a.some(z => z.test === t)), sel = h('select', {id: 'rt', 'aria-label': 'Test to reset', style: 'width:auto;flex:1'}, ts.map(t => h('option', {value: t}, t.replace('Self-Assessment ', '')))), li = (t, s, f, d) => h('button', {cls: 'li', type: 'button', disabled: d, style: d ? 'opacity:.45' : '', onclick: f}, h('span', {}, t, h('em', {}, s)), '›');
  v.append(h('div', {cls: 'gap'}, h('h3', {}, 'Start again'), h('div', {cls: 'list'}, li('Reset all my answers', n ? n + ' answers. Marks, flashcards and lessons stay.' : 'No answers saved yet.', () => wipe('Reset all answers?', n + ' saved answers will be cleared. Marks, flashcards and lessons stay.', () => { S.attempts = []; S.streak = S.best = 0; S.round = null; S.last = null; }), !n), li('Reset the flashcards', Object.keys(S.cards).length + ' cards started.', () => wipe('Reset the flashcards?', 'Every card will be due again.', () => { S.cards = {}; }), !Object.keys(S.cards).length), li('Clear everything', 'Answers, marks, flashcards, points and lessons.', () => wipe('Clear everything?', 'This empties all your progress in this browser.', () => { S = Object.assign(blank(), {look: S.look, sound: S.sound}); }))), ts.length ? h('div', {cls: 'row', style: 'margin-top:14px'}, sel, btn('Reset this test', () => wipe('Reset ' + sel.value + '?', a.filter(z => z.test === sel.value).length + ' answers will be cleared.', () => { const t = sel.value; S.attempts = S.attempts.filter(z => z.test !== t); S.round = null; }), 'q s')) : null));
  v.append(h('div', {cls: 'gap'}, h('h3', {}, 'About'), h('div', {cls: 'list'}, h('button', {cls: 'li', type: 'button', onclick: () => go('credits')}, h('span', {}, 'Picture credits', h('em', {}, 'Who the pictures belong to.')), '›'))));
};
R.credits = v => {
  const by = {}, put = (n, t, f) => { const o = L.img[n][3]; if (o) ((by[o] = by[o] || {n: new Set(), at: new Map()}).n.add(n), by[o].at.set(t, f)); };
  L.dx.forEach(d => d.im.forEach(([n]) => put(n, d.t, () => go('atlas', d.id)))); L.cases.forEach(c => c.im.concat(c.more || []).forEach(([n]) => put(n, 'Case ' + c.n, () => round([c.qid]))));
  const l = Object.keys(by).sort((a, b) => a.replace(/^\W+/, '').localeCompare(b.replace(/^\W+/, ''))), k = l.reduce((a, o) => a + by[o].n.size, 0);
  v.append(back('Settings', 'settings'), h('h2', {}, 'Picture credits'), h('p', {cls: 'lede'}, 'These ' + k + ' pictures belong to the people and journals named here. LITFL shows them in its library. Pictures marked “LITFL ECG Library” belong to LITFL, ' + L.meta.licence + '.'),
    h('div', {cls: 'list gap'}, l.map(o => h('div', {cls: 'li who'}, h('span', {}, o, h('em', {}, [...by[o].at].flatMap(([t, f], i) => [i ? ', ' : null, h('button', {cls: 'link', type: 'button', onclick: f}, t)])))))));
};
const look = () => { document.documentElement.dataset.look = S.look === 'dark' ? 'dark' : 'light'; };
look(); vital(); open(location.hash.slice(1) || 'home');
})();
