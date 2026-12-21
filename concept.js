/* Shared helpers for the Stage C concepts. Needs data.js (EC), visuals.js (PV) and lab.js (LG). */
(function () {
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const home = EC.projects.filter(p => p.home).sort((a, b) => a.order - b.order);
  const byId = Object.fromEntries(EC.projects.map(p => [p.id, p]));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* keeps an SVG displacement map sized to an element (refraction is Chromium-only; others keep blur) */
  function lens(el, feImageId, { radius, bevel = 18 } = {}) {
    const run = () => { const r = el.getBoundingClientRect(); if (r.width < 4) return; LG.setMap(feImageId, r.width, r.height, radius != null ? radius : Math.min(r.height / 2, parseFloat(getComputedStyle(el).borderRadius) || r.height / 2), bevel); };
    let t; new ResizeObserver(() => { clearTimeout(t); t = setTimeout(run, 60); }).observe(el); run();
  }

  /* lazy avatar: loads three.js + avatar.js only when the slot is near the viewport; keeps a fallback otherwise */
  function avatar(slot, opts = {}) {
    const canvas = slot.querySelector('canvas');
    let ok = false; try { ok = !!document.createElement('canvas').getContext('webgl2'); } catch (_) {}
    if (!ok) { slot.classList.add('no3d'); return Promise.resolve(null); }
    return new Promise(res => {
      const io = new IntersectionObserver(async ([e]) => {
        if (!e.isIntersecting) return; io.disconnect();
        try { const m = await import('./avatar.js'); const a = m.createAvatar(canvas, opts); slot.classList.add('ready'); res(a); }
        catch (err) { console.warn('avatar fallback', err); slot.classList.add('no3d'); res(null); }
      }, { rootMargin: '200px' });
      io.observe(slot);
    });
  }

  /* case study markup, styled by each concept */
  function caseHTML(p,o={}){
 const es=window.AURORA_ES,L=(a,b)=>es?a:b,ink=o.dark?{dark:true}:{},sections=[['problem',L('El reto','Challenge')],['demo',L('Demo','Demo')],['engineering',L('Ingeniería','Engineering')],['contribution',L('Mi aporte','My contribution')],['outcome',L('Resultados','Outcomes')]];
 const card=(n,t,d)=>`<article class="case-card story-motion"><span class="n">${n}</span><h3>${esc(t)}</h3><p>${esc(d||'')}</p></article>`;
 const features=p.features||[],decisions=p.decisions||[];
 return `<div class="cs-top"><button class="cs-back" type="button" data-back>‹ ${L('Volver a proyectos','Back to projects')}</button><span class="cs-meta">${esc(p.year)} · ${esc(p.team)}</span></div>
 <div class="cs-vis" style="--a:${PV.accent[p.id]}">${PV.svg(p.id,ink)}</div>${p.badge?`<p class="cs-badge" style="--a:${PV.accent[p.id]}">${esc(p.badge)}</p>`:''}
 <h1 class="cs-title">${esc(p.name)}</h1><p class="cs-sub">${esc(p.subtitle)}</p><div class="cs-metric"><b style="color:${PV.accent[p.id]}">${esc(p.metric.value)}</b><span>${esc(p.metric.label)}</span><em>${esc(p.metric.type)}</em></div>
 <nav class="case-toc" aria-label="${L('Capítulos del proyecto','Project chapters')}"><button type="button" class="case-nav-back" data-back aria-label="${L('Volver a proyectos','Back to projects')}">‹ <span>${L('Proyectos','Projects')}</span></button><div class="case-nav-tabs">${sections.map(([id,t],i)=>`<button type="button" data-chapter="${id}" aria-current="${i===0}">${t}</button>`).join('')}</div><div class="case-prefs"><button type="button" data-case-lang aria-label="${es?'English version':'Versión en español'}">${es?'EN':'ES'}</button><button type="button" data-case-theme aria-label="${L('Cambiar tema','Switch theme')}">${document.documentElement.dataset.theme==='dark'?'☀':'☾'}</button></div></nav>
 <section class="case-chapter" id="case-problem"><div class="kicker story-motion">01 / ${L('Contexto y reto','Context & challenge')}</div><h2 class="story-motion">${L('El problema, primero.','The problem, first.')}</h2><p class="story-motion">${esc(p.card)}</p><div class="case-duo">${card('01',L('Situación','Situation'),p.challenge)}${card('02',L('Solución','Solution'),p.solution)}</div></section>
 <section class="case-chapter" id="case-demo"><div class="kicker story-motion">02 / ${L('Experiencia del producto','Product experience')}</div><h2 class="story-motion">${L('De la teoría a la práctica.','From theory to practice.')}</h2><p class="story-motion">${L('Recorre la solución paso a paso, desde la primera interacción hasta el resultado.','Explore the solution step by step, from the first interaction to the outcome.')}</p><div class="demo-mount"></div><div class="demo-full story-motion"><strong>${L('Demo completa','Full demo')}</strong><p>${L('Video del proyecto pendiente de incorporar.','Project video pending.')}</p></div></section>
 <section class="case-chapter" id="case-engineering"><div class="kicker story-motion">03 / ${L('Ingeniería y arquitectura','Engineering & architecture')}</div><h2 class="story-motion">${L('Cómo está construido.','How it is built.')}</h2><div class="case-arc-mount"></div><h3 class="story-motion">${L('Tecnologías','Technology stack')}</h3><div class="tech-cloud story-motion">${p.stack.map(t=>`<span>${esc(t)}</span>`).join('')}</div>
 ${features.length?`<div class="feature-ctrl"><h3>${L('Explora las funcionalidades','Explore the features')}</h3><div><button data-slide="-1" aria-label="${L('Anterior','Previous')}">‹</button><button data-slide="1" aria-label="${L('Siguiente','Next')}">›</button></div></div><div class="feature-track">${features.map((f,i)=>card(String(i+1).padStart(2,'0'),f,L('Funcionalidad del proyecto','Project feature'))).join('')}</div>`:''}
 <h3 class="story-motion">${L('Decisiones técnicas','Technical decisions')}</h3>${decisions.length?decisions.map(([d,x],i)=>`<details class="decision-card story-motion"><summary>${esc(d)}</summary><p>${esc(x)}</p></details>`).join(''):`<p>${L('Decisiones adicionales pendientes de documentar.','Additional decisions to be documented.')}</p>`}</section>
 <section class="case-chapter" id="case-contribution"><div class="kicker story-motion">04 / ${L('Trabajo y responsabilidad','Work & ownership')}</div><h2 class="story-motion">${L('Lo que aporté.','What I contributed.')}</h2><div class="case-duo">${p.we?card('01',L('Trabajo en equipo','Team contribution'),p.we):card('01',L('Modalidad','Project type'),p.team)}${card('02',L('Mi aporte individual','My individual contribution'),p.i)}</div></section>
 <section class="case-chapter" id="case-outcome"><div class="kicker story-motion">05 / ${L('Validación e impacto','Validation & impact')}</div><h2 class="story-motion">${L('Resultados que cuentan.','Results that matter.')}</h2><div class="case-results story-motion">${p.badge?`<span class="n">${esc(p.badge)}</span>`:''}<span class="big">${esc(p.metric.value)}</span><p>${esc(p.metric.label)} · ${esc(p.metric.type)}</p><p>${esc(p.results)}</p></div>${p.note?`<p class="cs-note">${esc(p.note)}</p>`:''}<div class="case-links">${(p.links||[]).map(l=>`<a href="${esc(l.url)}" target="_blank" rel="noopener noreferrer">${esc(l.label)} ↗</a>`).join('')}</div><button class="btn s" data-back>${L('Volver a la galería','Back to gallery')} ←</button></section>`;
}


  /* hash router with a shared-element morph: [data-case="id"] cards contain [data-morph] (visual) and [data-morph-title] */
  function cases({ view, list, onOpen, onClose, dark, backLabel }) {
    const vt = !!document.startViewTransition && !reduce; let last = null;
    const card = id => [...document.querySelectorAll(`[data-case="${id}"]`)].find(el=>el.getClientRects().length)||null;
    const tag = (root, on) => { if (!root) return; const v = root.querySelector('[data-morph],.cs-vis'), t = root.querySelector('[data-morph-title],.cs-title'); if (v) v.style.viewTransitionName = on ? 'cs-vis' : ''; if (t) t.style.viewTransitionName = on ? 'cs-title' : ''; };
    function render(id) {
      const p = id && byId[id];
      if (p) { view.innerHTML = caseHTML(p, { dark, backLabel }); document.documentElement.classList.add('case-open'); view.hidden = false; last = id; document.title = p.name + ' · Elizabeth Correa Suárez'; onOpen && onOpen(p); }
      else { view.hidden = true; view.innerHTML = ''; document.documentElement.classList.remove('case-open'); document.title = document.body.dataset.title || document.title; onClose && onClose(); }
    }
    const routeId = () => (location.hash.match(/^#\/case\/([\w-]+)/) || [])[1] || null;
    let scrollMem = 0;
    function go(id) {
      const opening = !!id; if (opening) scrollMem = scrollY;
      const doit = () => { render(id); if (opening) scrollTo(0, 0); else scrollTo(0, scrollMem); };
      if (vt) {
        const from = opening ? card(id) : view; tag(from, true);
        const t = document.startViewTransition(() => { tag(from, false); doit(); tag(opening ? view : card(last), true); });
        t.finished.finally(() => { tag(view, false); document.querySelectorAll('[data-case]').forEach(c => tag(c, false)); });
      } else doit();
      setTimeout(() => { const f = opening ? view.querySelector('[data-back]') : card(last); f && f.focus({ preventScroll: true }); }, vt ? 650 : 30);
    }
    view.addEventListener('click', e => { if (e.target.closest('[data-back]')) { location.hash = '#work'; } });
    addEventListener('hashchange', () => go(routeId()));
    addEventListener('keydown', e => { if (e.key === 'Escape' && routeId()) history.back(); });
    if (routeId()) render(routeId());
  }

  /* simple in-view flag for CSS-driven reveals (content is visible without JS) */
  function inview(sel, cls = 'in') { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add(cls), io.unobserve(e.target))), { threshold: .15 }); document.querySelectorAll(sel).forEach(el => io.observe(el)); }

  /* Copies the email; resolves true only when the browser confirms the copy. */
  async function copyText(text) {
    try { if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; } } catch (_) {}
    try { const t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0;pointer-events:none'; document.body.appendChild(t); t.select(); const ok = document.execCommand('copy'); t.remove(); return ok; } catch (_) { return false; }
  }
  async function copyEmail(btn, msg) { if (!(await copyText(EC.email))) { location.href = 'mailto:' + EC.email; return false; } const o = btn.textContent; btn.textContent = msg || 'Email copied'; setTimeout(() => btn.textContent = o, 1600); return true; }

  window.C = { esc, home, byId, reduce, lens, avatar, caseHTML, cases, inview, copyEmail, copyText, awards: EC.awards };
})();
