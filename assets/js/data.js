/*
 * ALL SITE CONTENT LIVES HERE. Edit this file, not the HTML.
 *
 * - Verified facts only. If something is unknown, leave it out and add it to
 *   "Placeholders to fill" in README.md.
 * - Never add: date of birth, home address, reference contacts, family details,
 *   salary, ID numbers, passwords or demo logins.
 * - Set a list to [] and that section (and its nav link) hides itself.
 * - After editing, run `node tools/snapshot.mjs` so visitors without JavaScript
 *   and search engines see the same text (see README).
 */

export const profile = {
  name: 'Abu Samet Ibna Haque',
  nameLines: ['Abu Samet', 'Ibna Haque'],
  nameBn: 'আবু সামেত ইবনে হক',
  initials: 'AS',
  titles: [
    'Senior Executive, Real Estate',
    'Founder, True North Digital',
    'Founder, NorthPay',
    'AI & Digital Services Builder',
  ],
  intro:
    'I help people buy property in Dhaka, and I build AI, software and payment products for businesses in Bangladesh and worldwide.',
  // Hero pill. Set enabled to false to hide it.
  availability: { enabled: true, text: 'Open to: real-estate JV, AI/CRM projects, speaking' },
  location: 'Dhaka, Bangladesh',
  email: 'abusamet10@gmail.com',
  phone: '+880 1761-617876',
  phoneDigits: '8801761617876',
  siteUrl: 'https://abusamet.github.io/',
  personalSite: 'https://abusamet.bio/',
  photo: 'assets/images/profile.jpg',
  photoFull: 'assets/images/profile-full.jpg',
  avatar: 'assets/images/profile-avatar.jpg',
  cv: 'assets/Abu-Samet-Ibna-Haque-CV.pdf',
  summary:
    'Real estate professional with hands-on experience in client relationship management, site visits and project oversight in Dhaka. Currently Senior Executive at ABS Madani Developers Ltd, working on Purbachal Madani Town; previously Assistant Manager at Bhaiya Housing Ltd. BBA graduate in International Business from Independent University, Bangladesh, with strong organisational and communication skills and a practical, adaptable approach to problem-solving. Also experienced in freelance digital work, including image, video and sound editing, and in Microsoft Office and HR database tools.',
  founderLine:
    'Through True North Digital I build software, AI automation and digital services for businesses in Bangladesh and beyond; through NorthPay I am building phone-based payment acceptance for Bangladesh merchants.',
  quickFacts: [
    { icon: 'pin', text: 'Dhaka, Bangladesh' },
    { icon: 'cap', text: 'BBA, IUB, 2024' },
    { icon: 'building', text: 'Real estate and technology' },
    { icon: 'languages', text: 'Bangla, English, Hindi' },
  ],
};

// `inHero: false` keeps a link out of the hero row but in the footer.
export const socials = [
  { id: 'linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/abusamet' },
  { id: 'github', label: 'GitHub', url: 'https://github.com/abusamet' },
  { id: 'x', label: 'X', url: 'https://x.com/abusamet' },
  { id: 'threads', label: 'Threads', url: 'https://www.threads.net/@abusamet' },
  { id: 'facebook', label: 'Facebook (True North Digital)', url: 'https://www.facebook.com/truenorthltd' },
  { id: 'instagram', label: 'Instagram (True North Digital)', url: 'https://www.instagram.com/true.northdigital/' },
  { id: 'patreon', label: 'Patreon', url: 'https://www.patreon.com/c/abusamet' },
  { id: 'globe', label: 'abusamet.bio', url: 'https://abusamet.bio/', inHero: false },
];

// Only numbers that can be checked. `live: 'repos'` is filled from the GitHub
// API in the visitor's browser and stays hidden if that request fails.
export const counters = [
  { value: 4, label: 'real-estate employers in Dhaka' },
  { value: 26, label: 'services at True North Digital' },
  { value: 105, label: 'digital products in the store' },
  { live: 'repos', label: 'public GitHub repositories' },
];

// kind: 'job' | 'founder'. Leave `dates` out when the date is not confirmed.
export const experience = [
  {
    kind: 'founder',
    role: 'Founder',
    org: 'True North Digital',
    logo: 'mark',
    place: 'Dhaka',
    url: 'https://truenorthdigital.tech',
    points: ['Software, AI sales agents, hosting, marketing and subscriptions for businesses in Bangladesh and worldwide.'],
  },
  {
    kind: 'founder',
    role: 'Founder',
    org: 'NorthPay',
    logo: 'assets/images/logos/northpay.svg',
    place: 'Dhaka',
    url: 'https://www.linkedin.com/company/northpay-bd/',
    points: ['Phone-based payment acceptance for Bangladesh merchants. Sandbox platform built; preparing a merchant pilot with a licensed acquiring partner.'],
  },
  {
    kind: 'founder',
    role: 'Manager',
    org: 'Dhaka Landmark Insights',
    place: 'Dhaka',
    points: ['Facebook real-estate platform for property marketing in Dhaka.'],
  },
  {
    kind: 'job',
    role: 'Senior Executive',
    org: 'ABS Madani Developers Ltd',
    place: 'Dhaka',
    dates: 'Nov 2026 – Present',
    current: true,
    points: [
      'Manage leads and client relationships for Purbachal Madani Town, qualifying buyer intent and arranging site visits and office appointments.',
      'Follow up with prospective buyers on plot options, payment plans and documentation.',
    ],
  },
  {
    kind: 'job',
    role: 'Assistant Manager',
    org: 'Bhaiya Housing Ltd',
    place: 'Dhaka',
    dates: 'Aug 2026 – Dec 2026',
    points: [
      'Supervised junior staff, giving guidance and support to enhance team performance.',
      'Developed and maintained strong client relationships, improving satisfaction and retention.',
    ],
  },
  {
    kind: 'job',
    role: 'Senior Executive',
    org: 'Rupayan Group Ltd',
    place: 'Dhaka',
    dates: 'May 2025 – Jun 2026',
    points: [
      'Managed client relationships to ensure satisfaction and retention, enhancing business growth in Dhaka.',
      'Conducted site visits and inspections to oversee project progress and compliance.',
    ],
  },
  {
    kind: 'job',
    role: 'Senior Executive',
    org: 'Evergreen Property Development Company',
    place: 'Dhaka',
    dates: 'May 2024 – Apr 2025',
    points: ['Handled clients and conducted site visits.'],
  },
  {
    kind: 'job',
    role: 'Freelancer',
    org: 'Upwork Inc.',
    dates: 'May 2016 – Present',
    current: true,
    points: ['Freelance work covering computer skills, Microsoft Office, and performance and career management.'],
  },
  { kind: 'job', role: 'Intern', org: 'Quontigo AI', place: 'Dhaka', points: [] },
];

// Service names and counts checked against truenorthdigital.tech on 22 Dec 2026.
// Do not copy prices here; link to the store.
export const company = {
  name: 'True North Digital',
  logo: 'assets/images/true-north-logo.png', // for search engines; the page draws the vector mark
  tagline: 'Built in Bangladesh. Pointed at the world.',
  headline: 'Answer every customer, even at 2 am.',
  headlineAccent: '2 am', // shown in mint
  intro:
    'My company in Dhaka. Our AI sales agent replies on Messenger and WhatsApp in Bangla, Banglish and English, and hands the team the leads worth calling. We also build software, run hosting and arrange subscriptions.',
  payments: [
    { name: 'bKash', logo: 'assets/images/logos/bkash.svg' },
    { name: 'Nagad', logo: 'assets/images/logos/nagad.svg' },
    { name: 'Visa', logo: 'assets/images/logos/visa.svg' },
    { name: 'Mastercard', logo: 'assets/images/logos/mastercard.svg' },
  ],
  website: 'https://truenorthdigital.tech',
  facebook: 'https://www.facebook.com/truenorthltd',
  instagram: 'https://www.instagram.com/true.northdigital/',
  email: 'ltdtruenorth@gmail.com',
  area: 'Bashundhara Residential Area, Dhaka',
  facts: ['26 services in 5 groups', '105 digital products paid for in taka', 'bKash, Nagad, bank or card'],
  groups: [
    {
      icon: 'cpu',
      name: 'Software & Products',
      services: ['Real Estate CRM', 'HR Operation Software', 'Company Operation Software', 'Web Applications', 'Clinic / Chamber Micro-SaaS', 'Coaching-Centre SaaS', 'Housing-Society Management'],
    },
    {
      icon: 'bot',
      name: 'AI & Automation',
      services: ['Messenger + WhatsApp AI Sales Agent', 'Export Lead Response System', 'Business AI Setup & Training', 'F-Commerce Order Desk', 'Review, Reminder & Reactivation Automation'],
    },
    {
      icon: 'server',
      name: 'Hosting & Payments',
      services: ['Cloud Hosting', 'PayPal Service', 'Stripe Service', 'Microsoft 365 / Google Workspace Setup', 'SME Security Setup'],
    },
    {
      icon: 'megaphone',
      name: 'Marketing & Sales',
      services: ['Online Marketing Services', 'Campaigns', 'Sales Services', 'CRM Implementation + Managed Sales Operations', 'AI Ad Creative Testing Pack', 'Property Content Packages', 'JV Matchmaking Advisory'],
    },
    {
      icon: 'book',
      name: 'Subscriptions & Student',
      services: ['Premium Subscriptions', 'Student Success Desk'],
    },
  ],
  flagship: {
    name: 'Messenger + WhatsApp AI Sales Agent',
    url: 'https://truenorthdigital.tech/products/ai-sales-agent',
    points: [
      'Replies in Bangla, Banglish and English',
      'Qualifies leads one question at a time',
      'Scores each lead hot, warm or cold in the CRM',
      'Books site visits and appointments',
      'Official WhatsApp Business API, opt-in contacts only',
    ],
    // Sample conversation published on truenorthdigital.tech
    chat: [
      { from: 'customer', text: 'Bhai, Bashundhara te flat ache?' },
      { from: 'agent', text: 'Ji, ache. Apnar budget koto?' },
      { from: 'customer', text: '1.2 crore er moddhe' },
      { from: 'agent', text: 'Accha. Kobe nagad kinte chan?' },
      { from: 'customer', text: 'Ei mashei' },
      { from: 'agent', text: 'Shoptahe ekta site visit rakhi? Number ta din.' },
    ],
    result: [['Area', 'Bashundhara'], ['Budget', '1.2 crore'], ['Timing', 'This month'], ['Lead score', 'Hot']],
  },
};

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'real-estate', label: 'Real Estate' },
  { id: 'ai-software', label: 'AI/Software' },
  { id: 'open-source', label: 'Open Source' },
  { id: 'business', label: 'Business' },
];

// status: 'Live' | 'Sandbox' | 'In development'
// logo: 'mark' (True North needle) or a file in assets/images/logos/. Leave out if there is none.
// art: mark | phone | board | bubbles | skyline | branches | parcel
// Replace the drawn artwork with a real picture by adding image: 'assets/images/<file>'.
// link: null shows "Link to be added" (listed in README under placeholders).
export const projects = [
  {
    id: 'true-north-digital',
    title: 'True North Digital',
    status: 'Live',
    art: 'mark',
    logo: 'mark',
    cats: ['business', 'ai-software'],
    summary: 'Agency, software studio and subscriptions store. 26 services and 105 digital products, paid for in taka.',
    tags: ['AI agents', 'CRM', 'Web applications', 'Hosting'],
    link: { label: 'Visit the site', url: 'https://truenorthdigital.tech' },
    study: {
      problem: 'Businesses here sell through Messenger and WhatsApp, where enquiries keep arriving after office hours, and they often buy software, hosting and marketing from separate vendors.',
      built: 'One company that covers all of it: an AI sales agent for Messenger and WhatsApp, ready-made business software, hosting and payments help, marketing, and a store for digital products paid for locally.',
      status: 'Live store and services site.',
    },
  },
  {
    id: 'northpay',
    title: 'NorthPay',
    status: 'Sandbox',
    art: 'phone',
    logo: 'assets/images/logos/northpay.svg',
    cats: ['business', 'ai-software'],
    summary: 'SoftPOS and Bangla QR platform that turns a smartphone into a payment terminal. Sandbox stage; it does not process live payments.',
    tags: ['SoftPOS', 'Bangla QR', 'Payments', 'Fintech'],
    link: { label: 'NorthPay on LinkedIn', url: 'https://www.linkedin.com/company/northpay-bd/' },
    study: {
      problem: 'Accepting cards normally means dedicated POS hardware. Many merchants in Bangladesh already carry a capable smartphone.',
      built: 'A sandbox platform for tap-to-phone acceptance (SoftPOS) and Bangla QR, designed for Bangladesh merchants.',
      status: 'Sandbox platform built. Preparing a merchant pilot with a licensed acquiring partner. Not live payments.',
    },
  },
  {
    id: 'real-estate-crm',
    title: 'Real Estate CRM',
    status: 'Live',
    art: 'board',
    logo: 'mark',
    cats: ['real-estate', 'ai-software'],
    summary: 'Built for how property is sold here: leads, follow-ups, site visits, allotment and registration, with HR and accounts alongside.',
    tags: ['CRM', 'Sales pipeline', 'HR', 'Accounts'],
    link: { label: 'See the product', url: 'https://truenorthdigital.tech/products/real-estate-crm' },
    study: {
      problem: 'A property sale runs through long follow-ups, site visits, allotment and registration. Spreadsheets lose track of who is at which step.',
      built: 'One system for lead capture and follow-up, site-visit scheduling, allotment and registration tracking, HR and attendance, and accounts. An ABS Madani / True North Digital project.',
      status: 'Available through True North Digital. Ask me for a walkthrough.',
    },
  },
  {
    id: 'campus-strangers',
    title: 'Campus Strangers',
    status: 'Live',
    art: 'bubbles',
    logo: 'assets/images/logos/campus-strangers.svg',
    cats: ['ai-software'],
    summary: 'Anonymous chat for students of IUB, NSU and AIUB, with topic rooms and moderation, in Bangla and English.',
    tags: ['Realtime chat', 'Moderation', 'Bangla + English', 'Firebase'],
    link: { label: 'Open the app', url: 'https://campus-strangers-iub.web.app' },
    study: {
      problem: 'Students at three Dhaka universities need a way to talk across campuses without giving a name or number.',
      built: 'Anonymous topic rooms and one-to-one chat with moderation, reporting, rules and safety information. No email or phone number is needed.',
      status: 'Live. An unofficial student project, not affiliated with IUB, NSU or AIUB.',
    },
  },
  {
    id: 'open-source',
    title: 'Open source on GitHub',
    status: 'Live',
    art: 'branches',
    logo: 'github',
    cats: ['open-source', 'ai-software'],
    summary: 'Bangla F-commerce tools, MCP servers and AI tools. MIT licensed, with tests and CI.',
    tags: ['Python', 'MCP servers', 'F-commerce', 'MIT'],
    link: { label: 'Browse GitHub', url: 'https://github.com/abusamet' },
    link2: { label: 'Support on Patreon', url: 'https://www.patreon.com/c/abusamet' },
    study: {
      problem: 'Most commerce and AI tools do not understand Bangla or Banglish orders, cash on delivery, or local addresses.',
      built: 'Small, focused tools for Bangladeshi sellers and property teams, plus MCP servers that let AI agents work with drawings, spreadsheets and local commerce data.',
      status: 'Public repositories, actively updated.',
    },
  },
  {
    id: 'dhaka-landmark-insights',
    title: 'Dhaka Landmark Insights',
    status: 'Live',
    art: 'skyline',
    cats: ['real-estate', 'business'],
    summary: 'Facebook real-estate platform for property marketing in Dhaka, which I manage.',
    tags: ['Property marketing', 'Facebook', 'Content'],
    link: null,
    study: null,
  },
  {
    id: 'primenest-goods',
    title: 'PrimeNest Goods',
    status: 'In development',
    art: 'parcel',
    cats: ['business'],
    summary: 'Dropshipping brand in development, on eBay as primenestgoodsglobal.',
    tags: ['E-commerce', 'eBay', 'Dropshipping'],
    link: null,
    study: null,
  },
];

// Shown immediately; stars and language are refreshed live from GitHub.
export const github = {
  user: 'abusamet',
  url: 'https://github.com/abusamet',
  featured: [
    { name: 'northswarm', desc: 'Queen-led agent swarm: 64 workers, shared memory, model routing, token budget and MCP mode.', lang: 'Python' },
    { name: 'bangla-property-lead-agent', desc: 'Lead qualification for Bangladesh real estate in Bangla, Banglish and English, with hot, warm and cold scoring.', lang: 'Python' },
    { name: 'autodesk-mcp', desc: 'One MCP server for the Autodesk line: AutoCAD, Revit, Fusion, Civil 3D and Maya.', lang: 'Python' },
    { name: 'northcreate-studio', desc: 'Creative suite for PC: photo, vector, video, motion, audio, PDF, layout and web.', lang: 'Python' },
    { name: 'northshield-adblock', desc: 'MV3 ad and tracker blocker with popup guard, element picker and a Bangla/English interface.', lang: 'JavaScript' },
    { name: 'plot-kisti-tracker', desc: 'Plot and flat instalment tracker: plans, payments, aging, reminders and receipts.', lang: 'Python' },
  ],
};

export const skills = [
  {
    icon: 'building',
    name: 'Real Estate & Sales',
    items: ['Client Relationship Management', 'Account Management', 'Lead Qualification & Follow-up', 'Site Visits & Inspections', 'Sales & Marketing', 'LinkedIn Sales Navigator', 'Joint-Venture (JV) Matchmaking', 'Compliance'],
  },
  {
    icon: 'cpu',
    name: 'Technology & AI',
    items: ['AI Sales/Support Agents (Messenger + WhatsApp, Bangla/Banglish/English)', 'CRM Implementation', 'Web Applications', 'Cloud Deployment (Vercel, Cloudflare, Azure, Firebase)', 'Workflow Automation', 'HRIS / HR Database Management', 'Troubleshooting', 'Computer Skills'],
  },
  {
    icon: 'megaphone',
    name: 'Marketing & Media',
    items: ['Facebook/Instagram Marketing', 'Ad Campaigns', 'Content & Creatives', 'Graphic Design', 'Logo & Poster Design', 'Photo Retouching', 'Image/Video/Sound Editing', 'AI Video Editing', 'Short-Form Video'],
  },
  {
    icon: 'briefcase',
    name: 'Professional',
    items: ['Microsoft Office', 'HR & Training', 'Organisational Skills', 'Communication Skills', 'Problem Solving', 'Computer Operation'],
  },
];

export const languages = [
  { name: 'Bangla', level: 'Native' },
  { name: 'English' },
  { name: 'Hindi' },
];

// Services he works with. Names and marks belong to their owners.
export const platforms = [
  { id: 'linkedin', name: 'LinkedIn' },
  { id: 'github', name: 'GitHub' },
  { id: 'whatsapp', name: 'WhatsApp' },
  { id: 'messenger', name: 'Messenger' },
  { id: 'facebook', name: 'Facebook' },
  { id: 'instagram', name: 'Instagram' },
  { id: 'vercel', name: 'Vercel' },
  { id: 'cloudflare', name: 'Cloudflare' },
  { id: 'azure', name: 'Azure' },
  { id: 'firebase', name: 'Firebase' },
  { id: 'stripe', name: 'Stripe' },
  { id: 'paypal', name: 'PayPal' },
  { id: 'python', name: 'Python' },
  { id: 'typescript', name: 'TypeScript' },
];
export const marquee = ['AI Sales Agents', 'CRM Implementation', 'Site Visits', 'JV Matchmaking', 'Workflow Automation', 'Web Applications', 'Lead Qualification', 'Ad Campaigns', 'Account Management', 'Graphic Design', 'HR & Training', 'AI Video Editing', 'Compliance', 'Cloud Deployment'];

export const education = [
  { title: 'BBA, Major in International Business', org: 'Independent University, Bangladesh (IUB)', year: '2024', result: 'CGPA 3.0/4.0' },
  { title: 'HSC, Science', org: 'Cantonment Public School & College, Rangpur', year: '2019', result: 'CGPA 4.45/5.0' },
  { title: 'SSC, Science', org: 'Police Lines School & College, Rangpur', result: 'CGPA 5.0/5.0' },
];

export const courses = [
  { title: 'Medical Document Specialist (MDS, EHR)', when: '3 months, 2022' },
  { title: 'Marketing in a Digital World', when: 'Jun 2021' },
  { title: 'Technical Support Fundamentals', when: 'May 2021' },
];

export const interests = [
  { icon: 'waves', name: 'Swimming' },
  { icon: 'camera', name: 'Photography' },
  { icon: 'gamepad', name: 'Gaming (PUBG Mobile)' },
  { icon: 'music', name: 'Live music concerts' },
  { icon: 'bike', name: 'Motorbikes' },
  { icon: 'spark', name: 'AI developments' },
  { icon: 'rocket', name: 'Business & startups' },
];

// Your own posts. Add a hand-written HTML file in notes/ and list it here:
// { title: '…', date: '2026-01-31', summary: '…', url: 'notes/my-post.html' }
// Empty = the Notes section stays hidden.
export const notes = [];

export default { profile, socials, counters, experience, company, projectFilters, projects, github, skills, languages, platforms, marquee, education, courses, interests, notes };
