import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL!;
const FRONTEND_ORIGIN =
  process.env.NEXT_PUBLIC_FRONTEND_ORIGIN || 'http://localhost:3000';

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  const cookieHeader = req.headers.get('cookie') ?? '';

  let isLoggedIn = false;

  try {
    const res = await fetch(`${API_BASE}/api/user`, {
      method: 'GET',
      headers: {
        cookie: cookieHeader,
        accept: 'application/json',
        origin: FRONTEND_ORIGIN,
      },
      cache: 'no-store',
    });
    if (res.ok) {
      const user = await res.json();
      isLoggedIn = !!user?.email_verified_at;
    }
  } catch {
    isLoggedIn = false;
  }

  if (pathname === '/' && isLoggedIn) {
    return NextResponse.rewrite(new URL('/dashboard', req.url));
  }

  if (pathname !== '/' && !isLoggedIn) {
    return NextResponse.rewrite(new URL('/403', req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*', '/movies/:path*', '/'],
};
