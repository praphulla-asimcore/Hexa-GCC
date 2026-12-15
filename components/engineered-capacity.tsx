import { Check, X } from 'lucide-react';
import { CheckList, SectionHeader } from '@/components/blocks';

// The positioning from the Finance GCC client deck: capacity without giving up control,
// a 90-day pilot, and the onboarding steps. Shared by the home page and market pages.

const pillars = [
  {
    title: 'Dedicated to you',
    body: 'Accounting and finance professionals work only for you, in your systems and under your review. Your people, data and methodology stay yours.',
    answers: 'The control shared-pool outsourcing takes away',
  },
  {
    title: 'Hexa hires, retains and replaces',
    body: 'Hexa carries recruitment, retention and replacement, so a resignation never becomes your problem or your delay.',
    answers: 'Experienced staff who are hard to keep and replace',
  },
  {
    title: 'Engineered as it runs',
    body: 'Our method from day one: documented steps, checklists and layered review. From month three, if you choose, we automate it the way we automated our own books.',
    answers: 'Compliance work that keeps growing',
  },
];

const sharedPoolLosses = [
  { term: 'People', text: 'work moves across a rotating pool, not a team you choose' },
  { term: 'Data', text: 'records move into the provider’s systems, outside your controls' },
  { term: 'Methodology', text: 'the provider’s process replaces your own' },
];

export function EngineeredCapacity({ soft }: { soft?: boolean }) {
  return (
    <section className={`section ${soft ? 'bg-hexa-soft' : ''}`}>
      <div className="container-hexa">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] mb-14">
          <SectionHeader
            eyebrow="Engineered capacity"
            title="Add capacity without giving up control."
            intro="Shared-pool outsourcing adds hands to the work, but takes away control of the people, the data and the method. Ours is built the other way round."
          />
          <div className="card p-7 lg:mt-10">
            <p className="font-bold flex items-center gap-2">
              <Check className="w-5 h-5 text-hexa-magenta" aria-hidden /> Shared pools add capacity, but take away control of
            </p>
            <ul className="mt-4 space-y-3">
              {sharedPoolLosses.map((l) => (
                <li key={l.term} className="flex gap-3 leading-relaxed">
                  <X className="w-5 h-5 flex-none mt-0.5 text-muted" aria-hidden />
                  <span>
                    <span className="font-bold">{l.term}:</span> <span className="text-muted">{l.text}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <ol className="grid gap-5 md:grid-cols-3">
          {pillars.map((p, i) => (
            <li key={p.title} className="card p-7 flex flex-col">
              <span className="gradient-text font-bold">0{i + 1}</span>
              <h3 className="text-xl font-bold mt-3">{p.title}</h3>
              <p className="text-muted mt-3 leading-relaxed">{p.body}</p>
              <p className="mt-auto pt-5 text-sm">
                <span className="font-bold">Answers:</span> <span className="text-muted">{p.answers}</span>
              </p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-lg font-bold max-w-3xl">
          The result: your books close, file, stay audit-ready and inform decisions on time, whatever the talent market does.
        </p>
      </div>
    </section>
  );
}

const pilot = [
  { when: 'Day 0 to 10', title: 'Start', body: 'Two to four professionals on one process, your month-end close or audit preparation. Live within 10 days.' },
  { when: 'Day 10 to 90', title: 'Prove', body: 'Work runs in your systems and under your review, judged on close day, filings on time and review points cleared.' },
  { when: 'Day 90', title: 'Decide', body: 'Scale, adjust or exit on 30 days’ notice. The decision is yours, made on evidence.' },
];

const atDay90 = [
  'A team that knows your work, embedded in your systems, your methodology and your review cycle',
  'Your process, documented: desk procedures written for your process, so knowledge never sits with one person',
  'Three months of evidence: monthly reports on delivery, so the next decision rests on facts',
];

export function PilotPlan({ soft }: { soft?: boolean }) {
  return (
    <section className={`section ${soft ? 'bg-hexa-soft' : ''}`}>
      <div className="container-hexa">
        <SectionHeader
          eyebrow="The 90-day pilot"
          title="Start small, prove it in 90 days, then scale on evidence."
          intro="You see the result on your own close and filing calendar before you commit to more."
        />
        <ol className="grid gap-5 md:grid-cols-3">
          {pilot.map((step) => (
            <li key={step.title} className="card p-7">
              <p className="eyebrow">{step.when}</p>
              <h3 className="text-xl font-bold mt-3">{step.title}</h3>
              <p className="text-muted mt-3 leading-relaxed">{step.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
          <h3 className="text-2xl font-bold">What you have in hand at day 90</h3>
          <CheckList items={atDay90} />
        </div>
      </div>
    </section>
  );
}

const onboarding = [
  { when: 'Day 0', title: 'Scoping call', body: 'We agree the process to start with, your systems, the seniority and the team size.' },
  { when: 'Day 3 to 8', title: 'Shortlist and select', body: 'We screen for experience and test technical skill. You interview and choose; Hexa issues the offer.' },
  { when: 'By day 10', title: 'Live in your systems', body: 'Access set up on managed devices, and the 90-day pilot begins on your calendar.' },
];

const accountability = [
  'One named owner answers for delivery, people and data. One contact, not a helpdesk.',
  'A monthly review on close day, filings on time and review points cleared, the same measures as the pilot.',
  'Clear escalation: team lead, then engagement owner, then Hexa leadership. If a professional is not the right fit, we replace them and carry the handover.',
];

export function OnboardingSteps({ soft }: { soft?: boolean }) {
  return (
    <section className={`section ${soft ? 'bg-hexa-soft' : ''}`}>
      <div className="container-hexa grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeader eyebrow="Next steps" title="Live in 10 days, with one owner accountable from day one." />
          <ol className="space-y-5">
            {onboarding.map((s, i) => (
              <li key={s.title} className="flex gap-5">
                <span
                  className="flex-none w-11 h-11 rounded-full flex items-center justify-center text-white text-sm font-bold"
                  style={{ background: 'var(--hexa-gradient)' }}
                >
                  {i + 1}
                </span>
                <div>
                  <p className="eyebrow">{s.when}</p>
                  <h3 className="text-lg font-bold mt-1">{s.title}</h3>
                  <p className="text-muted mt-1 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="card p-7 self-start lg:mt-10">
          <h3 className="text-2xl font-bold mb-5">How we stay accountable</h3>
          <CheckList items={accountability} />
        </div>
      </div>
    </section>
  );
}
