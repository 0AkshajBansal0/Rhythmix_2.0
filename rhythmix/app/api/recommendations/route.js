import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import User from '@/models/User'
import Song from '@/models/Song'
import { withAuth } from '@/lib/middleware'

async function handleGet(request) {
  try {
    await connectDB()

    const user = await User.findById(request.user.id).select('likedSongs')

    let recommendations

    if (user.likedSongs && user.likedSongs.length > 0) {
      // Get genres from liked songs
      const likedSongs = await Song.find({ _id: { $in: user.likedSongs } }).select('genre')
      const genres = [...new Set(likedSongs.map(s => s.genre))]

      recommendations = await Song.find({
        genre: { $in: genres },
        _id: { $nin: user.likedSongs },
        status: 'published',
      })
        .populate('artist', 'name avatar')
        .sort({ streamCount: -1 })
        .limit(20)
        .lean()
    }

    // Fallback: trending songs
    if (!recommendations || recommendations.length === 0) {
      recommendations = await Song.find({ status: 'published' })
        .populate('artist', 'name avatar')
        .sort({ streamCount: -1 })
        .limit(20)
        .lean()
    }

    return NextResponse.json({ recommendations })
  } catch (error) {
    console.error('Recommendations error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const GET = withAuth(handleGet)
