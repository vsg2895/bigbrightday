import type { NextRequest } from 'next/server'
import { forward } from '@/lib/upstream'

/**
 * The "Plan an event with us" form.
 *
 * NOTE WHAT IS NOT IN THE BODY: no consent field and no interests. This
 * endpoint cannot subscribe anybody, which is how the form's promise —
 * "Sending an enquiry does not subscribe you to event emails" — is kept by
 * the shape of the code rather than by remembering it.
 */
export async function POST(req: NextRequest): Promise<Response> {
  const body = (await req.json().catch(() => ({}))) as Record<string, unknown>

  return forward(req, '/enquiry', {
    name: body.name,
    email: body.email,
    event_type: body.event_type,
    preferred_date: body.preferred_date,
    message: body.message,
    website: body.website,
  })
}
