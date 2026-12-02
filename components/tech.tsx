import { Cpu, Database, FileCheck2, LockKeyhole, Users, type LucideIcon } from 'lucide-react';

// Circuit traces behind page heroes. Each trace is drawn twice: a faint base line,
// then a short gradient pulse that travels along it.
const traces = [
  'M600 40 H470 V110 H360',
  'M600 120 H520 V190 H420 V250',
  'M600 210 H540 V300 H460',
  'M600 300 H500 V360 H380 V330',
  'M600 380 H430 V420 H300',
  'M600 70 H560 V20 H440',
];
const nodes: [number, number][] = [
  [360, 110],
  [420, 250],
  [460, 300],
  [380, 330],
  [300, 420],
  [440, 20],
];

export function CircuitTrace() {
  return (
    <svg
      viewBox="0 0 600 440"
      preserveAspectRatio="xMaxYMid slice"
      className="circuit absolute inset-y-0 right-0 h-full w-[70%] max-w-[760px] -z-[1] pointer-events-none"
      aria-hidden
    >
      <defs>
        <linearGradient id="traceGrad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#E91E8C" />
          <stop offset="100%" stopColor="#7B2FBE" />
        </linearGradient>
      </defs>
      {traces.map((d) => (
        <path key={`b${d}`} d={d} className="trace-base" />
      ))}
      {traces.map((d, i) => (
        <path key={`p${d}`} d={d} pathLength={100} className="trace-pulse" style={{ animationDelay: `${i * 0.9}s` }} />
      ))}
      {nodes.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <circle cx={x} cy={y} r={7} className="trace-ring" />
          <circle cx={x} cy={y} r={2.5} className="trace-node" />
        </g>
      ))}
    </svg>
  );
}

const flow: { icon: LucideIcon; label: string; title: string; body: string }[] = [
  {
    icon: Database,
    label: 'Source',
    title: 'Your systems',
    body: 'Accounting, banking, payroll and HR, kept in your own systems and cloud region.',
  },
  {
    icon: LockKeyhole,
    label: 'Access',
    title: 'Your controls',
    body: 'Named access you grant and can withdraw, with every session logged. ISO 27001.',
  },
  {
    icon: Cpu,
    label: 'Automate',
    title: 'Hexa Intelligence',
    body: 'Apps take the repeat work and run checks as the work happens.',
  },
  {
    icon: Users,
    label: 'Review',
    title: 'Hexa team',
    body: 'People review what the checks hold back and apply judgement.',
  },
  {
    icon: FileCheck2,
    label: 'Deliver',
    title: 'You',
    body: 'Work and reporting ready to read, with an audit trail behind each step.',
  },
];

// How work moves through an engagement, drawn as a pipeline with data packets
// travelling between the stages. Horizontal on large screens, vertical below.
export function FlowDiagram({ dark }: { dark?: boolean }) {
  return (
    <div className={`flow relative ${dark ? 'flow-dark' : ''}`}>
      <div className="flow-line" aria-hidden>
        <span className="flow-packet" />
        <span className="flow-packet" style={{ animationDelay: '-1.6s' }} />
        <span className="flow-packet" style={{ animationDelay: '-3.2s' }} />
      </div>
      <ol className="relative grid gap-4 lg:grid-cols-5 lg:gap-5">
        {flow.map(({ icon: Icon, label, title, body }, i) => (
          <li key={title} className="relative pl-16 lg:pl-0">
            <span
              className="app-hex absolute left-0 top-1 lg:static flex items-center justify-center w-12 h-12 lg:mx-auto lg:mb-5 text-white"
              style={{ background: i === 2 ? 'var(--hexa-gradient)' : 'var(--hexa-ink)' }}
            >
              <Icon className="w-5 h-5" aria-hidden />
            </span>
            <div className={`${dark ? 'glass' : 'card'} p-5 h-full lg:h-[calc(100%-4.25rem)]`}>
              <p className={`font-mono text-[10.5px] uppercase tracking-[0.12em] ${dark ? 'text-white/45' : 'text-hexa-ink/45'}`}>
                {String(i + 1).padStart(2, '0')} <span className="opacity-50">/</span> {label}
              </p>
              <h3 className="mt-2 font-bold text-lg leading-tight">{title}</h3>
              <p className={`mt-2 text-[14.5px] leading-relaxed ${dark ? 'text-on-dark-muted' : 'text-muted'}`}>{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
