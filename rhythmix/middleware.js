import { NextResponse } from 'next/server'

// Edge-compatible JWT payload decoder (middleware runs in Edge, cannot use jsonwebtoken)
function decodeJwt(token) {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch (e) {
    return null
  }
}

const publicPaths = ['/', '/login', '/signup', '/api/auth']
const artistPaths = ['/artist']

export function middleware(request) {
  const { pathname } = request.nextUrl

  // Allow public routes, API routes (they have their own auth), and static files
  if (
    publicPaths.some(p => pathname === p || pathname.startsWith(p + '/')) ||
    pathname.startsWith('/api/') ||
    pathname.startsWith('/_next/') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    // If user is logged in and tries to access login/signup, redirect to dashboard
    if (pathname === '/login' || pathname === '/signup') {
      const token = request.cookies.get('rhythmix_token')?.value
      if (token) {
        const decoded = decodeJwt(token)
        if (decoded) {
          const redirectTo = decoded.role === 'artist' ? '/artist/dashboard' : '/dashboard'
          return NextResponse.redirect(new URL(redirectTo, request.url))
        }
      }
    }
    return NextResponse.next()
  }

  // Check authentication for protected routes
  const token = request.cookies.get('rhythmix_token')?.value
  if (!token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  const decoded = decodeJwt(token)
  if (!decoded) {
    const response = NextResponse.redirect(new URL('/login', request.url))
    response.cookies.set('rhythmix_token', '', { maxAge: 0, path: '/' })
    return response
  }

  // Role-based protection for artist routes
  if (artistPaths.some(p => pathname.startsWith(p))) {
    if (decoded.role !== 'artist' && decoded.role !== 'admin') {
      return NextResponse.redirect(new URL('/dashboard', request.url))
    }
  }

  // Attach user info via headers for server components
  const requestHeaders = new Headers(request.headers)
  requestHeaders.set('x-user-id', decoded.id)
  requestHeaders.set('x-user-role', decoded.role)
  requestHeaders.set('x-user-name', decoded.name)

  return NextResponse.next({
    request: { headers: requestHeaders },
  })
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
}
