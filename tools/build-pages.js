// Builds one static, indexable page per case study (work/<id>/index.html), plus sitemap.xml and robots.txt.
// Usage: node tools/build-pages.js            (run from the site folder after editing data.js)
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..'), SITE = 'https://eliza-05.github.io/';

const style = { setProperty() {} };
const sandbox = { console, matchMedia: () => ({ matches: false }), document: { getElementById: () => ({}), createElement: () => ({ style }), head: { appendChild() {} }, querySelector: () => null } };
sandbox.window = sandbox; vm.createContext(sandbox);
for (const f of ['data.js', 'visuals.js', 'covers.js', 'tools/static-case.js']) vm.runInContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), sandbox, { filename: f });
const { EC, PV, COVER, C } = sandbox;

const PAL = { geoprioriza: ['#102238', '#00A599', '#BED600', '#3DB7E4'], notihouse: ['#2A1416', '#C4223B', '#FF97A6', '#F0A860'], ecixpress: ['#2A1A0C', '#E7A93F', '#FFCC4D', '#E2725B'],
  securedeps: ['#141047', '#6B4EFF', '#3B6EFF', '#00A8C8'], logiflow: ['#080c14', '#00e5ff', '#ff6b35', '#a78bfa'], smarthome: ['#1e3a5f', '#c8a84b', '#2c5282', '#f5edd3'],
  dinno: ['#10252B', '#F46935', '#FF8456', '#2B6F7C'], powershell: ['#0F2B23', '#2F8F80', '#6EC8BD', '#AAD69D'], urbanstyle: ['#0F0E0D', '#FF5A36', '#FF7A5C', '#EFEBE4'] };
const esc = C.esc;
/* DiNNo keeps its own brand palette (petrol, orange, ivory) on its standalone page. */
const DINNO_THEME = '<style>html:root,html:root[data-theme="dark"]{--bg:#0A222A;--bg2:#0E2F38;--ink:#FAF7F1;--mut:#A9BDC0;--card:#103B46;--line:rgba(169,189,192,.17);--acc:#FF8456;--surface:#103B46;--glass:rgba(16,59,70,.72);--border:rgba(169,189,192,.2);--glow:#F46935;--iri:linear-gradient(108deg,#12505A,#F46935,#F7A43B,#1C6A6E)}html:root[data-theme="light"]{--bg:#FAF7F1;--bg2:#F2EFE8;--ink:#10252B;--mut:#56656A;--card:#fff;--line:rgba(16,59,70,.13);--acc:#B83F14;--surface:#F2EFE8;--glass:rgba(255,255,255,.78);--border:rgba(16,59,70,.16);--glow:#F46935;--iri:linear-gradient(108deg,#103B46,#F46935,#F7A43B)}</style>';
const cases = EC.projects.filter(p => p.challenge).sort((a, b) => a.order - b.order);

function page(p, i) {
  const P = PAL[p.id], next = cases[(i + 1) % cases.length];
  const art = COVER.has(p.id) ? `<div class="scene">${COVER.svg(p.id)}</div>` : `<i class="g g1"></i><i class="g g2"></i><i class="g g3"></i><div class="motif">${PV.svg(p.id, { dark: true })}</div>`;
  let body = C.caseHTML(p, {});
  body = body.replace(/<button class="cs-back"[\s\S]*?<\/button>/, `<a class="cs-back" href="../../#work"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>All work</a>`);
  body = body.replace(/<div class="cs-vis"[^>]*>[\s\S]*?<\/svg><\/div>/, `<div class="cs-vis cov${COVER.has(p.id) ? ' scn' : ''}" style="--a:${PV.accent[p.id]};--c0:${P[0]};--c1:${P[1]};--c2:${P[2]};--c3:${P[3]}" role="img" aria-label="Illustration of ${esc(p.name)}, not a screenshot">${art}<span class="ill">Illustration · not a screenshot</span></div>`);
  const aw = EC.awards.find(a => a.project === p.id);
  const tiles = [[p.year, p.team], aw ? [aw.title.split(' · ')[0], aw.title.split(' · ')[1] || aw.org] : null, [String(p.stack.length), 'technologies · ' + p.stack.slice(0, 3).join(', ')]].filter(Boolean);
  const specs = `<div class="specs">${tiles.map(t => `<div class="spec"><b>${esc(t[0])}</b><span>${esc(t[1])}</span></div>`).join('')}</div>${(p.features || []).length ? `<div class="hl"><h2>Highlights</h2><ul>${p.features.map(f => `<li>${esc(f)}</li>`).join('')}</ul></div>` : ''}`;
  if (['dinno', 'powershell', 'notihouse', 'geoprioriza', 'ecixpress', 'securedeps', 'logiflow', 'smarthome', 'urbanstyle'].includes(p.id)) body = body.replace('<p class="cs-links">', `<p class="cs-links"><a href="../../#/case/${p.id}">Interactive case study</a> · `);
  body = body.replace(/(<div class="cs-metric">[\s\S]*?<\/div>)/, `$1${specs}`);
  const title = `${p.name} · Elizabeth Correa Suárez`, url = `${SITE}work/${p.id}/`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<link rel="icon" href="../../favicon.svg" type="image/svg+xml"><meta name="description" content="${esc(p.card)}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(p.subtitle)}"><meta property="og:type" content="article"><meta property="og:url" content="${url}">
<link rel="preload" as="font" type="font/woff2" href="../../fonts/inter-tight-latin.woff2" crossorigin>
<link rel="stylesheet" href="../../fonts.css"><link rel="stylesheet" href="../../concept.css"><link rel="stylesheet" href="../../extras.css">
<style>
:root{--bg:#f4f1ec;--ink:#141518;--mut:#54565c;--card:#fffdfa;--line:rgba(20,21,24,.09);--acc:#2b62f0;--ease:cubic-bezier(.22,1,.36,1);--spring:cubic-bezier(.3,1.35,.4,1)}
body{background:var(--bg)}
.case{--a:${PV.accent[p.id]}}
.case .cs-title{font-weight:700}
.cs-vis.scn{height:auto;aspect-ratio:16/9;max-height:76vh}@media(max-width:860px){.cs-vis.scn{aspect-ratio:4/3}}
.cov{background:radial-gradient(60% 80% at 10% 10%,var(--c1),transparent 60%),radial-gradient(55% 75% at 95% 20%,var(--c2),transparent 60%),radial-gradient(70% 80% at 60% 110%,var(--c3),transparent 65%),var(--c0)!important;isolation:isolate;position:relative}
.cov .scene{position:absolute;inset:0;z-index:2}
.cov .g{position:absolute;border-radius:50%;z-index:1;background:radial-gradient(circle at 32% 28%,rgba(255,255,255,.75),rgba(255,255,255,.12) 45%,rgba(255,255,255,.02) 70%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.4)}
.cov .g1{width:38%;aspect-ratio:1;right:6%;top:8%}.cov .g2{width:16%;aspect-ratio:1;left:8%;bottom:14%}.cov .g3{width:9%;aspect-ratio:1;left:46%;top:16%}
.cov .motif{position:absolute;inset:6% 8%;z-index:2;opacity:.9}.cov .motif svg{width:100%;height:100%}
a.cs-back{text-decoration:none}
.next{display:flex;justify-content:space-between;align-items:center;gap:16px;margin-top:56px;padding:22px 24px;border-radius:24px;background:var(--card);color:var(--ink);text-decoration:none;box-shadow:inset 0 0 0 1px var(--line),0 20px 40px -32px rgba(20,30,70,.45)}
.next span{font-size:13px;color:var(--mut)}.next b{font-size:22px;letter-spacing:-.03em}
footer{max-width:1100px;margin:0 auto;padding:0 20px 40px;font-size:13px;color:var(--mut)}footer a{color:inherit;font-weight:600}
</style>
<link rel="stylesheet" href="../../obsidian.css">${p.id === 'dinno' ? DINNO_THEME : ''}
<script src="../../theme.js"></script>
</head>
<body class="standalone-case">
<button class="theme-toggle theme-fallback" data-theme-toggle aria-label="Switch to light theme" type="button"></button>
<main><article class="case" id="case">
${body}
<a class="next" href="../${next.id}/"><span>Next case study</span><b>${esc(next.name)} →</b></a>
</article></main>
<footer>Elizabeth Correa Suárez · <a href="../../">Portfolio home</a> · Project covers are original illustrations, not screenshots.</footer>
<script src="../../covers.js"></script>
</body>
</html>
`;
}

cases.forEach((p, i) => { const dir = path.join(ROOT, 'work', p.id); fs.mkdirSync(dir, { recursive: true }); fs.writeFileSync(path.join(dir, 'index.html'), page(p, i)); });
const today = new Date().toISOString().slice(0, 10);
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', ...cases.map(p => `work/${p.id}/`)].map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\n`);
console.log('built', cases.length, 'case pages');
