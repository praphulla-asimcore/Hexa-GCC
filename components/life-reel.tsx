'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Heart, Send, UserPlus } from 'lucide-react';
import { reelSlides } from '@/lib/reel';
import { TALENT_NETWORK_URL } from '@/lib/site';

const slides = reelSlides;

const pad = (n: number) => String(n).padStart(2, '0');
const compact = (n: number) => (n < 1000 ? String(n) : `${(n / 1000).toFixed(n < 10000 ? 1 : 0).replace(/\.0$/, '')}K`);

export default function LifeReel() {
  const feed = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const visibleRef = useRef(false);
  visibleRef.current = visible;
  const [scrolled, setScrolled] = useState(false);
  const [liked, setLiked] = useState<boolean[]>(() => slides.map(() => false));
  const [burst, setBurst] = useState<number | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  // Live like counts from /api/reel-likes. null until loaded, or when the store is
  // not available, in which case likes stay on this screen only.
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  useEffect(() => {
    let cancelled = false;
    let first = true;
    let timer: number | undefined;
    const load = async () => {
      try {
        const res = await fetch('/api/reel-likes', { cache: 'no-store' });
        if (!res.ok) return false;
        const data: { counts: Record<string, number>; liked: string[] } = await res.json();
        if (cancelled) return false;
        setCounts(data.counts);
        if (first) setLiked(slides.map((s) => data.liked.includes(s.id)));
        first = false;
        return true;
      } catch {
        return false;
      }
    };
    load().then((ok) => {
      if (!ok || cancelled) return;
      timer = window.setInterval(() => {
        if (document.visibilityState === 'visible' && visibleRef.current) load();
      }, 15000);
    });
    return () => {
      cancelled = true;
      window.clearInterval(timer);
    };
  }, []);

  // Which slide is on screen inside the phone.
  useEffect(() => {
    const root = feed.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.slide));
        });
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll('[data-slide]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Whether the phone itself is on screen, so nothing plays while scrolled away.
  useEffect(() => {
    const root = feed.current;
    if (!root) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 });
    io.observe(root);
    return () => io.disconnect();
  }, []);

  // Play only the slide in view; warm up its neighbours.
  useEffect(() => {
    const root = feed.current;
    if (!root) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    root.querySelectorAll<HTMLVideoElement>('video').forEach((v) => {
      const i = Number(v.dataset.index);
      if (Math.abs(i - active) <= 1) v.preload = 'auto';
      if (i === active && visible && !reduced) v.play().catch(() => {});
      else v.pause();
    });
  }, [active, visible]);

  const go = (i: number) => {
    const root = feed.current;
    if (!root) return;
    const next = Math.max(0, Math.min(slides.length - 1, i));
    root.scrollTo({ top: next * root.clientHeight, behavior: 'smooth' });
  };

  const like = (i: number, value?: boolean) => {
    const id = slides[i].id;
    const next = value ?? !liked[i];
    if (next === liked[i]) return;
    setLiked((l) => l.map((v, j) => (j === i ? next : v)));
    if (!counts) return;
    setCounts((c) => (c ? { ...c, [id]: Math.max(0, (c[id] ?? 0) + (next ? 1 : -1)) } : c));
    fetch('/api/reel-likes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ slide: id, liked: next }),
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { likes: number } | null) => {
        if (data) setCounts((c) => (c ? { ...c, [id]: data.likes } : c));
      })
      .catch(() => {});
  };

  const doubleTap = (i: number) => {
    like(i, true);
    setBurst(i);
    window.setTimeout(() => setBurst(null), 800);
  };

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 1800);
  };

  const share = async () => {
    const url = `${window.location.origin}/careers`;
    try {
      if (navigator.share) {
        await navigator.share({ title: 'Life at Hexa', url });
        return;
      }
      await navigator.clipboard.writeText(url);
      flash('Link copied');
    } catch {
      /* share sheet dismissed */
    }
  };

  return (
    <figure className="relative mx-auto w-full max-w-[340px] lg:max-w-[360px] pt-6">
      {/* A tilted gradient card behind the phone, and a soft glow under it */}
      <div className="absolute top-6 bottom-[72px] inset-x-0 rounded-[36px] rotate-[5deg] opacity-90" style={{ background: 'var(--hexa-gradient)' }} aria-hidden />
      <div className="absolute inset-10 rounded-[36px] blur-3xl opacity-60" style={{ background: 'var(--hexa-gradient)' }} aria-hidden />

      <div className="reel relative -rotate-[2deg] aspect-[9/16] overflow-hidden rounded-[32px] border-[6px] border-hexa-ink bg-hexa-ink shadow-[0_30px_80px_rgba(8,8,24,0.35)]">
        <div
          ref={feed}
          onScroll={(e) => !scrolled && e.currentTarget.scrollTop > 8 && setScrolled(true)}
          className="reel-feed absolute inset-0 overflow-y-auto snap-y snap-mandatory"
          tabIndex={0}
          role="region"
          aria-label="Life at Hexa. Scroll for more clips and photos."
        >
          {slides.map((s, i) => (
            <div
              key={s.src}
              data-slide={i}
              className="relative h-full w-full snap-start snap-always overflow-hidden select-none"
              style={s.poster ? { backgroundImage: `url(${s.poster})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}
              onDoubleClick={() => doubleTap(i)}
            >
              {s.kind === 'video' ? (
                <video
                  data-index={i}
                  muted
                  loop
                  playsInline
                  preload={i === 0 ? 'metadata' : 'none'}
                  poster={s.poster}
                  className="absolute inset-0 w-full h-full object-cover"
                  aria-label={s.label}
                >
                  <source src={s.src} type="video/mp4" />
                </video>
              ) : (
                <Image src={s.src} alt={s.label} fill sizes="360px" className="reel-photo object-cover" />
              )}

              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-hexa-ink/90 via-hexa-ink/40 to-transparent pointer-events-none" aria-hidden />
              <div className="absolute left-4 right-[68px] bottom-5 text-white pointer-events-none">
                <p className="flex items-center gap-2 text-[13px] font-bold">
                  <span className="app-hex w-7 h-7 flex items-center justify-center text-[11px]" style={{ background: 'var(--hexa-gradient)' }}>
                    H
                  </span>
                  Team Hexa
                  <span className="font-mono text-[10px] font-normal text-white/60">Kathmandu</span>
                </p>
                <p className="mt-2.5 text-[14px] leading-snug font-semibold">{s.caption}</p>
                <p className="mt-1.5 font-mono text-[10.5px] text-[#FF9BD0]">{s.tag}</p>
              </div>

              {burst === i && <Heart className="reel-burst absolute left-1/2 top-1/2 w-24 h-24 text-[#FF3B6B]" fill="currentColor" aria-hidden />}
            </div>
          ))}
        </div>

        {/* Position, as a row of segments, and the label */}
        <div className="absolute inset-x-0 top-0 p-3 pointer-events-none">
          <div className="flex gap-1" aria-hidden>
            {slides.map((s, i) => (
              <span key={s.src} className={`h-[3px] flex-1 rounded-full transition-colors duration-300 ${i <= active ? 'bg-white' : 'bg-white/30'}`} />
            ))}
          </div>
          <span className="mt-3 inline-flex items-center gap-2 rounded-full bg-hexa-ink/60 backdrop-blur px-3 py-1.5 text-xs font-bold text-white">
            <span className="live-dot !bg-[#FF3B6B]" aria-hidden />
            Life at Hexa
          </span>
        </div>

        {!scrolled && (
          <span className="reel-hint absolute left-1/2 top-[42%] -translate-x-1/2 inline-flex flex-col items-center gap-1 rounded-full bg-hexa-ink/55 backdrop-blur px-4 py-2.5 text-[11px] font-bold text-white pointer-events-none" aria-hidden>
            Scroll for more
            <ChevronDown className="w-4 h-4" />
          </span>
        )}

        {/* Action rail */}
        <div className="absolute right-2.5 bottom-[92px] flex flex-col items-center gap-4 text-white">
          <button type="button" onClick={() => like(active)} aria-pressed={liked[active]} aria-label={counts ? `Like, ${counts[slides[active].id] ?? 0} likes` : 'Like'} className="reel-action">
            <Heart className={`w-6 h-6 ${liked[active] ? 'text-[#FF3B6B] reel-liked' : ''}`} fill={liked[active] ? 'currentColor' : 'none'} aria-hidden />
            <span className="tabular-nums">{counts ? compact(counts[slides[active].id] ?? 0) : 'Like'}</span>
          </button>
          <button type="button" onClick={share} aria-label="Share the careers page" className="reel-action">
            <Send className="w-6 h-6" aria-hidden />
            <span>Share</span>
          </button>
          <a href={TALENT_NETWORK_URL} target="_blank" rel="noopener noreferrer" aria-label="Join the Hexa Talent Network" className="reel-action">
            <span className="app-hex w-10 h-10 flex items-center justify-center" style={{ background: 'var(--hexa-gradient)' }}>
              <UserPlus className="w-5 h-5" aria-hidden />
            </span>
            <span>Join</span>
          </a>
        </div>

        {toast && (
          <span className="absolute left-1/2 bottom-28 -translate-x-1/2 rounded-full bg-white text-hexa-ink px-4 py-2 text-xs font-bold shadow-lg" role="status">
            {toast}
          </span>
        )}
      </div>

      <figcaption className="relative mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(active - 1)}
          disabled={active === 0}
          aria-label="Previous"
          className="w-10 h-10 rounded-full border border-hexa-ink/15 bg-white flex items-center justify-center hover:border-hexa-magenta disabled:opacity-40 disabled:hover:border-hexa-ink/15"
        >
          <ChevronUp className="w-5 h-5" aria-hidden />
        </button>
        <span className="font-mono text-sm tabular-nums">
          <span className="gradient-text font-bold">{pad(active + 1)}</span>
          <span className="text-hexa-ink/40"> / {pad(slides.length)}</span>
        </span>
        <button
          type="button"
          onClick={() => go(active + 1)}
          disabled={active === slides.length - 1}
          aria-label="Next"
          className="w-10 h-10 rounded-full border border-hexa-ink/15 bg-white flex items-center justify-center hover:border-hexa-magenta disabled:opacity-40 disabled:hover:border-hexa-ink/15"
        >
          <ChevronDown className="w-5 h-5" aria-hidden />
        </button>
      </figcaption>
    </figure>
  );
}
