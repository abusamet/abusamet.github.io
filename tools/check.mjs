// Quick checks: local files exist, in-page links resolve, no private CV fields or credentials.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
const root = new URL('../', import.meta.url);
const read = (f) => readFileSync(new URL(f, root), 'utf8');
const errors = [];
const html = read('index.html');
const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const page of ['index.html', '404.html']) {
  for (const [, u] of read(page).matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(u)) continue;
    if (u.startsWith('#')) { if (!ids.has(u.slice(1))) errors.push(`${page}: no element for ${u}`); continue; }
    const f = u.replace(/^\//, '').split('#')[0];
    if (f && !existsSync(new URL(f, root))) errors.push(`${page}: missing file ${u}`);
  }
}
const seen = new Set();
for (const m of html.matchAll(/\sid="([^"]+)"/g)) { if (seen.has(m[1])) errors.push(`Duplicate id ${m[1]}`); seen.add(m[1]); }
const text = ['index.html', 'llms.txt', ...readdirSync(new URL('assets/js/', root)).map((f) => `assets/js/${f}`)].map(read).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');
for (const re of [/date of birth/i, /\bDOB\b/, /\bNID\b/, /password/i, /demo123/i, /father'?s name/i, /marital/i, /RAJUK|REHAB/]) if (re.test(text)) errors.push(`Private or forbidden text found: ${re}`);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('Links, ids and privacy checks passed');
