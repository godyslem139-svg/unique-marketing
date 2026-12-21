import { NextResponse, type NextRequest } from 'next/server';
import { LEGACY_GONE_PATHS } from '@/lib/legacy-redirects';

// next.config redirects cannot answer with 410, so the few old URLs that should be
// gone rather than redirected are handled here. The matcher below is the same
// explicit list, kept literal because Next needs it statically.
const GONE = new Set(LEGACY_GONE_PATHS);

export function proxy(request: NextRequest) {
  const path = decodeURIComponent(request.nextUrl.pathname);
  if (GONE.has(path)) {
    return new NextResponse(null, { status: 410 });
  }
  return NextResponse.next();
}

export const config = {
  matcher: ['/blog/Chirurgical-AnAZoz-Lot-De-2pcs-Hypoallerg-nique-422062'],
};
