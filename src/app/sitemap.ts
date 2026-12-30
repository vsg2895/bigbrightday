import type { MetadataRoute } from 'next'
import { getEvents } from '@/lib/api'
import { SITE_URL } from '@/lib/config'

/**
 * The sitemap.
 *
 * ONLY WHAT EXISTS. The old casino URLs are not listed and are not redirected
 * — they answer 410 — so nothing here points a crawler at a page that is
 * deliberately gone.
 *
 * An event's `lastModified` is its announcement, not the build time: a
 * sitemap that restamps every URL on every deploy teaches a crawler that the
 * dates mean nothing.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const events = await getEvents()
  const now = new Date()

  return [
    { url: `${SITE_URL}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE_URL}/events`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified: now, changeFrequency: 'yearly', priority: 0.6 },
    { url: `${SITE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/terms`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${SITE_URL}/cookies`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
    ...events.map((e) => ({
      url: `${SITE_URL}/events/${e.slug}`,
      lastModified: new Date(e.announced_at ?? e.starts_at),
      changeFrequency: 'weekly' as const,
      priority: 0.8,
    })),
  ]
}
