import type { Metadata } from 'next'
import EventList from '@/components/EventList'
import SubscribeForm from '@/components/SubscribeForm'
import { getEvents } from '@/lib/api'
import { COPY } from '@/constants/copy'

export const metadata: Metadata = {
  title: 'Upcoming events',
  description:
    'Every Big Bright Day date announced so far — public events, family days, music and business events. Subscribe and new dates reach you by email.',
  alternates: { canonical: '/events' },
}

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <>
      <section className="band bg-[linear-gradient(#ffc31a,#ffe07a)]">
        <div className="wrap">
          <h1 className="text-[clamp(36px,5.4vw,52px)]">{COPY.events.heading}</h1>
          <p className="mt-4 max-w-[52ch] text-[19px]">
            Every date we have announced. Nothing here is a placeholder — if the list is empty, we
            have not announced one yet.
          </p>
        </div>
      </section>

      <section className="band bg-white">
        <div className="wrap">
          <EventList events={events} />
        </div>
      </section>

      <section className="band bg-[var(--color-sun)]" id="subscribe">
        <div className="wrap grid grid-cols-1 items-start gap-x-[70px] gap-y-9 min-[800px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="text-[clamp(32px,4.4vw,46px)]">{COPY.subscribe.heading}</h2>
            <p className="mt-4">{COPY.subscribe.lead}</p>
            <p className="mt-4 text-[15px]">{COPY.subscribe.privacy}</p>
          </div>
          <SubscribeForm />
        </div>
      </section>
    </>
  )
}
