export const person = {
  name: 'Asif Muhammed K',
  role: 'Senior Frappe / ERPNext Developer',
  place: 'Riyadh, Saudi Arabia',
  email: 'asifmuhammedkeethadath@gmail.com',
  linkedin: 'https://www.linkedin.com/in/asif-muhammed-k-a74584288',
  github: 'https://github.com/asifashi',
  cv: '/cv/Asif_Muhammed_K_CV.pdf',
  cvStack: '/cv/Asif_Muhammed_K_CV_Software_Engineer.pdf',
}

export type App = {
  id: string
  name: string
  tag: string
  line: string
  points: string[]
  chips: string[]
}

export const apps: App[] = [
  {
    id: 'pos',
    name: 'POS Sales Apps',
    tag: 'Vue 3 · Frappe · ERPNext POS',
    line: 'Till apps for retail shops, from barcode scan to a ZATCA-compliant receipt.',
    points: [
      'Barcode sales, returns, held sales, Sales Orders in the till and warranty certificates.',
      'Cash, card, bank transfer, split payments and Tabby and Tamara in-store BNPL.',
      'Shift close with denominations, cash transfer to office and a check against the mirror system.',
      'Price-list lock, minimum price, discount rules, sales person rules and oldest-expiry batch pick.',
    ],
    chips: ['ZATCA receipts', 'split payments', 'BNPL'],
  },
  {
    id: 'sync',
    name: 'Dual Sync App',
    tag: 'dual_sync_app · Python · RQ',
    line: 'Syncs documents from one ERPNext system to a second mirror system, automatically.',
    points: [
      'Copies invoices, payments, orders, receipts, journal entries, stock transfers and master data to the mirror system.',
      'Runs in the background on submit and cancel, so staff never wait.',
      'A full sync log lets accountants fix and resend any document themselves.',
    ],
    chips: ['on submit & cancel', 'idempotent', 'multi-company'],
  },
  {
    id: 'market',
    name: 'Marketplace, Billing & Packing',
    tag: 'Amazon · noon · Trendyol · Salla',
    line: 'Marketplace orders billed in ERPNext automatically and packed from a phone.',
    points: [
      'Orders from Amazon.sa, noon, Trendyol and Salla become ERPNext invoices automatically, with returns and credit notes.',
      'Warehouse staff pack orders in a phone app with photos and missing-item reasons, and billers get an alert when an item is missing or a packing changes.',
      'One product catalogue is listed on every marketplace through their APIs.',
    ],
    chips: ['Amazon SP-API', 'auto billing', 'packing app'],
  },
  {
    id: 'hub',
    name: 'erppluss Cloud ERP',
    tag: 'saas_platform · saas_control · Frappe 16',
    line: 'A cloud ERP with separate sites, plans and add-ons for each business.',
    points: [
      'Each business gets its own ERPNext site, created by an automatic provisioning job.',
      'English/Arabic RTL front end with POS, invoicing, HR, payroll and automated ZATCA onboarding.',
      'Owner console to manage every store, plan and add-on, with one-click login into any store.',
      'AI assistant on the Claude API that drafts sales, purchases and expenses for a person to approve.',
    ],
    chips: ['multi-tenant', 'AI assistant', 'RTL'],
  },
  {
    id: 'wh',
    name: 'Warehouse Management',
    tag: 'warehouse_hub · 3PL',
    line: 'A 3PL app for client goods, with its own portal and automatic monthly invoices.',
    points: [
      'Client portal, inbound and outbound requests, carton ledger, optional serials.',
      'Per-carton charges billed as Sales Invoices and emailed to the client.',
    ],
    chips: ['client portal', 'auto invoicing'],
  },
  {
    id: 'hr',
    name: 'HR Apps',
    tag: 'saudi_gov · Frappe HR · PWA',
    line: 'Saudi HR compliance, an employee app and biometric attendance.',
    points: [
      'GOSI, end-of-service, WPS bank salary files and a compliance dashboard.',
      'Staff use the app to request late arrivals or attach a medical report to a leave request.',
      'ZKTeco fingerprint punches feed automatic attendance in Frappe HR.',
    ],
    chips: ['GOSI', 'WPS', 'ZKTeco'],
  },
  {
    id: 'tools',
    name: 'Business Tools',
    tag: 'sb_custom · Script Reports',
    line: 'Reports, live dashboards and the small tools a business runs on.',
    points: [
      'Product Performance Matrix, Branch, Sales Person, User Activity, Salary and VAT reports.',
      'Live sales, branch and operations dashboards.',
    ],
    chips: ['Script Reports', 'dashboards'],
  },
]

export const modules = [
  { name: 'CRM', text: 'Website enquiry and quote forms create Leads, Opportunities and ToDos automatically, and sales persons are allocated by customer.' },
  { name: 'HR & Payroll', text: 'Shifts, holiday lists, automatic attendance, Saudi leave types, salary components, leave deductions and payroll by cost centre.' },
  { name: 'Accounts & VAT', text: 'Chart of accounts restructure, cost centres per branch, VAT setup and returns, cheques under collection and expense entries with VAT.' },
  { name: 'Stock & Warehouses', text: 'Central warehouse with sub-warehouses, a return warehouse, batch and expiry tracking, shop-to-shop transit transfers and daily cycle counts.' },
  { name: 'Workflows & Approvals', text: 'CFO cash and cancellation approvals with reason prompts, approval for sales below a minimum gross profit, enforced on bulk actions too.' },
  { name: 'Email Automation', text: 'Zoho Mail on every site, per-user send-as, approval-needed emails, automatic client statements, notifications and 2FA codes.' },
  { name: 'Controls & Security', text: 'A delete lock on submitted documents, negative-stock guards, counted-item locks and locked-down guest endpoints.' },
]

export const jobs = [
  {
    org: 'Arwa Abdullah Mohammed Alraba Trading (SmartBest)', role: 'Lead Software Engineer', place: 'Riyadh', when: '09/2024 \u2013 Present',
    points: [
      'Own the company\u2019s multi-company ERPNext platform end to end: retail POS, e-commerce, warehouse, HR and accounting.',
      'Created 7 custom Frappe apps and implemented CRM, HR and Payroll, Accounts, Stock, workflows and email automation.',
      'Designed the architecture on Oracle Cloud and manage staged releases, backups, rollback, monitoring, performance tuning and two-factor authentication.',
      'Run ZATCA Phase 2 e-invoicing in production on every till and office invoice.',
      'Connected Amazon, noon, Trendyol and Salla to ERPNext with automatic billing and a packing app.',
      'Built and run the online stores smartbest.co (with mobile apps) and 24souk.com, and their marketing: Meta pixel and product catalogue, and Marketing API campaigns with AI-made ads in seven languages.',
    ],
  },
  {
    org: 'Technosoft Trading W.L.L', role: 'MERN Stack Developer', place: 'Doha', when: '09/2023 \u2013 08/2024',
    points: ['Built the Bizify EPOS (React, Node.js, MongoDB, MySQL).', 'Deployed on AWS with custom admin panels and reduced downtime by 30% through VPS support.'],
  },
  {
    org: 'Limrasoftech Pvt. Ltd', role: 'Full Stack Developer', place: 'Bengaluru', when: '03/2022 \u2013 08/2023',
    points: ['E-commerce platforms for clients in India and the Gulf, including 6amMart for a Saudi client on the App Store and Play Store.'],
  },
  {
    org: 'Limrasoftech Pvt. Ltd', role: 'PHP Developer', place: 'Bengaluru', when: '01/2021 \u2013 02/2022',
    points: ['PHP CMS and e-commerce solutions on MySQL for small and medium businesses.'],
  },
]

export const skills = [
  { k: 'Frappe Framework', v: ['Custom apps', 'DocTypes', 'Hooks', 'Whitelisted APIs', 'Permission hooks', 'Server & Client Scripts', 'Script Reports', 'Workflows', 'Print Formats', 'www pages', 'RQ jobs'] },
  { k: 'ERPNext & Frappe HR', v: ['Accounts', 'Multi-company', 'Stock', 'Selling', 'Buying', 'POS', 'CRM', 'HR', 'Payroll'] },
  { k: 'Saudi compliance', v: ['ZATCA Phase 2', 'VAT returns', 'GOSI', 'WPS', 'End-of-service', 'Labour-law leave'] },
  { k: 'System design', v: ['Multi-tenant SaaS', 'Event-driven sync', 'Outbox & queues', 'Idempotency', 'Webhooks', 'API design', 'Role-based access'] },
  { k: 'DevOps & cloud', v: ['bench', 'supervisor', 'nginx', 'gunicorn', 'Docker', 'Ubuntu / Linux', 'bash', 'Git', 'Oracle Cloud ARM', 'AWS'] },
  { k: 'Security & quality', v: ['2FA', 'HMAC signatures', 'Encrypted keys', 'Rate limiting', 'Permission audits', 'Automated tests', 'Puppeteer'] },
  { k: 'Front end', v: ['Vue 3', 'React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Jinja', 'PWA', 'Arabic RTL'] },
  { k: 'Back end & data', v: ['Python', 'Flask', 'Node.js', 'MariaDB', 'PostgreSQL', 'Redis', 'MongoDB', 'PHP'] },
  { k: 'AI', v: ['Claude API', 'Tool calling', 'AI agents', 'Human approval flows'] },
  { k: 'Marketing tech', v: ['Meta Marketing API', 'Meta pixel & catalogues', 'AI ad creative', 'Multilingual campaigns', 'WhatsApp Cloud API', 'Email campaigns', 'UTM tracking', 'Smart app links', 'Technical SEO'] },
]

export const beyond = [
  { name: 'MyShortAddress', kind: 'Saudi address SaaS', text: '800+ business accounts and paying subscribers. Web app, bulk upload and REST API.', shot: '/shots/msa.webp', host: 'myshortaddress.com', url: 'https://myshortaddress.com' },
  { name: '24souk.com', kind: 'Online store I built', text: 'Perfume and gift store on Salla with a custom storefront design.', shot: '/shots/souk.webp', host: '24souk.com', url: 'https://24souk.com' },
  { name: 'smartbest.co', kind: 'Online store I built', text: 'Salla store and mobile apps, with flash-sale automation and AI-made Meta ads.', shot: '/shots/sb.webp', host: 'smartbest.co', url: 'https://smartbest.co' },
]
