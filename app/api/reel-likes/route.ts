import { NextRequest, NextResponse } from 'next/server';
import { Pool } from 'pg';
import { REEL_SLIDE_IDS } from '@/lib/reel';

// Live like counts for the Life at Hexa reel on /careers.
// Storage is a single Postgres table in the database named by LIKES_DATABASE_URL
// (a Neon pooled URL in production). Without that variable the route answers 503
// and the reel keeps likes on the visitor's screen only.
// A visitor's liked slides are kept in a cookie, so a like counts once per browser.

export const dynamic = 'force-dynamic';

const COOKIE = 'hexa_reel_likes';
const ids = new Set<string>(REEL_SLIDE_IDS);

const url = process.env.LIKES_DATABASE_URL;
const globalForPool = globalThis as unknown as { reelPool?: Pool; reelReady?: Promise<unknown> };
const pool = url
  ? (globalForPool.reelPool ??= new Pool({
      connectionString: url,
      max: 3,
      connectionTimeoutMillis: 4000,
      idleTimeoutMillis: 10000,
    }))
  : null;

function ready(db: Pool) {
  globalForPool.reelReady ??= db
    .query(
      `CREATE TABLE IF NOT EXISTS reel_like (
         slide text PRIMARY KEY,
         likes integer NOT NULL DEFAULT 0 CHECK (likes >= 0),
         updated_at timestamptz NOT NULL DEFAULT now()
       )`,
    )
    .catch((err) => {
      globalForPool.reelReady = undefined;
      throw err;
    });
  return globalForPool.reelReady;
}

function likedFrom(req: NextRequest) {
  const raw = req.cookies.get(COOKIE)?.value ?? '';
  return new Set(raw.split('.').filter((id) => ids.has(id)));
}

async function counts(db: Pool) {
  const { rows } = await db.query<{ slide: string; likes: number }>('SELECT slide, likes FROM reel_like');
  const out: Record<string, number> = Object.fromEntries(REEL_SLIDE_IDS.map((id) => [id, 0]));
  rows.forEach((r) => {
    if (ids.has(r.slide)) out[r.slide] = r.likes;
  });
  return out;
}

const noStore = { 'Cache-Control': 'no-store' };

export async function GET(req: NextRequest) {
  if (!pool) return NextResponse.json({ live: false }, { status: 503, headers: noStore });
  try {
    await ready(pool);
    return NextResponse.json(
      { live: true, counts: await counts(pool), liked: [...likedFrom(req)] },
      { headers: noStore },
    );
  } catch (err) {
    console.error('reel-likes GET failed', err);
    return NextResponse.json({ live: false }, { status: 503, headers: noStore });
  }
}

export async function POST(req: NextRequest) {
  if (!pool) return NextResponse.json({ live: false }, { status: 503, headers: noStore });

  const body = await req.json().catch(() => null);
  const slide = body?.slide;
  const like = body?.liked;
  if (typeof slide !== 'string' || !ids.has(slide) || typeof like !== 'boolean') {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400, headers: noStore });
  }

  const liked = likedFrom(req);
  const delta = like && !liked.has(slide) ? 1 : !like && liked.has(slide) ? -1 : 0;

  try {
    await ready(pool);
    const { rows } = await pool.query<{ likes: number }>(
      `INSERT INTO reel_like (slide, likes) VALUES ($1, GREATEST($2::int, 0))
       ON CONFLICT (slide) DO UPDATE
         SET likes = GREATEST(reel_like.likes + $2::int, 0), updated_at = now()
       RETURNING likes`,
      [slide, delta],
    );

    if (like) liked.add(slide);
    else liked.delete(slide);

    const res = NextResponse.json({ live: true, slide, likes: rows[0].likes, liked: like }, { headers: noStore });
    res.cookies.set(COOKIE, [...liked].join('.'), {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      path: '/api/reel-likes',
      maxAge: 60 * 60 * 24 * 365,
    });
    return res;
  } catch (err) {
    console.error('reel-likes POST failed', err);
    return NextResponse.json({ live: false }, { status: 503, headers: noStore });
  }
}
