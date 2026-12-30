import type { Metadata } from 'next'
import UnsubscribeAction from '@/components/UnsubscribeAction'

export const metadata: Metadata = {
  title: 'Unsubscribe',
  robots: { index: false, follow: false },
}

/**
 * The page a person lands on from the visible unsubscribe link in an email.
 *
 * The one-click header target is a DIFFERENT thing — `/api/bbd/unsubscribe/
 * [token]`, which renders nothing and is called by a mailbox provider. This
 * one is for a human, so it says what happened and offers the way back.
 *
 * The POST is made by the client component for the same reason the verify
 * page does it: mail clients prefetch links, and a GET that unsubscribed
 * people would remove readers who never pressed anything.
 */
export default async function UnsubscribePage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params

  return (
    <section className="band bg-[linear-gradient(#ffc31a,#ffe07a)] min-h-[60vh]">
      <div className="wrap max-w-[62ch]">
        <UnsubscribeAction token={token} />
      </div>
    </section>
  )
}
