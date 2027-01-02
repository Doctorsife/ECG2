/* A drawn rhythm strip. Waves are sums of Gaussians scheduled in time; it teaches patterns and is not a patient's tracing. */
(function () {
  'use strict';
  var RH = {
    sinus: {n: 'Sinus rhythm', look: 'One P wave before every QRS, the same distance each time. Slide the rate: below 60 it is sinus bradycardia, above 100 sinus tachycardia.'},
    avb1: {n: 'First-degree AV block', look: 'Every P wave still gets a QRS, but it waits too long. The PR interval is over 200 ms and constant.'},
    wenck: {n: 'AV block, type I (Wenckebach)', look: 'The PR interval stretches beat by beat until one P wave is not followed by a QRS. Then the cycle starts again.'},
    mob2: {n: 'AV block, type II (Mobitz II)', look: 'The PR interval never changes. Then, without warning, one P wave gets no QRS.'},
    chb: {n: 'Third-degree AV block', look: 'P waves march at their own rate and QRS complexes at a slower one. Neither pays attention to the other.'},
    af: {n: 'Atrial fibrillation', look: 'No P waves, just a restless baseline. The gaps between QRS complexes follow no pattern.'},
    flut: {n: 'Atrial flutter', look: 'A saw-tooth baseline at about 300 a minute. Here one wave in four gets through, so the pulse is about 75.'},
    svt: {n: 'AV nodal re-entrant tachycardia', look: 'Fast, narrow and perfectly regular, with no clear P wave in front of the QRS.'},
    vt: {n: 'Ventricular tachycardia', look: 'Fast, wide and regular. The beats start in the ventricles, so no P wave leads them.'},
    wpw: {n: 'WPW pre-excitation', look: 'The PR interval is short and the QRS starts with a slurred upstroke, the delta wave.'}
  };
  function Sim() { this.kind = 'sinus'; this.rate = 72; this.reset(); }
  Sim.prototype.reset = function () { this.w = []; this.ev = []; this.next = 0; this.v = 0.3; this.n = 0; this.t = 0; while (this.next < 7) this.step(); this.t = 6; this.ev = this.ev.filter(function (e) { return e.t > 6; }); };
  Sim.prototype.set = function (k) { this.kind = k; this.reset(); };
  Sim.prototype.g = function (t, a, s, part) { this.w.push([t, a, s, part]); };   /* part 1: a P wave. 2: a QRS. none: a T wave */
  Sim.prototype.P = function (t, blocked) { this.g(t, .15, .024, 1); this.ev.push({t: t, k: blocked ? 'blocked' : 'P'}); };
  Sim.prototype.Q = function (t, wide, delta) {
    if (wide) { this.g(t, .95, .034, 2); this.g(t + .07, .62, .03, 2); this.g(t + .15, -.35, .04, 2); this.g(t + .3, -.32, .06); }
    else { if (delta) { this.g(t - .03, .4, .021, 2); this.g(t - .012, .22, .012, 2); } else this.g(t - .024, -.1, .008, 2); this.g(t, 1.1, .0105, 2); this.g(t + .026, -.24, .0095, 2); this.g(t + (this.kind === 'svt' ? .17 : .27), .27, this.kind === 'svt' ? .032 : .046); }
    this.ev.push({t: t, k: wide ? 'V' : 'QRS'});
  };
  Sim.prototype.step = function () {
    var t = this.next, rr = 60 / this.rate, k = this.kind, n = this.n++, m;
    if (k === 'sinus') { this.P(t); this.Q(t + .16); this.next = t + rr; }
    else if (k === 'avb1') { this.P(t); this.Q(t + .34); this.next = t + .9; }
    else if (k === 'wpw') { this.P(t); this.Q(t + .135, false, true); this.next = t + .84; }
    else if (k === 'wenck') { m = n % 4; this.P(t, m === 3); if (m < 3) this.Q(t + [.18, .29, .35][m]); this.next = t + .78; }
    else if (k === 'mob2') { m = n % 4; this.P(t, m === 3); if (m < 3) this.Q(t + .18); this.next = t + .78; }
    else if (k === 'chb') { this.P(t, true); while (this.v < t + .8) { this.Q(this.v); this.v += 1.55; } this.next = t + .73; }
    else if (k === 'af') { this.Q(t); this.next = t + rr * (.55 + Math.random() * .95); }
    else if (k === 'flut') { this.Q(t); this.next = t + .8; }
    else if (k === 'svt') { this.Q(t); this.next = t + .34; }
    else if (k === 'vt') { this.Q(t, true); this.next = t + .37; }
  };
  Sim.prototype.ectopic = function () { var last = this.w.reduce(function (m, x) { return Math.max(m, x[0]); }, 0), t = Math.max(this.t + .12, last + .1); this.Q(t, true); this.next = t + Math.max(.95, 60 / this.rate * 1.15); };
  Sim.prototype.tick = function (dt) {
    this.t += dt; while (this.next < this.t + .3) this.step();
    var c = this.t - 14, now = this.t, out = [];
    if (this.w.length > 500) this.w = this.w.filter(function (x) { return x[0] > c; });
    this.ev = this.ev.filter(function (e) { if (e.t <= now) { out.push(e); return false; } return true; });
    return out;
  };
  Sim.prototype.y = function (t) {
    var s = 0, w = this.w, i, d;
    for (i = w.length - 1; i >= 0; i--) { d = (t - w[i][0]) / w[i][2]; if (d < 4.2 && d > -4.2) s += w[i][1] * Math.exp(-d * d / 2); }
    if (this.kind === 'af') s += .035 * Math.sin(t * 39 + 2 * Math.sin(t * 2.3)) + .03 * Math.sin(t * 47 + 3 * Math.sin(t * 1.1)) + .018 * Math.sin(t * 61);
    if (this.kind === 'flut') { d = (t % .2) / .2; s += -.2 * (d < .7 ? d / .7 : (1 - d) / .3) + .08; }
    return s;
  };
  /* what the line at time t shows: 1 = the atria (a P wave, or the baseline of fibrillation and flutter), 2 = the ventricles firing (the QRS), 0 = the rest */
  Sim.prototype.part = function (t) {
    var a = 0, q = 0, r = 0, w = this.w, i, d, e, base = this.kind === 'af' || this.kind === 'flut';
    for (i = w.length - 1; i >= 0; i--) { d = (t - w[i][0]) / w[i][2]; if (d < 4.2 && d > -4.2) { e = Math.abs(w[i][1]) * Math.exp(-d * d / 2); if (w[i][3] === 1) a += e; else if (w[i][3]) q += e; else r += e; } }
    if (q > .035 && q > a && q > r) return 2;
    return base ? (q + r < .03 ? 1 : 0) : a > .012 && q + r < .35 ? 1 : 0;
  };
  /* mount on a canvas; paper runs at 25 mm/s, 10 mm/mV */
  Sim.prototype.mount = function (cv, onEvent, still) {
    var me = this, last = 0, g = cv.getContext('2d'), W = 0, H = 0, mm = 4;
    function size() { var r = Math.min(3, window.devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * r; cv.height = H * r; g.setTransform(r, 0, 0, r, 0, 0); mm = W < 560 ? 4 : 5; }
    function draw() {
      g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
      var off = (me.t * 25 * mm) % (mm * 5), x, i;
      for (i = 0, x = -off; x < W; x += mm, i++) { g.fillStyle = i % 5 ? '#fbe3e5' : '#f3bcc1'; g.fillRect(x, 0, 1, H); }
      for (i = 0; i * mm < H; i++) { g.fillStyle = i % 5 ? '#fbe3e5' : '#f3bcc1'; g.fillRect(0, i * mm, W, 1); }
      g.beginPath(); var base = H * .64, pps = 25 * mm;
      for (x = 0; x <= W - 26; x += .8) { var y = base - me.y(me.t - (W - 26 - x) / pps) * 10 * mm; x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.strokeStyle = '#15202c'; g.lineWidth = 2; g.lineJoin = 'round'; g.stroke();
      if (me.tint) [[1, '#1f5fd0'], [2, '#c8500a']].forEach(function (k) {
        var on = false, tt; g.beginPath();
        for (x = 0; x <= W - 26; x += .8) { tt = me.t - (W - 26 - x) / pps; if (me.part(tt) === k[0]) { y = base - me.y(tt) * 10 * mm; on ? g.lineTo(x, y) : g.moveTo(x, y); on = true; } else on = false; }
        g.strokeStyle = k[1]; g.lineWidth = 3.2; g.lineCap = 'round'; g.stroke(); g.lineCap = 'butt';
      });
      g.beginPath(); g.arc(W - 26, base - me.y(me.t) * 10 * mm, 5.5, 0, 7); g.fillStyle = '#1f5fd0'; g.fill();
    }
    size(); var ro = new ResizeObserver(function () { size(); draw(); }); ro.observe(cv);
    function loop(ts) {
      if (!cv.isConnected) { ro.disconnect(); return; }
      var dt = Math.min(.05, (ts - (last || ts)) / 1000); last = ts;
      me.tick(dt).forEach(function (e) { onEvent && onEvent(e); }); draw(); requestAnimationFrame(loop);
    }
    this.redraw = draw; draw(); if (!still) requestAnimationFrame(loop);
  };
  window.ECG_SIM = {Sim: Sim, R: RH};
})();
