/**
 * The casino site that used to live here.
 *
 * ── WHY 410 AND NOT 301 ────────────────────────────────────────────────────
 *
 * bigbrightday.com was a casino affiliate site until 2026-12-30. Those URLs
 * are not MOVED — there is no events page that corresponds to a casino review
 * — they are gone, and redirecting them all to the home page of an unrelated
 * business is a soft 404: search engines treat it as one, readers arriving
 * from an old link get something they did not ask for, and the events company
 * inherits the gambling site's inbound links.
 *
 * 410 Gone says what is true and gets the URL dropped from the index faster
 * than a 404 does. It is deliberate and was confirmed before the rebuild: the
 * positions those pages held are lost either way, and the only choice is
 * whether the new site pretends to be the old one.
 *
 * PREFIXES, not an exhaustive list. Every one of these had a `[slug]` under
 * it, so enumerating them is impossible and unnecessary.
 */
const GONE_PREFIXES = [
  '/casinos',
  '/categories',
  '/special-offers',
  '/bonuses',
  '/forum',
  '/guides',
  '/news',
  '/authors',
  '/reviews',
] as const

/**
 * The legal pages the casino site seeded, which have events equivalents at
 * different paths. These ARE moved, so they are the one exception: a privacy
 * policy is the same kind of document whatever the business, and a reader
 * following an old link to one should land on the current one.
 */
const MOVED: Record<string, string> = {
  '/privacy-policy': '/privacy',
  '/terms-and-conditions': '/terms',
  '/terms-of-service': '/terms',
  '/cookie-policy': '/cookies',
  '/contact-us': '/contact',
  '/about-us': '/',
}

export function movedTo(pathname: string): string | null {
  return MOVED[pathname.replace(/\/+$/, '').toLowerCase()] ?? null
}

export function isGone(pathname: string): boolean {
  const path = pathname.toLowerCase()

  return GONE_PREFIXES.some((p) => path === p || path.startsWith(`${p}/`))
}
