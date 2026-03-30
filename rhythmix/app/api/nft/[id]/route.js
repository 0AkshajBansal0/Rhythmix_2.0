import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Song from '@/models/Song'
import Transaction from '@/models/Transaction'
import { withAuth } from '@/lib/middleware'

export async function GET(request, { params }) {
  try {
    await connectDB()
    const { id } = await params

    const song = await Song.findById(id)
      .populate('artist', 'name avatar bio')
      .populate('nft.owners.user', 'name avatar')

    if (!song || !song.nft.isAvailable) {
      return NextResponse.json({ error: 'NFT not found' }, { status: 404 })
    }

    return NextResponse.json({ nft: song })
  } catch (error) {
    console.error('GET NFT error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

async function handlePost(request, { params }) {
  try {
    await connectDB()
    const { id } = await params
    const { shares } = await request.json()

    if (!shares || shares < 1) {
      return NextResponse.json({ error: 'Must buy at least 1 share' }, { status: 400 })
    }

    const song = await Song.findById(id)
    if (!song || !song.nft.isAvailable) {
      return NextResponse.json({ error: 'NFT not found' }, { status: 404 })
    }

    if (shares > song.nft.availableShares) {
      return NextResponse.json(
        { error: `Only ${song.nft.availableShares} shares available` },
        { status: 400 }
      )
    }

    const totalPrice = shares * song.nft.pricePerShare

    // Update song NFT data
    const existingOwnerIndex = song.nft.owners.findIndex(
      o => o.user.toString() === request.user.id
    )

    if (existingOwnerIndex >= 0) {
      song.nft.owners[existingOwnerIndex].shares += shares
    } else {
      song.nft.owners.push({
        user: request.user.id,
        shares,
        purchasePrice: song.nft.pricePerShare,
      })
    }

    song.nft.availableShares -= shares
    await song.save()

    // Create transaction record
    await Transaction.create({
      buyer: request.user.id,
      song: id,
      shares,
      pricePerShare: song.nft.pricePerShare,
      totalPrice,
    })

    return NextResponse.json({
      message: `Purchased ${shares} shares`,
      totalPrice,
      remainingShares: song.nft.availableShares,
    })
  } catch (error) {
    console.error('POST buy NFT error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export const POST = withAuth(handlePost)
