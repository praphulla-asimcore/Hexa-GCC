import { Cpu, Database, FileCheck2, LockKeyhole, Users, type LucideIcon } from 'lucide-react';

// Flat-top hexagon points.
const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

// A constellation of hexagons behind inner-page heroes: linked nodes that drift
// gently, with pulses travelling along the links.
type HexNode = { x: number; y: number; r: number; kind: 'outline' | 'accent' | 'fill' };
const hexNodes: HexNode[] = [
  { x: 520, y: 82, r: 40, kind: 'accent' },
  { x: 425, y: 158, r: 18, kind: 'outline' },
  { x: 548, y: 238, r: 58, kind: 'fill' },
  { x: 418, y: 300, r: 28, kind: 'accent' },
  { x: 318, y: 214, r: 13, kind: 'outline' },
  { x: 556, y: 392, r: 24, kind: 'outline' },
  { x: 392, y: 404, r: 38, kind: 'outline' },
  { x: 282, y: 104, r: 9, kind: 'accent' },
  { x: 446, y: 34, r: 11, kind: 'outline' },
  { x: 236, y: 330, r: 8, kind: 'outline' },
];
const hexLinks: [number, number][] = [
  [0, 1], [1, 2], [1, 4], [2, 3], [3, 4], [3, 6], [2, 5], [4, 7], [0, 8], [6, 9], [5, 6],
];

export function HexField() {
  return (
    <svg
      viewBox="0 0 600 440"
      preserveAspectRatio="xMaxYMid slice"
      className="hexfield absolute inset-y-0 right-0 h-full w-[70%] max-w-[760px] -z-[1] pointer-events-none"
      aria-hidden
    >
      <defs>
        <linearGradient id="hexFieldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E91E8C" />
          <stop offset="100%" stopColor="#7B2FBE" />
        </linearGradient>
      </defs>
      {hexLinks.map(([a, b]) => {
        const d = `M${hexNodes[a].x} ${hexNodes[a].y} L${hexNodes[b].x} ${hexNodes[b].y}`;
        return <path key={`l${a}-${b}`} d={d} className="hf-link" />;
      })}
      {hexLinks.map(([a, b], i) => {
        const d = `M${hexNodes[a].x} ${hexNodes[a].y} L${hexNodes[b].x} ${hexNodes[b].y}`;
        return <path key={`p${a}-${b}`} d={d} pathLength={100} className="hf-pulse" style={{ animationDelay: `${i * 0.7}s` }} />;
      })}
      <polygon points={hex(548, 238, 78)} className="hf-orbit" />
      {hexNodes.map((n, i) => (
        <g key={`${n.x}-${n.y}`} className="hf-node" style={{ animationDelay: `${-i * 1.3}s` }}>
          <polygon points={hex(n.x, n.y, n.r)} className="hf-base" />
          <polygon points={hex(n.x, n.y, n.r)} className={`hf-${n.kind}`} />
          {n.kind === 'fill' && <polygon points={hex(n.x, n.y, n.r * 0.62)} className="hf-inner" />}
        </g>
      ))}
    </svg>
  );
}

// Two large hexagon outlines turning slowly in opposite directions, behind the
// call-to-action band.
export function HexHalo() {
  return (
    <svg viewBox="-320 -320 640 640" className="hexhalo absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[760px] h-[760px] -z-[1] pointer-events-none" aria-hidden>
      <defs>
        <linearGradient id="hexHaloGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#E91E8C" />
          <stop offset="100%" stopColor="#7B2FBE" />
        </linearGradient>
      </defs>
      <polygon points={hex(0, 0, 300)} className="halo-a" />
      <polygon points={hex(0, 0, 228)} className="halo-b" />
      <polygon points={hex(0, 0, 160)} className="halo-c" />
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
