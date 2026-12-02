'use client';

import { useEffect, useRef, useState } from 'react';
import { HEXAHIRE_URL } from '@/lib/site';

const WIDGET_SRC = `${HEXAHIRE_URL}/jobs/widget.js`;

// Mounts the HexaHire jobs widget. The widget scans the page for [data-hexa-jobs]
// once when its script runs, so the script is injected on every mount: a plain
// <script> tag would not run again after client-side navigation back to /careers.
// Styling for the markup it renders lives under .jobs-embed in globals.css.
export default function JobsEmbed({ limit = 10 }: { limit?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [count, setCount] = useState<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // The widget prints "company · location · salary" under each title. Client names
    // are not shown on this site, so the company segment is removed before paint.
    const observer = new MutationObserver(() => {
      if (el.childElementCount === 0) return;
      el.querySelectorAll('li > a > span').forEach((span) => {
        const parts = (span.textContent ?? '').split(' · ');
        if (parts.length > 1) span.textContent = parts.slice(1).join(' · ');
      });
      setCount(el.querySelectorAll('li').length);
    });
    observer.observe(el, { childList: true });

    const script = document.createElement('script');
    script.src = WIDGET_SRC;
    script.async = true;
    document.body.appendChild(script);

    return () => {
      observer.disconnect();
      script.remove();
    };
  }, []);

  return (
    <div>
      <div className="flex items-center justify-between gap-4 mb-5" aria-live="polite">
        <p className="inline-flex items-center gap-2.5 text-sm font-bold">
          <span className="live-dot" aria-hidden />
          {count === null ? 'Loading open roles' : count === 0 ? 'No open roles today' : `${count} open ${count === 1 ? 'role' : 'roles'}, updated live`}
        </p>
        <span className="hidden sm:inline text-xs font-bold uppercase tracking-[0.12em] text-muted">Powered by HexaHire</span>
      </div>
      <div ref={ref} className="jobs-embed" data-hexa-jobs="" data-limit={String(limit)} />
    </div>
  );
}
