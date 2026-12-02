/* =========================================================
   Ravi & Tannu · Motion & micro-interactions
   (cursor, magnetic buttons, ripples, tilt, smooth scroll,
    parallax, gyro, sparkles, playful details)
   ========================================================= */
(() => {
  'use strict';
  const I = window.Invite;
  if (!I) return;
  const { Petals, buzz, reduceMotion, isSmall } = I;

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const body = document.body;
  const docEl = document.documentElement;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const rand = (a, b) => a + Math.random() * (b - a);

  /* ---------------------------------------------------------
     1. Hero atmosphere: twinkling stars + rising golden bokeh
     --------------------------------------------------------- */
  const fx = $('#heroFx');
  if (fx && !reduceMotion) {
    let html = '';
    const nT = isSmall ? 14 : 26;
    const nB = isSmall ? 8 : 16;
    for (let i = 0; i < nT; i++) {
      html += `<i class="twinkle" style="left:${rand(2, 98).toFixed(1)}%;top:${rand(14, 94).toFixed(1)}%;--s:${rand(.5, 1.25).toFixed(2)};--dur:${rand(2.2, 4.6).toFixed(2)}s;--del:${(-rand(0, 4)).toFixed(2)}s"></i>`;
    }
    for (let i = 0; i < nB; i++) {
      html += `<i class="bokeh" style="left:${rand(0, 100).toFixed(1)}%;--sz:${rand(6, 24).toFixed(0)}px;--dur:${rand(14, 28).toFixed(1)}s;--del:${(-rand(0, 28)).toFixed(1)}s;--x:${rand(-60, 60).toFixed(0)}px"></i>`;
    }
    fx.innerHTML = html;
  }

  /* ---------------------------------------------------------
     2. Inertia smooth scroll (desktop mouse/trackpad only)
     --------------------------------------------------------- */
  if (fine && !reduceMotion) {
    docEl.style.scrollBehavior = 'auto';
    let target = window.scrollY, cur = window.scrollY, anim = false, ease = .09;
    const max = () => docEl.scrollHeight - window.innerHeight;
    const step = () => {
      cur = lerp(cur, target, ease);
      if (Math.abs(target - cur) < .4) { cur = target; anim = false; }
      window.scrollTo(0, cur);
      if (anim) requestAnimationFrame(step);
    };
    const kick = () => { if (!anim) { anim = true; requestAnimationFrame(step); } };
    window.addEventListener('wheel', e => {
      if (e.ctrlKey || body.classList.contains('locked')) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      e.preventDefault();
      let d = e.deltaY;
      if (e.deltaMode === 1) d *= 16; else if (e.deltaMode === 2) d *= window.innerHeight;
      if (!anim) { target = cur = window.scrollY; }
      ease = .09;
      target = clamp(target + d, 0, max());
      kick();
    }, { passive: false });
    window.addEventListener('scroll', () => { if (!anim) { target = cur = window.scrollY; } }, { passive: true });
    window.SmoothScroll = {
      to(el) {
        if (!anim) target = cur = window.scrollY;
        ease = .07;
        target = clamp(el.getBoundingClientRect().top + window.scrollY, 0, max());
        kick();
      }
    };
  }

  /* ---------------------------------------------------------
     3. One rAF loop: scroll progress, hero parallax, mandala
        rotation, back-to-top, pointer / gyro parallax
     --------------------------------------------------------- */
  const bar = $('#progressBar');
  const heroInner = $('#heroInner');
  const heroLayer = $('#heroLayer');
  const heroMandala = $('#heroMandala');
  const heroGlow = $('#heroGlow');
  const topBtn = $('#topBtn');
  const bgMandalas = $$('.section:not(.hero) > .bg-mandala');

  let scrollDirty = true, looping = false;
  let tx = 0, ty = 0, px = 0, py = 0;

  function applyScroll() {
    const y = window.scrollY;
    const h = window.innerHeight;
    const max = Math.max(1, docEl.scrollHeight - h);
    bar.style.transform = `scaleX(${(y / max).toFixed(4)})`;
    topBtn.classList.toggle('show', y > h * .9);
    if (reduceMotion) return;
    if (y < h * 1.3) {
      const k = Math.min(1, y / h);
      heroInner.style.transform = `translate3d(0, ${(y * .32).toFixed(1)}px, 0) scale(${(1 - k * .08).toFixed(4)})`;
      heroInner.style.opacity = String(Math.max(0, 1 - k * 1.15).toFixed(3));
      heroMandala.style.transform = `translate(-50%, calc(-50% + ${(y * .16).toFixed(1)}px))`;
    }
    for (const m of bgMandalas) m.style.rotate = `${(y * .035).toFixed(2)}deg`;
  }
  function applyPointer() {
    if (window.scrollY > window.innerHeight) return;
    heroLayer.style.transform = `perspective(1000px) rotateY(${(px * 5).toFixed(2)}deg) rotateX(${(-py * 4).toFixed(2)}deg) translate3d(${(px * -10).toFixed(1)}px, ${(py * -8).toFixed(1)}px, 0)`;
    heroMandala.style.translate = `${(px * 26).toFixed(1)}px ${(py * 20).toFixed(1)}px`;
    heroGlow.style.translate = `${(px * 46).toFixed(1)}px ${(py * 34).toFixed(1)}px`;
  }
  function loop() {
    looping = false;
    let again = false;
    if (scrollDirty) { scrollDirty = false; applyScroll(); }
    if (!reduceMotion) {
      const nx = lerp(px, tx, .075), ny = lerp(py, ty, .075);
      if (Math.abs(nx - px) > .0004 || Math.abs(ny - py) > .0004) {
        px = nx; py = ny; applyPointer(); again = true;
      }
    }
    if (again) request();
  }
  function request() { if (!looping) { looping = true; requestAnimationFrame(loop); } }
  window.addEventListener('scroll', () => { scrollDirty = true; request(); }, { passive: true });
  window.addEventListener('resize', () => { scrollDirty = true; request(); });
  request();

  // gyroscope parallax on phones that allow it without a permission prompt (Android)
  if (!fine && !reduceMotion && 'DeviceOrientationEvent' in window &&
      typeof DeviceOrientationEvent.requestPermission !== 'function') {
    window.addEventListener('deviceorientation', e => {
      if (e.gamma == null || e.beta == null) return;
      tx = clamp(e.gamma / 28, -1, 1);
      ty = clamp((e.beta - 45) / 28, -1, 1);
      request();
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     4. Custom cursor with golden trail (desktop)
     --------------------------------------------------------- */
  if (fine && !reduceMotion) {
    const dot = document.createElement('div');
    dot.className = 'cursor-dot';
    const ring = document.createElement('div');
    ring.className = 'cursor-ring';
    ring.innerHTML = '<span></span>';
    const label = ring.firstChild;
    body.append(ring, dot);
    body.classList.add('has-cursor');

    let mx = -100, my = -100, rx = -100, ry = -100, ringAnim = false, shown = false;
    let lastTrail = 0, lx = 0, ly = 0;

    const ringStep = () => {
      rx = lerp(rx, mx, .2); ry = lerp(ry, my, .2);
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      if (Math.abs(rx - mx) > .1 || Math.abs(ry - my) > .1) requestAnimationFrame(ringStep);
      else ringAnim = false;
    };

    window.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse') return;
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      if (!shown) { shown = true; rx = mx; ry = my; body.classList.add('cursor-on'); }
      if (!ringAnim) { ringAnim = true; requestAnimationFrame(ringStep); }

      // golden trail
      const now = performance.now();
      const dist = Math.hypot(mx - lx, my - ly);
      if (dist > 26 && now - lastTrail > 32) {
        lastTrail = now; lx = mx; ly = my;
        Petals.trail(mx, my);
      }
      // hero parallax target
      tx = (mx / window.innerWidth - .5) * 2;
      ty = (my / window.innerHeight - .5) * 2;
      request();
    }, { passive: true });

    document.addEventListener('pointerover', e => {
      const t = e.target;
      ring.classList.remove('link', 'label', 'hover-card');
      dot.classList.remove('hide');
      label.textContent = '';
      if (t.closest('#gate')) { ring.classList.add('label'); label.textContent = 'Open'; dot.classList.add('hide'); }
      else if (t.closest('#seal')) { ring.classList.add('label'); label.textContent = 'Pull ↓'; dot.classList.add('hide'); }
      else if (t.closest('#monogram')) { ring.classList.add('label'); label.textContent = 'Love'; dot.classList.add('hide'); }
      else if (t.closest('.diya')) { ring.classList.add('label'); label.textContent = 'Light'; dot.classList.add('hide'); }
      else if (t.closest('a, button, [role="button"]')) { ring.classList.add('link'); }
      else if (t.closest('[data-tilt]')) { ring.classList.add('hover-card'); }
    });
    document.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') ring.classList.add('press'); });
    document.addEventListener('pointerup', () => ring.classList.remove('press'));
    document.addEventListener('mouseleave', () => { body.classList.remove('cursor-on'); shown = false; });
    document.addEventListener('mouseenter', () => { body.classList.add('cursor-on'); });
  }

  /* ---------------------------------------------------------
     5. Magnetic buttons (desktop)
     --------------------------------------------------------- */
  if (fine && !reduceMotion) {
    $$('.btn, .fab').forEach(el => {
      const strength = el.classList.contains('fab') ? .35 : .22;
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.classList.add('magnet');
        el.style.translate = `${(dx * strength).toFixed(1)}px ${(dy * strength * 1.3).toFixed(1)}px`;
      });
      el.addEventListener('pointerleave', () => {
        el.classList.remove('magnet');
        el.style.translate = '';
      });
    });
  }

  /* ---------------------------------------------------------
     6. Ripples, haptics and tap sparkles (all devices)
     --------------------------------------------------------- */
  document.addEventListener('pointerdown', e => {
    const b = e.target.closest('.btn, .fab, .dots button');
    if (b) {
      const r = b.getBoundingClientRect();
      const s = document.createElement('span');
      s.className = 'ripple';
      const size = b.classList.contains('fab') ? r.width : Math.max(r.width, r.height) * 2.4;
      s.style.width = s.style.height = size + 'px';
      if (b.classList.contains('fab')) {
        s.style.left = s.style.top = '0px';
      } else {
        s.style.left = (e.clientX - r.left - size / 2) + 'px';
        s.style.top = (e.clientY - r.top - size / 2) + 'px';
      }
      b.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
      buzz(8);
    }
  }, { passive: true });
  // sparkles only on a real tap/click (not when a finger starts a scroll)
  document.addEventListener('click', e => {
    if (!e.isTrusted || e.detail === 0) return;
    if (e.target.closest('#gate, #loader, #seal, .diya, #monogram, .hero-rings, .avatar, .family-join')) return;
    const onBtn = !!e.target.closest('.btn, .fab, .dots button');
    Petals.sparkle(e.clientX, e.clientY, onBtn ? 10 : 7, onBtn ? 1 : .7);
  });

  /* ---------------------------------------------------------
     7. 3D tilt with glare (desktop)
     --------------------------------------------------------- */
  if (fine && !reduceMotion) {
    $$('[data-tilt]').forEach(el => {
      const glare = document.createElement('span');
      glare.className = 'glare';
      el.appendChild(glare);
      const maxX = el.classList.contains('reveal-card') ? 7 : 9;
      el.addEventListener('pointermove', e => {
        if (el.classList.contains('pulling')) return;
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width;
        const y = (e.clientY - r.top) / r.height;
        el.classList.add('tilting');
        el.style.setProperty('--rx', ((.5 - y) * maxX).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - .5) * maxX * 1.3).toFixed(2) + 'deg');
        el.style.setProperty('--gx', (x * 100).toFixed(1) + '%');
        el.style.setProperty('--gy', (y * 100).toFixed(1) + '%');
      });
      el.addEventListener('pointerleave', () => {
        el.classList.remove('tilting');
        el.style.setProperty('--rx', '0deg');
        el.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ---------------------------------------------------------
     8. Playful details
     --------------------------------------------------------- */
  // Diyas: tap to make the flame flare up
  $$('.diya').forEach(d => d.addEventListener('click', () => {
    d.classList.remove('flare'); void d.offsetWidth; d.classList.add('flare');
    const r = d.getBoundingClientRect();
    Petals.sparkle(r.left + r.width / 2, r.top + r.height * .2, 14, 1.1);
    buzz(10);
  }));

  // Monogram: send love
  const mono = $('#monogram');
  const love = () => {
    const r = mono.getBoundingClientRect();
    Petals.hearts(r.left + r.width / 2, r.top + r.height / 2, isSmall ? 10 : 16);
    mono.classList.remove('beat'); void mono.offsetWidth; mono.classList.add('beat');
    buzz([10, 40, 10]);
  };
  mono.addEventListener('click', love);
  mono.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); love(); } });

  // Rings between the couple: tap for hearts
  const join = $('.family-join');
  if (join) join.addEventListener('click', () => {
    const r = join.getBoundingClientRect();
    Petals.hearts(r.left + r.width / 2, r.top + r.height / 2, 8);
    buzz(10);
  });

  // Avatars: playful spin on tap
  $$('.avatar').forEach(a => a.addEventListener('click', () => {
    a.classList.remove('whirl'); void a.offsetWidth; a.classList.add('whirl');
    const r = a.getBoundingClientRect();
    Petals.sparkle(r.left + r.width / 2, r.top + r.height / 2, 14, 1.2);
  }));

  // Hero rings: sparkle when tapped
  const heroRings = $('.hero-rings');
  if (heroRings) heroRings.addEventListener('click', () => {
    const r = heroRings.getBoundingClientRect();
    Petals.sparkle(r.left + r.width / 2, r.top + r.height / 2, 22, 1.4);
    heroRings.classList.remove('clink'); void heroRings.offsetWidth; heroRings.classList.add('clink');
    buzz(12);
  });
})();
