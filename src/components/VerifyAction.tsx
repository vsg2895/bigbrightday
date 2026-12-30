'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

type State = 'working' | 'done' | 'expired' | 'failed'

/**
 * Posts the confirmation once and reports what happened.
 *
 * ── ONCE, EVEN UNDER STRICT MODE ───────────────────────────────────────────
 *
 * React runs effects twice in development, and this one has a side effect at
 * the other end. The ref guard is what makes the second run a no-op. The API
 * is idempotent as well — confirming twice is not an error there — so this is
 * belt and braces rather than the only protection.
 */
export default function VerifyAction({ token }: { token: string }) {
  const [state, setState] = useState<State>('working')
  const [message, setMessage] = useState('')
  const fired = useRef(false)

  useEffect(() => {
    if (fired.current) return
    fired.current = true

    void (async () => {
      try {
        const res = await fetch(`/api/bbd/verify/${encodeURIComponent(token)}`, { method: 'POST' })
        const body = (await res.json().catch(() => ({}))) as { message?: string }

        setMessage(body.message ?? '')
        setState(res.ok ? 'done' : res.status === 410 ? 'expired' : 'failed')
      } catch {
        setState('failed')
      }
    })()
  }, [token])

  if (state === 'working') {
    return <p className="text-[19px]" role="status" aria-live="polite">Confirming…</p>
  }

  return (
    <div role="status" aria-live="polite">
      <h1 className="text-[clamp(32px,4.4vw,46px)]">
        {state === 'done'
          ? 'You are on the list'
          : state === 'expired'
            ? 'That link has expired'
            : 'That did not work'}
      </h1>

      <p className="mt-4 text-[19px]">
        {message
          || (state === 'done'
            ? 'We will email you when a date is announced.'
            : 'Subscribe again and we will send a new link.')}
      </p>

      <p className="mt-6">
        <Link href={state === 'done' ? '/events' : '/#subscribe'} className="btn">
          {state === 'done' ? 'See upcoming events' : 'Subscribe again'}
        </Link>
      </p>
    </div>
  )
}
