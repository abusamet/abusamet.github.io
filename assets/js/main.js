import data from './data.js';
import { slots, renderSlot, hash, waLink, study } from './render.js';

const root = document.documentElement;
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const saveData = () => navigator.connection?.saveData || matchMedia('(prefers-reduced-data: reduce)').matches;

/* ---------- content: only re-render sections whose data changed ---------- */
for (const name of Object.keys(slots)) {
  const el = $(`[data-slot="${name}"]`);
  if (!el || name === 'jsonld') continue;
  const html = renderSlot(name, data);
  if (el.dataset.hash !== hash(html)) {
    el.innerHTML = html;
    el.hidden = !html;
  }
}

/* ---------- small helpers ---------- */
let toastTimer;
export function toast(text) {
  const t = $('#toast');
  t.textContent = text;
  t.classList.add('on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('on'), 2400);
}
export async function copy(text, message) {
  try {
    await navigator.clipboard.writeText(text);
    toast(message);
  } catch {
    toast(`Copy this: ${text}`);
  }
}
export function goTo(id) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView();
  history.replaceState(null, '', `#${id}`);
}
export function toggleTheme() {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const apply = () => {
    root.dataset.theme = next;
    $('meta[name="theme-color"]').content = next === 'dark' ? '#0A1428' : '#F3F6FC';
  };
  try { localStorage.setItem('theme', next); } catch { /* private mode */ }
  if (document.startViewTransition && !reduced.matches) document.startViewTransition(apply);
  else apply();
}
if (root.dataset.theme === 'light') $('meta[name="theme-color"]').content = '#F3F6FC';

/* ---------- actions ---------- */
const burger = $('[data-action="menu"]');
function setMenu(open) {
  root.classList.toggle('menu-open', open);
  burger.setAttribute('aria-expanded', open);
}
const shareBtn = $('[data-action="share"]');
const shareMenu = $('#share-menu');
function setShare(open) {
  shareMenu.hidden = !open;
  shareBtn.setAttribute('aria-expanded', open);
}
const lazy = (path, fn) => import(path).then((m) => m[fn]()).catch(() => toast('Could not load that. Please try again.'));

const actions = {
  theme: toggleTheme,
  menu: () => setMenu(!root.classList.contains('menu-open')),
  share: () => setShare(shareMenu.hidden),
  print: () => window.print(),
  more: () => { const pp = $('.paper'); pp.classList.add('open'); pp.tabIndex = -1; pp.focus({ preventScroll: true }); },
  top: () => window.scrollTo({ top: 0 }),
  palette: () => lazy('./palette.js', 'openPalette'),
  ask: () => { setMenu(false); lazy('./assistant.js', 'openAssistant'); },
};

const modal = $('#study');
document.addEventListener('click', (e) => {
  const t = e.target;
  const act = t.closest('[data-action]');
  if (act) actions[act.dataset.action]?.();
  const cp = t.closest('[data-copy]');
  if (cp) copy(cp.dataset.copy, cp.dataset.toast);
  const st = t.closest('[data-study]');
  if (st) {
    const p = data.projects.find((x) => x.id === st.dataset.study);
    if (p?.study) { modal.innerHTML = study(p); $$('.a3', modal).forEach((el) => el.classList.add('live')); modal.showModal(); }
  }
  if (t.closest('[data-close]') || t.matches('dialog.modal')) t.closest('dialog').close();
  if (!t.closest('.share') || t.closest('#share-menu a, #share-menu button')) setShare(false);
  if (t.closest('#nav a')) setMenu(false);
});
document.addEventListener('keydown', (e) => {
  const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); actions.palette(); }
  else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !$('dialog[open]')) {
    const f = $('#find');
    if (f) { e.preventDefault(); goTo('projects'); f.focus({ preventScroll: true }); }
  } else if (e.key === 'Escape') {
    if (!shareMenu.hidden) { setShare(false); shareBtn.focus(); }
    if (root.classList.contains('menu-open')) { setMenu(false); burger.focus(); }
  }
});
if (/Mac|iPhone|iPad/.test(navigator.platform)) $$('.key kbd').forEach((k) => { k.textContent = '⌘ K'; });

/* Photo fallback: show the monogram if the picture cannot load. */
for (const img of $$('[data-photo]')) {
  const fail = () => img.parentElement.classList.add('no-photo');
  if (img.complete && !img.naturalWidth && img.loading !== 'lazy') fail();
  else img.addEventListener('error', fail, { once: true });
}

/* ---------- reveals: only things still below the fold are ever hidden ---------- */
if (!reduced.matches && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    let n = 0;
    for (const en of entries) {
      if (!en.isIntersecting) continue;
      const el = en.target;
      el.style.transitionDelay = `${Math.min(n++, 5) * 70}ms`;
      el.classList.add('in-view');
      io.unobserve(el);
      el.addEventListener('transitionend', () => { el.classList.remove('pre', 'in-view'); el.style.transitionDelay = ''; }, { once: true });
    }
  }, { rootMargin: '0px 0px -8% 0px' });
  const fold = innerHeight;
  const below = $$('.reveal').filter((el) => el.getBoundingClientRect().top > fold);
  below.forEach((el) => { el.classList.add('pre'); io.observe(el); });
}

/* 3D pieces only move while they are on screen. */
const aio = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle('live', e.isIntersecting)));
$$('.a3').forEach((el) => aio.observe(el));

/* ---------- counters ---------- */
function countUp(el, to) {
  if (reduced.matches) { el.textContent = to; return; }
  const start = performance.now();
  const step = (now) => {
    const k = Math.min((now - start) / 900, 1);
    el.textContent = Math.round(to * (1 - (1 - k) ** 3));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
const countIO = new IntersectionObserver((es) => es.forEach((e) => {
  if (!e.isIntersecting) return;
  countIO.unobserve(e.target);
  countUp(e.target, Number(e.target.dataset.count));
}), { threshold: 0.6 });
$$('[data-count]').forEach((el) => countIO.observe(el));

/* ---------- scroll spy, progress bar, back to top ---------- */
const links = new Map($$('#nav a[href^="#"]').map((a) => [a.hash.slice(1), a]));
const spy = new IntersectionObserver((es) => {
  for (const e of es) {
    if (!e.isIntersecting) continue;
    // sections without their own nav link belong to the link above them
    const id = { github: 'projects', education: 'skills', interests: 'resume', top: '' }[e.target.id] ?? e.target.id;
    links.forEach((a, k) => (k === id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main section[id]').forEach((s) => spy.observe(s));

const bar = $('.progress');
let ticking = false;
function onScroll() {
  ticking = false;
  const max = root.scrollHeight - innerHeight;
  bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  root.classList.toggle('scrolled', scrollY > 24);
  root.classList.toggle('deep', scrollY > innerHeight);
}
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
onScroll();

/* ---------- project filter and search ---------- */
const find = $('#find');
if (find) {
  const cards = $$('.proj');
  const found = $('.found');
  const allSkills = data.skills.flatMap((g) => g.items);
  let cat = 'all';
  const apply = () => {
    const words = find.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const match = (text) => words.every((w) => text.includes(w));
    let shown = 0;
    cards.forEach((c) => {
      const ok = (cat === 'all' || c.dataset.cats.split(' ').includes(cat)) && match(c.dataset.text);
      c.hidden = !ok;
      if (ok) shown++;
    });
    $('.projects').classList.toggle('filtered', shown < cards.length);
    const skills = words.length ? allSkills.filter((s) => match(s.toLowerCase())) : [];
    const parts = [];
    if (words.length || cat !== 'all') parts.push(shown ? `${shown} ${shown === 1 ? 'project' : 'projects'}` : 'No projects match');
    if (skills.length) parts.push(`Skills: ${skills.join(', ')}`);
    found.textContent = parts.join('. ');
  };
  find.addEventListener('input', apply);
  $$('[data-filter]').forEach((b) => b.addEventListener('click', () => {
    cat = b.dataset.filter;
    $$('[data-filter]').forEach((x) => x.setAttribute('aria-pressed', x === b));
    apply();
  }));
}

/* ---------- contact form: opens WhatsApp or email, nothing is sent from here ---------- */
const form = $('#form');
if (form) {
  const rules = {
    name: (v) => (v.length >= 2 ? '' : 'Enter your name.'),
    reach: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || (/^\+?[\d\s()-]+$/.test(v) && v.replace(/\D/g, '').length >= 7) ? '' : 'Enter an email address or a phone number.'),
    subject: (v) => (v ? '' : 'Enter a subject.'),
    message: (v) => (v.length >= 5 ? '' : 'Write a short message.'),
  };
  const check = (key) => {
    const input = form.elements[key];
    const msg = rules[key](input.value.trim());
    $(`#e-${key}`).textContent = msg;
    input.setAttribute('aria-invalid', !!msg);
    return !msg;
  };
  Object.keys(rules).forEach((k) => form.elements[k].addEventListener('blur', () => { if (form.elements[k].value) check(k); }));
  form.addEventListener('input', (e) => { if (e.target.getAttribute('aria-invalid') === 'true') check(e.target.name); });
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = Object.keys(rules).filter((k) => !check(k));
    if (bad.length) { form.elements[bad[0]].focus(); return; }
    const v = (k) => form.elements[k].value.trim();
    const text = `${v('message')}\n\nFrom: ${v('name')}\nContact: ${v('reach')}`;
    const mail = e.submitter?.value === 'mail';
    if (mail) location.href = `mailto:${data.profile.email}?subject=${encodeURIComponent(v('subject'))}&body=${encodeURIComponent(text)}`;
    else window.open(waLink(data, `Subject: ${v('subject')}\n\n${text}`), '_blank', 'noopener');
    form.classList.add('ok');
    $('.sent', form).textContent = `Your message is ready in ${mail ? 'your email app' : 'WhatsApp'}. Press send there to finish.`;
  });
}

/* ---------- pointer effects (desktop only) ---------- */
if (matchMedia('(hover: hover) and (pointer: fine)').matches && !reduced.matches) {
  addEventListener('pointermove', (e) => {
    const g = e.target.closest?.('.glass, .tile');
    if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty('--mx', `${e.clientX - r.left}px`);
    g.style.setProperty('--my', `${e.clientY - r.top}px`);
    if (g.matches('.proj')) {
      g.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 5}deg`);
      g.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -5}deg`);
    }
  }, { passive: true });

  // Spring-smoothed tilt for the photo card. The card turns; the photo itself is never warped.
  const stage = $('.stage');
  const c3 = $('.card3d');
  if (stage && c3) {
    let tx = 0, ty = 0, x = 0, y = 0, vx = 0, vy = 0, raf = 0;
    const step = () => {
      vx = (vx + (tx - x) * 0.07) * 0.8; vy = (vy + (ty - y) * 0.07) * 0.8;
      x += vx; y += vy;
      c3.style.setProperty('--tx', x.toFixed(4)); c3.style.setProperty('--ty', y.toFixed(4));
      const still = Math.abs(tx - x) + Math.abs(ty - y) + Math.abs(vx) + Math.abs(vy) < 0.002;
      raf = still ? 0 : requestAnimationFrame(step);
    };
    const wake = () => { if (!raf) raf = requestAnimationFrame(step); };
    stage.addEventListener('pointermove', (e) => {
      const r = stage.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      stage.classList.add('held'); wake();
    }, { passive: true });
    stage.addEventListener('pointerleave', () => { tx = ty = 0; stage.classList.remove('held'); wake(); });
  }
}

/* ---------- after first paint: GitHub numbers and the 3D scene ---------- */
const idle = window.requestIdleCallback ? (f) => requestIdleCallback(f, { timeout: 3000 }) : (f) => setTimeout(f, 600);
const later = () => idle(() => {
  import('./github.js').then((m) => m.loadGitHub(data.github, countUp)).catch(() => {});
  const weak = (navigator.deviceMemory && navigator.deviceMemory < 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4);
  const city = $('#city');
  const cio = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; cio.disconnect(); import('./city.js').then((m) => m.start(city, { still: reduced.matches || saveData() || weak })).catch(() => {}); }, { rootMargin: '300px' });
  cio.observe(city);
  if (!reduced.matches && !saveData() && !weak) import('./three-scene.js').then((m) => m.start($('#scene'))).catch(() => {});
});
if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });
