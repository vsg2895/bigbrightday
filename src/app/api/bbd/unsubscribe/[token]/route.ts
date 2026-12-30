import type { NextRequest } from 'next/server'
import { API_URL } from '@/lib/config'

/**
 * ONE-CLICK UNSUBSCRIBE — the `List-Unsubscribe-Post` target.
 *
 * ── THIS IS NOT LIKE THE OTHER HANDLERS AND MUST NOT BE MADE LIKE THEM ────
 *
 * It is called by a MAILBOX PROVIDER, not by this site's own page: Gmail or
 * Outlook sends `POST` with `List-Unsubscribe=One-Click` as form data, with no
 * browser, no session, no JSON and no site key of ours. So:
 *
 *  - it does NOT go through `forward()`, which posts JSON and expects a JSON
 *    answer;
 *  - it targets the API's key-free route `POST /api/v1/bbd/unsubscribe/{token}`
 *    rather than the site-scoped group, because a provider has no key to
 *    present. The TOKEN is the whole authorisation, which is why it is a
 *    secret and why the route reveals nothing about whether it matched;
 *  - it ALWAYS answers 200. A provider that gets an error shows the reader
 *    "unsubscribe failed", and that reader presses "report spam" instead —
 *    which costs the sending domain far more than the unsubscribe would have.
 *
 * The visible link in the email body goes to `/unsubscribe/[token]`, a real
 * page, where a person gets something to read. This endpoint renders nothing.
 *
 * The header that points here is built in `app/BigBrightDay/Mail/BbdMessage`.
 * Changing this path means changing that file in the same commit.
 */
const API_ORIGIN = API_URL.replace(/\/api\/v1\/public\/?$/, '')

export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ token: string }> },
): Promise<Response> {
  const { token } = await params

  // A token is 64 hex characters. Anything else cannot match, and this route
  // is unauthenticated — so it is not worth a round trip.
  if (!/^[0-9a-f]{64}$/.test(token)) {
    return new Response(null, { status: 200 })
  }

  try {
    await fetch(`${API_ORIGIN}/api/v1/bbd/unsubscribe/${token}`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      cache: 'no-store',
    })
  } catch {
    /*
     * Swallowed on purpose. The provider cannot act on an error and the
     * reader must not be shown one; the next sweep of the list will not mail
     * an address whose opt-out did land, and this is retried by the reader
     * pressing the visible link if it did not.
     */
  }

  return new Response(null, { status: 200 })
}
