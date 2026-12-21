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

  /* A first engineering diagram: conceptual, based on the documented design. */
  function architecturePreview(p) {
    if (p.id !== 'notihouse') return '';
    return `<section class="architecture-panel" aria-label="Architecture overview">
      <span class="section-kicker">Technical deep dive / Concept</span><h2>How the system works.</h2>
      <p>A simplified architecture view based on the project's documented design. The NestJS API owns business rules and persistence; workflows use its restricted API. Final architecture and demo assets will be added after review.</p>
      <svg class="arch-diagram" viewBox="0 0 620 320" role="img" aria-label="React communicates with NestJS. NestJS owns PostgreSQL persistence and integrates with n8n; n8n workflows use Gemini for extraction. Human review controls final records.">
        <g class="connector"><path d="M310 70V106"/><path d="M225 147H155V209"/><path d="M395 147H465V209"/><path d="M465 267V289H310V271"/></g>
        <g><rect class="node" x="225" y="15" rx="12" width="170" height="55"/><text class="label" x="310" y="37" text-anchor="middle">React</text><text class="sub" x="310" y="54" text-anchor="middle">User · human review</text></g>
        <g><rect class="node primary" x="225" y="106" rx="12" width="170" height="82"/><text class="label" x="310" y="137" text-anchor="middle">NestJS API</text><text class="sub" x="310" y="155" text-anchor="middle">Business rules · REST</text><text class="sub" x="310" y="171" text-anchor="middle">JWT · validation</text></g>
        <g><rect class="node" x="70" y="209" rx="12" width="170" height="62"/><text class="label" x="155" y="235" text-anchor="middle">PostgreSQL</text><text class="sub" x="155" y="254" text-anchor="middle">Persistence · approved data</text></g>
        <g><rect class="node" x="380" y="209" rx="12" width="170" height="62"/><text class="label" x="465" y="235" text-anchor="middle">n8n</text><text class="sub" x="465" y="254" text-anchor="middle">Workflow orchestration</text></g>
        <g><rect class="node" x="254" y="220" rx="10" width="112" height="51"/><text class="label" x="310" y="241" text-anchor="middle">Gemini</text><text class="sub" x="310" y="257" text-anchor="middle">AI extraction</text></g>
      </svg>
      <div class="arch-notes">
        <details><summary>API &amp; persistence</summary><p>The backend owns validation, access control and database writes. Workflows do not write to the database directly.</p></details>
        <details><summary>Human-in-the-loop</summary><p>AI produces proposals; the user reviews, edits, accepts or rejects them before a final record is created.</p></details>
        <details><summary>Workflow isolation</summary><p>n8n handles periodic and AI-assisted tasks through restricted API calls.</p></details>
        <details><summary>My contribution</summary><p>${esc(p.i)}</p></details>
      </div>
    </section>`;
  }
  /* case study markup, styled by each concept */
  function caseHTML(p, o = {}) {
    const ink = o.dark ? { dark: true } : {};
    return `<div class="cs-top"><button class="cs-back" type="button" data-back><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>${o.backLabel || 'All work'}</button><span class="cs-meta">${esc(p.year)} · ${esc(p.team)}</span></div>
      <div class="cs-vis" style="--a:${PV.accent[p.id]}">${PV.svg(p.id, ink)}</div>
      ${p.badge ? `<p class="cs-badge" style="--a:${PV.accent[p.id]}">${esc(p.badge)}</p>` : ''}
      <h1 class="cs-title">${esc(p.name)}</h1><p class="cs-sub">${esc(p.subtitle)}</p>
      <div class="cs-metric"><b style="color:${PV.accent[p.id]}">${esc(p.metric.value)}</b><span>${esc(p.metric.label)}</span><em>${esc(p.metric.type)}</em></div>
      <div class="cs-cols"><div><h2>Challenge</h2><p>${esc(p.challenge)}</p><h2>Solution</h2><p>${esc(p.solution)}</p><h2>Key decisions</h2><ul class="cs-dec">${(p.decisions || []).map(d => `<li><b>${esc(d[0])}</b><span>${esc(d[1])}</span></li>`).join('')}</ul></div>
      <div><h2>Team</h2><p>${esc(p.we)}</p><h2>My part</h2><p>${esc(p.i)}</p><h2>Results</h2><p>${esc(p.results)}</p><h2>Stack</h2><div class="cs-chips">${p.stack.map(s => `<span>${esc(s)}</span>`).join('')}</div>
      ${p.note ? `<p class="cs-note">${esc(p.note)}</p>` : ''}<p class="cs-links">${(p.links || []).map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(' · ')}</p></div></div>${architecturePreview(p)}`;
  }

  /* hash router with a shared-element morph: [data-case="id"] cards contain [data-morph] (visual) and [data-morph-title] */
  function cases({ view, list, onOpen, onClose, dark, backLabel }) {
    const vt = !!document.startViewTransition && !reduce; let last = null;
    const card = id => document.querySelector(`[data-case="${id}"]`);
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
    view.addEventListener('click', e => { if (e.target.closest('[data-back]')) { history.length > 1 ? history.back() : (location.hash = ''); } });
    addEventListener('hashchange', () => go(routeId()));
    addEventListener('keydown', e => { if (e.key === 'Escape' && routeId()) history.back(); });
    if (routeId()) render(routeId());
  }

  /* simple in-view flag for CSS-driven reveals (content is visible without JS) */
  function inview(sel, cls = 'in') { const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && (e.target.classList.add(cls), io.unobserve(e.target))), { threshold: .15 }); document.querySelectorAll(sel).forEach(el => io.observe(el)); }

  async function copyEmail(btn, msg) { try { await navigator.clipboard.writeText(EC.email); } catch (_) {} const o = btn.textContent; btn.textContent = msg || 'Email copied'; setTimeout(() => btn.textContent = o, 1600); }

  window.C = { esc, home, byId, reduce, lens, avatar, caseHTML, cases, inview, copyEmail, awards: EC.awards };
})();
