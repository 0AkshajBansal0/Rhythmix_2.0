import { NextResponse } from 'next/server'
import { connectDB } from '@/lib/mongodb'
import Song from '@/models/Song'

export async function GET(request) {
  try {
    await connectDB()

    const { searchParams } = new URL(request.url)
    const limit = parseInt(searchParams.get('limit')) || 20
    const page = parseInt(searchParams.get('page')) || 1

    const songs = await Song.find({
      'nft.isAvailable': true,
      status: 'published'
    })
      .populate('artist', 'name avatar')
      .sort({ 'nft.pricePerShare': -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean()

    const total = await Song.countDocuments({ 'nft.isAvailable': true, status: 'published' })

    return NextResponse.json({
      nfts: songs,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) },
    })
  } catch (error) {
    console.error('GET NFTs error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
