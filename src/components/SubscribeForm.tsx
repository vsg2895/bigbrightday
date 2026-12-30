'use client'

/**
 * The event-list subscribe form.
 *
 * ── IT POSTS TO OUR OWN ROUTE HANDLER, NEVER TO THE API ────────────────────
 *
 * `/api/bbd/subscribe` runs on this server, attaches `API_SITE_KEY` and
 * forwards. The key never reaches a browser; a client component calling the
 * API directly would have to ship it.
 *
 * ── THE `website` FIELD IS A HONEYPOT AND MUST STAY EMPTY ──────────────────
 *
 * Hidden from people, filled in by bots, and `prohibited` on the server. It
 * carries NO placeholder on purpose — the network's placeholder audit lists
 * this field as one of its two deliberate exceptions, because a placeholder
 * on a field nobody should see is a bug. It is also `aria-hidden` and out of
 * the tab order, so a keyboard or screen-reader user never meets it.
 *
 * ── CONSENT IS SENT AS TEXT, NOT AS A BOOLEAN ──────────────────────────────
 *
 * `consent_text` is the exact sentence rendered beside the tick, posted
 * verbatim and stored verbatim. The wording will be edited one day; the record
 * of what each person actually agreed to must not change with it.
 */
import { useId, useState } from 'react'
import { COPY } from '@/constants/copy'

type Status = 'idle' | 'sending' | 'done' | 'error'

export default function SubscribeForm({ preselect }: { preselect?: string }) {
  const uid = useId()
  const [email, setEmail] = useState('')
  const [website, setWebsite] = useState('')
  const [consent, setConsent] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const [interests, setInterests] = useState<string[]>(() =>
    // The design ticks the first three by default. A preselected type — set by
    // "Email me updates" on an event — is added to that, never instead of it.
    Array.from(new Set([...['Public', 'Family', 'Music'], ...(preselect ? [preselect] : [])])),
  )

  function toggle(value: string): void {
    setInterests((cur) =>
      cur.includes(value) ? cur.filter((v) => v !== value) : [...cur, value],
    )
  }

  async function submit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()

    if (status === 'sending') return

    setStatus('sending')
    setMessage('')

    try {
      const res = await fetch('/api/bbd/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          interests,
          consent,
          consent_text: COPY.subscribe.consent,
          website,
        }),
      })

      const body = (await res.json().catch(() => ({}))) as { message?: string }

      if (!res.ok) throw new Error(body.message ?? '')

      /*
       * ONE MESSAGE, WHATEVER HAPPENED. The API answers identically whether or
       * not the address was already on the list — a form that said "you are
       * already subscribed" would let anyone test who is on it — so the screen
       * must not invent a difference either.
       */
      setStatus('done')
      setMessage(COPY.subscribe.success)
      setEmail('')
      setConsent(false)
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error && err.message ? err.message : COPY.subscribe.failure)
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-[18px]" noValidate={false}>
      <div>
        <label htmlFor={`${uid}-email`} className="font-semibold">
          {COPY.subscribe.emailLabel}
        </label>
        <input
          id={`${uid}-email`}
          type="email"
          autoComplete="email"
          required
          className="field mt-1"
          placeholder={COPY.subscribe.emailPlaceholder}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <fieldset className="m-0 border-0 p-0">
        <legend className="mb-1.5 font-semibold">{COPY.subscribe.legend}</legend>
        <div className="grid grid-cols-1 gap-x-[18px] min-[400px]:grid-cols-2">
          {COPY.subscribe.interests.map((i) => (
            <label key={i.value} className="flex min-h-11 items-center gap-3 py-2">
              <input
                type="checkbox"
                className="m-0 h-6 w-6 flex-none accent-[var(--color-red)]"
                checked={interests.includes(i.value)}
                onChange={() => toggle(i.value)}
              />
              {i.label}
            </label>
          ))}
        </div>
      </fieldset>

      <label className="flex min-h-11 items-start gap-3 py-2">
        <input
          type="checkbox"
          required
          className="m-0 mt-0.5 h-6 w-6 flex-none accent-[var(--color-red)]"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
        />
        <span>{COPY.subscribe.consent}</span>
      </label>

      {/* The honeypot. No label, no placeholder, out of the tab order. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
      />

      <button type="submit" className="btn justify-self-start" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : COPY.subscribe.submit}
      </button>

      {/* `role="status"` so a screen reader hears the outcome without moving
          focus away from the form. */}
      <p
        role="status"
        aria-live="polite"
        className={`font-semibold ${status === 'error' ? 'text-[var(--color-red-deep)]' : ''}`}
      >
        {message}
      </p>
    </form>
  )
}
