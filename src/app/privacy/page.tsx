import type { Metadata } from 'next'
import Link from 'next/link'
import { COMPANY } from '@/constants/copy'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description:
    'What Big Bright Day does with your email address and the other information you send us, how long it is kept, and how to have it removed.',
  alternates: { canonical: '/privacy' },
}

/*
 * ── THIS DESCRIBES WHAT THE CODE ACTUALLY DOES ─────────────────────────────
 *
 * Every claim below is one this site keeps: the double opt-in, the separate
 * list, the unsubscribe link in every message, the address kept against
 * abuse, and the absence of analytics. If any of those change, this page
 * changes in the same commit — a privacy policy that describes an older
 * version of the software is worse than none.
 *
 * TWO THINGS ARE DELIBERATELY LEFT AS TODOs: the registered company name and
 * address. They are the data controller's identity, which a policy legally
 * has to name, and inventing one is forbidden.
 */
export default function PrivacyPage() {
  return (
    <article className="band bg-white">
      <div className="wrap prose prose-lg max-w-[70ch] prose-headings:font-display">
        <h1>Privacy policy</h1>

        <p className="lead">
          This page says what happens to information you give Big Bright Day, in plain words.
        </p>

        {(!COMPANY.legalName || !COMPANY.address) && (
          <p>
            <strong>To be completed before launch:</strong> the registered company name and
            address of the data controller are added here once the events company provides
            them.
          </p>
        )}

        <h2>Who we are</h2>
        <p>
          {COMPANY.legalName || 'Registered company name: to be added'}
          {COMPANY.address ? `, ${COMPANY.address}` : ', company address: to be added'}
          {COMPANY.email ? `. Contact: ${COMPANY.email}` : '. Contact email: to be added'}.
        </p>

        <h2>The event email list</h2>
        <p>
          If you subscribe, we store your email address, the kinds of event you chose, the exact
          sentence you ticked when you agreed, and the date and address your request came from.
          We keep that last pair as evidence of consent and to stop somebody signing other people
          up.
        </p>
        <p>
          <strong>You have to confirm.</strong> After you subscribe we send one email with a link.
          Until you press it, you receive nothing else — so an address typed in by somebody else
          never ends up on the list.
        </p>
        <p>
          We use your address for Big Bright Day event emails only: when a date is announced, and
          again shortly before it. We do not sell it, share it with other companies, or use it for
          anything else. <strong>This list is separate from every other website we operate</strong>,
          and no other site&rsquo;s mailings can reach it.
        </p>
        <p>
          Every email has an unsubscribe link, and mail apps can unsubscribe you in one press. We
          keep a record that you unsubscribed — that is what stops you being added again.
        </p>

        <h2>Enquiries</h2>
        <p>
          When you send an enquiry we store what you wrote, your name and address, and the address
          and browser the request came from. We use it to reply to you.{' '}
          <strong>Sending an enquiry does not subscribe you to anything</strong>; the two are
          separate and the email list cannot be joined by accident.
        </p>

        <h2>Cookies and measurement</h2>
        <p>
          This site sets only what it needs to work, and remembers your cookie choice in your own
          browser. <strong>There is no Google Analytics and no advertising or cross-site
          tracking.</strong> See the <Link href="/cookies">cookie policy</Link>.
        </p>
        <p>
          If your browser sends a Global Privacy Control signal we treat it as an opt-out without
          asking you again.
        </p>

        <h2>How long we keep things</h2>
        <p>
          Subscriptions are kept until you unsubscribe or ask us to erase you. Enquiries are kept
          while we are dealing with them and for a reasonable period afterwards.
        </p>

        <h2>Your rights</h2>
        <p>
          You can ask for a copy of what we hold, ask us to correct it, or ask us to erase it.
          Unsubscribing stops the email; erasure removes the record entirely. Write to the contact
          address above.
        </p>
      </div>
    </article>
  )
}
