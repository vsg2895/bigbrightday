import type { Metadata } from 'next'
import VerifyAction from '@/components/VerifyAction'

export const metadata: Metadata = {
  title: 'Confirm your subscription',
  // A token page must never be indexed: the URL IS the credential.
  robots: { index: false, follow: false },
}

/**
 * The double opt-in landing.
 *
 * ── THE CONFIRMATION IS A POST, MADE BY THE PAGE ───────────────────────────
 *
 * Opening this page does not confirm anything by itself — the API's verify
 * route is POST-only because mail clients PREFETCH links, and a GET would
 * confirm subscriptions nobody pressed. So the page renders, and the small
 * client component below posts once on mount through our own route handler.
 *
 * That keeps the prefetch harmless: a mail client fetching the URL gets HTML
 * and runs no JavaScript.
 */
export default async function VerifyPage({
  params,
}: {
  params: Promise<{ token: string }>
}) {
  const { token } = await params

  return (
    <section className="band bg-[linear-gradient(#ffc31a,#ffe07a)] min-h-[60vh]">
      <div className="wrap max-w-[62ch]">
        <VerifyAction token={token} />
      </div>
    </section>
  )
}
