import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/models/User'
import { withAuth } from '@/lib/middleware'

async function handleGet(request) {
  try {
    await connectDB()
    const user = await User.findById(request.user.id)
      .select('-password -__v')
      .populate('followers', 'name avatar')
      .populate('following', 'name avatar')
      .lean()

    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    return NextResponse.json({ user })
  } catch (error) {
    console.error('GET profile error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handlePut(request) {
  try {
    await connectDB()
    const body = await request.json()

    const allowed = ['name', 'bio', 'avatar', 'walletAddress']
    const updates = {}
    for (const key of allowed) {
      if (body[key] !== undefined) updates[key] = body[key]
    }

    const user = await User.findByIdAndUpdate(request.user.id, updates, { new: true })
      .select('-password -__v')

    return NextResponse.json({ user })
  } catch (error) {
    console.error('PUT profile error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const GET = withAuth(handleGet)
export const PUT = withAuth(handlePut)
