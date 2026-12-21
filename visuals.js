/* Project graphic languages. Abstract SVG, no screenshots, no maps.
   PV.svg(id, {dark}) returns an SVG string 400x300; PV.accent[id] is the project colour. */
(function () {
  const A = { geoprioriza: '#00A599', notihouse: '#C4223B', ecixpress: '#E7A93F', securedeps: '#6B4EFF', logiflow: '#0FB5D1', smarthome: '#C8A84B', dinno: '#F46935', powershell: '#2F8F80', urbanstyle: '#FF5A36' };
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const f = n => +n.toFixed(1);
  const gen = {
    /* topographic contours + a corridor of prioritised segments */
    geoprioriza(c, ink) {
      let o = ''; for (let k = 0; k < 9; k++) { let d = ''; for (let x = -10; x <= 410; x += 10) { const y = 40 + k * 28 + 18 * Math.sin(x / 70 + k * .7) + 10 * Math.sin(x / 31 + k); d += (x < 0 ? 'M' : 'L') + x + ' ' + f(y); } o += `<path d="${d}" stroke="${ink}" stroke-opacity="${.10 + k * .015}" fill="none"/>`; }
      const pts = []; for (let i = 0; i <= 10; i++) pts.push([30 + i * 34, 220 - 120 * Math.sin(i / 10 * Math.PI * .9) + 14 * Math.sin(i * 1.7)]);
      const pr = [.3, .5, .95, .8, .4, .2, .7, 1, .6, .35];
      pts.slice(0, -1).forEach((p, i) => { const q = pts[i + 1]; o += `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${c}" stroke-opacity="${.25 + pr[i] * .75}" stroke-width="${3 + pr[i] * 7}" stroke-linecap="round" class="pv-seg" style="animation-delay:${i * .08}s"/>`; });
      pts.forEach((p, i) => o += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${i === 7 ? 7 : 3}" fill="${i === 7 ? c : ink}" ${i === 7 ? 'class="pv-pulse"' : 'fill-opacity=".6"'}/>`);
      return o;
    },
    /* documents flowing into a human review node */
    notihouse(c, ink) {
      let o = ''; for (let i = 0; i < 5; i++) { const x = 34 + i * 12, y = 70 + i * 22; o += `<rect x="${x}" y="${y}" width="120" height="80" rx="10" fill="${ink}" fill-opacity="${.04 + i * .02}" stroke="${ink}" stroke-opacity=".22"/><line x1="${x + 14}" y1="${y + 22}" x2="${x + 80}" y2="${y + 22}" stroke="${ink}" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/><line x1="${x + 14}" y1="${y + 38}" x2="${x + 62}" y2="${y + 38}" stroke="${ink}" stroke-opacity=".2" stroke-width="3" stroke-linecap="round"/>`; }
      o += `<path d="M190 160 C 230 160, 240 150, 270 150" stroke="${c}" stroke-width="2" fill="none" stroke-dasharray="4 6" class="pv-flow"/>`;
      o += `<circle cx="310" cy="150" r="40" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2"/><circle cx="310" cy="138" r="11" fill="none" stroke="${c}" stroke-width="2.5"/><path d="M290 172c4-11 12-16 20-16s16 5 20 16" fill="none" stroke="${c}" stroke-width="2.5"/>`;
      o += `<g class="pv-pulse"><circle cx="340" cy="118" r="13" fill="${c}"/><path d="m334 118 4 4 8-8" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`;
      return o;
    },
    /* eight services around an event bus */
    ecixpress(c, ink) {
      let o = `<ellipse cx="200" cy="150" rx="150" ry="96" fill="none" stroke="${ink}" stroke-opacity=".14"/><rect x="120" y="136" width="160" height="28" rx="14" fill="${c}" fill-opacity=".16" stroke="${c}"/>`;
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2 - Math.PI / 2, x = 200 + 150 * Math.cos(a), y = 150 + 96 * Math.sin(a); o += `<line x1="${f(x)}" y1="${f(y)}" x2="200" y2="150" stroke="${ink}" stroke-opacity=".15"/><rect x="${f(x - 22)}" y="${f(y - 16)}" width="44" height="32" rx="9" fill="${ink}" fill-opacity=".06" stroke="${ink}" stroke-opacity=".35"/>`; o += `<circle r="3.5" fill="${c}" class="pv-msg" style="offset-path:path('M${f(x)} ${f(y)} L200 150');animation-delay:${i * .35}s"/>`; }
      return o;
    },
    /* pipeline stages with a gate that blocks and a fix that passes */
    securedeps(c, ink) {
      let o = ''; const st = 5; for (let i = 0; i < st; i++) { const x = 40 + i * 70; o += `<rect x="${x}" y="122" width="52" height="56" rx="12" fill="${i === 2 ? c : ink}" fill-opacity="${i === 2 ? .14 : .05}" stroke="${i === 2 ? c : ink}" stroke-opacity="${i === 2 ? 1 : .3}"/>`; if (i < st - 1) o += `<line x1="${x + 52}" y1="150" x2="${x + 70}" y2="150" stroke="${ink}" stroke-opacity=".3"/>`; }
      o += `<path d="M206 136l12 5v9c0 8-5 13-12 16-7-3-12-8-12-16v-9z" fill="none" stroke="${c}" stroke-width="2"/>`;
      o += `<path d="M66 122 C 66 70, 206 70, 206 118" stroke="${c}" stroke-opacity=".6" fill="none" stroke-dasharray="3 5" class="pv-flow"/><text x="136" y="64" font-size="11" fill="${c}" text-anchor="middle" font-family="inherit">auto-fix PR</text>`;
      return o;
    },
    /* routes between depots with moving vehicles */
    logiflow(c, ink) {
      const r = rng(7); const P = []; for (let i = 0; i < 12; i++) P.push([40 + r() * 320, 40 + r() * 220]);
      let o = ''; const route = [0, 3, 7, 2, 9, 5, 0]; const r2 = [1, 6, 11, 4, 8, 10, 1];
      [route, r2].forEach((R, k) => { const d = R.map((i, j) => (j ? 'L' : 'M') + f(P[i][0]) + ' ' + f(P[i][1])).join(''); o += `<path d="${d}" stroke="${k ? ink : c}" stroke-opacity="${k ? .3 : .9}" stroke-width="${k ? 1.5 : 2.5}" fill="none" stroke-linejoin="round"/><circle r="5" fill="${k ? ink : c}" class="pv-msg" style="offset-path:path('${d}');animation-duration:${k ? 9 : 7}s"/>`; });
      P.forEach((p, i) => o += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${i === 0 || i === 1 ? 7 : 3.5}" fill="${i < 2 ? c : ink}" fill-opacity="${i < 2 ? 1 : .5}"/>`);
      return o;
    },
    /* scatter of predicted vs actual with a fitted line forming a roof */
    smarthome(c, ink) {
      const r = rng(11); let o = `<line x1="50" y1="250" x2="360" y2="250" stroke="${ink}" stroke-opacity=".25"/><line x1="50" y1="250" x2="50" y2="40" stroke="${ink}" stroke-opacity=".25"/>`;
      for (let i = 0; i < 70; i++) { const x = 60 + r() * 290, y = 250 - (x - 50) * .62 + (r() - .5) * 34; o += `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="${ink}" fill-opacity=".45"/>`; }
      o += `<line x1="55" y1="247" x2="355" y2="61" stroke="${c}" stroke-width="2.5"/><path d="M250 150 300 112 350 150 V200 H250Z" fill="${c}" fill-opacity=".12" stroke="${c}" stroke-width="2" stroke-linejoin="round"/><text x="300" y="186" text-anchor="middle" font-size="13" font-weight="600" fill="${c}" font-family="inherit">R² 0.96</text>`;
      return o;
    },
    dinno(c, ink) {
      let o = ''; const occ = [1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0, 1]; for (let i = 0; i < 12; i++) { const x = 70 + (i % 4) * 80, y = 70 + Math.floor(i / 4) * 80; const free = !occ[i]; o += `<circle cx="${x}" cy="${y}" r="22" fill="${free ? c : ink}" fill-opacity="${free ? .16 : .06}" stroke="${free ? c : ink}" stroke-opacity="${free ? 1 : .3}" ${free && i === 4 ? 'class="pv-pulse"' : ''}/>`; for (let s = 0; s < 4; s++) { const a = s * Math.PI / 2 + Math.PI / 4; o += `<circle cx="${f(x + 32 * Math.cos(a))}" cy="${f(y + 32 * Math.sin(a))}" r="5" fill="${ink}" fill-opacity="${free ? .15 : .45}"/>`; } }
      return o;
    },
    powershell(c, ink) {
      let o = `<rect x="40" y="46" width="320" height="208" rx="14" fill="${ink}" fill-opacity=".05" stroke="${ink}" stroke-opacity=".25"/>`; const w = [180, 230, 120, 260, 150, 210, 90, 240]; w.forEach((l, i) => { const hi = i === 3; o += `<rect x="62" y="${72 + i * 22}" width="${l}" height="8" rx="4" fill="${hi ? c : ink}" fill-opacity="${hi ? .9 : .22}"/>`; if (hi) o += `<rect x="54" y="${64 + i * 22}" width="${l + 16}" height="24" rx="7" fill="none" stroke="${c}" class="pv-pulse"/>`; });
      return o;
    },
    urbanstyle(c, ink) { const r = rng(3); let o = ''; for (let i = 0; i < 20; i++) { const x = 50 + (i % 5) * 62, y = 40 + Math.floor(i / 5) * 58; o += `<rect x="${x}" y="${y}" width="52" height="48" rx="8" fill="${r() > .6 ? c : ink}" fill-opacity="${.08 + r() * .3}"/>`; } return o; }
  };
  const css = `.pv-seg{stroke-dasharray:60;stroke-dashoffset:60;animation:pvd 1s ease forwards}@keyframes pvd{to{stroke-dashoffset:0}}.pv-pulse{animation:pvp 2.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes pvp{50%{opacity:.55;transform:scale(1.12)}}.pv-flow{animation:pvf 1.2s linear infinite}@keyframes pvf{to{stroke-dashoffset:-20}}.pv-msg{offset-distance:0;animation:pvm 2.8s cubic-bezier(.5,0,.5,1) infinite}@keyframes pvm{to{offset-distance:100%}}@media (prefers-reduced-motion:reduce){.pv-seg,.pv-pulse,.pv-flow,.pv-msg{animation:none!important;stroke-dashoffset:0}}`;
  if (!document.getElementById('pv-css')) { const s = document.createElement('style'); s.id = 'pv-css'; s.textContent = css; document.head.appendChild(s); }
  window.PV = { accent: A, svg(id, o = {}) { const ink = o.dark ? '#ffffff' : '#111318'; return `<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="width:100%;height:100%">${(gen[id] || gen.urbanstyle)(A[id] || '#888', ink)}</svg>`; } };
})();
