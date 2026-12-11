import { NextResponse, type NextRequest } from 'next/server'

// Canonical host is www. Send the bare domain to www with a 301, keeping path and query.
export function middleware(req: NextRequest) {
  const host = (req.headers.get('host') ?? '').toLowerCase()
  if (host === 'bacchanaliansociety.com') {
    const url = new URL(req.url)
    url.protocol = 'https:'
    url.host = 'www.bacchanaliansociety.com'
    url.port = ''
    return NextResponse.redirect(url, 301)
  }
  return NextResponse.next()
}
