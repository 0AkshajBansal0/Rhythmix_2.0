import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/models/User'
import Song from '@/models/Song'
import { withAuth } from '@/lib/middleware'

async function handleGet(request) {
  try {
    await connectDB()
    const user = await User.findById(request.user.id).select('likedSongs')
    const songs = await Song.find({ _id: { $in: user.likedSongs }, status: 'published' })
      .populate('artist', 'name avatar')
      .sort({ createdAt: -1 })
      .lean()

    return NextResponse.json({ songs })
  } catch (error) {
    console.error('GET liked error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handlePost(request) {
  try {
    await connectDB()
    const { songId } = await request.json()

    if (!songId) return NextResponse.json({ error: 'songId required' }, { status: 400 })

    const user = await User.findById(request.user.id)
    const isLiked = user.likedSongs.includes(songId)

    if (isLiked) {
      await User.findByIdAndUpdate(request.user.id, { $pull: { likedSongs: songId } })
    } else {
      await User.findByIdAndUpdate(request.user.id, { $addToSet: { likedSongs: songId } })
    }

    return NextResponse.json({ liked: !isLiked, songId })
  } catch (error) {
    console.error('POST liked error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const GET = withAuth(handleGet)
export const POST = withAuth(handlePost)
