'use client'

import Link from 'next/link'
import { Disc3, TrendingUp } from 'lucide-react'

export default function NFTCard({ song }) {
  return (
    <Link href={`/song/${song._id || song.id}`}
      className="group card-hover">
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
        {song.coverUrl ? (
          <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full gradient-primary" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

        {/* NFT Info overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-accent-gold/20 backdrop-blur-sm">
              <Disc3 className="w-3 h-3 text-accent-gold" />
              <span className="text-[10px] font-mono font-bold text-accent-gold">
                {song.nft?.availableShares || 0}/{song.nft?.totalShares || 100}
              </span>
            </div>
            <div className="flex items-center gap-1 text-accent-secondary">
              <TrendingUp className="w-3 h-3" />
              <span className="text-[10px] font-mono font-bold">
                {song.nft?.pricePerShare || 0} ETH
              </span>
            </div>
          </div>
        </div>
      </div>

      <h3 className="text-sm font-display font-semibold truncate group-hover:text-accent-primary transition-colors">
        {song.title}
      </h3>
      <p className="text-xs text-text-muted mt-0.5 truncate">
        {song.artist?.name || 'Unknown'}
      </p>
      <div className="mt-2 flex items-center gap-2">
        <span className="text-xs font-mono text-accent-gold font-semibold">
          {song.nft?.pricePerShare || 0} ETH/share
        </span>
        <span className="text-[10px] text-text-muted">• {song.streamCount || 0} streams</span>
      </div>
    </Link>
  )
}
