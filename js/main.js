/* =========================================================
   Ravi & Tannu · Engagement Invitation (core)
   ========================================================= */
(() => {
  'use strict';

  /* ---------- EDIT DETAILS HERE ---------- */
  const CONFIG = {
    title: 'Ravi & Tannu · Engagement Ceremony',
    eventStart: '2026-12-11T13:00:00+05:30',
    eventEnd: '2026-12-11T17:00:00+05:30',
    venueName: 'Radha Krishna Utsav Hall',
    venueAddress: 'Near Pillar No. 32, New Etwarpur, Patna – 804453',
    mapQuery: 'Radha Krishna Utsav Hall, New Etwarpur, Patna, Bihar 804453',
    // NOTE: the first number has only 9 digits. Please correct it.
    contacts: [
      { label: 'Helpdesk', number: '7781974440' },
      { label: 'Route Guide', number: '8210299584' }
    ],
    musicFile: 'assets/music.mp3'    // optional; if missing, built-in raag music plays
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const body = document.body;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isSmall = matchMedia('(max-width: 640px)').matches;
  const enc = encodeURIComponent;
  const buzz = p => { try { if (navigator.vibrate) navigator.vibrate(p); } catch (_) { /* ignore */ } };

  if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
  window.scrollTo(0, 0);

  /* =========================================================
     SVG BUILDERS
     ========================================================= */
  function mandalaSVG(mode) {
    const lite = mode === 'lite';
    const out = [];
    let i = 0;
    const circle = r => out.push(`<circle class="ln" pathLength="1" r="${r}" style="--i:${i++}"/>`);
    const petals = (r, len, w, n, rot = 0) => {
      const d = `M0 ${-r}C${w} ${-r - len * .35} ${w * .55} ${-r - len * .9} 0 ${-r - len}C${-w * .55} ${-r - len * .9} ${-w} ${-r - len * .35} 0 ${-r}Z`;
      for (let k = 0; k < n; k++) {
        out.push(`<path pathLength="1" d="${d}" transform="rotate(${(rot + k * 360 / n).toFixed(2)})" style="--i:${i++}"/>`);
      }
    };
    const dots = (r, n, s, rot = 0) => {
      for (let k = 0; k < n; k++) {
        const a = (rot + k * 360 / n) * Math.PI / 180;
        out.push(`<circle class="dt" cx="${(Math.sin(a) * r).toFixed(1)}" cy="${(-Math.cos(a) * r).toFixed(1)}" r="${s}" style="--i:${i++}"/>`);
      }
    };
    if (lite) {
      circle(40); petals(40, 34, 13, 12); petals(40, 24, 8, 12, 15);
      circle(86); dots(98, 24, 3); petals(110, 34, 9, 24); circle(160); dots(172, 36, 2.6);
    } else {
      circle(14); petals(14, 26, 9, 8);
      circle(44); petals(44, 30, 12, 12); petals(44, 22, 7, 12, 15);
      dots(82, 24, 2); circle(90);
      petals(90, 40, 15, 16); petals(90, 28, 9, 16, 11.25);
      circle(134); petals(134, 30, 8, 32);
      dots(171, 32, 2.2, 5.625); circle(178); petals(178, 16, 5, 48);
    }
    const cls = mode === 'draw' ? 'draw' : mode === 'view' ? 'view' : '';
    return `<svg class="mandala ${cls}" viewBox="-200 -200 400 400" fill="none" stroke="currentColor" stroke-width="${lite ? 2.4 : 1.3}" aria-hidden="true" focusable="false">${out.join('')}</svg>`;
  }
  $$('[data-mandala]').forEach(el => { el.innerHTML = mandalaSVG(el.dataset.mandala); });

  const DIVIDER = `<svg viewBox="0 0 320 40" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path pathLength="1" d="M126 20H14"/><path pathLength="1" d="M194 20H306"/>
    <path pathLength="1" d="M14 20l-6-5-6 5 6 5z"/><path pathLength="1" d="M306 20l6-5 6 5-6 5z"/>
    <circle class="dt" cx="134" cy="20" r="2.4"/><circle class="dt" cx="186" cy="20" r="2.4"/>
    <g class="lotus">
      <path pathLength="1" d="M160 34c-9-6-11-17 0-28c11 11 9 22 0 28z"/>
      <path pathLength="1" d="M160 34c-7-1-18-5-22-16c10-2 19 4 22 16z"/>
      <path pathLength="1" d="M160 34c7-1 18-5 22-16c-10-2-19 4-22 16z"/>
    </g>
    <path pathLength="1" d="M146 36h28"/>
  </svg>`;
  $$('.divider').forEach(el => { el.innerHTML = DIVIDER; });

  const DIYA = `<svg viewBox="0 0 60 64" aria-hidden="true">
    <g class="flame-wrap">
      <path class="flame" d="M30 4C37 15 38 25 30 32C22 25 23 15 30 4Z" fill="url(#flameG)"/>
      <path class="flame core" d="M30 14c3 6 3 11 0 15c-3-4-3-9 0-15z" fill="#fffbe6" opacity=".85"/>
    </g>
    <path d="M4 36h52c0 12-12 20-26 20S4 48 4 36z" fill="url(#diyaG)"/>
    <ellipse cx="30" cy="36" rx="26" ry="5" fill="#7a1426"/>
    <ellipse cx="30" cy="35.5" rx="20" ry="3" fill="#a8782a"/>
    <path d="M14 46h32" stroke="#f3d58a" stroke-width="1.4" stroke-dasharray="2 3" opacity=".8"/>
  </svg>`;
  $$('.diya').forEach((el, k) => {
    el.innerHTML = DIYA;
    el.style.setProperty('--dl', (-Math.random() * 2).toFixed(2) + 's');
    el.style.setProperty('--k', String([1, 3, 0, 2, 4][k] ?? k));
  });

  /* Toran (marigold garland) */
  function buildToran() {
    const el = $('#toran');
    if (!el) return;
    const W = Math.round(el.clientWidth || window.innerWidth);
    const H = 170;
    const n = Math.max(4, Math.round(W / (W < 640 ? 60 : 86)));
    const step = W / n;
    let leaves = '', swags = '', strands = '';

    for (let x = -8, k = 0; x < W + 14; x += 14, k++) {
      leaves += `<use href="#leaf" transform="translate(${x} 2) rotate(${k % 2 ? 16 : -16}) scale(.72)"/>`;
    }
    const depth = W < 640 ? 20 : 28;
    for (let i = 0; i < n; i++) {
      const x0 = i * step, k = 6;
      for (let j = 1; j < k; j++) {
        const t = j / k;
        const x = x0 + t * step;
        const y = 16 + depth * 4 * t * (1 - t);
        swags += `<use href="#${j % 2 ? 'mg' : 'mg2'}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(.52)"/>`;
      }
    }
    for (let i = 0; i <= n; i++) {
      const x = (i * step).toFixed(1);
      const len = i % 2 ? 5 : 8;
      let s = '';
      for (let j = 0; j < len; j++) {
        s += `<use href="#${j % 2 ? 'mg2' : 'mg'}" transform="translate(${x} ${18 + j * 12}) scale(.56)"/>`;
      }
      s += `<use href="#bell" transform="translate(${x} ${14 + len * 12})"/>`;
      const dur = (3.2 + Math.random() * 1.8).toFixed(2);
      const del = (-Math.random() * 4).toFixed(2);
      strands += `<g class="strand" style="animation-duration:${dur}s;animation-delay:${del}s">${s}</g>`;
    }
    el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false">
      ${leaves}${swags}${strands}
      <rect x="0" y="0" width="${W}" height="7" fill="url(#goldG)"/>
    </svg>`;
    el.dataset.w = W;
  }
  buildToran();
  let resizeT;
  window.addEventListener('resize', () => {
    clearTimeout(resizeT);
    resizeT = setTimeout(() => {
      const el = $('#toran');
      if (el && Math.abs(el.clientWidth - (+el.dataset.w || 0)) > 40) buildToran();
      Petals.resize();
    }, 200);
  });

  /* Split script names into letters */
  $$('.split').forEach(el => {
    const txt = el.textContent.trim();
    const base = (+el.dataset.base || 0) + 'ms';
    el.setAttribute('aria-label', txt);
    el.innerHTML = Array.from(txt).map((c, i) =>
      `<span class="ch" aria-hidden="true" style="--i:${i};--base:${base}">${c === ' ' ? '&nbsp;' : c}</span>`
    ).join('');
  });

  /* Split paragraphs into words (word-by-word reveal) */
  function splitWords(el) {
    let i = 0;
    const walk = node => {
      Array.from(node.childNodes).forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(tok => {
            if (!tok) return;
            if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(tok)); return; }
            const s = document.createElement('span');
            s.className = 'w';
            s.style.setProperty('--i', i++);
            s.textContent = tok;
            frag.appendChild(s);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1 && n.tagName !== 'BR') {
          walk(n);
        }
      });
    };
    walk(el);
  }
  $$('.words').forEach(splitWords);

  /* =========================================================
     PARTICLES: petals, sparkles, hearts (one canvas)
     ========================================================= */
  const Petals = (() => {
    const cv = $('#petals');
    const ctx = cv.getContext('2d');
    const palette = [
      ['#fbb6c9', '#e2557a'], ['#fde68a', '#f59e0b'], ['#fdba74', '#ea580c'],
      ['#fecdd3', '#fb7185'], ['#f7dfa0', '#c99236'], ['#f9a8b8', '#be123c']
    ];
    const sprites = palette.map(([a, b]) => {
      const s = document.createElement('canvas');
      s.width = s.height = 48;
      const g = s.getContext('2d');
      const gr = g.createLinearGradient(8, 4, 40, 44);
      gr.addColorStop(0, a); gr.addColorStop(1, b);
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(24, 3);
      g.bezierCurveTo(44, 12, 40, 36, 24, 45);
      g.bezierCurveTo(8, 36, 4, 12, 24, 3);
      g.fill();
      g.strokeStyle = 'rgba(255,255,255,.35)';
      g.lineWidth = 1.2;
      g.beginPath(); g.moveTo(24, 8); g.quadraticCurveTo(27, 24, 24, 40); g.stroke();
      return s;
    });
    const sparkSprite = (() => {
      const s = document.createElement('canvas');
      s.width = s.height = 64;
      const g = s.getContext('2d');
      const rg = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      rg.addColorStop(0, 'rgba(255,252,235,1)');
      rg.addColorStop(.18, 'rgba(255,230,160,.95)');
      rg.addColorStop(.45, 'rgba(243,190,90,.35)');
      rg.addColorStop(1, 'rgba(243,190,90,0)');
      g.fillStyle = rg; g.fillRect(0, 0, 64, 64);
      g.fillStyle = 'rgba(255,250,225,.95)';
      g.beginPath();
      g.moveTo(32, 2); g.quadraticCurveTo(34, 30, 62, 32); g.quadraticCurveTo(34, 34, 32, 62);
      g.quadraticCurveTo(30, 34, 2, 32); g.quadraticCurveTo(30, 30, 32, 2);
      g.fill();
      return s;
    })();
    const heartSprite = (() => {
      const s = document.createElement('canvas');
      s.width = s.height = 64;
      const g = s.getContext('2d');
      const gr = g.createLinearGradient(0, 0, 64, 64);
      gr.addColorStop(0, '#ff8fab'); gr.addColorStop(1, '#c81d4e');
      g.fillStyle = gr;
      g.beginPath();
      g.moveTo(32, 56);
      g.bezierCurveTo(6, 38, 4, 14, 20, 10);
      g.bezierCurveTo(28, 8, 32, 16, 32, 20);
      g.bezierCurveTo(32, 16, 36, 8, 44, 10);
      g.bezierCurveTo(60, 14, 58, 38, 32, 56);
      g.fill();
      return s;
    })();

    let W = 0, H = 0, dpr = 1, running = false, last = 0;
    const list = [];
    const AMBIENT = reduceMotion ? 0 : (isSmall ? 16 : 30);

    function resize() {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth; H = window.innerHeight;
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    function make(o) {
      return Object.assign({
        x: Math.random() * W, y: -30 - Math.random() * H * .6,
        vx: (Math.random() - .5) * 24, vy: 34 + Math.random() * 40,
        g: 0, drag: 0,
        size: 11 + Math.random() * 13,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * 2.2,
        flip: Math.random() * 6.28, vf: 1.2 + Math.random() * 2.2,
        sway: Math.random() * 6.28, swayAmp: 14 + Math.random() * 18,
        alpha: .75 + Math.random() * .25,
        img: sprites[(Math.random() * sprites.length) | 0],
        ambient: true
      }, o);
    }
    function frame(t) {
      if (!running) return;
      const dt = Math.min((t - last) / 1000, .05);
      last = t;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];

        if (p.kind) { // sparkle / heart
          p.life -= dt;
          if (p.life <= 0) { list.splice(i, 1); continue; }
          const damp = 1 - 2.6 * dt;
          p.vx *= damp;
          p.vy = p.vy * damp + p.grav * dt;
          p.x += p.vx * dt; p.y += p.vy * dt;
          p.rot += p.vr * dt;
          const k = p.life / p.max;
          const s = p.kind === 'spark' ? p.size * (.35 + .65 * k) : p.size * Math.min(1, (1 - k) * 6 + .2);
          ctx.globalAlpha = Math.min(1, k * 1.6);
          const c = Math.cos(p.rot), sn = Math.sin(p.rot);
          ctx.setTransform(c * dpr, sn * dpr, -sn * dpr, c * dpr, p.x * dpr, p.y * dpr);
          ctx.drawImage(p.img, -s / 2, -s / 2, s, s);
          continue;
        }

        if (p.g) {
          p.vy += p.g * dt;
          p.vx *= 1 - p.drag * dt;
          if (p.vy > 55) { p.g = 0; p.vy = 55 + Math.random() * 25; }
        }
        p.sway += dt * 1.3;
        p.x += (p.vx + Math.sin(p.sway) * p.swayAmp) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        p.flip += p.vf * dt;
        if (p.y > H + 40 || p.x < -80 || p.x > W + 80) {
          if (p.ambient) { Object.assign(p, make({ y: -30 - Math.random() * 60 })); }
          else { list.splice(i, 1); continue; }
        }
        const c = Math.cos(p.rot), s = Math.sin(p.rot), f = Math.cos(p.flip);
        ctx.globalAlpha = p.alpha;
        ctx.setTransform(c * f * dpr, s * f * dpr, -s * dpr, c * dpr, p.x * dpr, p.y * dpr);
        ctx.drawImage(p.img, -p.size / 2, -p.size / 2, p.size, p.size);
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = 1;
      if (list.length) requestAnimationFrame(frame);
      else { running = false; ctx.clearRect(0, 0, W, H); }
    }
    function start() {
      if (running || document.hidden || !list.length) return;
      running = true;
      last = performance.now();
      requestAnimationFrame(frame);
    }
    function ambient() {
      for (let i = 0; i < AMBIENT; i++) list.push(make());
      start();
    }
    function burst(x, y, n) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = 180 + Math.random() * 420;
        list.push(make({
          x, y,
          vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 260,
          g: 520, drag: 1.6,
          size: 10 + Math.random() * 14,
          vr: (Math.random() - .5) * 8,
          ambient: false
        }));
      }
      start();
    }
    function sparkle(x, y, n = 12, power = 1) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const sp = (50 + Math.random() * 190) * power;
        const life = .45 + Math.random() * .5;
        list.push({
          kind: 'spark', img: sparkSprite,
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          grav: 90, rot: Math.random() * 6.28, vr: (Math.random() - .5) * 6,
          size: 10 + Math.random() * 16 * power, life, max: life
        });
      }
      start();
    }
    function trail(x, y) {
      if (reduceMotion) return;
      const life = .5 + Math.random() * .3;
      list.push({
        kind: 'spark', img: sparkSprite,
        x: x + (Math.random() - .5) * 6, y: y + (Math.random() - .5) * 6,
        vx: (Math.random() - .5) * 30, vy: 10 + Math.random() * 25,
        grav: 40, rot: Math.random() * 6.28, vr: (Math.random() - .5) * 4,
        size: 6 + Math.random() * 9, life, max: life
      });
      start();
    }
    function hearts(x, y, n = 10) {
      if (reduceMotion) return;
      for (let i = 0; i < n; i++) {
        const a = -Math.PI / 2 + (Math.random() - .5) * 2.2;
        const sp = 120 + Math.random() * 220;
        const life = 1.2 + Math.random() * .8;
        list.push({
          kind: 'heart', img: heartSprite,
          x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
          grav: -30, rot: (Math.random() - .5) * .8, vr: (Math.random() - .5) * 1.5,
          size: 16 + Math.random() * 18, life, max: life
        });
      }
      start();
    }
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) running = false;
      else start();
    });
    resize();
    return { resize, ambient, burst, sparkle, trail, hearts };
  })();

  /* =========================================================
     MUSIC (mp3 if present, otherwise generated raag)
     ========================================================= */
  const Music = (() => {
    const btn = $('#musicBtn');
    let ctx = null, mode = null, audio = null, playing = false, wantPlay = false;
    let master, dry, revIn, dlIn, timer = null;
    let nextNote = 0, droneNext = 0, droneIdx = 0;
    const mel = { step: 0, left: 0, prevF: 0 };

    const SA = 146.83;                              // D3 (tanpura Sa)
    const RATIOS = [1, 9 / 8, 5 / 4, 3 / 2, 5 / 3]; // Raag Bhupali: Sa Re Ga Pa Dha

    function setUI(on) {
      playing = on;
      btn.classList.toggle('playing', on);
      btn.setAttribute('aria-pressed', String(on));
      btn.setAttribute('aria-label', on ? 'Pause music' : 'Play music');
    }

    function unlock() {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
    }

    function impulse(seconds, decay) {
      const len = Math.floor(ctx.sampleRate * seconds);
      const buf = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = buf.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay);
      }
      return buf;
    }

    function buildGraph() {
      master = ctx.createGain();
      master.gain.value = 0;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.ratio.value = 3;
      master.connect(comp); comp.connect(ctx.destination);

      dry = ctx.createGain(); dry.gain.value = .75; dry.connect(master);

      const conv = ctx.createConvolver();
      conv.buffer = impulse(3.4, 2.6);
      revIn = ctx.createGain(); revIn.gain.value = .5;
      revIn.connect(conv); conv.connect(master);

      const delay = ctx.createDelay(1.5); delay.delayTime.value = .45;
      const fb = ctx.createGain(); fb.gain.value = .3;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 2000;
      dlIn = ctx.createGain(); dlIn.gain.value = .22;
      dlIn.connect(delay); delay.connect(lp); lp.connect(fb); fb.connect(delay);
      lp.connect(dry); lp.connect(revIn);
    }

    function pluck(f, t) {
      const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
      o1.type = 'sawtooth'; o2.type = 'triangle';
      o1.frequency.value = f; o2.frequency.value = f * 2.004;
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.Q.value = 2;
      lp.frequency.setValueAtTime(2600, t);
      lp.frequency.exponentialRampToValueAtTime(420, t + 2.8);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(.05, t + .03);
      g.gain.exponentialRampToValueAtTime(.0006, t + 4.4);
      o1.connect(lp); o2.connect(lp); lp.connect(g);
      g.connect(dry); g.connect(revIn);
      o1.start(t); o2.start(t); o1.stop(t + 4.5); o2.stop(t + 4.5);
    }

    function flute(f, t, dur, fromF) {
      const o = ctx.createOscillator(); o.type = 'sine';
      const o2 = ctx.createOscillator(); o2.type = 'triangle';
      if (fromF && Math.random() < .35) {                // meend (glide)
        o.frequency.setValueAtTime(fromF, t);
        o.frequency.exponentialRampToValueAtTime(f, t + .22);
        o2.frequency.setValueAtTime(fromF * 2, t);
        o2.frequency.exponentialRampToValueAtTime(f * 2, t + .22);
      } else {
        o.frequency.setValueAtTime(f, t);
        o2.frequency.setValueAtTime(f * 2, t);
      }
      const vib = ctx.createOscillator(); vib.frequency.value = 5 + Math.random();
      const vg = ctx.createGain();
      vg.gain.setValueAtTime(0, t);
      vg.gain.linearRampToValueAtTime(f * .007, t + Math.min(dur * .6, .9));
      vib.connect(vg); vg.connect(o.frequency);
      const g2 = ctx.createGain(); g2.gain.value = .1;
      const g = ctx.createGain();
      const peak = .085;
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(peak, t + .14);
      g.gain.linearRampToValueAtTime(peak * .75, t + Math.max(.2, dur * .8));
      g.gain.exponentialRampToValueAtTime(.0008, t + dur + .7);
      o.connect(g); o2.connect(g2); g2.connect(g);
      g.connect(dry); g.connect(revIn); g.connect(dlIn);
      const end = t + dur + .8;
      o.start(t); o2.start(t); vib.start(t);
      o.stop(end); o2.stop(end); vib.stop(end);
    }

    function freqOf(step) {
      const oct = Math.floor(step / 5);
      const r = RATIOS[((step % 5) + 5) % 5];
      return SA * 2 * r * Math.pow(2, oct);
    }

    function nextMel() {
      if (mel.left <= 0) {
        mel.left = 5 + Math.floor(Math.random() * 4);
        return { rest: 1.4 + Math.random() * 1.6 };
      }
      mel.left--;
      if (mel.left === 0) {
        const ends = [0, 3, 5];
        const s = ends.reduce((a, b) => Math.abs(b - mel.step) < Math.abs(a - mel.step) ? b : a);
        return { step: s, dur: 2.4 + Math.random() * 1.2 };
      }
      const moves = [-2, -1, -1, 1, 1, 1, 2, 0];
      let s = mel.step + moves[(Math.random() * moves.length) | 0];
      s = Math.max(-2, Math.min(7, s));
      const durs = [.55, .55, .8, .8, 1.1, 1.6];
      return { step: s, dur: durs[(Math.random() * durs.length) | 0] };
    }

    function schedule() {
      const ahead = ctx.currentTime + 1.4;
      while (nextNote < ahead) {
        const n = nextMel();
        if (n.rest) { nextNote += n.rest; continue; }
        const f = freqOf(n.step);
        flute(f, nextNote, n.dur * .95, mel.prevF);
        mel.prevF = f; mel.step = n.step;
        nextNote += n.dur;
      }
      const pat = [SA * .75, SA, SA, SA / 2];
      while (droneNext < ahead) {
        pluck(pat[droneIdx % 4], droneNext);
        droneIdx++;
        droneNext += droneIdx % 4 === 0 ? 2.3 : 1.15;
      }
    }

    function startSynth() {
      if (!ctx) { setUI(false); return; }
      if (!master) buildGraph();
      ctx.resume();
      const now = ctx.currentTime;
      nextNote = now + 1.8; droneNext = now + .1;
      clearInterval(timer);
      timer = setInterval(schedule, 250);
      schedule();
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(.9, now + 3);
      setUI(true);
    }
    function stopSynth() {
      if (!ctx || !master) return;
      const now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(0, now + .6);
      clearInterval(timer); timer = null;
      setTimeout(() => { if (!playing && ctx) ctx.suspend(); }, 700);
    }

    function fadeAudio(to, ms, done) {
      const from = audio.volume, t0 = performance.now();
      (function step(t) {
        const k = Math.min(1, (t - t0) / ms);
        audio.volume = from + (to - from) * k;
        if (k < 1) requestAnimationFrame(step); else if (done) done();
      })(t0);
    }

    function play() {
      wantPlay = true;
      if (mode === 'file') { audio.play().then(() => { fadeAudio(.6, 1200); setUI(true); }).catch(() => {}); return; }
      if (mode === 'synth') { startSynth(); return; }
      // First time: try the mp3, fall back to generated music.
      audio = new Audio(CONFIG.musicFile);
      audio.loop = true; audio.volume = 0; audio.preload = 'auto';
      const p = audio.play();
      const fallback = () => { audio = null; mode = 'synth'; if (wantPlay) startSynth(); };
      if (p && p.then) {
        p.then(() => { mode = 'file'; fadeAudio(.6, 2000); setUI(true); }).catch(fallback);
      } else {
        fallback();
      }
    }
    function pause() {
      wantPlay = false;
      if (mode === 'file' && audio) fadeAudio(0, 500, () => audio.pause());
      else stopSynth();
      setUI(false);
    }

    btn.addEventListener('click', () => {
      unlock();
      playing ? pause() : play();
      $('#musicTip').classList.remove('show');
    });

    let resumeOnShow = false;
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && playing) { resumeOnShow = true; pause(); }
      else if (!document.hidden && resumeOnShow) { resumeOnShow = false; unlock(); play(); }
    });

    return { unlock, play };
  })();

  /* =========================================================
     TOAST + COPY
     ========================================================= */
  const toastEl = $('#toast');
  let toastT;
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('show');
    void toastEl.offsetWidth;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }
  function legacyCopy(text) {
    const ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0';
    document.body.appendChild(ta); ta.select();
    let ok = false;
    try { ok = document.execCommand('copy'); } catch (_) { ok = false; }
    ta.remove();
    return ok;
  }
  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(() => true, () => legacyCopy(text));
    }
    return Promise.resolve(legacyCopy(text));
  }

  /* Button success state: icon morphs to a check, label changes, then reverts */
  const CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path class="check-path" pathLength="1" d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  function flashDone(btn, label) {
    if (btn._busy) return;
    btn._busy = true;
    const svg = btn.querySelector('svg');
    const span = btn.querySelector('span');
    const oldSvg = svg.outerHTML, oldTxt = span.textContent;
    btn.classList.add('done');
    svg.outerHTML = CHECK;
    span.textContent = label;
    setTimeout(() => {
      btn.classList.remove('done');
      btn.querySelector('svg').outerHTML = oldSvg;
      span.textContent = oldTxt;
      btn._busy = false;
    }, 2200);
  }

  /* =========================================================
     LOADER → GATE → OPEN
     ========================================================= */
  const loader = $('#loader');
  const pctEl = $('#loaderPct');
  const gate = $('#gate');
  let assetsReady = false;
  const t0 = performance.now();
  const minTime = reduceMotion ? 300 : 2300;

  Promise.all([
    document.fonts ? document.fonts.ready : Promise.resolve(),
    new Promise(r => document.readyState === 'complete' ? r() : window.addEventListener('load', r, { once: true }))
  ]).then(() => { assetsReady = true; });
  setTimeout(() => { assetsReady = true; }, 7000);

  let shown = 0;
  (function loadLoop(now) {
    const tp = Math.min(1, (now - t0) / minTime);
    const goal = Math.min(assetsReady ? 100 : 92, 100 * (1 - Math.pow(1 - tp, 2)));
    shown += (goal - shown) * .14;
    if (goal - shown < .4) shown = goal;
    pctEl.textContent = Math.round(shown) + '%';
    if (shown >= 100) {
      loader.classList.add('done');
      gate.classList.add('ready');
      setTimeout(() => { loader.remove(); gate.focus({ preventScroll: true }); }, 1200);
    } else {
      requestAnimationFrame(loadLoop);
    }
  })(t0);

  let opened = false;
  function openGate() {
    if (opened || !gate.classList.contains('ready')) return;
    opened = true;
    Music.unlock();
    Music.play();
    buzz(18);
    gate.classList.add('opening');
    Petals.sparkle(window.innerWidth / 2, window.innerHeight / 2, 26, 1.6);
    setTimeout(() => {
      gate.classList.add('open');
      body.classList.remove('locked');
      Petals.burst(window.innerWidth / 2, window.innerHeight / 2, isSmall ? 55 : 100);
    }, 220);
    setTimeout(() => body.classList.add('opened'), 850);
    setTimeout(() => Petals.ambient(), 1600);
    setTimeout(() => gate.remove(), 3100);
    // names become one continuous shining word after the letter animation
    setTimeout(() => $$('.name').forEach(n => n.classList.add('revealed')), reduceMotion ? 900 : 4200);
    // gentle hint that music is playing
    setTimeout(() => {
      const tip = $('#musicTip');
      if ($('#musicBtn').classList.contains('playing')) {
        tip.classList.add('show');
        setTimeout(() => tip.classList.remove('show'), 3800);
      }
    }, 4200);
  }
  gate.addEventListener('click', openGate);
  gate.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGate(); }
  });

  /* =========================================================
     SCROLL REVEAL + SECTION STATE + NAV DOTS
     ========================================================= */
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: .14, rootMargin: '0px 0px -6% 0px' });

  const sections = $$('main > section');
  const seenIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('seen'); seenIO.unobserve(e.target); }
    });
  }, { threshold: .06 });
  sections.forEach(s => seenIO.observe(s));

  const scrollToEl = el => {
    if (window.SmoothScroll) window.SmoothScroll.to(el);
    else el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  const dotsNav = $('#dots');
  sections.forEach(sec => {
    const b = document.createElement('button');
    b.type = 'button';
    b.dataset.label = sec.dataset.label || sec.id;
    b.setAttribute('aria-label', 'Go to ' + b.dataset.label);
    b.addEventListener('click', () => scrollToEl(sec));
    dotsNav.appendChild(b);
  });
  const dotBtns = $$('button', dotsNav);
  const secIO = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = sections.indexOf(e.target);
        dotBtns.forEach((b, i) => b.classList.toggle('active', i === idx));
      }
    });
  }, { rootMargin: '-48% 0px -48% 0px' });
  sections.forEach(s => secIO.observe(s));

  $$('[data-scroll]').forEach(a => a.addEventListener('click', e => {
    const t = $(a.getAttribute('href'));
    if (t) { e.preventDefault(); scrollToEl(t); }
  }));
  $('#topBtn').addEventListener('click', () => scrollToEl($('#home')));

  /* =========================================================
     SAVE THE DATE: seal (tap or pull) + count-up + countdown
     ========================================================= */
  const card = $('#revealCard');
  const seal = $('#seal');
  const rcNum = $('#rcNum');

  function countUp(el, to, ms) {
    if (reduceMotion) { el.textContent = to; return; }
    const t0c = performance.now();
    (function step(t) {
      const k = Math.min(1, (t - t0c) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      el.textContent = String(Math.max(1, Math.round(e * to)));
      if (k < 1) requestAnimationFrame(step);
    })(t0c);
  }

  function openSeal() {
    if (card.classList.contains('opened')) return;
    card.classList.add('opened');
    buzz([12, 50, 22]);
    const r = card.getBoundingClientRect();
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
    Petals.sparkle(cx, cy, 30, 1.8);
    setTimeout(() => Petals.burst(cx, cy, isSmall ? 45 : 70), 260);
    rcNum.textContent = '1';
    setTimeout(() => countUp(rcNum, 11, 1100), 750);
  }

  let dragging = false, moved = false, startY = 0, lastDy = 0;
  const releaseDrag = () => {
    dragging = false;
    seal.classList.remove('dragging');
    card.classList.remove('pulling');
    seal.style.translate = '';
    card.style.removeProperty('--pull');
  };
  seal.addEventListener('pointerdown', e => {
    if (card.classList.contains('opened')) return;
    dragging = true; moved = false; startY = e.clientY; lastDy = 0;
    try { seal.setPointerCapture(e.pointerId); } catch (_) { /* ignore */ }
    seal.classList.add('dragging');
    card.classList.add('pulling');
  });
  seal.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dy = Math.max(0, e.clientY - startY);
    lastDy = dy;
    if (dy > 6) moved = true;
    const eased = dy < 90 ? dy : 90 + (dy - 90) * .25;
    seal.style.translate = `0 ${eased.toFixed(1)}px`;
    card.style.setProperty('--pull', Math.min(1, dy / 120).toFixed(3));
    if (dy > 120) { releaseDrag(); openSeal(); }
  });
  seal.addEventListener('pointerup', () => {
    if (!dragging) return;
    const open = !moved || lastDy > 70;
    releaseDrag();
    if (open) openSeal();
  });
  seal.addEventListener('pointercancel', releaseDrag);
  seal.addEventListener('click', e => { if (e.detail === 0) openSeal(); }); // keyboard

  const start = new Date(CONFIG.eventStart);
  const end = new Date(CONFIG.eventEnd);
  const units = $$('#countdown [data-u]');
  const prev = {};
  let cdTimer;
  function updateCountdown() {
    const now = Date.now();
    const diff = start.getTime() - now;
    if (diff <= 0) {
      clearInterval(cdTimer);
      units.forEach(u => { $('.num', u).textContent = '00'; $('.bar', u).style.transform = 'scaleX(0)'; });
      const msg = $('#cdMsg');
      msg.hidden = false;
      msg.textContent = now < end.getTime()
        ? 'The celebration is happening now! · शुभ घड़ी आ गई है'
        : 'Thank you for your love & blessings! · आशीर्वाद के लिए धन्यवाद';
      return;
    }
    const v = {
      d: Math.floor(diff / 864e5),
      h: Math.floor(diff / 36e5) % 24,
      m: Math.floor(diff / 6e4) % 60,
      s: Math.floor(diff / 1e3) % 60
    };
    const frac = { d: Math.min(1, v.d / 30), h: v.h / 24, m: v.m / 60, s: v.s / 60 };
    units.forEach(u => {
      const k = u.dataset.u;
      const val = String(v[k]).padStart(2, '0');
      $('.bar', u).style.transform = `scaleX(${frac[k].toFixed(3)})`;
      if (prev[k] !== val) {
        const el = $('.num', u);
        el.textContent = val;
        if (prev[k] !== undefined && !reduceMotion && el.animate) {
          el.animate(
            [
              { transform: 'translateY(-60%) rotateX(80deg)', opacity: 0, filter: 'blur(3px)' },
              { transform: 'translateY(6%) rotateX(-8deg)', opacity: 1, filter: 'blur(0)', offset: .7 },
              { transform: 'none', opacity: 1 }
            ],
            { duration: 700, easing: 'cubic-bezier(.22,1,.36,1)' }
          );
        }
        prev[k] = val;
      }
    });
  }
  updateCountdown();
  cdTimer = setInterval(updateCountdown, 1000);

  const fmtUTC = d => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
  const details = `Engagement ceremony of Ravi Ranjan (S/o Shri Mahendra Singh & Smt. Anita Devi) and Tannu Kumari (D/o Shri Ajay Ram & Smt. Renu Devi).\nHelpdesk: ${CONFIG.contacts.map(c => c.number).join(', ')}\nInvitation: ${location.href.split('#')[0]}`;
  const fullAddress = `${CONFIG.venueName}, ${CONFIG.venueAddress}`;

  const gcal = $('#gcal');
  gcal.href = 'https://calendar.google.com/calendar/render?action=TEMPLATE'
    + `&text=${enc(CONFIG.title)}`
    + `&dates=${fmtUTC(start)}/${fmtUTC(end)}`
    + `&details=${enc(details)}`
    + `&location=${enc(fullAddress)}`;
  gcal.addEventListener('click', () => setTimeout(() => flashDone(gcal, 'Opening…'), 50));

  const icsEsc = s => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  $('#icsBtn').addEventListener('click', e => {
    const ics = [
      'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ravi & Tannu//Engagement//EN',
      'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      'UID:ravi-tannu-engagement-20261211@invitation',
      `DTSTAMP:${fmtUTC(new Date())}`,
      `DTSTART:${fmtUTC(start)}`,
      `DTEND:${fmtUTC(end)}`,
      `SUMMARY:${icsEsc(CONFIG.title)}`,
      `DESCRIPTION:${icsEsc(details)}`,
      `LOCATION:${icsEsc(fullAddress)}`,
      'BEGIN:VALARM', 'TRIGGER:-P1D', 'ACTION:DISPLAY', 'DESCRIPTION:Ravi & Tannu engagement tomorrow', 'END:VALARM',
      'END:VEVENT', 'END:VCALENDAR'
    ].join('\r\n');
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'Ravi-Tannu-Engagement.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    flashDone(e.currentTarget, 'Saved');
    toast('Calendar file downloaded. Open it to add the event');
  });

  /* =========================================================
     VENUE
     ========================================================= */
  const mapFrame = $('#mapFrame');
  const mapSrc = `https://www.google.com/maps?q=${enc(CONFIG.mapQuery)}&z=16&output=embed`;
  const mapIO = new IntersectionObserver(es => {
    if (es[0].isIntersecting) { mapFrame.src = mapSrc; mapIO.disconnect(); }
  }, { rootMargin: '400px 0px' });
  mapIO.observe(mapFrame);

  $('#directions').href = `https://www.google.com/maps/dir/?api=1&destination=${enc(CONFIG.mapQuery)}`;
  $('#copyAddr').addEventListener('click', e => {
    const btn = e.currentTarget;
    copyText(fullAddress).then(ok => {
      if (ok) { flashDone(btn, 'Copied!'); toast('Address copied'); }
      else toast(fullAddress);
    });
  });

  /* =========================================================
     CONTACTS
     ========================================================= */
  const ICON_PHONE = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M5 3.5h3.2l1.6 4.2-2.1 1.4a11.5 11.5 0 0 0 5.2 5.2l1.4-2.1 4.2 1.6V17a2.5 2.5 0 0 1-2.5 2.5A15.5 15.5 0 0 1 2.5 6 2.5 2.5 0 0 1 5 3.5z"/></svg>`;
  const ICON_CHAT = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.5-4.3a8.5 8.5 0 1 1 15.5-4.6z"/></svg>`;
  const fmtNum = n => n.length === 10 ? `${n.slice(0, 5)} ${n.slice(5)}` : n;
  $('#contactGrid').innerHTML = CONFIG.contacts.map((c, i) => `
    <div class="rv" style="--d:${i * 150}ms">
      <article class="contact-card" data-tilt>
        <div class="ico">${ICON_PHONE}</div>
        <p class="cc-label">${c.label}</p>
        <a class="cc-num" href="tel:+91${c.number}">+91 ${fmtNum(c.number)}</a>
        <div class="cc-actions">
          <a class="btn sm" href="tel:+91${c.number}" data-fx="ring">${ICON_PHONE} <span>Call</span></a>
          <a class="btn sm ghost" href="https://wa.me/91${c.number}" target="_blank" rel="noopener" data-fx="bounce">${ICON_CHAT} <span>WhatsApp</span></a>
        </div>
      </article>
    </div>`).join('');

  /* =========================================================
     SHARE
     ========================================================= */
  $('#shareBtn').addEventListener('click', e => {
    const btn = e.currentTarget;
    btn.classList.remove('spin'); void btn.offsetWidth; btn.classList.add('spin');
    const url = location.href.split('#')[0];
    const data = {
      title: 'Ravi & Tannu · Engagement Invitation',
      text: '💍 You are invited to the engagement of Ravi & Tannu. Friday, 11 December 2026, 1:00 PM, Radha Krishna Utsav Hall, Patna.',
      url
    };
    if (navigator.share) navigator.share(data).catch(() => {});
    else copyText(url).then(ok => toast(ok ? 'Invitation link copied' : url));
  });

  /* Observe reveals (after all dynamic content is in the DOM) */
  $$('.rv, .divider, .words').forEach(el => io.observe(el));

  /* Shared API for motion.js */
  window.Invite = { Petals, toast, buzz, reduceMotion, isSmall };
})();
