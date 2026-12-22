// Writes the current data.js content into index.html, so the page is complete
// without JavaScript. Usage: node tools/snapshot.mjs [--check]
import { readFileSync, writeFileSync } from 'node:fs';
import data from '../assets/js/data.js';
import { slots, renderSlot, hash } from '../assets/js/render.js';

const file = new URL('../index.html', import.meta.url);
const before = readFileSync(file, 'utf8');
let html = before;
for (const name of Object.keys(slots)) {
  const re = new RegExp(`(<(\\w+)[^>]*data-slot="${name}")([^>]*)>[\\s\\S]*?</\\2><!--/${name}-->`);
  if (!re.test(html)) throw new Error(`No slot "${name}" in index.html`);
  const body = renderSlot(name, data);
  html = html.replace(re, (_, open, tag, rest) => {
    const attrs = rest.replace(/ data-hash="[^"]*"/, '').replace(/ hidden/, '');
    return `${open}${attrs} data-hash="${hash(body)}"${body ? '' : ' hidden'}>${body}</${tag}><!--/${name}-->`;
  });
}
if (process.argv.includes('--check')) {
  if (html !== before) { console.error('index.html is out of date. Run: node tools/snapshot.mjs'); process.exit(1); }
  console.log('index.html matches data.js');
} else { writeFileSync(file, html); console.log('index.html updated'); }
