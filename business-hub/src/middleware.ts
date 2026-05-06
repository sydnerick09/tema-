import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/lib/auth'

const PROTECTED_ROUTES = ['/dashboard', '/bonus', '/upgrade', '/payment']
const AUTH_ROUTES = ['/auth/signin', '/auth/signup']

export function middleware(req: NextRequest) {
  const token = req.cookies.get('auth-token')?.value
  const { pathname } = req.nextUrl

  const isProtected = PROTECTED_ROUTES.some(r => pathname.startsWith(r))
  const isAuth = AUTH_ROUTES.some(r => pathname.startsWith(r))

  if (isProtected) {
    if (!token) return NextResponse.redirect(new URL('/auth/signin', req.url))
    const session = verifyToken(token)
    if (!session) return NextResponse.redirect(new URL('/auth/signin', req.url))
  }

  if (isAuth && token) {
    const session = verifyToken(token)
    if (session) return NextResponse.redirect(new URL('/dashboard', req.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
