import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Playlist from '@/models/Playlist'
import { withAuth } from '@/lib/middleware'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const { id } = await params

    const playlist = await Playlist.findById(id)
      .populate({
        path: 'songs',
        select: 'title coverUrl audioUrl duration artist streamCount genre',
        populate: { path: 'artist', select: 'name avatar' }
      })
      .populate('owner', 'name avatar')

    if (!playlist) {
      return NextResponse.json({ error: 'Playlist not found' }, { status: 404 })
    }

    return NextResponse.json({ playlist })
  } catch (error) {
    console.error('GET playlist error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handlePut(request, { params }) {
  try {
    await connectDB()
    const { id } = await params
    const body = await request.json()

    const playlist = await Playlist.findById(id)
    if (!playlist) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (playlist.owner.toString() !== request.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 })
    }

    // Handle adding/removing songs
    if (body.addSong) {
      await Playlist.findByIdAndUpdate(id, { $addToSet: { songs: body.addSong } })
    } else if (body.removeSong) {
      await Playlist.findByIdAndUpdate(id, { $pull: { songs: body.removeSong } })
    } else {
      const allowed = ['name', 'coverUrl', 'isPublic', 'description']
      const updates = {}
      for (const key of allowed) {
        if (body[key] !== undefined) updates[key] = body[key]
      }
      await Playlist.findByIdAndUpdate(id, updates)
    }

    const updated = await Playlist.findById(id)
      .populate({
        path: 'songs',
        select: 'title coverUrl audioUrl duration artist streamCount',
        populate: { path: 'artist', select: 'name avatar' }
      })

    return NextResponse.json({ playlist: updated })
  } catch (error) {
    console.error('PUT playlist error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handleDelete(request, { params }) {
  try {
    await connectDB()
    const { id } = await params

    const playlist = await Playlist.findById(id)
    if (!playlist) return NextResponse.json({ error: 'Not found' }, { status: 404 })
    if (playlist.owner.toString() !== request.user.id) {
      return NextResponse.json({ error: 'Not authorized' }, { status: 403 })
    }

    await Playlist.findByIdAndDelete(id)
    return NextResponse.json({ message: 'Playlist deleted' })
  } catch (error) {
    console.error('DELETE playlist error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const PUT = withAuth(handlePut)
export const DELETE = withAuth(handleDelete)
