import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/models/User'
import Song from '@/models/Song'

export async function GET() {
  try {
    await connectDB()

    const artists = await User.find({ role: 'artist' })
      .select('name avatar bio followers')
      .sort({ createdAt: -1 })
      .limit(20)
      .lean()

    // Attach song count for each artist
    const artistsWithStats = await Promise.all(
      artists.map(async (artist) => {
        const songCount = await Song.countDocuments({ artist: artist._id, status: 'published' })
        return { ...artist, songCount }
      })
    )

    return NextResponse.json({ artists: artistsWithStats })
  } catch (error) {
    console.error('GET artists error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
