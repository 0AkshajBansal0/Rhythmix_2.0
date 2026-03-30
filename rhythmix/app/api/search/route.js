import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Song from '@/models/Song'
import User from '@/models/User'

export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const q = searchParams.get('q')
    const type = searchParams.get('type') || 'all'

    if (!q || q.trim().length < 1) {
      return NextResponse.json({ songs: [], artists: [], playlists: [] })
    }

    const regex = new RegExp(q, 'i')
    const results = { songs: [], artists: [], playlists: [] }

    if (type === 'all' || type === 'songs') {
      results.songs = await Song.find({
        $or: [{ title: regex }, { genre: regex }, { tags: regex }],
        status: 'published'
      })
        .populate('artist', 'name avatar')
        .limit(20)
        .lean()
    }

    if (type === 'all' || type === 'artists') {
      results.artists = await User.find({
        name: regex,
        role: 'artist'
      })
        .select('name avatar bio followers')
        .limit(10)
        .lean()
    }

    return NextResponse.json(results)
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
