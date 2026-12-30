/**
 * Structured data and share metadata for Big Bright Day.
 *
 * ── `Event` IS ONLY EMITTED WHEN IT IS TRUE ────────────────────────────────
 *
 * schema.org requires a location on an Event, and this company announces dates
 * before it books rooms — "venue to be confirmed" is a real state the design
 * names. So the API decides (`has_structured_data`) and this file obeys: a
 * date with no venue, a draft or a cancelled event gets NO Event block rather
 * than one naming a place that does not exist. Marking up something untrue is
 * worse for a site than marking up nothing.
 *
 * A cancelled event is excluded too. The correct markup for one is
 * `eventStatus: EventCancelled`, which is worth adding when there is a
 * cancellation flow; a plain `Event` would tell search engines to come.
 */
import type { Event as SchemaEvent, Organization, WebSite, WithContext } from 'schema-dts'
import { SITE_URL } from '@/lib/config'
import { COMPANY, COPY } from '@/constants/copy'
import type { BbdEvent } from '@shared/types/bigbrightday'

export const ORGANIZATION_ID = `${SITE_URL}/#organization`
export const WEBSITE_ID = `${SITE_URL}/#website`

export const SHARE_IMAGE_ALT = 'Big Bright Day — event organisers'
export const SHARE_IMAGES = [
  { url: '/icon.svg', width: 512, height: 512, alt: SHARE_IMAGE_ALT },
]

/**
 * The company itself.
 *
 * `legalName` and the address are emitted ONLY when they are known. An
 * Organization block asserting a legal name nobody has given is a claim about
 * a real business, and the brief forbids inventing one — so the optional
 * fields are spread in conditionally rather than filled with placeholders.
 */
export function buildOrganizationSchema(): WithContext<Organization> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: COPY.brand,
    url: SITE_URL,
    description:
      'Big Bright Day plans public events, weddings, company days and private parties.',
    ...(COMPANY.legalName ? { legalName: COMPANY.legalName } : {}),
    ...(COMPANY.address
      ? { address: { '@type': 'PostalAddress' as const, streetAddress: COMPANY.address } }
      : {}),
    ...(COMPANY.email ? { email: COMPANY.email } : {}),
  }
}

export function buildWebSiteSchema(): WithContext<WebSite> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: SITE_URL,
    name: COPY.brand,
    publisher: { '@id': ORGANIZATION_ID },
  }
}

/** An `Event` block, or `null` when the data does not support one. */
export function buildEventSchema(event: BbdEvent): WithContext<SchemaEvent> | null {
  if (!event.has_structured_data || event.venue === null) return null

  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.title,
    startDate: event.starts_at,
    url: `${SITE_URL}/events/${event.slug}`,
    eventStatus: 'https://schema.org/EventScheduled',
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: { '@type': 'Place', name: event.venue, address: event.venue },
    organizer: { '@id': ORGANIZATION_ID },
    ...(event.description ? { description: event.description } : {}),
    ...(event.image_url ? { image: event.image_url } : {}),
  }
}

/**
 * JSON-LD as a string for `dangerouslySetInnerHTML`.
 *
 * `<` is escaped so a stray `</script>` inside any field cannot close the
 * block and turn stored text into markup. That is the whole reason this
 * helper exists rather than `JSON.stringify` at each call site.
 */
export function jsonLdScript(nodes: unknown): string {
  return JSON.stringify(nodes).replace(/</g, '\\u003c')
}
