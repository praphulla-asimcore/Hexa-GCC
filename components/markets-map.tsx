'use client';

import { useState } from 'react';
import { MAP_H, MAP_W, LAND_PATHS, MARKET_PATHS, MARKET_PINS } from '@/lib/markets-map-data';

// Interactive map of the markets where Hexamatics Group operates.
// Point at, tap or tab to a market to see its role. Malaysia (group headquarters)
// and Nepal (Kathmandu delivery centre) are the two key sites and show in magenta.

type Market = { id: string; name: string; role: string; body: string; key?: boolean };

const markets: Market[] = [
  { id: 'malaysia', name: 'Malaysia', role: 'Group headquarters', body: 'Hexamatics Group is headquartered in Malaysia and has operated across Asia since 2002.', key: true },
  { id: 'nepal', name: 'Nepal', role: 'Kathmandu delivery centre', body: 'Our primary delivery centre for finance and technology teams, in our own building, and an ACCA Approved Employer.', key: true },
  { id: 'singapore', name: 'Singapore', role: 'Group operations', body: 'Group operations in Singapore, behind the clients we serve across the region.' },
  { id: 'indonesia', name: 'Indonesia', role: 'Group operations', body: 'Group operations in Indonesia, behind the clients we serve across the region.' },
  { id: 'philippines', name: 'Philippines', role: 'Group operations', body: 'Group operations in the Philippines, behind the clients we serve across the region.' },
  { id: 'vietnam', name: 'Vietnam', role: 'Group operations', body: 'Group operations in Vietnam, behind the clients we serve across the region.' },
  { id: 'myanmar', name: 'Myanmar', role: 'Group operations', body: 'Group operations in Myanmar, behind the clients we serve across the region.' },
  { id: 'sri-lanka', name: 'Sri Lanka', role: 'Group operations', body: 'Group operations in Sri Lanka, behind the clients we serve across the region.' },
  { id: 'taiwan', name: 'Taiwan', role: 'Group operations', body: 'Group operations in Taiwan, behind the clients we serve across the region.' },
];

const MAGENTA = '#E91E8C';
const PURPLE = '#7B2FBE';

export default function MarketsMap() {
  const [active, setActive] = useState<string>('malaysia');
  const current = markets.find((m) => m.id === active)!;

  return (
    <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:items-center">
      <div className="relative rounded-2xl bg-white border border-black/5 overflow-hidden">
        <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} className="w-full h-auto block" role="img" aria-label="Map of the nine markets where Hexamatics Group operates">
          <rect width={MAP_W} height={MAP_H} fill="#FBFAFD" />
          {LAND_PATHS.map((d, i) => (
            <path key={i} d={d} fill="#E9E7F0" stroke="#FFFFFF" strokeWidth={1} />
          ))}
          {markets.map((m) => {
            const on = m.id === active;
            return (
              <path
                key={m.id}
                d={MARKET_PATHS[m.id]}
                fill={on ? MAGENTA : m.key ? MAGENTA : PURPLE}
                fillOpacity={on ? 1 : m.key ? 0.75 : 0.55}
                stroke="#FFFFFF"
                strokeWidth={1.2}
                className="cursor-pointer transition-[fill,fill-opacity] duration-200"
                onMouseEnter={() => setActive(m.id)}
                onClick={() => setActive(m.id)}
              />
            );
          })}
          {markets.map((m) => {
            const [x, y] = MARKET_PINS[m.id];
            const on = m.id === active;
            return (
              <g key={`pin-${m.id}`} className="cursor-pointer" onMouseEnter={() => setActive(m.id)} onClick={() => setActive(m.id)}>
                {on && (
                  <circle cx={x} cy={y} r={10} fill="none" stroke={MAGENTA} strokeWidth={2}>
                    <animate attributeName="r" from="10" to="26" dur="1.6s" repeatCount="indefinite" />
                    <animate attributeName="opacity" from="0.9" to="0" dur="1.6s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle cx={x} cy={y} r={on ? 9 : 7} fill="#FFFFFF" stroke={on || m.key ? MAGENTA : PURPLE} strokeWidth={3} />
              </g>
            );
          })}
          {(() => {
            const [x, y] = MARKET_PINS[current.id];
            const left = x > MAP_W - 260;
            const label = current.name;
            const w = label.length * 11 + 28;
            const bx = left ? x - 16 - w : x + 16;
            return (
              <g pointerEvents="none">
                <rect x={bx} y={y - 17} width={w} height={34} rx={17} fill="#080818" />
                <text x={bx + w / 2} y={y + 6} textAnchor="middle" fontSize={17} fontWeight={700} fill="#FFFFFF" fontFamily="Arial, sans-serif">
                  {label}
                </text>
              </g>
            );
          })()}
        </svg>
      </div>

      <div>
        <div className="grid grid-cols-3 gap-x-6 gap-y-8 mb-8">
          {[['9', 'markets'], ['800+', 'people'], ['200+', 'clients']].map(([n, l]) => (
            <div key={l} className="border-t border-black/15 pt-3">
              <p className="text-3xl font-bold tracking-tight">{n}</p>
              <p className="text-sm text-muted mt-1">{l}</p>
            </div>
          ))}
        </div>

        <div className="border-t-2 pt-5 mb-6 min-h-[132px]" style={{ borderColor: MAGENTA }} aria-live="polite">
          <p className="text-sm font-bold uppercase tracking-[0.14em]" style={{ color: current.key ? MAGENTA : PURPLE }}>
            {current.role}
          </p>
          <h3 className="text-2xl font-bold mt-1">{current.name}</h3>
          <p className="text-muted mt-2 leading-relaxed">{current.body}</p>
        </div>

        <ul className="flex flex-wrap gap-2">
          {markets.map((m) => {
            const on = m.id === active;
            return (
              <li key={m.id}>
                <button
                  type="button"
                  aria-pressed={on}
                  onMouseEnter={() => setActive(m.id)}
                  onFocus={() => setActive(m.id)}
                  onClick={() => setActive(m.id)}
                  className={`rounded-full border px-4 py-2 text-sm font-bold transition-colors ${
                    on ? 'bg-hexa-ink text-white border-hexa-ink' : 'bg-white border-black/15 hover:border-hexa-magenta'
                  }`}
                >
                  {m.name}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
