import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/models/User'
import Song from '@/models/Song'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const { id } = await params

    const artist = await User.findById(id)
      .select('-password -__v')
      .lean()

    if (!artist || artist.role !== 'artist') {
      return NextResponse.json({ error: 'Artist not found' }, { status: 404 })
    }

    const songs = await Song.find({ artist: id, status: 'published' })
      .sort({ streamCount: -1 })
      .lean()

    const totalStreams = songs.reduce((sum, s) => sum + s.streamCount, 0)

    return NextResponse.json({
      artist,
      songs,
      stats: {
        totalSongs: songs.length,
        totalStreams,
        followers: artist.followers?.length || 0,
      },
    })
  } catch (error) {
    console.error('GET artist error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
