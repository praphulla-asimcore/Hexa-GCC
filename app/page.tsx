import { pageMetadata } from '@/lib/seo';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Award, Repeat, ShieldCheck, Building2 } from 'lucide-react';
import {
  CaseCard,
  CtaBand,
  PageHero,
  ProductLadder,
  ProofBar,
  SectionHeader,
  ServiceTiles,
} from '@/components/blocks';
import HexHive from '@/components/hex-hive';
import MarketsMap from '@/components/markets-map';
import { FlowDiagram } from '@/components/tech';
import { ACCA_REF, RETENTION, caseStudies, featuredCaseIds, towers } from '@/lib/site';

export const metadata: Metadata = pageMetadata('/', 'AI-Enabled Finance and Technology Capability Centre, Built and Run for You | Hexa', 'Finance and accounting outsourcing, technology teams and dedicated capability centres, run from our Kathmandu delivery centre with Hexa Intelligence automation built in. For growing companies in Australia, the UK, the US and Asia.');

const whyHexa = [
  {
    icon: Repeat,
    title: `${RETENTION} team retention`,
    body: 'People stay, so knowledge of your work stays. When someone does leave, the replacement guarantee and documented procedures cover the handover.',
  },
  {
    icon: ShieldCheck,
    title: 'Work happens inside your systems',
    body: 'Your data stays in your systems and cloud region. Our people access it through your controls, with session logging, under ISO 27001.',
    href: '/security',
  },
  {
    icon: Building2,
    title: 'A continuity record, not a clause',
    body: 'Through pandemics and periods of disruption across several markets, payroll continued, filings were met and clients were kept informed.',
  },
  {
    icon: Award,
    title: 'Certified, and accountable for it',
    body: `ISO 27001 for information security and ISO 9001 for quality, both certified. Our delivery centre is an ACCA Approved Employer (ref ${ACCA_REF}).`,
  },
];

export default function HomePage() {
  const featured = featuredCaseIds.map((id) => caseStudies.find((c) => c.id === id)!);

  return (
    <>
      <PageHero
        eyebrow="Finance and Technology shared services"
        title={
          <>
            An AI-enabled finance and technology capability centre, <span className="gradient-text">built and run for you.</span>
          </>
        }
        subline="Finance and Technology teams for growing companies in Australia, the UK, the US and Asia, run from our Kathmandu delivery centre with Hexa Intelligence automation built in."
        primary={{ label: 'Book a 20-minute call', href: '/call' }}
        secondary={{ label: 'See our products', href: '#products' }}
        video={{ src: '/hexa-hero.mp4', poster: '/hexa-hero-poster.jpg' }}
        aside={<HexHive />}
      >
        <ProofBar />
      </PageHero>

      <ProductLadder id="products" />

      <section className="section">
        <div className="container-hexa">
          <SectionHeader
            eyebrow="Services"
            title="Two service areas. One way of working."
            intro="Pick what we take on. Then pick how much of it we own."
          />
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-10">
            {towers.map((tower) => (
              <div key={tower.slug}>
                <div className="flex items-end justify-between gap-4 mb-5">
                  <div>
                    <h3 className="text-2xl font-bold">{tower.name}</h3>
                    <p className="text-muted mt-1">{tower.promise}</p>
                  </div>
                </div>
                <ServiceTiles tower={tower} limit={4} />
                <Link href={tower.href} className="mt-5 inline-flex items-center gap-2 font-bold text-hexa-magenta">
                  All {tower.name} services <ArrowRight className="w-4 h-4" aria-hidden />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="markets" className="section scroll-mt-24">
        <div className="container-hexa">
          <SectionHeader
            eyebrow="Where we operate"
            title="One group across 9 markets, headquartered in Malaysia."
            intro="Local presence where you operate, and one delivery standard from our Kathmandu delivery centre. Point at a market to see its role."
          />
          <MarketsMap />
        </div>
      </section>

      <section className="section bg-hexa-soft">
        <div className="container-hexa">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end mb-12">
            <div className="max-w-2xl">
              <p className="eyebrow mb-4">Platform · Hexa Intelligence</p>
              <h2 className="text-3xl sm:text-[2.5rem] leading-[1.12] font-bold tracking-tight">
                How work runs through an engagement.
              </h2>
              <p className="mt-5 text-muted text-lg leading-relaxed">
                From month 3, our own engineers build apps to your needs: automation, checks and reporting that run inside
                your systems, under your controls, with our team reviewing what the checks hold back.
              </p>
            </div>
            <Link href="/hexa-intelligence" className="btn btn-ghost-light self-start md:self-end">
              See the apps <ArrowRight className="w-4 h-4" aria-hidden />
            </Link>
          </div>
          <FlowDiagram />
        </div>
      </section>

      <section className="section">
        <div className="container-hexa">
          <SectionHeader eyebrow="Proof" title="Work we have built and run." />
          <div className="grid gap-5 md:grid-cols-3">
            {featured.map((study) => (
              <CaseCard key={study.id} study={study} />
            ))}
          </div>
          <Link href="/case-studies" className="mt-10 inline-flex items-center gap-2 font-bold text-hexa-magenta">
            All case studies <ArrowRight className="w-4 h-4" aria-hidden />
          </Link>
        </div>
      </section>

      <section className="section bg-hexa-soft">
        <div className="container-hexa">
          <SectionHeader eyebrow="Why Hexa" title="What you can hold us to." />
          <ul className="grid gap-5 sm:grid-cols-2">
            {whyHexa.map(({ icon: Icon, title, body, href }) => (
              <li key={title}>
                {href ? (
                  <Link href={href} className="card card-link flex flex-col h-full p-7">
                    <Icon className="w-6 h-6 text-hexa-magenta mb-5" aria-hidden />
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-muted leading-relaxed">{body}</p>
                    <span className="mt-auto pt-5 inline-flex items-center gap-2 font-bold text-hexa-magenta">
                      How we protect your data <ArrowRight className="w-4 h-4" aria-hidden />
                    </span>
                  </Link>
                ) : (
                  <div className="card h-full p-7">
                    <Icon className="w-6 h-6 text-hexa-magenta mb-5" aria-hidden />
                    <h3 className="text-lg font-bold">{title}</h3>
                    <p className="mt-2 text-muted leading-relaxed">{body}</p>
                  </div>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
