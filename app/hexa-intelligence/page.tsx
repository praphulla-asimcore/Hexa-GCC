import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BarChart3,
  Bot,
  FileSearch,
  PenLine,
  Send,
  ShieldCheck,
  UserPlus,
  Wallet,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { CheckList, CtaBand, SectionHeader } from '@/components/blocks';
import OpsConsole from '@/components/ops-console';
import ServiceJsonLd from '@/components/service-json-ld';
import { FlowDiagram } from '@/components/tech';
import { AutomationSuite, automationSuites } from '@/lib/site';

export const metadata: Metadata = pageMetadata(
  '/hexa-intelligence',
  'Hexa Intelligence: Finance and Operation Automation by Our AI Developer | Hexa',
  'Once you sign, our AI developer maps your operation and automates it. Finance Automation: HexaInsights, HexaComply, APEX, HexaFlow-AP and CLIO. Operation Automation: HexaHire, HexaOutreach and HexaSign.',
);

const icons: Record<string, LucideIcon> = {
  insights: BarChart3,
  comply: ShieldCheck,
  payroll: Wallet,
  payables: Workflow,
  audit: FileSearch,
  hire: UserPlus,
  outreach: Send,
  sign: PenLine,
};

const appCount = automationSuites.reduce((n, s) => n + s.apps.length, 0);

const journey = [
  {
    when: 'When you sign',
    title: 'Your AI developer is assigned',
    body: 'An AI developer joins your engagement alongside the delivery team, working only through access you grant and can withdraw.',
  },
  {
    when: 'Months 1 and 2',
    title: 'Map',
    body: 'While we take over the work and run it to your process, your AI developer maps where time goes, where errors creep in and what can be automated.',
  },
  {
    when: 'Month 3',
    title: 'Automate',
    body: 'Automation goes live in your operation: apps from our two suites, configured to your process, and new apps built where nothing fits.',
  },
  {
    when: 'From then on',
    title: 'Improve',
    body: 'Apps are maintained by the team that built them and change as your operation changes. Each one you add makes the next easier.',
  },
];

const automates = [
  'Repeat work is automated, so people spend their time on review and judgement.',
  'Checks run before work reaches you, not after.',
  'Every step leaves an audit trail you can inspect.',
  'Reporting you would otherwise build by hand arrives ready to read.',
];

function SuiteSection({ suite, index, dark }: { suite: AutomationSuite; index: number; dark?: boolean }) {
  return (
    <section id={suite.id} className={`${dark ? 'section-dark' : ''} section scroll-mt-20`}>
      {dark && <div className="blob blob-purple w-[520px] h-[520px] -top-40 -right-40" aria-hidden />}
      <div className="container-hexa">
        <div className="grid gap-6 lg:grid-cols-[auto_1fr] lg:items-end mb-12">
          <span className="gradient-text font-mono text-6xl sm:text-7xl font-bold tracking-tight leading-none">0{index + 1}</span>
          <div className="max-w-2xl">
            <p className="eyebrow mb-3">Suite {index + 1} of {automationSuites.length}</p>
            <h2 className="text-3xl sm:text-[2.5rem] leading-[1.12] font-bold tracking-tight">{suite.name}</h2>
            <p className={`mt-4 text-lg leading-relaxed ${dark ? 'text-on-dark-muted' : 'text-muted'}`}>{suite.intro}</p>
          </div>
        </div>
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {suite.apps.map((app, i) => {
            const Icon = icons[app.icon] ?? Bot;
            // With a row of two left over in a three-column grid, the last card fills the row.
            const wide = i === suite.apps.length - 1 && suite.apps.length % 3 === 2;
            return (
              <li key={app.name} className={`${dark ? 'glass' : 'card card-link'} p-7 flex gap-5 ${wide ? 'lg:col-span-2' : ''}`}>
                <span className="app-hex flex-none flex items-center justify-center w-12 h-12" style={{ background: 'var(--hexa-gradient)' }}>
                  <Icon className="w-5 h-5 text-white" aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-bold leading-tight">{app.name}</h3>
                  <p className={`mt-1 text-xs font-bold uppercase tracking-[0.1em] ${dark ? 'text-[#FF6DB8]' : 'text-hexa-magenta'}`}>{app.area}</p>
                  <p className={`mt-4 leading-relaxed text-[15px] ${dark ? 'text-on-dark-muted' : 'text-muted'}`}>{app.description}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default function HexaIntelligencePage() {
  return (
    <>
      <section className="section-dark pt-[136px] pb-20 md:pt-[168px] md:pb-24">
        <div className="blob blob-magenta w-[520px] h-[520px] -top-40 -left-40" aria-hidden />
        <div className="blob blob-purple w-[560px] h-[560px] -top-24 -right-48" aria-hidden />
        <div className="container-hexa grid gap-14 lg:grid-cols-[1.15fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow mb-5">Platform · Hexa Intelligence</p>
            <h1 className="text-[2.4rem] leading-[1.08] sm:text-5xl lg:text-[3.4rem] font-bold tracking-tight">
              You sign. <span className="gradient-text">Our AI developer automates your operation.</span>
            </h1>
            <p className="mt-6 text-lg sm:text-xl text-on-dark-muted leading-relaxed max-w-2xl">
              Every Hexa engagement comes with Hexa Intelligence. Once you sign, our AI developer learns how your
              operation runs, then automates it: with {appCount} apps already in live operation, and new ones built to
              your process.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link href="/call" className="btn btn-primary">
                Talk to us about your operation
              </Link>
              <a href="#finance-automation" className="btn btn-ghost-dark">
                See the apps
              </a>
            </div>
          </div>
          <OpsConsole />
        </div>
      </section>

      <ServiceJsonLd
        name="Hexa Intelligence"
        description="Finance and operation automation built and run by Hexa's AI developer inside every engagement."
        path="/hexa-intelligence"
        serviceType="Business process automation"
        offers={automationSuites.flatMap((s) => s.apps.map((a) => `${a.name}: ${a.area}`))}
      />

      <section className="section bg-hexa-soft">
        <div className="container-hexa">
          <SectionHeader
            eyebrow="From signature to automation"
            title="What happens after you sign."
            intro="Hexa Intelligence is included in every engagement, Support or Delivery, and stays with your team as it scales into a centre. Your AI developer works inside the engagement, with the same controls as the rest of our team."
          />
          <div className="relative">
            <div className="hidden lg:block absolute top-[22px] left-[12%] right-[12%] gradient-rule" aria-hidden />
            <ol className="relative grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {journey.map((step, i) => (
                <li key={step.title} className="lg:pt-0">
                  <span
                    className="relative inline-flex items-center justify-center w-11 h-11 rounded-full text-white text-sm font-bold mb-5 shadow-[0_8px_24px_rgba(233,30,140,0.25)]"
                    style={{ background: i === 0 ? 'var(--hexa-gradient)' : 'var(--hexa-ink)' }}
                  >
                    0{i + 1}
                  </span>
                  <div className="card p-6 h-[calc(100%-4rem)]">
                    <p className="eyebrow">{step.when}</p>
                    <h3 className="mt-3 text-lg font-bold">{step.title}</h3>
                    <p className="mt-2 text-muted text-[15px] leading-relaxed">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-hexa grid gap-14 lg:grid-cols-[1fr_1.2fr]">
          <SectionHeader
            eyebrow="What your AI developer automates"
            title="Less keying and chasing. More review and judgement."
            intro="We only list apps running in live operations now, for clients and across Hexamatics group companies. Your AI developer starts from these and builds what your operation needs next."
          />
          <div className="lg:pt-10">
            <CheckList items={automates} />
          </div>
        </div>
        <div className="container-hexa mt-16">
          <p className="eyebrow mb-8">The pipeline</p>
          <FlowDiagram />
        </div>
      </section>

      {automationSuites.map((suite, i) => (
        <SuiteSection key={suite.id} suite={suite} index={i} dark={i === 0} />
      ))}

      <CtaBand
        title="Sign once. Our AI developer takes it from there."
        body="Book a 20-minute call and we will show you what we would automate first in your operation."
      />
    </>
  );
}
