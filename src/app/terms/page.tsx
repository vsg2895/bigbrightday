import type { Metadata } from 'next'
import { COMPANY } from '@/constants/copy'

export const metadata: Metadata = {
  title: 'Terms',
  description:
    'The terms for using the Big Bright Day website: what the event listings are, what an enquiry is, and what is agreed separately in a contract.',
  alternates: { canonical: '/terms' },
}

/*
 * SCOPED TO THE WEBSITE, deliberately. This page cannot state the terms of a
 * planning contract — payment, cancellation, liability at an event — because
 * nobody has given them and inventing them would be inventing a commercial
 * agreement. It says so, and says where those terms actually live.
 */
export default function TermsPage() {
  return (
    <article className="band bg-white">
      <div className="wrap prose prose-lg max-w-[70ch] prose-headings:font-display">
        <h1>Terms</h1>

        <p className="lead">
          These terms cover this website. The terms of planning an event are agreed separately,
          in writing, before any work starts.
        </p>

        {(!COMPANY.legalName || !COMPANY.address) && (
          <p>
            <strong>To be completed before launch:</strong> the registered company name and
            address, and the terms of the planning contract itself.
          </p>
        )}

        <h2>The event listings</h2>
        <p>
          Dates, venues and descriptions are what we have confirmed at the time of writing. An
          event marked &ldquo;venue to be confirmed&rdquo; has no venue booked yet. We may change
          or cancel an event; if we do, the page stays up and says so, because people have the
          date in their calendar.
        </p>

        <h2>Enquiries</h2>
        <p>
          Sending an enquiry is not a booking and does not commit either of us to anything. It is
          a request for a conversation. Nothing is agreed until there is a written agreement.
        </p>

        <h2>The email list</h2>
        <p>
          Subscribing is free and you can leave at any time using the link in any email. We may
          stop sending, or change what we send, without notice.
        </p>

        <h2>What is on the site</h2>
        <p>
          The text and artwork here belong to us. Do not copy them for another business. We try to
          keep everything accurate but do not guarantee the site is always available or free of
          error.
        </p>

        <h2>Planning contracts</h2>
        <p>
          Payment, cancellation, insurance and liability for an actual event are set out in the
          contract for that event, not here. Ask for them before you commit to anything.
        </p>
      </div>
    </article>
  )
}
