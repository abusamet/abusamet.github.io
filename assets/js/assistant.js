/* Quick answers panel: rule-based matching over faq.js. No AI service, nothing leaves the browser. */
import data from './data.js';
import { icon, esc, waLink } from './render.js';
import { faq, answer } from './faq.js';

const dlg = document.createElement('dialog');
dlg.className = 'modal asker';
dlg.setAttribute('aria-labelledby', 'ask-title');
dlg.innerHTML = `<header><div><h2 id="ask-title">Ask about Abu Samet</h2><p>Quick answers, from my profile data</p></div><button class="tool" type="button" data-close aria-label="Close">${icon('close')}</button></header>
<div class="log" role="log" aria-live="polite" tabindex="0" aria-label="Answers"></div>
<div class="sugg" role="group" aria-label="Suggested questions">${faq.filter((_, i) => [0, 2, 3, 4, 11, 12].includes(i)).map((f) => `<button type="button">${esc(f.q)}</button>`).join('')}</div>
<form><label class="sr" for="ask-in">Your question</label><input id="ask-in" autocomplete="off" maxlength="160" placeholder="Ask a question"><button class="btn gold" type="submit" aria-label="Ask">${icon('send')}</button></form>`;
document.body.append(dlg);
const log = dlg.querySelector('.log');
const input = dlg.querySelector('input');

function add(cls, html) {
  const d = document.createElement('div');
  d.className = cls;
  d.innerHTML = html;
  log.append(d);
  log.scrollTop = log.scrollHeight;
}
function ask(q) {
  if (!q.trim()) return;
  add('me', esc(q));
  const f = answer(q);
  if (f) {
    const href = f.link?.[0];
    const attrs = !href ? '' : href.startsWith('#') ? 'data-close' : href.endsWith('.pdf') ? 'download' : 'target="_blank" rel="noopener"';
    add('it', `${esc(f.a).replace(/\n/g, '<br>')}${f.link ? `<br><a class="under" href="${href}" ${attrs}>${esc(f.link[1])}</a>` : ''}`);
  } else {
    add('it', `I do not have that in my profile data. Ask me directly on <a class="under" href="${waLink(data, q)}" target="_blank" rel="noopener">WhatsApp</a> or <a class="under" href="${data.socials[0].url}" target="_blank" rel="noopener">LinkedIn</a>.`);
  }
}
dlg.querySelector('form').addEventListener('submit', (e) => { e.preventDefault(); ask(input.value); input.value = ''; });
dlg.querySelector('.sugg').addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) ask(b.textContent); });

export function openAssistant() {
  if (dlg.open) return;
  if (!log.children.length) add('it', 'Hello! Pick a question or type your own. I can only answer from what is on this page.');
  dlg.showModal();
  input.focus();
}
