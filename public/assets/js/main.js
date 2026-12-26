/* ════════════════════════════════════════════════════════════════
   Selim Talha Çağlar — etkileşimler (bağımlılık yok, ~vanilla JS)
   ════════════════════════════════════════════════════════════════ */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const body = document.body;
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ── Konsol selamı ───────────────────────────────────────────── */
  console.log('%c stç %c Selim Talha Çağlar — kaynak koda bakıyorsan merhaba 👋  github.com/SelmTalha',
    'background:#a6ff4d;color:#081203;font-weight:700;padding:4px 8px;border-radius:6px', 'color:#9b9da7;padding:4px');

  /* ── Bildirim ────────────────────────────────────────────────── */
  let toastEl, toastT;
  const toast = (msg) => {
    if (!toastEl) { toastEl = document.createElement('div'); toastEl.className = 'toast'; toastEl.setAttribute('role', 'status'); body.appendChild(toastEl); }
    toastEl.textContent = msg; toastEl.classList.add('is-on');
    clearTimeout(toastT); toastT = setTimeout(() => toastEl.classList.remove('is-on'), 1800);
  };
  const copyText = async (text) => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch { const t = document.createElement('textarea'); t.value = text; body.appendChild(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; }
  };

  /* ── İmleç ışığı ve kart spot ışığı ──────────────────────────── */
  if (finePointer) {
    const glow = $('.cursor-glow');
    let gx = -999, gy = -999, tx = -999, ty = -999, raf = 0;
    const loop = () => {
      gx += (tx - gx) * 0.14; gy += (ty - gy) * 0.14;
      glow.style.setProperty('--cx', gx + 'px'); glow.style.setProperty('--cy', gy + 'px');
      raf = Math.abs(tx - gx) + Math.abs(ty - gy) > 0.5 ? requestAnimationFrame(loop) : 0;
    };
    addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY; body.classList.add('has-pointer');
      if (!raf) raf = requestAnimationFrame(loop);
      const card = e.target.closest && e.target.closest('.card');
      if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', e.clientX - r.left + 'px'); card.style.setProperty('--my', e.clientY - r.top + 'px'); }
    }, { passive: true });
    document.addEventListener('pointerleave', () => body.classList.remove('has-pointer'));
  }

  /* ── Menü: kaydırma durumu, gizlenme, hareketli hap ──────────── */
  const nav = $('#nav');
  let lastY = scrollY;
  const onScroll = () => {
    const y = scrollY;
    nav.classList.toggle('is-scrolled', y > 24);
    if (!body.classList.contains('menu-open')) nav.classList.toggle('is-hidden', y > 420 && y > lastY + 4);
    if (y < lastY - 4 || y < 420) nav.classList.remove('is-hidden');
    lastY = y;
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // Menü sığmıyorsa önce sıkışır, yine sığmazsa menü düğmesine iner
  const inner = $('.nav-inner'), son = $('.nav-actions');
  const sigdir = () => {
    nav.classList.remove('nav-sik', 'nav-dar');
    const tasti = () => son.getBoundingClientRect().right > inner.getBoundingClientRect().right - 8;
    if (tasti()) { nav.classList.add('nav-sik'); if (tasti()) nav.classList.add('nav-dar'); }
  };
  sigdir(); addEventListener('resize', sigdir); document.fonts?.ready.then(sigdir);

  const pill = $('.nav-pill'), links = $$('.nav-link');
  const movePill = (el) => {
    if (!pill) return;
    if (!el) { pill.style.opacity = '0'; return; }
    pill.style.opacity = '1'; pill.style.width = el.offsetWidth + 'px'; pill.style.transform = `translateX(${el.offsetLeft}px)`;
  };
  const activeLink = () => $('.nav-link.is-active');
  links.forEach((l) => l.addEventListener('mouseenter', () => movePill(l)));
  $('.nav-links')?.addEventListener('mouseleave', () => movePill(activeLink()));
  requestAnimationFrame(() => { if (pill) { pill.style.transition = 'none'; movePill(activeLink()); requestAnimationFrame(() => (pill.style.transition = '')); } });
  document.fonts?.ready.then(() => movePill(activeLink()));

  // Ana sayfada bölüm görünür olunca menüde işaretle
  if (body.classList.contains('page-home')) {
    const map = { hakkimda: 'about', iletisim: 'contact' };
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      const id = map[e.target.id] || 'home';
      links.forEach((l) => l.classList.toggle('is-active', l.dataset.nav === id));
      movePill(activeLink());
    }), { rootMargin: '-45% 0px -50% 0px' });
    ['top', 'hakkimda', 'one-cikan', 'iletisim'].forEach((id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  // Mobil menü
  const menuBtn = $('[data-menu-toggle]'), mMenu = $('#mobile-menu');
  const setMenu = (open) => {
    body.classList.toggle('menu-open', open);
    menuBtn?.setAttribute('aria-expanded', String(open));
    mMenu?.setAttribute('aria-hidden', String(!open));
    menuBtn?.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  };
  menuBtn?.addEventListener('click', () => setMenu(!body.classList.contains('menu-open')));
  $$('.m-link').forEach((a) => a.addEventListener('click', () => setMenu(false)));

  /* ── Görünür olunca belirme ──────────────────────────────────── */
  const revealIO = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); revealIO.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('[data-reveal], .fidm-shot').forEach((el) => revealIO.observe(el));

  /* ── Mıknatıs düğmeler ve 3B eğim ────────────────────────────── */
  if (finePointer && !reduce) {
    $$('.magnetic').forEach((b) => {
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.22}px, ${(e.clientY - r.top - r.height / 2) * 0.32}px)`;
      });
      b.addEventListener('pointerleave', () => (b.style.transform = ''));
    });
    $$('[data-tilt]').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
      });
      el.addEventListener('pointerleave', () => (el.style.transform = ''));
    });
  }

  /* ── Hero: harf karıştırma efekti ────────────────────────────── */
  const GLYPHS = '!<>-_\\/[]{}—=+*^?#01ABCDEFGHIJKLMNOPRSTUVYZ';
  const scramble = (el, delay) => {
    const accent = el.querySelector('.accent');
    const target = el.dataset.scramble;
    setTimeout(() => {
      el.classList.add('is-in');
      if (reduce) return;
      // zamana dayalı: kare hızından bağımsız olarak ~1 saniyede tamamlanır
      const t0 = performance.now();
      const queue = [...target].map((ch, i) => ({ ch, start: Math.random() * 160 + i * 18, end: Math.random() * 240 + 360 + i * 42 }));
      const total = Math.max(...queue.map((q) => q.end));
      let lastSwap = 0, glyphs = queue.map(() => '');
      const tick = (now) => {
        const t = now - t0;
        if (now - lastSwap > 45) { glyphs = queue.map(() => GLYPHS[(Math.random() * GLYPHS.length) | 0]); lastSwap = now; }
        let out = '';
        queue.forEach((q, i) => {
          if (t >= q.end || q.ch === ' ') out += q.ch;
          else if (t >= q.start) out += `<span class="scr">${glyphs[i]}</span>`;
          else out += `<span style="opacity:.12">${q.ch}</span>`;
        });
        el.innerHTML = out;
        if (t < total) requestAnimationFrame(tick);
        else el.innerHTML = accent ? target.replace(/\.$/, '') + '<span class="accent">.</span>' : target;
      };
      requestAnimationFrame(tick);
    }, delay);
  };
  $$('[data-scramble]').forEach((el, i) => scramble(el, 150 + i * 160));

  /* ── Hero: dönen yazı ────────────────────────────────────────── */
  const typed = $('[data-typed]');
  if (typed && !reduce) {
    const words = JSON.parse(typed.dataset.typed); let wi = 0, ci = words[0].length, del = true;
    const step = () => {
      const w = words[wi];
      if (del) { ci--; typed.textContent = w.slice(0, ci); if (ci === 0) { del = false; wi = (wi + 1) % words.length; } return setTimeout(step, 28); }
      const nw = words[wi]; ci++; typed.textContent = nw.slice(0, ci);
      if (ci === nw.length) { del = true; return setTimeout(step, 2300); }
      setTimeout(step, 55 + Math.random() * 45);
    };
    setTimeout(step, 2600);
  }

  /* ── Hero: imlece tepki veren nokta alanı ────────────────────── */
  const canvas = $('.hero-canvas');
  if (canvas && !reduce) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = 1, dots = [], mx = -1e4, my = -1e4, visible = true, t = 0;
    const GAP = 30, dotRgb = getComputedStyle(canvas).getPropertyValue('--accent-rgb') || '166,255,77';
    const resize = () => {
      const r = canvas.getBoundingClientRect(); dpr = Math.min(devicePixelRatio || 1, 2);
      W = r.width; H = r.height; canvas.width = W * dpr; canvas.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = [];
      const ox = (W % GAP) / 2, oy = (H % GAP) / 2;
      for (let y = oy; y < H; y += GAP) for (let x = ox; x < W; x += GAP) dots.push({ x, y, ox: x, oy: y, vx: 0, vy: 0 });
    };
    const draw = () => {
      if (!visible) return;
      t += 0.012; ctx.clearRect(0, 0, W, H);
      for (const d of dots) {
        const dx = d.x - mx, dy = d.y - my, dist = Math.hypot(dx, dy), R = 150;
        if (dist < R) { const f = (1 - dist / R) * 2.4; d.vx += (dx / (dist || 1)) * f; d.vy += (dy / (dist || 1)) * f; }
        d.vx += (d.ox - d.x) * 0.06; d.vy += (d.oy - d.y) * 0.06; d.vx *= 0.82; d.vy *= 0.82; d.x += d.vx; d.y += d.vy;
        const wave = (Math.sin(d.ox * 0.008 + t) + Math.cos(d.oy * 0.01 - t * 0.8)) * 0.5;
        const near = Math.max(0, 1 - Math.hypot(d.x - mx, d.y - my) / 220);
        const a = 0.07 + (wave + 1) * 0.045 + near * 0.6;
        ctx.fillStyle = near > 0.05 ? `rgba(${dotRgb},${a})` : `rgba(255,255,255,${a})`;
        const s = 1 + near * 1.4;
        ctx.fillRect(d.x - s / 2, d.y - s / 2, s, s);
      }
      requestAnimationFrame(draw);
    };
    resize(); addEventListener('resize', resize);
    addEventListener('pointermove', (e) => { const r = canvas.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
    new IntersectionObserver(([e]) => { const was = visible; visible = e.isIntersecting; if (visible && !was) draw(); }).observe(canvas);
    draw();
  }

  /* ── Terminal yazma animasyonu ───────────────────────────────── */
  $$('[data-terminal]').forEach((term) => {
    const lines = JSON.parse($('.term-script', term).textContent);
    const code = $('code', term);
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const render = (html, cursor) => (code.innerHTML = html + (cursor ? '<span class="cur"></span>' : ''));
    if (reduce) { render(lines.map(([p, s]) => (p ? `<span class="p">${p}</span>${esc(s)}` : `<span class="o">${esc(s)}</span>`)).join('\n'), true); return; }
    let started = false;
    new IntersectionObserver(([e], o) => {
      if (!e.isIntersecting || started) return; started = true; o.disconnect();
      let html = '', li = 0;
      const nextLine = () => {
        if (li >= lines.length) return render(html, true);
        const [p, s] = lines[li++];
        if (!p) { html += `<span class="o">${esc(s)}</span>\n`; render(html, true); return setTimeout(nextLine, 260); }
        let ci = 0; const pre = html + `<span class="p">${p}</span>`;
        const typeCh = () => { ci++; render(pre + esc(s.slice(0, ci)), true); if (ci < s.length) setTimeout(typeCh, 32 + Math.random() * 40); else { html = pre + esc(s) + '\n'; setTimeout(nextLine, 380); } };
        setTimeout(typeCh, 300);
      };
      nextLine();
    }, { threshold: 0.4 }).observe(term);
  });

  /* ── Sayaç ───────────────────────────────────────────────────── */
  const countUp = (el, to) => {
    if (reduce || !Number.isFinite(to)) { el.textContent = to; return; }
    const t0 = performance.now(), dur = 1200;
    const f = (now) => { const p = clamp((now - t0) / dur, 0, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(f); };
    requestAnimationFrame(f);
  };
  $$('[data-count]').forEach((el) => countUp(el, +el.dataset.count));

  /* ── GitHub canlı verileri (oturum başına önbellekli) ────────── */
  const gh = async (path) => {
    const key = 'gh:' + path, hit = sessionStorage.getItem(key);
    if (hit) return JSON.parse(hit);
    const r = await fetch('https://api.github.com/' + path, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error(r.status);
    const j = await r.json(); sessionStorage.setItem(key, JSON.stringify(j)); return j;
  };
  if ($('[data-gh-repos]')) gh('users/SelmTalha').then((u) => $$('[data-gh-repos]').forEach((el) => countUp(el, u.public_repos))).catch(() => {});
  if ($('[data-fidm-version], [data-fidm-stars], [data-fidm-setup]')) {
    gh('repos/SelmTalha/FIDM/releases/latest').then((rel) => {
      const v = rel.tag_name + (/\bLTS\b/i.test(rel.name || '') ? ' LTS · Uzun Süreli Destek' : ''); const setup = rel.assets.find((a) => /^FIDM-Setup-.*\.exe$/i.test(a.name));
      $$('[data-fidm-version]').forEach((el) => (el.textContent = v));
      if (setup) {
        $$('[data-fidm-setup]').forEach((a) => (a.href = setup.browser_download_url));
        $$('[data-fidm-size]').forEach((el) => (el.textContent = Math.round(setup.size / 1048576) + ' MB'));
        $$('[data-fidm-file]').forEach((el) => (el.textContent = setup.name));
        if (setup.digest) $$('[data-fidm-sha]').forEach((el) => (el.textContent = setup.digest.replace(/^sha256:/, '')));
      }
      $$('[data-fidm-date]').forEach((el) => (el.textContent = new Date(rel.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })));
    }).catch(() => {});
    gh('repos/SelmTalha/FIDM').then((r) => $$('[data-fidm-stars]').forEach((el) => (el.textContent = r.stargazers_count))).catch(() => {});
  }

  /* ── Photo AI: GitHub verisi, videolar, difüzyon, önce/sonra, sihirbaz ── */
  if ($('[data-pai-version], [data-pai-stars], [data-pai-setup]')) {
    gh('repos/SelmTalha/PhotoAI/releases/latest').then((rel) => {
      const setup = rel.assets.find((a) => /^PhotoAI-Setup-.*\.exe$/i.test(a.name));
      $$('[data-pai-version]').forEach((el) => (el.textContent = rel.tag_name));
      if (setup) {
        $$('[data-pai-setup]').forEach((a) => (a.href = setup.browser_download_url));
        $$('[data-pai-size]').forEach((el) => (el.textContent = (setup.size / 1048576).toFixed(1).replace('.', ',') + ' MB'));
        $$('[data-pai-file]').forEach((el) => (el.textContent = setup.name));
        if (setup.digest) $$('[data-pai-sha]').forEach((el) => (el.textContent = setup.digest.replace(/^sha256:/, '')));
      }
      $$('[data-pai-date]').forEach((el) => (el.textContent = new Date(rel.published_at).toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })));
    }).catch(() => {});
    gh('repos/SelmTalha/PhotoAI').then((r) => $$('[data-pai-stars]').forEach((el) => (el.textContent = r.stargazers_count))).catch(() => {});
  }

  // Videolar yalnızca görünürken oynar (pil ve veri dostu)
  const vids = $$('[data-pai-video]');
  if (vids.length) {
    if (reduce) vids.forEach((v) => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
    else {
      const vo = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
        if (isIntersecting) { if (v.preload !== 'auto') v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
      }), { threshold: 0.35 });
      vids.forEach((v) => vo.observe(v));
    }
  }

  // Gürültüden görsele: difüzyon adımlarını canlandırır
  const escH = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  $$('[data-diffuse]').forEach((box) => {
    const cv = $('canvas', box), ctx = cv.getContext('2d'), W = cv.width, H = cv.height;
    const out = (k) => box.querySelector(`[data-d="${k}"]`);
    const img = new Image(); img.decoding = 'async'; img.src = box.dataset.src;
    const small = document.createElement('canvas'), sctx = small.getContext('2d');
    const noises = Array.from({ length: 4 }, () => {
      const c = document.createElement('canvas'); c.width = c.height = 128;
      const x = c.getContext('2d'), d = x.createImageData(128, 128);
      for (let i = 0; i < d.data.length; i += 4) { d.data[i] = Math.random() * 255; d.data[i + 1] = Math.random() * 255; d.data[i + 2] = Math.random() * 255; d.data[i + 3] = 255; }
      x.putImageData(d, 0, 0); return c;
    });
    const tr = 'gün doğumunda sisli bir dağ gölü, karlı dağlar, altın ışık';
    const en = 'misty alpine lake at sunrise, snowy peaks, golden light';
    const STEPS = 30, RUN = 5600, HOLD = 2600, TYPE = 1700;
    let t0 = 0, raf = 0, visible = false, frame = 0, lastTyped = -1;
    const draw = (p) => {
      const n = Math.pow(1 - p, 1.5);
      const res = Math.max(6, Math.round(8 + p * p * (W - 8)));
      small.width = small.height = res;
      sctx.imageSmoothingQuality = 'high'; sctx.drawImage(img, 0, 0, res, res);
      ctx.imageSmoothingEnabled = true; ctx.filter = n > 0.02 ? `blur(${(n * 10).toFixed(1)}px) saturate(${(0.6 + 0.4 * p).toFixed(2)})` : 'none';
      ctx.drawImage(small, 0, 0, W, H); ctx.filter = 'none';
      if (n > 0.01) {
        ctx.globalAlpha = Math.min(1, n * 1.08); ctx.imageSmoothingEnabled = false;
        ctx.drawImage(noises[(frame >> 1) % noises.length], 0, 0, W, H);
        ctx.globalAlpha = 1;
      }
    };
    const setMeta = (p, typed) => {
      out('step').textContent = `${Math.round(p * STEPS)}/${STEPS}`;
      out('noise').textContent = Math.round(Math.pow(1 - p, 1.5) * 100) + '%';
      out('bar').style.width = (p * 100).toFixed(1) + '%';
      if (typed === lastTyped) { box.classList.toggle('is-done', p >= 1); return; }
      lastTyped = typed;
      out('prompt').innerHTML = `<span class="tr">${escH(tr.slice(0, typed))}</span>${typed >= tr.length ? `<span class="en">→ ${escH(en)}</span>` : '<span class="caret"></span>'}`;
      box.classList.toggle('is-done', p >= 1);
    };
    const loop = (now) => {
      if (!visible) { raf = 0; return; }
      frame++;
      const el = (now - t0) % (TYPE + RUN + HOLD);
      const typed = Math.min(tr.length, Math.floor((el / TYPE) * tr.length));
      const p = el < TYPE ? 0 : Math.min(1, (el - TYPE) / RUN);
      const q = Math.floor(p * STEPS) / STEPS;
      draw(q); setMeta(q, typed);
      raf = requestAnimationFrame(loop);
    };
    img.onload = () => {
      if (reduce) { draw(1); setMeta(1, tr.length); return; }
      draw(0); setMeta(0, 0);
      new IntersectionObserver(([e]) => {
        visible = e.isIntersecting;
        if (visible && !raf) { t0 = performance.now(); raf = requestAnimationFrame(loop); }
      }, { threshold: 0.3 }).observe(box);
    };
  });

  // Önce / sonra sürgüsü
  $$('[data-ba]').forEach((ba) => {
    const r = $('input', ba), set = () => ba.style.setProperty('--x', r.value + '%');
    r.addEventListener('input', () => { ba.classList.add('is-touched'); set(); });
    set();
    if (!reduce) {
      let shown = false;
      new IntersectionObserver(([e]) => {
        if (!e.isIntersecting || shown || ba.classList.contains('is-touched')) return;
        shown = true; const s0 = performance.now();
        const f = (now) => {
          if (ba.classList.contains('is-touched')) return;
          const k = Math.min(1, (now - s0) / 2600);
          r.value = 50 + Math.sin(k * Math.PI * 2) * 32 * (1 - k * 0.3); set();
          if (k < 1) requestAnimationFrame(f); else { r.value = 50; set(); }
        };
        requestAnimationFrame(f);
      }, { threshold: 0.6 }).observe(ba);
    }
  });

  // Kurulum sihirbazı slaytları
  $$('[data-wizard]').forEach((wz) => {
    const imgs = $$('.wizard-frame img', wz), dots = $$('.wizard-dots button', wz);
    let i = 0, timer = 0, visible = false, hold = 0;
    const go = (n) => { i = (n + imgs.length) % imgs.length; imgs.forEach((im, k) => im.classList.toggle('is-on', k === i)); dots.forEach((d, k) => d.setAttribute('aria-pressed', k === i)); };
    const tick = () => { if (visible && !reduce && Date.now() > hold) go(i + 1); };
    dots.forEach((d, k) => d.addEventListener('click', () => { go(k); hold = Date.now() + 9000; }));
    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !timer) timer = setInterval(tick, 2600);
      else if (!visible) { clearInterval(timer); timer = 0; }
    }, { threshold: 0.4 }).observe(wz);
  });

  /* ── Panel blokları: ışık kutusu ve paralaks ─────────────────── */
  const shots = $$('.gallery img, .slider img');
  if (shots.length) {
    let box, cur = 0, group = [];
    const show = (i) => {
      cur = (i + group.length) % group.length; const im = group[cur];
      $('img', box).src = im.currentSrc || im.src; $('img', box).alt = im.alt;
      $('p', box).textContent = im.closest('figure')?.querySelector('figcaption')?.textContent || '';
    };
    const close = () => { const b = box; if (!b) return; box = null; b.classList.remove('is-on'); body.style.overflow = ''; setTimeout(() => b.remove(), 300); group[cur]?.focus?.(); };
    const open = (im) => {
      group = $$('img', im.closest('.gallery, .slider'));
      box = document.createElement('div'); box.className = 'lightbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Fotoğraf');
      box.innerHTML = '<img alt=""><p></p><button class="lb-close" type="button" aria-label="Kapat">✕</button>' + (group.length > 1 ? '<button class="lb-prev" type="button" aria-label="Önceki">←</button><button class="lb-next" type="button" aria-label="Sonraki">→</button>' : '');
      box.addEventListener('click', (e) => { if (e.target.closest('.lb-prev')) show(cur - 1); else if (e.target.closest('.lb-next')) show(cur + 1); else if (e.target.tagName !== 'IMG') close(); });
      body.appendChild(box); body.style.overflow = 'hidden'; show(group.indexOf(im)); void box.offsetWidth; box.classList.add('is-on'); $('.lb-close', box).focus();
    };
    shots.forEach((im) => { im.tabIndex = 0; im.addEventListener('click', () => open(im)); im.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.stopPropagation(); open(im); } }); });
    document.addEventListener('keydown', (e) => { if (!box) return; if (e.key === 'Escape') close(); else if (e.key === 'ArrowLeft') show(cur - 1); else if (e.key === 'ArrowRight') show(cur + 1); });
  }
  const para = $$('[data-parallax]');
  if (para.length && !reduce) {
    const run = () => para.forEach((el) => { const r = el.getBoundingClientRect(); el.style.translate = `0 ${((r.top + r.height / 2 - innerHeight / 2) * -0.01 * (+el.dataset.parallax || 8)).toFixed(1)}px`; });
    let q = 0; addEventListener('scroll', () => { if (!q) q = requestAnimationFrame(() => { q = 0; run(); }); }, { passive: true }); run();
  }

  /* ── Kopyalama düğmeleri ─────────────────────────────────────── */
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.copy, [data-copy], [data-copy-link]');
    if (!btn) return;
    let text;
    if (btn.hasAttribute('data-copy-link')) text = location.href.split('#')[0];
    else if (btn.dataset.copy) text = btn.dataset.copy;
    else if (btn.dataset.copyFrom) text = $(btn.dataset.copyFrom)?.textContent;
    else text = (btn.closest('figure.code, .cmd, .checksum')?.querySelector('code') || {}).textContent;
    if (!text || !(await copyText(text.trim()))) return;
    if (btn.classList.contains('copy')) { const o = btn.textContent; btn.textContent = 'Kopyalandı ✓'; btn.classList.add('is-done'); setTimeout(() => { btn.textContent = o; btn.classList.remove('is-done'); }, 1600); }
    else toast('Bağlantı kopyalandı');
  });

  /* ── Sekmeler ────────────────────────────────────────────────── */
  $$('[role="tablist"]').forEach((list) => {
    const tabs = $$('[role="tab"]', list);
    const select = (tab) => tabs.forEach((t) => { const on = t === tab; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; document.getElementById(t.getAttribute('aria-controls')).hidden = !on; });
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => { const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0; if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; select(n); n.focus(); } });
    });
  });

  /* ── Blog: filtre, arama, kapak önizleme ─────────────────────── */
  const list = $('.post-list');
  if (list) {
    const rows = $$('.post-list .post-row'), input = $('.search input'), filters = $$('.filter'), empty = $('.empty-msg');
    const norm = (s) => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i');
    let cat = decodeURIComponent(location.hash.slice(1)) || '';
    const apply = () => {
      const q = norm(input?.value || ''); let n = 0;
      rows.forEach((r) => { const ok = (!cat || r.dataset.cat === cat) && (!q || norm(r.dataset.search).includes(q)); r.classList.toggle('is-hidden', !ok); if (ok) n++; });
      filters.forEach((f) => f.classList.toggle('is-active', f.dataset.cat === cat));
      if (empty) empty.hidden = n > 0;
    };
    filters.forEach((f) => f.addEventListener('click', () => { cat = f.dataset.cat; history.replaceState(null, '', cat ? '#' + encodeURIComponent(cat) : location.pathname); apply(); }));
    input?.addEventListener('input', apply);
    if (!filters.some((f) => f.dataset.cat === cat)) cat = '';
    apply();

    const prev = $('.hover-preview');
    if (prev && finePointer) {
      const img = $('img', prev); let px = 0, py = 0, cx = 0, cy = 0, raf = 0;
      const loop = () => { cx += (px - cx) * 0.18; cy += (py - cy) * 0.18; prev.style.setProperty('--px', cx + 'px'); prev.style.setProperty('--py', cy + 'px'); raf = requestAnimationFrame(loop); };
      rows.forEach((r) => {
        r.addEventListener('pointerenter', () => { if (!r.dataset.cover) return; img.src = r.dataset.cover; prev.classList.add('is-on'); if (!raf) raf = requestAnimationFrame(loop); });
        r.addEventListener('pointerleave', () => prev.classList.remove('is-on'));
      });
      $$('.post-list').forEach((l) => {
        l.addEventListener('pointermove', (e) => { px = e.clientX + 28; py = e.clientY - 100; });
        l.addEventListener('pointerleave', () => { cancelAnimationFrame(raf); raf = 0; });
      });
    }
  }

  /* ── Yazı: okuma çubuğu ve içindekiler takibi ────────────────── */
  const prog = $('.read-progress');
  const prose = $('.prose');
  if (prog && prose) {
    const upd = () => { const r = prose.getBoundingClientRect(); const p = clamp((innerHeight * 0.35 - r.top) / r.height, 0, 1); prog.style.setProperty('--p', p); };
    addEventListener('scroll', upd, { passive: true }); upd();
    const tocLinks = $$('.toc a');
    if (tocLinks.length) {
      const heads = tocLinks.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1)))).filter(Boolean);
      const io = new IntersectionObserver((es) => es.forEach((e) => {
        if (e.isIntersecting) tocLinks.forEach((a) => a.classList.toggle('is-active', a.hash.slice(1) === e.target.id));
      }), { rootMargin: '-10% 0px -75% 0px' });
      heads.forEach((h) => io.observe(h));
    }
  }

  /* ── FIDM: çok bağlantılı indirme simülasyonu ────────────────── */
  const engine = $('[data-engine]');
  if (engine) {
    const bar = $('.engine-bar', engine), log = $('.engine-log', engine);
    const out = { pct: $('[data-e="pct"]', engine), speed: $('[data-e="speed"]', engine), conns: $('[data-e="conns"]', engine) };
    const SIZE = 269; // MB
    let segs, running = false, tm = 0;
    const addLog = (html) => { const d = document.createElement('div'); d.innerHTML = html; log.appendChild(d); while (log.children.length > 9) log.firstChild.remove(); };
    const renderBar = () => {
      bar.innerHTML = segs.map((s) => `<div class="seg${s.done >= s.len ? ' done' : ''}" style="flex-basis:${(s.len / SIZE) * 100}%"><i style="--w:${(s.done / s.len) * 100}%"></i><b>${s.id}</b></div>`).join('');
    };
    const reset = () => { segs = [{ id: 1, start: 0, len: SIZE, done: 0, speed: 6 }]; log.innerHTML = ''; addLog('<span class="ok">→</span> HEAD Range: bytes=0-0 → <span class="ok">206</span> · 269 MB · aralık destekli'); renderBar(); };
    const tick = () => {
      if (!running) return;
      // yeni bağlantı: en büyük yarım parçanın ikinci yarısını al
      if (segs.length < 8 && Math.random() < 0.28) {
        const big = segs.filter((s) => s.len - s.done > 12).sort((a, b) => (b.len - b.done) - (a.len - a.done))[0];
        if (big) {
          const rem = big.len - big.done, half = rem / 2;
          big.len -= half;
          const ns = { id: segs.length + 1, start: big.start + big.len, len: half, done: 0, speed: 4 + Math.random() * 6 };
          segs.splice(segs.indexOf(big) + 1, 0, ns);
          addLog(`<span class="ok">+</span> bağlantı #${ns.id} → bytes=${Math.round(ns.start * 1048576)}-… · <span class="ok">206</span>`);
          if (Math.random() < 0.12) addLog('<span class="w">!</span> 503 Retry-After: 2 → sunucu bütçesi düşürüldü, devam');
        }
      }
      let tot = 0, done = 0;
      segs.forEach((s) => { const sp = s.speed * (0.7 + Math.random() * 0.6); if (s.done < s.len) { s.done = Math.min(s.len, s.done + sp * 0.12); tot += sp; } done += s.done; });
      renderBar();
      const pct = (done / SIZE) * 100;
      out.pct.textContent = pct.toFixed(1) + '%'; out.speed.textContent = tot.toFixed(1) + ' MB/s'; out.conns.textContent = segs.filter((s) => s.done < s.len).length;
      if (pct >= 99.99) {
        addLog('<span class="ok">✓</span> boyut doğrulandı · .fidm-part → Big Buck Bunny 4K.mp4');
        running = false; tm = setTimeout(() => { reset(); running = true; tick(); }, 3500); return;
      }
      tm = setTimeout(tick, 120);
    };
    reset();
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !running) { running = true; tick(); } else if (!e.isIntersecting) { running = false; clearTimeout(tm); } }, { threshold: 0.3 }).observe(engine);
  }

  /* ── Komut paleti (Ctrl+K) ───────────────────────────────────── */
  const pal = $('#palette');
  if (pal) {
    const inp = $('input', pal), ul = $('.palette-list', pal);
    let items = null, sel = 0, shown = [];
    const arrow = '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
    const norm = (s = '') => s.toLocaleLowerCase('tr').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ı/g, 'i');
    const escH = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const draw = () => {
      const q = norm(inp.value.trim());
      shown = !q ? items.slice(0, 9) : items.filter((it) => norm(`${it.t} ${it.d || ''} ${it.k} ${it.g || ''}`).includes(q)).slice(0, 12);
      sel = clamp(sel, 0, Math.max(0, shown.length - 1));
      ul.innerHTML = shown.length ? shown.map((it, i) => `<li class="${i === sel ? 'is-sel' : ''}" role="option"><a href="${it.u}"${/^https?:/.test(it.u) ? ' target="_blank" rel="noopener"' : ''}><span class="k">${escH(it.k)}</span><span class="t">${escH(it.t)}</span>${arrow}</a></li>`).join('') : '<li class="palette-empty">Sonuç bulunamadı.</li>';
      ul.querySelector('.is-sel')?.scrollIntoView({ block: 'nearest' });
    };
    const open = async () => {
      pal.hidden = false; body.style.overflow = 'hidden'; inp.value = ''; sel = 0; setTimeout(() => inp.focus(), 10);
      if (!items) { ul.innerHTML = '<li class="palette-empty">Yükleniyor…</li>'; try { items = await (await fetch('/search.json')).json(); } catch { items = []; } }
      draw();
    };
    const close = () => { pal.hidden = true; body.style.overflow = ''; };
    $$('[data-palette-open]').forEach((b) => b.addEventListener('click', open));
    $$('[data-palette-close]', pal).forEach((b) => b.addEventListener('click', close));
    inp.addEventListener('input', () => { sel = 0; draw(); });
    ul.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); pal.hidden ? open() : close(); return; }
      if (e.key === '/' && pal.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); return; }
      if (pal.hidden) { if (e.key === 'Escape' && body.classList.contains('menu-open')) setMenu(false); return; }
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowDown') { e.preventDefault(); sel++; draw(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel--; draw(); }
      else if (e.key === 'Enter' && shown[sel]) { e.preventDefault(); const a = ul.querySelector('.is-sel a'); close(); a.target ? window.open(a.href, '_blank', 'noopener') : (location.href = a.href); }
    });
  }

  /* ── Yukarı çık ve yumuşak sayfa geçişi ──────────────────────── */
  $$('[data-to-top]').forEach((b) => b.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })));
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.hash) || /\.(xml|json|txt|exe|zip|bat)$/.test(url.pathname)) return;
    if (reduce) return;
    e.preventDefault(); body.classList.add('is-leaving'); setTimeout(() => (location.href = url.href), 220);
  });
  addEventListener('pageshow', (e) => { if (e.persisted) body.classList.remove('is-leaving'); });
})();
