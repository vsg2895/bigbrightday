import type { Metadata } from 'next'
import Link from 'next/link'

/**
 * Branded 404.
 *
 * Next returns the correct status either way, but the default page is a dead
 * end: no navigation, no internal links. `noindex, follow` is the right pair —
 * the page itself must never be indexed, while the links on it still pass
 * crawl signal.
 *
 * NOT THE SAME THING AS A 410. An old casino URL is handled in `proxy.ts` and
 * answers 410 Gone with its own body, because those pages are not missing —
 * they are deliberately removed. This page is for a URL that was never here.
 */
export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
  // Cleared, not inherited: the root layout's defaults are the HOME page's
  // canonical and share card, so every 404 would declare itself a copy of it.
  alternates: { canonical: null },
  openGraph: null,
  twitter: null,
}

const LINKS = [
  { href: '/', label: 'Home' },
  { href: '/events', label: 'Upcoming events' },
  { href: '/contact', label: 'Plan an event' },
]

export default function NotFound() {
  return (
    <section className="band bg-[linear-gradient(#ffc31a,#ffe07a)] min-h-[60vh]">
      <div className="wrap max-w-[62ch] text-center">
        <p className="font-semibold">404</p>
        <h1 className="mt-3 text-[clamp(32px,4.4vw,46px)]">We could not find that page</h1>
        <p className="mx-auto mt-4 text-[19px]">
          It may have moved, or the link may be wrong. Here is where most people are going.
        </p>
        <ul className="mt-6 flex list-none flex-wrap justify-center gap-4 p-0">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="btn">{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
