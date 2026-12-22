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

const og = `<style>@font-face{font-family:S;src:url(/assets/fonts/sora.woff2);font-weight:100 800}*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;overflow:hidden;font-family:S;color:#f2f5fb;background:radial-gradient(700px 500px at 88% 30%,rgb(201 162 39/.32),transparent),linear-gradient(rgb(150 180 240/.07) 1px,transparent 1px) 0 0/60px 60px,linear-gradient(90deg,rgb(150 180 240/.07) 1px,transparent 1px) 0 0/60px 60px,#0a1f44;padding:0 80px;display:flex;align-items:center;justify-content:space-between}
h1{font-size:88px;line-height:1.05;letter-spacing:-.045em}h1 b{display:block;color:#dcb543}p{font-size:29px;line-height:1.5;margin-top:26px;color:#c9d3e8}small{display:block;margin-top:34px;font-size:25px;color:#e3bf4d;font-weight:600}
img{width:376px;height:470px;object-fit:cover;border-radius:28px;border:8px solid #c9a227}</style>
<div><h1>Abu Samet<b>Ibna Haque</b></h1><p>Real Estate, Dhaka<br>Founder, True North Digital and NorthPay</p><small>abusamet.github.io</small></div><img src="/assets/images/profile.jpg">`;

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
      await p.setContent(`<style>body{margin:0;background:#0a1f44}svg{display:block;width:100vw}</style>${svg}`);
      await p.screenshot({ path: path.join(root, `assets/images/icon-${s}.png`) });
    }
  }
  await b.close();
  server.close();
})();
