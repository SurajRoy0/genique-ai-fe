// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {

  console.log("request", request);

  const token:any = request.cookies.get('accessToken');

  if (!token?.value && request.nextUrl.pathname.startsWith('/account')) {
    return NextResponse.redirect(new URL('/?site=login', request.url));
  }

  if (token?.value && request.nextUrl.pathname.startsWith('/auth')) {
    return NextResponse.redirect(new URL('/account/dashboard', request.url));
  }

  return NextResponse.next();
}

