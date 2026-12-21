/* Regression test for the 3D project gallery (#sp).
   Checks, at desktop, tablet and phone sizes, that the card in front can be hit, clicked and dragged
   at every one of the eight positions, including the 90° and 270° turns that used to block it.
   Usage: node tools/test-gallery.js   (needs playwright or playwright-core; set CHROME_PATH to use an installed Chrome) */
const http = require('http'), fs = require('fs'), path = require('path');
let pw; try { pw = require('playwright'); } catch (_) { pw = require('playwright-core'); }
const ROOT = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.mp4': 'video/mp4', '.woff2': 'font/woff2', '.json': 'application/json' };
const server = http.createServer((req, res) => {
  let f = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html');
  fs.readFile(f, (err, buf) => { if (err) { res.writeHead(404); return res.end(); } res.writeHead(200, { 'Content-Type': TYPES[path.extname(f)] || 'application/octet-stream' }); res.end(buf); });
});

let failures = 0;
const check = (ok, msg) => { console.log((ok ? 'ok   ' : 'FAIL ') + msg); if (!ok) failures++; };

async function frontHits(p) {
  return p.evaluate(() => {
    const f = document.querySelector('#spr .win.front'), r = f.getBoundingClientRect(); let hit = 0, total = 0;
    for (let y = .1; y < 1; y += .2) for (let x = .1; x < 1; x += .2) { total++; const e = document.elementFromPoint(r.left + r.width * x, r.top + r.height * y); if (e && e.closest('.win') === f) hit++; }
    return { i: +f.dataset.i, id: f.dataset.case, hit, total };
  });
}
const center = p => p.evaluate(() => { document.documentElement.style.scrollBehavior = 'auto'; document.getElementById('spr').scrollIntoView({ block: 'center', behavior: 'instant' }); });

async function run(browser, base, label, ctxOpts, touch) {
  const ctx = await browser.newContext(ctxOpts), p = await ctx.newPage();
  await p.goto(base + '/?lang=es&theme=dark', { waitUntil: 'networkidle' });
  await center(p); await p.waitForTimeout(800);
  for (let k = 0; k < 8; k++) {
    await center(p); await p.waitForTimeout(300); // the page can shift while sections reveal; keep the gallery in view
    const h = await frontHits(p);
    check(h.hit === h.total, `${label}: card ${h.i} (${h.id}) in front receives the pointer (${h.hit}/${h.total})`);
    await p.click('#sp [data-d="1"]'); await p.waitForTimeout(900);
  }
  const before = (await frontHits(p)).i, bb = await (await p.$('#spr .win.front')).boundingBox(), x = bb.x + bb.width * .7, y = bb.y + bb.height / 2;
  if (touch) {
    const cdp = await ctx.newCDPSession(p);
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let s = 1; s <= 10; s++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - s * 15, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  } else { await p.mouse.move(x, y); await p.mouse.down(); await p.mouse.move(x - 150, y, { steps: 8 }); await p.mouse.up(); }
  await p.waitForTimeout(900);
  const after = await frontHits(p);
  check(after.i !== before, `${label}: ${touch ? 'swipe' : 'drag'} turns the gallery (${before} → ${after.i})`);
  await center(p); await p.waitForTimeout(400);
  const f = await (await p.$('#spr .win.front')).boundingBox();
  if (touch) await p.touchscreen.tap(f.x + f.width / 2, f.y + f.height / 2); else await p.mouse.click(f.x + f.width / 2, f.y + f.height / 2);
  await p.waitForTimeout(900);
  check(await p.evaluate(() => location.hash) === '#/case/' + after.id, `${label}: ${touch ? 'tap' : 'click'} on the front card opens ${after.id}`);
  await ctx.close();
}

(async () => {
  await new Promise(r => server.listen(0, '127.0.0.1', r));
  const base = 'http://127.0.0.1:' + server.address().port;
  const browser = await pw.chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  try {
    await run(browser, base, 'desktop', { viewport: { width: 1440, height: 900 } }, false);
    await run(browser, base, 'tablet', { viewport: { width: 820, height: 1180 }, hasTouch: true }, true);
    await run(browser, base, 'phone', { ...pw.devices['Pixel 7'] }, true);
  } finally { await browser.close(); server.close(); }
  console.log(failures ? `\n${failures} check(s) failed` : '\nAll gallery checks passed');
  process.exit(failures ? 1 : 0);
})();
