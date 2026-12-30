'use client'

/**
 * "Plan an event with us".
 *
 * IT HAS NO CONSENT TICK, and that is the design's promise kept rather than an
 * omission: the note under the fields says sending an enquiry does not
 * subscribe you, and the way that stays true is that this form cannot express
 * a subscription. It posts to a different route, which writes to a different
 * table, which no sending path reads.
 *
 * Same hidden `website` honeypot as the subscribe form, for the same reason.
 */
import { useId, useState } from 'react'
import { COPY } from '@/constants/copy'

type Status = 'idle' | 'sending' | 'done' | 'error'

export default function EnquiryForm() {
  const uid = useId()
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [form, setForm] = useState({
    name: '',
    email: '',
    event_type: COPY.enquiry.types[0],
    preferred_date: '',
    message: '',
    website: '',
  })

  function set<K extends keyof typeof form>(key: K, value: string): void {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function submit(e: React.FormEvent<HTMLFormElement>): Promise<void> {
    e.preventDefault()

    if (status === 'sending') return

    setStatus('sending')
    setMessage('')

    try {
      const res = await fetch('/api/bbd/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          // An empty date is "no date yet", which the API takes as null — an
          // empty string would fail its `date` rule and 422 a real enquiry.
          preferred_date: form.preferred_date || null,
        }),
      })

      const body = (await res.json().catch(() => ({}))) as { message?: string }

      if (!res.ok) throw new Error(body.message ?? '')

      setStatus('done')
      setMessage(COPY.enquiry.success)
      setForm({
        name: '',
        email: '',
        event_type: COPY.enquiry.types[0],
        preferred_date: '',
        message: '',
        website: '',
      })
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error && err.message ? err.message : COPY.enquiry.failure)
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-[18px]">
      <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-[18px]">
        <div>
          <label htmlFor={`${uid}-name`} className="font-semibold">{COPY.enquiry.name}</label>
          <input
            id={`${uid}-name`}
            autoComplete="name"
            required
            className="field mt-1"
            placeholder={COPY.enquiry.namePlaceholder}
            value={form.name}
            onChange={(e) => set('name', e.target.value)}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-email`} className="font-semibold">{COPY.enquiry.email}</label>
          <input
            id={`${uid}-email`}
            type="email"
            autoComplete="email"
            required
            className="field mt-1"
            placeholder={COPY.enquiry.emailPlaceholder}
            value={form.email}
            onChange={(e) => set('email', e.target.value)}
          />
        </div>

        <div>
          {/* A <select> takes no placeholder — HTML has none — so the label
              carries the whole of the field's meaning here. */}
          <label htmlFor={`${uid}-type`} className="font-semibold">{COPY.enquiry.type}</label>
          <select
            id={`${uid}-type`}
            className="field mt-1"
            value={form.event_type}
            onChange={(e) => set('event_type', e.target.value)}
          >
            {COPY.enquiry.types.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        <div>
          <label htmlFor={`${uid}-date`} className="font-semibold">{COPY.enquiry.date}</label>
          <input
            id={`${uid}-date`}
            type="date"
            className="field mt-1"
            value={form.preferred_date}
            onChange={(e) => set('preferred_date', e.target.value)}
          />
        </div>
      </div>

      <div>
        <label htmlFor={`${uid}-message`} className="font-semibold">{COPY.enquiry.message}</label>
        <textarea
          id={`${uid}-message`}
          required
          rows={5}
          className="field mt-1 min-h-[130px] py-3"
          placeholder={COPY.enquiry.messagePlaceholder}
          value={form.message}
          onChange={(e) => set('message', e.target.value)}
        />
      </div>

      <p className="text-[15px]">{COPY.enquiry.note}</p>

      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] h-px w-px opacity-0"
        value={form.website}
        onChange={(e) => set('website', e.target.value)}
      />

      <button type="submit" className="btn justify-self-start" disabled={status === 'sending'}>
        {status === 'sending' ? 'Sending…' : COPY.enquiry.submit}
      </button>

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
