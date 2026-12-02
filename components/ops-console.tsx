'use client';

import { useEffect, useState } from 'react';

type Status = 'OK' | 'REVIEW' | 'SENT' | 'QUEUED' | 'DONE';

// Illustrative activity, named by app and finance or operations process. No
// volumes or figures: the console shows the kind of work, not claimed output.
const feed: { app: string; task: string; status: Status }[] = [
  { app: 'HexaFlow-AP', task: 'Supplier invoices captured and coded', status: 'OK' },
  { app: 'HexaComply', task: 'Filing deadlines checked for the week', status: 'OK' },
  { app: 'HexaInsights', task: 'Cash position refreshed', status: 'OK' },
  { app: 'HexaFlow-AP', task: 'Possible duplicate invoice held', status: 'REVIEW' },
  { app: 'CLIO', task: 'Audit request matched to evidence', status: 'OK' },
  { app: 'APEX', task: 'Payroll variances checked against last run', status: 'OK' },
  { app: 'Hexa team', task: 'Held items reviewed and cleared', status: 'DONE' },
  { app: 'HexaInsights', task: 'Management pack ready to read', status: 'OK' },
  { app: 'HexaSign', task: 'Engagement letter sent for signature', status: 'SENT' },
  { app: 'HexaHire', task: 'Shortlist ready for interview', status: 'OK' },
  { app: 'HexaOutreach', task: 'Follow-ups scheduled', status: 'QUEUED' },
  { app: 'HexaComply', task: 'Tax return checklist updated', status: 'OK' },
];

const VISIBLE = 7;
const FIRST = 4;
const START = 9 * 3600; // the simulated day starts at 09:00
// Deterministic gaps between entries, so the server and client render the same first frame.
const gap = (i: number) => 41 + ((i * 53) % 97);
const stamp = (sec: number) => {
  const s = sec % 86400;
  return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((v) => String(v).padStart(2, '0')).join(':');
};

const statusClass: Record<Status, string> = {
  OK: 'text-[#3DDC84]',
  DONE: 'text-[#3DDC84]',
  REVIEW: 'text-[#FFB547]',
  SENT: 'text-[#FF6DB8]',
  QUEUED: 'text-[#B69CFF]',
};

export default function OpsConsole() {
  const [count, setCount] = useState(FIRST);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(VISIBLE);
      return;
    }
    const id = window.setInterval(() => setCount((c) => c + 1), 2200);
    return () => window.clearInterval(id);
  }, []);

  const lines: { key: number; time: string; app: string; task: string; status: Status }[] = [];
  let t = START;
  for (let i = 0; i < count; i++) {
    t += gap(i);
    if (i >= count - VISIBLE) lines.push({ key: i, time: stamp(t), ...feed[i % feed.length] });
  }

  return (
    <figure className="relative">
      <div className="absolute -inset-6 rounded-[32px] opacity-35 blur-3xl" style={{ background: 'var(--hexa-gradient)' }} aria-hidden />
      <div className="console glass relative overflow-hidden" aria-hidden>
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 font-mono text-[11px] tracking-wide">
          <span className="text-white/60">
            hexa-intelligence <span className="text-white/30">/</span> <span className="text-white">ops-log</span>
          </span>
          <span className="inline-flex items-center gap-2 text-white/80">
            <span className="live-dot !w-2 !h-2" />
            RUNNING
          </span>
        </div>

        <ol className="px-5 pt-4 pb-3 font-mono text-[12px] leading-[1.55] min-h-[236px]">
          {lines.map((l, i) => (
            <li
              key={l.key}
              className={`grid grid-cols-[1fr_auto] sm:grid-cols-[64px_104px_1fr_auto] gap-x-3 py-[5px] ${
                i === lines.length - 1 && count > FIRST ? 'console-line-new' : ''
              }`}
            >
              <span className="hidden sm:block text-white/35">{l.time}</span>
              <span className="hidden sm:block text-[#FF6DB8] truncate">{l.app}</span>
              <span className="text-white/85 sm:truncate">
                <span className="sm:hidden text-[#FF6DB8]">{l.app} </span>
                {l.task}
              </span>
              <span className={`text-right font-bold ${statusClass[l.status]}`}>{l.status}</span>
            </li>
          ))}
          <li className="py-[5px] text-white/50">
            <span className="text-[#FF6DB8]">&gt;</span> <span className="console-caret" />
          </li>
        </ol>

        <div className="grid grid-cols-3 border-t border-white/10 font-mono text-[10.5px] uppercase tracking-[0.08em]">
          {[
            ['Checks', 'Before review'],
            ['Audit trail', 'On'],
            ['Access', 'Your controls'],
          ].map(([k, v], i) => (
            <div key={k} className={`px-4 py-3 ${i > 0 ? 'border-l border-white/10' : ''}`}>
              <p className="text-white/40">{k}</p>
              <p className="mt-0.5 text-white/85">{v}</p>
            </div>
          ))}
        </div>
      </div>
      <figcaption className="relative mt-4 font-mono text-[11px] text-white/45">
        Illustrative: the kind of work Hexa Intelligence runs in an engagement.
      </figcaption>
    </figure>
  );
}
