import type { Metadata, Viewport } from 'next'
import { Gabarito, Figtree } from 'next/font/google'
import Link from 'next/link'
import ScrollToTopOnNavigate from '@/components/ScrollToTopOnNavigate'
import CookieConsent from '@/components/CookieConsent'
import Logo from '@/components/Logo'
import { buildOrganizationSchema, buildWebSiteSchema, jsonLdScript, SHARE_IMAGES } from '@/lib/seo'
import { SITE_URL } from '@/lib/config'
import { COMPANY, COPY } from '@/constants/copy'
import './globals.css'

/*
 * The design's two faces. Gabarito carries every heading at 600 and 800;
 * Figtree carries everything read as running text at 400 and 600. Both are
 * loaded with `display: 'swap'` so the first paint is never a blank page
 * waiting on a font file.
 */
const gabarito = Gabarito({
  variable: '--font-gabarito',
  subsets: ['latin'],
  weight: ['600', '800'],
  display: 'swap',
})
const figtree = Figtree({
  variable: '--font-figtree',
  subsets: ['latin'],
  weight: ['400', '600'],
  display: 'swap',
})

export const viewport: Viewport = {
  themeColor: '#ffc31a',
  width: 'device-width',
  initialScale: 1,
}

export const metadata: Metadata = {
  /*
   * THE one place the host is decided. Every page's relative canonical and
   * og:url resolve against it, so a page building its own base from
   * process.env is a bug — that is how the two drifted apart before.
   */
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Big Bright Day — event organisers',
    template: '%s — Big Bright Day',
  },
  description:
    'Big Bright Day plans public events, weddings, company days and private parties. See upcoming events and get new dates by email.',
  openGraph: {
    type: 'website',
    siteName: COPY.brand,
    images: SHARE_IMAGES,
  },
  twitter: { card: 'summary' },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const schema = [buildOrganizationSchema(), buildWebSiteSchema()]

  return (
    <html lang="en" className={`${gabarito.variable} ${figtree.variable}`}>
      <body>
        {/* First in the body, as on every site here: a link to another page
            opens it at the top. Next 16 keeps the scroll position when the new
            page is partly in view, which opened short pages at their end. */}
        <ScrollToTopOnNavigate />

        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[var(--color-ink)] focus:px-5 focus:py-3 focus:text-white"
        >
          Skip to content
        </a>

        <div className="flex items-center gap-x-[26px] gap-y-2.5 flex-wrap px-[max(5vw,16px)] py-[18px] mx-auto max-w-[1300px]">
          <Link href="/" className="mr-auto flex items-center gap-2.5 font-display text-2xl font-extrabold no-underline">
            <Logo />
            {COPY.brand}
          </Link>
          <nav aria-label="Main" className="flex flex-wrap gap-x-[22px] gap-y-1">
            <Link href="/events" className="min-h-11 inline-flex items-center font-semibold no-underline hover:underline">
              {COPY.nav.events}
            </Link>
            <Link href="/#services" className="min-h-11 inline-flex items-center font-semibold no-underline hover:underline">
              {COPY.nav.services}
            </Link>
            <Link href="/#steps" className="min-h-11 inline-flex items-center font-semibold no-underline hover:underline">
              {COPY.nav.steps}
            </Link>
            <Link href="/contact" className="min-h-11 inline-flex items-center font-semibold no-underline hover:underline">
              {COPY.nav.contact}
            </Link>
          </nav>
        </div>

        <main id="main">{children}</main>

        <footer className="band bg-[var(--color-grass)] text-white">
          <div className="wrap flex flex-wrap justify-between gap-x-[50px] gap-y-6">
            <div>
              <b className="font-display text-[22px] font-extrabold">{COPY.brand}</b>
              {/*
                TODO before launch. The design writes "to be added" for all
                three, and the brief forbids inventing a company name or
                address — so the gap is shown as a gap rather than filled with
                something that reads as real.
              */}
              <p className="mt-2">
                Registered company name: {COMPANY.legalName || 'to be added'}
                <br />
                Company address: {COMPANY.address || 'to be added'}
                <br />
                Contact email:{' '}
                {COMPANY.email
                  ? <a href={`mailto:${COMPANY.email}`} className="underline">{COMPANY.email}</a>
                  : 'to be added'}
              </p>
            </div>

            <div>
              <b className="font-display text-[22px] font-extrabold">More</b>
              <ul className="mt-2 list-none p-0">
                {COPY.footer.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="inline-flex min-h-11 min-w-11 items-center underline">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </footer>

        <CookieConsent />

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdScript(schema) }}
        />
      </body>
    </html>
  )
}
