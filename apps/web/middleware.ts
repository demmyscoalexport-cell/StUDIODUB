import { NextRequest, NextResponse } from 'next/server'
import { getSessionCookie } from 'better-auth/cookies'

const PROTECTED_PREFIXES = [
  '/dashboard',
  '/jobs',
  '/team',
  '/billing',
  '/settings',
  '/analytics',
  '/clips',
  '/onboarding',
]

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtected = PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  )

  if (!isProtected) {
    return NextResponse.next()
  }

  const sessionCookie = getSessionCookie(request)
  if (!sessionCookie) {
    const signIn = new URL('/sign-in', request.url)
    signIn.searchParams.set('callbackUrl', pathname)
    return NextResponse.redirect(signIn)
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    '/dashboard/:path*',
    '/jobs/:path*',
    '/team/:path*',
    '/billing/:path*',
    '/settings/:path*',
    '/analytics/:path*',
    '/clips/:path*',
    '/onboarding/:path*',
  ],
}
