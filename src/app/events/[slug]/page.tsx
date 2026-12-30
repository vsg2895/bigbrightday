import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import SubscribeForm from '@/components/SubscribeForm'
import { getEvent, getEvents } from '@/lib/api'
import { buildEventSchema, jsonLdScript } from '@/lib/seo'
import { COPY } from '@/constants/copy'

type Props = { params: Promise<{ slug: string }> }

/*
 * Pre-rendered at build time, like every `[slug]` route on this network. The
 * list is small and the pages are the thing a search engine indexes, so they
 * should exist as static HTML rather than being built on first request.
 *
 * `dynamicParams` stays at its default (true): an event announced after a
 * build must be reachable before the next one, and ISR revalidates it.
 */
export async function generateStaticParams() {
  const events = await getEvents()

  return events.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const event = await getEvent(slug)

  if (event === null) return { title: 'Event not found' }

  const when = new Date(event.starts_at).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'long', year: 'numeric',
  })

  return {
    title: event.title,
    /*
     * Its own description where there is one, else a sentence built from the
     * facts. Never the same string on two pages: a site whose event pages all
     * share one description is a site with one page as far as a crawler is
     * concerned.
     */
    description: event.description
      ? event.description.slice(0, 160)
      : `${event.title} — a Big Bright Day ${event.type.toLowerCase()} event on ${when}${
          event.venue ? ` at ${event.venue}` : ', venue to be confirmed'
        }.`,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      type: 'website',
      title: event.title,
      ...(event.image_url ? { images: [{ url: event.image_url }] } : {}),
    },
  }
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params
  const event = await getEvent(slug)

  if (event === null) notFound()

  const date = new Date(event.starts_at)
  // `buildEventSchema` returns null unless the event is published AND has a
  // confirmed venue — schema.org requires a location, and marking up a place
  // that does not exist yet is worse than marking up nothing.
  const schema = buildEventSchema(event)

  return (
    <>
      <section className="band bg-[linear-gradient(#ffc31a,#ffe07a)]">
        <div className="wrap">
          <nav aria-label="Breadcrumb" className="mb-4 text-[15px] font-semibold">
            <Link href="/events" className="underline">{COPY.events.heading}</Link>
          </nav>

          <h1 className="max-w-[20ch] text-[clamp(36px,5.4vw,52px)]">{event.title}</h1>

          {event.cancelled && (
            <p className="mt-4 inline-block rounded-xl bg-[var(--color-red)] px-4 py-2 font-semibold text-white">
              {/* A cancelled event STAYS on the site. People have the date because
                  we emailed it to them; removing the page leaves them turning up. */}
              This event has been cancelled.
            </p>
          )}

          <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <dt className="text-[15px] font-semibold">When</dt>
              <dd>
                <time dateTime={event.starts_at}>
                  {date.toLocaleDateString('en-GB', {
                    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
                  })}
                  {', '}
                  {date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                </time>
              </dd>
            </div>
            <div>
              <dt className="text-[15px] font-semibold">Where</dt>
              <dd>{event.venue ?? COPY.events.venueTbc}</dd>
            </div>
            <div>
              <dt className="text-[15px] font-semibold">Type</dt>
              <dd>{event.type}</dd>
            </div>
          </dl>
        </div>
      </section>

      {event.description && (
        <section className="band bg-white">
          <div className="wrap">
            <p className="max-w-[62ch] whitespace-pre-line text-[19px]">{event.description}</p>
          </div>
        </section>
      )}

      <section className="band bg-[var(--color-sun)]" id="subscribe">
        <div className="wrap grid grid-cols-1 items-start gap-x-[70px] gap-y-9 min-[800px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="text-[clamp(32px,4.4vw,46px)]">{COPY.subscribe.heading}</h2>
            <p className="mt-4">{COPY.subscribe.lead}</p>
            <p className="mt-4 text-[15px]">{COPY.subscribe.privacy}</p>
          </div>
          {/* The type of the event being read is ticked for them. */}
          <SubscribeForm preselect={event.type} />
        </div>
      </section>

      {schema !== null && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }} />
      )}
    </>
  )
}
