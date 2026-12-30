import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/config'

/**
 * `/api/` and the two token paths are disallowed.
 *
 * The token paths are not secret-by-obscurity — the URL IS the credential, and
 * those pages also carry `robots: { index: false }` — but a crawler following
 * an unsubscribe link out of a page it scraped would opt somebody out. Both
 * locks are deliberate.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/verify/', '/unsubscribe/'] }],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  }
}
