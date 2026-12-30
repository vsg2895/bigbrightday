import type { NextRequest } from 'next/server'
import { forward } from '@/lib/upstream'

/**
 * Confirm a subscription. POST ONLY, and there is no GET here on purpose:
 * mail clients PREFETCH links, so a GET would confirm subscriptions nobody
 * pressed. The confirmation page does the POST from the browser.
 *
 * `params` is a Promise in Next 16.
 */
export async function POST(
  _req: NextRequest,
  { params }: { params: Promise<{ token: string }> },
): Promise<Response> {
  const { token } = await params

  return forward(_req, `/verify/${encodeURIComponent(token)}`, {})
}
