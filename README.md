# abusamet.github.io

Portfolio of Abu Samet Ibna Haque: real estate professional in Dhaka, founder of True North Digital and NorthPay.

**Live:** https://abusamet.github.io/

![Share image](assets/images/og.jpg)

Plain HTML5, CSS and JavaScript modules. No framework, no build, no tracking.

## Brand

The look follows the True North Digital brand identity v1.0 (2026).

- **Mint `#36E6B4` is the machine:** primary buttons, links, live states, the AI agent. **Gold `#FFC247` is the human:** your name, your photo frame, founder roles, Dhaka. Keep gold rare.
- Ground is Navy `#0A1428` and Midnight `#050B18`. On the light theme, text uses Aurora Ink `#065C4B` and Amber Ink `#8A5A00`.
- Sora Bold for headings, Inter for text, JetBrains Mono for dates and data.
- Starfield, bearing rule (divider with one tick) and status pills come from the brand elements sheet.
- The needle mark is `assets/images/true-north-mark.svg`. Never rotate, stretch, outline or recolour it.
- The site opens dark for everyone, because the brand is dark on screen. The light theme is the visitor's choice.

NorthPay's logo is from its own product brand files. Payment logos match truenorthdigital.tech.

## Edit the content

Everything on the page comes from [`assets/js/data.js`](assets/js/data.js): profile, availability pill, experience, services, projects, skills, education, links.

1. Edit `assets/js/data.js`.
2. Run `node tools/snapshot.mjs`. This copies the text into `index.html` for search engines and visitors without JavaScript. If you skip it, visitors still see your new text, but crawlers see the old text and the check fails.
3. If the résumé changed, run `node tools/make-assets.cjs cv` to rebuild the PDF (needs Playwright).
4. Commit and push to `main`.

Empty a list (`[]`) and its section and nav link disappear. Set `availability.enabled` to `false` to hide the hero pill. `llms.txt` and the page title and description in `index.html` are edited by hand.

**Preview:** `python3 -m http.server 8000`, then open http://localhost:8000. Opening `index.html` directly shows all the content, but browsers block JavaScript modules on `file://`, so the menus and forms need the server.

**Keep LinkedIn in sync:** when your headline or roles change on LinkedIn, change `assets/js/data.js` too.

## Placeholders to fill

| What | Where | Now |
|---|---|---|
| Your own CV PDF | `assets/Abu-Samet-Ibna-Haque-CV.pdf` | Generated from the résumé section. Replace with the same filename. Remove date of birth, home address and references first. |
| Dhaka Landmark Insights Page URL | `projects` in `data.js`, `link` | "Link to be added" |
| PrimeNest Goods store URL | `projects` in `data.js`, `link` | "Link to be added" |
| CRM demo URL | `projects` in `data.js` | Links to the product page on truenorthdigital.tech. Never publish demo logins here. |
| Logos for Dhaka Landmark Insights and PrimeNest Goods | `assets/images/logos/`, then `logo: '…'` on the project | No logo shown |
| Project pictures | `assets/images/`, then `image: '…'` on a project | 3D and drawn artwork |
| SSC year | `education` in `data.js` | Left out |
| Quontigo AI internship dates | `experience` in `data.js` | Left out |

**Photo upgrade:** drop a higher-resolution version at `assets/images/profile.jpg` to upgrade quality. Same filename, 4:5 shape, no code change. `profile-full.jpg` is the About picture, `profile-avatar.jpg` the header one. Run `node tools/make-assets.cjs images` to refresh the share image.

## Files

```
index.html              the page (content between data-slot markers is generated)
404.html                not-found page
assets/js/data.js       all content
assets/js/render.js     content to HTML, used by the browser and by snapshot.mjs
assets/js/main.js       theme, menu, reveals, filter, form, tilt
assets/js/github.js     live repository numbers from the GitHub API
assets/js/three-scene.js  hero stars turning around true north (own WebGL code)
assets/js/city.js       3D city block in the Dhaka tile (own WebGL code)
assets/js/palette.js    Ctrl/Cmd+K menu
assets/js/assistant.js, faq.js  quick answers, rule-based, from data.js only
assets/css/styles.css   all styles
tools/                  snapshot, asset and check scripts
```

## Notes

Write a post as an HTML file in `notes/`, then add it to `notes` in `data.js`. The Notes section appears once there is one entry.

## Deploy

GitHub Pages serves `main` as it is. Push to `main` and the site updates in a minute or two. The "Check site" action runs `npm run check` (links, ids, privacy words, snapshot up to date); it does not deploy.

**Old site:** kept in the branch `backup/pre-portfolio-2026-12-23`.

**Analytics:** off. Optional Plausible and GoatCounter lines are commented out in `index.html`.

## Privacy

Never publish: date of birth, home address, reference contacts, family details, salary, ID numbers, passwords or demo logins.

Service names and counts (26 services, 105 products) were checked against truenorthdigital.tech on 22 December 2026 and matched.

Fonts: Sora, Inter and Hind Siliguri (SIL Open Font License). Icons: Lucide (ISC) and Simple Icons (CC0). Brand marks belong to their owners.
