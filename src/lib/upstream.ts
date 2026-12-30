import type { NextRequest } from 'next/server'
import { API_URL } from '@/lib/config'

/**
 * The one place this site calls the API from a route handler.
 *
 * ── `X-Visitor-IP`, AND WHY NOT `CF-Connecting-IP` ─────────────────────────
 *
 * `API_URL` is the API's PUBLIC hostname, which is itself behind Cloudflare,
 * so this request leaves this server and enters Cloudflare a SECOND time — and
 * Cloudflare re-states `CF-Connecting-IP` for whoever called it, which is this
 * server. Forwarding it verbatim would file every subscriber under the hosting
 * provider's address, silently, and indistinguishably from a correct answer.
 * That is exactly what happened to this network's offer visits and forum
 * registrations before it was fixed.
 *
 * So the address is read HERE, from the request the BROWSER made, and sent
 * under a name no proxy in the path claims. Laravel gives it top priority.
 *
 * IT IS ALSO WHAT MAKES THE RATE LIMITS WORK. Laravel's `throttle:` keys on
 * the address it sees, and without this header that address is the same one
 * for every visitor on the site — so ten subscribes a minute would be ten
 * across the whole domain rather than ten per person.
 */
export const SITE = process.env.NEXT_PUBLIC_SITE_SLUG
const KEY = process.env.API_SITE_KEY

export function upstreamHeaders(req: NextRequest): Record<string, string> {
  const headers: Record<string, string> = {
    'X-Site-Key': KEY ?? '',
    'Content-Type': 'application/json',
    Accept: 'application/json',
  }

  // Read while they still describe the visitor — only the OUTBOUND hop
  // re-states them.
  const direct = req.headers.get('cf-connecting-ip') ?? req.headers.get('x-real-ip')
  // Leftmost entry of the chain is the originating client.
  const chain = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const ip = direct?.trim() || chain

  if (ip) headers['X-Visitor-IP'] = ip

  const country = req.headers.get('cf-ipcountry')?.trim()

  if (country) headers['X-Visitor-Country'] = country

  return headers
}

export function upstreamUrl(path: string): string {
  return `${API_URL}/sites/${SITE}/bbd${path}`
}

/**
 * Forward a JSON body upstream and hand the API's own answer back.
 *
 * The STATUS and the MESSAGE both pass through, because the API's wording is
 * written to be read by a person — "That confirmation link has expired",
 * "Check your inbox" — and a handler that replaced them with a generic error
 * would throw away the only useful thing in the response. Nothing else is
 * passed through: the body is re-serialised, so an upstream field this site
 * does not know about cannot reach the browser.
 */
export async function forward(
  req: NextRequest,
  path: string,
  body: unknown,
): Promise<Response> {
  if (!KEY || !SITE) {
    return Response.json({ message: 'This form is not configured.' }, { status: 500 })
  }

  try {
    const res = await fetch(upstreamUrl(path), {
      method: 'POST',
      headers: upstreamHeaders(req),
      body: JSON.stringify(body),
      cache: 'no-store',
    })

    const data = (await res.json().catch(() => ({}))) as { message?: string; ok?: boolean }

    return Response.json(
      { ok: res.ok && data.ok !== false, message: data.message ?? '' },
      { status: res.status },
    )
  } catch {
    return Response.json(
      { ok: false, message: 'This did not go through. Check your connection and try again.' },
      { status: 502 },
    )
  }
}
