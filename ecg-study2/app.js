/* ECG Study. Plain JavaScript, no build step; runs over HTTP and from a file. */
(function () {
'use strict';
const D = window.ECG_DATA, {Sim, R: RH} = window.ECG_SIM, KEY = 'ecgstudy.v2';
const IMG = window.ECG_IMG || 'images/';
const byQ = Object.fromEntries(D.questions.map(q => [q.qid, q])), byE = Object.fromEntries(D.ecgs.map(e => [e.ecg_id, e]));
const TESTS = [...new Set(D.questions.map(q => q.test))].sort(), TOPICS = [...new Set(D.questions.flatMap(q => q.topics))].sort();
const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- saved state: the key and fields from earlier versions still load ---------- */
const blank = () => ({attempts: [], notes: {}, marks: [], seen: {}, cards: {}, streak: 0, best: 0, last: null, look: 'light', sound: false, swipes: 0, sprint: 0, path: {}, lab: 0, round: null});
let S = blank();
try { Object.assign(S, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- helpers ---------- */
function h(tag, a, ...kids) {
  const n = document.createElement(tag);
  for (const k in a || {}) { const v = a[k]; if (v == null || v === false) continue;
    if (k === 'cls') n.className = v; else if (k.startsWith('on')) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? '' : v); }
  n.append(...kids.flat().filter(x => x != null && x !== false)); return n;
}
const SV = 'http://www.w3.org/2000/svg';
function svg(markup, vb, cls) { const s = document.createElementNS(SV, 'svg'); s.setAttribute('viewBox', vb); if (cls) s.setAttribute('class', cls); s.setAttribute('aria-hidden', 'true'); s.innerHTML = markup; return s; }
const IC = {home: '<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>', play: '<path d="M7 4l13 8-13 8z"/>', lab: '<path d="M2 12h5l3-8 4 16 3-8h5"/>', learn: '<path d="M4 4h7v16H4zM13 4h7v16h-7z"/>', me: '<path d="M5 21v-8M12 21V4M19 21V9"/>',
  swipe: '<path d="M7 8L3 12l4 4M17 8l4 4-4 4M3 12h18"/>', clock: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>', again: '<path d="M4 12a8 8 0 108-8H6M9 1L6 4l3 3"/>', card: '<path d="M3 7h13v13H3zM7 3h14v13"/>'};
const ic = k => svg(IC[k], '0 0 24 24');
const shuf = a => { a = a.slice(); for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pct = (a, b) => b ? Math.round(a / b * 100) : 0;
const cite = c => { if (!c) return ''; const b = D.meta.books[c.book]; return b.authors + ', ' + b.edition + ' ed., ' + (c.printed_page ? 'p. ' + c.printed_page : 'PDF p. ' + c.pdf_page); };
const btn = (t, f, c) => h('button', {cls: 'btn ' + (c || ''), type: 'button', onclick: f}, t);
const day = t => { const d = new Date(t); return d.getFullYear() + '-' + d.getMonth() + '-' + d.getDate(); };
const state = () => { const m = {}; S.attempts.forEach(a => { if (a.correct != null) m[a.qid] = a.correct; }); return m; };
const right = () => S.attempts.filter(a => a.correct).length;
const xp = () => right() * 10 + S.swipes * 4 + S.lab * 4;
const level = () => { const x = xp(); let l = 1, need = 60, base = 0; while (x >= base + need) { base += need; l++; need += 40; } return {l, p: (x - base) / need, left: need - (x - base)}; };
function days() { const set = new Set(S.attempts.map(a => day(a.t))); let n = 0, d = new Date(); if (!set.has(day(d))) d.setDate(d.getDate() - 1); while (set.has(day(d))) { n++; d.setDate(d.getDate() - 1); } return {n, set}; }
let tT; function toast(msg, act, f) { const t = document.getElementById('toast'); t.replaceChildren(h('span', {}, msg), act ? h('button', {type: 'button', onclick: () => { t.className = ''; f(); }}, act) : ''); t.className = 'on'; clearTimeout(tT); tT = setTimeout(() => t.className = '', act ? 8000 : 2600); }
const dlg = document.getElementById('dlg');
function ask(title, body, yes, f) { dlg.className = ''; dlg.replaceChildren(h('h3', {}, title), h('p', {cls: 'mut'}, body), h('div', {cls: 'row'}, btn(yes, () => { dlg.close(); f(); }, 'red'), btn('Keep it', () => dlg.close(), 'q'))); dlg.showModal(); }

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
const view = document.getElementById('view'), NAV = [['home', 'Home'], ['play', 'Play'], ['lab', 'Rhythms'], ['learn', 'Learn'], ['me', 'Progress']];
const PARENT = {lessons: 'learn', compare: 'learn', pathway: 'learn', cards: 'learn', search: 'learn', library: 'learn', about: 'learn'};
const R = {}; let off = null;
function go(tab, arg) {
  if (off) { off(); off = null; } document.body.classList.remove('focus'); if (dlg.open) dlg.close();
  document.querySelectorAll('#nav button').forEach(b => b.setAttribute('aria-current', b.dataset.t === (PARENT[tab] || tab)));
  view.replaceChildren(); view.classList.remove('in'); R[tab](view, arg); void view.offsetWidth; view.classList.add('in'); scrollTo(0, 0);
}
NAV.forEach(([k, t]) => document.getElementById('nav').append(h('button', {type: 'button', 'data-t': k, onclick: () => go(k)}, ic(k), t)));
document.getElementById('brand').onclick = () => go('home');
const back = (t, to) => h('button', {cls: 'link', type: 'button', onclick: () => go(to)}, '← ' + t);

function ring(p, label, r) { const c = 2 * Math.PI * 40, s = svg('<circle cx="50" cy="50" r="40"/><circle class="v" cx="50" cy="50" r="40"/><text x="50" y="50"></text>', '0 0 100 100', 'ring'), v = s.querySelector('.v'); s.querySelector('text').textContent = label; v.style.strokeDasharray = c; v.style.strokeDashoffset = c; if (r) v.style.stroke = r; requestAnimationFrame(() => requestAnimationFrame(() => v.style.strokeDashoffset = c * (1 - Math.max(.001, p)))); return s; }
function monitor(sim, hint, onE) { const tag = h('div', {cls: 'tag'}, RH[sim.kind].n), cv = h('canvas', {role: 'img', 'aria-label': 'Live drawn rhythm strip'}), box = h('div', {cls: 'mon'}, cv, tag, hint && h('div', {cls: 'hint'}, hint)); requestAnimationFrame(() => sim.mount(cv, e => { if (e.k === 'QRS' || e.k === 'V') beep(e.k === 'V' ? 520 : 880, .07, 0, .05); onE && onE(e); }, still)); return {box, cv, tag}; }

/* ================= HOME ================= */
R.home = v => {
  const sim = new Sim(), st = state(), wrong = Object.values(st).filter(x => !x).length, L = level(), ds = days(), today = S.attempts.filter(a => day(a.t) === day(Date.now())).length;
  const m = monitor(sim, 'Tap the strip'); let tapT;
  m.cv.onclick = () => { sim.ectopic(); buzz(15); m.tag.textContent = 'You added a premature ventricular beat'; clearTimeout(tapT); tapT = setTimeout(() => m.tag.textContent = RH.sinus.n, 3800); if (still) { sim.tick(.8); sim.redraw(); } };
  v.append(h('div', {cls: 'hero'}, h('div', {}, h('h1', {}, today ? 'Good rhythm. Keep it going.' : 'Read one tracing today.'), h('p', {cls: 'lede', style: 'margin-bottom:0'}, D.questions.length + ' questions, a beating strip, and ' + D.ecgs.length + ' tracings.')), m.box));
  const g = h('div', {cls: 'go'});
  if (S.round) g.append(h('button', {type: 'button', onclick: () => resume()}, ic('play'), h('b', {}, 'Continue your round'), h('span', {}, 'Question ' + (S.round.i + 1) + ' of ' + S.round.ids.length)));
  else g.append(h('button', {type: 'button', onclick: () => round(pick({n: 10}))}, ic('play'), h('b', {}, 'Play 10 questions'), h('span', {}, 'New ones first, then the ones you missed')));
  g.append(h('button', {type: 'button', onclick: swipe}, ic('swipe'), h('b', {}, 'Swipe'), h('span', {}, 'Right if the finding is there, left if not')),
    h('button', {type: 'button', onclick: sprint}, ic('clock'), h('b', {}, '90-second sprint'), h('span', {}, S.sprint ? 'Your best: ' + S.sprint : 'How many can you read?')),
    h('button', {type: 'button', onclick: () => go('lab', 'guess')}, ic('lab'), h('b', {}, 'Name the rhythm'), h('span', {}, 'A moving strip, four choices')),
    h('button', {type: 'button', onclick: () => go('cards')}, ic('card'), h('b', {}, 'Flashcards'), h('span', {}, 'Flip, then grade yourself')),
    wrong ? h('button', {type: 'button', onclick: () => round(pick({n: 10, only: 'wrong'}))}, ic('again'), h('b', {}, 'Fix your misses'), h('span', {}, wrong + ' waiting')) : h('button', {type: 'button', onclick: () => go('library')}, ic('learn'), h('b', {}, 'Tracing library'), h('span', {}, D.ecgs.length + ' to zoom into')));
  v.append(g);
  const wk = h('div', {cls: 'week', 'aria-label': 'Days you practised in the last week'}); for (let i = 6; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); wk.append(h('i', {cls: (ds.set.has(day(d)) ? 'on ' : '') + (i ? '' : 'now')}, 'SMTWTFS'[d.getDay()])); }
  v.append(h('div', {cls: 'level'}, ring(L.p, 'L' + L.l), h('div', {}, h('h3', {}, ds.n > 1 ? ds.n + ' days in a row' : 'Level ' + L.l), h('p', {cls: 'mut sm'}, L.left + ' points to level ' + (L.l + 1) + '. ' + today + ' answered today.'), wk)), map());
};
function map() {
  const st = state(), box = h('div', {cls: 'map'}, h('h3', {}, 'Every question, one square each'), h('div', {cls: 'key'}, h('span', {}, 'Green: right last time'), h('span', {}, 'Red, notched: missed'), h('span', {}, 'Grey: not tried')));
  TESTS.forEach(t => { const d = h('div', {cls: 'dots'}); D.questions.filter(q => q.test === t).forEach(q => { const n = q.qid.slice(5), s = st[q.qid]; d.append(h('button', {type: 'button', cls: s == null ? '' : s ? 'r' : 'w', 'aria-label': 'Question ' + n + (s == null ? ', not tried' : s ? ', right' : ', missed'), title: n, onclick: () => round([q.qid])})); }); box.append(h('section', {}, h('b', {}, t.replace('Self-Assessment ', '')), d)); }); return box;
}

/* ================= PLAY ================= */
const F = {topic: '', test: '', only: '', n: 10};
function pool(o) { const st = state(); return D.questions.filter(q => (!o.topic || q.topics.includes(o.topic)) && (!o.test || q.test === o.test) && (!o.only || (o.only === 'new' ? st[q.qid] == null : o.only === 'wrong' ? st[q.qid] === false : o.only === 'marks' ? S.marks.includes(q.qid) : !!q.image))); }
function pick(o) { const st = state(), p = shuf(pool(o)), rank = q => st[q.qid] == null ? 0 : st[q.qid] ? 2 : 1; return p.sort((a, b) => rank(a) - rank(b)).slice(0, o.n || 999).map(q => q.qid); }
R.play = v => {
  v.append(h('h2', {}, 'Build your round'), h('p', {cls: 'lede'}, 'Pick what you want to work on, or just press start.'));
  const box = h('div'), start = btn('', () => round(pick(F)));
  const groups = [['topic', 'Topic', [['', 'Everything'], ...TOPICS.map(t => [t, t])]], ['test', 'From', [['', 'All six tests'], ...TESTS.map(t => [t, t.replace('Self-Assessment ', '')])]], ['only', 'Which ones', [['', 'New first'], ['wrong', 'Ones I missed'], ['marks', 'Marked'], ['img', 'Tracings only']]], ['n', 'How many', [[5, '5'], [10, '10'], [20, '20'], [999, 'All']]]];
  const draw = () => { const n = Math.min(F.n, pool(F).length); start.textContent = n ? 'Start ' + n + (n === 1 ? ' question' : ' questions') : 'Nothing matches'; start.disabled = !n; box.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', String(F[c.dataset.g]) === c.dataset.v)); };
  groups.forEach(([k, t, o]) => box.append(h('h3', {style: 'margin:20px 0 10px'}, t), h('div', {cls: 'chips'}, o.map(([val, l]) => h('button', {cls: 'chip', type: 'button', 'data-g': k, 'data-v': val, onclick: () => { F[k] = val; draw(); }}, l)))));
  v.append(box, h('div', {cls: 'dock', style: 'position:static;margin-top:22px'}, start), h('div', {cls: 'go', style: 'margin-top:26px'}, h('button', {type: 'button', onclick: swipe}, ic('swipe'), h('b', {}, 'Swipe'), h('span', {}, 'Is the finding there or not?')), h('button', {type: 'button', onclick: sprint}, ic('clock'), h('b', {}, '90-second sprint'), h('span', {}, S.sprint ? 'Your best: ' + S.sprint : 'Fast reading')), h('button', {type: 'button', onclick: () => go('lab', 'guess')}, ic('lab'), h('b', {}, 'Name the rhythm'), h('span', {}, 'A moving strip')))); draw();
};
function record(q, ok) { S.attempts.push({qid: q.qid, test: q.test, correct: ok, t: Date.now()}); S.streak = ok ? S.streak + 1 : 0; S.best = Math.max(S.best, S.streak); S.last = q.qid; combo = ok ? combo + 1 : 0; save(); vital(); }
const UP = ['Right.', 'Got it.', 'Well read.', 'Yes.'], PULSE = {r: 'M0 24h120l8-6 8 6h20l6 6 10-28 9 40 7-18h26q10-14 20 0h110l8-6 8 6h20l6 6 10-28 9 40 7-18h26q10-14 20 0h142', w: 'M0 24h120l8-6 8 6h20l6 6 10-28 9 40 7-18h26q10-14 20 0h366'};
function whole(t) { document.body.classList.add('focus'); view.replaceChildren(); view.classList.remove('in'); if (off) { off(); off = null; } const p = h('div', {cls: 'play'}); view.append(p); scrollTo(0, 0); return p; }
function resume() { const r = S.round; r.ids = r.ids.filter(i => byQ[i]); if (r.i >= r.ids.length) { S.round = null; save(); go('home'); } else round(r.ids, r); }
function round(ids, keep) {
  if (!ids.length) { toast('Nothing to play there yet'); return; }
  const r = keep || {ids, i: 0, res: [], cut: 2}; combo = 0; vital(); show();
  function show() {
    S.round = ids.length > 1 ? r : S.round; save();
    const q = byQ[ids[r.i]], p = whole(), segs = h('div', {cls: 'segs', role: 'img', 'aria-label': 'Question ' + (r.i + 1) + ' of ' + ids.length}, ids.slice(0, 40).map((_, i) => h('i', {cls: r.res[i] == null ? (i === r.i ? 'n' : '') : r.res[i] ? 'r' : 'w'}))), cb = h('div', {cls: 'combo'}, combo > 1 ? '×' + combo : '');
    p.append(h('div', {cls: 'playbar'}, h('button', {cls: 'x', type: 'button', 'aria-label': 'Leave the round', onclick: () => go('home')}, '×'), segs, cb));
    if (q.image) p.append(viewer(q.ecg_id, q.image)); p.append(h('h2', {}, q.stem));
    const opts = h('div', {cls: 'opts'}), out = h('div'), dock = h('div', {cls: 'dock'}); let done = false;
    q.options.forEach(o => opts.append(h('button', {cls: 'opt', type: 'button', 'data-l': o.letter, onclick: e => answer(o.letter, e)}, h('i', {}, o.letter.toUpperCase()), h('span', {}, o.text))));
    const mk = btn(S.marks.includes(q.qid) ? 'Marked' : 'Mark', () => { const k = S.marks.indexOf(q.qid); k < 0 ? S.marks.push(q.qid) : S.marks.splice(k, 1); save(); mk.textContent = k < 0 ? 'Marked' : 'Mark'; }, 'q');
    const cut = btn('Remove two (' + r.cut + ' left)', () => { r.cut--; save(); shuf(q.options.filter(o => o.letter !== q.correct)).slice(0, q.options.length - 2).forEach(o => { const b = opts.querySelector('[data-l=' + o.letter + ']'); b.disabled = true; b.dataset.s = 'gone'; }); cut.disabled = true; }, 'q'); cut.disabled = !r.cut || q.options.length < 4;
    dock.append(mk, cut); p.append(opts, out, dock);
    function answer(l) {
      if (done) return; done = true; const ok = l === q.correct; r.res[r.i] = ok; record(q, ok);
      opts.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.dataset.s = b.dataset.l === q.correct ? 'right' : b.dataset.l === l ? 'wrong' : 'dim'; });
      segs.children[r.i] && (segs.children[r.i].className = ok ? 'r' : 'w'); cb.textContent = combo > 1 ? '×' + combo : ''; if (combo > 1) cb.classList.add('up');
      if (ok) { const b = opts.querySelector('[data-s=right] i').getBoundingClientRect(); burst(b.left + 16, b.top + 16, 16 + Math.min(40, combo * 6), 330); beep(660 + 60 * Math.min(8, combo), .12); beep(990 + 60 * Math.min(8, combo), .16, .09); buzz(20); } else { beep(190, .25); buzz([40, 40, 40]); }
      out.append(h('div', {cls: 'fb' + (ok ? '' : ' no')}, svgPulse(ok), h('b', {}, ok ? (combo > 2 ? combo + ' in a row.' : UP[Math.random() * 4 | 0]) : 'Not this one.'), h('div', {}, 'The book: ' + q.answer + '.'), h('div', {cls: 'src'}, cite(q.cite) + '. ' + (q.src === 'book' ? 'The book’s own choices.' : 'Choices written for this site from look-alikes.')), h('button', {cls: 'link', type: 'button', onclick: () => { S.attempts = S.attempts.filter(a => a.qid !== q.qid); r.res[r.i] = null; r.res.length = r.i; combo = 0; vital(); save(); show(); }}, 'Clear my answer and try again')));
      const last = r.i + 1 >= ids.length, nx = btn(last ? (ids.length > 1 ? 'See how you did' : 'Done') : 'Next', () => { r.i++; if (last) { S.round = ids.length > 1 ? null : S.round; save(); ids.length > 1 ? finish(r) : go('home'); } else show(); });
      dock.replaceChildren(mk, nx); r.i++; if (ids.length > 1) { S.round = last ? null : r; save(); } r.i--;
      nx.focus({preventScroll: true}); out.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'center'});
    }
    const key = e => { if (dlg.open || e.metaKey || e.ctrlKey) return; const n = '1234'.indexOf(e.key); if (n >= 0 && q.options[n] && !done) { const b = opts.children[n]; if (!b.disabled) b.click(); } }; addEventListener('keydown', key); off = () => removeEventListener('keydown', key);
  }
}
function svgPulse(ok) { return (() => { const s = svg('<path d="' + PULSE[ok ? 'r' : 'w'] + '"/>', '0 0 600 48', 'pulse ' + (ok ? 'r' : 'w')); s.setAttribute('preserveAspectRatio', 'xMinYMid slice'); return s; })(); }
function finish(r) {
  const n = r.ids.length, k = r.res.filter(Boolean).length, p = whole(), miss = r.ids.filter((_, i) => !r.res[i]);
  p.append(h('div', {cls: 'end'}, ring(k / n, k + '/' + n, k / n >= .8 ? 'var(--ok)' : ''), h('h2', {}, k === n ? 'Every one right.' : k / n >= .7 ? 'Strong round.' : 'Good work. The misses are the useful part.'), h('p', {cls: 'mut'}, '+' + k * 10 + ' points. You are at level ' + level().l + '.'),
    miss.length ? btn('Replay the ' + miss.length + ' you missed', () => round(shuf(miss))) : btn('Another 10', () => round(pick({...F, n: 10}))), miss.length ? btn('Another 10', () => round(pick({...F, n: 10})), 'q') : null, btn('Home', () => go('home'), 'q')));
  if (miss.length) p.append(h('div', {cls: 'miss'}, h('h3', {}, 'What you missed'), h('div', {cls: 'list'}, miss.map(i => h('button', {cls: 'li', type: 'button', onclick: () => round([i])}, h('span', {}, byQ[i].options.find(o => o.letter === byQ[i].correct).text, h('em', {}, i.slice(5) + ', ' + byQ[i].topics[0])), '›')))));
  if (k / n >= .7) { for (let i = 0; i < 4; i++) setTimeout(() => burst(innerWidth * (.2 + .2 * i), innerHeight * .3, 34, 430), i * 170); [523, 659, 784, 1047].forEach((f, i) => beep(f, .2, i * .11)); }
}

/* ---------- swipe ---------- */
function swipe() {
  const deck = shuf(D.questions.filter(q => q.claim && q.image)).slice(0, 10); let i = 0, k = 0; const res = []; combo = 0; vital(); show();
  function show() {
    if (i >= deck.length) return end(); const q = deck[i], truth = Math.random() < .5, rt = q.options.find(o => o.letter === q.correct).text, claim = truth ? rt : shuf(q.options.filter(o => o.letter !== q.correct))[0].text;
    const p = whole(), t = h('div', {cls: 'stamp t'}, 'Yes'), f = h('div', {cls: 'stamp f'}, 'No'), c = h('div', {cls: 'card3'}, h('img', {src: IMG + q.image, alt: 'Tracing ' + q.ecg_id, draggable: 'false'}), t, f, h('p', {}, claim)), box = h('div', {cls: 'deck'}, c);
    const y = btn('Yes, it is', () => fly(true)), n = btn('No', () => fly(false), 'q');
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
      setTimeout(() => { dx = 0; mv(); t.style.opacity = f.style.opacity = 0; i++; y.parentNode.replaceWith(h('div', {}, h('div', {cls: 'fb' + (ok ? '' : ' no')}, h('b', {}, ok ? 'Right.' : truth ? 'It was there.' : 'It was not that.'), h('div', {}, 'The book: ' + q.answer + '.'), h('div', {cls: 'src'}, cite(q.cite))), h('div', {cls: 'dock'}, btn(i < deck.length ? 'Next card' : 'See how you did', show)))); }, still ? 0 : 330);
    }
  }
  function end() { const p = whole(); p.append(h('div', {cls: 'end'}, ring(k / 10, k + '/10', k > 7 ? 'var(--ok)' : ''), h('h2', {}, k > 7 ? 'Sharp eye.' : 'That deck was tricky.'), h('p', {cls: 'mut'}, '+' + k * 4 + ' points'), btn('Swipe 10 more', swipe), btn('Home', () => go('home'), 'q'))); if (k > 7) burst(innerWidth / 2, innerHeight * .3, 90, 480); }
}

/* ---------- sprint ---------- */
function sprint() {
  const deck = shuf(D.questions.filter(q => q.image)); let i = 0, k = 0, n = 0, end = Date.now() + 90000, tm; combo = 0; vital();
  const p = whole(), bar = h('i'), sc = h('div', {cls: 'combo'}, '0'), host = h('div'); let over = false;
  p.append(h('div', {cls: 'playbar'}, h('button', {cls: 'x', type: 'button', 'aria-label': 'Leave', onclick: () => go('home')}, '×'), h('div', {cls: 'time'}, bar), sc), host);
  tm = setInterval(() => { const l = Math.max(0, end - Date.now()); bar.style.transform = 'scaleX(' + l / 90000 + ')'; if (l < 15000) bar.style.background = 'var(--no)'; if (!l) stop(); }, 100); off = () => { over = true; clearInterval(tm); }; show();
  function show() { if (over) return; const q = deck[i++ % deck.length]; let done = false; const o = h('div', {cls: 'opts'}, q.options.map(x => h('button', {cls: 'opt', type: 'button', 'data-l': x.letter, onclick: () => { if (done || over) return; done = true; const ok = x.letter === q.correct; n++; if (ok) k++; record(q, ok); sc.textContent = k; sc.classList.remove('up'); void sc.offsetWidth; if (ok) sc.classList.add('up'); o.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.dataset.s = b.dataset.l === q.correct ? 'right' : b.dataset.l === x.letter ? 'wrong' : 'dim'; }); beep(ok ? 880 : 190, .12); setTimeout(show, ok ? 550 : 1500); }}, h('i', {}, x.letter.toUpperCase()), h('span', {}, x.text)))); host.replaceChildren(h('img', {src: IMG + q.image, alt: 'Tracing ' + q.ecg_id, style: 'width:100%;max-height:34vh;object-fit:contain;background:#fff;border:1px solid var(--line);border-radius:14px'}), h('h2', {}, q.stem), o); }
  function stop() { off(); off = null; const best = k > S.sprint; if (best) S.sprint = k; save(); const p2 = whole(); p2.append(h('div', {cls: 'end'}, ring(n ? k / n : 0, String(k)), h('h2', {}, best ? 'A new best.' : 'Time.'), h('p', {cls: 'mut'}, k + ' right out of ' + n + '. Your best is ' + S.sprint + '.'), btn('Go again', sprint), btn('Home', () => go('home'), 'q'))); if (best) burst(innerWidth / 2, innerHeight * .3, 90, 480); }
}

/* ================= RHYTHM LAB ================= */
R.lab = (v, mode) => {
  const sim = new Sim(), guess = mode === 'guess'; let ans, sc = 0, tot = 0;
  const hs = svg('<path class="ch at" d="M100 62C82 36 40 42 40 76c0 20 18 32 60 32z"/><path class="ch at" d="M104 62c16-28 60-22 60 14 0 20-18 32-60 32z"/><path class="ch ve" d="M44 118h116c6 44-24 84-56 104C70 200 38 162 44 118z"/><path class="wire w1" d="M62 66Q92 74 100 104"/><path class="wire w2" d="M101 116v30M101 146Q80 156 72 184M101 146q22 10 30 38"/><circle class="nd sa" cx="60" cy="64" r="8"/><circle class="nd av" cx="101" cy="112" r="8"/><text x="4" y="42">Sinus node</text><path d="M110 111L166 100" stroke="currentColor" stroke-width="1" fill="none"/><text x="169" y="103">AV node</text>', '0 0 218 232', 'hs'), q = s => hs.querySelectorAll(s);
  const fl = (s, d, w, c) => setTimeout(() => { q(s).forEach(n => { n.classList.add(c || 'on'); setTimeout(() => n.classList.remove(c || 'on'), d); }); }, w || 0);
  const ev = e => { if (e.k === 'P') { fl('.sa', 110); fl('.w1', 130, 50); fl('.at', 170, 30); fl('.av', 130, 110); } else if (e.k === 'blocked') { fl('.sa', 110); fl('.w1', 130, 50); fl('.at', 170, 30); fl('.av', 320, 130, 'bad'); } else if (e.k === 'QRS') { fl('.w2', 130); fl('.ve', 220, 40); } else fl('.ve', 230); };
  const m = monitor(sim, guess ? '' : 'Tap to add an ectopic beat', ev); m.cv.onclick = () => { if (!guess && (sim.kind === 'sinus' || sim.kind === 'avb1' || sim.kind === 'wpw')) { sim.ectopic(); buzz(15); } };
  const under = h('div'); v.append(h('div', {cls: 'split'}, h('h2', {}, guess ? 'Name the rhythm' : 'Rhythm lab'), btn(guess ? 'Explore' : 'Test me', () => go('lab', guess ? '' : 'guess'), 'q s')), h('p', {cls: 'lede'}, guess ? 'Watch the strip and the heart, then choose.' : 'Pick a rhythm and watch the heart that makes it.'), h('div', {cls: 'lab'}, m.box, hs), under, h('p', {cls: 'mut sm gap'}, 'These strips are drawn by the site to teach the pattern, at 25 mm/s. They are not patient tracings and not from the books.'));
  if (!guess) {
    const look = h('p', {}), rl = h('b'), rate = h('input', {type: 'range', min: 40, max: 140, value: 72, 'aria-label': 'Rate', id: 'rate'}), rw = h('div', {}, rl, rate), ch = h('div', {cls: 'scrollx'}, Object.keys(RH).map(k => h('button', {cls: 'chip', type: 'button', 'data-k': k, onclick: e => { set(k); e.currentTarget.scrollIntoView({inline: 'center', block: 'nearest', behavior: 'smooth'}); }}, RH[k].n)));
    const lab = () => { rl.textContent = sim.rate + ' bpm'; m.tag.textContent = sim.kind === 'sinus' ? (sim.rate < 60 ? 'Sinus bradycardia' : sim.rate > 100 ? 'Sinus tachycardia' : 'Sinus rhythm') : RH[sim.kind].n; };
    const set = k => { sim.set(k); look.textContent = RH[k].look; rw.hidden = k !== 'sinus' && k !== 'af'; ch.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.k === k)); lab(); const hn = m.box.querySelector('.hint'); if (hn) hn.hidden = !['sinus', 'avb1', 'wpw'].includes(k); if (still) sim.redraw && sim.redraw(); };
    rate.oninput = () => { sim.rate = +rate.value; lab(); }; under.append(ch, look, rw); set('sinus');
  } else next();
  function next() { let k; do k = shuf(Object.keys(RH))[0]; while (k === ans); ans = k; sim.rate = 72; sim.set(k); m.tag.textContent = tot ? sc + ' of ' + tot + ' right' : 'What is this?'; if (still) sim.redraw && sim.redraw(); let done = false;
    const o = h('div', {cls: 'opts'}, shuf([k, ...shuf(Object.keys(RH).filter(x => x !== k)).slice(0, 3)]).map((x, i) => h('button', {cls: 'opt', type: 'button', 'data-l': x, onclick: () => { if (done) return; done = true; tot++; const ok = x === k; if (ok) { sc++; combo++; S.lab++; const b = o.querySelector('[data-l=' + k + ']').getBoundingClientRect(); burst(b.left + 40, b.top + 20, 22, 340); beep(880, .14); buzz(20); } else { combo = 0; beep(190, .25); buzz([40, 40, 40]); } save(); vital(); o.querySelectorAll('.opt').forEach(b => { b.disabled = true; b.dataset.s = b.dataset.l === k ? 'right' : b.dataset.l === x ? 'wrong' : 'dim'; }); m.tag.textContent = RH[k].n; const nx = btn('Next rhythm', next); under.append(h('div', {cls: 'fb' + (ok ? '' : ' no')}, h('b', {}, ok ? 'Right.' : 'Not this one.'), RH[k].look), h('div', {style: 'margin-top:14px'}, nx)); nx.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'nearest'}); }}, h('i', {}, 'ABCD'[i]), h('span', {}, RH[x].n)))); under.replaceChildren(h('div', {style: 'height:14px'}), o); if (tot) m.box.scrollIntoView({behavior: still ? 'auto' : 'smooth', block: 'center'}); }
};

/* ================= VIEWER: pinch, drag, double-tap, calipers ================= */
function viewer(id, file, big) {
  const e = byE[id] || {}, img = h('img', {src: IMG + (file || e.file), alt: 'Tracing ' + (id || '')}), box = h('div', {cls: 'vb'}, img), out = h('output'), pts = new Map();
  let s = 1, f = 1, x = 0, y = 0, W = 0, H = 0, g = null, lastTap = 0, cal = null, unit = 0, step = 0;
  const nat = () => [img.naturalWidth || 1, img.naturalHeight || 1];
  function fit() { if (!img.naturalWidth) return; W = box.clientWidth; const [w, n] = nat(), max = big ? innerHeight - 96 : Math.min(470, innerHeight * .52); f = Math.min(W / w, max / n); if (!big && w / n > 6) f = W / w; H = big ? max : Math.max(90, n * f); box.style.height = H + 'px'; s = f; x = (W - w * s) / 2; y = (H - n * s) / 2; put(); }
  function put() { const [w, n] = nat(); s = Math.max(f, Math.min(f * 9, s)); const lim = (p, a, b) => b <= a ? (a - b) / 2 : Math.min(0, Math.max(a - b, p)); x = lim(x, W, w * s); y = lim(y, H, n * s); img.style.transform = 'translate(' + x + 'px,' + y + 'px) scale(' + s + ')'; box.classList.toggle('z', s > f * 1.02 || !!cal); if (cal) cal.forEach(c => c.n.style.left = c.p * s + x + 'px'); }
  function zoom(k, cx, cy) { const o = s; s = Math.max(f, Math.min(f * 9, s * k)); x = cx - (cx - x) * s / o; y = cy - (cy - y) * s / o; put(); }
  const at = ev => { const r = box.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; };
  box.onpointerdown = ev => { if (ev.target.classList.contains('cal')) return; pts.set(ev.pointerId, at(ev)); if (s > f * 1.02 || pts.size > 1) box.setPointerCapture(ev.pointerId); if (pts.size === 1) { const n = Date.now(), p = at(ev); if (n - lastTap < 300) { s > f * 1.1 ? fit() : zoom(2.8, p[0], p[1]); lastTap = 0; } else lastTap = n; } g = null; };
  box.onpointermove = ev => { if (!pts.has(ev.pointerId)) return; const o = pts.get(ev.pointerId), n = at(ev); pts.set(ev.pointerId, n); if (pts.size === 1) { if (s > f * 1.02) { x += n[0] - o[0]; y += n[1] - o[1]; put(); } } else { const [a, b] = [...pts.values()], d = Math.hypot(a[0] - b[0], a[1] - b[1]), c = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; if (g) { x += c[0] - g.c[0]; y += c[1] - g.c[1]; zoom(d / g.d, c[0], c[1]); } g = {d, c}; } };
  box.onpointerup = box.onpointercancel = ev => { pts.delete(ev.pointerId); g = null; }; box.addEventListener('touchmove', ev => { if (ev.touches.length > 1) ev.preventDefault(); }, {passive: false});
  box.addEventListener('wheel', ev => { if (!ev.ctrlKey && !big && s <= f * 1.02) return; ev.preventDefault(); const p = at(ev); zoom(ev.deltaY < 0 ? 1.15 : .87, p[0], p[1]); }, {passive: false});
  const B = (t, l, fn) => h('button', {type: 'button', 'aria-label': l, onclick: fn}, t), tools = h('div', {cls: 'vt'}, B('+', 'Zoom in', () => zoom(1.5, W / 2, H / 2)), B('−', 'Zoom out', () => zoom(.67, W / 2, H / 2)), B('Fit', 'Fit to width', fit));
  if (!big) tools.append(B('Expand', 'Expand to full screen', () => { dlg.className = 'full'; dlg.replaceChildren(viewer(id, file, true)); dlg.showModal(); dispatchEvent(new Event('resize')); })); else tools.append(B('Close', 'Close full screen', () => dlg.close()));
  if (e.caliper_enabled) { const ok = B('This is one large box', 'Set one large box', () => { unit = Math.abs(cal[0].p - cal[1].p); step = 1; ok.hidden = true; read(); }); ok.hidden = true;
    const read = () => { const d = Math.abs(cal[0].p - cal[1].p); if (!step) out.textContent = 'Put the lines on one large box'; else { const ms = Math.round(d / unit * 200); out.textContent = ms + ' ms' + (ms > 250 ? ' (' + Math.round(60000 / ms) + '/min)' : ''); } };
    const c = B('Calipers', 'Calipers', () => { if (cal) { cal.forEach(k => k.n.remove()); cal = null; ok.hidden = true; out.textContent = ''; } else { step = 0; ok.hidden = false; const big1 = nat()[0]; cal = [.4, .52].map(k => { const o = {p: ((W * k) - x) / s, n: h('div', {cls: 'cal'})}; let on = false; o.n.onpointerdown = ev => { on = true; o.n.setPointerCapture(ev.pointerId); ev.stopPropagation(); }; o.n.onpointermove = ev => { if (!on) return; o.p = Math.max(0, Math.min(big1, (at(ev)[0] - x) / s)); put(); read(); }; o.n.onpointerup = o.n.onpointercancel = () => on = false; box.append(o.n); return o; }); read(); } c.setAttribute('aria-pressed', !!cal); put(); }); c.setAttribute('aria-pressed', 'false'); tools.append(c, ok, out); }
  img.onload = fit; let w0 = 0; const ro = new ResizeObserver(() => { if (box.clientWidth !== w0) { w0 = box.clientWidth; fit(); } }); ro.observe(box);
  return h('div', {cls: 'vw'}, box, tools);
}

/* ================= LEARN ================= */
const tile = (t, s, f, done) => h('button', {cls: 'tile' + (done ? ' done' : ''), type: 'button', onclick: f}, h('b', {}, t), h('span', {}, s));
R.learn = v => { v.append(h('h2', {}, 'Learn'), h('p', {cls: 'lede'}, 'Everything here names the book and page it came from.'), h('div', {cls: 'tiles'}, tile('Lessons', D.lessons.length + ' topics, tap to reveal the numbers', () => go('lessons')), tile('Flashcards', 'Every criterion, spaced out for you', () => go('cards')), tile('Look-alikes', 'AF or flutter, VT or SVT', () => go('compare')), tile('Read step by step', 'Thaler’s 11 steps on a real tracing', () => go('pathway')), tile('Tracing library', D.ecgs.length + ' tracings to zoom and measure', () => go('library')), tile('Search', 'Any finding, number or question', () => go('search')), tile('Sources and limits', 'What this covers and what it does not', () => go('about')))); };
function item(id, quiz) { const it = D.knowledge[id]; if (!it) return ''; const b = D.meta.books;
  return h('div', {cls: 'item'}, h('h3', {}, it.subtopic), h('p', {}, it.body), (it.criteria || []).length ? h('ul', {cls: 'crit'}, it.criteria.map(c => { const n = h('button', {type: 'button', cls: quiz ? 'hide' : '', onclick: () => n.classList.toggle('hide')}, h('b', {}, c.name), h('span', {}, c.value)); return h('li', {}, n); })) : null,
    it.conflict ? h('div', {cls: 'note'}, h('b', {}, 'The books differ: '), it.conflict.issue, ['abedin', 'thaler'].map(k => it.conflict[k] ? h('div', {style: 'margin-top:6px'}, h('b', {}, b[k].authors + ': '), it.conflict[k]) : null), it.conflict.note ? h('div', {cls: 'mut', style: 'margin-top:6px'}, it.conflict.note) : null) : null,
    it.aside ? h('div', {cls: 'note'}, h('b', {}, 'Added by this site, not from the books: '), it.aside) : null, h('p', {cls: 'mut sm'}, (it.sources || []).map(cite).join('; '))); }
R.lessons = (v, id) => {
  if (!id) { v.append(back('Learn', 'learn'), h('h2', {}, 'Lessons'), h('p', {cls: 'lede'}, Object.keys(S.seen).length + ' of ' + D.lessons.length + ' opened.'), h('div', {cls: 'tiles'}, D.lessons.map(l => tile(l.topic, l.n_items + (l.n_items === 1 ? ' part, ' : ' parts, ') + l.n_criteria + ' numbers and signs', () => go('lessons', l.lesson_id), S.seen[l.lesson_id])))); return; }
  const l = D.lessons.find(x => x.lesson_id === id), i = D.lessons.indexOf(l); S.seen[id] = true; save(); let q = false; const host = h('div'), t = btn('', () => { q = !q; draw(); }, 'q s'), draw = () => { t.textContent = q ? 'Show all the answers' : 'Hide the answers and test me'; host.replaceChildren(...l.item_ids.map(k => item(k, q)).filter(Boolean)); };
  v.append(back('Lessons', 'lessons'), h('h2', {}, l.topic), h('div', {cls: 'row', style: 'margin:14px 0'}, t), host, D.lessons[i + 1] ? btn('Next: ' + D.lessons[i + 1].topic, () => go('lessons', D.lessons[i + 1].lesson_id)) : ''); draw();
};
const jump = id => { const l = D.lessons.find(x => x.item_ids.includes(id)); go('lessons', l && l.lesson_id); };
R.compare = v => { const cf = Object.keys(D.knowledge).filter(k => D.knowledge[k].conflict); v.append(back('Learn', 'learn'), h('h2', {}, 'Look-alikes'), h('p', {cls: 'lede'}, 'Tap any box to hide it, then see if you can say it.'), ...D.compare.map(k => item(k)).filter(Boolean), h('h2', {cls: 'gap'}, 'Where the two books disagree'), h('p', {cls: 'lede'}, 'Both figures are kept, each under its author.'), h('div', {cls: 'list'}, cf.map(k => h('button', {cls: 'li', type: 'button', onclick: () => jump(k)}, h('span', {}, D.knowledge[k].conflict.issue, h('em', {}, D.knowledge[k].topic)), '›')))); };
R.pathway = (v, qid) => {
  const steps = D.knowledge['pathway.eleven.steps'].criteria, ps = D.questions.filter(q => q.image && q.src === 'site'), q = byQ[qid || S.path.q] || shuf(ps)[0]; if (S.path.q !== q.qid) S.path = {q: q.qid, i: 0, n: {}}; save();
  const host = h('div'); v.append(back('Learn', 'learn'), h('h2', {}, 'Read it step by step'), h('p', {cls: 'lede'}, 'Thaler’s 11 steps. Write a word or two at each one.'), viewer(q.ecg_id, q.image), host); draw();
  function draw() { const i = S.path.i; if (i >= steps.length) { host.replaceChildren(h('div', {cls: 'fb'}, h('b', {}, 'The book’s reading'), q.answer + '.', h('div', {cls: 'src'}, cite(q.cite))), h('h3', {cls: 'gap'}, 'What you wrote'), h('div', {cls: 'list'}, steps.map((s, j) => h('div', {cls: 'li'}, h('span', {}, S.path.n[j] || 'Nothing written', h('em', {}, s.name.replace(/^Step \d+ - /, '')))))), h('div', {cls: 'row gap'}, btn('Another tracing', () => go('pathway', shuf(ps.filter(z => z !== q))[0].qid)))); return; }
    const s = steps[i], ta = h('textarea', {id: 'step' + i, placeholder: 'What do you see?', 'aria-label': 'Your note', oninput: () => { S.path.n[i] = ta.value; save(); }}); ta.value = S.path.n[i] || '';
    host.replaceChildren(h('div', {cls: 'segs', style: 'margin:18px 0 14px'}, steps.map((_, j) => h('i', {cls: j < i ? 'r' : j === i ? 'n' : ''}))), h('h3', {}, s.name.replace(/^Step \d+ - /, '')), h('p', {cls: 'mut', style: 'margin:6px 0 12px'}, s.value), ta, h('div', {cls: 'row', style: 'margin-top:14px'}, i ? btn('Back', () => { S.path.i--; save(); draw(); }, 'q') : '', btn(i === steps.length - 1 ? 'Compare with the book' : 'Next step', () => { S.path.i++; save(); draw(); }))); }
};
const CARDS = Object.values(D.knowledge).flatMap(it => (it.criteria || []).map((c, n) => ({id: it.id + '#' + n, q: c.name, a: c.value, t: it.topic, s: it.subtopic, c: it.sources[0]})));
R.cards = v => {
  const due = t => CARDS.filter(c => (!t || c.t === t) && (!S.cards[c.id] || (S.cards[c.id].due || 0) <= Date.now())), sel = h('select', {id: 'deck', 'aria-label': 'Topic', onchange: () => start()}, h('option', {value: ''}, 'All topics'), [...new Set(CARDS.map(c => c.t))].sort().map(t => h('option', {value: t}, t))), host = h('div'); let deck, i, n;
  v.append(back('Learn', 'learn'), h('h2', {}, 'Flashcards'), h('p', {cls: 'lede'}, CARDS.length + ' cards. Tap to flip, then say how it went.'), sel, host); start();
  function start() { deck = shuf(due(sel.value)); i = 0; n = 0; draw(); }
  function draw() { const c = deck[i]; if (!c) { host.replaceChildren(h('div', {cls: 'end gap'}, h('h2', {}, n ? 'Deck done.' : 'Nothing due here.'), h('p', {cls: 'mut'}, n ? n + ' cards reviewed.' : 'Come back later, or choose another topic.'))); if (n) burst(innerWidth / 2, innerHeight * .4, 60, 420); return; }
    const inn = h('button', {type: 'button', 'aria-label': 'Flip the card', onclick: () => { inn.classList.toggle('on'); g.style.visibility = 'visible'; beep(600, .05, 0, .05); }}, h('div', {cls: 'face'}, h('span', {}, c.s), h('b', {}, c.q), h('span', {}, 'Tap to flip')), h('div', {cls: 'face'}, h('b', {}, c.a), h('span', {}, cite(c.c)))), fl = h('div', {cls: 'flip'}, inn);
    const g = h('div', {cls: 'grades', style: 'visibility:hidden'}, ['Again', 'Hard', 'Good', 'Easy'].map((t, k) => btn(t, () => { grade(c, k); n++; if (!k) deck.push(c); i++; draw(); }, k === 2 ? 's' : 'q s'))); host.replaceChildren(fl, g, h('p', {cls: 'mut sm', style: 'text-align:center;margin-top:14px'}, (deck.length - i) + ' left')); if (fl.animate && !still) fl.animate([{transform: 'translateX(60px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 260, easing: 'ease-out'}); }
  function grade(c, k) { const s = S.cards[c.id] || {n: 0, ease: 2.4}; if (!k) { s.n = 0; s.ease = Math.max(1.3, s.ease - .2); } else { s.n++; s.ease = Math.min(3, s.ease + (k - 2) * .12); } s.due = Date.now() + (s.n === 0 ? 0 : s.n === 1 ? 1 : Math.min(365, Math.round(Math.pow(s.ease, s.n - 1)))) * 864e5; S.cards[c.id] = s; save(); }
};
R.search = v => { const out = h('div', {cls: 'list'}), q = h('input', {type: 'search', id: 'q', placeholder: 'Wenckebach, QTc, posterior…', 'aria-label': 'Search', oninput: () => { const t = q.value.trim().toLowerCase(); if (t.length < 2) return out.replaceChildren(); const r = [];
    Object.values(D.knowledge).forEach(k => { if ((k.topic + k.subtopic + k.body + (k.criteria || []).map(c => c.name + c.value).join(' ')).toLowerCase().includes(t)) r.push([k.subtopic, 'Lesson: ' + k.topic, () => jump(k.id)]); }); D.questions.forEach(x => { if ((x.stem + x.answer + x.qid).toLowerCase().includes(t)) r.push(['Question ' + x.qid.slice(5), x.image ? 'Tracing, answer hidden until you try it' : x.stem, () => round([x.qid])]); }); D.ecgs.forEach(e => { if (e.ecg_id.toLowerCase().includes(t)) r.push([e.ecg_id, 'Tracing', () => go('library', e.ecg_id)]); });
    out.replaceChildren(h('p', {cls: 'mut', style: 'margin:14px 0 4px'}, r.length ? r.length + ' found' : 'Nothing found. Try a shorter word.'), ...r.slice(0, 60).map(x => h('button', {cls: 'li', type: 'button', onclick: x[2]}, h('span', {}, x[0], h('em', {}, x[1])), '›'))); }}); v.append(back('Learn', 'learn'), h('h2', {style: 'margin-bottom:14px'}, 'Search'), q, out); };
R.library = (v, id) => {
  if (id && byE[id]) { const e = byE[id], b = D.meta.books[e.book], qs = D.questions.filter(q => q.ecg_id === id); v.append(back('Library', 'library'), h('h2', {}, id), h('p', {cls: 'lede'}, cite(e) + (e.quality === 'suitable' ? '' : '. Print quality is limited.')), viewer(id), h('div', {cls: 'row gap'}, qs.map(q => btn('Try its question', () => round([q.qid])))), h('p', {cls: 'mut sm gap'}, 'From ' + b.title + '. For your own revision only.' + (e.caliper_enabled ? ' For calipers: set one large box on this tracing first.' : ' No calipers here: the scan is too coarse to measure.'))); return; }
  let bk = '', lim = 40; const g = h('div', {cls: 'thumbs'}), more = h('div', {cls: 'row gap'}), ch = h('div', {cls: 'chips', style: 'margin:14px 0 18px'}, [['', 'Both books'], ['abedin', 'Abedin & Conner'], ['thaler', 'Thaler']].map(([k, t]) => h('button', {cls: 'chip', type: 'button', 'data-k': k, onclick: () => { bk = k; lim = 40; draw(); }}, t)));
  const draw = () => { ch.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.k === bk)); const l = D.ecgs.filter(e => !bk || e.book === bk); g.replaceChildren(...l.slice(0, lim).map(e => h('button', {cls: 'thumb', type: 'button', onclick: () => go('library', e.ecg_id)}, h('img', {src: IMG + e.file, loading: 'lazy', alt: ''}), h('span', {}, e.ecg_id)))); more.replaceChildren(l.length > lim ? btn('Show ' + Math.min(40, l.length - lim) + ' more', () => { lim += 40; draw(); }, 'q') : ''); };
  v.append(back('Learn', 'learn'), h('h2', {}, 'Tracing library'), ch, g, more); draw();
};
R.about = v => { const c = D.meta.coverage, p = (t, x) => h('div', {cls: 'item'}, h('h3', {}, t), h('p', {}, x)); v.append(back('Learn', 'learn'), h('h2', {style: 'margin-bottom:18px'}, 'Sources and limits'), p('The two books', D.meta.books.abedin.title + ' (' + D.meta.books.abedin.authors + ', 2nd ed.) and ' + D.meta.books.thaler.title + ' (Thaler, 5th ed.). The pictures are theirs, kept here for your own revision only.'),
    p('The lessons are notes, not the whole books', 'They cite ' + c.abedin[0] + ' of the ' + c.abedin[1] + ' pages in the Abedin file and ' + c.thaler[0] + ' of the ' + c.thaler[1] + ' in the Thaler file. Parts of the later Abedin chapters and most of Thaler are not written up. Do not treat a missing topic as unimportant.'),
    p('The questions', 'All ' + D.questions.length + ' come from the six Abedin tests. After you answer, the book’s own printed answer is shown. ' + D.questions.filter(q => q.src === 'book').length + ' use the book’s printed choices. For the rest, the book prints no choices, so they were written for this site from findings that are commonly confused.'),
    p('A look-alike is not proof of absence', 'A wrong choice means the book does not report that finding on that tracing. The book may simply not mention a minor one.'), p('Two misprints and a gap', 'Question 2.7 is printed “V#–V6” in the book and is shown that way. Some Thaler pages have damaged characters in the file; the notes affected are marked for checking. Where a printed page number could not be read, the PDF page is given.'), p('Calipers', 'They work on Abedin tracings after you set one large box on that same tracing. Treat the result as an estimate.')); };

/* ================= PROGRESS ================= */
R.me = v => {
  const st = state(), a = S.attempts, ds = days(), num = (n, t) => { const b = h('b', {}, String(n)); const m = String(n).match(/^(\d+)(.*)$/); if (m && +m[1] && !still) { const t0 = performance.now(), f = z => { const k = Math.min(1, Math.max(0, (z - t0) / 800)); b.textContent = Math.round(m[1] * (1 - Math.pow(1 - k, 3))) + m[2]; if (k < 1 && b.isConnected) requestAnimationFrame(f); }; requestAnimationFrame(f); } return h('div', {}, b, h('span', {cls: 'mut'}, t)); };
  v.append(h('h2', {}, 'Your progress'), h('div', {cls: 'nums'}, num(Object.keys(st).length, 'questions tried'), num(pct(right(), a.length) + '%', 'of answers right'), num(S.best, 'best run in a row'), num(ds.n, ds.n === 1 ? 'day in a row' : 'days in a row')));
  const tp = h('div', {}, h('h3', {}, 'By topic')); TOPICS.forEach(t => { const x = a.filter(z => byQ[z.qid] && byQ[z.qid].topics.includes(t)); if (!x.length) return; const p = pct(x.filter(z => z.correct).length, x.length), b = h('i', {style: 'width:0'}); requestAnimationFrame(() => requestAnimationFrame(() => b.style.width = p + '%')); tp.append(h('button', {type: 'button', style: 'display:block;width:100%;padding:9px 0', onclick: () => round(pick({topic: t, n: 10}))}, h('div', {cls: 'split'}, h('span', {}, t), h('b', {}, p + '% of ' + x.length)), h('div', {cls: 'bar'}, b))); });
  if (a.length) v.append(tp); v.append(h('div', {cls: 'gap'}, map()));
  if (S.marks.length) v.append(h('div', {cls: 'row gap'}, btn('Play the ' + S.marks.length + ' you marked', () => round(S.marks.filter(i => byQ[i])))));
  const wipe = (title, body, f) => ask(title, body, 'Clear', () => { const old = JSON.stringify(S); f(); combo = 0; vital(); save(); look(); go('me'); toast('Cleared.', 'Undo', () => { S = Object.assign(blank(), JSON.parse(old)); save(); look(); go('me'); }); });
  const n = a.length, ts = TESTS.filter(t => a.some(z => z.test === t)), sel = h('select', {id: 'rt', 'aria-label': 'Test to reset', style: 'width:auto;flex:1'}, ts.map(t => h('option', {value: t}, t.replace('Self-Assessment ', '')))), li = (t, s, f, d) => h('button', {cls: 'li', type: 'button', disabled: d, style: d ? 'opacity:.45' : '', onclick: f}, h('span', {}, t, h('em', {}, s)), '›');
  v.append(h('div', {cls: 'gap'}, h('h3', {}, 'Start again'), h('div', {cls: 'list'}, li('Reset all my answers', n ? n + ' answers. Marks, flashcards and lessons stay.' : 'No answers saved yet.', () => wipe('Reset all answers?', n + ' saved answers will be cleared. Marks, flashcards and lessons stay.', () => { S.attempts = []; S.streak = S.best = 0; S.round = null; S.last = null; }), !n), li('Reset the flashcards', Object.keys(S.cards).length + ' cards started.', () => wipe('Reset the flashcards?', 'Every card will be due again.', () => { S.cards = {}; }), !Object.keys(S.cards).length), li('Clear everything', 'Answers, marks, flashcards, points and lessons.', () => wipe('Clear everything?', 'This empties all your progress in this browser.', () => { S = Object.assign(blank(), {look: S.look, sound: S.sound}); }))), ts.length ? h('div', {cls: 'row', style: 'margin-top:14px'}, sel, btn('Reset this test', () => wipe('Reset ' + sel.value + '?', a.filter(z => z.test === sel.value).length + ' answers will be cleared.', () => { const t = sel.value; S.attempts = S.attempts.filter(z => z.test !== t); S.round = null; }), 'q s')) : null));
  const snd = btn('', () => { S.sound = !S.sound; save(); lab(); beep(880, .12); }, 'q s'), lk = btn('', () => { S.look = S.look === 'dark' ? 'light' : 'dark'; save(); look(); lab(); }, 'q s'), lab = () => { snd.textContent = S.sound ? 'Sound is on' : 'Sound is off'; lk.textContent = S.look === 'dark' ? 'Switch to light' : 'Switch to dark'; }; lab();
  const ta = h('textarea', {id: 'mv', placeholder: 'Paste copied progress here', 'aria-label': 'Progress to restore'});
  v.append(h('div', {cls: 'gap'}, h('h3', {style: 'margin-bottom:12px'}, 'Settings'), h('div', {cls: 'row'}, snd, lk)), h('div', {cls: 'gap'}, h('h3', {}, 'Move to another device'), h('p', {cls: 'mut', style: 'margin:6px 0 12px'}, 'Progress is saved only in this browser. Copy it here, then paste it on the other device.'), h('div', {cls: 'row', style: 'margin-bottom:12px'}, btn('Copy my progress', () => { const t = JSON.stringify(S); const bad = () => { ta.value = t; ta.select(); toast('Select the text below and copy it'); }; try { navigator.clipboard.writeText(t).then(() => toast('Copied'), bad); } catch (e) { bad(); } }, 'q s')), ta, h('div', {style: 'margin-top:12px'}, btn('Restore', () => { let o; try { o = JSON.parse(ta.value); if (!Array.isArray(o.attempts)) throw 0; } catch (e) { toast('That is not copied progress. Copy it again and paste all of it.'); return; } wipe('Replace the progress here?', o.attempts.length + ' answers will replace the ' + S.attempts.length + ' saved here.', () => { S = Object.assign(blank(), o); }); }, 'q s'))));
};
const look = () => { document.documentElement.dataset.look = S.look === 'dark' ? 'dark' : 'light'; };
look(); vital(); go('home');
})();
