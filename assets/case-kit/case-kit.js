/* Shared engine for the interactive case studies: chapter navigation, scroll
   reveals, a scroll-synced walkthrough with real video clips and hotspots, a
   full demo with chapters, an interactive SVG diagram explorer (selection,
   flows, zoom, full screen), engineering decisions, contribution areas,
   animated metrics, a document library and the team section.
   Each project supplies its own content and theme through CaseKit.mount(). */
(function () {
  'use strict';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const ICON = {
    phone: 'M8 2.5h8a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2zM11 18.5h2',
    grid: 'M4 4h6.5v6.5H4zM13.5 4H20v6.5h-6.5zM4 13.5h6.5V20H4zM13.5 13.5H20V20h-6.5z',
    code: 'M3 4.5h18v15H3zM3 8.5h18M9.5 12.5 7.5 14.5l2 2M14.5 12.5l2 2-2 2',
    term: 'M3 4.5h18v15H3zM7 9.5l3 2.5-3 2.5M12 15h5',
    box: 'M12 2.5 20.5 7v10L12 21.5 3.5 17V7zM3.5 7 12 11.5 20.5 7M12 11.5v10',
    db: 'M4.5 6c0-1.7 3.4-3 7.5-3s7.5 1.3 7.5 3-3.4 3-7.5 3-7.5-1.3-7.5-3zM4.5 6v12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3V6M4.5 12c0 1.7 3.4 3 7.5 3s7.5-1.3 7.5-3',
    chip: 'M7 7h10v10H7zM10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4',
    key: 'M15 3.5a5.5 5.5 0 1 1-5.2 7.3L3.5 17v3.5H7V18h2.5v-2.5H12l.7-.7M16.5 7.5h.01',
    layers: 'M12 3 21 7.5 12 12 3 7.5zM3 12l9 4.5 9-4.5M3 16.5 12 21l9-4.5',
    chart: 'M4 20V11M10 20V5M16 20v-7M21 20H3',
    bell: 'M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 1.5h-15zM10 20.5a2 2 0 0 0 4 0',
    pin: 'M12 21.5s7-6 7-11.5a7 7 0 1 0-14 0c0 5.5 7 11.5 7 11.5zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
    spark: 'M12 3l2 6.5L20.5 12 14 14.5 12 21l-2-6.5L3.5 12 10 9.5z',
    user: 'M12 11.5a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 21a7.5 7.5 0 0 1 15 0',
    users: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20a6.5 6.5 0 0 1 13 0M16 4.3a3.5 3.5 0 0 1 0 6.4M18 14a6.5 6.5 0 0 1 3.5 6',
    store: 'M3.5 9 5 4h14l1.5 5M4.5 9v11h15V9M3.5 9h17M9.5 20v-5.5h5V20',
    shield: 'M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6z',
    check: 'M12 3l7.5 3v6c0 4.6-3.2 7.8-7.5 9-4.3-1.2-7.5-4.4-7.5-9V6zM8.5 12l2.5 2.5 4.5-5',
    bolt: 'M13 2.5 4.5 14H11l-1 7.5 8.5-11.5H12z',
    link: 'M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1',
    receipt: 'M6 2.5h12v19l-3-2-3 2-3-2-3 2zM9 7.5h6M9 11h6M9 14.5h4',
    flask: 'M9 3h6M10 3v6L4.3 18.6A1.6 1.6 0 0 0 5.7 21h12.6a1.6 1.6 0 0 0 1.4-2.4L14 9V3M7 15h10',
    git: 'M6 3.5v11M6 14.5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM18 9.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9.5c0 5.5-12 2.5-12 5',
    doc: 'M6.5 2.5H14l4.5 4.5v14.5h-12zM14 2.5V7h4.5M9 12h6M9 15.5h6',
    slides: 'M3 4h18v12.5H3zM12 16.5V20M8 20.5h8M7.5 12.5l3-3 2.5 2.5 3.5-3.5',
    image: 'M3 4.5h18v15H3zM3 15.5l5-5 5 5 3-3 5 5M15.5 9h.01',
    eye: 'M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
    download: 'M12 3.5v11.5M7 10.5l5 5 5-5M4 20.5h16',
    expand: 'M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5',
    close: 'M6 6l12 12M18 6 6 18',
    external: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
    cloud: 'M7 18.5a4.5 4.5 0 0 1-.6-9 6 6 0 0 1 11.5 1.5 3.8 3.8 0 0 1-.4 7.5z',
    filter: 'M3.5 5h17l-6.5 8v6l-4 1.5V13z',
    search: 'M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM15.5 15.5 21 21',
    unlock: 'M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 7.6-1.7M12 15v2',
    lock: 'M5 11h14v10H5zM8 11V7.5a4 4 0 0 1 8 0V11M12 15v2',
    alert: 'M12 3.5 21.5 20h-19zM12 10v4.5M12 17.2h.01',
    clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3.5 2',
    list: 'M8.5 6.5h12M8.5 12h12M8.5 17.5h12M4 6.5h.01M4 12h.01M4 17.5h.01',
    target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16.5a4.5 4.5 0 1 0 0-9 4.5 4.5 0 0 0 0 9zM12 12h.01'
  };
  const svgIcon = (k, cls) => `<svg class="${cls || 'ck-i'}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k] || ICON.box}"/></svg>`;

  function mount(view, p, spec) {
    const es = !!window.AURORA_ES, L = (a, b) => es ? a : b;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const R = () => reduce.matches;
    const cleanups = [], inits = [];
    const on = (el, ev, fn, o) => { el.addEventListener(ev, fn, o); cleanups.push(() => el.removeEventListener(ev, fn, o)); };
    const num = (n, d) => n.toLocaleString(es ? 'es-CO' : 'en-US', d == null ? undefined : { minimumFractionDigits: d, maximumFractionDigits: d });
    const pct = (v, d) => num(v, d) + (es ? ' %' : '%');
    const BASE = spec.base;

    const html = document.documentElement;
    html.classList.add('ck-on', spec.cls);
    cleanups.push(() => html.classList.remove('ck-on', spec.cls));

    const K = { L, es, esc, num, pct, R, on, svgIcon, ICON, BASE, code: s => `<code>${esc(s)}</code>`, cleanups };

    /* ---------------- hero ---------------- */
    const hero = view.querySelector('.cs-vis');
    if (hero && spec.hero) { hero.className = 'cs-vis ck-hero'; hero.innerHTML = spec.hero(K); }

    /* ---------------- chapter nav ---------------- */
    const chapters = spec.chapters(K);
    const toc = view.querySelector('.case-toc');
    if (toc) {
      toc.classList.add('ck-toc');
      toc.querySelector('.case-nav-tabs').innerHTML = chapters.map(([id, t], i) => `<button type="button" data-ck-chapter="${id}" aria-current="${i === 0}">${t}</button>`).join('');
    }
    view.querySelectorAll('.case-chapter').forEach(s => s.remove());
    const nOf = id => String(chapters.findIndex(c => c[0] === id) + 1).padStart(2, '0');

    /* Section header shared by every chapter. */
    K.head = (id, kicker, title, lead) => `<div class="ck-kicker ck-reveal">${nOf(id)} · ${kicker}</div>
 <h2 id="ck-h-${id}" class="ck-reveal">${title}</h2>${lead ? `\n <p class="ck-lead ck-reveal">${lead}</p>` : ''}`;
    K.section = (id, body, cls) => `<section class="ck-chapter${cls ? ' ' + cls : ''}" id="case-${id}" aria-labelledby="ck-h-${id}">${body}</section>`;

    /* ======================================================= */
    /* Walkthrough (scroll-synced clips with hotspots)          */
    /* ======================================================= */
    K.walk = (cfg) => {
      const STEPS = cfg.steps;
      inits.push(root => initWalk(root, cfg));
      return `<div class="ck-scrolly ck-wide">
  <div class="ck-stage-wrap">
   <figure class="ck-stage ck-glass" aria-label="${L('Reproductor del recorrido', 'Walkthrough player')}">
    <div class="ck-frame"><div class="ck-canvas"><video muted playsinline loop preload="none" aria-describedby="ck-stage-title"></video><div class="ck-spots"></div></div><div class="ck-tip" role="status" aria-live="polite"></div>
     <button type="button" class="ck-playbtn" hidden aria-label="${L('Reproducir fragmento', 'Play clip')}"><svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z" fill="currentColor"/></svg></button></div>
    <figcaption class="ck-stage-bar">
     <div class="ck-progress" role="tablist" aria-label="${L('Pasos', 'Steps')}">${STEPS.map((s, i) => `<button type="button" role="tab" data-go="${i}" aria-label="${L('Paso', 'Step')} ${i + 1}: ${esc(s.t)}"><span></span></button>`).join('')}</div>
     <span class="ck-count" aria-live="polite">01 / ${STEPS.length}</span>
     <span class="ck-stage-title" id="ck-stage-title"></span>
     <div class="ck-ctrl">
      <button type="button" class="ck-icon" data-walk="pause" aria-label="${L('Pausar', 'Pause')}">❚❚</button>
      <button type="button" class="ck-icon" data-walk="prev" aria-label="${L('Paso anterior', 'Previous step')}">‹</button>
      <button type="button" class="ck-icon" data-walk="next" aria-label="${L('Paso siguiente', 'Next step')}">›</button>
     </div>
    </figcaption>
   </figure>
  </div>
  <ol class="ck-steps">${STEPS.map((s, i) => `<li class="ck-step" data-step="${i}"><div class="ck-step-in">
   <div class="ck-step-meta"><span class="ck-step-n">${String(i + 1).padStart(2, '0')}</span>${s.actor ? `<span class="ck-chip is-pt"><i></i>${s.actor}</span>` : ''}</div>
   <h3>${s.t}</h3><p>${s.d}</p>
   ${s.dual ? `<div class="ck-sync"><span>${s.dual[0]}</span><i>→</i><span class="mono">${s.dual[1]}</span><i>→</i><span>${s.dual[2]}</span></div>` : ''}
   ${s.stack && s.stack.length ? `<div class="ck-tags">${s.stack.map(t => `<span>${t}</span>`).join('')}</div>` : ''}
   ${s.u && s.u.length ? `<details class="ck-more"><summary>${L('Detalle técnico', 'Technical detail')}</summary><ul>${s.u.map(x => `<li><span>${x}</span></li>`).join('')}</ul></details>` : ''}
  </div></li>`).join('')}</ol>
 </div>`;
    };
    let walkScroll = null;
    function initWalk(root, cfg) {
      const STEPS = cfg.steps, clipBase = cfg.clips || BASE + 'clips/';
      const sec = root.querySelector('.ck-scrolly').closest('section'), stage = sec.querySelector('.ck-stage'), video = stage.querySelector('video'), canvas = stage.querySelector('.ck-canvas'), spots = stage.querySelector('.ck-spots'), tip = stage.querySelector('.ck-tip'), playBtn = stage.querySelector('.ck-playbtn'), pauseBtn = stage.querySelector('[data-walk=pause]');
      const steps = [...sec.querySelectorAll('.ck-step')], segs = [...sec.querySelectorAll('.ck-progress button')], count = sec.querySelector('.ck-count'), title = sec.querySelector('.ck-stage-title');
      const small = () => innerWidth < 760 || (navigator.connection && navigator.connection.saveData);
      let cur = -1, visible = false, userPaused = false, lockUntil = 0;
      const src = i => clipBase + STEPS[i].id + (small() ? '-sm' : '') + '.mp4';
      function tryPlay() { if (!visible || userPaused || R()) { playBtn.hidden = !(visible && (userPaused || R())); return; } const pr = video.play(); playBtn.hidden = true; if (pr && pr.catch) pr.catch(() => { playBtn.hidden = false; }); }
      function setPaused(pz) { userPaused = pz; pauseBtn.textContent = pz ? '▶' : '❚❚'; pauseBtn.setAttribute('aria-label', pz ? L('Reproducir', 'Play') : L('Pausar', 'Pause')); if (pz) { video.pause(); playBtn.hidden = false; } else tryPlay(); }
      function select(i, fromScroll) {
        i = Math.max(0, Math.min(STEPS.length - 1, i)); if (i === cur) return; cur = i;
        const s = STEPS[i];
        video.poster = clipBase + s.id + '.webp';
        video.src = src(i);
        if (visible || !fromScroll) video.preload = 'metadata';
        zoom(null);
        spots.innerHTML = (s.spots || []).map(([x, y, t, d], k) => `<button type="button" class="ck-spot" style="left:${x}%;top:${y}%" data-spot="${k}" aria-expanded="false" aria-label="${esc(t)}: ${esc(d)}"></button>`).join('');
        tip.classList.remove('is-on');
        steps.forEach((el, k) => el.classList.toggle('is-active', k === i));
        segs.forEach((b, k) => { b.classList.toggle('is-done', k < i); b.setAttribute('aria-selected', String(k === i)); b.querySelector('span').style.width = k < i ? '100%' : '0'; });
        count.textContent = `${String(i + 1).padStart(2, '0')} / ${STEPS.length}`;
        title.textContent = s.t;
        stage.querySelector('[data-walk=prev]').disabled = i === 0;
        stage.querySelector('[data-walk=next]').disabled = i === STEPS.length - 1;
        tryPlay();
      }
      function zoom(spot) {
        spots.querySelectorAll('.ck-spot').forEach(b => b.setAttribute('aria-expanded', String(b === spot)));
        if (!spot) { canvas.style.transform = ''; tip.classList.remove('is-on'); return; }
        const [x, y, t, d] = STEPS[cur].spots[+spot.dataset.spot], s = 1.7;
        const tx = Math.max(-(50 - 50 / s), Math.min(50 - 50 / s, 50 - x)), ty = Math.max(-(50 - 50 / s), Math.min(50 - 50 / s, 50 - y));
        canvas.style.transform = R() ? '' : `scale(${s}) translate(${tx}%, ${ty}%)`;
        const px = R() ? x : 50 + (x - 50 + tx) * s, py = R() ? y : 50 + (y - 50 + ty) * s;
        tip.innerHTML = `<b>${esc(t)}</b>${esc(d)}`;
        tip.style.left = Math.min(px + 3, 62) + '%'; tip.style.top = Math.min(Math.max(py - 10, 4), 72) + '%';
        tip.classList.add('is-on');
      }
      on(spots, 'click', e => { const b = e.target.closest('.ck-spot'); if (!b) return; zoom(b.getAttribute('aria-expanded') === 'true' ? null : b); });
      on(canvas, 'click', e => { if (!e.target.closest('.ck-spot') && canvas.style.transform) zoom(null); });
      on(video, 'timeupdate', () => { if (cur < 0 || !video.duration) return; segs[cur].querySelector('span').style.width = (video.currentTime / video.duration * 100).toFixed(1) + '%'; });
      on(playBtn, 'click', () => { userPaused = false; pauseBtn.textContent = '❚❚'; const pr = video.play(); playBtn.hidden = true; if (pr && pr.catch) pr.catch(() => { playBtn.hidden = false; }); });
      on(pauseBtn, 'click', () => setPaused(!userPaused && !video.paused));
      const goTo = i => { lockUntil = performance.now() + 900; select(i); const el = steps[cur]; const top = el.getBoundingClientRect().top + scrollY - (innerWidth < 860 ? stage.getBoundingClientRect().height + (parseFloat(getComputedStyle(root).getPropertyValue('--ck-top')) || 84) + 16 : innerHeight * .3); scrollTo({ top, behavior: R() ? 'auto' : 'smooth' }); };
      on(stage.querySelector('[data-walk=prev]'), 'click', () => goTo(cur - 1));
      on(stage.querySelector('[data-walk=next]'), 'click', () => goTo(cur + 1));
      on(sec.querySelector('.ck-progress'), 'click', e => { const b = e.target.closest('[data-go]'); if (b) goTo(+b.dataset.go); });
      on(stage, 'keydown', e => { if (e.target.closest('select,input')) return; if (e.key === 'ArrowRight') { e.preventDefault(); goTo(cur + 1); } else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(cur - 1); } else if (e.key === 'Escape' && canvas.style.transform) { e.stopPropagation(); zoom(null); } });
      const io = new IntersectionObserver(ents => { for (const en of ents) { visible = en.isIntersecting && en.intersectionRatio > .35; if (visible) { video.preload = 'metadata'; tryPlay(); } else video.pause(); } }, { threshold: [0, .35, .6] });
      io.observe(stage); cleanups.push(() => io.disconnect());
      on(document, 'visibilitychange', () => { if (document.hidden) video.pause(); else tryPlay(); });
      on(reduce, 'change', () => { if (R()) { video.pause(); playBtn.hidden = !visible; } else tryPlay(); });
      walkScroll = () => {
        if (performance.now() < lockUntil) return;
        const narrow = innerWidth < 860, line = narrow ? stage.getBoundingClientRect().bottom + 40 : innerHeight * .55;
        let next = 0; steps.forEach((el, k) => { if (el.getBoundingClientRect().top < line) next = k; }); select(next, true);
      };
      select(0, true);
      cleanups.push(() => { video.pause(); video.removeAttribute('src'); video.load(); });
    }

    /* ======================================================= */
    /* Full demo with chapters                                  */
    /* ======================================================= */
    const mmss = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
    K.demo = (cfg) => {
      inits.push(root => initDemo(root, cfg));
      return `<div class="ck-demo ck-glass ck-wide ck-reveal">
  <div class="ck-demo-player"><video controls playsinline preload="none" poster="${cfg.poster}" aria-label="${esc(cfg.label)}"><source src="${cfg.src}" type="video/mp4"></video></div>
  <div class="ck-demo-ch" role="list"><small>${L('Capítulos', 'Chapters')}</small>${cfg.chapters.map(([t, n], i) => `<button type="button" role="listitem" data-t="${t}" aria-current="${i === 0}"><span>${mmss(t)}</span>${n}</button>`).join('')}</div>
 </div>
 ${cfg.note ? `<p class="ck-demo-note ck-wide">${cfg.note}</p>` : ''}`;
    };
    function initDemo(root, cfg) {
      const box = root.querySelector('.ck-demo'), video = box.querySelector('video'), btns = [...box.querySelectorAll('[data-t]')];
      on(box.querySelector('.ck-demo-ch'), 'click', e => { const b = e.target.closest('[data-t]'); if (!b) return; const t = +b.dataset.t; const go = () => { video.currentTime = t; video.play().catch(() => { }); }; if (video.readyState < 1) { video.preload = 'auto'; video.addEventListener('loadedmetadata', go, { once: true }); video.load(); } else go(); });
      on(video, 'timeupdate', () => { let k = 0; cfg.chapters.forEach(([t], i) => { if (video.currentTime >= t - .05) k = i; }); btns.forEach((b, i) => b.setAttribute('aria-current', String(i === k))); });
      const io = new IntersectionObserver(ents => { for (const en of ents) if (!en.isIntersecting) video.pause(); }, { threshold: 0 });
      io.observe(video); cleanups.push(() => { io.disconnect(); video.pause(); });
    }

    /* ======================================================= */
    /* Diagram explorer                                         */
    /* ======================================================= */
    K.arch = (DIAGRAMS) => {
      inits.push(root => initArch(root, DIAGRAMS));
      return `<div class="ck-arch ck-glass ck-wide ck-reveal">
  <div class="ck-arch-head"><div class="ck-tabs" role="tablist" aria-label="${L('Vistas', 'Views')}">${DIAGRAMS.map((d, i) => `<button type="button" role="tab" id="ck-tab-${d.id}" aria-controls="ck-arch-svg" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-diagram="${i}">${d.name}</button>`).join('')}</div>
   <div class="ck-arch-tools"></div></div>
  <div class="ck-arch-body">
   <div class="ck-svgbox" id="ck-arch-svg" role="tabpanel"><div class="ck-svgmount"></div><div class="ck-svgfoot" data-hint="${L('Desliza para recorrer el diagrama →', 'Swipe to explore the diagram →')}"><div class="ck-legend"></div>
    <div class="ck-zoom"><button type="button" data-zoom="in" aria-label="${L('Acercar', 'Zoom in')}">+</button><button type="button" data-zoom="out" aria-label="${L('Alejar', 'Zoom out')}">−</button><button type="button" data-zoom="reset" aria-label="${L('Restablecer vista', 'Reset view')}">⟲</button><button type="button" data-zoom="full" aria-pressed="false" aria-label="${L('Pantalla completa', 'Full screen')}">${svgIcon('expand')}</button></div></div></div>
   <aside class="ck-panel" aria-live="polite"></aside>
  </div>
  <p class="ck-scope"></p>
 </div>`;
    };
    function initArch(root, DIAGRAMS) {
      const arch = root.querySelector('.ck-arch'), sec = arch, mountEl = arch.querySelector('.ck-svgmount'), panel = arch.querySelector('.ck-panel'), tools = arch.querySelector('.ck-arch-tools'), legend = arch.querySelector('.ck-legend'), scope = arch.querySelector('.ck-scope'), box = arch.querySelector('.ck-svgbox');
      let D, mode, svg, vb, sel = null, anim = 0;
      const NS = 'http://www.w3.org/2000/svg';
      const pick = v => (v && typeof v === 'object' && !Array.isArray(v) && mode && (mode in v)) ? v[mode] : v;
      const visibleNode = n => !n.only || n.only === mode;
      const ctr = n => [n.x + n.w / 2, n.y + n.h / 2];
      const arr = v => (v == null ? [] : Array.isArray(v) ? v : [v]).filter(x => x !== '' && x != null);
      const icon = (k, x, y, s) => `<g class="ic" transform="translate(${x} ${y}) scale(${s / 24})"><path d="${ICON[k]}"/></g>`;
      function nodeSVG(n, idx) {
        const cls = 'n ' + (n.c || '') + (n.tint ? ' tinted' : ''), cx = n.x + n.w / 2, t = arr(pick(n.t)), s = arr(pick(n.s)), d = arr(pick(n.d)), pills = arr(pick(n.pills));
        const style = `--i:${idx}${n.tint ? ';--tint:' + n.tint : ''}`;
        let g = '';
        const rx = n.c === 'person' ? 22 : n.c === 'tbl' ? 4 : n.c === 'mod' || n.c === 'bar' ? 10 : 14;
        g += `<rect class="body" x="${n.x}" y="${n.y}" width="${n.w}" height="${n.h}" rx="${n.rx != null ? n.rx : rx}"/>`;
        if (n.head) g += `<circle class="head" cx="${cx}" cy="${n.y - 20}" r="17"/>`;
        if (n.cont) {
          g += (n.ic ? icon(n.ic, n.x + 18, n.y + 16, 30) : '') + `<text class="t big" x="${n.x + (n.ic ? 58 : 18)}" y="${n.y + 34}">${esc(t[0])}</text>${s[0] ? `<text class="s" x="${n.x + (n.ic ? 58 : 18)}" y="${n.y + 51}">${esc(s[0])}</text>` : ''}`;
        } else if (n.center) {
          const lines = t.length + s.length + d.length;
          let y;
          if (n.ic) { const sz = n.icBig ? 34 : 28; g += icon(n.ic, cx - sz / 2, n.y + 12, sz); y = n.y + 12 + sz + 20; }
          else if (n.big) y = n.y + n.h / 2 - (lines * 18) / 2 - 6;
          else y = n.y + n.h / 2 - ((t.length * 19 + s.length * 16 + d.length * 16) / 2) + 14 - (pills.length ? 12 : 0);
          if (n.k) { g += `<text class="k" x="${cx}" y="${y - 18}" text-anchor="middle">${esc(n.k)}</text>`; }
          t.forEach(x => { g += `<text class="t${n.big ? ' huge' : ''}" x="${cx}" y="${y}" text-anchor="middle">${esc(x)}</text>`; y += n.big ? 30 : 17; });
          s.forEach(x => { g += `<text class="s tag" x="${cx}" y="${y}" text-anchor="middle">${esc(x)}</text>`; y += n.big ? 30 : 16; });
          d.forEach(x => { g += `<text class="s${n.big ? ' lg' : ''}" x="${cx}" y="${y}" text-anchor="middle">${esc(x)}</text>`; y += n.big ? 21 : 15; });
          if (pills.length) { const pw = pills.length > 1 ? 130 : 280, gap = 22, tot = pills.length * pw + (pills.length - 1) * gap; let px = cx - tot / 2; const py = n.y + n.h - 32; pills.forEach(x => { g += `<rect class="pill" x="${px}" y="${py}" width="${pw}" height="22" rx="7"/><text class="s" x="${px + pw / 2}" y="${py + 15}" text-anchor="middle">${esc(x)}</text>`; px += pw + gap; }); }
        } else {
          let y = n.y + 22;
          if (n.k) { g += `<text class="k" x="${n.x + 14}" y="${y}">${esc(n.k)}</text>`; y += 20; }
          g += `<text class="t" x="${n.x + 14}" y="${y}">${esc(t[0])}</text>`; y += 17;
          s.forEach(x => { if (x) { g += `<text class="s" x="${n.x + 14}" y="${y}">${esc(x)}</text>`; y += 15; } });
          d.forEach(x => { if (x) { g += `<text class="s" x="${n.x + 14}" y="${y}">${esc(x)}</text>`; y += 15; } });
        }
        const inf = pick(n.i);
        return `<g class="${cls} reveal" style="${style}" data-node="${n.id}" tabindex="0" role="button" aria-label="${esc(t.join(' '))}${inf ? ': ' + esc(inf.p) : ''}"><title>${esc(inf ? inf.h + ' — ' + inf.p : t.join(' '))}</title>${g}</g>`;
      }
      function edgeSVG(e, k) {
        const d = 'M' + e.p.map(q => q.join(',')).join(' L');
        const mk = e.noArrow ? '' : ` marker-end="url(#ck-ar)"${e.both ? ' marker-start="url(#ck-ar)"' : ''}`;
        let h = `<g class="e${e.ev ? ' ev' : ''}" data-e="${k}" data-a="${e.a}" data-b="${e.b}"${e.tint ? ` style="--tint:${e.tint}"` : ''}><path class="halo" d="${d}"/><path class="ln" d="${d}"${mk}/>`;
        const n = e.p.length, ls = arr(pick(e.l));
        if (ls.length) {
          let lx, ly, an = 'middle';
          if (e.lp) { [lx, ly] = e.lp; an = e.lp[2] || 'middle'; }
          else { lx = (e.p[0][0] + e.p[n - 1][0]) / 2; ly = e.p[0][1] - 10 - (ls.length - 1) * 16; }
          ls.forEach((x, j) => { h += `<text class="lb" x="${lx}" y="${ly + j * 16}" text-anchor="${an}">${esc(x)}</text>`; });
        }
        if (e.pr) h += `<text class="lb pr" x="${(e.p[0][0] + e.p[n - 1][0]) / 2}" y="${e.p[0][1] + 20}" text-anchor="middle">${esc(e.pr)}</text>`;
        return h + '</g>';
      }
      function render() {
        cancelAnimationFrame(anim); clearTimeout(anim); sel = null;
        const nodes = (D.nodes || []).filter(visibleNode);
        vb = D.vb.slice();
        let h = `<svg class="ck-svg" xmlns="${NS}" viewBox="${vb.join(' ')}" role="group" aria-label="${esc(D.name)}"><defs><marker id="ck-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="context-stroke"/></marker></defs>`;
        (D.groups || []).forEach(([x, y, w, hh, t, c, tint]) => { h += `<rect class="grp ${c || ''}${tint ? ' tinted' : ''}" x="${x}" y="${y}" width="${w}" height="${hh}" rx="18"${tint ? ` style="--tint:${tint}"` : ''}/><text class="grp-t${tint ? ' tinted' : ''}" x="${x + 16}" y="${y + 22}"${tint ? ` style="--tint:${tint}"` : ''}>${esc(pick(t))}</text>`; });
        const cont = nodes.filter(n => n.cont), rest = nodes.filter(n => !n.cont);
        cont.forEach((n, i) => { h += nodeSVG(n, i); });
        D.edges.forEach((e, k) => { if (e.only && e.only !== mode) return; h += edgeSVG(e, k); });
        rest.forEach((n, i) => { h += nodeSVG(n, i + cont.length); });
        h += `<circle class="dot" r="7" cx="-50" cy="-50" aria-hidden="true"/></svg>`;
        mountEl.innerHTML = h; svg = mountEl.querySelector('svg');
        mountEl.style.setProperty('--minw', (D.minw || (D.vb[2] > 1100 ? 980 : 780)) + 'px');
        tools.innerHTML = D.modes ? `<div class="ck-seg" role="group" aria-label="${L('Vista', 'View')}">${D.modes.map(([k, n]) => `<button type="button" data-mode="${k}" aria-pressed="${k === mode}">${n}</button>`).join('')}</div>` : '';
        const LG = { line: '<i></i>', ev: '<i class="d"></i>', both: '<i class="bi"></i>', ext: '<i class="b"></i>', person: '<i class="sw person"></i>', focus: '<i class="sw focus"></i>', extsys: '<i class="sw extsys"></i>' };
        legend.innerHTML = (D.legend || []).map(([k, n, col]) => `<span>${col ? `<i class="sw tint" style="--sw:${col}"></i>` : (LG[k] || '')}${esc(n)}</span>`).join('');
        scope.innerHTML = D.note ? esc(D.note(mode)) : '';
        showInfo(null);
      }
      function showInfo(id) {
        let h;
        if (id != null) { const n = D.nodes.find(n => n.id === id), x = pick(n.i); h = `<small>${esc(n.kind || L('Componente', 'Component'))}</small><h3>${esc(x.h)}</h3><p>${esc(x.p)}</p>${x.li && x.li.length ? `<ul>${x.li.map(l => `<li>${esc(l)}</li>`).join('')}</ul>` : ''}`; }
        else h = `<small>${esc(D.name)}</small><h3>${esc(D.intro.h)}</h3><p>${esc(D.intro.p)}</p>`;
        h += `<div class="ck-play-row">${(D.flows || []).filter(f => !f.only || f.only === mode).map(f => `<button type="button" class="ck-btn" data-flow="${D.flows.indexOf(f)}">▶ ${esc(f.n)}</button>`).join('')}${id != null ? `<button type="button" class="ck-btn" data-clear>${L('Ver todo', 'Show all')}</button>` : ''}</div>`;
        panel.innerHTML = h;
      }
      function focusNode(id) {
        sel = id; svg.classList.toggle('has-focus', id != null);
        const rel = new Set(id ? [id] : []);
        svg.querySelectorAll('.e').forEach(e => { const hit = id && (e.dataset.a === id || e.dataset.b === id); e.classList.toggle('is-hi', !!hit); if (hit) { rel.add(e.dataset.a); rel.add(e.dataset.b); } });
        const nd = id && D.nodes.find(n => n.id === id); if (nd && nd.kids) nd.kids.forEach(k => rel.add(k));
        svg.querySelectorAll('.n').forEach(n => { n.classList.toggle('is-rel', rel.has(n.dataset.node) || n.classList.contains('cont')); n.classList.toggle('is-sel', n.dataset.node === id); });
        showInfo(id);
      }
      function flowPolyline(path) {
        const nodes = Object.fromEntries(D.nodes.filter(visibleNode).map(n => [n.id, n]));
        const pts = [], marks = [];
        for (let j = 0; j < path.length - 1; j++) {
          const a = path[j], b = path[j + 1];
          let e = D.edges.find(x => x.a === a && x.b === b && (!x.only || x.only === mode)), seg;
          if (e) seg = e.p.slice(); else { e = D.edges.find(x => x.a === b && x.b === a && (!x.only || x.only === mode)); seg = e ? e.p.slice().reverse() : [ctr(nodes[a]), ctr(nodes[b])]; }
          if (pts.length && seg.length && (pts[pts.length - 1][0] !== seg[0][0] || pts[pts.length - 1][1] !== seg[0][1])) pts.push(seg[0]);
          marks.push([pts.length, a]); seg.forEach(q => pts.push(q)); marks.push([pts.length - 1, b]);
        }
        return { pts, marks };
      }
      function playFlow(i) {
        cancelAnimationFrame(anim); clearTimeout(anim);
        const dot = svg.querySelector('.dot'), f = D.flows[i], ids = new Set(f.path);
        svg.classList.add('has-focus');
        svg.querySelectorAll('.n').forEach(n => { n.classList.toggle('is-rel', ids.has(n.dataset.node) || n.classList.contains('cont')); n.classList.remove('is-sel'); });
        svg.querySelectorAll('.e').forEach(e => { let hit = false; for (let j = 0; j < f.path.length - 1; j++) { const a = f.path[j], b = f.path[j + 1]; if ((e.dataset.a === a && e.dataset.b === b) || (e.dataset.a === b && e.dataset.b === a)) hit = true; } e.classList.toggle('is-hi', hit); });
        showInfo(null); panel.querySelector('h3').textContent = f.n; panel.querySelector('p').textContent = f.d || [...new Set(f.path)].map(id => { const n = D.nodes.find(x => x.id === id); return n ? arr(pick(n.t)).join(' ') : id; }).join(' → ');
        if (R()) return;
        const { pts, marks } = flowPolyline(f.path), lens = [0];
        for (let j = 1; j < pts.length; j++) lens.push(lens[j - 1] + Math.hypot(pts[j][0] - pts[j - 1][0], pts[j][1] - pts[j - 1][1]));
        const total = lens[lens.length - 1] || 1, dur = Math.max(1600, total * 2.2), t0 = performance.now();
        const frame = now => {
          const pr = (now - t0) / dur; if (pr >= 1) { dot.setAttribute('cx', -50); svg.querySelectorAll('.n.is-sel').forEach(n => n.classList.remove('is-sel')); return; }
          const L0 = pr * total; let j = 1; while (j < lens.length - 1 && lens[j] < L0) j++;
          const seg = (lens[j] - lens[j - 1]) || 1, u = (L0 - lens[j - 1]) / seg, x = pts[j - 1][0] + (pts[j][0] - pts[j - 1][0]) * u, y = pts[j - 1][1] + (pts[j][1] - pts[j - 1][1]) * u;
          dot.setAttribute('cx', x); dot.setAttribute('cy', y);
          let cur = f.path[0]; for (const [ix, id] of marks) if (ix <= j - 1 + u) cur = id;
          svg.querySelectorAll('.n').forEach(n => n.classList.toggle('is-sel', n.dataset.node === cur));
          anim = requestAnimationFrame(frame);
        };
        anim = requestAnimationFrame(frame);
      }
      function setVB() { svg.setAttribute('viewBox', vb.map(v => v.toFixed(1)).join(' ')); box.classList.toggle('is-zoomed', vb[2] < D.vb[2] - 1); }
      function clampVB() { vb[0] = Math.max(D.vb[0] - 40, Math.min(vb[0], D.vb[0] + D.vb[2] - vb[2] + 40)); vb[1] = Math.max(D.vb[1] - 40, Math.min(vb[1], D.vb[1] + D.vb[3] - vb[3] + 40)); }
      function zoomBy(f) { const [x, y, w, h] = vb, nw = Math.min(D.vb[2], Math.max(D.vb[2] / 3.5, w * f)), nh = nw * h / w; vb = [x + (w - nw) / 2, y + (h - nh) / 2, nw, nh]; clampVB(); setVB(); }
      function open(i) {
        D = DIAGRAMS[i]; mode = D.modes ? D.modes[0][0] : null;
        arch.querySelectorAll('[data-diagram]').forEach((b, k) => { b.setAttribute('aria-selected', String(k === i)); b.tabIndex = k === i ? 0 : -1; });
        box.setAttribute('aria-labelledby', 'ck-tab-' + D.id);
        render();
      }
      function setFull(onOff) {
        arch.classList.toggle('is-full', onOff);
        html.classList.toggle('ck-noscroll', onOff);
        const b = arch.querySelector('[data-zoom=full]'); b.setAttribute('aria-pressed', String(onOff)); b.setAttribute('aria-label', onOff ? L('Salir de pantalla completa', 'Exit full screen') : L('Pantalla completa', 'Full screen'));
      }
      on(arch.querySelector('.ck-tabs'), 'click', e => { const b = e.target.closest('[data-diagram]'); if (b) open(+b.dataset.diagram); });
      on(arch.querySelector('.ck-tabs'), 'keydown', e => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; e.preventDefault(); const tabs = [...arch.querySelectorAll('[data-diagram]')], k = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'), n = (k + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length; open(n); tabs[n].focus(); });
      on(tools, 'click', e => { const m = e.target.closest('[data-mode]'); if (m) { mode = m.dataset.mode; render(); } });
      on(panel, 'click', e => { const f = e.target.closest('[data-flow]'); if (f) playFlow(+f.dataset.flow); if (e.target.closest('[data-clear]')) { cancelAnimationFrame(anim); clearTimeout(anim); focusNode(null); } });
      const nodeOf = e => e.target.closest('[data-node]');
      on(mountEl, 'click', e => { if (drag.moved) return; const g = nodeOf(e); cancelAnimationFrame(anim); clearTimeout(anim); if (!g) { focusNode(null); return; } const id = g.dataset.node; focusNode(sel === id ? null : id); });
      on(mountEl, 'keydown', e => { if (e.key !== 'Enter' && e.key !== ' ') return; const g = nodeOf(e); if (!g) return; e.preventDefault(); const id = g.dataset.node; focusNode(sel === id ? null : id); });
      on(mountEl, 'pointerover', e => { if (sel != null || e.pointerType !== 'mouse') return; const g = nodeOf(e); if (!g) return; const id = g.dataset.node; svg.classList.add('has-focus'); const rel = new Set([id]); svg.querySelectorAll('.e').forEach(x => { const hit = x.dataset.a === id || x.dataset.b === id; x.classList.toggle('is-hi', hit); if (hit) { rel.add(x.dataset.a); rel.add(x.dataset.b); } }); svg.querySelectorAll('.n').forEach(n => n.classList.toggle('is-rel', rel.has(n.dataset.node) || n.classList.contains('cont'))); });
      on(mountEl, 'pointerout', e => { if (sel != null || e.pointerType !== 'mouse') return; if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('[data-node]')) return; svg.classList.remove('has-focus'); svg.querySelectorAll('.is-hi').forEach(x => x.classList.remove('is-hi')); });
      on(arch.querySelector('.ck-zoom'), 'click', e => { const b = e.target.closest('[data-zoom]'); if (!b) return; const z = b.dataset.zoom; if (z === 'full') { setFull(!arch.classList.contains('is-full')); return; } if (z === 'reset') { vb = D.vb.slice(); setVB(); } else zoomBy(z === 'in' ? .75 : 1.33); });
      on(window, 'keydown', e => { if (e.key === 'Escape' && arch.classList.contains('is-full')) { e.stopImmediatePropagation(); e.preventDefault(); setFull(false); arch.querySelector('[data-zoom=full]').focus(); } }, true);
      const drag = { on: false, moved: false };
      on(mountEl, 'pointerdown', e => { if (vb[2] >= D.vb[2] - 1) { drag.moved = false; return; } drag.on = true; drag.moved = false; drag.x = e.clientX; drag.y = e.clientY; drag.vb = vb.slice(); svg.classList.add('is-drag'); });
      on(window, 'pointermove', e => { if (!drag.on) return; const r = svg.getBoundingClientRect(), k = vb[2] / r.width, dx = e.clientX - drag.x, dy = e.clientY - drag.y; if (Math.abs(dx) + Math.abs(dy) > 4) drag.moved = true; vb[0] = drag.vb[0] - dx * k; vb[1] = drag.vb[1] - dy * k; clampVB(); setVB(); });
      on(window, 'pointerup', () => { if (drag.on) { drag.on = false; svg && svg.classList.remove('is-drag'); setTimeout(() => { drag.moved = false; }, 0); } });
      cleanups.push(() => { cancelAnimationFrame(anim); clearTimeout(anim); setFull(false); });
      open(0);
    }

    /* ======================================================= */
    /* Engineering decisions                                    */
    /* ======================================================= */
    const whoLabel = { mine: L('Desarrollo propio', 'My implementation'), shared: L('Desarrollo conjunto', 'Joint development'), team: L('Desarrollo del equipo', 'Team development') };
    K.decisions = (CH, first) => {
      inits.push(root => initChallenges(root, CH, first || 0));
      return `<div class="ck-ch ck-wide">
  <div class="ck-ch-list" role="tablist" aria-label="${L('Decisiones', 'Decisions')}" aria-orientation="vertical">${CH.map((c, i) => `<button type="button" role="tab" id="ck-cht-${i}" aria-controls="ck-ch-detail" aria-selected="${i === (first || 0)}" tabindex="${i === (first || 0) ? 0 : -1}" data-ch="${i}"><span>${String(i + 1).padStart(2, '0')}</span>${c.t}</button>`).join('')}</div>
  <div class="ck-ch-detail ck-glass" id="ck-ch-detail" role="tabpanel" tabindex="0"></div>
 </div>`;
    };
    function chDetail(c) {
      const heads = c.heads || [L('Problema', 'Problem'), L('Decisión', 'Decision'), L('Aprendizaje', 'Lesson')];
      return `${c.who ? `<span class="ck-chip ${c.who === 'mine' ? 'is-dn' : c.who === 'shared' ? 'is-pt' : ''}"><i></i>${whoLabel[c.who]}</span>` : ''}
 <h3>${c.t}</h3>
 <div class="ck-pdw"><div><b>${heads[0]}</b><p>${c.p}</p></div><div><b>${heads[1]}</b><p>${c.d}</p></div><div><b>${heads[2]}</b><p>${c.w}</p></div></div>
 ${c.code ? `<pre class="ck-code" aria-label="${L('Fragmento de código', 'Code excerpt')}">${c.code}</pre>` : ''}
 ${c.extra || ''}
 ${c.note ? `<p class="ck-who">${c.note}</p>` : ''}`;
    }
    function initChallenges(root, CH, first) {
      const wrap = root.querySelector('.ck-ch'), detail = wrap.querySelector('#ck-ch-detail'), tabs = [...wrap.querySelectorAll('[data-ch]')];
      function show(i, focus) { tabs.forEach((t, k) => { t.setAttribute('aria-selected', String(k === i)); t.tabIndex = k === i ? 0 : -1; }); detail.setAttribute('aria-labelledby', 'ck-cht-' + i); detail.innerHTML = chDetail(CH[i]); if (CH[i].init) CH[i].init(detail, K); if (focus) tabs[i].focus(); if (!R() && detail.animate) detail.animate([{ opacity: .4, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,1,.36,1)' }); }
      on(wrap.querySelector('.ck-ch-list'), 'click', e => { const b = e.target.closest('[data-ch]'); if (b) show(+b.dataset.ch); });
      on(wrap.querySelector('.ck-ch-list'), 'keydown', e => { const k = tabs.findIndex(t => t.getAttribute('aria-selected') === 'true'); let n = null; if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = (k + 1) % tabs.length; if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = (k - 1 + tabs.length) % tabs.length; if (n != null) { e.preventDefault(); show(n, true); } });
      show(first);
    }

    /* ======================================================= */
    /* Contribution, metrics, documents, team                   */
    /* ======================================================= */
    K.areas = (AREAS) => `<ol class="ck-areas">${AREAS.map(([ic, t, d, tags], i) => `<li class="ck-area ck-reveal${i === 0 ? ' is-lead' : ''}"><div class="ck-area-ic">${svgIcon(ic)}</div><span class="ck-area-n">${String(i + 1).padStart(2, '0')}</span><h3>${t}</h3><p>${d}</p><div class="ck-tags">${(tags || []).map(x => `<span>${x}</span>`).join('')}</div></li>`).join('')}</ol>`;
    /* metrics: [value, decimals, suffix, label, kind] */
    K.metrics = (list) => `<div class="ck-metrics ck-reveal">${list.map(([v, dec, suf, lab, kind, shown]) => `<div class="ck-metric"><b${typeof v === 'number' ? ` data-count="${v}" data-dec="${dec || 0}" data-suf="${esc(suf || '')}"` : ''}>${shown != null ? shown : typeof v === 'number' ? num(v, dec || 0) + (suf || '') : v}</b><span>${lab}</span>${kind ? `<em>${kind}</em>` : ''}</div>`).join('')}</div>`;
    K.bars = (title, rows, max, aria, fmt) => `<div class="ck-bar-chart ck-grow" role="img" aria-label="${esc(aria)}"><h3>${title}</h3>${rows.map(([n, v, c, shown]) => `<div class="ck-bar" aria-hidden="true"><span>${n}</span><div class="trk"><div class="fill" style="--v:${(v / max * 100).toFixed(1)}%;--c:${c || 'var(--dn-fill)'}"></div></div><b>${shown != null ? shown : fmt ? fmt(v) : num(v)}</b></div>`).join('')}</div>`;

    const fmtIcon = f => f === 'PDF' ? 'doc' : f === 'PPTX' ? 'slides' : f === 'MP4' ? 'image' : 'image';
    const viewUrl = u => { const m = /drive\.google\.com\/file\/d\/([^/]+)/.exec(u || ''); return m ? `https://drive.google.com/file/d/${m[1]}/preview` : u; };
    const dlUrl = u => { const m = /drive\.google\.com\/file\/d\/([^/]+)/.exec(u || ''); return m ? `https://drive.google.com/uc?export=download&id=${m[1]}` : u; };
    K.docs = (DOCS) => {
      const safeUrl = u => typeof u === 'string' && (/^https:\/\//.test(u) || u.indexOf(BASE + 'docs/') === 0) ? u : null;
      const any = DOCS.items.some(d => safeUrl(d.url));
      inits.push(root => initDocs(root, DOCS, safeUrl));
      return `<div class="ck-lib ck-wide">${DOCS.categories.map(cat => {
        const items = DOCS.items.filter(d => d.category === cat.id); if (!items.length) return '';
        return `<div class="ck-lib-cat ck-reveal"><h3>${es ? cat.es : cat.en}<span>${items.length}</span></h3><div class="ck-lib-grid">${items.map(d => {
          const [t, desc] = es ? d.es : d.en, u = safeUrl(d.url);
          const meta = [d.format, d.pages ? `${d.pages} ${d.format === 'PPTX' ? L('diapositivas', 'slides') : L('páginas', 'pages')}` : null].filter(Boolean).join(' · ');
          return `<article class="ck-doc${u ? '' : ' is-pending'}"><div class="ck-doc-cover">${svgIcon(fmtIcon(d.format))}<span>${d.format}</span></div><div class="ck-doc-body"><h4>${esc(t)}</h4><p>${esc(desc)}</p><div class="ck-doc-foot"><small>${meta}</small>${u ? `<div class="ck-doc-act"><button type="button" class="ck-btn" data-doc-view="${esc(d.id)}">${svgIcon('eye')}${L('Ver', 'View')}</button><a class="ck-btn" href="${esc(dlUrl(u))}" target="_blank" rel="noopener noreferrer" download>${svgIcon('download')}${L('Descargar', 'Download')}</a></div>` : `<span class="ck-doc-req">${L('Disponible bajo solicitud', 'Available on request')}</span>`}</div></div></article>`;
        }).join('')}</div></div>`;
      }).join('')}</div>
 ${any ? '' : `<p class="ck-lib-note ck-reveal">${L('Los documentos completos están disponibles para procesos de selección y revisiones técnicas. Puedes solicitarlos a través del formulario de contacto.', 'The full documents are available for hiring processes and technical reviews. You can request them through the contact section.')} <a class="ck-btn" href="#contact" data-ck-contact>${L('Ir a contacto', 'Go to contact')}</a></p>`}
 <dialog class="ck-viewer" aria-labelledby="ck-viewer-t"><div class="ck-viewer-bar"><b id="ck-viewer-t"></b><a class="ck-btn" target="_blank" rel="noopener noreferrer">${svgIcon('external')}${L('Abrir en una pestaña', 'Open in a new tab')}</a><button type="button" class="ck-icon" data-viewer-close aria-label="${L('Cerrar', 'Close')}">${svgIcon('close')}</button></div><iframe title="" loading="lazy"></iframe></dialog>`;
    };
    function initDocs(root, DOCS, safeUrl) {
      const sec = root.querySelector('.ck-lib').closest('section'), dlg = sec.querySelector('.ck-viewer'), frame = dlg.querySelector('iframe'), ttl = dlg.querySelector('#ck-viewer-t'), ext = dlg.querySelector('.ck-viewer-bar a');
      on(sec, 'click', e => {
        const v = e.target.closest('[data-doc-view]');
        if (v) { const d = DOCS.items.find(x => x.id === v.dataset.docView), u = d && safeUrl(d.url); if (!u) return; const t = (es ? d.es : d.en)[0]; ttl.textContent = t; frame.title = t; frame.src = viewUrl(u); ext.href = u; if (dlg.showModal) dlg.showModal(); else window.open(u, '_blank', 'noopener'); return; }
        if (e.target.closest('[data-viewer-close]')) dlg.close();
        if (e.target.closest('[data-ck-contact]')) { e.preventDefault(); location.hash = '#contact'; }
      });
      on(dlg, 'close', () => { frame.src = 'about:blank'; });
      on(dlg, 'click', e => { if (e.target === dlg) dlg.close(); });
      cleanups.push(() => { if (dlg.open) dlg.close(); });
    }
    K.links = (links) => `<div class="ck-links ck-reveal">${links.map(([href, label]) => `<a class="ck-btn" href="${href}" target="_blank" rel="noopener noreferrer">${svgIcon('external')}${esc(label)}</a>`).join('')}<button type="button" class="ck-btn" data-back>‹ ${L('Volver a proyectos', 'Back to projects')}</button></div>`;
    K.team = (names) => `<ul class="ck-names ck-reveal" style="--cols:${names.length}">${names.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`;

    /* ======================================================= */
    /* Build and behaviour                                      */
    /* ======================================================= */
    const root = document.createElement('div');
    root.className = 'ck ' + spec.cls;
    root.innerHTML = spec.build(K);
    (toc || view.lastElementChild).after(root);
    inits.forEach(fn => fn(root));
    if (spec.init) spec.init(root, K);

    /* Counters and growing bars */
    (function () {
      const els = [...root.querySelectorAll('.ck-metrics [data-count]')], fills = [...root.querySelectorAll('.ck-grow .fill,.ck-grow .ck-stack span,.ck-grow [data-grow]')];
      if (R()) return;
      fills.forEach(f => f.style.setProperty('--grow', '0'));
      const fmt = (v, dec, suf) => num(v, dec) + (suf || '');
      const io = new IntersectionObserver(ents => { for (const en of ents) { if (!en.isIntersecting) continue; io.unobserve(en.target);
        if (en.target.classList.contains('ck-metrics')) en.target.querySelectorAll('[data-count]').forEach(el => { const to = +el.dataset.count, dec = +(el.dataset.dec || 0), suf = el.dataset.suf || '', t0 = performance.now(); const fr = now => { const pr = Math.min(1, (now - t0) / 1300), e = 1 - Math.pow(1 - pr, 3); el.textContent = fmt(to * e, dec, suf); if (pr < 1) requestAnimationFrame(fr); }; requestAnimationFrame(fr); });
        else en.target.querySelectorAll('.fill,.ck-stack span,[data-grow]').forEach(f => f.style.setProperty('--grow', '1')); } }, { threshold: .3 });
      root.querySelectorAll('.ck-metrics,.ck-grow').forEach(el => io.observe(el));
      cleanups.push(() => io.disconnect());
      void els;
    })();

    /* Chapter navigation and scroll reveals */
    (function () {
      const btns = toc ? [...toc.querySelectorAll('[data-ck-chapter]')] : [], secs = btns.map(b => root.querySelector('#case-' + b.dataset.ckChapter));
      btns.forEach((b, i) => on(b, 'click', () => secs[i] && secs[i].scrollIntoView({ behavior: R() ? 'auto' : 'smooth', block: 'start' })));
      const reveals = [...root.querySelectorAll('.ck-reveal')];
      let ticking = false, lastActive = -1;
      function update() {
        ticking = false;
        if (!html.classList.contains('case-open')) return;
        let active = 0; secs.forEach((s, i) => { if (s && s.getBoundingClientRect().top < innerHeight * .35) active = i; });
        if (active !== lastActive) { lastActive = active; btns.forEach((b, i) => b.setAttribute('aria-current', String(i === active))); const b = btns[active], c = b && b.parentElement; if (c && c.scrollWidth > c.clientWidth) c.scrollTo({ left: b.offsetLeft - c.clientWidth / 2 + b.offsetWidth / 2, behavior: R() ? 'auto' : 'smooth' }); }
        if (!R()) for (const el of reveals) { const r = el.getBoundingClientRect(); if (r.top > innerHeight * 1.2 || r.bottom < -50) continue; const pr = Math.max(0, Math.min(1, r.top < innerHeight && innerHeight + scrollY >= document.documentElement.scrollHeight - 4 ? 1 : (innerHeight * .96 - r.top) / (innerHeight * .28))), x = pr * pr * (3 - 2 * pr); el.style.setProperty('--cm-o', (.12 + .88 * x).toFixed(3)); el.style.setProperty('--cm-y', ((1 - x) * 26).toFixed(1) + 'px'); }
        else reveals.forEach(el => { el.style.removeProperty('--cm-o'); el.style.removeProperty('--cm-y'); });
        if (walkScroll) walkScroll();
      }
      const measure = () => { if (toc) root.style.setProperty('--ck-top', (toc.offsetHeight + 22) + 'px'); };
      measure(); on(window, 'resize', measure);
      const schedule = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
      on(window, 'scroll', schedule, { passive: true }); on(window, 'resize', schedule); on(reduce, 'change', schedule);
      update();
    })();

    return function cleanup() { cleanups.splice(0).forEach(fn => { try { fn(); } catch (_) { } }); };
  }

  window.CaseKit = { mount, ICON, esc };
})();
