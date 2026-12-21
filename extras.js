/* Signature extras: more case studies, project library, search palette (⌘K), spatial gallery and case storytelling.
   Needs data.js (EC), visuals.js (PV), covers.js (COVER) and concept.js (C). */
(function () {
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const esc = C.esc, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const GH = 'https://github.com/Eliza-05/';
  const CASES = EC.projects.filter(p => p.challenge).sort((a, b) => a.order - b.order);

  /* public repositories outside the case studies (same set as the GitHub profile library) */
  const LIB = [
    { n: 'UrbanStyle', d: 'Four AI techniques inside one fashion retail app: routes, LSTM demand forecasting, dynamic pricing and GANs.', c: 'ai', r: 'urbanstyle-aida', id: 'urbanstyle', f: true },
    { n: 'RAG assistant', d: 'Retrieval-augmented Q&A with LangChain, Gemini and Pinecone.', c: 'ai', r: 'ai-langchain-rag-pinecone' },
    { n: 'LLM chains lab', d: 'Composing LangChain chains with Google Gemini as the language model.', c: 'ai', r: 'langchain-llm-chain-lab' },
    { n: 'Text to embeddings', d: 'Text preprocessing for LLMs: tokenization, cleaning and embeddings.', c: 'ai', r: 'LLM-text-preprocessing-embeddings' },
    { n: 'CNN architecture study', d: 'Experiments comparing convolutional and dense layers on image data.', c: 'ai', r: 'convolutional-layers' },
    { n: 'Heart-risk model', d: 'Logistic regression from scratch with gradient descent and L2 regularization.', c: 'ai', r: 'Logistic-Regression' },
    { n: 'Reputation agent', d: 'Team prototype of a Slack agent that tracks public signals about a company.', c: 'ai', r: 'signal-reputation-agent' },
    { n: 'Brownies JEM', d: 'Storefront and admin prototype for a student-run brownie business.', c: 'sw', r: 'Brownies-JEM' },
    { n: 'EcoTrack AI', d: 'AI-based daily carbon footprint estimation for small businesses.', c: 'sw', r: 'ecotrack-ai' },
    { n: 'EcoTech Inventory', d: 'Spec-driven development of an inventory app with React and Supabase.', c: 'sw', r: 'ecotech-inventory-sdd' },
    { n: 'Carbon Tracker', d: 'Express microservice that calculates the carbon footprint of logistics trips.', c: 'sw', r: 'carbon-tracker-microservice' },
    { n: 'EcoStream SDLC', d: 'Generative AI applied across the SDLC of a carbon-tracking SaaS startup.', c: 'sw', r: 'ecostream-prompt-engineering' },
    { n: 'Java IoC web server', d: 'HTTP server with an inversion-of-control container built on Java reflection.', c: 'jc', r: 'java-ioc-webserver' },
    { n: 'Lambda web framework', d: 'REST framework on raw TCP sockets with lambda-based route handlers.', c: 'jc', r: 'lambda-web-framework' },
    { n: 'Docker on AWS', d: 'The IoC framework containerized with Docker and deployed to AWS EC2.', c: 'jc', r: 'java-docker-aws-webapp' },
    { n: 'Serverless Java', d: 'Java functions on AWS Lambda exposed through Amazon API Gateway.', c: 'jc', r: 'aws-lambda-api-gateway-java' },
    { n: 'Epidemic simulation', d: 'Agent-based outbreak simulation with limited hospital capacity, in Pygame.', c: 'jc', r: 'hospital-capacity-simulation' },
    { n: 'Stellar luminosity', d: 'Regression workshop that predicts the luminosity of stars.', c: 'jc', r: 'Regression-StellarLuminosity' }
  ];
  const CAT = { cs: 'Case study', ai: 'AI & Data', sw: 'Software & Product', jc: 'Java, Cloud & Simulation' };
  const arrow = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  let K = {};
  const openCase = id => { location.hash = '#/case/' + id; };

  function init(ctx) {
    K = ctx;
    /* more case studies: the two that are not on the home grid */
    const more = CASES.filter(p => !p.home && !p.library);
    $('#mcards').innerHTML = more.map((p, i) => `<a class="pc mc rv" style="--a:${PV.accent[p.id]};--d:${(i * .08).toFixed(2)}s" href="work/${p.id}/" data-case="${p.id}" data-tags="${p.tags.join(' ')}">${K.cover(p)}<div class="t"><h3 data-morph-title>${esc(p.name)}</h3><p>${esc(p.subtitle)}</p><span class="b">${esc(p.team)}</span><span class="go" aria-hidden="true">${arrow}</span></div></a>`).join('');
    $$('#mcards .pc, #more h3').forEach(el => { K.io.observe(el); if (el.classList.contains('pc')) K.tilt(el, 4); });

    /* project library with filters */
    const rows = [...CASES.map(p => ({ n: p.name, d: p.card, c: 'cs', id: p.id })), ...LIB];
    const lf = $('#lf2'), lg = $('#lgrid');
    lf.innerHTML = [['all', 'All'], ...Object.entries(CAT)].map(([k, v], i) => `<button type="button" data-k="${k}" aria-pressed="${i === 0}">${v}</button>`).join('');
    lg.innerHTML = rows.map(r => {
      const href = r.id ? `work/${r.id}/` : GH + r.r, ext = r.id ? '' : ' target="_blank" rel="noopener"';
      return `<a class="li${r.f ? ' feat' : ''}" data-c="${r.c}" href="${href}"${r.id ? ` data-open="${r.id}"` : ''}${ext}><span class="tg">${r.f ? 'Featured · ' : ''}${CAT[r.c]}</span><b>${esc(r.n)}</b><span class="ds">${esc(r.d)}</span><span class="ar">${r.id ? 'Read the case' : 'View on GitHub'} ${arrow}</span></a>`;
    }).join('');
    lf.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      lf.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      let n = 0; $$('#lgrid .li').forEach((a, i) => { const on = b.dataset.k === 'all' || a.dataset.c === b.dataset.k; a.hidden = !on; if (on) { n++; if (!K.R && a.animate) a.animate([{ opacity: 0, transform: 'translateY(10px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: Math.min(n, 10) * 30, easing: 'cubic-bezier(.22,1,.36,1)', fill: 'backwards' }); } });
      $('#lstat').textContent = `${n} project${n === 1 ? '' : 's'} shown`;
    });
    $$('#library .lh').forEach(el => K.io.observe(el));

    palette(); spatial();
  }

  /* ---------- search palette (⌘K / Ctrl+K / "/") ---------- */
  function palette() {
    const box = $('#pal'), btn = $('#skb');
    const items = [];
    [['Selected work', '#work'], ['Technical ecosystem', '#expertise'], ['Awards', '#awards'], ['Project library', '#library'], ['About', '#about'], ['Contact', '#contact']].forEach(([t, h]) => items.push({ g: 'Sections', t, s: '', go: () => { document.querySelector(h).scrollIntoView({ behavior: K.R ? 'auto' : 'smooth' }); } }));
    CASES.forEach(p => items.push({ g: 'Case studies', t: p.name, s: p.subtitle, kw: [p.card, p.stack.join(' '), p.tags.join(' '), p.badge || ''].join(' '), dot: PV.accent[p.id], go: () => openCase(p.id) }));
    EC.awards.forEach(a => items.push({ g: 'Awards', t: a.title, s: a.project && C.byId[a.project] ? C.byId[a.project].name : a.org, kw: a.org + ' ' + a.year, go: () => a.project ? openCase(a.project) : $('#awards').scrollIntoView({ behavior: K.R ? 'auto' : 'smooth' }) }));
    (EC.capabilities || []).forEach(c => { const ps = (c.projects || []).map(id => C.byId[id]).filter(Boolean); items.push({ g: 'Skills', t: c.name, s: c.tech.slice(0, 5).join(' · '), kw: c.text + ' ' + c.tech.join(' '), q: c.tech[0] && ps.length ? null : null, go: () => setQ(c.name), keep: true, rel: ps.map(p => p.id) }); });
    const tech = new Map(); CASES.forEach(p => p.stack.forEach(t => { if (!tech.has(t)) tech.set(t, []); tech.get(t).push(p.name); }));
    [...tech].sort((a, b) => b[1].length - a[1].length).forEach(([t, ps]) => items.push({ g: 'Technologies', t, s: 'Used in ' + ps.join(', '), go: () => setQ(t), keep: true }));
    LIB.forEach(r => items.push({ g: 'Library', t: r.n, s: r.d, kw: CAT[r.c], go: () => window.open(GH + r.r, '_blank', 'noopener') }));

    box.innerHTML = `<div class="pal-bk" data-x></div><div class="pal-p"><div class="pal-in"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="palq" type="text" placeholder="Search projects, skills, technologies, awards" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="true" aria-controls="pall" aria-autocomplete="list"><kbd data-x>esc</kbd></div><ul id="pall" role="listbox" aria-label="Results"></ul><p class="pal-ft"><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>↵</kbd> open</span><span>A skill or technology shows the projects that use it</span></p></div>`;
    const q = $('#palq'), ul = $('#pall'); let sel = 0, shown = [], back = null;
    const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
    function setQ(v) { q.value = v; draw(); q.focus(); }
    function draw() {
      const w = norm(q.value).split(/\s+/).filter(Boolean);
      shown = !w.length ? items.filter(i => i.g === 'Sections' || i.g === 'Case studies' || i.g === 'Awards')
        : items.map(i => { const h = norm(i.t + ' ' + i.s + ' ' + (i.kw || '')); if (!w.every(x => h.includes(x))) return null; const sc = (norm(i.t).startsWith(w[0]) ? 0 : 1) + (i.g === 'Case studies' ? 0 : .5); return [sc, i]; }).filter(Boolean).sort((a, b) => a[0] - b[0]).map(x => x[1]).slice(0, 40);
      sel = 0; let g = '', h = '';
      shown.forEach((i, k) => { if (i.g !== g) { g = i.g; h += `<li class="gh" role="presentation">${g}</li>`; } h += `<li role="option" id="po${k}" data-k="${k}" aria-selected="${k === 0}"><i style="${i.dot ? `background:${i.dot}` : ''}"></i><b>${esc(i.t)}</b><span>${esc(i.s)}</span></li>`; });
      ul.innerHTML = h || `<li class="none">No results for “${esc(q.value)}”</li>`; mark();
    }
    function mark() { ul.querySelectorAll('[role=option]').forEach(li => li.setAttribute('aria-selected', String(+li.dataset.k === sel))); const cur = ul.querySelector(`[data-k="${sel}"]`); q.setAttribute('aria-activedescendant', cur ? cur.id : ''); cur && cur.scrollIntoView({ block: 'nearest' }); }
    function pick(k) { const i = shown[k]; if (!i) return; if (i.keep) { i.go(); return; } close(); setTimeout(i.go, 30); }
    function open() { if (!box.hidden) return; back = document.activeElement; box.hidden = false; document.documentElement.classList.add('pal-open'); q.value = ''; draw(); requestAnimationFrame(() => { box.classList.add('on'); q.focus(); }); }
    function close() { box.classList.remove('on'); document.documentElement.classList.remove('pal-open'); setTimeout(() => { box.hidden = true; }, K.R ? 0 : 220); back && back.focus && back.focus({ preventScroll: true }); }
    btn.addEventListener('click', open);
    box.addEventListener('click', e => { if (e.target.closest('[data-x]')) return close(); const li = e.target.closest('[role=option]'); if (li) pick(+li.dataset.k); });
    ul.addEventListener('pointermove', e => { const li = e.target.closest('[role=option]'); if (li && +li.dataset.k !== sel) { sel = +li.dataset.k; mark(); } });
    q.addEventListener('input', draw);
    q.addEventListener('keydown', e => {
      if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(shown.length - 1, sel + 1); mark(); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(0, sel - 1); mark(); }
      else if (e.key === 'Enter') { e.preventDefault(); pick(sel); }
      else if (e.key === 'Tab') e.preventDefault();
    });
    addEventListener('keydown', e => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); box.hidden ? open() : close(); }
      else if (e.key === '/' && box.hidden && !/input|textarea/i.test(document.activeElement.tagName)) { e.preventDefault(); open(); }
      else if (e.key === 'Escape' && !box.hidden) { e.stopImmediatePropagation(); close(); }
    }, true);
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) btn.querySelector('kbd').textContent = 'Ctrl K';
  }

  /* ---------- spatial gallery: eight glass windows on a ring, lit like a studio ---------- */
  function spatial() {
    const sp = $('#sp'), b = $('#spb'); const N = CASES.length, STEP = 360 / N;
    sp.innerHTML = `<div class="sp-light" aria-hidden="true"></div><div class="sp-top"><p><b>Case studies in space</b><span>Drag, scroll or use the arrow keys to turn the ring. The front window opens its case.</span></p><button type="button" class="sp-x" data-x aria-label="Close spatial gallery"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
      <div class="sp-stage"><div class="sp-ring" id="spr">${CASES.map((p, i) => { const P = K.PAL[p.id] || K.PAL.ecixpress; return `<button type="button" class="win" data-i="${i}" style="--i:${i};--c0:${P[0]};--c1:${P[1]};--c2:${P[2]};--c3:${P[3]}" aria-label="${esc(p.name)}: ${esc(p.subtitle)}"><span class="v cov${COVER.has(p.id) ? ' scn' : ''}">${K.art(p.id)}</span><span class="wt"><b>${esc(p.name)}</b><span>${esc(p.subtitle)}</span></span><span class="sheen" aria-hidden="true"></span></button>`; }).join('')}</div><div class="sp-floor" aria-hidden="true"></div></div>
      <div class="sp-nav"><button type="button" data-d="-1" aria-label="Previous project"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m15 18-6-6 6-6"/></svg></button><span id="spn" aria-live="polite"></span><button type="button" data-d="1" aria-label="Next project"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m9 18 6-6-6-6"/></svg></button></div>`;
    const ring = $('#spr'), wins = [...ring.children]; let ang = 0, target = 0, raf = 0, back = null, drag = null;
    const front = () => ((Math.round(-target / STEP) % N) + N) % N;
    function layout() { const w = wins[0].offsetWidth || 300; const R = Math.round(w / 2 / Math.tan(Math.PI / N) * 1.18); sp.style.setProperty('--R', R + 'px'); }
    function paint() {
      ring.style.transform = `translateZ(calc(var(--R) * -1)) rotateY(${ang}deg)`;
      wins.forEach((w, i) => { let a = ((i * STEP + ang) % 360 + 540) % 360 - 180; const f = Math.cos(a * Math.PI / 180); w.style.setProperty('--lit', (.35 + .65 * Math.max(0, f)).toFixed(3)); w.style.setProperty('--sx', (50 - a / 1.8).toFixed(1) + '%'); w.classList.toggle('front', Math.abs(a) < STEP / 2); w.tabIndex = Math.abs(a) < STEP / 2 ? 0 : -1; });
      const p = CASES[front()]; $('#spn').textContent = `${front() + 1} / ${N} · ${p.name}`;
    }
    function loop() { ang += (target - ang) * (K.R ? 1 : .12); paint(); if (Math.abs(target - ang) > .05) raf = requestAnimationFrame(loop); else { ang = target; paint(); raf = 0; } }
    const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
    const turn = d => { target = Math.round(target / STEP - d) * STEP; kick(); };
    const goTo = i => { const cur = front(); let d = i - cur; if (d > N / 2) d -= N; if (d < -N / 2) d += N; turn(d); };
    function open() { back = document.activeElement; sp.hidden = false; document.documentElement.classList.add('sp-open'); layout(); paint(); requestAnimationFrame(() => { sp.classList.add('on'); wins[front()].focus({ preventScroll: true }); }); if (!K.R) { target -= STEP * N; ang = target + 140; kick(); } }
    function close(then) { sp.classList.remove('on'); document.documentElement.classList.remove('sp-open'); setTimeout(() => { sp.hidden = true; then ? then() : back && back.focus({ preventScroll: true }); }, K.R ? 0 : 320); }
    b.addEventListener('click', open);
    sp.addEventListener('click', e => {
      if (drag && drag.moved) return;
      if (e.target.closest('[data-x]')) return close();
      const d = e.target.closest('[data-d]'); if (d) return turn(+d.dataset.d);
      const w = e.target.closest('.win'); if (!w) return;
      if (w.classList.contains('front')) { const id = CASES[+w.dataset.i].id; close(() => openCase(id)); } else goTo(+w.dataset.i);
    });
    sp.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') { e.preventDefault(); turn(1); setTimeout(() => wins[front()].focus({ preventScroll: true }), 30); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); turn(-1); setTimeout(() => wins[front()].focus({ preventScroll: true }), 30); }
      else if (e.key === 'Escape') { e.stopPropagation(); close(); }
      else if (e.key === 'Tab') { const f = [...sp.querySelectorAll('.sp-x,.win.front,.sp-nav button')]; const i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus({ preventScroll: true }); }
    });
    sp.addEventListener('wheel', e => { e.preventDefault(); target -= (Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY) * .12; clearTimeout(sp._t); sp._t = setTimeout(() => { target = Math.round(target / STEP) * STEP; kick(); }, 160); kick(); }, { passive: false });
    sp.addEventListener('pointerdown', e => { if (e.target.closest('.sp-x,.sp-nav')) return; drag = { x: e.clientX, t: target, moved: false }; });
    addEventListener('pointermove', e => {
      if (!sp.hidden) { sp.style.setProperty('--lx', (e.clientX / innerWidth * 100).toFixed(1) + '%'); sp.style.setProperty('--ly', (e.clientY / innerHeight * 100).toFixed(1) + '%'); }
      if (!drag) return; const dx = e.clientX - drag.x; if (Math.abs(dx) > 6) drag.moved = true; target = drag.t + dx * .28; kick();
    });
    addEventListener('pointerup', () => { if (!drag) return; target = Math.round(target / STEP) * STEP; kick(); const d = drag; setTimeout(() => { if (drag === d) drag = null; }, 0); });
    addEventListener('resize', () => { if (!sp.hidden) { layout(); paint(); } });
  }

  /* ---------- case study: product storytelling (spec tiles, scroll reveals, parallax visual) ---------- */
  let caseIO = null, parallaxOn = false;
  function caseExtras() {}
  function caseExtras2(p) {
    const view = $('#case'), vis = view.querySelector('.cs-vis'), met = view.querySelector('.cs-metric'); view.style.setProperty('--a', PV.accent[p.id]);
    if (vis && !vis.querySelector('.ill')) vis.insertAdjacentHTML('beforeend', '<span class="ill">Illustration · not a screenshot</span>');
    const aw = EC.awards.find(a => a.project === p.id);
    const tiles = [
      [p.year, p.team],
      aw ? [aw.title.split(' · ')[0], aw.title.split(' · ')[1] || aw.org] : null,
      [String(p.stack.length), 'technologies · ' + p.stack.slice(0, 3).join(', ')]
    ].filter(Boolean);
    if (met) met.insertAdjacentHTML('afterend', `<div class="specs">${tiles.map((t, i) => `<div class="spec srv" style="--d:${(i * .08).toFixed(2)}s"><b>${esc(t[0])}</b><span>${esc(t[1])}</span></div>`).join('')}</div>${(p.features || []).length ? `<div class="hl srv"><h2>Highlights</h2><ul>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}`);
    view.querySelectorAll('.cs-cols h2, .cs-cols p, .cs-cols ul, .cs-cols .cs-chips').forEach((el, i) => { el.classList.add('srv'); el.style.setProperty('--d', ((i % 3) * .06).toFixed(2) + 's'); });
    if (K.R) { view.querySelectorAll('.srv').forEach(e => e.classList.add('in')); return; }
    caseIO && caseIO.disconnect();
    caseIO = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); caseIO.unobserve(e.target); } }), { threshold: .1, rootMargin: '0px 0px -5% 0px' });
    view.querySelectorAll('.srv').forEach(e => caseIO.observe(e));
    if (!parallaxOn) { parallaxOn = true; addEventListener('scroll', () => { const v = document.querySelector('#case:not([hidden]) .cs-vis'); if (!v) return; const y = clamp(scrollY / 900, 0, 1); v.style.setProperty('--py', y.toFixed(3)); }, { passive: true }); }
  }

  window.X = { init, caseExtras, caseExtras2, LIB, CAT };
})();
