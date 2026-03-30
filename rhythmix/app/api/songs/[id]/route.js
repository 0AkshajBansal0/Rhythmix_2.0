import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Song from '@/models/Song'
import { withAuth } from '@/lib/middleware'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const { id } = await params

    const song = await Song.findById(id)
      .populate('artist', 'name avatar bio followers')
      .populate('nft.owners.user', 'name avatar')

    if (!song || song.status === 'deleted') {
      return NextResponse.json({ error: 'Song not found' }, { status: 404 })
    }

    // Increment stream count
    await Song.findByIdAndUpdate(id, { $inc: { streamCount: 1 } })

    return NextResponse.json({ song })
  } catch (error) {
    console.error('GET song error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handlePut(request, { params }) {
  try {
    await connectDB()
    const { id } = await params
    const body = await request.json()

    const song = await Song.findById(id)
    if (!song || song.status === 'deleted') {
      return NextResponse.json({ error: 'Song not found' }, { status: 404 })
    }

    if (song.artist.toString() !== request.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 })
    }

    const allowed = ['title', 'genre', 'description', 'coverUrl', 'tags', 'mood', 'status']
    const updates = {}
    for (const key of allowed) {
      if (body[key] !== undefined) updates[key] = body[key]
    }

    if (body.nftEnabled !== undefined) {
      updates['nft.isAvailable'] = body.nftEnabled
      if (body.pricePerShare) updates['nft.pricePerShare'] = body.pricePerShare
    }

    const updated = await Song.findByIdAndUpdate(id, updates, { new: true })
      .populate('artist', 'name avatar')

    return NextResponse.json({ song: updated })
  } catch (error) {
    console.error('PUT song error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handleDelete(request, { params }) {
  try {
    await connectDB()
    const { id } = await params

    const song = await Song.findById(id)
    if (!song) {
      return NextResponse.json({ error: 'Song not found' }, { status: 404 })
    }

    if (song.artist.toString() !== request.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 })
    }

    await Song.findByIdAndUpdate(id, { status: 'deleted' })

    return NextResponse.json({ message: 'Song deleted' })
  } catch (error) {
    console.error('DELETE song error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const PUT = withAuth(handlePut, { roles: ['artist', 'admin'] })
export const DELETE = withAuth(handleDelete, { roles: ['artist', 'admin'] })
