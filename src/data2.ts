import type { Job, Product, SkillGroup } from './types'

export const products2: Product[] = [
  {
    id: 'msa',
    name: 'MyShortAddress',
    kind: 'Saudi National Address lookup SaaS',
    url: 'https://myshortaddress.com',
    host: 'myshortaddress.com',
    shot: '/shots/msa.webp',
    stack: 'Python · Flask · HERE · Google Places · Paddle · Oracle Cloud',
    points: [
      'Turns a Google Maps link, coordinates, a place name or a shop name into the official Short Address, building and additional number.',
      'Web app, bulk CSV upload and a REST API, in English and Arabic.',
      'Companies manage roles and shared credits. Paddle handles monthly and annual plans and credit top-ups.',
      'More than 800 businesses have accounts. Paying subscribers include delivery, logistics and e-commerce companies.',
    ],
  },
  {
    id: 'fly',
    name: 'Sales CRM',
    kind: 'Multi-tenant CRM platform (SaaS)',
    url: '',
    host: '',
    stack: 'Next.js 16 · React · TypeScript · Prisma · SQLite · AWS',
    points: [
      'Sales teams work leads through pipeline stages, follow-ups with voice notes and one customer timeline, in English and Arabic.',
      'Leads with no response are auto-assigned to telecallers in an even split that skips staff on leave, with a call workspace and forwarding back with a reason.',
      'Owners see conversion by salesperson, overdue follow-ups, team reports and a full activity log.',
      'Customer campaigns: spin-wheel links with coupons, referrals, and prize draws with a fair server-side pick, recorded as MP4 to share on WhatsApp.',
      'Self-service sign-up, plans and a platform console. A shared WhatsApp Cloud API inbox is in development.',
    ],
  },
  {
    id: 'erp',
    name: 'erppluss',
    kind: 'Cloud ERP for Saudi businesses',
    url: 'https://erppluss.github.io',
    host: 'erppluss.github.io',
    stack: 'Frappe 16 · ERPNext · Python · Claude API · Oracle Cloud ARM',
    points: [
      'Each customer gets a dedicated ERPNext v16 site with plans and add-ons, created by an automatic provisioning job.',
      'English and Arabic front end with POS, invoicing, HR and payroll, and automated ZATCA Phase 2 onboarding.',
      'An owner console manages every store, plan and add-on, with one-click login into any store.',
      'An AI assistant on the Claude API uses tool calling to draft sales, purchases and expenses for a person to approve.',
    ],
  },
  {
    id: 'market',
    name: 'Marketplace integrations',
    kind: 'Amazon, noon, Trendyol and Salla to ERPNext',
    url: '',
    host: '',
    stack: 'Python · Frappe · REST APIs · Webhooks · Amazon SP-API',
    points: [
      'Orders from Amazon.sa, noon, Trendyol and Salla become ERPNext invoices automatically, with returns and credit notes.',
      'One product catalogue with photos, cartons and barcodes is listed on every marketplace through their APIs.',
      'Warehouse staff pack orders in a phone app with photos and missing-item reasons, and billers get an alert when an item is missing or a packing changes.',
    ],
  },
]

export const stores = [
  {
    id: 'sb',
    name: 'smartbest.co',
    kind: 'SmartBest online store',
    url: 'https://smartbest.co',
    desk: '/shots/sb.webp',
    phone: '/shots/sb_m.webp',
    points: [
      'Electronics, home and lifestyle store on Salla, with a website and mobile apps.',
      'I redesigned the Salla store with swipeable category and product rows and a flash-sale section.',
      'Flash-sale automation and catalogue management through the Salla API.',
      'Tabby and Tamara payments, SMSA and Aramex shipping, and Meta, Snapchat and TikTok pixels.',
    ],
    chips: ['Salla', 'Mobile apps', 'Flash sales'],
  },
  {
    id: 'souk',
    name: '24souk.com',
    kind: 'Perfume and gift store',
    url: 'https://24souk.com',
    desk: '/shots/souk.webp',
    phone: '/shots/souk_m.webp',
    points: [
      'Perfume, oud and gift store on Salla, in Arabic and English.',
      'Custom JavaScript and CSS power the storefront collections, brand pages, compact header and launch offers.',
      'Catalogue, product photos, prices, categories and the brand logo.',
      'Also sold through its own Trendyol store.',
    ],
    chips: ['Salla', 'Custom storefront', 'Trendyol'],
  },
]

export const commerce = [
  { name: 'Marketing automation', text: 'Meta ads with AI-made copy and posters in seven languages, created through the Marketing API; Arabic and English B2B email campaigns with opt-out handling and UTM links; and app links that open the right app store on any phone, even inside Instagram and TikTok.', chips: ['Meta ads', 'Email', 'App links'], url: '' },
]

export const websites = [
  { name: 'Medical supplies B2B website', text: 'Product catalogue for labs and clinics, with quote requests that land in the CRM as Leads and Opportunities.', shot: '/shots/med.webp', host: 'arwa-medical.github.io', url: 'https://arwa-medical.github.io' },
  { name: 'Wholesale supplier website', text: 'Shops search the catalogue, build a product list and send it for a quotation.', shot: '/shots/whs.webp', host: 'ksa-wholesale.github.io', url: 'https://ksa-wholesale.github.io' },
  { name: 'erppluss landing site', text: 'The website of the ERP SaaS, with plans, pricing and demo booking.', shot: '/shots/erp.webp', host: 'erppluss.github.io', url: 'https://erppluss.github.io' },
  { name: 'RUWAQI Salla theme', text: 'An Arabic-first storefront theme for the Salla theme store, with its setup guide and support site in Arabic and English.', shot: '/shots/ruw.webp', host: 'asifashi.github.io/ruwaqi', url: '/ruwaqi/' },
]

export const integrations = [
  { k: 'Commerce', v: ['Amazon SP-API', 'noon', 'Trendyol', 'Salla API', 'Shopify'] },
  { k: 'Payments & billing', v: ['Paddle', 'Tabby', 'Tamara', 'Moyasar'] },
  { k: 'Maps & data', v: ['HERE Maps', 'Google Places', 'Saudi National Address'] },
  { k: 'Messaging & marketing', v: ['Meta Marketing API', 'Meta product catalogues', 'Meta, Snapchat and TikTok pixels', 'WhatsApp Cloud API', 'Zoho Mail', 'Google Search Console'] },
  { k: 'Shipping & devices', v: ['SMSA', 'Aramex', 'ZKTeco biometrics'] },
  { k: 'Compliance', v: ['ZATCA Phase 2 e-invoicing', 'GOSI', 'WPS'] },
]

export const jobs2: Job[] = [
  {
    org: 'Arwa Abdullah Mohammed Alraba Trading (SmartBest)', role: 'Lead Software Engineer', place: 'Riyadh', when: '09/2024 \u2013 Present',
    points: [
      'Built and run the online stores smartbest.co (website and mobile apps) and 24souk.com.',
      'Lead the company\u2019s ERPNext platform: seven custom Frappe apps, POS, CRM, HR, accounting and stock.',
      'Built the marketplace integration layer for Amazon.sa, noon, Trendyol and Salla, with automatic billing and a packing app.',
      'Built the marketing stack: a Meta business app with pixel and product catalogue, and campaigns created through the Marketing API with AI-made copy, posters and video in seven languages.',
      'Built the medical-supplies and wholesale B2B websites, with quote requests flowing into the CRM.',
      'Design and run the infrastructure on Oracle Cloud and AWS, including releases, backups, monitoring and security.',
    ],
  },
  {
    org: 'Technosoft Trading W.L.L', role: 'MERN Stack Developer', place: 'Doha', when: '09/2023 \u2013 08/2024',
    points: ['Designed and built the Bizify EPOS system (React, Node.js, MongoDB, MySQL) for sales, inventory and billing.', 'Deployed client systems on AWS with custom admin panels and cut downtime by 30% through VPS support.'],
  },
  {
    org: 'Limrasoftech Pvt. Ltd', role: 'Full Stack Developer', place: 'Bengaluru', when: '03/2022 \u2013 08/2023',
    points: ['E-commerce platforms for clients in India and the Gulf, including 6amMart for a Saudi client on the App Store and Play Store, and a Shopify store.'],
  },
  {
    org: 'Limrasoftech Pvt. Ltd', role: 'PHP Developer', place: 'Bengaluru', when: '01/2021 \u2013 02/2022',
    points: ['PHP CMS and e-commerce solutions on MySQL for small and medium businesses.'],
  },
]

export const skills2: SkillGroup[] = [
  { k: 'Front end', v: ['React 19', 'Next.js 16', 'TypeScript', 'Vue 3', 'Tailwind CSS', 'Motion', 'Vite', 'PWA', 'Arabic RTL'] },
  { k: 'Back end', v: ['Python', 'Flask', 'Node.js', 'Frappe', 'REST APIs', 'Webhooks', 'OAuth', 'Background jobs'] },
  { k: 'Data', v: ['PostgreSQL', 'MariaDB', 'MySQL', 'SQLite', 'Redis', 'MongoDB', 'Prisma'] },
  { k: 'System design', v: ['Multi-tenant SaaS', 'API design', 'Event-driven sync', 'Queues & workers', 'Idempotency', 'Caching', 'Failover', 'Role-based access'] },
  { k: 'Cloud & DevOps', v: ['AWS EC2', 'Oracle Cloud ARM', 'Ubuntu / Linux', 'nginx', 'Docker', 'gunicorn', 'pm2', 'systemd', 'bash', 'Git', 'Let\u2019s Encrypt'] },
  { k: 'Security & quality', v: ['2FA', 'HMAC signatures', 'Hashed API keys', 'Rate limiting', 'Permission audits', 'Automated tests', 'Puppeteer'] },
  { k: 'AI', v: ['Claude API', 'Tool calling', 'AI agents', 'Human approval flows'] },
  { k: 'Marketing tech', v: ['AI ad creative', 'Multilingual campaigns', 'Campaign automation', 'Audience targeting', 'Email campaigns', 'UTM tracking', 'Smart app links', 'Technical SEO'] },
  { k: 'E-commerce', v: ['Salla themes', 'Storefront design', 'Shopify', 'Marketplaces', 'Payments', 'Shipping'] },
  { k: 'SaaS', v: ['Plans & credits', 'Paddle billing', 'Provisioning', 'Owner consoles', 'English & Arabic'] },
]
