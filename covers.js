/* Project covers: one illustrated scene per project, drawn from what each project does.
   Original vector art, not screenshots. COVER.svg(id, uid) returns an SVG string (800x600, slice). */
(function () {
  const f = n => +n.toFixed(1);
  function rng(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const css = `
  .cv-flow{stroke-dasharray:10 14;animation:cvf 1.6s linear infinite}@keyframes cvf{to{stroke-dashoffset:-48}}
  .cv-pulse{animation:cvp 2.6s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes cvp{50%{transform:scale(1.18);opacity:.7}}
  .cv-float{animation:cvl 6s ease-in-out infinite;transform-box:fill-box}@keyframes cvl{50%{transform:translateY(-10px)}}
  .cv-float2{animation:cvl 7.5s ease-in-out infinite reverse;transform-box:fill-box}
  .cv-move{offset-rotate:0deg;animation:cvm 8s linear infinite}@keyframes cvm{from{offset-distance:0%}to{offset-distance:100%}}
  .cv-blink{animation:cvb 2s steps(2) infinite}@keyframes cvb{50%{opacity:.25}}
  @media (prefers-reduced-motion:reduce){.cv-flow,.cv-pulse,.cv-float,.cv-float2,.cv-move,.cv-blink{animation:none!important}}`;
  if (!document.getElementById('cv-css')) { const s = document.createElement('style'); s.id = 'cv-css'; s.textContent = css; document.head.appendChild(s); }

  const glass = (u) => `<linearGradient id="${u}gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>`;
  const S = {
    /* gas pipeline across contoured terrain, segments coloured by priority, one critical works site */
    geoprioriza(u) {
      let o = `<defs>${glass(u)}<linearGradient id="${u}sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2a1048"/><stop offset=".55" stop-color="#8a2d6b"/><stop offset="1" stop-color="#ff8a3d"/></linearGradient>
        <radialGradient id="${u}sun" cx=".72" cy=".38" r=".35"><stop offset="0" stop-color="#ffd98a"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient></defs>
        <rect width="800" height="600" fill="url(#${u}sky)"/><rect width="800" height="600" fill="url(#${u}sun)"/>`;
      const hills = [['#5b1f5e', 300, .9], ['#7a2a5a', 350, .95], ['#a8394f', 400, 1], ['#d3523f', 450, 1], ['#f07a36', 505, 1]];
      hills.forEach(([c, y, op], k) => { let d = `M0 600 L0 ${y}`; for (let x = 0; x <= 800; x += 20) d += ` L${x} ${f(y - 40 * Math.sin(x / 140 + k * 1.3) - 22 * Math.sin(x / 57 + k))}`; o += `<path d="${d} L800 600Z" fill="${c}" opacity="${op}"/>`;
        let l = ''; for (let x = 0; x <= 800; x += 20) l += (x ? ' L' : 'M') + x + ' ' + f(y + 18 - 40 * Math.sin(x / 140 + k * 1.3) - 22 * Math.sin(x / 57 + k)); o += `<path d="${l}" stroke="#fff" stroke-opacity=".12" fill="none"/>`; });
      const P = []; for (let i = 0; i <= 8; i++) { const x = 30 + i * 95; P.push([x, 455 - 60 * Math.sin(i / 8 * Math.PI) + 16 * Math.sin(i * 1.9)]); }
      const pr = ['#3fd6a0', '#3fd6a0', '#ffd166', '#ff4d5a', '#ffd166', '#3fd6a0', '#ff9f43', '#3fd6a0'];
      const pd = P.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ' ' + f(p[1])).join(' ');
      o += `<path d="${pd}" stroke="#1a0c24" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity=".55"/>`;
      P.slice(0, -1).forEach((p, i) => { const q = P[i + 1]; o += `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(q[0])}" y2="${f(q[1])}" stroke="${pr[i]}" stroke-width="9" stroke-linecap="round"/>`; });
      o += `<path d="${pd}" stroke="#fff" stroke-width="2" stroke-opacity=".8" fill="none" class="cv-flow"/>`;
      P.forEach((p, i) => o += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${i === 4 ? 0 : 6}" fill="#fff" stroke="#1a0c24" stroke-width="2"/>`);
      const c = P[3], d = P[4]; const mx = (c[0] + d[0]) / 2, my = (c[1] + d[1]) / 2;
      o += `<g class="cv-pulse"><circle cx="${f(mx)}" cy="${f(my)}" r="26" fill="#ff4d5a" fill-opacity=".25"/><circle cx="${f(mx)}" cy="${f(my)}" r="14" fill="#ff4d5a"/></g>`;
      o += `<g class="cv-float" transform="translate(${f(mx - 92)} ${f(my - 170)})"><rect width="184" height="92" rx="18" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".5"/><text x="18" y="34" font-size="15" font-weight="700" fill="#fff" font-family="inherit">Priority 1</text><text x="18" y="58" font-size="12.5" fill="#fff" fill-opacity=".85" font-family="inherit">Protection works · slope</text><rect x="18" y="68" width="148" height="7" rx="3.5" fill="#fff" fill-opacity=".25"/><rect x="18" y="68" width="122" height="7" rx="3.5" fill="#ff4d5a"/></g>`;
      o += `<line x1="${f(mx)}" y1="${f(my - 78)}" x2="${f(mx)}" y2="${f(my - 18)}" stroke="#fff" stroke-opacity=".6" stroke-dasharray="3 4"/>`;
      return o;
    },
    /* a home, bills arriving, AI extracting fields, and a person approving */
    notihouse(u) {
      let o = `<defs>${glass(u)}<linearGradient id="${u}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0b3b3a"/><stop offset=".6" stop-color="#11806f"/><stop offset="1" stop-color="#c6f36b"/></linearGradient>
        <radialGradient id="${u}gw" cx=".3" cy=".3" r=".6"><stop offset="0" stop-color="#3fd6a0" stop-opacity=".6"/><stop offset="1" stop-color="#3fd6a0" stop-opacity="0"/></radialGradient></defs>
        <rect width="800" height="600" fill="url(#${u}bg)"/><rect width="800" height="600" fill="url(#${u}gw)"/>`;
      o += `<g transform="translate(70 170)"><path d="M0 150 L150 30 L300 150 V330 H0Z" fill="#0b3b3a" fill-opacity=".55" stroke="#fff" stroke-opacity=".5" stroke-width="2"/><path d="M-20 160 L150 18 L320 160" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="110" y="220" width="80" height="110" rx="8" fill="#fff" fill-opacity=".16"/><rect x="40" y="185" width="50" height="50" rx="8" fill="#c6f36b" fill-opacity=".8"/><rect x="210" y="185" width="50" height="50" rx="8" fill="#fff" fill-opacity=".25"/></g>`;
      [[360, 120, -8, '#fff'], [400, 200, 4, '#fff'], [370, 290, -3, '#fff']].forEach(([x, y, r, c], i) => {
        o += `<g class="${i % 2 ? 'cv-float2' : 'cv-float'}" transform="translate(${x} ${y}) rotate(${r})"><rect width="170" height="118" rx="14" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".55"/><rect x="16" y="16" width="38" height="12" rx="4" fill="#ff6b6b" fill-opacity=".9"/><text x="62" y="27" font-size="11" font-weight="700" fill="#fff" font-family="inherit">PDF</text><rect x="16" y="42" width="120" height="7" rx="3.5" fill="#fff" fill-opacity=".55"/><rect x="16" y="58" width="90" height="7" rx="3.5" fill="#fff" fill-opacity=".35"/><text x="16" y="98" font-size="18" font-weight="700" fill="#fff" font-family="inherit">$ ${['84.300', '120.000', '1.450.000'][i]}</text></g>`; });
      o += `<path d="M560 250 C 610 250, 600 300, 650 300" stroke="#fff" stroke-width="3" fill="none" class="cv-flow"/>`;
      o += `<g transform="translate(560 170)"><path d="M30 0 l7 18 18 7 -18 7 -7 18 -7 -18 -18 -7 18 -7z" fill="#fff" class="cv-pulse"/></g>`;
      o += `<g transform="translate(650 250)"><circle r="62" cx="40" cy="50" fill="#fff" fill-opacity=".14" stroke="#fff" stroke-opacity=".6" stroke-width="2"/><circle cx="40" cy="34" r="16" fill="none" stroke="#fff" stroke-width="4"/><path d="M12 80c6-17 16-24 28-24s22 7 28 24" fill="none" stroke="#fff" stroke-width="4"/>
        <g class="cv-pulse"><circle cx="86" cy="6" r="20" fill="#c6f36b"/><path d="m76 6 7 7 13-14" fill="none" stroke="#0b3b3a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g></g>`;
      o += `<g transform="translate(40 36)"><rect width="250" height="54" rx="27" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".5"/><circle cx="28" cy="27" r="8" fill="#ffd166" class="cv-blink"/><text x="46" y="33" font-size="15" font-weight="700" fill="#fff" font-family="inherit">Due in 3 days · Rent</text></g>`;
      return o;
    },
    /* a campus order ticket at the centre of an event bus with eight services */
    ecixpress(u) {
      let o = `<defs>${glass(u)}<radialGradient id="${u}bg" cx=".5" cy=".45" r=".8"><stop offset="0" stop-color="#4f7bff"/><stop offset=".55" stop-color="#2a1d7a"/><stop offset="1" stop-color="#0e0f3a"/></radialGradient>
        <linearGradient id="${u}bus" x1="0" x2="1"><stop offset="0" stop-color="#5ee0ff"/><stop offset="1" stop-color="#c39bff"/></linearGradient></defs>
        <rect width="800" height="600" fill="url(#${u}bg)"/>`;
      const cx = 400, cy = 300, rx = 300, ry = 190;
      o += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="url(#${u}bus)" stroke-width="6" opacity=".9"/><ellipse id="${u}orb" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="#fff" stroke-width="2" class="cv-flow"/>`;
      const names = ['Gateway', 'Identity', 'Catalog', 'Orders', 'Payments', 'Fulfillment', 'Notify', 'Wallet'];
      const ell = `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0`;
      names.forEach((n, i) => { const a = i / 8 * Math.PI * 2 - Math.PI / 2, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
        o += `<line x1="${f(x)}" y1="${f(y)}" x2="${cx}" y2="${cy}" stroke="#fff" stroke-opacity=".14"/><g transform="translate(${f(x - 52)} ${f(y - 22)})"><rect width="104" height="44" rx="14" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".55"/><text x="52" y="28" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="inherit">${n}</text></g>`; });
      ['#5ee0ff', '#ffd166', '#ff6fb5'].forEach((c, k) => o += `<circle r="8" fill="${c}" class="cv-move" style="offset-path:path('${ell}');animation-delay:${-k * 2.7}s"/>`);
      o += `<g class="cv-float" transform="translate(320 205)"><rect width="160" height="190" rx="20" fill="#fff"/><text x="20" y="40" font-size="14" font-weight="800" fill="#2a1d7a" font-family="inherit">ORDER #0427</text><rect x="20" y="56" width="120" height="8" rx="4" fill="#2a1d7a" fill-opacity=".15"/><rect x="20" y="72" width="90" height="8" rx="4" fill="#2a1d7a" fill-opacity=".15"/>
        <g transform="translate(20 96)">${Array.from({ length: 25 }, (_, i) => (i * 7 + 3) % 5 < 3 ? `<rect x="${(i % 5) * 12}" y="${Math.floor(i / 5) * 12}" width="10" height="10" fill="#2a1d7a"/>` : '').join('')}</g><rect x="88" y="104" width="52" height="40" rx="10" fill="#3fd6a0"/><path d="m100 124 8 8 16-16" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><text x="20" y="176" font-size="13" font-weight="700" fill="#2a1d7a" font-family="inherit">Paid · Ready 12:40</text></g>`;
      return o;
    },
    /* dependency graph flowing through a CI/CD pipeline: one vulnerable package blocked, auto-fixed and passed */
    securedeps(u) {
      let o = `<defs>${glass(u)}<linearGradient id="${u}bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a0814"/><stop offset=".55" stop-color="#8f1d3a"/><stop offset="1" stop-color="#ff9f43"/></linearGradient>
        <radialGradient id="${u}sh" cx=".5" cy=".45" r=".5"><stop offset="0" stop-color="#ff6fb5" stop-opacity=".55"/><stop offset="1" stop-color="#ff6fb5" stop-opacity="0"/></radialGradient></defs>
        <rect width="800" height="600" fill="url(#${u}bg)"/><circle cx="400" cy="270" r="260" fill="url(#${u}sh)"/>`;
      const r = rng(5); const N = []; for (let i = 0; i < 16; i++) N.push([50 + r() * 200, 80 + r() * 420]);
      N.forEach((p, i) => { if (i) o += `<line x1="${f(p[0])}" y1="${f(p[1])}" x2="${f(N[Math.floor(r() * i)][0])}" y2="${f(N[Math.floor(r() * i)][1])}" stroke="#fff" stroke-opacity=".2"/>`; });
      N.forEach((p, i) => o += `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${i === 7 ? 10 : 5}" fill="${i === 7 ? '#ff4d5a' : '#fff'}" fill-opacity="${i === 7 ? 1 : .7}" ${i === 7 ? 'class="cv-pulse"' : ''}/>`);
      const st = ['Build', 'SCA', 'Secrets', 'SAST', 'Deploy'];
      st.forEach((s, i) => { const x = 290 + i * 96, bad = i === 1; o += `<g transform="translate(${x} 250)"><rect width="80" height="80" rx="20" fill="${bad ? '#ff4d5a' : 'url(#' + u + 'gl)'}" stroke="#fff" stroke-opacity=".6"/><text x="40" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="#fff" font-family="inherit">${s}</text>${i < 4 ? `<line x1="80" y1="40" x2="96" y2="40" stroke="#fff" stroke-width="3"/>` : ''}</g>`; });
      o += `<g transform="translate(386 262)"><path d="M44 6 18 16v20c0 16 11 28 26 32 15-4 26-16 26-32V16z" fill="#fff"/><path d="m32 38 9 9 16-17" fill="none" stroke="#ff4d5a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      ['#fff', '#fff', '#fff'].forEach((c, k) => o += `<g transform="translate(${290 + 96 * (k + 2)} 250)"><circle cx="64" cy="16" r="10" fill="#3fd6a0"/><path d="m59 16 4 4 7-7" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>`);
      o += `<path d="M330 250 C 330 150, 520 150, 520 240" stroke="#fff" stroke-width="3" fill="none" class="cv-flow"/>`;
      o += `<g class="cv-float" transform="translate(340 110)"><rect width="200" height="58" rx="18" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".6"/><text x="18" y="25" font-size="12" font-weight="700" fill="#ffd1dc" font-family="inherit">CVE blocked → fix PR</text><text x="18" y="45" font-size="14" font-weight="700" fill="#fff" font-family="inherit">bump to patched version</text></g>`;
      o += `<g transform="translate(570 36)"><rect width="190" height="54" rx="27" fill="#3fd6a0"/><text x="95" y="33" text-anchor="middle" font-size="15" font-weight="800" fill="#0b3b2a" font-family="inherit">Pipeline passing</text></g>`;
      return o;
    },
    /* a city grid at night with optimised routes, moving vehicles and depots */
    logiflow(u) {
      let o = `<defs>${glass(u)}<linearGradient id="${u}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03131f"/><stop offset="1" stop-color="#0a3550"/></linearGradient>
        <radialGradient id="${u}gw" cx=".7" cy=".3" r=".6"><stop offset="0" stop-color="#12c4e8" stop-opacity=".45"/><stop offset="1" stop-color="#12c4e8" stop-opacity="0"/></radialGradient></defs>
        <rect width="800" height="600" fill="url(#${u}bg)"/><rect width="800" height="600" fill="url(#${u}gw)"/>`;
      o += `<g transform="translate(400 330) skewX(-22) scale(1 .62)">`;
      for (let i = -6; i <= 6; i++) { o += `<line x1="${i * 80}" y1="-420" x2="${i * 80}" y2="420" stroke="#5ee0ff" stroke-opacity=".16" stroke-width="${i % 3 ? 1.5 : 4}"/><line x1="-560" y1="${i * 70}" x2="560" y2="${i * 70}" stroke="#5ee0ff" stroke-opacity=".16" stroke-width="${i % 3 ? 1.5 : 4}"/>`; }
      const r = rng(9); for (let i = 0; i < 40; i++) { const x = Math.floor(r() * 12 - 6) * 80 + 12, y = Math.floor(r() * 12 - 6) * 70 + 10; o += `<rect x="${x}" y="${y}" width="56" height="50" rx="6" fill="#5ee0ff" fill-opacity="${.04 + r() * .12}"/>`; }
      const routes = [['M-400 -210 H-160 V-70 H80 V140 H320', '#12c4e8'], ['M-320 280 H-80 V70 H160 V-140 H400', '#ff6b35'], ['M-480 0 H-240 V210 H240 V350', '#7cf2c9']];
      routes.forEach(([d, c], k) => { o += `<path d="${d}" stroke="${c}" stroke-width="10" fill="none" stroke-linejoin="round" opacity=".35"/><path d="${d}" stroke="${c}" stroke-width="4" fill="none" stroke-linejoin="round" class="cv-flow"/><rect width="26" height="18" rx="5" x="-13" y="-9" fill="#fff" stroke="${c}" stroke-width="3" class="cv-move" style="offset-path:path('${d}');animation-duration:${7 + k * 2}s"/>`; });
      [[-400, -210], [-320, 280], [-480, 0]].forEach(([x, y]) => o += `<circle cx="${x}" cy="${y}" r="16" fill="#ff6b35" stroke="#fff" stroke-width="3"/>`);
      o += `</g>`;
      o += `<g class="cv-float" transform="translate(520 70)"><rect width="230" height="74" rx="20" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".5"/><text x="20" y="30" font-size="12.5" font-weight="700" fill="#bff6ff" font-family="inherit">Route re-planned</text><text x="20" y="56" font-size="17" font-weight="800" fill="#fff" font-family="inherit">3 vehicles · live</text><circle cx="205" cy="24" r="6" fill="#7cf2c9" class="cv-blink"/></g>`;
      return o;
    },
    /* a skyline whose buildings carry estimated prices, with the fitted value curve */
    smarthome(u) {
      let o = `<defs>${glass(u)}<linearGradient id="${u}bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1a3f"/><stop offset=".55" stop-color="#c2564f"/><stop offset="1" stop-color="#f5c04a"/></linearGradient>
        <linearGradient id="${u}bd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1f3f"/><stop offset="1" stop-color="#1c0f22"/></linearGradient></defs>
        <rect width="800" height="600" fill="url(#${u}bg)"/><circle cx="600" cy="170" r="70" fill="#ffe6a8" opacity=".85"/>`;
      o += `<path d="M0 470 C 160 430, 260 470, 380 440 S 640 410, 800 450 V600 H0Z" fill="#5a2a4a" opacity=".6"/>`;
      const B = [[40, 300, 70], [120, 230, 60], [190, 330, 80], [280, 190, 70], [360, 270, 60], [430, 150, 80], [520, 250, 70], [600, 320, 60], [670, 210, 80]];
      const r = rng(4); B.forEach(([x, h, w]) => { const y = 560 - h; o += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="url(#${u}bd)"/>`; for (let yy = y + 16; yy < 545; yy += 22) for (let xx = x + 10; xx < x + w - 12; xx += 16) if (r() > .45) o += `<rect x="${xx}" y="${yy}" width="8" height="10" rx="1.5" fill="#ffd98a" fill-opacity="${.4 + r() * .6}"/>`; });
      o += `<path d="M30 520 C 200 470, 380 330, 760 120" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M30 520 C 200 470, 380 330, 760 120" stroke="#ffd166" stroke-width="2" fill="none" class="cv-flow"/>`;
      for (let i = 0; i < 26; i++) { const t = i / 26, x = 30 + t * 730, y = 520 - Math.pow(t, 1.6) * 400 + (r() - .5) * 60; o += `<circle cx="${f(x)}" cy="${f(y)}" r="4.5" fill="#fff" fill-opacity=".8"/>`; }
      [[300, 270, '$ 420M'], [450, 205, '$ 690M']].forEach(([x, y, t], k) => o += `<g class="${k ? 'cv-float2' : 'cv-float'}" transform="translate(${x} ${y})"><rect width="130" height="48" rx="16" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".6"/><text x="65" y="31" text-anchor="middle" font-size="17" font-weight="800" fill="#fff" font-family="inherit">${t}</text></g>`);
      o += `<g transform="translate(40 40)"><rect width="140" height="54" rx="18" fill="url(#${u}gl)" stroke="#fff" stroke-opacity=".6"/><text x="70" y="35" text-anchor="middle" font-size="20" font-weight="800" fill="#fff" font-family="inherit">Sale · Rent</text></g>`;
      return o;
    }
  };
  let n = 0;
  window.COVER = { has: id => !!S[id], svg(id) { const u = 'c' + (n++) + id.slice(0, 3); return `<svg class="cvr" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="width:100%;height:100%;display:block">${S[id](u)}</svg>`; } };
})();
