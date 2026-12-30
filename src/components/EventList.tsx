'use client'

/**
 * The events list with its type chips and sort — the design's own control.
 *
 * ── EVERY EVENT IS IN THE SERVER-RENDERED HTML ─────────────────────────────
 *
 * This is a client component because the chips and the sort are genuine
 * interactivity, but it receives the whole list as a prop from a Server
 * Component. Nothing is fetched here. So a crawler — and a reader with
 * JavaScript off — gets every event in the initial HTML, which is the rule the
 * whole network is built on: content that is not in the first response does
 * not exist.
 *
 * The filtering is `hidden`, not a splice: a chip hides rows rather than
 * removing them from the document, so the markup a crawler reads is the same
 * one whichever chip is pressed.
 */
import { useMemo, useState } from 'react'
import Link from 'next/link'
import { COPY } from '@/constants/copy'
import type { BbdEvent } from '@shared/types/bigbrightday'

const TYPES = ['All', 'Public', 'Family', 'Music', 'Business'] as const

type Order = 'date' | 'added'

function parts(iso: string): { weekday: string; day: string; rest: string } {
  const d = new Date(iso)

  return {
    weekday: d.toLocaleDateString('en-GB', { weekday: 'short' }),
    day: String(d.getDate()),
    rest: d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }),
  }
}

export default function EventList({ events }: { events: BbdEvent[] }) {
  const [kind, setKind] = useState<string>('All')
  const [order, setOrder] = useState<Order>('date')

  const sorted = useMemo(() => {
    const copy = [...events]

    copy.sort((a, b) =>
      order === 'date'
        ? a.starts_at.localeCompare(b.starts_at)
        // "Newest first" means most recently ANNOUNCED. An event with no
        // announcement falls back to its start date, so a draft that was just
        // published does not sort as if it were announced in 1970.
        : (b.announced_at ?? b.starts_at).localeCompare(a.announced_at ?? a.starts_at),
    )

    return copy
  }, [events, order])

  const shown = sorted.filter((e) => kind === 'All' || e.type === kind)

  if (events.length === 0) {
    return <p className="py-[30px]">{COPY.events.emptyAll}</p>
  }

  return (
    <>
      <div className="mt-[26px] mb-2 flex flex-wrap gap-2.5" role="group" aria-label={COPY.events.filterLabel}>
        {TYPES.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={kind === t}
            onClick={() => setKind(t)}
            className={`min-h-11 cursor-pointer rounded-full border-2 border-[var(--color-ink)] px-[18px] py-2 text-base font-semibold ${
              kind === t ? 'bg-[var(--color-ink)] text-white' : 'bg-white text-[var(--color-ink)]'
            }`}
          >
            {t === 'All' ? COPY.events.all : t}
          </button>
        ))}

        <label className="ml-auto flex items-center gap-2 font-semibold">
          {COPY.events.order.label}
          <select
            className="field w-auto"
            value={order}
            onChange={(e) => setOrder(e.target.value as Order)}
          >
            <option value="date">{COPY.events.order.soonest}</option>
            <option value="added">{COPY.events.order.newest}</option>
          </select>
        </label>
      </div>

      <div aria-live="polite">
        {shown.length === 0 && <p className="py-[30px]">{COPY.events.empty}</p>}

        {sorted.map((e) => {
          const p = parts(e.starts_at)
          const visible = kind === 'All' || e.type === kind

          return (
            <article
              key={e.id}
              hidden={!visible}
              className="grid grid-cols-[92px_minmax(0,1fr)] items-start gap-x-[18px] gap-y-3 border-b-2 border-[var(--color-ink)] py-6 sm:grid-cols-[130px_minmax(0,1fr)_auto] sm:items-center sm:gap-x-[30px] sm:gap-y-2.5"
            >
              <div className="rounded-[14px] bg-[var(--color-sun)] px-2 py-3 text-center font-semibold leading-[1.25]">
                {p.weekday}
                <b className="block font-display text-[36px] leading-none font-extrabold sm:text-[46px]">
                  {p.day}
                </b>
                {p.rest}
              </div>

              <div>
                <h3 className="text-[23px]">
                  <Link href={`/events/${e.slug}`} className="hover:underline">
                    {e.title}
                  </Link>
                </h3>
                {e.description && <p className="mt-1.5">{e.description}</p>}
                <p className="mt-1.5 text-[15px] font-semibold">
                  {e.type}, {e.venue ?? COPY.events.venueTbc}
                  {e.cancelled && (
                    <span className="ml-2 text-[var(--color-red-deep)]">· {COPY.events.cancelled}</span>
                  )}
                </p>
              </div>

              <Link
                href={`/events/${e.slug}`}
                className="btn btn-ink col-start-2 justify-self-start sm:col-start-auto"
              >
                {COPY.events.details}
              </Link>
            </article>
          )
        })}
      </div>
    </>
  )
}
