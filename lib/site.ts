// Single source for site facts, navigation and page content.
// Every figure here must be verified against a source before it goes live
// (website plan v1.1, section 6).

export const SITE_URL = 'https://gcc.hexabusiness.com';
export const BOOKING_URL = 'https://calendar.app.google/eq4mJvdvNWXjK5du8';
export const CONTACT_EMAIL = 'praphulla@hexamatics.com';
export const WHATSAPP_URL = 'https://wa.me/9779851338099';

// Careers: open roles and the talent network are run on HexaHire.
export const HEXAHIRE_URL = 'https://hexahire.hexamatics.online';
export const JOBS_URL = `${HEXAHIRE_URL}/jobs`;
export const TALENT_NETWORK_URL = `${HEXAHIRE_URL}/join`;

export const GROUP_MARKET_COUNT = 10;
export const RETENTION = '89.2%';
export const ACCA_REF = '2000003846';
// Accredited professionals (ICAN, ACCA, ICAEW) on the bench in Kathmandu, ready to deploy.
export const READY_BENCH = '150+';
// From scoping call to the first professional working in your systems.
export const GO_LIVE = '7 to 10 days';
export const TARGET_MARKETS = 'Malaysia, Singapore, Australia, the UK, the US and across Asia';

// Market landing pages, linked from navigation, the footer and each other.
export const marketPages = [
  { label: 'Accounting for Malaysian businesses', href: '/accounting-outsourcing-malaysia', market: 'Malaysia', description: 'Dedicated teams, RM pricing, live in 10 days' },
  { label: 'Accounting for Singapore businesses', href: '/accounting-outsourcing-singapore', market: 'Singapore', description: 'Close, GST, payroll and audit preparation' },
  { label: 'Accounting for Australian firms', href: '/accounting-outsourcing-australia', market: 'Australia', description: 'Preparation support and review responsibilities' },
];

// Set to true once persistent file encryption is confirmed as running on Hexa's own
// file handling. While false, /security and /faq describe it as available on request
// and do not offer a live revocation demo.
export const FILE_ENCRYPTION_DEPLOYED = true;

export type NavLink = { label: string; href: string; description?: string };

export type ProductSlug = 'support' | 'delivery' | 'centre';

export type Product = {
  slug: ProductSlug;
  name: string;
  href: string;
  promise: string;
  definition: string;
  navLine: string;
  financeExample: string;
  technologyExample: string;
};

export const products: Product[] = [
  {
    slug: 'support',
    name: 'Hexa Support',
    href: '/support',
    promise: 'Extra capacity, working your way.',
    definition: 'Extra capacity you direct. You keep the process, we take the workload.',
    navLine: 'Extra capacity you direct',
    financeExample: 'Bookkeeping, reconciliations, AP and AR',
    technologyExample: 'Bug fixing, QA and application support',
  },
  {
    slug: 'delivery',
    name: 'Hexa Delivery',
    href: '/delivery',
    promise: 'A function run for you, to agreed service levels.',
    definition: 'A function we run to agreed service levels, with Hexa accountable for quality.',
    navLine: 'A function run to agreed service levels',
    financeExample: 'Full record-to-report, close, tax and payroll compliance',
    technologyExample: 'Feature delivery inside your product team',
  },
  {
    slug: 'centre',
    name: 'Hexa Centre',
    href: '/centre',
    promise: 'Your own shared services centre, without building one.',
    definition:
      'Your own shared services centre, run by Hexa: several functions, own leadership, governance, your brand.',
    navLine: 'Your own shared services centre, run by Hexa',
    financeExample: 'R2R, P2P and O2C, consolidation and an audit bench',
    technologyExample: 'An end-to-end product stream with technical leadership',
  },
];

export type ProcessArea = { name: string; description: string };

export type Tower = {
  slug: 'finance' | 'technology';
  name: string;
  href: string;
  navLine: string;
  promise: string;
  areas: ProcessArea[];
};

export const finance: Tower = {
  slug: 'finance',
  name: 'Finance & Accounting',
  href: '/finance',
  navLine: 'Record-to-report, payables, receivables, payroll and tax',
  promise: 'Finance and accounting shared services.',
  areas: [
    { name: 'Record-to-Report', description: 'Bookkeeping, reconciliations, month-end close and financial reporting.' },
    { name: 'Procure-to-Pay', description: 'Supplier invoices, expense claims, vendor records and payment runs.' },
    { name: 'Order-to-Cash', description: 'Billing, accounts receivable, cash application and collections follow-up.' },
    { name: 'Payroll and Statutory Compliance', description: 'Payroll processing, statutory deductions, filings and payroll journals.' },
    { name: 'Tax Compliance', description: 'Indirect and corporate tax workings, filing preparation and supporting schedules.' },
    { name: 'Audit Support', description: 'Working papers, schedules and audit preparation for accounting firms and their clients.' },
    { name: 'FP&A and Management Reporting', description: 'Management packs, budget against actual, forecasts and board reporting.' },
  ],
};

export const technology: Tower = {
  slug: 'technology',
  name: 'Technology',
  href: '/technology',
  navLine: 'Engineering, QA, cloud, data and application support',
  promise: 'Engineering capacity that ships inside your product, to your standards.',
  areas: [
    { name: 'Product Engineering', description: 'Web, mobile and platform features built in your codebase, against your roadmap.' },
    { name: 'QA and Test Automation', description: 'Test planning, manual testing and automation suites wired into your pipelines.' },
    { name: 'Cloud, DevOps and Managed Support', description: 'Infrastructure, CI/CD, monitoring and support to agreed response times.' },
    { name: 'Data, Analytics and AI Automation', description: 'Data pipelines, dashboards and automation of repeat operational work.' },
    { name: 'Application Maintenance and Support', description: 'Bug fixing, minor enhancements and support for the applications you run.' },
  ],
};

export const towers = [finance, technology];

export const included = [
  { name: 'Secure workspace', description: 'A controlled delivery centre with dual-network failover and backup power.' },
  { name: 'ISO 27001 controls', description: 'Information security controls certified to ISO 27001, applied to every engagement.' },
  { name: 'Engineered delivery', description: 'Desk procedures for your process, and an automation review with our AI engineers in month 3.' },
  { name: 'Quality review', description: 'Work is reviewed inside Hexa before it reaches you.' },
  { name: 'Replacement guarantee', description: 'If someone leaves, we replace them and run the handover.' },
  { name: 'Monthly governance report', description: 'Output, quality, risks and continuity, reported every month.' },
];

export const navigation: { label: string; href?: string; items?: NavLink[] }[] = [
  {
    label: 'About',
    items: [
      { label: 'About Hexa', href: '/about', description: 'Group story, credentials and controls' },
      { label: 'Leadership', href: '/leadership', description: 'Meet the people who lead Hexa' },
      { label: 'Why Nepal', href: '/why-nepal', description: 'Our primary delivery centre in Kathmandu' },
    ],
  },
  {
    label: 'Products',
    items: products.map((p) => ({ label: p.name, href: p.href, description: p.navLine })),
  },
  {
    label: 'Services',
    items: [
      ...towers.map((t) => ({ label: t.name, href: t.href, description: t.navLine })),
      ...marketPages.map(({ label, href, description }) => ({ label, href, description })),
      { label: 'Offshore accounting teams', href: '/offshore-accounting-teams', description: 'Dedicated capacity within your finance process' },
    ],
  },
  { label: 'Platform', href: '/hexa-intelligence' },
  { label: 'Security', href: '/security' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Careers', href: '/careers' },
];

export type CaseStudy = {
  id: string;
  tower: 'Finance' | 'Technology' | 'Workforce';
  market: string;
  clientType: string;
  title: string;
  problem: string;
  built: string;
  result: string;
  duration: string;
};

// Starting set from the plan (section 4.5). Anonymised, no size references.
export const caseStudies: CaseStudy[] = [
  {
    id: 'australian-software',
    tower: 'Technology',
    market: 'Australia',
    clientType: 'Software company, Sydney',
    title: 'Technology delivery centre built and run for an Australian software company',
    problem:
      'A lean product company needed more build capacity across engineering, data and QA without slowing its roadmap or expanding its local overheads.',
    built:
      'A dedicated technology delivery capability working full time in the client’s stack: product engineering, test automation, data and supporting finance back-office work, all backed by a replacement guarantee.',
    result: 'Capacity has grown in step with the roadmap, with the client adding new workstreams over time.',
    duration: 'Two years, ongoing',
  },
  {
    id: 'global-technology',
    tower: 'Technology',
    market: 'Global',
    clientType: 'Global technology company',
    title: 'Technology delivery centre built and operated for a global technology client',
    problem: 'The client wanted a dedicated delivery centre of its own without setting one up from scratch.',
    built:
      'Hexa designed, built and ran a customised delivery centre, including corporate structures, workspace and workforce.',
    result: 'A centre operated continuously to the client’s requirements for five years.',
    duration: 'Five years',
  },
  {
    id: 'cybersecurity',
    tower: 'Technology',
    market: 'International',
    clientType: 'Cybersecurity company',
    title: 'Development team for a cybersecurity company, stood up within twelve months',
    problem: 'The client needed an engineering capability in a new location, quickly, without creating a standalone legal entity.',
    built: 'A development team and a working engineering facility, operated under Hexa’s entity and governance.',
    result: 'Engineering capability live within twelve months, with no standalone legal entity required.',
    duration: 'Twelve months to stand up',
  },
  {
    id: 'malaysia-accounting',
    tower: 'Finance',
    market: 'Malaysia',
    clientType: 'Accounting and audit firms',
    title: 'Audit support for accounting firms in Malaysia',
    problem:
      'Malaysian accounting firms facing audit workloads that peak around statutory deadlines, with engagement teams stretched across clients.',
    built:
      'Audit support delivered from our Kathmandu delivery centre: working papers, lead schedules, reconciliations and audit preparation, completed inside each firm’s own systems and signed off through its own review process.',
    result: 'Firms take on peak-season audit work on schedule, with preparation handled before their engagement teams start fieldwork.',
    duration: 'Ongoing',
  },
  {
    id: 'public-sector',
    tower: 'Workforce',
    market: 'Public sector',
    clientType: 'National public sector programme',
    title: 'Workforce platform for a national public sector programme',
    problem: 'A mission-critical public programme needed a workforce operation run under strict payroll governance and statutory compliance.',
    built: 'A managed workforce platform covering payroll, statutory compliance and governance reporting.',
    result: 'Continuous operation of a mission-critical programme for almost five years.',
    duration: 'Almost five years',
  },
];

export const featuredCaseIds = ['australian-software', 'global-technology', 'malaysia-accounting'];

// Names, titles, one-liners, portraits and order exactly as in Hexa Company Profile 1.2,
// page 9. Portraits are cropped from that page, so replace them from the same source.
export const leadership = [
  {
    name: 'Dato Thiruchelvapalan',
    role: 'Chief Executive Officer, Founder',
    bio: 'Built Hexa from one office to seven markets.',
    photo: '/leadership/dato-thiruchelvapalan.jpg',
  },
  {
    name: 'Dato Thiruchandran',
    role: 'Advisor, Founder',
    bio: 'Co-founded Hexa in 2002. Twenty-three years with the group.',
    photo: '/leadership/dato-thiruchandran.jpg',
  },
  {
    name: 'Hj. Mazru Bin Mat Yusof',
    role: 'Chief Financial Officer',
    bio: 'Group finance, reporting and statutory compliance.',
    photo: '/leadership/mazru-bin-mat-yusof.jpg',
  },
  {
    name: 'Col (Rtd) Rambadan Singh',
    role: 'Operations Director',
    bio: 'Forty years running operations and large programmes.',
    photo: '/leadership/rambadan-singh.jpg',
  },
  {
    name: 'Ikhram Merican',
    role: 'Chief Revenue Officer',
    bio: 'Owns revenue and service delivery at group level.',
    photo: '/leadership/ikhram-merican.jpg',
  },
  {
    name: 'Faysal Aziz',
    role: 'Director of AI Engineering',
    bio: 'Builds the automation Hexa runs on. 12 patents.',
    photo: '/leadership/faysal-aziz.jpg',
  },
  {
    name: 'Ali Qureshi',
    role: 'Head of Finance',
    bio: 'Finance operations: billing, payroll funding, collections.',
    photo: '/leadership/ali-qureshi.jpg',
  },
  {
    name: 'Praphulla Subedi',
    role: 'Head of Nepal',
    bio: 'Runs the Kathmandu operation and its offshore teams.',
    photo: '/leadership/praphulla-subedi.jpg',
  },
  {
    name: 'Yanita Widyanti',
    role: 'Head of Sales, Indonesia',
    bio: 'Leads client relationships and growth in Indonesia.',
    photo: '/leadership/yanita-widyanti.jpg',
  },
  {
    name: 'Clarisse Ramirez',
    role: 'Head of HR, Philippines',
    bio: 'Runs employment and compliance in the Philippines.',
    photo: '/leadership/clarisse-ramirez.jpg',
  },
];

// Hexa Intelligence app suites, shown on /hexa-intelligence. Only list apps running in
// live operations today, for clients or across Hexamatics group companies
// (plan, section 4.4). `icon` is a key into the icon map on that page.
export type AutomationApp = { name: string; area: string; icon: string; description: string };
export type AutomationSuite = { id: string; name: string; intro: string; apps: AutomationApp[] };

export const automationSuites: AutomationSuite[] = [
  {
    id: 'finance-automation',
    name: 'Finance Automation',
    intro: 'Reporting, compliance, payroll, payables and audit, run with automation so your finance team reviews and decides instead of keying and chasing.',
    apps: [
      {
        name: 'HexaInsights',
        area: 'Multi-entity reporting',
        icon: 'insights',
        description:
          'Multi-entity profit and loss, balance sheet, cash flow and receivables ageing, with CFO-level executive summaries. IAS 21 compliant for multi-currency groups.',
      },
      {
        name: 'HexaComply',
        area: 'Compliance tracking',
        icon: 'comply',
        description:
          'Compliance tracking across group entities: deadlines monitored, documents held in one place and audit-ready reporting on what has been filed and what is due.',
      },
      {
        name: 'APEX',
        area: 'Payroll and consultant payments',
        icon: 'payroll',
        description:
          'Payroll and consultant payment processing that takes the monthly payroll file through validation, approval, accounting, statutory filing and bank payment, with a full audit trail.',
      },
      {
        name: 'HexaFlow-AP',
        area: 'Accounts payable',
        icon: 'payables',
        description:
          'Purchase request to Zoho purchase order, structured and auditable: a full approval chain, OCR document matching, an immutable audit trail and no manual entry at any step, across multiple entities.',
      },
      {
        name: 'CLIO',
        area: 'Audit response automation',
        icon: 'audit',
        description:
          'Audit requests answered without the scramble: every auditor request logged, whether it arrives by email, WhatsApp or a call, answered from a catalogue of ranked evidence, signed off by a checker before it goes out, and watched afterwards so any change to delivered or audited figures is flagged.',
      },
    ],
  },
  {
    id: 'operation-automation',
    name: 'Operation Automation',
    intro: 'The work around the work: hiring, business development and signatures, each run as a tracked pipeline instead of inboxes and spreadsheets.',
    apps: [
      {
        name: 'HexaHire',
        area: 'Recruitment',
        icon: 'hire',
        description:
          'Recruitment from open role to hire: a public job board and careers widget, a candidate pipeline, a talent network candidates join once, and weekly recruitment KPIs. It runs the careers page on this site.',
      },
      {
        name: 'HexaOutreach',
        area: 'Business development outreach',
        icon: 'outreach',
        description:
          'Outreach run as a pipeline: lead lists imported in bulk, a guided work queue for every stage from first invitation to response, and live insight on conversion by market, role and team member.',
      },
      {
        name: 'HexaSign',
        area: 'Electronic signatures',
        icon: 'sign',
        description:
          'Electronic signatures for contracts and approvals: documents sent to signers in order, signature, date and text fields placed for each signer, and a clear record of who has signed.',
      },
    ],
  },
];
