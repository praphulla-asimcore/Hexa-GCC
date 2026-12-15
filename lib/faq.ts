// FAQ page copy (hexa-security-faq-pages.md, page 2).
// A question with `confirm` set has a fact still waiting for sign-off. It is shown
// with a review note on local and preview builds, left out of production and of the
// FAQPage structured data. Delete `confirm` once the answer has been checked.

import { ACCA_REF, FILE_ENCRYPTION_DEPLOYED, RETENTION } from '@/lib/site';

export type Faq = {
  question: string;
  answer: string;
  points?: { term: string; text: string }[];
  link?: { label: string; href: string };
  confirm?: string;
};

export type FaqCategory = {
  id: string;
  label: string;
  title: string;
  items: Faq[];
  more?: { label: string; href: string };
};

export const faqCategories: FaqCategory[] = [
  {
    id: 'getting-started',
    label: 'Getting started',
    title: 'Getting started',
    items: [
      {
        question: 'Who is Hexa for?',
        answer:
          'Growing companies in Australia, the UK, the US and Asia that need finance or technology work done well without building a team locally.',
      },
      {
        question: 'How do we start?',
        answer:
          'Book a 20-minute call. We’ll discuss your work, recommend a product, and send a proposal. Most clients start small and grow from there.',
      },
      {
        question: 'How quickly can a team be in place?',
        answer:
          'Typically 2 to 3 weeks from signed proposal to the first team member working, depending on role and seniority.',
      },
      {
        question: 'Is there a pilot option?',
        answer: 'Yes. Many clients start with a 90-day pilot: one or two people on a defined scope, before scaling.',
      },
    ],
  },
  {
    id: 'products',
    label: 'Products',
    title: 'Products and engagement models',
    items: [
      {
        question: 'What’s the difference between Hexa Support and Hexa Delivery, and where does Hexa Centre fit?',
        answer: 'There are two products, and each sets how much of the work Hexa owns. Hexa Centre is not a product: it is how your team is structured as it scales.',
        points: [
          { term: 'Hexa Support', text: 'Extra capacity you direct. You keep the process; we take the workload.' },
          { term: 'Hexa Delivery', text: 'We run a function to agreed service levels, and Hexa is accountable for quality.' },
          {
            term: 'Hexa Centre',
            text: 'Not something you buy. When your Support or Delivery team grows across several functions, we organise it as your own centre, with its own leadership and governance, under your brand.',
          },
        ],
      },
      {
        question: 'Can we move between products?',
        answer:
          'Yes. That’s how the model is designed. Start with Support and move to Delivery as trust and scope grow, without changing partner. At scale, your team is organised as your own centre.',
      },
      {
        question: 'Do we manage the team, or do you?',
        answer: 'In Support, you direct day-to-day work. In Delivery, and once your team is organised as a centre, Hexa manages the team and answers to you for results.',
      },
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    title: 'Finance and accounting services',
    items: [
      {
        question: 'What finance work do you take on?',
        answer:
          'Record-to-report, procure-to-pay, order-to-cash, payroll and statutory compliance, month-end close, consolidation and audit support.',
      },
      {
        question: 'Which accounting systems do your teams use?',
        answer: 'Xero, MYOB, QuickBooks, NetSuite, Zoho Books and SAP. We work in your system, not ours.',
      },
      {
        question: 'Do you understand our country’s accounting and tax rules?',
        answer:
          'Our teams work to the standards and rules of the markets our clients operate in. Hexamatics Group has operated across 9 markets since 2002.',
      },
      {
        question: 'Are your accountants qualified?',
        answer: `Our finance team includes qualified and part-qualified professionals, and Hexa is an ACCA Approved Employer (ref ${ACCA_REF}).`,
      },
    ],
  },
  {
    id: 'technology',
    label: 'Technology',
    title: 'Technology services',
    items: [
      {
        question: 'What technology work do you take on?',
        answer:
          'Product engineering, QA and test automation, cloud and DevOps, managed support, data pipelines, analytics and automation.',
      },
      {
        question: 'Do your engineers work in our codebase and tools?',
        answer: 'Yes. They join your repositories, pipelines and tools, and work to your standards and roadmap.',
      },
      {
        question: 'Can you provide technical leadership, not just developers?',
        answer: 'Yes. As a technology team scales into its own centre, it includes technical leadership for an end-to-end product stream.',
      },
    ],
  },
  {
    id: 'people',
    label: 'People',
    title: 'People and team',
    items: [
      {
        question: 'How do you hire for our team?',
        answer:
          'We recruit for your specific roles. Every candidate first has a screening interview with us on the skills the role needs. We then shortlist and submit candidates to you, and you interview and approve the final choice.',
      },
      {
        question: 'What’s your staff retention?',
        answer: `${RETENTION} team retention in FY26. People stay, so knowledge of your work stays.`,
      },
      {
        question: 'What happens if someone leaves?',
        answer: 'Our replacement guarantee covers it, and documented procedures keep the handover smooth.',
      },
      {
        question: 'Will our team be dedicated to us?',
        answer: 'Yes, in every product. Team members are dedicated to your work, not shared across clients.',
      },
    ],
  },
  {
    id: 'security',
    label: 'Security',
    title: 'Security and data',
    more: { label: 'Read more about how we protect your data', href: '/security' },
    items: [
      {
        question: 'Does our data ever sit on Hexa systems?',
        answer: FILE_ENCRYPTION_DEPLOYED
          ? 'Not by default. Work happens in your systems. If a working copy is needed, it’s encrypted and covered by the same revocation and logging.'
          : 'Not by default. Work happens in your systems. If a working copy is needed, it can be protected with persistent file encryption, so you can log and revoke access to it.',
      },
      {
        question: 'Who can see our files?',
        answer: 'Only the named team members you approve. Every access to a protected file is logged.',
      },
      {
        question: 'What happens when someone leaves the team?',
        answer: 'Their system access is removed and file access can be revoked the same day.',
      },
      {
        question: 'What happens at the end of an engagement?',
        answer:
          'We return or delete your data as your contract specifies, and you can revoke every protected file from your own console.',
      },
      {
        question: 'Can we audit your controls?',
        answer: 'Yes. We share our ISO 27001 certificate and security brief, and we’ll complete your security questionnaire.',
      },
      {
        question: 'What certifications do you hold?',
        answer: 'ISO 27001 (information security) and ISO 9001 (quality).',
      },
      {
        question: 'Is file encryption included?',
        answer: 'Yes. Persistent file encryption is included in every engagement, from Hexa Support and Hexa Delivery through to a full centre.',
      },
    ],
  },
  {
    id: 'pricing',
    label: 'Pricing',
    title: 'Pricing and contracts',
    items: [
      {
        question: 'How is pricing structured?',
        answer:
          'Usually a monthly fee per team member, based on role and seniority. Delivery engagements, and teams organised as a centre, can be priced on scope and service levels.',
      },
      {
        question: 'What does the price include?',
        answer:
          'Payroll and statutory compliance for your team, dedicated office space, pantries, 24-hour security, and social and recreational activities for the team.',
      },
      {
        question: 'What’s the minimum commitment and notice period?',
        answer: 'The minimum term is 3 months, and the notice period is 30 days.',
      },
      {
        question: 'What currency do you invoice in?',
        answer:
          'You are invoiced by Hexamatics Nepal and pay by international bank transfer in your choice of currency, including US dollars, Australian dollars and Malaysian ringgit.',
      },
    ],
  },
  {
    id: 'nepal',
    label: 'Nepal',
    title: 'Why Nepal and working hours',
    items: [
      {
        question: 'Why is your delivery centre in Nepal?',
        answer:
          'Kathmandu has a deep pool of accounting and technology graduates, strong English skills and lower costs than most offshore locations.',
        link: { label: 'See the Why Nepal page for details', href: '/why-nepal' },
      },
      {
        question: 'How do working hours line up with ours?',
        answer:
          'Nepal (UTC+5:45) overlaps well with Australian business afternoons and UK mornings. For the US, work is briefed at the end of your day and returned by your next morning.',
      },
      {
        question: 'What about power, internet and continuity?',
        answer:
          'The delivery centre runs on two independent networks that fail over automatically, with its own backup power. When the centre cannot be used, the team works from home, covered by our data loss prevention system, as it did in September 2025 with every deliverable met. Through pandemics and disruption across several markets, payroll continued and filings were met.',
      },
    ],
  },
  {
    id: 'platform',
    label: 'Platform',
    title: 'Hexa Intelligence platform',
    items: [
      {
        question: 'What is Hexa Intelligence?',
        answer:
          'Our in-house apps. From month 3 of an engagement, our own engineers build apps to your needs: automation, checks and reporting that make your operation faster, more controlled and easier to run.',
        link: { label: 'See the apps', href: '/hexa-intelligence' },
      },
      {
        question: 'Does it cost extra?',
        answer: 'No. Hexa Intelligence apps are included in every product, from month 3 of an engagement.',
      },
      {
        question: 'Does it access or store our data?',
        answer:
          'It runs under the same controls as the rest of our work. The apps use access you grant and can withdraw, under our ISO 27001 controls, and nothing is copied to Hexa systems unless you ask. Files they produce are protected with persistent file encryption, logged and revocable by you.',
        link: { label: 'How we protect your data', href: '/security' },
      },
    ],
  },
];

// Plain text of an answer, for the FAQPage structured data.
export function faqText(item: Faq) {
  const points = item.points?.map((p) => `${p.term}: ${p.text}`) ?? [];
  return [item.answer, ...points].join(' ');
}
