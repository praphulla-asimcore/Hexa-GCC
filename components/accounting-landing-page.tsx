import Link from 'next/link';
import { CheckList, CtaBand, PageHero, SectionHeader } from '@/components/blocks';
import SeoBreadcrumbs from '@/components/seo-breadcrumbs';
import { EngineeredCapacity, OnboardingSteps, PilotPlan } from '@/components/engineered-capacity';
import { marketPages, SITE_URL } from '@/lib/site';

export type AccountingLandingContent = {
  path: string; title: string; intro: string; audience: string;
  scope: string[]; boundary: string;
  steps: { title: string; body: string }[];
  questions: { question: string; answer: string }[];
  /** Hero eyebrow; defaults to Finance & Accounting. */
  eyebrow?: string;
  /** The market's situation: figures, the compliance calendar and the strain already showing. */
  context?: {
    title: string; intro: string;
    stats?: { figure: string; label: string }[];
    calendar?: { when: string; what: string }[];
    calendarNote?: string;
    strain?: { text: string; source: string }[];
    sources?: string;
  };
  /** Adds the engineered-capacity argument, the 90-day pilot and the onboarding steps. */
  engineered?: boolean;
  pricing?: {
    title: string; intro: string;
    tiers?: { level: string; experience: string; price: string }[];
    comparison?: { level: string; local: string; hexa: string; saving: string }[];
    built: string;
    notes?: string[];
    sources?: string;
  };
  /** Market-specific assurances, shown beside review and access. */
  local?: { title: string; body: string }[];
};

export default function AccountingLandingPage({ content }: { content: AccountingLandingContent }) {
  return <>
    <PageHero eyebrow={content.eyebrow ?? 'Finance & Accounting'} title={content.title} subline={content.intro}
      primary={{ label: 'Discuss your accounting workload', href: '/call#proposal' }}
      secondary={{ label: 'Compare engagement models', href: '#engagement-models' }} />
    <SeoBreadcrumbs items={[{ name: 'Finance & Accounting', path: '/finance' }, { name: content.title, path: content.path }]} />
    {content.context && <MarketContext context={content.context} />}
    {content.engineered && <EngineeredCapacity soft={!!content.context} />}
    <section className="section">
      <div className="container-hexa grid gap-12 lg:grid-cols-2">
        <div><SectionHeader eyebrow="Who it fits" title="Make room for the work that needs your judgement." intro={content.audience} />
          <p className="text-muted leading-relaxed">{content.boundary}</p></div>
        <div className="card p-7"><h2 className="text-2xl font-bold mb-5">Scope to discuss</h2><CheckList items={content.scope} /></div>
      </div>
    </section>
    <section className="section bg-hexa-soft"><div className="container-hexa">
      <SectionHeader eyebrow="Transition" title="Agree the workflow before moving the workload." />
      <ol className="grid gap-5 md:grid-cols-3">{content.steps.map((step, index) =>
        <li key={step.title} className="card p-7"><span className="text-hexa-magenta font-bold">0{index + 1}</span>
          <h3 className="text-xl font-bold mt-3">{step.title}</h3><p className="text-muted mt-3 leading-relaxed">{step.body}</p></li>)}</ol>
    </div></section>
    {content.engineered && <PilotPlan />}
    <section id="engagement-models" className={`section ${content.engineered ? 'bg-hexa-soft' : ''}`}><div className="container-hexa">
      <SectionHeader eyebrow="Accountability" title="Choose who directs the work." />
      <div className="grid gap-5 md:grid-cols-3">
        {[
          { href: '/support', title: 'Dedicated capacity: Hexa Support', body: 'You assign priorities and retain the process. Hexa provides capacity and internal quality review.' },
          { href: '/delivery', title: 'Managed process: Hexa Delivery', body: 'Agree a defined function, deliverables, review points and service levels, with Hexa accountable for delivery.' },
          { href: '/centre', title: 'A wider operation: Hexa Centre', body: 'Bring several functions together under dedicated leadership and a joint governance model.' },
        ].map(model => <Link href={model.href} key={model.href} className="card card-link p-7">
          <h3 className="text-xl font-bold">{model.title}</h3><p className="text-muted mt-3 leading-relaxed">{model.body}</p></Link>)}
      </div>
    </div></section>
    {content.pricing && <Pricing pricing={content.pricing} />}
    {content.engineered && <OnboardingSteps soft />}
    <section className={`section ${content.engineered ? '' : 'bg-hexa-soft'}`}><div className="container-hexa grid gap-10 lg:grid-cols-2">
      <div><SectionHeader eyebrow="Review and access" title="Keep approval and access boundaries explicit." />
        <p className="text-muted leading-relaxed">Define who prepares, who reviews and who approves each output. Agree access to your accounting platform and document stores, an escalation route for exceptions, and a reporting cadence before transition.</p>
        {content.local && <dl className="mt-6 space-y-5">{content.local.map(item => <div key={item.title}>
          <dt className="font-bold">{item.title}</dt><dd className="text-muted mt-1 leading-relaxed">{item.body}</dd></div>)}</dl>}
        <Link href="/security" className="inline-block mt-5 font-bold text-hexa-magenta underline">Explore security and data controls</Link></div>
      <div><h2 className="text-2xl font-bold mb-5">Review the evidence and wider service</h2>
        <p className="text-muted leading-relaxed">The existing case studies include audit preparation support for accounting firms in Malaysia. Explore its preparation and review workflow, then discuss how the scope and responsibilities would differ for your organisation.</p>
        <ul className="mt-5 space-y-3">
          <li><Link href="/case-studies#malaysia-accounting" className="font-bold text-hexa-magenta underline">Accounting and audit support case study</Link></li>
          <li><Link href="/finance" className="font-bold text-hexa-magenta underline">Finance shared services scope</Link></li>
          <li><Link href="/insights/dedicated-finance-team-vs-accounting-outsourcing" className="font-bold text-hexa-magenta underline">Guide: dedicated team or managed service?</Link></li>
          <li><Link href="/why-nepal" className="font-bold text-hexa-magenta underline">Nepal delivery location and considerations</Link></li>
          {[...marketPages, { label: 'Dedicated offshore accounting teams', href: '/offshore-accounting-teams' }]
            .filter(link => link.href !== content.path)
            .map(link => <li key={link.href}><Link href={link.href} className="font-bold text-hexa-magenta underline">{link.label}</Link></li>)}
        </ul>
      </div>
    </div></section>
    <section className={`section ${content.engineered ? 'bg-hexa-soft' : ''}`}><div className="container-hexa max-w-4xl">
      <SectionHeader eyebrow="Questions" title="Before you move accounting work offshore." />
      <dl className="space-y-7">{content.questions.map(item => <div key={item.question}>
        <dt className="font-bold text-xl">{item.question}</dt><dd className="text-muted mt-3 leading-relaxed">{item.answer}</dd></div>)}</dl>
    </div></section>
    <CtaBand title="Start with your scope, systems and review requirements." body="Tell us what needs doing, who reviews it and when it is due. We will discuss an appropriate engagement model." />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Service', name: content.title,
      description: content.intro, url: `${SITE_URL}${content.path}`,
      provider: { '@type': 'Organization', name: 'Hexa', url: SITE_URL },
      serviceType: 'Finance and accounting support',
    }).replace(/</g, '\u003c') }} />
  </>;
}

function MarketContext({ context }: { context: NonNullable<AccountingLandingContent['context']> }) {
  return <section className="section"><div className="container-hexa">
    <SectionHeader eyebrow="The situation" title={context.title} intro={context.intro} />
    {context.stats && <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{context.stats.map(stat =>
      <div key={stat.label} className="card p-6"><dt className="sr-only">{stat.label}</dt>
        <dd className="gradient-text text-4xl font-bold tracking-tight">{stat.figure}</dd>
        <dd className="mt-2 text-muted leading-snug">{stat.label}</dd></div>)}</dl>}
    <div className="mt-10 grid gap-5 lg:grid-cols-2">
      {context.calendar && <div className="card p-7"><h3 className="text-xl font-bold mb-5">The work every company carries</h3>
        <ol className="space-y-4">{context.calendar.map((item, i) => <li key={item.what} className="flex gap-4">
          <span className="gradient-text font-bold">0{i + 1}</span>
          <span><span className="font-bold">{item.when}</span> <span className="text-muted">{item.what}</span></span></li>)}</ol>
        {context.calendarNote && <p className="mt-5 text-sm text-muted">{context.calendarNote}</p>}</div>}
      {context.strain && <div className="card p-7"><h3 className="text-xl font-bold mb-5">The strain is already showing</h3>
        <ul className="space-y-4">{context.strain.map(item => <li key={item.text}>
          <p className="leading-relaxed">{item.text}</p><p className="text-sm text-muted mt-1">{item.source}</p></li>)}</ul></div>}
    </div>
    {context.sources && <p className="mt-8 text-sm text-muted leading-relaxed max-w-4xl">Sources: {context.sources}</p>}
  </div></section>;
}

function Pricing({ pricing }: { pricing: NonNullable<AccountingLandingContent['pricing']> }) {
  return <section id="pricing" className="section"><div className="container-hexa">
    <SectionHeader eyebrow="What it costs" title={pricing.title} intro={pricing.intro} />
    {pricing.tiers && <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{pricing.tiers.map(tier =>
      <div key={tier.level} className="card p-6"><dt className="font-bold text-lg">{tier.level}
        <span className="block text-sm font-normal text-muted">{tier.experience}</span></dt>
        <dd className="mt-4 text-sm text-muted">from</dd>
        <dd className="gradient-text text-3xl font-bold tracking-tight">{tier.price}</dd>
        <dd className="text-sm text-muted">per month, all in</dd></div>)}</dl>}
    <div className="mt-10 grid gap-8 lg:grid-cols-2 items-start">
      {pricing.comparison && <div className="card p-6 sm:p-7 overflow-x-auto">
        <table className="w-full text-left">
          <caption className="text-left font-bold text-xl mb-4">Local hire against Hexa, per month</caption>
          <thead><tr className="text-sm text-muted"><th scope="col" className="pb-3 font-semibold">Level</th>
            <th scope="col" className="pb-3 font-semibold">Local hire</th><th scope="col" className="pb-3 font-semibold">Hexa, from</th>
            <th scope="col" className="pb-3 font-semibold">Lower by</th></tr></thead>
          <tbody>{pricing.comparison.map(row => <tr key={row.level} className="border-t border-black/5">
            <th scope="row" className="py-3 pr-4 font-semibold">{row.level}</th>
            <td className="py-3 pr-4 tabular-nums">{row.local}</td><td className="py-3 pr-4 tabular-nums font-bold">{row.hexa}</td>
            <td className="py-3 tabular-nums gradient-text font-bold">{row.saving}</td></tr>)}</tbody>
        </table>
        <p className="mt-4 text-sm text-muted">Before office, equipment, recruitment and replacement costs, which a local hire adds and Hexa includes.</p>
      </div>}
      <div><h3 className="text-xl font-bold">How your price is built</h3>
        <p className="text-muted mt-3 leading-relaxed">{pricing.built}</p>
        {pricing.notes && <ul className="mt-5 space-y-2 text-sm text-muted">{pricing.notes.map(n => <li key={n}>{n}</li>)}</ul>}</div>
    </div>
    {pricing.sources && <p className="mt-8 text-sm text-muted leading-relaxed max-w-4xl">Sources: {pricing.sources}</p>}
  </div></section>;
}
