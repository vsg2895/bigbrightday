import { NextResponse, type NextRequest } from 'next/server'
import { isGone, movedTo } from '@/lib/seo/gone'

/**
 * Edge handling for the casino site that used to be served from this domain.
 *
 * NAMED `proxy.ts`, not `middleware.ts`: Next 16 renamed the convention and
 * the old name logs a deprecation warning. The exported function must be
 * named `proxy` or be the default export.
 *
 * Two jobs, and the reasoning for both is in lib/seo/gone.ts:
 *
 *  - the legal pages MOVED, so they redirect permanently;
 *  - everything else about casinos is GONE, so it answers 410 rather than
 *    pretending an events page is what the reader wanted.
 *
 * A 410 still returns a body, because a person may be reading it. The matcher
 * keeps this off every static asset, so the common request costs nothing.
 */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl

  const moved = movedTo(pathname)

  if (moved !== null) {
    const url = req.nextUrl.clone()
    url.pathname = moved
    url.search = ''

    return NextResponse.redirect(url, 301)
  }

  if (isGone(pathname)) {
    return new NextResponse(
      '<!doctype html><html lang="en"><head><meta charset="utf-8">'
        + '<title>This page is gone</title><meta name="robots" content="noindex">'
        + '<meta name="viewport" content="width=device-width,initial-scale=1">'
        + '<style>body{margin:0;min-height:100vh;display:grid;place-items:center;'
        + 'background:#fff1bf;color:#2a1747;font:17px/1.55 system-ui,sans-serif;padding:24px}'
        + 'div{max-width:46ch;text-align:center}h1{font-size:28px;margin:0 0 14px}'
        + 'a{color:#d02145;font-weight:600}</style></head><body><div>'
        + '<h1>This page is gone</h1>'
        + '<p>bigbrightday.com is now Big Bright Day, an event organisation company. '
        + 'The page you followed belonged to a different site that no longer exists here.</p>'
        + '<p><a href="/">Go to Big Bright Day</a></p>'
        + '</div></body></html>',
      { status: 410, headers: { 'Content-Type': 'text/html; charset=utf-8' } },
    )
  }

  return NextResponse.next()
}

export const config = {
  // Everything except Next's own assets and the files served from /public.
  matcher: ['/((?!_next/static|_next/image|favicon.ico|icon.svg|robots.txt|sitemap.xml|media/).*)'],
}
