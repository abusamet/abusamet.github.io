/* Ctrl/Cmd+K command menu. Loaded the first time it is opened. */
import data from './data.js';
import { navItems, icon, esc, waLink } from './render.js';
import { copy, goTo, toggleTheme } from './main.js';

const open = (url) => window.open(url, '_blank', 'noopener');
const p = data.profile;
const items = [
  ...navItems(data).map(([id, label]) => ({ label, group: 'Go to', icon: 'arrow', run: () => goTo(id) })),
  { label: 'Download CV', group: 'Do', icon: 'download', run: () => { const a = document.createElement('a'); a.href = p.cv; a.download = ''; a.click(); } },
  { label: 'Copy email address', group: 'Do', icon: 'copy', run: () => copy(p.email, 'Email copied') },
  { label: 'Quick answers', group: 'Do', icon: 'chat', run: () => import('./assistant.js').then((m) => m.openAssistant()) },
  { label: 'Switch light or dark theme', group: 'Do', icon: 'sun', run: toggleTheme },
  { label: 'Chat on WhatsApp', group: 'Open', icon: 'whatsapp', run: () => open(waLink(data)) },
  ...data.socials.map((s) => ({ label: s.label, group: 'Open', icon: s.id, run: () => open(s.url) })),
  { label: 'truenorthdigital.tech', group: 'Open', icon: 'globe', run: () => open(data.company.website) },
];

const dlg = document.createElement('dialog');
dlg.className = 'modal palette';
dlg.setAttribute('aria-label', 'Command menu');
dlg.innerHTML = `<label class="find">${icon('search')}<span class="sr">Type a command</span><input type="text" role="combobox" aria-expanded="true" aria-controls="cmds" aria-autocomplete="list" autocomplete="off" placeholder="Go to a section or open a link"></label><ul id="cmds" role="listbox" aria-label="Commands"></ul>`;
document.body.append(dlg);
const input = dlg.querySelector('input');
const ul = dlg.querySelector('ul');
let shown = [];
let at = 0;

function mark() {
  [...ul.children].forEach((li, i) => li.setAttribute('aria-selected', i === at));
  const li = ul.children[at];
  if (li?.id) { input.setAttribute('aria-activedescendant', li.id); li.scrollIntoView({ block: 'nearest', behavior: 'instant' }); }
  else input.removeAttribute('aria-activedescendant');
}
function draw() {
  const q = input.value.trim().toLowerCase();
  shown = items.filter((i) => `${i.group} ${i.label}`.toLowerCase().includes(q));
  at = 0;
  ul.innerHTML = shown.length
    ? shown.map((i, n) => `<li id="cmd-${n}" role="option">${icon(i.icon)}<span>${esc(i.label)}</span><small>${i.group}</small></li>`).join('')
    : '<li class="none" role="presentation">Nothing matches. Try “projects” or “email”.</li>';
  mark();
}
const run = (i) => { if (!shown[i]) return; dlg.close(); shown[i].run(); };

input.addEventListener('input', draw);
dlg.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    if (shown.length) { at = (at + (e.key === 'ArrowDown' ? 1 : -1) + shown.length) % shown.length; mark(); }
  } else if (e.key === 'Enter') { e.preventDefault(); run(at); }
  else if (e.key === 'Tab') e.preventDefault(); // one field, so focus stays put
});
ul.addEventListener('click', (e) => { const li = e.target.closest('[role="option"]'); if (li) run([...ul.children].indexOf(li)); });

export function openPalette() {
  if (dlg.open) { dlg.close(); return; }
  document.querySelectorAll('dialog[open]').forEach((d) => d.close());
  input.value = '';
  draw();
  dlg.showModal();
  input.focus();
}
