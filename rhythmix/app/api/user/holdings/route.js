import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Song from '@/models/Song'
import { withAuth } from '@/lib/middleware'

async function handleGet(request) {
  try {
    await connectDB()

    const songs = await Song.find({
      'nft.owners.user': request.user.id
    })
    .populate('artist', 'name avatar')
    .lean()

    const holdings = songs.map(song => {
      const ownership = song.nft.owners.find(
        o => o.user.toString() === request.user.id
      )
      return {
        song: {
          id: song._id,
          title: song.title,
          coverUrl: song.coverUrl,
          artist: song.artist,
        },
        shares: ownership?.shares || 0,
        purchasePrice: ownership?.purchasePrice || 0,
        currentPrice: song.nft.pricePerShare,
        totalValue: (ownership?.shares || 0) * song.nft.pricePerShare,
      }
    })

    const totalValue = holdings.reduce((sum, h) => sum + h.totalValue, 0)

    return NextResponse.json({ holdings, totalValue })
  } catch (error) {
    console.error('GET holdings error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const GET = withAuth(handleGet)
