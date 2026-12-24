import type { ArchSystem, OpsItem } from './types'

const platform: ArchSystem = {
  id: 'platform',
  name: 'Production ERP platform',
  tag: '3 live ERPNext sites',
  summary: 'Three ERPNext sites connect five retail branches, the office and warehouse staff to marketplaces, ZATCA and a second accounting system.',
  layers: [
    { title: 'Users & devices', nodes: [{ t: '5 branch tills', s: 'POS sales apps' }, { t: 'Office & accounts', s: 'ERPNext desk' }, { t: 'Phone apps', s: 'packing, HR (PWA)' }, { t: 'Fingerprint devices', s: 'ZKTeco push' }] },
    { title: 'Edge', nodes: [{ t: 'nginx', s: 'HTTP/2 + SSL' }, { t: '2FA login', s: 'for every user' }, { t: 'Token auth', s: 'for machines' }] },
    { title: 'Frappe bench', nodes: [{ t: 'Web workers', s: 'gunicorn' }, { t: 'Realtime', s: 'socket.io' }, { t: 'Background jobs', s: 'RQ workers + scheduler' }, { t: '7 custom apps', s: 'on ERPNext + Frappe HR' }] },
    { title: 'Data', nodes: [{ t: 'MariaDB', s: 'tuned, slow-query log' }, { t: 'Redis', s: 'cache + job queues' }, { t: 'Backups', s: 'before every release' }] },
    { title: 'Connected systems', nodes: [{ t: 'ZATCA Phase 2', s: 'clearance + reporting' }, { t: 'Marketplaces', s: 'Amazon, noon, Trendyol, Salla' }, { t: 'Mirror system', s: 'dual sync' }, { t: 'Zoho Mail', s: 'approvals, statements' }] },
  ],
  notes: [
    'I keep business rules in separate Frappe apps and hooks so ERPNext can be upgraded independently.',
    'Background workers handle syncing, billing, email and reporting while cashiers continue taking orders.',
    'Device tokens let integrations run separately from two-factor logins for staff.',
    'I used the MariaDB slow-query log to identify 18 uncached report widgets and moved them to a separate dashboard.',
  ],
}

const sync: ArchSystem = {
  id: 'sync',
  name: 'Dual sync',
  tag: 'Event-driven and idempotent',
  summary: 'Every document submitted or cancelled in the main system is copied to a second mirror system, without slowing anyone down.',
  layers: [
    { title: 'Main system', nodes: [{ t: 'Submit / cancel', s: 'document hooks' }, { t: 'Sync Queue', s: 'outbox, saved with the document' }] },
    { title: 'Workers', nodes: [{ t: 'Background job', s: 'RQ, picked up by the scheduler' }, { t: 'Retries', s: 'with a full sync log' }] },
    { title: 'Transport', nodes: [{ t: 'REST over HTTPS', s: 'JSON payload' }, { t: 'Token auth', s: 'service user' }] },
    { title: 'Mirror system', nodes: [{ t: 'Idempotency check', s: 'one source, one copy' }, { t: 'Account mapping', s: 'per company, by account number' }, { t: 'Insert + submit', s: 'stock, accounts, payments' }] },
  ],
  notes: [
    'The till saves the sale and an outbox record together. A worker sends it to the mirror.',
    'Idempotency keys prevent retries from creating a second document.',
    'Each company maps its accounts and cost centres by number.',
    'Force-sync and a full log let accountants fix and resend anything themselves.',
  ],
}

const market: ArchSystem = {
  id: 'market',
  name: 'Marketplace billing',
  tag: 'Webhooks + scheduled pulls',
  summary: 'Orders from four marketplaces become invoices in ERPNext automatically, and the warehouse packs them from a phone.',
  layers: [
    { title: 'Channels', nodes: [{ t: 'Amazon.sa', s: 'Selling Partner API' }, { t: 'noon' }, { t: 'Trendyol' }, { t: 'Salla', s: 'OAuth app' }] },
    { title: 'Intake', nodes: [{ t: 'Signed webhooks', s: 'HMAC verified' }, { t: 'Scheduled pulls', s: 'catch anything missed' }, { t: 'Encrypted keys', s: 'per channel' }] },
    { title: 'Processing', nodes: [{ t: 'Unique order key', s: 'one order, one invoice' }, { t: 'Auto billing', s: 'invoice + payment' }, { t: 'Returns', s: 'credit note per order' }] },
    { title: 'ERPNext', nodes: [{ t: 'Stock + accounts', s: 'per warehouse' }, { t: 'ZATCA e-invoice', s: 'on every invoice' }] },
    { title: 'Warehouse', nodes: [{ t: 'Packing app', s: 'photos, missing-item reasons' }, { t: 'Biller alerts', s: 'nothing left unbilled' }] },
  ],
  notes: [
    'A unique order key prevents a second invoice if the same order arrives twice.',
    'Webhooks for speed, scheduled pulls for safety.',
    'The service encrypts stored keys and checks each webhook signature before processing the order.',
    'One catalogue of 5,012 wholesale items pushed to every channel through their APIs.',
  ],
}

const saas: ArchSystem = {
  id: 'saas',
  name: 'Business Hub SaaS',
  tag: 'Multi-tenant ERPNext v16',
  summary: 'Each Saudi business gets a dedicated ERPNext site with an AI assistant. Owners manage stores, plans and add-ons in one console.',
  layers: [
    { title: 'Customers', nodes: [{ t: 'Owners & staff', s: 'English / Arabic, phone + desktop' }, { t: 'POS tills', s: 'per branch' }, { t: 'Owner console', s: 'stores, plans, add-ons' }] },
    { title: 'Edge', nodes: [{ t: 'Wildcard nginx', s: 'no reload per new store' }, { t: 'Let\u2019s Encrypt SSL', s: 'issued automatically' }] },
    { title: 'Platform', nodes: [{ t: 'saas_platform', s: 'on every store' }, { t: 'saas_control', s: 'console + provisioning' }, { t: 'Plan gating', s: 'one permission hook' }] },
    { title: 'Data', nodes: [{ t: 'One database per store', s: 'MariaDB' }, { t: 'Redis', s: 'cache + queues' }, { t: 'Backups + health', s: 'nightly / every 30 min' }] },
    { title: 'Services', nodes: [{ t: 'ZATCA Phase 2', s: 'automated onboarding' }, { t: 'Claude API', s: 'AI assistant with tools' }, { t: 'E-mail', s: 'statements, alerts' }] },
  ],
  notes: [
    'Separate databases keep customer records isolated and let me back up or move a single store.',
    'Sign-up to a ready store in under 2 minutes, built by a background provisioning job.',
    'Owners access each store through a one-time HMAC-signed link.',
    'An AI assistant with 13 tools drafts sales, purchases and expenses for a person to approve.',
  ],
}

const msa: ArchSystem = {
  id: 'msa',
  name: 'MyShortAddress',
  tag: 'Multi-tenant SaaS + public API',
  summary: 'MyShortAddress turns map locations into Saudi address data. A shared cache and usage limits control the cost of each lookup.',
  layers: [
    { title: 'Clients', nodes: [{ t: 'Web app', s: 'English / Arabic' }, { t: 'Bulk upload', s: 'CSV files' }, { t: 'REST API', s: '/api/v1, samples in 8 languages' }] },
    { title: 'Edge', nodes: [{ t: 'nginx', s: 'SSL' }, { t: 'Rate limits', s: 'per company + per IP' }] },
    { title: 'Application', nodes: [{ t: 'Flask on gunicorn', s: 'systemd service' }, { t: 'Auth', s: 'JWT sessions, hashed API keys' }, { t: 'Credits & plans', s: 'shared per company' }] },
    { title: 'Data & jobs', nodes: [{ t: 'SQLite', s: 'companies, lookups, credits' }, { t: 'Lookup cache', s: 'checked first' }, { t: 'Bulk worker', s: 'paced, own service' }] },
    { title: 'Providers', nodes: [{ t: 'HERE', s: 'main + backup key' }, { t: 'OpenStreetMap', s: 'free fallback' }, { t: 'Paddle', s: 'plans + top-up packs' }] },
  ],
  notes: [
    'The API checks the cache first and calls a paid provider only for new addresses.',
    'Automatic failover between two HERE keys, a free fallback and a spending cap.',
    'API keys are stored only as SHA-256 hashes and shown once.',
    'Rate limits live in the database, so they hold across every gunicorn worker.',
  ],
}

const fly: ArchSystem = {
  id: 'fly',
  name: 'Flywheel CRM',
  tag: 'Multi-tenant Next.js app',
  summary: 'Teams share a CRM application. Each request checks the user’s role and company before accessing records.',
  layers: [
    { title: 'Users', nodes: [{ t: 'Sales team', s: 'English / Arabic' }, { t: 'Telecallers', s: 'call workspace' }, { t: 'Shoppers', s: 'public campaign links' }] },
    { title: 'Edge', nodes: [{ t: 'nginx', s: 'SSL' }, { t: 'Role-based access', s: 'platform, owner, staff' }] },
    { title: 'Application', nodes: [{ t: 'Next.js 16', s: 'React, TypeScript' }, { t: 'API routes', s: 'spins, links, uploads' }, { t: 'Plan limits', s: 'checked on the server' }] },
    { title: 'Data', nodes: [{ t: 'Prisma ORM', s: 'typed queries' }, { t: 'SQLite', s: 'every row scoped by company' }, { t: 'Uploads', s: 'voice notes, photos' }] },
    { title: 'Hosting', nodes: [{ t: 'pm2 / systemd', s: 'process manager' }, { t: 'AWS EC2', s: 'arm64' }] },
  ],
  notes: [
    'Queries are scoped to each company to keep customer records private.',
    'Plan limits for customers, wheels, links and seats are checked on the server.',
    'Public links use unique tokens. Suspending a company immediately disables its links.',
    'An activity log of every action feeds owner reports and audits.',
  ],
}

const ads: ArchSystem = {
  id: 'ads',
  name: 'Meta ads with AI',
  tag: 'Marketing API + AI creative',
  summary: 'The store is connected to Meta through its own business app. AI writes the copy and builds the posters, code creates the campaigns, and a person approves every launch.',
  layers: [
    { title: 'Inputs', nodes: [{ t: 'Product photos', s: 'from the store' }, { t: 'Prices + links', s: 'Salla product pages' }, { t: 'Owner videos', s: 'presenter clips' }] },
    { title: 'AI creative', nodes: [{ t: 'Ad copy', s: '7 languages' }, { t: 'Posters', s: '4:5 feed + 9:16 Stories' }, { t: 'Video', s: 'colour fix, price bar, end card' }] },
    { title: 'Marketing API', nodes: [{ t: 'Business app', s: 'system user token' }, { t: 'Campaigns', s: 'one ad set per language' }, { t: 'Review', s: 'created paused' }] },
    { title: 'Meta', nodes: [{ t: 'Pixel', s: 'optimised for purchases' }, { t: 'Product catalogue', s: 'store product ids' }, { t: 'Advantage+', s: 'audience + placements' }] },
    { title: 'Store', nodes: [{ t: 'smartbest.co', s: 'Salla' }, { t: 'UTM links', s: 'per campaign' }, { t: 'Results', s: 'purchases per ad' }] },
  ],
  notes: [
    'One ad set per language: Arabic, English, Hindi, Urdu, Bengali, Malayalam and Filipino.',
    'Each ad carries a 4:5 feed image and a 9:16 Stories and Reels image, so one ad fits every placement.',
    'Campaigns are created paused through the Marketing API and switched on only after a person approves them.',
    'Catalogue items share the store\u2019s product ids and every link carries UTM tags, so each sale traces back to its ad.',
  ],
}

export const systemsFrappe = [platform, sync, market, saas]
export const systemsStack = [msa, saas, market, fly, ads]

const deploy: OpsItem = { title: 'Deployment kit', stat: '~70 s', statLabel: 'to update or roll back a server', text: 'Install, update, rollback, backup, restore, health, SSL and hardening scripts for Ubuntu servers, with versioned releases and SHA-256 checksums.', chips: ['bash', 'versioned releases', 'rollback'] }
const tests: OpsItem = { title: 'Tested before it ships', stat: '93', statLabel: 'automated test groups', text: 'A full server install rehearsed in a Docker container with systemd, plus API and browser tests (Puppeteer) that run before a release goes live.', chips: ['Docker', 'Puppeteer', 'API tests'] }
const monitor: OpsItem = { title: 'Monitoring & backups', stat: '30 min', statLabel: 'between health checks', text: 'Nightly backups with tested restores, health checks, error-log and failed-job checks, and a daily automated test report.', chips: ['backups', 'health checks', 'alerts'] }
const security: OpsItem = { title: 'Security', stat: '2FA', statLabel: 'for every ERP user', text: '2FA on 3 production sites, HMAC-signed webhooks and logins, API keys hashed at rest, encrypted secrets, rate limits and permission audits.', chips: ['2FA', 'HMAC', 'rate limits'] }
const perf: OpsItem = { title: 'Performance', stat: '18', statLabel: 'slow report widgets moved off the home page', text: 'MariaDB slow-query analysis and buffer-pool tuning, HTTP/2 and background jobs for heavy work, measured before buying bigger servers.', chips: ['slow-query log', 'HTTP/2', 'tuning'] }
const cloud: OpsItem = { title: 'Cloud & servers', text: 'Oracle Cloud (Riyadh and Jeddah, ARM64) and AWS EC2 on Ubuntu 24.04 and 26.04, with nginx, gunicorn, supervisor, pm2, systemd, Redis and Let\u2019s Encrypt. GitHub Pages for static sites.', chips: ['Oracle Cloud', 'AWS EC2', 'Ubuntu', 'nginx', 'Docker', 'systemd', 'Git'] }

export const opsItems = [deploy, tests, monitor, security, perf, cloud]
