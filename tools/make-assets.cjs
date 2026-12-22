// Regenerates the CV PDF, share image and icons. Needs Playwright (npm i playwright).
// Usage: node tools/make-assets.cjs [cv|images]   (no argument = everything)
const { chromium } = require('playwright');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  const rel = decodeURIComponent(q.url.split('?')[0]);
  const f = path.join(root, rel === '/' ? 'index.html' : rel);
  if (!f.startsWith(root) || !fs.existsSync(f)) { r.writeHead(404).end(); return; }
  r.writeHead(200, { 'content-type': types[path.extname(f)] || 'application/octet-stream' });
  fs.createReadStream(f).pipe(r);
});

const mark = fs.readFileSync(path.join(root, 'assets/images/true-north-mark.svg'), 'utf8');
const og = `<style>@font-face{font-family:S;src:url(/assets/fonts/sora.woff2);font-weight:100 800}@font-face{font-family:I;src:url(/assets/fonts/inter.woff2);font-weight:100 900}*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:I;color:#F3F6FC;background:url(/assets/images/stars.svg),#0A1428;padding:0 84px;display:flex;align-items:center;justify-content:space-between}
h1{font:700 88px/1.04 S;letter-spacing:-.035em}h1 b{display:block;color:#FFC247}p{font-size:30px;line-height:1.5;margin-top:26px;color:#C9D8F2}
.l{display:flex;align-items:center;gap:18px;margin-top:40px;padding-top:34px;border-top:1px solid #24396B;position:relative}.l:before{content:'';position:absolute;left:0;top:-6px;width:2px;height:11px;background:#36E6B4}.l svg{width:62px}.l b{display:block;font:700 32px/1 S;letter-spacing:-.025em}.l i{display:block;margin-top:7px;font:600 12px/1 I;letter-spacing:.44em;text-indent:.44em;color:#36E6B4}
img{width:376px;height:470px;object-fit:cover;border-radius:14px;outline:1px solid #FFC247;outline-offset:10px}</style>
<div><h1>Abu Samet<b>Ibna Haque</b></h1><p>Real Estate, Dhaka<br>Founder, True North Digital and NorthPay</p><div class="l">${mark}<span><b>TRUE NORTH</b><i>DIGITAL</i></span></div></div><img src="/assets/images/profile.jpg">`;

(async () => {
  const only = process.argv[2];
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const url = `http://127.0.0.1:${server.address().port}/`;
  const b = await chromium.launch();
  if (only !== 'images') {
    const p = await b.newPage();
    await p.route('https://**', (r) => r.abort());
    await p.goto(url);
    await p.evaluate(() => { document.title = 'Abu Samet Ibna Haque CV'; });
    await p.pdf({ path: path.join(root, 'assets/Abu-Samet-Ibna-Haque-CV.pdf'), preferCSSPageSize: true, printBackground: true, tagged: true });
  }
  if (only !== 'cv') {
    const p = await b.newPage({ viewport: { width: 1200, height: 630 } });
    await p.route('**/og', (r) => r.fulfill({ contentType: 'text/html', body: og }));
    await p.goto(`${url}og`, { waitUntil: 'networkidle' });
    await p.screenshot({ path: path.join(root, 'assets/images/og.jpg'), type: 'jpeg', quality: 86 });
    const svg = fs.readFileSync(path.join(root, 'favicon.svg'), 'utf8');
    for (const s of [180, 192, 512]) {
      await p.setViewportSize({ width: s, height: s });
      await p.setContent(`<style>body{margin:0;background:#0A1428}svg{display:block;width:100vw}</style>${svg}`);
      await p.screenshot({ path: path.join(root, `assets/images/icon-${s}.png`) });
    }
    fs.copyFileSync(path.join(root, 'assets/images/icon-512.png'), path.join(root, 'assets/images/true-north-logo.png'));
  }
  await b.close();
  server.close();
})();
