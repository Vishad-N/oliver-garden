/* Ported from the static site's app.js. The generated art and Instagram cards are rendered on the
   server (lib/art.js, components/Posts.jsx); this file holds only the behaviour.
   initSite() returns a cleanup, so React strict mode never leaves doubled listeners or loops. */
export function initSite() {
const ac = new AbortController(), cleanups = [];
const on = (target, type, fn, options) => target.addEventListener(type, fn,
  { ...(typeof options === 'boolean' ? { capture: options } : options), signal: ac.signal });

/* a small olive sprig closes each dark section heading */
cleanups.push(() => document.querySelectorAll('.orn').forEach(el => el.remove()));
document.querySelectorAll('.dark .head').forEach(el => el.insertAdjacentHTML('beforeend',
  `<svg class="orn" viewBox="0 0 160 24" aria-hidden="true"><path class="stem" d="M0 12H30M126 12H160"/><g>${[[46, -32], [54, 32], [68, -32], [76, 32], [90, -30], [98, 0]].map(([x, a]) => `<path transform="translate(${x} 12) rotate(${a})" d="M2 0C7-4.2 15-4.2 21 0C15 4.2 7 4.2 2 0Z"/>`).join('')}</g><path class="stem" d="M36 12H100"/></svg>`));

/* Navigation */
const nav = document.getElementById('nav'), menu = document.getElementById('menu'), burger = /** @type {HTMLElement} */ (document.querySelector('.burger'));
const setMenu = open => { menu.classList.toggle('open', open); burger.setAttribute('aria-expanded', open); };
on(burger, 'click', () => setMenu(!menu.classList.contains('open')));
on(menu, 'click', e => { if (e.target.closest('a')) setMenu(false); });
on(document, 'keydown', e => { if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); burger.focus(); } });
on(document, 'click', e => { if (!nav.contains(e.target)) setMenu(false); });
on(window, 'scroll', () => {
  nav.classList.toggle('solid', scrollY > 40);
}, { passive: true });

const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Hero parallax: near layers follow the pointer more, far layers lag behind the scroll more */
const hero = /** @type {HTMLElement} */ (document.querySelector('.hero'));
const layers = [.../** @type {NodeListOf<HTMLElement>} */ (hero.querySelectorAll('[data-move]'))].map(el => ({ el, move: +el.dataset.move, scroll: +el.dataset.scroll }));
if (!calm) {
  let tx = 0, ty = 0, x = 0, y = 0, frame = 0;
  const draw = () => {
    frame = 0;
    x += (tx - x) * .07; y += (ty - y) * .07;
    const s = innerWidth > 940 ? Math.min(scrollY, hero.offsetHeight) : 0;  // no drift on small screens: it exposes layer edges
    for (const l of layers) l.el.style.transform = `translate3d(${(-x * l.move).toFixed(2)}px,${(s * l.scroll - y * l.move * .5).toFixed(2)}px,0)`;
    if (Math.abs(tx - x) + Math.abs(ty - y) > .002) queue();
  };
  const queue = () => { frame ||= requestAnimationFrame(draw); };
  if (matchMedia('(pointer: fine)').matches) {
    on(hero, 'pointermove', e => { tx = e.clientX / innerWidth * 2 - 1; ty = e.clientY / innerHeight * 2 - 1; queue(); });
    on(hero, 'pointerleave', () => { tx = ty = 0; queue(); });
  }
  on(window, 'scroll', queue, { passive: true });
  queue();
  cleanups.push(() => cancelAnimationFrame(frame));
}

/* Scroll reveal */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
cleanups.push(() => io.disconnect());

/* Retire the New Year offer once 31 December 2026 has passed (India time) */
if (Date.now() >= Date.parse('2027-01-01T00:00:00+05:30')) document.querySelectorAll('[data-nye]').forEach(el => el.remove());
document.getElementById('yr').textContent = String(new Date().getFullYear());

/* Throw deck: a plain-JS port of KokonutUI's "Throw Deck" by @dorianbaffier (MIT).
   Drag the top card away, or use the arrows, the keys or the list beside it. */
document.querySelectorAll('[data-deck]').forEach(root => {
  const cards = [.../** @type {NodeListOf<HTMLElement>} */ (root.querySelectorAll('.card'))];
  const picks = [...root.closest('section').querySelectorAll('.pick')];
  const count = root.querySelector('.deck-count');
  const n = cards.length;
  const HOME = { k: 420, c: 30 }, FLIGHT = { k: 150, c: 15 }, BACK = { k: 240, c: 26 };
  const TILT = [0, -2.4, 1.8, -1.2];
  const slot = d => { d = Math.min(d, 3); return { x: 0, y: d * 11, r: TILT[d], s: 1 - d * .035 }; };
  let order = cards.map((_, i) => i), drag = null, raf = 0, last = 0, lift = 0, swallow = false;
  const bodies = cards.map((_, i) => ({ ...slot(i), vx: 0, vy: 0, vr: 0, vs: 0, phase: 'rest', z: null, apex: null, out: null, ux: 1, uy: 0 }));
  const calmed = matchMedia('(prefers-reduced-motion: reduce)');

  const paint = (i, d) => {
    const b = bodies[i];
    cards[i].style.transform = `translate3d(${b.x.toFixed(2)}px,${b.y.toFixed(2)}px,0) rotate(${b.r.toFixed(3)}deg) scale(${b.s.toFixed(4)})`;
    cards[i].style.zIndex = b.z ?? n - d;
    cards[i].style.setProperty('--px', calmed.matches ? '0' : (b.x / (cards[i].offsetWidth || 1)).toFixed(3));
  };
  const sync = () => {
    const top = order[0];
    cards.forEach((c, i) => { c.inert = i !== top; c.tabIndex = i === top ? 0 : -1; });
    picks.forEach((p, i) => p.setAttribute('aria-pressed', String(i === top)));
    count.innerHTML = `<b>${String(top + 1).padStart(2, '0')}</b> / ${String(n).padStart(2, '0')}`;
  };
  const target = (b, d) => {
    if (b.phase === 'out') return b.out;
    const p = slot(d);
    if (!d || !lift) return p;
    const q = slot(d - 1), t = lift * .6;
    return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t, r: p.r + (q.r - p.r) * t, s: p.s + (q.s - p.s) * t };
  };
  const step = (i, d, dt) => {
    const b = bodies[i];
    if (b.phase === 'drag') { paint(i, d); return true; }
    if (calmed.matches && b.phase === 'out') { b.phase = 'rest'; b.z = null; }
    const to = target(b, d), sp = b.phase === 'out' ? FLIGHT : b.phase === 'back' ? BACK : HOME;
    if (calmed.matches) Object.assign(b, to, { vx: 0, vy: 0, vr: 0, vs: 0 });
    else {
      const sub = Math.max(1, Math.ceil(dt * 240)), h = dt / sub;
      for (let k = 0; k < sub; k++) for (const a of ['x', 'y', 'r', 's']) {
        b['v' + a] += (-sp.k * (b[a] - to[a]) - sp.c * b['v' + a]) * h;
        b[a] += b['v' + a] * h;
      }
    }
    // top of the arc: swap layer while clear of the pile, then head home
    if (b.phase === 'out' && b.vx * b.ux + b.vy * b.uy <= 0) { b.phase = 'back'; b.z = b.apex; }
    const still = Math.abs(b.x - to.x) < .1 && Math.abs(b.y - to.y) < .1 && Math.abs(b.r - to.r) < .02 &&
      Math.abs(b.s - to.s) < .0005 && Math.abs(b.vx) + Math.abs(b.vy) < 2;
    if (still && b.phase !== 'out') { b.phase = 'rest'; b.z = null; }
    paint(i, d);
    return !still;
  };
  const tick = now => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    let busy = false;
    order.forEach((i, d) => { if (step(i, d, Math.max(dt, 0))) busy = true; });
    raf = busy ? requestAnimationFrame(tick) : 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

  const fling = (i, ux, uy, speed, z, apex) => {
    const b = bodies[i], w = cards[i].offsetWidth, h = cards[i].offsetHeight;
    const len = Math.hypot(ux, uy) || 1; ux /= len; uy /= len;
    const far = Math.min(ux ? w / Math.abs(ux) : Infinity, uy ? h / Math.abs(uy) : Infinity) + 24;
    Object.assign(b, { phase: 'out', ux, uy, z, apex, out: { x: ux * far, y: uy * far, r: Math.max(-30, Math.min(30, b.r + ux * 24)), s: 1 },
      vx: ux * Math.max(speed, .9) * 1000, vy: uy * Math.max(speed, .9) * 1000 });
  };
  const next = (ux = 1, uy = -.27, speed = 1.3) => { const i = order[0]; fling(i, ux, uy, speed, 1000, null); order = [...order.slice(1), i]; sync(); kick(); };
  const prev = () => { const i = order[n - 1]; fling(i, -.97, -.24, 1.1, 0, 999); order = [i, ...order.slice(0, -1)]; sync(); kick(); };
  const show = i => {
    const top = order[0];
    if (i === top) return;
    fling(top, 1, -.27, 1.3, 1000, null);
    order = [i, ...order.filter(o => o !== i && o !== top), top];
    sync(); kick();
  };

  cards.forEach((card, i) => {
    // the drawn layers lean with the mouse, nearest layer furthest
    on(card, 'pointermove', e => {
      if (e.pointerType !== 'mouse' || drag || calmed.matches) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--hx', ((e.clientX - r.left) / r.width - .5).toFixed(3));
    });
    on(card, 'pointerleave', () => card.style.removeProperty('--hx'));
    on(card, 'pointerdown', e => {
      swallow = false;
      if (drag || order[0] !== i || (e.pointerType === 'mouse' && e.button)) return;
      const b = bodies[i], r = card.getBoundingClientRect();
      card.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, i, sx: e.clientX, sy: e.clientY, bx: b.x, by: b.y, w: card.offsetWidth,
        lever: e.clientY - r.top < r.height / 2 ? 1 : -1, moved: false, path: [[e.timeStamp, e.clientX, e.clientY]] };
    });
    on(card, 'pointermove', e => {
      if (!drag || drag.id !== e.pointerId) return;
      const dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < 5) return;
        if (e.pointerType !== 'mouse' && Math.abs(dy) > Math.abs(dx)) { drag = null; return; }   // a page scroll
      }
      const b = bodies[i];
      drag.moved = true;
      drag.path.push([e.timeStamp, e.clientX, e.clientY]);
      if (drag.path.length > 24) drag.path.shift();
      Object.assign(b, { phase: 'drag', x: drag.bx + dx, y: drag.by + dy, s: 1, vx: 0, vy: 0, vr: 0, vs: 0 });
      b.r = Math.max(-1, Math.min(1, b.x / drag.w)) * 18 * drag.lever;
      lift = Math.min(Math.hypot(b.x, b.y) / (drag.w * .35), 1);
      kick();
    });
    const release = (e, cancelled) => {
      if (!drag || drag.id !== e.pointerId) return;
      const d = drag, b = bodies[i];
      drag = null; lift = 0;
      if (!d.moved) return kick();
      if (cancelled) { b.phase = 'rest'; return kick(); }
      swallow = true;
      const end = d.path.at(-1), from = d.path.find(p => end[0] - p[0] <= 90);
      const t = end[0] - from[0], vx = t < 8 ? 0 : (end[1] - from[1]) / t, vy = t < 8 ? 0 : (end[2] - from[2]) / t;
      const speed = Math.hypot(vx, vy), dist = Math.hypot(b.x, b.y) || 1, heading = (vx * b.x + vy * b.y) / dist;
      if ((speed > .5 && heading > -.2) || (dist > d.w * .35 && heading > -.3))
        return next(speed > .05 ? vx : b.x, speed > .05 ? vy : b.y, speed);
      Object.assign(b, { phase: 'rest', vx: vx * 1000, vy: vy * 1000 });
      kick();
    };
    on(card, 'pointerup', e => release(e));
    on(card, 'pointercancel', e => release(e, true));
    on(card, 'lostpointercapture', e => release(e, true));
    on(card, 'keydown', e => {
      swallow = false;
      const dir = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!dir) return;
      e.preventDefault();
      dir > 0 ? next() : prev();
      cards[order[0]].focus({ preventScroll: true });
    });
    on(card, 'click', () => {
      if (swallow) { swallow = false; return; }
      openCard(card);
    });
    paint(i, i);
  });
  on(root.querySelector('.deck-prev'), 'click', prev);
  on(root.querySelector('.deck-next'), 'click', () => next());
  picks.forEach((p, i) => on(p, 'click', () => {
    show(i);
    if (innerWidth <= 940) root.scrollIntoView({ block: 'nearest', behavior: calmed.matches ? 'auto' : 'smooth' });
  }));
  sync();
  cleanups.push(() => cancelAnimationFrame(raf));
});

/* one details sheet, shared by both decks */
function openCard(card) {
  const d = /** @type {HTMLDialogElement} */ (document.getElementById('sheet'));
  d.querySelector('.sheet-art').innerHTML = card.querySelector('.art').innerHTML;
  d.querySelector('h3').textContent = card.querySelector('b').textContent;
  d.querySelector('p').textContent = card.dataset.more;
  d.querySelector('dl').innerHTML = card.dataset.facts.split('|').map(f => { const [k, v] = f.split(':'); return `<div><dt>${k}</dt><dd>${v}</dd></div>`; }).join('');
  d.showModal();
}
on(document.getElementById('sheet'), 'click', e => {
  if (e.target === e.currentTarget || e.target.closest('.sheet-close')) e.currentTarget.close();
});

/* Momentum rail: a plain-JS port of KokonutUI's "Momentum Rail" by @dorianbaffier (MIT).
   Touch and wheel scroll natively; a mouse flick is projected and sprung to a card. */
(() => {
  const scroller = /** @type {HTMLElement} */ (document.querySelector('.rail-scroll')), track = document.getElementById('posts');
  const count = document.querySelector('.rail .deck-count');
  const prev = document.querySelector('.rail-prev'), next = document.querySelector('.rail-next');
  const calmed = matchMedia('(prefers-reduced-motion: reduce)');
  const n = track.children.length;
  let mode = 'idle', id = -1, sx = 0, from = 0, pos = 0, vel = 0, to = 0, raf = 0, last = 0, hush = false, caught = false, samples = [];

  const max = () => scroller.scrollWidth - scroller.clientWidth;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const points = () => [.../** @type {HTMLCollectionOf<HTMLElement>} */ (track.children)].map(c => clamp(c.offsetLeft + c.offsetWidth / 2 - scroller.clientWidth / 2, 0, max()));
  const nearest = (list, v) => list.reduce((best, p, i) => Math.abs(p - v) < Math.abs(list[best] - v) ? i : best, 0);
  const current = () => nearest(points(), mode === 'spring' ? to : scroller.scrollLeft);
  const label = () => {
    const i = current();
    count.innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b> / ${String(n).padStart(2, '0')}`;
    prev.setAttribute('aria-disabled', String(i === 0));
    next.setAttribute('aria-disabled', String(i === n - 1));
  };
  // past either end, the track stretches like a rubber band
  const apply = v => {
    const inside = clamp(v, 0, max()), over = v - inside, size = scroller.clientWidth;
    scroller.scrollLeft = inside;
    const band = Math.sign(over) * (1 - 1 / (Math.abs(over) * .55 / size + 1)) * size;
    track.style.transform = Math.abs(over) > .1 ? `translate3d(${-band.toFixed(2)}px,0,0)` : '';
  };
  const free = on => { scroller.dataset.free = String(on); };
  const settle = () => { mode = 'idle'; pos = to; vel = 0; apply(to); free(false); };
  const step = now => {
    const h = Math.min((now - last) / 1000, 1 / 30) / 4;
    last = now;
    for (let i = 0; i < 4; i++) { vel += (-170 * (pos - to) - 26 * vel) * h; pos += vel * h; }
    if (Math.abs(pos - to) < .5 && Math.abs(vel) < 8) return settle();
    apply(pos);
    raf = requestAnimationFrame(step);
  };
  const springTo = (target, v = 0) => {
    cancelAnimationFrame(raf);
    if (mode === 'idle') pos = scroller.scrollLeft;
    to = target; vel = v;
    if (calmed.matches) return settle();
    mode = 'spring'; free(true); last = performance.now(); raf = requestAnimationFrame(step);
    label();
  };
  const goTo = i => springTo(points()[clamp(i, 0, n - 1)], mode === 'spring' ? vel : 0);

  on(scroller, 'scroll', label, { passive: true });
  on(scroller, 'pointerdown', e => {
    hush = false;
    if (e.pointerType !== 'mouse' || e.button) return;
    cancelAnimationFrame(raf);
    caught = mode === 'spring';
    if (!caught) pos = scroller.scrollLeft;
    mode = 'press'; id = e.pointerId; sx = e.clientX; from = pos; samples = [[e.timeStamp, e.clientX]];
  });
  on(scroller, 'pointermove', e => {
    if (e.pointerId !== id) return;
    const dx = e.clientX - sx;
    if (mode === 'press' && Math.abs(dx) > 4) { mode = 'drag'; scroller.setPointerCapture(id); scroller.dataset.dragging = 'true'; free(true); }
    if (mode !== 'drag') return;
    pos = from - dx;
    apply(pos);
    samples.push([e.timeStamp, e.clientX]);
    while (samples.length > 2 && e.timeStamp - samples[0][0] > 100) samples.shift();
  });
  const release = e => {
    if (e.pointerId !== id) return;
    id = -1;
    const list = points();
    if (mode !== 'drag') {
      if (caught) { hush = true; return springTo(list[nearest(list, pos)]); }
      mode = 'idle'; return free(false);
    }
    scroller.dataset.dragging = 'false';
    hush = true;
    const a = samples[0], b = samples.at(-1), dt = b[0] - a[0];
    const v = dt <= 0 || e.timeStamp - b[0] > 60 ? 0 : -(b[1] - a[1]) / dt;   // px per ms
    springTo(list[nearest(list, pos + v * .997 / .003)], v * 1000);
  };
  ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(t => on(scroller, t, release));
  on(scroller, 'pointerleave', e => { if (mode === 'press') release(e); });
  // a drag that ends over a card must not open it
  on(scroller, 'click', e => { if (hush) { e.preventDefault(); e.stopPropagation(); hush = false; } }, true);
  const takeOver = () => { if (mode !== 'spring') return; cancelAnimationFrame(raf); mode = 'idle'; apply(clamp(pos, 0, max())); free(false); };
  on(scroller, 'wheel', takeOver, { passive: true });
  on(scroller, 'touchstart', takeOver, { passive: true });
  on(scroller, 'keydown', e => {
    const i = { ArrowLeft: current() - 1, ArrowRight: current() + 1, Home: 0, End: n - 1 }[e.key];
    if (i === undefined) return;
    e.preventDefault();
    goTo(i);
  });
  on(prev, 'click', () => goTo(current() - 1));
  on(next, 'click', () => goTo(current() + 1));
  // open on the third post so there are neighbours on both sides
  scroller.scrollLeft = points()[2];
  label();
  cleanups.push(() => cancelAnimationFrame(raf));
})();

/* The footer compass wanders: each part is pulled towards a new random bearing,
   overshoots a little and settles, the way a real needle does. */
(() => {
  const box = document.querySelector('.compass');
  if (!box || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rand = (a, b) => a + Math.random() * (b - a);
  const parts = [
    // swing: degrees either side of the last target, k: pull, c: damping, wait: seconds
    { el: /** @type {HTMLElement} */ (box.querySelector('.c-needle')), swing: 150, k: 9, c: 1.9, wait: [1.4, 3.6] },
    { el: /** @type {HTMLElement} */ (box.querySelector('.c-rose')), swing: 40, k: 3, c: 2.4, wait: [3, 6] },
    { el: /** @type {HTMLElement} */ (box.querySelector('.c-dial')), swing: 70, k: 1.4, c: 2.2, wait: [4, 8] },
  ].map(p => ({ ...p, at: 0, v: 0, to: rand(-p.swing, p.swing) / 2, next: 0 }));
  let raf = 0, last = 0;
  const tick = now => {
    const dt = Math.min((now - last) / 1000, 1 / 30);
    last = now;
    for (const p of parts) {
      p.next -= dt;
      if (p.next <= 0) { p.to += rand(-p.swing, p.swing); p.next = rand(...p.wait); }
      p.v += (-p.k * (p.at - p.to) - p.c * p.v) * dt;
      p.at += p.v * dt;
      p.el.style.transform = `rotate(${p.at.toFixed(2)}deg)`;
    }
    raf = requestAnimationFrame(tick);
  };
  // only while the footer is on screen
  const seen = new IntersectionObserver(([e]) => {
    cancelAnimationFrame(raf);
    if (!e.isIntersecting) return;
    last = performance.now();
    raf = requestAnimationFrame(tick);
  });
  seen.observe(box);
  cleanups.push(() => { seen.disconnect(); cancelAnimationFrame(raf); });
})();

return () => { ac.abort(); cleanups.forEach(fn => fn()); };
}
