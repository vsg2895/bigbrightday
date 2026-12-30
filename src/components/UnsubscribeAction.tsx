'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'

/**
 * Posts the opt-out once and confirms it.
 *
 * ── IT ONLY EVER REPORTS SUCCESS, AND THAT IS CORRECT ──────────────────────
 *
 * The API answers 200 for any token, matching or not: a reader pressing
 * unsubscribe needs to be told they are off the list, and an error page sends
 * them to the spam button instead — which is the outcome the whole mechanism
 * exists to avoid. For a token that matched nothing the honest answer is that
 * nobody was subscribed under it either way.
 *
 * The only failure this can show is the network one, where nothing was sent
 * at all and trying again is the right advice.
 */
export default function UnsubscribeAction({ token }: { token: string }) {
  const [state, setState] = useState<'working' | 'done' | 'failed'>('working')
  const [message, setMessage] = useState('')
  const fired = useRef(false)

  useEffect(() => {
    if (fired.current) return
    fired.current = true

    void (async () => {
      try {
        const res = await fetch(`/api/bbd/unsubscribe/${encodeURIComponent(token)}`, {
          method: 'POST',
        })

        setState(res.ok ? 'done' : 'failed')
        setMessage('You are unsubscribed. We will not email you about events again.')
      } catch {
        setState('failed')
      }
    })()
  }, [token])

  if (state === 'working') {
    return <p className="text-[19px]" role="status" aria-live="polite">Unsubscribing…</p>
  }

  return (
    <div role="status" aria-live="polite">
      <h1 className="text-[clamp(32px,4.4vw,46px)]">
        {state === 'done' ? 'You are unsubscribed' : 'That did not go through'}
      </h1>

      <p className="mt-4 text-[19px]">
        {state === 'done'
          ? message
          : 'Nothing was changed. Check your connection and open the link again.'}
      </p>

      {state === 'done' && (
        <p className="mt-4 text-[15px]">
          Changed your mind? You can subscribe again at any time — you will be asked to confirm
          the address, as before.
        </p>
      )}

      <p className="mt-6">
        <Link href="/" className="btn">Go to Big Bright Day</Link>
      </p>
    </div>
  )
}
