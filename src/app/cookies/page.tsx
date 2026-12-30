import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Cookie policy',
  description:
    'What Big Bright Day stores in your browser: a record of your cookie choice, and nothing else. No analytics and no advertising cookies.',
  alternates: { canonical: '/cookies' },
}

/*
 * SHORT, because it is honest. This site genuinely stores one thing, and a
 * page listing a dozen categories it does not use would be a template rather
 * than a policy. If anything is ever added, it is listed here in the same
 * change.
 */
export default function CookiesPage() {
  return (
    <article className="band bg-white">
      <div className="wrap prose prose-lg max-w-[70ch] prose-headings:font-display">
        <h1>Cookie policy</h1>

        <p className="lead">
          This site stores almost nothing in your browser, and nothing at all that follows you to
          another website.
        </p>

        <h2>What we store</h2>
        <ul>
          <li>
            <strong>Your cookie choice.</strong> When you press a button on the banner we remember
            which one, so it stops asking. It is kept in your own browser and never sent anywhere.
          </li>
          <li>
            <strong>What the site needs to work.</strong> Standard, short-lived values set by the
            web server while a page loads or a form is submitted.
          </li>
        </ul>

        <h2>What we do not store</h2>
        <p>
          <strong>No Google Analytics.</strong> No advertising cookies, no tracking pixels, no
          cross-site profiling, and nothing shared with other companies for marketing.
        </p>

        <h2>Global Privacy Control</h2>
        <p>
          If your browser sends a GPC signal we treat it as an opt-out and do not ask again.
        </p>

        <h2>Changing your mind</h2>
        <p>
          Clear this site&rsquo;s data in your browser settings and the banner will ask again.
          What we do with the information you type into a form is in the{' '}
          <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>
    </article>
  )
}
