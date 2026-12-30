/**
 * Big Bright Day — everything this site reads from the API.
 *
 * ── THE SITE KEY NEVER REACHES A BROWSER ───────────────────────────────────
 *
 * Every call here runs in a Server Component or a Route Handler, so
 * `API_SITE_KEY` stays on this server. A client component that needed data
 * gets a route handler under `src/app/api/` wrapping the call, which is what
 * `api/bbd/*` is. Exposing the key is a critical security incident, and the
 * prefix-free name is deliberate: anything `NEXT_PUBLIC_` is inlined into the
 * browser bundle.
 *
 * ── IT IS ALSO WHAT SEO NEEDS ──────────────────────────────────────────────
 *
 * Fetching on the server means the events are in the initial HTML. A list
 * assembled by the browser is a list a crawler does not see.
 */
import { API_URL } from '@/lib/config'
import type { BbdEvent } from '@shared/types/bigbrightday'

const SITE = process.env.NEXT_PUBLIC_SITE_SLUG
const KEY = process.env.API_SITE_KEY

if (!SITE) throw new Error('NEXT_PUBLIC_SITE_SLUG is required')
if (!KEY) throw new Error('API_SITE_KEY is required (server-side env)')

/**
 * One fetch, tagged so Laravel's revalidation webhook can drop it.
 *
 * `revalidate: 300` rather than the casino sites' 3600: an events company
 * announces a date and expects it on the site, and five minutes is the
 * difference between "it is live" and a phone call. The tag is what makes an
 * admin save instant; the interval is only the floor under a missed webhook.
 */
async function publicFetch<T>(path: string, tags: string[] = []): Promise<T> {
  const res = await fetch(`${API_URL}/sites/${SITE}/bbd${path}`, {
    headers: { 'X-Site-Key': KEY as string, Accept: 'application/json' },
    next: { revalidate: 300, tags: [`site:${SITE}`, ...tags] },
  })

  if (!res.ok) throw new Error(`API ${path} failed: ${res.status}`)

  return res.json() as Promise<T>
}

/**
 * Published upcoming events, soonest first.
 *
 * FAILS SOFT, and that is the one place this site does. A build runs this, and
 * an API hiccup during a deploy would otherwise fail the whole build over a
 * list that is allowed to be empty — the design has a written empty state for
 * exactly that. Every other call here is allowed to throw.
 */
export async function getEvents(): Promise<BbdEvent[]> {
  try {
    const { data } = await publicFetch<{ data: BbdEvent[] }>('/events', ['bbd-events'])

    return data
  } catch {
    return []
  }
}

/** One event by slug, or null when it is not published. */
export async function getEvent(slug: string): Promise<BbdEvent | null> {
  try {
    return await publicFetch<BbdEvent>(`/events/${encodeURIComponent(slug)}`, [`bbd-event:${slug}`])
  } catch {
    return null
  }
}
