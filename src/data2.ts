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
    name: 'Flywheel',
    kind: 'Full CRM platform (SaaS)',
    url: '',
    host: '',
    stack: 'Next.js 16 · React · TypeScript · Prisma · AWS',
    points: [
      'Sales reps can see leads, pipeline stages, follow-ups and voice notes on one customer timeline in English or Arabic.',
      'Teams manage calls, transfer leads with reasons, track enquiries, manage leave and receive notifications.',
      'Owners can compare conversion rates, check overdue follow-ups and review activity logs.',
      'WhatsApp campaigns support spin-wheel rewards, coupons, referrals and prize draws recorded to MP4.',
      'Self-service signup, plans and an admin console are live. A shared WhatsApp Cloud API inbox is in development.',
    ],
  },
  {
    id: 'erp',
    name: 'erppluss',
    kind: 'Cloud ERP for Saudi businesses',
    url: 'https://erppluss.github.io',
    host: 'erppluss.github.io',
    shot: '/shots/erp.webp',
    stack: 'Frappe 16 · ERPNext · Python · Jinja · Oracle Cloud ARM',
    points: [
      'Each customer gets an ERPNext v16 site with plans and add-ons starting at 150 SAR per month.',
      'English and Arabic front end with POS, invoicing, HR and payroll, and automated ZATCA Phase 2 onboarding.',
      'Owner console with one-time signed logins, plan gating in one permission hook and a one-command deployment kit.',
      'An AI assistant on the Claude API with 13 business tools drafts sales, purchases and expenses for a person to approve.',
      '93/93 automated test groups pass on v16.60.',
    ],
  },
  {
    id: 'salla',
    name: 'Salla Wheel',
    kind: 'Salla marketplace app',
    url: '',
    host: '',
    stack: 'Next.js · Prisma · PostgreSQL · Salla OAuth',
    points: [
      'After a merchant installs the app, shoppers can spin a wheel on the storefront to add a Salla coupon to their cart.',
      'OAuth with token refresh, HMAC-verified webhooks, abuse controls and a 7 KB widget.',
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
      'Electronics, home and lifestyle store with a website and mobile apps that bring over 95% of the company\u2019s digital sales.',
      'I redesigned the Salla store with swipeable category and product rows and a flash-sale section.',
      'Flash-sale automation and catalogue management through the Salla API.',
      'Tabby and Tamara payments, SMSA and Aramex shipping, and Meta, Snapchat and TikTok pixels.',
      'Meta ads run from code: the Marketing API builds each campaign, and AI writes the copy and posters in seven languages.',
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
  { name: 'Marketplace integrations', text: 'Orders from Amazon.sa, noon, Trendyol and Salla flow into ERPNext for automatic invoicing. Each order has a unique key to prevent duplicates.', chips: ['Amazon SP-API', 'noon', 'Trendyol', 'Salla'], url: '' },
  { name: 'One catalogue, every channel', text: '5,000+ wholesale products with photos, cartons and barcodes, listed on Salla, Trendyol, noon and Amazon through their APIs.', chips: ['REST APIs', 'Listings'], url: '' },
  { name: 'RUWAQI Salla theme', text: 'An Arabic-first storefront theme built for the Salla theme store, with its own setup guide and support site.', chips: ['Salla Twig', 'RTL'], url: '/ruwaqi/' },
  { name: 'Meta ads, built with AI', text: 'A Meta business app connects the store\u2019s pixel and product catalogue. Campaigns are created through the Marketing API, with AI-written copy and posters in seven languages, and go live only after approval.', chips: ['Marketing API', 'Pixel', 'AI creative'], url: '' },
  { name: 'Marketing automation', text: 'Arabic and English B2B email campaigns with paced sending, opt-out handling and UTM links, plus app links that open the App Store, Google Play or AppGallery on any phone, even inside Instagram and TikTok.', chips: ['Email', 'UTM', 'App links'], url: '' },
  { name: 'Earlier e-commerce builds', text: 'The 6amMart delivery platform for a Saudi client on the App Store and Play Store, the Bizify EPOS (React, Node.js, MongoDB) and the TheCorpsol Shopify store.', chips: ['6amMart', 'EPOS', 'Shopify'], url: '' },
]

export const websites = [
  { name: 'Medical supplies B2B website', text: 'Product catalogue for labs and clinics, with quote requests that land in the CRM as Leads and Opportunities.', shot: '/shots/med.webp', host: 'arwa-medical.github.io', url: 'https://arwa-medical.github.io' },
  { name: 'Wholesale supplier website', text: 'Shops browse over 5,000 products across 24 categories and send a list for a quotation.', shot: '/shots/whs.webp', host: 'ksa-wholesale.github.io', url: 'https://ksa-wholesale.github.io' },
  { name: 'erppluss landing site', text: 'The website of the ERP SaaS, with plans, pricing and demo booking.', shot: '/shots/erp.webp', host: 'erppluss.github.io', url: 'https://erppluss.github.io' },
  { name: 'RUWAQI theme support site', text: 'Setup guide and support pages for the Salla theme, in Arabic and English.', shot: '/shots/ruw.webp', host: 'asifashi.github.io/ruwaqi', url: '/ruwaqi/' },
]

export const integrations = [
  { k: 'Commerce', v: ['Amazon SP-API', 'noon', 'Trendyol', 'Salla API', 'Salla OAuth', 'Shopify'] },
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
      'Built and run the online stores smartbest.co (website and mobile apps, over 95% of digital sales) and 24souk.com.',
      'Run three ERPNext sites with seven custom apps, POS at five branches, CRM, HR, accounting and stock management.',
      'Built the marketplace integration layer for Amazon.sa, noon, Trendyol and Salla, with automatic billing and a packing app.',
      'Built the marketing stack: a Meta business app with pixel and product catalogue, and campaigns created through the Marketing API with AI-made copy, posters and video in seven languages.',
      'Built B2B websites for the medical and wholesale divisions, with quote requests flowing into the CRM.',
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
  { k: 'Marketing tech', v: ['Meta Marketing API', 'Meta pixel & catalogues', 'AI ad creative', 'Multilingual campaigns', 'WhatsApp Cloud API', 'Email campaigns', 'UTM tracking', 'Smart app links', 'Technical SEO'] },
  { k: 'E-commerce', v: ['Salla themes & apps', 'Shopify', 'Marketplaces', 'Payments', 'Shipping', 'Pixels & ads'] },
  { k: 'SaaS', v: ['Plans & credits', 'Paddle billing', 'Provisioning', 'English & Arabic', 'SEO', 'ERPNext'] },
]
