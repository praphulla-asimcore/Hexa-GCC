import AccountingLandingPage, { AccountingLandingContent } from '@/components/accounting-landing-page';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata('/accounting-outsourcing-malaysia',
  'Accounting Outsourcing in Malaysia: Dedicated Finance Teams from RM 1,800 | Hexa',
  'Dedicated accounting and finance professionals for Malaysian companies and audit firms, working in your systems and under your review. Live in 10 days, from RM 1,800 a month, with a 90-day pilot.');

// Figures and sources follow the Finance GCC client deck (December 2026). Re-check the
// market figures and the local-hire comparison against new MIA, LHDN and DOSM releases.
const content: AccountingLandingContent = {
  path: '/accounting-outsourcing-malaysia',
  eyebrow: 'Finance & Accounting · Malaysia',
  title: 'Accounting outsourcing for Malaysian businesses and audit firms',
  intro: 'Dedicated accounting and finance professionals who join your team, work inside your systems and methodology, and stay under your review. Live in 10 days, from RM 1,800 a month, with 150+ accredited professionals ready to deploy.',
  audience: 'For CFOs and finance managers who need the close, payroll and filings done on time, and for accounting and audit firms who need the same work done for their clients. Start with one process, such as month-end close or audit preparation, and two to four professionals.',
  boundary: 'Hexa never forms or signs an audit opinion. Statutory and sign-off responsibility stays with you, and with your firm’s partners, at all times. Tax computations and filings are prepared for your review and submission.',
  scope: [
    'Bookkeeping, bank and ledger reconciliations, month-end close and consolidation',
    'Accounts payable: supplier invoices, expense claims, vendor records and payment runs',
    'Billing and receivables, including e-invoicing, cash matching and collections follow-up',
    'Payroll and statutory: EPF, SOCSO, EIS, PCB and payroll journals',
    'Tax compliance: SST, withholding tax, corporate tax computations and Form C support',
    'Financial statements and PBC packs for companies; working papers, vouching and sampling for audit firms',
    'FP&A: budgets, rolling forecasts, variance analysis, KPI dashboards, board and management packs',
    'Cash and group reporting: cash flow forecasts, daily bank positions, intercompany settlement',
  ],
  steps: [
    { title: 'Pick one process', body: 'Choose the process that hurts most, usually month-end close or audit preparation, and agree the systems, calendar and reviewer.' },
    { title: 'Document it as we run it', body: 'Your team runs the process and writes desk procedures for it, mapping every step, exception and hand-off, so knowledge never sits with one person.' },
    { title: 'Automate from month three', body: 'If you choose, our AI and Automation team reviews the mapped process with you and builds automation around it from month four. It runs in your systems and belongs to you.' },
  ],
  context: {
    title: 'Malaysia is set to fall about 13,500 accountants short while the work keeps growing.',
    intro: 'MIA reports the profession growing about 2.6% a year, against the government’s target of 60,000 accountants by 2030. The shortfall and the workload rise together, and every business feels both.',
    stats: [
      { figure: '~13,500', label: 'Accountants short of the 60,000 target by 2030, at today’s pace' },
      { figure: '6%', label: 'Of MIA members are under 30' },
      { figure: '1 in 3', label: 'MIA members are over 50' },
      { figure: '268,000', label: 'Businesses now issuing e-invoices, LHDN reports, with nearly 1.9 billion validated' },
    ],
    calendar: [
      { when: 'Every month', what: 'Close the books' },
      { when: 'Within 6 months', what: 'Circulate the accounts' },
      { when: 'Within 30 days', what: 'Lodge them with SSM' },
    ],
    calendarNote: 'Companies Act 2016, s.258 and s.259.',
    strain: [
      { text: 'Accounting firms are losing experienced staff they struggle to replace.', source: 'The Edge Malaysia, September 2026' },
      { text: 'The shortfall is delaying audits and financial reporting.', source: 'The Vibes, March 2026' },
      { text: 'SSM has extended its 2026 programme to clear overdue company filings.', source: 'SSM, reported by The Star, October 2026' },
    ],
    sources: 'MIA membership statistics (August 2025) and media statement (March 2026); Government of Malaysia, Economic Transformation Programme target, reaffirmed by ACCA and MOE (Bernama, September 2026); LHDN e-invoicing adoption (The Star, October 2026); Companies Act 2016 s.258 and s.259 (SSM); The Edge Malaysia (September 2026); The Vibes (March 2026). The 13,500 shortfall is a Hexa projection at MIA’s 2.6% average annual growth.',
  },
  engineered: true,
  pricing: {
    title: 'From RM 1,800 a month, about 60% below a local hire.',
    intro: 'A starting price per professional, all in. Senior and Manager professionals are the hardest to hire and keep locally. Ours are live in 10 days, and Hexa replaces them if they leave.',
    tiers: [
      { level: 'Junior', experience: '1 to 2 years', price: 'RM 1,800' },
      { level: 'Mid', experience: '3 to 5 years', price: 'RM 2,500' },
      { level: 'Senior', experience: '5 to 7 years', price: 'RM 4,500' },
      { level: 'Manager', experience: '7+ years', price: 'RM 7,400' },
    ],
    comparison: [
      { level: 'Junior', local: 'RM 4,470', hexa: 'RM 1,800', saving: '60%' },
      { level: 'Mid', local: 'RM 7,040', hexa: 'RM 2,500', saving: '64%' },
    ],
    built: 'Salary and statutory costs, plus the Hexa management fee, plus office space and IT. Itemised on every invoice, as a fixed monthly rate or cost plus.',
    notes: [
      'Automation and AI agents: priced on request.',
      'Festival allowance billed separately.',
      'Local hire is the median monthly wage plus employer EPF, SOCSO, EIS and HRD Corp levy.',
    ],
    sources: 'DOSM Salaries & Wages Survey Report 2025 (21 September 2026), median monthly wage: technicians and associate professionals RM 3,852 (Junior), professionals RM 6,124 (Mid); employer EPF 13% up to RM 5,000 and 12% above (MIDA), SOCSO 1.75% and EIS 0.2% (PERKESO), HRD Corp levy 1%. Hexa pricing, December 2026.',
  },
  local: [
    { title: 'Records stay in Malaysia', body: 'Your records never leave your systems, so they stay available for your auditors and SSM (Companies Act 2016, s.245).' },
    { title: 'Trained for Malaysian work', body: 'Nepal’s NFRS is converged with IFRS, the same base as MFRS. Hexa trains every professional in Malaysian taxation from ten years of running our own Malaysian entities, and requires English proficiency for every client team.' },
    { title: 'You hold the keys', body: 'Files are encrypted at rest, in transit and in use, each with its own AES-256 key managed by you. Managed devices only, USB blocked, and remote lock and wipe.' },
  ],
  questions: [
    { question: 'Can we start small?', answer: 'Yes. Most clients start with two to four professionals on one process, live within 10 days. By day 90 the work is judged on close day, filings on time and review points cleared. Then you scale, adjust or exit on 30 days’ notice.' },
    { question: 'Do you work for audit firms?', answer: 'Yes. For accounting and audit firms we prepare working papers, vouching and sampling, and PBC support for your clients, inside your systems and through your review. Hexa never forms or signs an audit opinion.' },
    { question: 'Can the team work in our accounting software?', answer: 'Yes. The team works inside your systems through access you grant and can withdraw. Name your platforms during scoping so we shortlist professionals with the right experience.' },
    { question: 'What happens if someone leaves?', answer: 'Hexa carries recruitment, retention and replacement. If a professional leaves or is not the right fit, we replace them and carry the handover, using the desk procedures written for your process.' },
    { question: 'Can we see the centre?', answer: 'Yes. Visit our Finance Centre of Excellence in Kathmandu, Hexa’s own building, or join a video call from the floor.' },
  ],
};

export default function MalaysiaAccountingPage() { return <AccountingLandingPage content={content} />; }
