'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Calculator, Code2, Cpu, MapPin, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import { RETENTION } from '@/lib/site';

// Hexa means six. The hive puts the client's operation at the centre with the six
// sides of what Hexa runs around it. One side is lit at a time, cycling on its own
// until the visitor points at or tabs to a side.

const sides: { icon: LucideIcon; label: string; body: string; cta: string; href: string }[] = [
  {
    icon: Calculator,
    label: 'Finance',
    body: 'Record-to-report, payables, receivables, payroll and compliance, run to your process.',
    cta: 'Finance & Accounting',
    href: '/finance',
  },
  {
    icon: Code2,
    label: 'Technology',
    body: 'Product engineering, QA, cloud and data teams that ship inside your product, to your standards.',
    cta: 'Technology',
    href: '/technology',
  },
  {
    icon: Cpu,
    label: 'Hexa Intelligence',
    body: 'Once you sign, our AI developer maps your operation and automates it, starting from apps already in live use.',
    cta: 'Hexa Intelligence',
    href: '/hexa-intelligence',
  },
  {
    icon: ShieldCheck,
    label: 'Security',
    body: 'Work happens inside your systems and cloud region, under your access controls, with every session logged. ISO 27001.',
    cta: 'Security',
    href: '/security',
  },
  {
    icon: Users,
    label: 'People',
    body: `${RETENTION} team retention in FY26, a written training path, and a delivery centre that is an ACCA Approved Employer.`,
    cta: 'About Hexa',
    href: '/about',
  },
  {
    icon: MapPin,
    label: 'Kathmandu',
    body: 'Our primary delivery centre: deep accountancy and engineering talent at a lower fully loaded cost.',
    cta: 'Why Nepal',
    href: '/why-nepal',
  },
];

const VB = 300; // viewBox runs from -300 to 300
const R = 80; // cell circumradius
const D = 150; // centre-to-centre distance
const EDGE = (Math.sqrt(3) / 2) * R; // centre to edge midpoint
const RING = 262;

// Flat-top hexagon
const hex = (cx: number, cy: number, r: number) =>
  Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  }).join(' ');

// Neighbours of a flat-top hexagon sit at 30 + 60k degrees; start at the top.
const dirs = sides.map((_, i) => {
  const a = (Math.PI / 180) * (-90 + 60 * i);
  return { cos: Math.cos(a), sin: Math.sin(a) };
});
const pct = (v: number) => `${((v + VB) / (2 * VB)) * 100}%`;
const CELL_W = `${((2 * R) / (2 * VB)) * 100}%`;
const CELL_H = `${((2 * EDGE) / (2 * VB)) * 100}%`;

export default function HexHive() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [motion, setMotion] = useState(false);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMotion(!window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (!motion || paused) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % sides.length), 3400);
    return () => window.clearInterval(id);
  }, [motion, paused]);

  // A slight 3D tilt towards the pointer.
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = stage.current;
    if (!el || !motion || e.pointerType !== 'mouse') return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--ry', `${(x * 12).toFixed(2)}deg`);
    el.style.setProperty('--rx', `${(-y * 10).toFixed(2)}deg`);
  };
  const untilt = () => {
    stage.current?.style.setProperty('--ry', '0deg');
    stage.current?.style.setProperty('--rx', '0deg');
    setPaused(false);
  };

  const side = sides[active];

  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div
        ref={stage}
        className="hive-stage relative aspect-square"
        onPointerMove={tilt}
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={untilt}
      >
        <div className="absolute inset-[24%] rounded-full blur-3xl opacity-45" style={{ background: 'var(--hexa-gradient)' }} aria-hidden />

        <svg viewBox={`${-VB} ${-VB} ${2 * VB} ${2 * VB}`} className="absolute inset-0 w-full h-full overflow-visible" aria-hidden>
          <defs>
            <linearGradient id="hiveGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E91E8C" />
              <stop offset="100%" stopColor="#7B2FBE" />
            </linearGradient>
          </defs>

          <polygon points={hex(0, 0, 292)} className="hive-ring-outer" />
          <circle r={RING} className="hive-orbit" />
          {motion && (
            <g>
              <circle cx={RING} cy={0} r={3.5} fill="#FF6DB8" />
              <circle cx={-RING} cy={0} r={2.5} fill="#B69CFF" />
              <animateTransform attributeName="transform" type="rotate" from="0" to="360" dur="18s" repeatCount="indefinite" />
            </g>
          )}

          {dirs.map((d, i) => (
            <g key={`spoke-${i}`} className={active === i ? 'is-on' : ''}>
              <line
                x1={d.cos * (D + EDGE + 6)}
                y1={d.sin * (D + EDGE + 6)}
                x2={d.cos * (RING - 9)}
                y2={d.sin * (RING - 9)}
                className="hive-spoke"
              />
              <polygon points={hex(d.cos * RING, d.sin * RING, 8)} className="hive-node" />
            </g>
          ))}

          {dirs.map((d, i) => (
            <g
              key={`cell-${i}`}
              className={`hive-cell ${active === i ? 'is-active' : ''}`}
              style={{ '--i': i } as React.CSSProperties}
            >
              <polygon points={hex(d.cos * D, d.sin * D, R)} />
            </g>
          ))}

          <polygon points={hex(0, 0, R + 14)} className="hive-core-halo" />
          <polygon points={hex(0, 0, R)} className="hive-core" />
          <polygon points={hex(0, 0, R - 13)} className="hive-core-inner" />
        </svg>

        {sides.map((s, i) => {
          const Icon = s.icon;
          return (
            <Link
              key={s.label}
              href={s.href}
              aria-label={`${s.label}: ${s.body}`}
              className={`hive-label ${active === i ? 'is-active' : ''}`}
              style={
                {
                  left: pct(dirs[i].cos * D),
                  top: pct(dirs[i].sin * D),
                  width: CELL_W,
                  height: CELL_H,
                  '--i': i,
                } as React.CSSProperties
              }
              onPointerEnter={() => setActive(i)}
              onFocus={() => {
                setActive(i);
                setPaused(true);
              }}
              onBlur={() => setPaused(false)}
            >
              <Icon className="w-[18px] h-[18px] sm:w-5 sm:h-5" aria-hidden />
              <span>{s.label}</span>
            </Link>
          );
        })}

        <div className="hive-centre" style={{ width: CELL_W, height: CELL_H }} aria-hidden>
          <span className="relative block w-[62%] aspect-[477/110]">
            <Image src="/logo.png" alt="" fill sizes="90px" className="object-contain" />
          </span>
          <span className="mt-1.5 font-mono text-[8px] sm:text-[9.5px] uppercase tracking-[0.14em] text-white/60">Your operation</span>
        </div>
      </div>

      <div className="glass relative mt-3 px-6 py-5">
        <div className="flex items-center justify-between gap-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/45">
          <span>
            Side {String(active + 1).padStart(2, '0')} / 06
          </span>
          <span className="flex gap-1.5" role="group" aria-label="Choose a side">
            {sides.map((s, i) => (
              <button
                key={s.label}
                type="button"
                aria-label={s.label}
                aria-pressed={active === i}
                onClick={() => {
                  setActive(i);
                  setPaused(true);
                }}
                className={`app-hex w-3 h-3 transition-colors ${active === i ? 'bg-[#FF6DB8]' : 'bg-white/20 hover:bg-white/40'}`}
              />
            ))}
          </span>
        </div>
        <p key={active} className="hive-caption mt-3 min-h-[3.2em] text-white/90 leading-relaxed text-[15px]">
          {side.body}
        </p>
        <Link href={side.href} className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-[#FF6DB8] hover:text-white">
          {side.cta} <ArrowRight className="w-4 h-4" aria-hidden />
        </Link>
      </div>
    </div>
  );
}
