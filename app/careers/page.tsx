import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Award, GraduationCap, Globe2, HeartHandshake, UserRound } from 'lucide-react';
import { PageHero, SectionHeader } from '@/components/blocks';
import JobsEmbed from '@/components/jobs-embed';
import SeoBreadcrumbs from '@/components/seo-breadcrumbs';
import { GROUP_MARKET_COUNT, JOBS_URL, RETENTION, TALENT_NETWORK_URL } from '@/lib/site';
import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata(
  '/careers',
  'Careers at Hexa: Open Roles and the Hexa Talent Network',
  'Finance and Technology careers at Hexa, part of the Hexamatics Group since 2002. See open roles, updated live, or join the Hexa Talent Network and hear when a role fits you.',
);

const heroFacts = [
  { figure: RETENTION, label: 'Team retention, FY26' },
  { figure: 'ACCA', label: 'Approved Employer' },
  { figure: String(GROUP_MARKET_COUNT), label: 'Markets with group operations' },
  { figure: '2002', label: 'Group operating since' },
];

const reasons = [
  {
    icon: Globe2,
    title: 'Work that matters to a real business',
    body: 'You work inside client finance and technology teams, on their systems, with their people. The work ships, and you see the result.',
  },
  {
    icon: GraduationCap,
    title: 'A training path, written down',
    body: 'Core, professional skills, Finance and Accounting, and Technology tracks, from data privacy to the safe use of AI tools.',
  },
  {
    icon: Award,
    title: 'Recognised by ACCA',
    body: 'Our delivery centre is an ACCA Approved Employer, recognised for the standard of its learning and development.',
  },
  {
    icon: HeartHandshake,
    title: 'People stay',
    body: `${RETENTION} of our team stayed with us through FY26. We would rather grow people than replace them.`,
  },
];

const steps = [
  { title: 'Register once', body: 'Add your CV and a few details about the work you want.' },
  { title: 'Get found by skill', body: 'Our recruiters find you by your skills and experience.' },
  { title: 'Hear when a role fits', body: 'We contact you when a role matches. Update your details any time.' },
];

// Skills floated around the honeycomb, placed as percentages of the visual.
const skillChips = [
  { label: 'Audit', x: 6, y: 14 },
  { label: 'Tax', x: 74, y: 8 },
  { label: 'FP&A', x: 80, y: 60 },
  { label: 'Payables', x: 2, y: 66 },
  { label: 'Cloud', x: 58, y: 86 },
  { label: 'Reporting', x: 22, y: 88 },
];

// Pointy-top hexagon grid centred on (0, 0). Lit cells pulse in turn to suggest
// profiles being matched; the centre cell is "you".
const R = 34;
const W = Math.sqrt(3) * R;
const hexPoints = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = ((60 * k + 30) * Math.PI) / 180;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

const cells: { x: number; y: number; key: string }[] = [];
for (let row = -3; row <= 3; row++) {
  const odd = Math.abs(row) % 2 === 1;
  for (let col = -4; col <= 4; col++) {
    const x = (col + (odd ? 0.5 : 0)) * W;
    const y = row * 1.5 * R;
    cells.push({ x, y, key: `${row}:${col}` });
  }
}
const lit = new Map<string, number>([
  ['-2:-2', 0],
  ['-1:1', 0.8],
  ['1:-2', 1.6],
  ['0:2', 2.4],
  ['2:1', 3.2],
  ['-1:-1', 4],
  ['1:0', 4.8],
  ['-2:1', 5.6],
]);

function Honeycomb() {
  return (
    <div className="relative mx-auto w-full max-w-[520px] aspect-square">
      <svg viewBox="-260 -260 520 520" className="honeycomb absolute inset-0 w-full h-full" aria-hidden>
        <defs>
          <linearGradient id="hexGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#E91E8C" />
            <stop offset="100%" stopColor="#7B2FBE" />
          </linearGradient>
        </defs>
        {cells.map((c) => (
          <polygon key={c.key} points={hexPoints(c.x, c.y, R - 3)} className="hex-cell" />
        ))}
        {cells
          .filter((c) => lit.has(c.key))
          .map((c) => (
            <polygon
              key={`lit-${c.key}`}
              points={hexPoints(c.x, c.y, R - 3)}
              className="hex-lit"
              style={{ animationDelay: `${lit.get(c.key)}s` }}
            />
          ))}
        <polygon points={hexPoints(0, 0, R * 1.9)} className="hex-halo" />
        <polygon points={hexPoints(0, 0, R - 3)} fill="url(#hexGrad)" />
      </svg>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white">
        <UserRound className="w-7 h-7" aria-hidden />
      </span>
      {skillChips.map((chip) => (
        <span
          key={chip.label}
          className="skill-chip glass absolute px-3 py-1.5 text-xs font-bold text-white/90"
          style={{ left: `${chip.x}%`, top: `${chip.y}%` }}
          aria-hidden
        >
          {chip.label}
        </span>
      ))}
    </div>
  );
}

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers at Hexa"
        title={
          <>
            Do the work growing companies <span className="gradient-text">run on.</span>
          </>
        }
        subline="Finance and Technology careers inside real client operations, with a written training path and a group that has operated since 2002."
        video={{ src: '/careers/team-hero.mp4', poster: '/careers/team-hero-poster.jpg' }}
        primary={{ label: 'See open roles', href: '#roles' }}
        secondary={{ label: 'Join the Hexa Talent Network', href: '#talent-network' }}
      >
        <dl className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {heroFacts.map((f) => (
            <div key={f.label} className="glass px-5 py-5 sm:px-6 sm:py-6">
              <dt className="sr-only">{f.label}</dt>
              <dd className="gradient-text text-3xl sm:text-4xl font-bold tracking-tight">{f.figure}</dd>
              <dd className="mt-2 text-sm text-on-dark-muted leading-snug">{f.label}</dd>
            </div>
          ))}
        </dl>
      </PageHero>
      <SeoBreadcrumbs items={[{ name: 'Careers', path: '/careers' }]} />

      <section className="section">
        <div className="container-hexa grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:items-center">
          <figure className="relative mx-auto w-full max-w-[340px] lg:max-w-[360px] py-6">
            {/* A tilted gradient card behind the reel, and a soft glow under it */}
            <div className="absolute inset-y-6 inset-x-0 rounded-[36px] rotate-[5deg] opacity-90" style={{ background: 'var(--hexa-gradient)' }} aria-hidden />
            <div className="absolute inset-10 rounded-[36px] blur-3xl opacity-60" style={{ background: 'var(--hexa-gradient)' }} aria-hidden />
            <div
              className="reel relative -rotate-[2deg] aspect-[9/16] overflow-hidden rounded-[32px] border-[6px] border-hexa-ink bg-hexa-ink shadow-[0_30px_80px_rgba(8,8,24,0.35)]"
              style={{ backgroundImage: 'url(/careers/team-reel-poster.jpg)', backgroundSize: 'cover', backgroundPosition: 'center' }}
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="metadata"
                poster="/careers/team-reel-poster.jpg"
                className="absolute inset-0 w-full h-full object-cover"
                aria-label="The Hexa team gathered outside the delivery centre"
              >
                <source src="/careers/team-reel.mp4" type="video/mp4" />
              </video>
              <span className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full bg-hexa-ink/60 backdrop-blur px-3 py-1.5 text-xs font-bold text-white">
                <span className="live-dot !bg-[#FF3B6B]" aria-hidden />
                Life at Hexa
              </span>
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-hexa-ink/80 to-transparent" aria-hidden />
              <p className="absolute bottom-5 left-5 right-5 text-white font-bold leading-snug">
                The people you would work with, at our delivery centre.
              </p>
            </div>
            <figcaption className="absolute bottom-0 -right-2 sm:-right-8 card px-4 py-2.5 shadow-lg text-sm font-bold rotate-[3deg]">
              <span className="gradient-text">Team Hexa</span>
            </figcaption>
          </figure>

          <div>
            <SectionHeader
              eyebrow="Why Hexa"
              title="Grow inside the operations clients rely on."
              intro="Hexa builds and runs Finance and Technology shared services. That means real responsibility early, and support to carry it."
            />
            <ul className="grid gap-5 sm:grid-cols-2 -mt-4">
              {reasons.map(({ icon: Icon, title, body }) => (
                <li key={title}>
                  <span
                    className="inline-flex w-10 h-10 items-center justify-center rounded-xl text-white mb-4"
                    style={{ background: 'var(--hexa-gradient)' }}
                  >
                    <Icon className="w-5 h-5" aria-hidden />
                  </span>
                  <h3 className="font-bold text-lg leading-snug">{title}</h3>
                  <p className="mt-2 text-muted text-[15px] leading-relaxed">{body}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section id="roles" className="section bg-hexa-soft">
        <div className="container-hexa grid gap-12 lg:grid-cols-[1fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionHeader
              eyebrow="Open roles"
              title="Find your next role."
              intro="Roles across Hexa and the client teams we build and run, straight from our recruitment system. Select a role to read the full description and apply."
            />
            <div className="-mt-4 flex flex-col sm:flex-row lg:flex-col lg:items-start gap-3">
              <a href={JOBS_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Browse every role <ArrowUpRight className="w-4 h-4" aria-hidden />
              </a>
              <a href="#talent-network" className="btn btn-ghost-light">
                No match yet? Join the network
              </a>
            </div>
          </div>
          <div className="card p-5 sm:p-8 shadow-[0_24px_60px_rgba(8,8,24,0.06)]">
            <JobsEmbed limit={10} />
          </div>
        </div>
      </section>

      <section id="talent-network" className="section-dark section">
        <div className="blob blob-magenta w-[520px] h-[520px] -top-48 -left-40" aria-hidden />
        <div className="blob blob-purple w-[560px] h-[560px] -bottom-48 -right-40" aria-hidden />
        <div className="container-hexa grid gap-14 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="eyebrow mb-4">Hexa Talent Network</p>
            <h2 className="text-3xl sm:text-[2.75rem] leading-[1.1] font-bold tracking-tight">
              The right role may not exist yet. <span className="gradient-text">Be first in line when it does.</span>
            </h2>
            <p className="mt-6 text-lg text-on-dark-muted leading-relaxed max-w-xl">
              The Hexamatics Group recruits for its own teams and for client companies across its markets. Register once
              with your CV and our recruiters will contact you when a role fits, without you applying each time.
            </p>

            <ol className="mt-10 space-y-5">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="flex-none inline-flex items-center justify-center w-10 h-10 rounded-full bg-hexa-ink border border-white/20 text-sm font-bold">
                    <span className="gradient-text">0{i + 1}</span>
                  </span>
                  <div>
                    <h3 className="font-bold text-white">{s.title}</h3>
                    <p className="mt-1 text-on-dark-muted leading-relaxed">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a href={TALENT_NETWORK_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Join the Hexa Talent Network <ArrowRight className="w-4 h-4" aria-hidden />
              </a>
              <Link href="#roles" className="btn btn-ghost-dark">
                See open roles
              </Link>
            </div>
          </div>

          <Honeycomb />
        </div>
      </section>
    </>
  );
}
