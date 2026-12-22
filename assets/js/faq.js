/*
 * Quick answers. Every answer is built from data.js, so it can only repeat
 * facts that are already on the page. `keys` are matched as whole words.
 */
import data from './data.js';

const p = data.profile;
const c = data.company;
const jobs = data.experience.filter((e) => e.kind !== 'founder');
const now = jobs.find((e) => e.current && e.org !== 'Upwork Inc.');
const project = (id) => data.projects.find((x) => x.id === id);
const line = (e) => `${e.role}, ${e.org}${e.dates ? ` (${e.dates})` : ''}`;

export const faq = [
  { q: 'What does he do now?', keys: 'now current currently today job work works working who about profession kaj', a: `${now.role} at ${now.org}, working on Purbachal Madani Town. He also runs True North Digital and is building NorthPay.` },
  { q: 'Where has he worked?', keys: 'experience worked employer employers history career past previous before rupayan bhaiya evergreen madani upwork quontigo', a: jobs.map(line).join('\n'), link: ['#experience', 'See full experience'] },
  { q: 'What does True North Digital offer?', keys: 'true north digital company service services offer agency hosting marketing subscription subscriptions software', a: `${c.facts[0]}: ${c.groups.map((g) => g.name).join(', ')}. It also has ${c.facts[1]}.`, link: [c.website, 'Visit truenorthdigital.tech'] },
  { q: 'Is NorthPay live?', keys: 'northpay north pay payment payments pos softpos qr terminal sandbox pilot live merchant', a: project('northpay').study.status, link: [project('northpay').link.url, 'NorthPay on LinkedIn'] },
  { q: 'Tell me about the AI sales agent', keys: 'ai agent bot chatbot messenger whatsapp automation bangla banglish reply leads', a: `${c.flagship.points.join('. ')}.`, link: [c.flagship.url, 'Try the demo'] },
  { q: 'Can he set up a CRM?', keys: 'crm pipeline allotment registration real-estate estate', a: `Yes. ${project('real-estate-crm').study.built}`, link: [project('real-estate-crm').link.url, 'See the product'] },
  { q: 'What has he built?', keys: 'project projects built build portfolio campus strangers primenest landmark apps', a: data.projects.map((x) => `${x.title} (${x.status.toLowerCase()})`).join('\n'), link: ['#projects', 'See projects'] },
  { q: 'Is his code open source?', keys: 'github open source code repo repos repository mcp python mit developer', a: project('open-source').summary, link: [data.github.url, 'Browse GitHub'] },
  { q: 'What did he study?', keys: 'education study studied degree university college school bba iub hsc ssc cgpa graduate', a: data.education.map((e) => `${e.title}, ${e.org}${e.year ? `, ${e.year}` : ''}. ${e.result}`).join('\n') },
  { q: 'What are his skills?', keys: 'skill skills good expertise speciality strengths', a: data.skills.map((g) => `${g.name}: ${g.items.slice(0, 4).join(', ')}`).join('\n'), link: ['#skills', 'See all skills'] },
  { q: 'Which languages does he speak?', keys: 'language languages speak hindi english bhasha', a: `${data.languages.map((l) => l.name).join(', ')}. Bangla is his native language.` },
  { q: 'What is he open to?', keys: 'open available availability hire hiring jv joint venture speaking collaborate partnership partner', a: `${p.availability.text}.`, link: ['#contact', 'Get in touch'] },
  { q: 'How do I contact him?', keys: 'contact email mail phone number call reach message linkedin address jogajog', a: `WhatsApp or phone: ${p.phone}\nEmail: ${p.email}\nBased in ${p.location}.`, link: ['#contact', 'Go to contact'] },
  { q: 'Where is his CV?', keys: 'cv resume résumé pdf download', a: 'You can read the full résumé on this page or download it as a PDF.', link: [p.cv, 'Download CV'] },
  { q: 'What does he do for fun?', keys: 'hobby hobbies interest interests fun free sport music gaming pubg swimming', a: `${data.interests.map((i) => i.name).join(', ')}.` },
  { q: 'Where is he based?', keys: 'where location based dhaka bangladesh city country', a: `${p.location}. He works with clients in Bangladesh and worldwide.` },
];

export function answer(text) {
  const words = text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, ' ').split(/\s+/).filter(Boolean);
  let best = null;
  let score = 0;
  for (const f of faq) {
    if (f.q.toLowerCase() === text.trim().toLowerCase()) return f;
    const keys = f.keys.split(' ');
    const s = words.reduce((n, w) => n + (keys.includes(w) ? 1 / Math.sqrt(faq.filter((x) => x.keys.split(' ').includes(w)).length) : 0), 0);
    if (s > score) { score = s; best = f; }
  }
  return best;
}
