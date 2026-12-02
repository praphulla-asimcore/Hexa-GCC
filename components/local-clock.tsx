'use client';

import { useEffect, useState } from 'react';

const format = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kathmandu',
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
});

// Live local time at the Kathmandu delivery centre. Rendered after mount so the
// server and client markup match.
export default function LocalClock({ className = '' }: { className?: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const tick = () => setTime(format.format(new Date()));
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className={`inline-flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.12em] ${className}`}>
      <span className="live-dot !w-2 !h-2" aria-hidden />
      <span>
        Kathmandu delivery centre <span className="opacity-40">/</span> Local time{' '}
        <span className="text-white tabular-nums">{time ?? '--:--'}</span> NPT
      </span>
    </span>
  );
}
