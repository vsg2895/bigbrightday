import type { NextRequest } from 'next/server'
import { forward } from '@/lib/upstream'

/**
 * Wraps the upstream subscribe endpoint so `API_SITE_KEY` stays on this
 * server. The browser never sees it; a client component posting straight to
 * the API would have to ship it.
 *
 * The body is REBUILT rather than forwarded, so a field the form did not
 * render cannot be injected into the upstream call by a crafted request.
 */
export async function POST(req: NextRequest): Promise<Response> {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>

  return forward(req, '/subscribe', {
    email: body.email,
    interests: body.interests,
    consent: body.consent,
    consent_text: body.consent_text,
    // The honeypot travels on: the API refuses a non-empty one, and this
    // handler must not be the thing that silently drops it.
    website: body.website,
  })
}
