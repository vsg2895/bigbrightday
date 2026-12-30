import Link from 'next/link'
import type { Metadata } from 'next'
import HeroScene from '@/components/HeroScene'
import EventList from '@/components/EventList'
import SubscribeForm from '@/components/SubscribeForm'
import EnquiryForm from '@/components/EnquiryForm'
import { getEvents } from '@/lib/api'
import { COPY } from '@/constants/copy'

export const metadata: Metadata = {
  title: 'Big Bright Day — event organisers',
  description:
    'Big Bright Day plans public events, weddings, company days and private parties. See upcoming events and get new dates by email.',
  alternates: { canonical: '/' },
}

/*
 * Server-rendered, with the events fetched here. The whole list is in the
 * initial HTML; `EventList` is a client component only because its chips and
 * its sort are real interactivity, and it receives the data as a prop.
 */
export default async function Home() {
  const events = await getEvents()

  return (
    <>
      <header className="bg-[linear-gradient(#ffc31a,#ffe07a)]">
        <div className="px-[max(5vw,16px)] pt-[clamp(20px,4vw,48px)] text-center">
          <h1 className="mx-auto max-w-[17ch] text-[clamp(36px,5.4vw,52px)]">{COPY.hero.title}</h1>
          <p className="mx-auto mt-[18px] mb-6 max-w-[46ch] text-[19px]">{COPY.hero.lead}</p>
          <div className="flex flex-wrap items-center justify-center gap-x-[22px] gap-y-3">
            <a href="#subscribe" className="btn">{COPY.hero.primary}</a>
            <a href="#enquire" className="inline-flex min-h-11 items-center p-2.5 font-semibold">
              {COPY.hero.secondary}
            </a>
          </div>
        </div>
        <div className="mt-7">
          <HeroScene alt={COPY.hero.sceneAlt} />
        </div>
      </header>

      <section className="band bg-white" id="events">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-[18px]">
            <div>
              <h2 className="text-[clamp(32px,4.4vw,46px)]">{COPY.events.heading}</h2>
              {/*
                The design's own line here advertises its four SAMPLE events.
                They are not shipped — a company listing dates it has not
                booked is the one thing an events page must not do — so this
                says what the list actually is.
              */}
              <p className="mt-3">
                Everything we have announced so far. Subscribe below and the next one reaches you
                by email.
              </p>
            </div>
            <Link href="/events" className="inline-flex min-h-11 items-center font-semibold underline">
              All events
            </Link>
          </div>

          <EventList events={events} />
        </div>
      </section>

      <section className="band bg-[var(--color-ink)] text-white" id="services">
        <div className="wrap">
          <h2 className="text-[clamp(32px,4.4vw,46px)]">{COPY.services.heading}</h2>
          <div className="mt-9 grid grid-cols-1 gap-x-[60px] gap-y-9 md:grid-cols-2">
            {COPY.services.items.map((s, i) => (
              <div key={s.title} className="grid grid-cols-[64px_minmax(0,1fr)] items-start gap-5 sm:grid-cols-[84px_minmax(0,1fr)]">
                <ServiceIcon index={i} />
                <div>
                  <h3 className="text-[23px]">{s.title}</h3>
                  <p className="mt-2">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="band bg-[var(--color-soft)]" id="steps">
        <div className="wrap">
          <h2 className="text-[clamp(32px,4.4vw,46px)]">{COPY.steps.heading}</h2>
          <ol className="mt-9 grid list-none grid-cols-1 gap-7 p-0 min-[480px]:grid-cols-2 min-[860px]:grid-cols-4">
            {COPY.steps.items.map((s) => (
              <li key={s.title} className="border-t-[6px] border-[var(--color-ink)] pt-4">
                <h3 className="text-[23px]">{s.title}</h3>
                <p className="mt-2">{s.body}</p>
              </li>
            ))}
          </ol>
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

      <section className="band bg-white" id="enquire">
        <div className="wrap grid grid-cols-1 items-start gap-x-[70px] gap-y-9 min-[800px]:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div>
            <h2 className="text-[clamp(32px,4.4vw,46px)]">{COPY.enquiry.heading}</h2>
            <p className="mt-4">{COPY.enquiry.lead}</p>
          </div>
          <EnquiryForm />
        </div>
      </section>
    </>
  )
}

/** The four drawn icons, straight from the design. Decorative — the heading beside each says what it is. */
function ServiceIcon({ index }: { index: number }) {
  const shapes = [
    <>
      <path d="M14 60V38h56v22z" fill="#d02145" />
      <path d="M8 38 18 22h48l10 16z" fill="#fff" />
      <path d="M34 60V46h16v14z" fill="#2a1747" />
    </>,
    <>
      <path d="M20 66h44V52H20z" fill="#fff" />
      <path d="M27 52h30V38H27z" fill="#d02145" />
      <path d="M34 38h16V26H34z" fill="#fff" />
      <path d="M42 25c-9-7-5-14 0-9 5-5 9 2 0 9z" fill="#2a1747" />
    </>,
    <>
      <path d="M16 22h52v28H16z" fill="#fff" />
      <path d="M24 42l10-9 8 6 16-11" fill="none" stroke="#d02145" strokeWidth="5" />
      <g fill="#2a1747">
        <circle cx="26" cy="60" r="6" />
        <circle cx="42" cy="60" r="6" />
        <circle cx="58" cy="60" r="6" />
      </g>
    </>,
    <>
      <path d="M30 46 38 72M54 44 40 72" stroke="#2a1747" strokeWidth="3" />
      <ellipse cx="29" cy="32" rx="13" ry="16" fill="#d02145" />
      <ellipse cx="55" cy="30" rx="13" ry="16" fill="#fff" />
    </>,
  ]

  return (
    <svg viewBox="0 0 84 84" aria-hidden="true" className="h-16 w-16 sm:h-[84px] sm:w-[84px]">
      <circle cx="42" cy="42" r="42" fill="#ffcb2e" />
      {shapes[index]}
    </svg>
  )
}
