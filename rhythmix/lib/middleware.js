import { NextResponse } from 'next/server'
import { verifyToken } from './auth'
import { cookies } from 'next/headers'

export function withAuth(handler, { roles } = {}) {
  return async function (request, context) {
    try {
      const cookieStore = await cookies()
      const token = cookieStore.get('rhythmix_token')?.value

      if (!token) {
        return NextResponse.json(
          { error: 'Authentication required' },
          { status: 401 }
        )
      }

      const decoded = verifyToken(token)
      if (!decoded) {
        return NextResponse.json(
          { error: 'Invalid or expired token' },
          { status: 401 }
        )
      }

      if (roles && !roles.includes(decoded.role)) {
        return NextResponse.json(
          { error: 'Insufficient permissions' },
          { status: 403 }
        )
      }

      request.user = decoded
      return handler(request, context)
    } catch (error) {
      return NextResponse.json(
        { error: 'Authentication failed' },
        { status: 401 }
      )
    }
  }
}
