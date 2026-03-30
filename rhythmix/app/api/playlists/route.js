import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Playlist from '@/models/Playlist'
import { withAuth } from '@/lib/middleware'

async function handleGet(request) {
  try {
    await connectDB()
    const playlists = await Playlist.find({ owner: request.user.id })
      .populate('songs', 'title coverUrl artist duration')
      .sort({ createdAt: -1 })
      .lean()

    return NextResponse.json({ playlists })
  } catch (error) {
    console.error('GET playlists error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handlePost(request) {
  try {
    await connectDB()
    const body = await request.json()
    const { name, isPublic, coverUrl } = body

    if (!name) {
      return NextResponse.json({ error: 'Playlist name is required' }, { status: 400 })
    }

    const playlist = await Playlist.create({
      name,
      owner: request.user.id,
      isPublic: isPublic || false,
      coverUrl: coverUrl || '',
    })

    return NextResponse.json({ playlist }, { status: 201 })
  } catch (error) {
    console.error('POST playlist error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const GET = withAuth(handleGet)
export const POST = withAuth(handlePost)
