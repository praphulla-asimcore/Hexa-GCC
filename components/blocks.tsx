import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import LocalClock from '@/components/local-clock';
import { HexField, HexHalo } from '@/components/tech';
import {
  CaseStudy,
  GROUP_MARKET_COUNT,
  RETENTION,
  Tower,
  included,
  products,
  hexaCentre,
} from '@/lib/site';

type Cta = { label: string; href: string };

function CtaLink({ cta, variant }: { cta: Cta; variant: 'primary' | 'ghost-dark' | 'ghost-light' }) {
  const className = `btn btn-${variant}`;
  if (cta.href.startsWith('http')) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link href={cta.href} className={className}>
      {cta.label}
    </Link>
  );
}

export function PageHero({
  eyebrow,
  title,
  subline,
  primary,
  secondary,
  video,
  aside,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  subline?: React.ReactNode;
  primary?: Cta;
  secondary?: Cta;
  video?: { src: string; poster: string };
  /** A panel shown beside the heading on large screens, such as the operations console. */
  aside?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <section className="section-dark pt-[136px] pb-20 md:pt-[168px] md:pb-24">
      {!aside && <HexField />}
      {video && (
        <div className="hero-video" style={{ backgroundImage: `url(${video.poster})` }} aria-hidden>
          <video autoPlay muted loop playsInline preload="metadata" poster={video.poster}>
            <source src={video.src} type="video/mp4" />
          </video>
        </div>
      )}
      <div className="blob blob-magenta w-[520px] h-[520px] -top-40 -left-40" aria-hidden />
      <div className="blob blob-purple w-[560px] h-[560px] -top-24 -right-48" aria-hidden />
      <div className="container-hexa">
        <div className={aside ? 'grid gap-14 lg:grid-cols-[1.08fr_1fr] lg:items-center' : ''}>
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1
            className={`text-[2.4rem] leading-[1.08] sm:text-5xl font-bold tracking-tight ${
              aside ? 'lg:text-[3.2rem]' : 'lg:text-[3.6rem]'
            }`}
          >
            {title}
          </h1>
          {subline && <p className="mt-6 text-lg sm:text-xl text-on-dark-muted leading-relaxed max-w-2xl">{subline}</p>}
          {(primary || secondary) && (
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              {primary && <CtaLink cta={primary} variant="primary" />}
              {secondary && <CtaLink cta={secondary} variant="ghost-dark" />}
            </div>
          )}
        </div>
        {aside}
        </div>
        {children}
      </div>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  center,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl mb-12 ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="text-3xl sm:text-[2.5rem] leading-[1.12] font-bold tracking-tight">{title}</h2>
      {intro && <p className="mt-5 text-lg leading-relaxed opacity-75">{intro}</p>}
    </div>
  );
}

export function ProofBar() {
  const facts: { kicker: string; figure: string; label: string; href?: string; link?: string }[] = [
    {
      kicker: 'Delivery',
      figure: 'Kathmandu',
      label: 'Primary delivery centre: deep accountancy and engineering talent at a lower fully loaded cost',
      href: '/why-nepal',
      link: 'Why Nepal',
    },
    { kicker: 'Established', figure: '2002', label: 'Hexamatics Group, established 2002. A long-term partner, not a start-up' },
    {
      kicker: 'Group markets',
      figure: String(GROUP_MARKET_COUNT),
      label: 'Markets with group operations, behind the clients we serve in Australia, the UK, the US and Asia',
      href: '#markets',
      link: 'See the map',
    },
    { kicker: 'Retention', figure: RETENTION, label: 'Team retention in FY26, so knowledge of your work stays' },
  ];
  return (
    <dl className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
      {facts.map((f, i) => (
        <div key={f.figure} className="glass px-5 py-5 sm:px-6 sm:py-6 flex flex-col">
          <dt className="sr-only">{f.label}</dt>
          <dd className="mb-3 flex items-center justify-between font-mono text-[10.5px] uppercase tracking-[0.12em] text-white/45" aria-hidden>
            <span>{f.kicker}</span>
            <span>{String(i + 1).padStart(2, '0')}</span>
          </dd>
          <dd className="gradient-text text-2xl sm:text-[2rem] font-bold tracking-tight leading-tight">{f.figure}</dd>
          <dd className="mt-2 text-sm text-on-dark-muted leading-snug">{f.label}</dd>
          {f.href && (
            <dd className="mt-auto pt-3">
              <Link href={f.href} className="inline-flex items-center gap-1.5 text-sm font-bold text-[#FF6DB8] hover:text-white">
                {f.link} <ArrowRight className="w-3.5 h-3.5" aria-hidden />
              </Link>
            </dd>
          )}
        </div>
      ))}
    </dl>
  );
}

export function ProductLadder({ id, heading = 'Start where you are.' }: { id?: string; heading?: string }) {
  return (
    <section id={id} className="section-dark section">
      <div className="blob blob-magenta w-[420px] h-[420px] top-10 -right-32" aria-hidden />
      <div className="container-hexa">
        <SectionHeader
          eyebrow="Products"
          title={heading}
          intro="Every engagement pairs a service with a product. Start with Support or Delivery, and grow without switching partner."
        />
        <div className="relative">
          <div className="hidden lg:block absolute top-[38px] left-[25%] right-[25%] gradient-rule" aria-hidden />
          <ol className="relative grid gap-4 lg:grid-cols-2 lg:gap-6">
            {products.map((p, i) => (
              <li key={p.slug}>
                <Link href={p.href} className="glass block h-full p-7 transition-colors hover:border-white/30">
                  <span
                    className="app-hex inline-flex items-center justify-center w-12 h-12 font-mono text-sm font-bold mb-6 relative text-white"
                    style={{ background: 'var(--hexa-gradient)' }}
                  >
                    0{i + 1}
                  </span>
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p className="mt-3 text-on-dark-muted leading-relaxed">{p.definition}</p>
                  <dl className="mt-6 space-y-3 text-sm">
                    <div>
                      <dt className="font-bold text-white">In Finance</dt>
                      <dd className="text-on-dark-muted">{p.financeExample}</dd>
                    </div>
                    <div>
                      <dt className="font-bold text-white">In Technology</dt>
                      <dd className="text-on-dark-muted">{p.technologyExample}</dd>
                    </div>
                  </dl>
                  <span className="mt-6 inline-flex items-center gap-2 font-bold text-[#FF6DB8]">
                    Explore {p.name} <ArrowRight className="w-4 h-4" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ol>
          <Link href="/centre" className="glass mt-4 lg:mt-6 grid gap-3 p-7 md:grid-cols-[auto_1fr_auto] md:items-center md:gap-8 transition-colors hover:border-white/30">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#FF6DB8]">As you scale</span>
            <span>
              <span className="block text-xl font-bold">Hexa Centre</span>
              <span className="mt-1 block text-on-dark-muted leading-relaxed">{hexaCentre.definition}</span>
            </span>
            <span className="inline-flex items-center gap-2 font-bold text-[#FF6DB8]">How teams scale <ArrowRight className="w-4 h-4" aria-hidden /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceTiles({ tower, limit }: { tower: Tower; limit?: number }) {
  const areas = limit ? tower.areas.slice(0, limit) : tower.areas;
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {areas.map((a) => (
        <li key={a.name}>
          <Link href={tower.href} className="card card-link block h-full p-6">
            <span className="block w-8 h-1 rounded-full mb-5" style={{ background: 'var(--hexa-gradient)' }} aria-hidden />
            <h3 className="font-bold text-lg">{a.name}</h3>
            <p className="mt-2 text-muted text-[15px] leading-relaxed">{a.description}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function CaseCard({ study }: { study: CaseStudy }) {
  return (
    <Link href={`/case-studies#${study.id}`} className="card card-link flex flex-col h-full p-7">
      <div className="flex flex-wrap gap-2 mb-5">
        <span className="tag">{study.tower}</span>
        <span className="tag !bg-hexa-soft !text-hexa-ink/70">{study.market}</span>
      </div>
      <h3 className="text-lg font-bold leading-snug">{study.title}</h3>
      <p className="mt-3 text-muted text-[15px] leading-relaxed">{study.problem}</p>
      <p className="mt-4 text-[15px] leading-relaxed">
        <span className="font-bold">Result: </span>
        {study.result}
      </p>
      <span className="mt-auto pt-6 inline-flex items-center gap-2 font-bold text-hexa-magenta">
        Read the case <ArrowRight className="w-4 h-4" aria-hidden />
      </span>
    </Link>
  );
}

export function IncludedGrid() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {included.map((item) => (
        <li key={item.name} className="card p-6 flex gap-4">
          <span className="mt-0.5 flex-none w-7 h-7 rounded-full flex items-center justify-center text-white" style={{ background: 'var(--hexa-gradient)' }}>
            <Check className="w-4 h-4" aria-hidden />
          </span>
          <div>
            <h3 className="font-bold">{item.name}</h3>
            <p className="mt-1 text-muted text-[15px] leading-relaxed">{item.description}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function CheckList({ items, dark }: { items: string[]; dark?: boolean }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 leading-relaxed">
          <Check className="w-5 h-5 flex-none mt-0.5 text-hexa-magenta" aria-hidden />
          <span className={dark ? 'text-on-dark-muted' : ''}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function CtaBand({
  title = 'Tell us where you are. We will show you where to start.',
  body = 'A 20-minute call with someone who runs delivery, not a sales script.',
  primary = { label: 'Book a 20-minute call', href: '/call' },
  secondary = { label: 'Request a proposal', href: '/call#proposal' },
}: {
  title?: string;
  body?: string;
  primary?: Cta;
  secondary?: Cta | null;
}) {
  return (
    <section className="section-dark section">
      <div className="blob blob-magenta w-[460px] h-[460px] -top-40 left-1/4" aria-hidden />
      <div className="blob blob-purple w-[460px] h-[460px] -bottom-40 right-1/4" aria-hidden />
      <HexHalo />
      <div className="container-hexa text-center">
        <LocalClock className="mb-6 text-white/55" />
        <h2 className="text-3xl sm:text-[2.5rem] leading-[1.12] font-bold tracking-tight max-w-3xl mx-auto">{title}</h2>
        {body && <p className="mt-5 text-lg text-on-dark-muted max-w-xl mx-auto">{body}</p>}
        <div className="mt-9 flex flex-col sm:flex-row gap-3 justify-center">
          <CtaLink cta={primary} variant="primary" />
          {secondary && <CtaLink cta={secondary} variant="ghost-dark" />}
        </div>
      </div>
    </section>
  );
}
