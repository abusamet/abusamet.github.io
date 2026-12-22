/*
 * Turns data.js into HTML strings. Used in the browser by main.js and by
 * tools/snapshot.mjs, so both always produce the same markup.
 */
export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const icon = (id, cls = '') => `<svg class="i ${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
const ext = 'target="_blank" rel="noopener"';
const list = (arr, fn) => arr.map(fn).join('');
const has = (a) => Array.isArray(a) && a.length > 0;

// Small stable hash: lets main.js skip re-rendering when the HTML is current.
export const hash = (s) => {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};

export const waLink = (d, text) =>
  `https://wa.me/${d.profile.phoneDigits}${text ? `?text=${encodeURIComponent(text)}` : ''}`;

export const navItems = (d) =>
  [
    ['about', 'About', true],
    ['experience', 'Experience', has(d.experience)],
    ['company', 'True North Digital', !!d.company],
    ['projects', 'Projects', has(d.projects)],
    ['skills', 'Skills', has(d.skills)],
    ['notes', 'Notes', has(d.notes)],
    ['resume', 'Résumé', true],
    ['contact', 'Contact', true],
  ].filter((n) => n[2]);

const head = (title, lead = '', id = '') =>
  `<div class="head reveal"><h2${id ? ` id="${id}"` : ''}>${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>`;

/* ---------- artwork ---------- */
const plotLines = () => {
  // A small land-plot layout: roads and lots, drawn as a blueprint.
  let s = '';
  for (let r = 0; r < 3; r++) for (let c = 0; c < 7; c++) s += `<rect x="${14 + c * 40 + (c > 3 ? 14 : 0)}" y="${16 + r * 46 + (r > 1 ? 14 : 0)}" width="36" height="42" rx="2"/>`;
  return s;
};
const ART = {
  compass: `<g class="ln"><circle cx="160" cy="90" r="70"/><circle cx="160" cy="90" r="54" stroke-dasharray="2 7"/><path d="M160 6v18M160 156v18M76 90h18M226 90h18"/></g><path class="gd" d="M160 34l12 44-12 12-12-12z"/><path class="wh" d="M160 146l12-44-12-12-12 12z"/><path class="ln" d="M104 90l44-10 12 10-12 10zM216 90l-44-10-12 10 12 10z"/>`,
  phone: `<g class="ln"><rect x="118" y="18" width="84" height="148" rx="14"/><path d="M148 30h24"/></g><g class="gl"><path d="M222 62q16 28 0 56M238 50q26 40 0 80M254 38q36 52 0 104"/></g><g class="gd"><rect x="134" y="52" width="16" height="16" rx="2"/><rect x="170" y="52" width="16" height="16" rx="2"/><rect x="134" y="88" width="16" height="16" rx="2"/><path d="M156 54h6v6h-6zM156 72h6v6h-6zM168 76h6v6h-6zM180 82h6v6h-6zM158 90h6v6h-6zM170 96h6v8h-6z"/></g><rect class="wh" x="134" y="126" width="52" height="16" rx="8"/>`,
  board: `<g class="ln">${[0, 1, 2, 3].map((i) => `<rect x="${28 + i * 68}" y="22" width="60" height="136" rx="8"/>`).join('')}</g><g class="gd"><rect x="36" y="46" width="44" height="22" rx="4"/><rect x="172" y="46" width="44" height="22" rx="4"/></g><g class="wh"><rect x="36" y="74" width="44" height="22" rx="4"/><rect x="36" y="102" width="44" height="22" rx="4"/><rect x="104" y="46" width="44" height="22" rx="4"/><rect x="104" y="74" width="44" height="22" rx="4"/><rect x="240" y="46" width="44" height="22" rx="4"/></g><path class="gl" d="M36 34h20M104 34h20M172 34h20M240 34h20"/>`,
  bubbles: `<path class="ln" d="M52 34h118a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14H84l-20 16V92H52a14 14 0 0 1-14-14V48a14 14 0 0 1 14-14z"/><path class="gd" d="M168 84h100a14 14 0 0 1 14 14v30a14 14 0 0 1-14 14h-8v16l-20-16h-72a14 14 0 0 1-14-14V98a14 14 0 0 1 14-14z"/><g class="wh"><circle cx="88" cy="63" r="5"/><circle cx="111" cy="63" r="5"/><circle cx="134" cy="63" r="5"/></g><path class="dk" d="M176 106h82M176 121h52"/>`,
  skyline: `<g class="ln"><path d="M20 158h280"/><path d="M40 158V84h38v74M92 158V52h44v106M208 158V70h36v88M256 158v-52h32v52"/><path d="M104 66h20M104 82h20M104 98h20M104 114h20M104 130h20M50 98h18M50 114h18M50 130h18M218 86h16M218 102h16M218 118h16M218 134h16"/></g><path class="gd" d="M150 158V38l22-16 22 16v120z"/><path class="dk" d="M162 56h20M162 74h20M162 92h20M162 110h20M162 128h20"/>`,
  branches: `<g class="ln"><path d="M44 90h232"/><path d="M84 90c30 0 22-46 56-46h60c30 0 24 46 52 46"/></g><path class="gl" d="M112 90c26 0 22 46 52 46h64"/><g class="gd"><circle cx="164" cy="136" r="8"/><circle cx="228" cy="136" r="8"/><circle cx="276" cy="90" r="10"/></g><g class="wh"><circle cx="44" cy="90" r="8"/><circle cx="84" cy="90" r="6"/><circle cx="140" cy="44" r="7"/><circle cx="200" cy="44" r="7"/></g>`,
  parcel: `<path class="ln" d="M160 26l78 34v66l-78 36-78-36V60z"/><path class="ln" d="M82 60l78 36 78-36M160 96v66"/><path class="gd" d="M112 46l78 35v26l-16 8V88L97 53z"/>`,
};
export const art = (name) => `<svg class="art" viewBox="0 0 320 180" aria-hidden="true">${ART[name] || ART.compass}</svg>`;

/* ---------- sections ---------- */
const header = (d) => `
<div class="bar">
  <a class="brand" href="#top" aria-label="${esc(d.profile.name)}, back to top"><img class="avatar" src="${d.profile.avatar}" width="40" height="40" alt="" data-photo><span>${esc(d.profile.name)}</span></a>
  <nav id="nav" aria-label="Main">
    <ul>${list(navItems(d), ([id, label]) => `<li><a href="#${id}">${label}</a></li>`)}</ul>
    <button class="btn ghost nav-ask" type="button" data-action="ask">${icon('chat')}Quick answers</button>
  </nav>
  <div class="tools">
    <button class="tool key" type="button" data-action="palette" aria-label="Open command menu" aria-keyshortcuts="Control+K Meta+K">${icon('search')}<kbd aria-hidden="true">Ctrl K</kbd></button>
    <button class="tool" type="button" data-action="theme" aria-label="Switch colour theme"><span class="morph">${icon('sun')}${icon('moon')}</span></button>
    <a class="tool" href="${d.socials[0].url}" ${ext} aria-label="LinkedIn profile">${icon('linkedin')}</a>
    <a class="btn gold small" href="#contact">Work with me</a>
    <button class="tool burger" type="button" data-action="menu" aria-label="Menu" aria-expanded="false" aria-controls="nav">${icon('menu')}${icon('close')}</button>
  </div>
</div>
<div class="progress" aria-hidden="true"></div>`;

const hero = (d) => {
  const p = d.profile;
  return `
<div class="wrap hero-grid">
  <div class="hero-copy">
    ${p.availability?.enabled ? `<p class="pill"><i></i>${esc(p.availability.text)}</p>` : ''}
    <h1>${list(p.nameLines, (l) => `<span>${esc(l)}</span> `)}</h1>
    <p class="titles">${list(p.titles, (t) => `<span>${esc(t)}</span> `)}</p>
    <p class="intro">${esc(p.intro)}</p>
    <div class="cta">
      <a class="btn gold" href="#projects">View my work</a>
      <a class="btn" href="${p.cv}" download>${icon('download')}Download CV</a>
      <a class="btn" href="${waLink(d)}" ${ext}>${icon('whatsapp')}Chat on WhatsApp</a>
    </div>
    <ul class="social" aria-label="Profiles">
      ${list(d.socials.filter((s) => s.inHero !== false), (s) => `<li><a href="${s.url}" ${ext} aria-label="${esc(s.label)}">${icon(s.id)}</a></li>`)}
      <li class="share"><button type="button" data-action="share" aria-expanded="false" aria-controls="share-menu">${icon('share')}Share</button>
        <div id="share-menu" class="menu" hidden>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(p.siteUrl)}" ${ext}>${icon('linkedin')}LinkedIn</a>
          <a href="https://x.com/intent/post?url=${encodeURIComponent(p.siteUrl)}&amp;text=${encodeURIComponent(p.name)}" ${ext}>${icon('x')}X</a>
          <button type="button" data-copy="${p.siteUrl}" data-toast="Link copied">${icon('copy')}Copy link</button>
        </div></li>
    </ul>
  </div>
  <div class="stage">
    <div class="orbit" aria-hidden="true"><i class="ring r1"></i><i class="ring r2"></i><i class="ring r3"></i><svg class="rose" viewBox="0 0 200 200"><path d="M100 4v14M100 182v14M4 100h14M182 100h14M32 32l8 8M160 160l8 8M168 32l-8 8M40 160l-8 8"/></svg></div>
    <div class="tilt">
      <div class="card3d">
        <div class="photo"><img src="${p.photo}" width="640" height="800" alt="${esc(p.name)} in a navy suit and white shirt" fetchpriority="high" data-photo><b class="mono" aria-hidden="true">${p.initials}</b></div>
        <div class="plate"><strong>${esc(p.name)}</strong><span>${esc(p.location)}</span></div>
        <i class="glare" aria-hidden="true"></i>
        <span class="chip3 c1" aria-hidden="true">${icon('bot')}True North Digital</span>
        <span class="chip3 c2" aria-hidden="true">${icon('tap')}NorthPay</span>
        <span class="chip3 c3" aria-hidden="true">${icon('pin')}Dhaka</span>
      </div>
    </div>
  </div>
</div>
<a class="scroll" href="#about" aria-label="Scroll to About">${icon('down')}</a>`;
};

const marquee = (d) => {
  if (!has(d.marquee)) return '';
  const row = (hidden) => `<ul${hidden ? ' aria-hidden="true"' : ''}>${list(d.platforms, (p, i) => `<li class="plat">${icon(p.id)}${p.name}</li>${d.marquee[d.platforms.indexOf(p)] ? `<li>${esc(d.marquee[d.platforms.indexOf(p)])}</li>` : ''}`)}</ul>`;
  return `<div class="track">${row(false)}${row(true)}</div>`;
};

const about = (d) => {
  const p = d.profile;
  const np = d.projects.find((x) => x.id === 'northpay');
  return `<div class="wrap">
  ${head('About')}
  <div class="about-grid">
    <div class="about-text reveal">
      <p class="bn" lang="bn">${p.nameBn}</p>
      <p>${esc(p.summary)}</p>
      <p>${esc(p.founderLine)}</p>
      <ul class="facts">${list(p.quickFacts, (f) => `<li>${icon(f.icon)}${esc(f.text)}</li>`)}</ul>
      <div class="cta"><a class="btn" href="${d.socials[0].url}" ${ext}>${icon('linkedin')}LinkedIn</a><a class="btn" href="${p.cv}" download>${icon('download')}Download CV</a></div>
    </div>
    <dl class="counts reveal">${list(d.counters, (c) => `<div${c.live ? ` data-live-wrap="${c.live}"` : ''}><dt>${esc(c.label)}</dt><dd${c.live ? ` data-live="${c.live}"` : ` data-count="${c.value}"`}>${c.live ? '&nbsp;' : c.value}</dd></div>`)}</dl>
  </div>
  <div class="bento">
    <figure class="tile t-photo reveal"><img src="${p.photoFull}" width="800" height="1000" loading="lazy" decoding="async" alt="${esc(p.name)} standing with one hand in his pocket" data-photo></figure>
    <a class="tile t-company reveal" href="#company"><img src="${d.company.logo}" width="96" height="96" loading="lazy" alt=""><h3>${esc(d.company.name)}</h3><p>My software, AI and digital services company in Dhaka.</p><span class="go">See what we do ${icon('down')}</span></a>
    <a class="tile t-agent reveal" href="${d.company.flagship.url}" ${ext}><h3>AI sales agent</h3><p>Answers in Bangla, Banglish and English, then hands over the leads worth calling.</p><div class="mini" aria-hidden="true"><q>${esc(d.company.flagship.chat[0].text)}</q><q>${esc(d.company.flagship.chat[1].text)}</q></div><span class="go">Try it ${icon('arrow')}</span></a>
    ${np ? `<button class="tile t-pay reveal" type="button" data-study="northpay">${art('phone')}<h3>NorthPay</h3><p>A smartphone as a payment terminal.</p><span class="badge sandbox">Sandbox</span></button>` : ''}
    <a class="tile t-git reveal" href="#github"><h3>${icon('github')}Open source</h3><p><b data-live="repos" data-live-hide></b> public repositories for Bangla commerce, property and AI agents.</p></a>
    <div class="tile t-place reveal"><svg viewBox="0 0 320 172" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${plotLines()}</svg><h3>${esc(p.location)}</h3><p>${d.languages.map((l) => l.name).join(', ')}. Working with clients in Bangladesh and worldwide.</p></div>
  </div>
</div>`;
};

const role = (e) => `
<li class="role reveal${e.current ? ' now' : ''}">
  ${e.dates ? `<p class="when">${esc(e.dates)}</p>` : ''}
  <h3>${esc(e.role)}</h3><p class="org">${esc(e.org)}${e.place ? `, ${esc(e.place)}` : ''}</p>
  ${has(e.points) ? `<ul>${list(e.points, (x) => `<li>${esc(x)}</li>`)}</ul>` : ''}
</li>`;

const experience = (d) => {
  if (!has(d.experience)) return '';
  const f = d.experience.filter((e) => e.kind === 'founder');
  const j = d.experience.filter((e) => e.kind !== 'founder');
  return `<div class="wrap">
  ${head('Experience', 'Property sales by day, products of my own alongside.')}
  <div class="xp">
    ${has(f) ? `<div class="founder"><h3 class="sub">What I run</h3><ul>${list(f, (e) => `<li class="reveal"><p class="r">${esc(e.role)}</p><h4>${esc(e.org)}</h4><p>${esc(e.points[0] || '')}</p>${e.url ? `<a class="under" href="${e.url}" ${ext}>${e.url.includes('linkedin') ? 'LinkedIn page' : 'Website'} ${icon('arrow')}</a>` : ''}</li>`)}</ul></div>` : ''}
    <div><h3 class="sub">Employment</h3><ol class="timeline">${list(j, role)}</ol></div>
  </div></div>`;
};

const company = (d) => {
  const c = d.company;
  if (!c) return '';
  const f = c.flagship;
  return `<div class="wrap">
  <div class="co-top reveal">
    <img class="co-logo" src="${c.logo}" width="512" height="512" loading="lazy" decoding="async" alt="True North Digital logo: navy and gold compass">
    <div>
      <h2>${esc(c.name)}</h2>
      <p class="co-line">${esc(c.headline)}</p>
      <p class="lead">${esc(c.intro)}</p>
      <ul class="plain">${list(c.facts, (x) => `<li>${esc(x)}</li>`)}</ul>
      <div class="cta"><a class="btn gold" href="${c.website}" ${ext}>Visit truenorthdigital.tech ${icon('arrow')}</a><a class="btn" href="${c.facebook}" ${ext}>${icon('facebook')}Facebook Page</a><a class="btn" href="${c.instagram}" ${ext}>${icon('instagram')}Instagram</a></div>
    </div>
  </div>
  <div class="flag reveal">
    <div class="flag-copy"><p class="tagline">Flagship product</p><h3>${esc(f.name)}</h3>
      <ul class="ticks">${list(f.points, (x) => `<li>${icon('check')}${esc(x)}</li>`)}</ul>
      <a class="btn" href="${f.url}" ${ext}>Try the demo ${icon('arrow')}</a></div>
    <div class="flag-demo">
      <p class="note">Sample conversation</p>
      <ol class="chat">${list(f.chat, (m) => `<li class="${m.from}"><span class="sr">${m.from === 'agent' ? 'Agent' : 'Customer'}: </span>${esc(m.text)}</li>`)}</ol>
      <dl class="lead-card">${list(f.result, ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`)}</dl>
    </div>
  </div>
  <div class="groups">${list(c.groups, (g) => `<article class="group glass reveal"><h3>${icon(g.icon)}<span>${esc(g.name)}</span><b>${g.services.length}</b></h3><ul>${list(g.services, (s) => `<li>${esc(s)}</li>`)}</ul></article>`)}
    <article class="group ask reveal"><h3>Need one of these?</h3><p>Prices and details are on the site. For anything else, message the team.</p><p><a class="under" href="mailto:${c.email}">${c.email}</a></p><p>${esc(c.area)}</p></article></div>
</div>`;
};

const statusClass = (s) => ({ Live: 'live', Sandbox: 'sandbox' })[s] || 'dev';
const card = (d) => (p) => `
<article class="proj glass reveal" data-cats="${p.cats.join(' ')}" data-text="${esc([p.title, p.summary, ...p.tags].join(' ').toLowerCase())}">
  <div class="shot">${p.image ? `<img src="${p.image}" width="640" height="360" loading="lazy" alt="${esc(p.title)}">` : art(p.art)}<span class="badge ${statusClass(p.status)}">${p.status}</span></div>
  <div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
  <ul class="tags">${list(p.tags, (t) => `<li>${esc(t)}</li>`)}</ul>
  <div class="acts">${p.link ? `<a class="under" href="${p.link.url}" ${ext}>${esc(p.link.label)} ${icon('arrow')}</a>` : '<span class="todo" data-placeholder>Link to be added</span>'}${p.study ? `<button class="under" type="button" data-study="${p.id}">Case study</button>` : ''}</div></div>
</article>`;

export const study = (p) => `
<button class="tool x" type="button" data-close aria-label="Close">${icon('close')}</button>
<div class="shot">${art(p.art)}</div>
<div class="body"><span class="badge ${statusClass(p.status)}">${p.status}</span><h2 id="study-title">${esc(p.title)}</h2>
<h3>Problem</h3><p>${esc(p.study.problem)}</p><h3>What I built</h3><p>${esc(p.study.built)}</p>
<h3>Stack and skills</h3><ul class="tags">${list(p.tags, (t) => `<li>${esc(t)}</li>`)}</ul>
<h3>Status</h3><p>${esc(p.study.status)}</p>
<div class="cta">${[p.link, p.link2].filter(Boolean).map((l, i) => `<a class="btn${i ? '' : ' gold'}" href="${l.url}" ${ext}>${esc(l.label)} ${icon('arrow')}</a>`).join('')}</div></div>`;

const projects = (d) => {
  if (!has(d.projects)) return '';
  return `<div class="wrap">
  ${head('Projects', 'Products and platforms I have built or run. The label shows what stage each one is at.')}
  <div class="filters js-only" role="search">
    <div class="chips" role="group" aria-label="Filter projects">${list(d.projectFilters, (f, i) => `<button type="button" data-filter="${f.id}" aria-pressed="${f.id === 'all'}">${f.label}</button>`)}</div>
    <label class="find">${icon('search')}<span class="sr">Search projects and skills</span><input id="find" type="search" placeholder="Search projects and skills" autocomplete="off"><kbd>/</kbd></label>
  </div>
  <p class="found" role="status" aria-live="polite"></p>
  <div class="projects">${list(d.projects, card(d))}</div>
</div>`;
};

const github = (d) => {
  const g = d.github;
  if (!g || !has(g.featured)) return '';
  return `<div class="wrap">
  <div class="gh-head reveal"><h2>On GitHub</h2><a class="btn" href="${g.url}" ${ext}>${icon('github')}github.com/${g.user}</a></div>
  <div class="gh-live" data-gh hidden>
    <dl><div><dt>public repositories</dt><dd data-gh-repos></dd></div><div><dt>stars</dt><dd data-gh-stars></dd></div><div><dt>updated in the last 30 days</dt><dd data-gh-recent></dd></div></dl>
    <div class="langs"><h3 class="sub">Main language, by repository</h3><div class="lbar" aria-hidden="true"></div><ul></ul></div>
  </div>
  <ul class="repos">${list(g.featured, (r) => `<li class="reveal"><a href="${g.url}/${r.name}" ${ext} data-repo="${r.name}"><h3>${r.name}</h3><p>${esc(r.desc)}</p><p class="meta"><span class="lang" data-lang="${r.lang}">${r.lang}</span><span class="stars" hidden>${icon('star')}<b></b></span></p></a></li>`)}</ul>
</div>`;
};

const slug = (s) => s.toLowerCase().replace(/[^a-z]+/g, '-');
const skills = (d) => {
  if (!has(d.skills)) return '';
  return `<div class="wrap">
  ${head('Skills')}
  <div class="skills">${list(d.skills, (g) => `<article class="glass reveal ${slug(g.name)}"><h3>${icon(g.icon)}${esc(g.name)}</h3><ul class="tags">${list(g.items, (s) => `<li>${esc(s)}</li>`)}</ul></article>`)}</div>
  ${has(d.languages) ? `<p class="langrow reveal"><b>Languages</b>${list(d.languages, (l) => `<span>${l.name}${l.level ? ` <small>${l.level}</small>` : ''}</span>`)}</p>` : ''}
</div>`;
};

const education = (d) => {
  if (!has(d.education) && !has(d.courses)) return '';
  return `<div class="wrap">
  ${head('Education and courses')}
  <div class="edu">
    <ul class="degrees">${list(d.education, (e) => `<li class="glass reveal">${icon('cap')}<div><h3>${esc(e.title)}</h3><p>${esc(e.org)}${e.year ? `, ${e.year}` : ''}</p></div><p class="res">${esc(e.result)}</p></li>`)}</ul>
    ${has(d.courses) ? `<div class="reveal"><h3 class="sub">Courses</h3><ul class="courses">${list(d.courses, (c) => `<li>${icon('cert')}<span>${esc(c.title)}</span><small>${esc(c.when)}</small></li>`)}</ul></div>` : ''}
  </div></div>`;
};

const cvRole = (e) => `<li><div class="cv-row"><h4>${esc(e.role)}, ${esc(e.org)}${e.place ? `, ${esc(e.place)}` : ''}</h4>${e.dates ? `<span>${esc(e.dates)}</span>` : ''}</div>${has(e.points) ? `<ul>${list(e.points, (x) => `<li>${esc(x)}</li>`)}</ul>` : ''}</li>`;
const resume = (d) => {
  const p = d.profile;
  return `<div class="wrap">
  <div class="gh-head reveal no-print"><h2>Résumé</h2><div class="cta"><a class="btn gold" href="${p.cv}" download>${icon('download')}Download CV</a><button class="btn js-only" type="button" data-action="print">${icon('print')}Print</button></div></div>
  <article class="paper" aria-label="Résumé of ${esc(p.name)}">
    <header><h3>${esc(p.name)}</h3><p>${p.titles.map(esc).join(' · ')}</p>
      <p class="cv-contact"><span>${p.location}</span> <a href="mailto:${p.email}">${p.email}</a> <a href="tel:+${p.phoneDigits}">${p.phone}</a> <a href="${d.socials[0].url}" ${ext}>linkedin.com/in/abusamet</a> <a href="${p.siteUrl}">abusamet.github.io</a></p></header>
    <section><h3>Profile</h3><p>${esc(p.summary)}</p><p>${esc(p.founderLine)}</p></section>
    <section><h3>Employment</h3><ul class="cv-roles">${list(d.experience.filter((e) => e.kind !== 'founder'), cvRole)}</ul></section>
    <section><h3>Founder and builder roles</h3><ul class="cv-roles">${list(d.experience.filter((e) => e.kind === 'founder'), cvRole)}</ul></section>
    <section><h3>Education</h3><ul class="cv-roles">${list(d.education, (e) => `<li><div class="cv-row"><h4>${esc(e.title)}</h4>${e.year ? `<span>${e.year}</span>` : ''}</div><p>${esc(e.org)}. ${esc(e.result)}</p></li>`)}</ul></section>
    <section><h3>Courses</h3><ul class="cv-roles">${list(d.courses, (c) => `<li><div class="cv-row"><h4>${esc(c.title)}</h4><span>${esc(c.when)}</span></div></li>`)}</ul></section>
    <section><h3>Skills</h3><dl>${list(d.skills, (g) => `<div><dt>${esc(g.name)}</dt><dd>${g.items.map(esc).join(', ')}</dd></div>`)}<div><dt>Languages</dt><dd>${d.languages.map((l) => l.name + (l.level ? ` (${l.level.toLowerCase()})` : '')).join(', ')}</dd></div></dl></section>
  </article>
  <button class="btn more js-only" type="button" data-action="more">Show full résumé</button></div>`;
};

const interests = (d) => !has(d.interests) ? '' : `<div class="wrap fun reveal"><h2>Away from work</h2><ul>${list(d.interests, (x) => `<li>${icon(x.icon)}${esc(x.name)}</li>`)}</ul></div>`;

const notes = (d) => !has(d.notes) ? '' : `<div class="wrap">${head('Notes')}<ul class="repos">${list(d.notes, (n) => `<li class="reveal"><a href="${n.url}"><h3>${esc(n.title)}</h3><p>${esc(n.summary)}</p><p class="meta"><time datetime="${n.date}">${n.date}</time></p></a></li>`)}</ul></div>`;

const field = (id, label, attrs, tag = 'input') => `<div class="field"><label for="f-${id}">${label}</label><${tag} id="f-${id}" name="${id}" required aria-describedby="e-${id}" ${attrs}>${tag === 'textarea' ? '</textarea>' : ''}<p class="err" id="e-${id}"></p></div>`;
const contact = (d) => {
  const p = d.profile;
  return `<div class="wrap">
  ${head('Contact', 'Property, a joint venture, or software for your business: tell me what you need.')}
  <div class="contact">
    <div class="ways">
      <a class="li-card reveal" href="${d.socials[0].url}" ${ext}>${icon('linkedin')}<span><b>Connect on LinkedIn</b><small>linkedin.com/in/abusamet</small></span>${icon('arrow')}</a>
      <ul>
        <li class="reveal">${icon('whatsapp')}<span><b>WhatsApp</b><a href="${waLink(d)}" ${ext}>${p.phone}</a></span></li>
        <li class="reveal">${icon('phone')}<span><b>Phone</b><a href="tel:+${p.phoneDigits}">${p.phone}</a></span></li>
        <li class="reveal">${icon('mail')}<span><b>Email</b><a href="mailto:${p.email}">${p.email}</a></span><button class="tool js-only" type="button" data-copy="${p.email}" data-toast="Email copied" aria-label="Copy email address">${icon('copy')}</button></li>
        <li class="reveal">${icon('pin')}<span><b>Location</b>${p.location}</span></li>
      </ul>
      <div class="cta reveal"><a class="btn" href="${p.cv}" download>${icon('download')}Download CV</a><button class="btn js-only" type="button" data-action="ask">${icon('chat')}Quick answers</button></div>
    </div>
    <form class="glass reveal js-only" id="form" novalidate>
      ${field('name', 'Your name', 'autocomplete="name" maxlength="80"')}
      ${field('reach', 'Email or phone', 'autocomplete="email" maxlength="120"')}
      ${field('subject', 'Subject', 'maxlength="120"')}
      ${field('message', 'Message', 'rows="5" maxlength="1500"', 'textarea')}
      <div class="cta"><button class="btn gold" type="submit" value="wa">${icon('whatsapp')}Send on WhatsApp</button><button class="btn" type="submit" value="mail">${icon('mail')}Send by email</button></div>
      <p class="hint">This opens WhatsApp or your email app with the message filled in. Nothing is stored on this site.</p>
      <p class="sent" role="status" aria-live="polite"></p>
    </form>
  </div></div>`;
};

const footer = (d) => `<div class="wrap">
  <div><p class="fname">${esc(d.profile.name)}</p><p>Real estate, software and AI from Dhaka.</p></div>
  <ul class="flinks">${list(navItems(d), ([id, l]) => `<li><a href="#${id}">${l}</a></li>`)}</ul>
  <ul class="social">${list(d.socials, (s) => `<li><a href="${s.url}" ${ext} aria-label="${esc(s.label)}">${icon(s.id)}</a></li>`)}</ul>
  <p class="copy">© 2026 ${esc(d.profile.name)} · ${esc(d.profile.location)}</p></div>`;

const jsonld = (d) => {
  const u = d.profile.siteUrl;
  const me = { '@id': `${u}#person` };
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person', ...me, name: d.profile.name, alternateName: d.profile.nameBn, url: u,
        image: u + d.profile.photo, jobTitle: 'Senior Executive, Real Estate', description: d.profile.intro,
        email: `mailto:${d.profile.email}`, telephone: `+${d.profile.phoneDigits}`,
        address: { '@type': 'PostalAddress', addressLocality: 'Dhaka', addressCountry: 'BD' },
        worksFor: { '@type': 'Organization', name: 'ABS Madani Developers Ltd' },
        alumniOf: { '@type': 'CollegeOrUniversity', name: 'Independent University, Bangladesh' },
        knowsLanguage: ['bn', 'en', 'hi'],
        sameAs: ['linkedin', 'github', 'x', 'threads', 'patreon', 'globe'].map((id) => d.socials.find((s) => s.id === id)?.url).filter(Boolean).concat(d.company.website),
      },
      { '@type': 'Organization', name: d.company.name, url: d.company.website, logo: u + d.company.logo, founder: me, sameAs: [d.company.facebook, d.company.instagram] },
      { '@type': 'Organization', name: 'NorthPay', url: 'https://www.linkedin.com/company/northpay-bd/', founder: me },
      { '@type': 'WebSite', url: u, name: d.profile.name, inLanguage: 'en' },
    ],
  }).replace(/</g, '\\u003c');
};

export const slots = { header, hero, marquee, about, experience, company, projects, github, skills, education, resume, interests, notes, contact, footer, jsonld };
export const renderSlot = (name, d) => slots[name](d).replace(/\n\s*/g, '\n').trim();
