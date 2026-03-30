import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Song from '@/models/Song'
import { withAuth } from '@/lib/middleware'

export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const genre = searchParams.get('genre')
    const mood = searchParams.get('mood')
    const limit = parseInt(searchParams.get('limit')) || 20
    const page = parseInt(searchParams.get('page')) || 1
    const sort = searchParams.get('sort') || 'trending'

    const filter = { status: 'published' }
    if (genre) filter.genre = genre
    if (mood) filter.mood = mood

    const sortOptions = {
      trending: { streamCount: -1 },
      newest: { createdAt: -1 },
      oldest: { createdAt: 1 },
    }

    const songs = await Song.find(filter)
      .populate('artist', 'name avatar')
      .sort(sortOptions[sort] || sortOptions.trending)
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()

    const total = await Song.countDocuments(filter)

    return NextResponse.json({
      songs,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    })
  } catch (error) {
    console.error('GET songs error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handlePost(request) {
  try {
    await connectDB()

    const body = await request.json()
    const { title, genre, description, audioUrl, coverUrl, duration, tags, mood, nftEnabled, totalShares, pricePerShare } = body

    if (!title || !genre || !audioUrl || !coverUrl) {
      return NextResponse.json(
        { error: 'Title, genre, audioUrl, and coverUrl are required' },
        { status: 400 }
      )
    }

    const songData = {
      title,
      artist: request.user.id,
      genre,
      description: description || '',
      audioUrl,
      coverUrl,
      duration: duration || 0,
      tags: tags || [],
      mood: mood || '',
      status: 'published',
    }

    if (nftEnabled) {
      songData.nft = {
        isAvailable: true,
        totalShares: totalShares || 100,
        availableShares: totalShares || 100,
        pricePerShare: pricePerShare || 0,
      }
    }

    const song = await Song.create(songData)
    const populated = await Song.findById(song._id).populate('artist', 'name avatar')

    return NextResponse.json({ song: populated }, { status: 201 })
  } catch (error) {
    console.error('POST song error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const POST = withAuth(handlePost, { roles: ['artist', 'admin'] })
