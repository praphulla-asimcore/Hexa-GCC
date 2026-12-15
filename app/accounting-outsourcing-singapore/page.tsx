import AccountingLandingPage, { AccountingLandingContent } from '@/components/accounting-landing-page';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/accounting-outsourcing-singapore',
  'Accounting Outsourcing in Singapore: Dedicated Finance Teams | Hexa',
  'Dedicated accounting and finance professionals for Singapore companies and accounting firms: close, GST, CPF payroll, ECI and Form C support, and audit preparation, in your systems and under your review. Live in 10 days.');

// No Singapore market figures are published here yet. Add them only with a named source,
// as the Malaysia page does. Filing deadlines are the standard ACRA and IRAS ones; re-check yearly.
const content: AccountingLandingContent = {
  path: '/accounting-outsourcing-singapore',
  eyebrow: 'Finance & Accounting · Singapore',
  title: 'Accounting outsourcing for Singapore businesses and accounting firms',
  intro: 'Dedicated accounting and finance professionals who join your team, work inside your systems and methodology, and stay under your review. Live in 10 days, with 150+ accredited professionals ready to deploy from our Kathmandu centre.',
  audience: 'For regional CFOs and finance managers running Singapore entities, often alongside a wider Asia group, and for accounting firms who need preparation capacity for their clients. Start with one process, such as month-end close, GST or audit preparation, and two to four professionals.',
  boundary: 'Hexa never forms or signs an audit opinion and does not act as your filing agent unless agreed. Statutory, tax and sign-off responsibility stays with you, your directors and your appointed advisers. Returns are prepared for your review and submission.',
  scope: [
    'Bookkeeping, bank and ledger reconciliations, month-end close and group consolidation',
    'Accounts payable: supplier invoices, expense claims, vendor records and payment runs',
    'Billing and receivables, including InvoiceNow e-invoicing, cash matching and collections follow-up',
    'Payroll and statutory: CPF contributions, payroll journals and IR8A preparation',
    'Tax compliance: GST returns, ECI, Form C-S and Form C computations and supporting schedules',
    'Financial statements, XBRL preparation for ACRA, and PBC packs for your auditors',
    'FP&A: budgets, rolling forecasts, variance analysis, KPI dashboards, board and management packs',
    'Cash and group reporting: cash flow forecasts, intercompany settlement and multi-currency reporting',
  ],
  steps: [
    { title: 'Pick one process', body: 'Choose the process that hurts most, usually month-end close, GST or audit preparation, and agree the systems, calendar and reviewer.' },
    { title: 'Document it as we run it', body: 'Your team runs the process and writes desk procedures for it, mapping every step, exception and hand-off, so knowledge never sits with one person.' },
    { title: 'Automate from month three', body: 'If you choose, our AI and Automation team reviews the mapped process with you and builds automation around it from month four. It runs in your systems and belongs to you.' },
  ],
  context: {
    title: 'Singapore’s calendar does not move when your team is short.',
    intro: 'Every Singapore company carries the same recurring deadlines, on top of a monthly close. Missing them brings penalties and, for directors, personal exposure. Dedicated capacity keeps the calendar met without adding local headcount.',
    calendar: [
      { when: 'Every month', what: 'Close the books, and pay CPF contributions by the 14th of the following month' },
      { when: 'Each GST period', what: 'File the GST return within one month of the period end' },
      { when: 'Within 3 months of year end', what: 'File Estimated Chargeable Income (ECI) with IRAS' },
      { when: 'Within 7 months of year end', what: 'File the annual return with ACRA, with financial statements in XBRL where required' },
      { when: 'By 30 November', what: 'File Form C-S or Form C for the year of assessment' },
    ],
    calendarNote: 'Standard IRAS and ACRA deadlines for a private company. Your own dates depend on your financial year end and GST filing period.',
  },
  engineered: true,
  pricing: {
    title: 'Priced per professional, per month, all in.',
    intro: 'Four levels of experience, Junior (1 to 2 years) to Manager (7+ years), each priced well below the fully loaded cost of a Singapore hire. Ask for a quote for the team you need.',
    built: 'Salary and statutory costs, plus the Hexa management fee, plus office space and IT. Itemised on every invoice, as a fixed monthly rate or cost plus.',
    notes: [
      'Automation and AI agents: priced on request.',
      'Hexa replaces any professional who leaves, at no recruitment cost to you.',
    ],
  },
  local: [
    { title: 'The same reporting base', body: 'Singapore’s financial reporting standards are built on IFRS, and Nepal’s NFRS is converged with IFRS. Your team already speaks your accounting language before it learns your process.' },
    { title: 'Records stay in your systems', body: 'Work happens inside your systems through access you grant and can withdraw, so your records stay where your auditors and ACRA expect them. Nothing is copied to Hexa systems.' },
    { title: 'You hold the keys', body: 'Files are encrypted at rest, in transit and in use, each with its own AES-256 key managed by you. Managed devices only, USB blocked, and remote lock and wipe.' },
  ],
  questions: [
    { question: 'Can we start small?', answer: 'Yes. Most clients start with two to four professionals on one process, live within 10 days. By day 90 the work is judged on close day, filings on time and review points cleared. Then you scale, adjust or exit on 30 days’ notice.' },
    { question: 'Does outsourcing replace our Singapore reviewer or tax agent?', answer: 'No. Preparation support does not replace your directors’ responsibilities or your appointed auditor and tax agent. We agree who prepares, who reviews and who submits each return before work starts.' },
    { question: 'Can you support a group across Asia?', answer: 'Yes. Hexamatics Group operates in 10 markets, and our team has run Hexa’s own finance across 10 countries. Multi-entity, multi-currency close and consolidation is the work we do on our own books.' },
    { question: 'How do the working hours fit?', answer: 'Kathmandu is UTC+5:45, so the team overlaps with most of the Singapore working day.' },
  ],
};

export default function SingaporeAccountingPage() { return <AccountingLandingPage content={content} />; }
