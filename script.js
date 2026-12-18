/* ============================================================
   AETHER — interactions
   Vanilla JS. No dependencies.
   ============================================================ */
(() => {
  'use strict';

  const $  = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;

  const html = document.documentElement;
  const body = document.body;

  const STORE_THEME = 'aether-theme';
  const STORE_LANG  = 'aether-lang';
  const STORE_CART  = 'aether-bag-v1';

  let lang = 'en';
  try { if (localStorage.getItem(STORE_LANG) === 'ru') lang = 'ru'; } catch (err) { /* ignore */ }
  let theme = html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

  /* ---------------------------------------------------------
     CATALOG + I18N — shared with category pages (catalog.js)
     --------------------------------------------------------- */
  const { PRODUCTS, ORDER, POPULAR, FEATURED, SPEC_RU, I18N } = window.AETHER;

  const money = n => '$' + n.toLocaleString('en-US');

  const STAR_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-star"/></svg>';
  function hydrateStars(root = document) {
    $$('[data-stars]', root).forEach(el => {
      const n = clamp(parseInt(el.dataset.stars, 10) || 5, 1, 5);
      el.innerHTML = STAR_SVG.repeat(n);
      el.setAttribute('aria-label', `${n} / 5`);
    });
  }

  /* Word-by-word headline reveal: plain words rise one by one, <em> phrases rise as one unit */
  function splitHeading(el) {
    if (!el) return;
    const wasIn = el.classList.contains('is-in');
    const frag = document.createDocumentFragment();
    Array.from(el.childNodes).forEach(child => {
      if (child.nodeType === 3) {
        child.textContent.split(/(\s+)/).forEach(part => {
          if (!part) return;
          if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('i'); i.textContent = part;
          w.appendChild(i); frag.appendChild(w);
        });
      } else if (child.nodeType === 1) {
        if (child.tagName === 'BR') { frag.appendChild(document.createElement('br')); return; }
        const w = document.createElement('span'); w.className = 'w w--em';
        const i = document.createElement('i');
        i.appendChild(child.cloneNode(true));
        w.appendChild(i); frag.appendChild(w);
      }
    });
    el.innerHTML = '';
    el.appendChild(frag);
    Array.from(el.querySelectorAll('.w')).forEach((w, idx) => w.style.setProperty('--wi', idx));
    if (wasIn) {
      el.classList.remove('is-in');
      void el.offsetWidth;
      requestAnimationFrame(() => el.classList.add('is-in'));
    }
  }

  let I = I18N[lang] || I18N.en;
  const t = key => {
    if (I[key] !== undefined) return I[key];
    if (I18N.en[key] !== undefined) return I18N.en[key];
    return key;
  };
  const tx = obj => (obj && (obj[lang] || obj.en)) || '';
  const fmt = (str, vars) => String(str).replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));

  function applyStaticLang() {
    html.setAttribute('lang', lang);
    const langLabel = $('#langLabel');
    if (langLabel) langLabel.textContent = lang === 'en' ? 'EN' : 'RU';

    document.title = lang === 'ru'
      ? 'AETHER — Звук, зрение, больше'
      : 'AETHER — Sound, Vision, Beyond';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', lang === 'ru'
      ? 'AETHER — копенгагенский бутик точной электроники для звука, работы и стола: только реальные товары проверенных брендов, протестированные в нашей студии.'
      : 'AETHER is a Copenhagen boutique for precision audio, computing and desk objects — real gear from the brands we trust, tested in our studio.');

    $$('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });
    $$('[data-split]').forEach(splitHeading);
    hydrateStars();
    $$('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
    $$('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', t(el.dataset.i18nPh)); });

    const themeBtn = $('#themeBtn');
    if (themeBtn) themeBtn.setAttribute('aria-label', theme === 'light'
      ? (lang === 'ru' ? 'Включить ночную тему' : 'Switch to night theme')
      : t('ariaTheme'));
    const menuBtn = $('#menuBtn');
    if (menuBtn) menuBtn.setAttribute('aria-label', menu && menu.classList.contains('is-open') ? t('ariaCloseMenu') : t('ariaMenu'));
  }

  /* ---------------------------------------------------------
     PRELOADER
     --------------------------------------------------------- */
  const loader = $('#loader');
  const loadNum = $('#loadNum');
  const loadBar = $('#loadBar');
  let pageLoaded = document.readyState === 'complete';
  window.addEventListener('load', () => { pageLoaded = true; });

  function finishLoading() {
    if (!loader || loader.classList.contains('is-done')) return;
    body.classList.remove('is-loading');
    body.classList.add('is-ready');
    loader.classList.add('is-done');
    window.setTimeout(() => { loader.style.display = 'none'; }, 1150);
    requestAnimationFrame(() => updateScrollUI());
  }

  function runLoader() {
    if (!loader) { body.classList.add('is-ready'); body.classList.remove('is-loading'); return; }
    if (reduceMotion) { loadNum.textContent = '100'; loadBar.style.width = '100%'; finishLoading(); return; }
    const start = performance.now();
    const duration = 1500;
    function tick(now) {
      const p = clamp((now - start) / duration, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const value = Math.round(eased * 100);
      loadNum.textContent = value;
      loadBar.style.width = value + '%';
      if (p < 1) requestAnimationFrame(tick);
      else window.setTimeout(finishLoading, pageLoaded ? 120 : 600);
    }
    requestAnimationFrame(tick);
    window.setTimeout(finishLoading, 4200);
  }

  /* ---------------------------------------------------------
     OVERLAY LOCK MANAGEMENT
     --------------------------------------------------------- */
  const overlays = { menu: false, search: false, drawer: false, modal: false };
  function syncLock() {
    const any = Object.values(overlays).some(Boolean);
    body.classList.toggle('is-locked', any);
  }

  /* ---------------------------------------------------------
     CURSOR
     --------------------------------------------------------- */
  if (finePointer) {
    html.classList.add('has-cursor');
    const dot = $('#cursorDot');
    const ring = $('#cursorRing');
    const label = $('#cursorLabel');
    let mx = -100, my = -100, rx = -100, ry = -100;
    let started = false;

    const showCursor = () => { dot.style.opacity = '1'; ring.style.opacity = '1'; };
    const hideCursor = () => { dot.style.opacity = '0'; ring.style.opacity = '0'; };

    window.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      mx = e.clientX; my = e.clientY;
      if (!started) { started = true; rx = mx; ry = my; }
      if (dot.style.opacity !== '1') showCursor();
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
    }, { passive: true });

    document.addEventListener('mouseleave', hideCursor);
    document.addEventListener('mouseenter', showCursor);
    document.addEventListener('touchstart', () => { hideCursor(); started = false; press(false); updateCursor(null); }, { passive: true });
    document.addEventListener('pointercancel', () => press(false));
    const press = on => {
      ring.classList.toggle('is-down', on);
      dot.classList.toggle('is-down', on);
    };
    window.addEventListener('pointerdown', e => { if (e.pointerType !== 'touch') press(true); });
    window.addEventListener('pointerup', e => { if (e.pointerType !== 'touch') press(false); });
    window.addEventListener('blur', () => press(false));

    const interactive = 'a, button, input, textarea, [data-cursor], [data-cursor-label]';
    function updateCursor(target) {
      const el = target && target.closest ? target : null;
      const labelled = el ? el.closest('[data-cursor-label]') : null;
      const hot = !labelled && el ? el.closest(interactive) : null;
      ring.classList.toggle('is-label', !!labelled);
      ring.classList.toggle('is-hover', !!hot);
      dot.classList.toggle('is-label', !!labelled);
      dot.classList.toggle('is-hot', !!hot);
      if (labelled) label.textContent = labelled.getAttribute('data-cursor-label') || 'VIEW';
    }
    document.addEventListener('pointerover', e => { if (e.pointerType !== 'touch') updateCursor(e.target); });
    document.addEventListener('pointerout', e => { if (e.pointerType !== 'touch' && !e.relatedTarget) updateCursor(null); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) press(false); });

    let lastT = performance.now();
    (function cursorLoop(now) {
      const t = typeof now === 'number' ? now : performance.now();
      const dt = Math.min(50, Math.max(0, t - lastT));
      lastT = t;
      const k = reduceMotion ? 1 : 1 - Math.exp(-dt / 90);
      rx = lerp(rx, mx, k);
      ry = lerp(ry, my, k);
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(cursorLoop);
    })(lastT);
  }

  /* ---------------------------------------------------------
     MAGNETIC BUTTONS
     --------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    $$('.magnetic').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        el.style.transition = 'transform .2s ease-out';
        el.style.transform = `translate(${(x * 7).toFixed(2)}px, ${(y * 5).toFixed(2)}px)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform .6s cubic-bezier(.16,1,.3,1)';
        el.style.transform = '';
      });
    });
  }

  /* ---------------------------------------------------------
     POINTER SPOTLIGHT + TILE PARALLAX
     --------------------------------------------------------- */
  if (finePointer && !reduceMotion) {
    const SPOT = '.pcard__media, .product__media, .bento__tile, .quote, .cta, .ethos__frame, .modal__media';
    const PAN = '.pcard__media, .product__media, .bento__tile';
    let spotEl = null;
    const clearSpot = el => {
      if (!el) return;
      el.style.removeProperty('--sx');
      el.style.removeProperty('--sy');
      el.style.removeProperty('--tx');
      el.style.removeProperty('--ty');
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    };
    document.addEventListener('pointermove', e => {
      if (e.pointerType === 'touch') return;
      const el = e.target.closest ? e.target.closest(SPOT) : null;
      if (el !== spotEl) { clearSpot(spotEl); spotEl = el; }
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) return;
      const x = clamp((e.clientX - r.left) / r.width, 0, 1);
      const y = clamp((e.clientY - r.top) / r.height, 0, 1);
      el.style.setProperty('--sx', (x * 100).toFixed(1) + '%');
      el.style.setProperty('--sy', (y * 100).toFixed(1) + '%');
      if (el.matches(PAN)) {
        el.style.setProperty('--tx', ((x - .5) * -9).toFixed(2) + 'px');
        el.style.setProperty('--ty', ((y - .5) * -7).toFixed(2) + 'px');
        el.style.setProperty('--rx', ((y - .5) * -5).toFixed(2) + 'deg');
        el.style.setProperty('--ry', ((x - .5) * 6).toFixed(2) + 'deg');
      }
    }, { passive: true });
    document.addEventListener('pointerleave', () => { clearSpot(spotEl); spotEl = null; }, { passive: true });
  }

  /* ---------------------------------------------------------
     HEADER / SCROLL UI / HORIZONTAL PIN
     --------------------------------------------------------- */
  const header = $('#header');
  const pageProgress = $('#pageProgress');
  const collection = $('#collection');
  const collectionTrack = $('#collectionTrack');
  const hProgress = $('#hProgress');
  const parallaxEls = $$('[data-parallax]');
  const heroInner = $('.hero__inner');
  let lastY = window.scrollY;
  let hMax = 0;
  let hX = 0, hProgressCur = 0, hVel = 0, hSkew = 0, hLastT = performance.now();
  let hCards = [];

  function layoutHorizontal() {
    if (!collection || !collectionTrack) return;
    if (window.innerWidth <= 900) {
      collection.style.height = '';
      collectionTrack.style.transform = '';
      hMax = 0;
      return;
    }
    const vh = window.innerHeight;
    const trackWidth = collectionTrack.scrollWidth;
    hMax = Math.max(0, trackWidth - window.innerWidth);
    collection.style.height = (vh + hMax) + 'px';
  }

  function applyTrackTransform() {
    if (!collectionTrack) return;
    collectionTrack.style.transform = `translate3d(${hX.toFixed(2)}px,0,0) skewX(${(-hSkew).toFixed(3)}deg)`;
  }

  function updateHorizontal() {
    if (!collection || !collectionTrack || hMax <= 0) return;
    const rect = collection.getBoundingClientRect();
    const progress = clamp(-rect.top / hMax, 0, 1);
    const now = performance.now();
    const dt = Math.max(8, now - hLastT);
    hLastT = now;
    const delta = progress - hProgressCur;
    hProgressCur = progress;
    hX = -progress * hMax;
    /* scroll velocity feeds a subtle skew + stretch while the rail glides */
    if (!reduceMotion) hVel = clamp(hVel * 0.5 + (delta / dt) * 2400, -1.35, 1.35);
    if (hProgress) hProgress.style.transform = `scaleX(${progress.toFixed(4)})`;
    if (reduceMotion) { hSkew = 0; applyTrackTransform(); }
    if (reduceMotion) return;
    const vw = window.innerWidth;
    hCards.forEach(card => {
      const r = card.getBoundingClientRect();
      if (r.right < -80 || r.left > vw + 80) return;
      const center = r.left + r.width / 2;
      const dist = Math.abs(center - vw * 0.5) / (vw * 0.5);
      const k = clamp(1 - dist, 0, 1);
      card.style.setProperty('--pf', (0.55 + 0.45 * k).toFixed(3));
      card.style.setProperty('--ps', ((1 - k) * 12).toFixed(2) + 'px');
      card.style.setProperty('--py', ((1 - k) * 20).toFixed(2) + 'px');
      card.style.setProperty('--pr', ((1 - k) * (card.offsetLeft % 2 ? 1.1 : -1.1)).toFixed(2) + 'deg');
    });
  }

  /* smooth rail inertia: skew springs toward scroll velocity, then settles to zero */
  (function railLoop() {
    if (collectionTrack && hMax > 0) {
      hSkew = lerp(hSkew, hVel * 1.9, 0.16);
      hVel = lerp(hVel, 0, 0.1);
      if (Math.abs(hSkew) < 0.0005 && Math.abs(hVel) < 0.0005) { hSkew = 0; hVel = 0; }
      applyTrackTransform();
    }
    requestAnimationFrame(railLoop);
  })();

  function updateHeroScroll() {
    if (!heroInner || reduceMotion) return;
    const y = window.scrollY;
    const h = Math.max(window.innerHeight * 0.92, 1);
    const p = clamp(y / h, 0, 1);
    heroInner.style.transform = `translate3d(0, ${(y * -0.12).toFixed(2)}px, 0) scale(${(1 - p * 0.035).toFixed(4)})`;
    heroInner.style.opacity = String(1 - p * 0.7);
  }

  function updateParallax() {
    if (reduceMotion) return;
    const vh = window.innerHeight;
    parallaxEls.forEach(el => {
      const r = el.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      const speed = parseFloat(el.dataset.parallax) || 0.08;
      const offset = (vh / 2 - (r.top + r.height / 2)) * speed;
      el.style.transform = `translate3d(0, ${clamp(offset, -46, 46).toFixed(2)}px, 0)`;
    });
  }

  function updateScrollUI() {
    const y = window.scrollY;
    if (header) header.classList.toggle('is-scrolled', y > 20);
    if (header && !body.classList.contains('is-locked')) {
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (y > 640 && goingDown) header.classList.add('is-hidden');
      else if (goingUp || y < 120) header.classList.remove('is-hidden');
    }
    if (y <= 640 && header) header.classList.remove('is-hidden');
    lastY = y;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (pageProgress) pageProgress.style.transform = `scaleX(${max > 0 ? clamp(y / max, 0, 1) : 0})`;
    updateHorizontal();
    updateParallax();
    updateHeroScroll();
  }

  let scrollTicking = false;
  function onScroll() {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => { updateScrollUI(); scrollTicking = false; });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { layoutHorizontal(); updateScrollUI(); });

  /* ---------------------------------------------------------
     REVEALS
     --------------------------------------------------------- */
  let revealIO = null;
  if ('IntersectionObserver' in window) {
    revealIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' });
  }
  function observeReveals(root = document, instant = false) {
    const els = $$('[data-reveal], [data-reveal-img], [data-reveal-word]', root);
    els.forEach(el => {
      if (el.classList.contains('is-in')) return;
      if (instant || !revealIO) { el.classList.add('is-in'); return; }
      revealIO.observe(el);
    });
  }

  /* ---------------------------------------------------------
     COUNTERS
     --------------------------------------------------------- */
  function animateCounter(el) {
    const target = parseInt(el.dataset.count, 10) || 0;
    if (reduceMotion) { el.textContent = String(target); return; }
    const start = performance.now();
    const dur = 1700;
    function step(now) {
      const p = clamp((now - start) / dur, 0, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  function initCounters() {
    const els = $$('[data-count]');
    if (!('IntersectionObserver' in window)) { els.forEach(el => { el.textContent = el.dataset.count; }); return; }
    const counterIO = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { animateCounter(entry.target); counterIO.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    els.forEach(el => counterIO.observe(el));
  }

  /* ---------------------------------------------------------
     LANGUAGE CURTAIN (theme-aware: html[data-theme="light"] variant)
     --------------------------------------------------------- */
  const curtain = $('#curtain');
  const curtainLabel = $('#curtainLabel');
  let curtainBusy = false;

  function withCurtain(label, action) {
    if (curtainBusy) return;
    if (reduceMotion || !curtain) { action(); return; }
    curtainBusy = true;
    if (curtainLabel) curtainLabel.textContent = label;
    curtain.classList.remove('is-out');
    void curtain.offsetWidth;
    curtain.classList.add('is-in');
    window.setTimeout(() => {
      action();
      curtain.classList.remove('is-in');
      curtain.classList.add('is-out');
    }, 720);
    window.setTimeout(() => {
      curtain.style.transition = 'none';
      curtain.classList.remove('is-out');
      void curtain.offsetWidth;
      curtain.style.transition = '';
      curtainBusy = false;
    }, 1580);
  }

  // Firefox exposes startViewTransition but ignores clip-path/mask on the
  // view-transition pseudos, so the circular wipe degrades to a grey crossfade.
  const isGecko = 'mozInnerScreenX' in window;
  const vtWipeOk = typeof document.startViewTransition === 'function' && !isGecko;
  let themeWipeBusy = false;

  /* ---------------------------------------------------------
     THEME + LANGUAGE
     --------------------------------------------------------- */
  const themeBtn = $('#themeBtn');
  const langBtn = $('#langBtn');

  function setTheme(next, instant = false, origin = null) {
    const target = next === 'light' ? 'light' : 'dark';
    const apply = () => {
      theme = target;
      html.setAttribute('data-theme', theme);
      try { localStorage.setItem(STORE_THEME, theme); } catch (err) { /* ignore */ }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', theme === 'light' ? '#f4f2ed' : '#0a0a0d');
      applyStaticLang();
    };
    if (instant || reduceMotion) { apply(); return; }
    if (vtWipeOk && origin) {
      const w = window.innerWidth, h = window.innerHeight;
      const x = clamp(origin.x, 0, w);
      const y = clamp(origin.y, 0, h);
      const r = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)));
      html.style.setProperty('--vt-x', x.toFixed(1) + 'px');
      html.style.setProperty('--vt-y', y.toFixed(1) + 'px');
      html.style.setProperty('--vt-r', r + 'px');
      html.classList.add('theme-vt');
      try {
        const vt = document.startViewTransition(apply);
        const done = () => window.setTimeout(() => html.classList.remove('theme-vt'), 120);
        if (vt && vt.finished && vt.finished.then) vt.finished.then(done, done);
        else done();
        return;
      } catch (err) {
        html.classList.remove('theme-vt');
      }
    }
    // Gecko (and browsers without a working view-transition wipe): same circular
    // reveal built from a plain expanding disc in the destination theme colour.
    if (themeWipeBusy) return;
    themeWipeBusy = true;
    const w = window.innerWidth, h = window.innerHeight;
    const x = clamp(origin ? origin.x : w / 2, 0, w);
    const y = clamp(origin ? origin.y : h / 2, 0, h);
    const r = Math.ceil(Math.hypot(Math.max(x, w - x), Math.max(y, h - y)));
    const wipe = document.createElement('div');
    wipe.className = 'theme-wipe';
    wipe.dataset.to = target;
    wipe.setAttribute('aria-hidden', 'true');
    wipe.style.setProperty('--tw-x', x.toFixed(1) + 'px');
    wipe.style.setProperty('--tw-y', y.toFixed(1) + 'px');
    wipe.style.setProperty('--tw-r', r + 'px');
    wipe.innerHTML = '<i class="theme-wipe__disc"></i><i class="theme-wipe__ring"></i>';
    document.body.appendChild(wipe);
    void wipe.offsetWidth;
    wipe.classList.add('is-run');
    window.setTimeout(apply, 700);
    window.setTimeout(() => wipe.classList.add('is-out'), 770);
    window.setTimeout(() => { wipe.remove(); themeWipeBusy = false; }, 1260);
  }

  function setLang(next) {
    if (next === lang) return;
    const dict = I18N[next] || I18N.en;
    withCurtain(next === 'ru' ? dict.curtainRu : dict.curtainEn, () => {
      lang = next;
      I = dict;
      try { localStorage.setItem(STORE_LANG, lang); } catch (err) { /* ignore */ }
      applyLanguage();
    });
  }

  function applyLanguage() {
    applyStaticLang();
    renderTicker();
    syncHero();
    renderCollection();
    renderShop(true);
    renderReviews();
    renderCart();
    if (activeProduct) renderModal(activeProduct);
    layoutHorizontal();
    // re-bind bento reveal states so nothing stays hidden
    $$('[data-reveal], [data-reveal-img], [data-reveal-word]').forEach(el => el.classList.add('is-in'));
    updateScrollUI();
  }

  themeBtn && themeBtn.addEventListener('click', () => {
    const r = themeBtn.getBoundingClientRect();
    setTheme(theme === 'dark' ? 'light' : 'dark', false, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
  });
  langBtn && langBtn.addEventListener('click', () => setLang(lang === 'en' ? 'ru' : 'en'));

  /* ---------------------------------------------------------
     HERO SLIDER — popular novelties
     --------------------------------------------------------- */
  const heroSection = $('.hero');
  const heroStage = $('#heroStage');
  const heroImg = $('#heroImg');
  const heroIndex = $('#heroSlideIndex');
  const heroName = $('#heroSlideName');
  const heroType = $('#heroType');
  const heroPrice = $('#heroPrice');
  const chipA = $('#chipA');
  const chipB = $('#chipB');
  const chipBLabel = $('#chipBLabel');
  const heroDots = $('#heroDots');
  let heroCurrent = 0;
  let heroBusy = false;
  let heroTimer = null;

  function swapText(el, value, animate = true) {
    if (!el) return;
    if (reduceMotion || !animate) { el.textContent = value; return; }
    el.textContent = value;
    el.animate(
      [
        { opacity: 0, transform: 'translateY(22px)' },
        { opacity: 1, transform: 'translateY(0)' }
      ],
      { duration: 680, easing: 'cubic-bezier(.16,1,.3,1)' }
    );
  }

  function buildHeroDots() {
    if (!heroDots) return;
    heroDots.innerHTML = '';
    POPULAR.forEach((id, i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('role', 'tab');
      if (i === 0) b.classList.add('is-active');
      b.addEventListener('click', () => { goToSlide(i); restartAuto(); });
      heroDots.appendChild(b);
    });
    updateHeroDots();
  }

  function updateHeroDots() {
    if (!heroDots) return;
    $$('button', heroDots).forEach((b, i) => {
      const on = i === heroCurrent;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
      b.setAttribute('aria-label', fmt(t('showSlide'), { name: PRODUCTS[POPULAR[i]].name }));
    });
  }

  function applyHeroTint(slide) {
    if (!heroSection) return;
    heroSection.style.setProperty('--tint-a', slide.tintA);
    heroSection.style.setProperty('--tint-b', slide.tintB);
    heroSection.style.setProperty('--tint-ink', slide.tintInk);
  }

  function updateHeroCopy(slide, animate = true) {
    swapText(heroIndex, `0${heroCurrent + 1} — 0${POPULAR.length}`, animate);
    swapText(heroName, slide.name, animate);
    swapText(heroType, tx(slide.type), animate);
    swapText(heroPrice, money(slide.price), animate);
    swapText(chipA, tx(slide.chipA), animate);
    swapText(chipB, tx(slide.chipB), animate);
    swapText(chipBLabel, tx(slide.chipBLabel), animate);
  }

  function syncHero() {
    const slide = PRODUCTS[POPULAR[heroCurrent]];
    applyHeroTint(slide);
    heroImg.src = slide.img;
    heroImg.alt = tx(slide.alt);
    heroImg.classList.remove('is-out', 'is-enter');
    updateHeroCopy(slide, false);
    updateHeroDots();
  }

  function goToSlide(index, instant = false) {
    const prev = heroCurrent;
    const next = (index + POPULAR.length) % POPULAR.length;
    if (heroBusy || (next === heroCurrent && !instant)) return;
    const slide = PRODUCTS[POPULAR[next]];
    heroCurrent = next;
    applyHeroTint(slide);
    if (instant) {
      syncHero();
      return;
    }
    const dir = (next === 0 && prev === POPULAR.length - 1) ? 1
      : (next === POPULAR.length - 1 && prev === 0) ? -1
      : (next > prev ? 1 : -1);
    heroImg.style.setProperty('--dir', dir);
    heroBusy = true;
    heroImg.classList.add('is-out');
    window.setTimeout(() => {
      heroImg.classList.add('is-enter');
      heroImg.src = slide.img;
      heroImg.alt = tx(slide.alt);
      void heroImg.offsetWidth;
      heroImg.classList.remove('is-out', 'is-enter');
      window.setTimeout(() => { heroBusy = false; }, 420);
    }, 330);
    updateHeroCopy(slide, true);
    updateHeroDots();
  }

  function nextSlide() { goToSlide((heroCurrent + 1) % POPULAR.length); }
  function prevSlide() { goToSlide((heroCurrent - 1 + POPULAR.length) % POPULAR.length); }
  function startAuto() {
    if (heroDots && !reduceMotion) {
      heroDots.classList.remove('is-paused');
      heroDots.classList.remove('is-running');
      void heroDots.offsetWidth;
      heroDots.classList.add('is-running');
    }
    if (reduceMotion) return;
    clearInterval(heroTimer);
    heroTimer = window.setInterval(nextSlide, 7500);
  }
  function restartAuto() { startAuto(); }
  function stopAuto() {
    clearInterval(heroTimer);
    if (heroDots && heroDots.classList.contains('is-running')) heroDots.classList.add('is-paused');
  }

  $('#heroNext') && $('#heroNext').addEventListener('click', () => { nextSlide(); restartAuto(); });
  $('#heroPrev') && $('#heroPrev').addEventListener('click', () => { prevSlide(); restartAuto(); });

  document.addEventListener('keydown', e => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
    if (overlays.menu || overlays.search || overlays.drawer || overlays.modal) return;
    if (e.target && e.target.closest && e.target.closest('input, textarea, select')) return;
    if (!heroSection) return;
    const r = heroSection.getBoundingClientRect();
    if (r.bottom < 120) return;
    if (e.key === 'ArrowRight') nextSlide(); else prevSlide();
    restartAuto();
  });

  if (heroStage) {
    heroStage.addEventListener('mouseenter', stopAuto);
    heroStage.addEventListener('mouseleave', startAuto);
    let touchX = null, touchY = null;
    heroStage.addEventListener('touchstart', e => {
      const t0 = e.changedTouches && e.changedTouches[0];
      if (!t0) return;
      touchX = t0.clientX; touchY = t0.clientY;
    }, { passive: true });
    heroStage.addEventListener('touchend', e => {
      if (touchX === null) return;
      const t0 = e.changedTouches && e.changedTouches[0];
      if (!t0) return;
      const dx = t0.clientX - touchX, dy = t0.clientY - touchY;
      touchX = null; touchY = null;
      if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) nextSlide(); else prevSlide();
        restartAuto();
      }
    }, { passive: true });
    if (finePointer && !reduceMotion) {
      heroStage.addEventListener('mousemove', e => {
        const r = heroStage.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) / (r.width / 2);
        const y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
        heroStage.style.setProperty('--px', clamp(x, -1, 1).toFixed(3));
        heroStage.style.setProperty('--py', clamp(y, -1, 1).toFixed(3));
        const product = $('.stage__product', heroStage);
        if (product) {
          product.style.setProperty('--mx', `${(x * 14).toFixed(2)}px`);
          product.style.setProperty('--my', `${(y * 12).toFixed(2)}px`);
        }
      });
      heroStage.addEventListener('mouseleave', () => {
        heroStage.style.setProperty('--px', '0');
        heroStage.style.setProperty('--py', '0');
        const product = $('.stage__product', heroStage);
        if (product) { product.style.setProperty('--mx', '0px'); product.style.setProperty('--my', '0px'); }
      });
    }
  }
  POPULAR.forEach(id => { const i = new Image(); i.src = PRODUCTS[id].img; });

  /* ---------------------------------------------------------
     TICKER + REVIEWS + COLLECTION (rendered from data)
     --------------------------------------------------------- */
  const tickerTrack = $('#tickerTrack');
  const reviewsTrack = $('#reviewsTrack');

  function renderTicker() {
    if (!tickerTrack) return;
    const star = '<svg class="ticker__star" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-spark"/></svg>';
    const items = (t('ticker') || []).map(s => `<span>${s}</span><i>${star}</i>`).join('');
    const group = `<div class="ticker__group">${items}</div>`;
    tickerTrack.innerHTML = group + group;
  }

  function renderReviews() {
    if (!reviewsTrack) return;
    const list = (I.reviews && I.reviews.length ? I.reviews : I18N.en.reviews);
    const build = hidden => list.map(r => `
      <figure class="quote"${hidden ? ' aria-hidden="true"' : ''}>
        <span class="stars" data-stars="5"></span>
        <blockquote>${r.text}</blockquote>
        <figcaption><span>${r.author}</span><em class="mono">${r.meta}</em></figcaption>
      </figure>`).join('');
    reviewsTrack.innerHTML = build(false) + build(true);
    hydrateStars(reviewsTrack);
  }

  function renderCollection() {
    if (!collectionTrack) return;
    collectionTrack.innerHTML = FEATURED.map((id, i) => {
      const p = PRODUCTS[id];
      return `
      <article class="pcard" data-cursor-label="VIEW" style="--tint-a:${p.tintA};--tint-b:${p.tintB};--tint-ink:${p.tintInk}">
        <div class="pcard__media">
          <span class="pcard__idx mono">${String(i + 1).padStart(2, '0')}</span>
          ${p.tag ? `<span class="pcard__tag">${t(p.tag)}</span>` : ''}
          <img src="${p.img}" alt="${tx(p.alt)}" loading="lazy" draggable="false">
          <button class="pcard__hit" type="button" data-open-product="${id}" aria-label="${fmt(t('viewSpecs'), { name: p.name })}" data-cursor></button>
          <button class="pcard__add" type="button" data-add="${id}" aria-label="${fmt(t('addAria'), { name: p.name })}" data-cursor><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus"/></svg></button>
        </div>
        <div class="pcard__foot">
          <div><h3>${p.name}</h3><p class="mono">${tx(p.meta)}</p></div>
          <span class="pcard__price">${money(p.price)}</span>
        </div>
      </article>`;
    }).join('');
    hCards = $$('.pcard', collectionTrack);
  }

  /* ---------------------------------------------------------
     SHOP GRID + FILTERS
     --------------------------------------------------------- */
  const productGrid = $('#productGrid');
  const filterBtns = $$('.filter');
  let currentFilter = 'all';

  function renderShop() {
    if (!productGrid) return;
    productGrid.innerHTML = ORDER.map((id, i) => {
      const p = PRODUCTS[id];
      return `
      <article class="product" data-cat="${p.cat}" data-id="${id}" style="--tint-a:${p.tintA};--tint-b:${p.tintB};--tint-ink:${p.tintInk};--d:${((i % 3) * 0.07).toFixed(2)}s" data-reveal>
        <div class="product__media">
          ${p.tag ? `<span class="product__tag">${t(p.tag)}</span>` : ''}
          <img src="${p.img}" alt="${tx(p.alt)}" loading="lazy" draggable="false">
          <button class="product__hit" type="button" data-open-product="${id}" aria-label="${fmt(t('viewSpecs'), { name: p.name })}" data-cursor></button>
          <button class="product__add" type="button" data-add="${id}" aria-label="${fmt(t('addAria'), { name: p.name })}" data-cursor>
            <svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus"/></svg>
            <span>${t('addToBag')}</span>
          </button>
        </div>
        <div class="product__info">
          <div>
            <button class="product__title" type="button" data-open-product="${id}" data-cursor>${p.name}</button>
            <p class="mono">${tx(p.meta)}</p>
          </div>
          <div class="product__side">
            <span class="product__price">${money(p.price)}</span>
            <button class="product__details mono" type="button" data-open-product="${id}" data-cursor>${t('details')}</button>
          </div>
        </div>
      </article>`;
    }).join('');
    observeReveals(productGrid);
    applyFilter(currentFilter, false);
  }

  let filterToken = 0;
  const leaveTimers = new WeakMap();
  function applyFilter(cat, animate = true) {
    currentFilter = cat;
    filterBtns.forEach(b => {
      const on = b.dataset.filter === cat;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-selected', String(on));
    });
    if (!productGrid) return;
    filterToken++;
    let enterDelay = 0;
    $$('.product', productGrid).forEach(card => {
      const show = cat === 'all' || card.dataset.cat === cat;
      const wasHidden = card.classList.contains('is-filtered');
      if (leaveTimers.has(card)) { clearTimeout(leaveTimers.get(card)); leaveTimers.delete(card); }
      if (show) {
        const wasLeaving = card.classList.contains('is-leaving');
        card.classList.remove('is-leaving');
        card.classList.remove('is-filtered');
        if (animate && !reduceMotion && (wasHidden || wasLeaving)) {
          card.classList.add('is-in');
          card.animate(
            [
              { opacity: 0, transform: 'translateY(26px) scale(.97)' },
              { opacity: 1, transform: 'translateY(0) scale(1)' }
            ],
            { duration: 760, delay: enterDelay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' }
          );
          enterDelay += 60;
        }
      } else if (!wasHidden) {
        if (animate && !reduceMotion) {
          card.classList.remove('is-leaving');
          void card.offsetWidth;
          card.classList.add('is-leaving');
          leaveTimers.set(card, window.setTimeout(() => {
            leaveTimers.delete(card);
            card.classList.remove('is-leaving');
            const stillHidden = currentFilter !== 'all' && card.dataset.cat !== currentFilter;
            if (stillHidden) card.classList.add('is-filtered');
          }, 410));
        } else {
          card.classList.add('is-filtered');
        }
      }
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => applyFilter(btn.dataset.filter || 'all', true));
  });

  /* ---------------------------------------------------------
     PRODUCT QUICK VIEW (specifications)
     --------------------------------------------------------- */
  const productModal = $('#productModal');
  const modalMedia = $('#modalMedia');
  const modalImg = $('#modalImg');
  const modalPrice = $('#modalPrice');
  const modalTag = $('#modalTag');
  const modalCat = $('#modalCat');
  const modalName = $('#modalName');
  const modalMeta = $('#modalMeta');
  const modalDesc = $('#modalDesc');
  const modalSpecs = $('#modalSpecs');
  const modalAdd = $('#modalAdd');
  let activeProduct = null;
  let lastFocused = null;

  function renderModal(id) {
    const p = PRODUCTS[id];
    if (!p) return;
    activeProduct = id;
    modalMedia.style.setProperty('--tint-a', p.tintA);
    modalMedia.style.setProperty('--tint-b', p.tintB);
    modalMedia.style.setProperty('--tint-ink', p.tintInk);
    modalImg.src = p.img;
    modalImg.alt = tx(p.alt);
    modalPrice.textContent = money(p.price);
    modalTag.textContent = p.tag ? t(p.tag) : '';
    modalCat.textContent = t('cat' + p.cat.charAt(0).toUpperCase() + p.cat.slice(1));
    modalName.textContent = p.name;
    modalMeta.textContent = tx(p.meta);
    modalDesc.textContent = tx(p.desc);
    modalSpecs.innerHTML = p.specs.map((row, i) => {
      const label = lang === 'ru' ? (SPEC_RU[row[0]] || row[0]) : row[0];
      const value = lang === 'ru' ? row[2] : row[1];
      return `<div style="--i:${i}"><dt>${label}</dt><dd>${value}</dd></div>`;
    }).join('');
    if (productModal) {
      $$('.modal__content > *', productModal).forEach((el, i) => el.style.setProperty('--i', i));
    }
  }


  /* ---------------------------------------------------------
     TOAST
     --------------------------------------------------------- */
  const toast = $('#toast');
  const toastText = $('#toastText');
  let toastTimer = null;
  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    toast.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-show'), 2600);
  }

  /* ---------------------------------------------------------
     CART / BAG
     --------------------------------------------------------- */
  const bagBtn = $('#bagBtn');
  const bagCount = $('#bagCount');
  const drawer = $('#drawer');
  const drawerBackdrop = $('#drawerBackdrop');
  const drawerClose = $('#drawerClose');
  const drawerEmpty = $('#drawerEmpty');
  const drawerItems = $('#drawerItems');
  const drawerFoot = $('#drawerFoot');
  const drawerCount = $('#drawerCount');
  const cartTotal = $('#cartTotal');
  const checkoutBtn = $('#checkoutBtn');
  const emptyShopBtn = $('#emptyShopBtn');
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORE_CART);
      const arr = JSON.parse(raw || '[]');
      if (Array.isArray(arr)) {
        return arr
          .filter(i => i && PRODUCTS[i.id] && Number(i.qty) > 0)
          .map(i => ({ id: i.id, qty: clamp(parseInt(i.qty, 10) || 1, 1, 9) }));
      }
    } catch (err) { /* ignore */ }
    return [];
  }
  function saveCart() {
    try { localStorage.setItem(STORE_CART, JSON.stringify(cart)); } catch (err) { /* ignore */ }
  }
  function cartCount() { return cart.reduce((sum, i) => sum + i.qty, 0); }
  function cartSum() { return cart.reduce((sum, i) => sum + PRODUCTS[i.id].price * i.qty, 0); }

  function renderCart(animate = false) {
    const count = cartCount();
    if (bagCount) {
      bagCount.textContent = String(count);
      bagCount.classList.toggle('is-on', count > 0);
    }
    if (drawerCount) drawerCount.textContent = `(${count})`;
    if (cartTotal) cartTotal.textContent = money(cartSum());
    if (drawerEmpty) drawerEmpty.style.display = count ? 'none' : '';
    if (drawerFoot) drawerFoot.style.display = count ? '' : 'none';
    if (!drawerItems) return;
    drawerItems.innerHTML = cart.map((item, idx) => {
      const p = PRODUCTS[item.id];
      return `
      <div class="cart-item${animate ? ' is-new' : ''}" data-id="${item.id}" style="--tint-a:${p.tintA};--tint-b:${p.tintB};--ci:${idx}">
        <img class="cart-item__img" src="${p.img}" alt="${tx(p.alt)}" draggable="false">
        <div class="cart-item__info">
          <h3>${p.name}</h3>
          <p class="mono">${tx(p.meta)}</p>
          <p class="cart-item__price">${money(p.price * item.qty)}</p>
        </div>
        <div class="cart-item__right">
          <div class="qty">
            <button type="button" data-qty="dec" aria-label="${fmt(t('decQty'), { name: p.name })}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-minus"/></svg></button>
            <span>${item.qty}</span>
            <button type="button" data-qty="inc" aria-label="${fmt(t('incQty'), { name: p.name })}"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#i-plus"/></svg></button>
          </div>
          <button class="cart-item__remove" type="button" data-remove>${t('remove')}</button>
        </div>
      </div>`;
    }).join('');
  }

  function restartAnim(el, cls, ms = 650) {
    if (!el || reduceMotion) return;
    el.classList.remove(cls);
    void el.offsetWidth;
    el.classList.add(cls);
    const key = '_t_' + cls;
    window.clearTimeout(el[key]);
    el[key] = window.setTimeout(() => el.classList.remove(cls), ms);
  }

  function bumpBadge() {
    if (!bagCount) return;
    bagCount.classList.remove('bump');
    void bagCount.offsetWidth;
    bagCount.classList.add('bump');
    if (bagBtn) restartAnim(bagBtn, 'is-bump', 780);
    if (drawerCount) restartAnim(drawerCount, 'is-bump', 620);
  }

  function flyToBag(fromEl, product) {
    if (reduceMotion || !finePointer || !bagBtn || !fromEl || !product) return;
    const a = fromEl.getBoundingClientRect();
    const b = bagBtn.getBoundingClientRect();
    if (!a.width || !b.width) return;
    const size = 68;
    const ax = a.left + a.width / 2 - size / 2;
    const ay = a.top + a.height / 2 - size / 2;
    const bx = b.left + b.width / 2 - size / 2;
    const by = b.top + b.height / 2 - size / 2;
    const dot = document.createElement('img');
    dot.src = product.img;
    dot.alt = '';
    dot.className = 'fly-dot';
    dot.style.width = size + 'px';
    dot.style.height = size + 'px';
    dot.style.setProperty('--tint-a', product.tintA);
    dot.style.setProperty('--tint-b', product.tintB);
    document.body.appendChild(dot);
    const anim = dot.animate([
      { transform: `translate(${ax}px, ${ay}px) scale(.35) rotate(-12deg)`, opacity: 0, offset: 0 },
      { transform: `translate(${ax + (bx - ax) * 0.2}px, ${ay + (by - ay) * 0.2 - 56}px) scale(1.08) rotate(8deg)`, opacity: 1, offset: .28 },
      { transform: `translate(${ax + (bx - ax) * 0.62}px, ${ay + (by - ay) * 0.62 - 26}px) scale(.82) rotate(16deg)`, opacity: 1, offset: .68 },
      { transform: `translate(${bx}px, ${by}px) scale(.18) rotate(24deg)`, opacity: .1, offset: 1 }
    ], { duration: 860, easing: 'cubic-bezier(.5,.02,.25,1)' });
    const finish = () => {
      dot.remove();
      restartAnim(bagBtn, 'is-bump', 780);
    };
    anim.onfinish = finish;
    anim.oncancel = () => dot.remove();
  }

  function addToCart(id, sourceEl) {
    if (!PRODUCTS[id]) return;
    const existing = cart.find(i => i.id === id);
    if (existing) existing.qty = Math.min(9, existing.qty + 1);
    else cart.push({ id, qty: 1 });
    saveCart();
    renderCart(false);
    bumpBadge();
    if (sourceEl) flyToBag(sourceEl, PRODUCTS[id]);
    showToast(fmt(t('cartAdded'), { name: PRODUCTS[id].name }));
  }

  function changeQty(id, delta) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { removeItem(id); return; }
    saveCart();
    const row = drawerItems && $(`.cart-item[data-id="${id}"]`, drawerItems);
    if (row) {
      const p = PRODUCTS[id];
      const span = $('.qty span', row);
      if (span) { span.textContent = String(item.qty); restartAnim(span, 'is-bump', 620); }
      const priceEl = $('.cart-item__price', row);
      if (priceEl) { priceEl.textContent = money(p.price * item.qty); restartAnim(priceEl, delta > 0 ? 'is-up' : 'is-down', 560); }
    }
    const count = cartCount();
    if (bagCount) { bagCount.textContent = String(count); bagCount.classList.toggle('is-on', count > 0); }
    if (drawerCount) { drawerCount.textContent = `(${count})`; restartAnim(drawerCount, 'is-bump', 620); }
    if (cartTotal) { cartTotal.textContent = money(cartSum()); restartAnim(cartTotal, 'is-flash', 660); }
    if (bagCount) restartAnim(bagCount, 'is-bump', 620);
  }
  function removeItem(id) {
    const row = drawerItems && $(`.cart-item[data-id="${id}"]`, drawerItems);
    const finish = () => {
      cart = cart.filter(i => i.id !== id);
      saveCart();
      renderCart(false);
      if (cart.length && checkoutBtn) restartAnim(checkoutBtn, 'is-ready', 1400);
      showToast(t('cartRemoved'));
    };
    if (row && !reduceMotion) {
      if (row.classList.contains('is-leaving')) return;
      row.classList.add('is-leaving');
      window.setTimeout(finish, 400);
    } else finish();
  }

  function openDrawer() {
    if (!drawer) return;
    renderCart(true);
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    drawerBackdrop && drawerBackdrop.classList.add('is-open');
    overlays.drawer = true;
    syncLock();
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawerBackdrop && drawerBackdrop.classList.remove('is-open');
    overlays.drawer = false;
    syncLock();
  }

  bagBtn && bagBtn.addEventListener('click', openDrawer);
  drawerClose && drawerClose.addEventListener('click', closeDrawer);
  drawerBackdrop && drawerBackdrop.addEventListener('click', closeDrawer);
  emptyShopBtn && emptyShopBtn.addEventListener('click', () => {
    closeDrawer();
    const shop = $('#shop');
    shop && shop.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
  });

  drawerItems && drawerItems.addEventListener('click', e => {
    const row = e.target.closest('.cart-item');
    if (!row) return;
    const id = row.dataset.id;
    const qtyBtn = e.target.closest('[data-qty]');
    if (qtyBtn) { changeQty(id, qtyBtn.dataset.qty === 'inc' ? 1 : -1); return; }
    if (e.target.closest('[data-remove]')) removeItem(id);
  });

  checkoutBtn && checkoutBtn.addEventListener('click', () => {
    if (!cart.length) return;
    const label = $('span', checkoutBtn);
    if (!label || checkoutBtn.dataset.busy === '1') return;
    checkoutBtn.dataset.busy = '1';
    label.textContent = t('cartProcessing');
    window.setTimeout(() => {
      label.textContent = t('cartConfirmed');
      showToast(t('cartOrdered'));
      cart = [];
      saveCart();
      renderCart();
      window.setTimeout(() => {
        label.textContent = t('bagCheckout');
        delete checkoutBtn.dataset.busy;
      }, 1900);
    }, 900);
  });

  function openProduct(id) {
    if (!productModal || !PRODUCTS[id]) return;
    renderModal(id);
    lastFocused = document.activeElement;
    productModal.classList.add('is-open');
    productModal.setAttribute('aria-hidden', 'false');
    overlays.modal = true;
    syncLock();
    window.setTimeout(() => { const c = $('.modal__close', productModal); c && c.focus(); }, 60);
  }

  function closeProduct() {
    if (!productModal || !productModal.classList.contains('is-open')) return;
    productModal.classList.remove('is-open');
    productModal.setAttribute('aria-hidden', 'true');
    overlays.modal = false;
    activeProduct = null;
    syncLock();
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  $$('[data-modal-close]', productModal || document).forEach(el => el.addEventListener('click', closeProduct));
  modalAdd && modalAdd.addEventListener('click', () => {
    if (!activeProduct) return;
    addToCart(activeProduct, modalAdd);
  });

  /* ---------------------------------------------------------
     SEARCH
     --------------------------------------------------------- */
  const search = $('#search');
  const searchBtn = $('#searchBtn');
  const searchClose = $('#searchClose');
  const searchInput = $('#searchInput');
  const searchResults = $('#searchResults');

  function productHaystack(id) {
    const p = PRODUCTS[id];
    return [p.name, p.keywords, p.meta.en, p.meta.ru, p.desc.en, p.desc.ru, p.type.en, p.type.ru, p.cat]
      .join(' ').toLowerCase();
  }
  function renderSearch(q) {
    if (!searchResults) return;
    const query = (q || '').trim().toLowerCase();
    const list = ORDER.filter(id => !query || productHaystack(id).includes(query));
    if (!list.length) {
      searchResults.classList.remove('is-anim');
      searchResults.innerHTML = `<p class="search__none">${t('searchNone')}</p>`;
      return;
    }
    searchResults.classList.remove('is-anim');
    searchResults.innerHTML = list.map((id, i) => {
      const p = PRODUCTS[id];
      return `
      <button class="search__result" type="button" data-open-product="${id}" data-cursor style="--tint-a:${p.tintA};--tint-b:${p.tintB};--i:${i}">
        <img src="${p.img}" alt="" draggable="false">
        <div><h4>${p.name}</h4><p class="mono">${tx(p.meta)}</p></div>
        <span>${money(p.price)}</span>
      </button>`;
    }).join('');
    void searchResults.offsetWidth;
    searchResults.classList.add('is-anim');
  }
  function openSearch() {
    if (!search) return;
    search.classList.add('is-open');
    search.setAttribute('aria-hidden', 'false');
    overlays.search = true;
    syncLock();
    renderSearch(searchInput ? searchInput.value : '');
    window.setTimeout(() => { searchInput && searchInput.focus(); }, reduceMotion ? 0 : 420);
  }
  function closeSearch() {
    if (!search || !search.classList.contains('is-open')) return;
    search.classList.remove('is-open');
    search.setAttribute('aria-hidden', 'true');
    overlays.search = false;
    syncLock();
  }
  searchBtn && searchBtn.addEventListener('click', openSearch);
  searchClose && searchClose.addEventListener('click', closeSearch);
  searchInput && searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  /* ---------------------------------------------------------
     OVERLAY MENU
     --------------------------------------------------------- */
  const menu = $('#menu');

  function openMenu() {
    if (!menu) return;
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    body.classList.add('menu-open');
    menuBtn && menuBtn.setAttribute('aria-expanded', 'true');
    menuBtn && menuBtn.setAttribute('aria-label', t('ariaCloseMenu'));
    overlays.menu = true;
    syncLock();
  }
  function closeMenu() {
    if (!menu || !menu.classList.contains('is-open')) return;
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    body.classList.remove('menu-open');
    menuBtn && menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn && menuBtn.setAttribute('aria-label', t('ariaMenu'));
    overlays.menu = false;
    syncLock();
  }
  menuBtn && menuBtn.addEventListener('click', () => {
    if (menu && menu.classList.contains('is-open')) closeMenu(); else openMenu();
  });
  $$('.menu__link', menu || document).forEach(a => a.addEventListener('click', closeMenu));
  if (menu) {
    menu.addEventListener('pointermove', e => {
      if (!finePointer || reduceMotion || !menu.classList.contains('is-open')) return;
      const r = menu.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - .5;
      const y = (e.clientY - r.top) / r.height - .5;
      const img = $('.menu__bg img', menu);
      if (img) {
        img.style.setProperty('--bx', (x * -38).toFixed(1) + 'px');
        img.style.setProperty('--by', (y * -26).toFixed(1) + 'px');
      }
    }, { passive: true });
  }

  /* ---------------------------------------------------------
     NEWSLETTER
     --------------------------------------------------------- */
  const signupForm = $('#signupForm');
  const emailInput = $('#email');
  const signupNote = $('#signupNote');
  if (signupForm) {
    signupForm.addEventListener('submit', e => {
      e.preventDefault();
      const val = emailInput ? emailInput.value.trim() : '';
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
      if (!ok) {
        if (signupNote) {
          signupNote.textContent = t('ctaInvalid');
          signupNote.classList.remove('is-done');
          signupNote.classList.add('is-err');
        }
        signupForm.classList.remove('shake');
        void signupForm.offsetWidth;
        signupForm.classList.add('shake');
        emailInput && emailInput.focus();
        return;
      }
      if (signupNote) {
        signupNote.textContent = t('ctaSuccess');
        signupNote.classList.remove('is-err');
        signupNote.classList.add('is-done');
      }
      if (emailInput) emailInput.value = '';
      showToast(t('toastSubscribed'));
    });
  }

  /* ---------------------------------------------------------
     GLOBAL CLICKS + ESC + CLOCK
     --------------------------------------------------------- */
  document.addEventListener('click', e => {
    const openEl = e.target.closest('[data-open-product]');
    if (openEl) {
      e.preventDefault();
      const id = openEl.getAttribute('data-open-product');
      if (search && search.classList.contains('is-open')) closeSearch();
      if (menu && menu.classList.contains('is-open')) closeMenu();
      openProduct(id);
      return;
    }
    const addEl = e.target.closest('[data-add]');
    if (addEl) {
      e.preventDefault();
      addToCart(addEl.getAttribute('data-add'), addEl);
      return;
    }
    const dead = e.target.closest('a[href="#"]');
    if (dead) {
      e.preventDefault();
      showToast(t('toastSoon'));
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (productModal && productModal.classList.contains('is-open')) { closeProduct(); return; }
    if (search && search.classList.contains('is-open')) { closeSearch(); searchBtn && searchBtn.focus(); return; }
    if (drawer && drawer.classList.contains('is-open')) { closeDrawer(); return; }
    if (menu && menu.classList.contains('is-open')) { closeMenu(); menuBtn && menuBtn.focus(); return; }
  });

  const clockEl = $('#clock');
  function updateClock() {
    if (!clockEl) return;
    try {
      clockEl.textContent = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Copenhagen', hour: '2-digit', minute: '2-digit', hour12: false
      }).format(new Date());
    } catch (err) {
      const d = new Date();
      clockEl.textContent = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
    }
  }

  /* ---------------------------------------------------------
     INIT
     --------------------------------------------------------- */
  applyStaticLang();
  renderTicker();
  buildHeroDots();
  syncHero();
  renderCollection();
  renderShop();
  renderReviews();
  renderCart();
  observeReveals();
  initCounters();
  startAuto();
  updateClock();
  window.setInterval(updateClock, 20000);
  layoutHorizontal();
  updateScrollUI();
  runLoader();
})();
