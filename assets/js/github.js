/* Live numbers from the public GitHub API. No token. On any failure the numbers stay hidden. */
const KEY = 'gh-repos-v1';

async function fetchRepos(user) {
  try {
    const hit = JSON.parse(sessionStorage.getItem(KEY));
    if (hit && Date.now() - hit.at < 36e5) return hit.repos;
  } catch { /* storage unavailable */ }
  const repos = [];
  for (let page = 1; page <= 5; page++) {
    const r = await fetch(`https://api.github.com/users/${user}/repos?per_page=100&page=${page}`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) throw new Error(`GitHub ${r.status}`);
    const batch = await r.json();
    repos.push(...batch.map((x) => ({ n: x.name, l: x.language, s: x.stargazers_count, p: x.pushed_at })));
    if (batch.length < 100) break;
  }
  try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), repos })); } catch { /* full or blocked */ }
  return repos;
}

export async function loadGitHub(cfg, countUp) {
  const all = (s) => [...document.querySelectorAll(s)];
  let repos;
  try {
    repos = await fetchRepos(cfg.user);
    if (!repos.length) throw new Error('empty');
  } catch {
    all('[data-live-wrap="repos"]').forEach((el) => { el.hidden = true; });
    return;
  }
  all('[data-live="repos"]').forEach((el) => { if (el.matches('dd')) countUp(el, repos.length); else el.textContent = repos.length; });

  const box = document.querySelector('[data-gh]');
  if (!box) return;
  box.querySelector('[data-gh-repos]').textContent = repos.length;
  box.querySelector('[data-gh-stars]').textContent = repos.reduce((a, r) => a + r.s, 0);
  box.querySelector('[data-gh-recent]').textContent = repos.filter((r) => Date.now() - new Date(r.p) < 30 * 864e5).length;

  const tally = {};
  repos.forEach((r) => { if (r.l) tally[r.l] = (tally[r.l] || 0) + 1; });
  const top = Object.entries(tally).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const bar = box.querySelector('.lbar');
  const ul = box.querySelector('.langs ul');
  top.forEach(([name, n]) => {
    const seg = document.createElement('i');
    seg.style.flexGrow = n;
    seg.dataset.lang = name;
    bar.append(seg);
    const li = document.createElement('li');
    li.className = 'lang';
    li.dataset.lang = name;
    li.textContent = `${name} ${n}`;
    ul.append(li);
  });
  box.hidden = false;

  const byName = new Map(repos.map((r) => [r.n, r]));
  all('[data-repo]').forEach((a) => {
    const r = byName.get(a.dataset.repo);
    if (!r?.s) return;
    const st = a.querySelector('.stars');
    st.querySelector('b').textContent = r.s;
    st.hidden = false;
  });
}
