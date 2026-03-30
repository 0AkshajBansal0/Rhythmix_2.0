'use client'

import { useState, useEffect } from 'react'
import { Disc3, TrendingUp, Filter } from 'lucide-react'
import NFTCard from '@/components/cards/NFTCard'
import { SongCardSkeleton } from '@/components/ui/Skeleton'

export default function MarketplacePage() {
  const [nfts, setNfts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/nft?limit=20')
      .then(r => r.json())
      .then(d => setNfts(d.nfts || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="px-4 xl:px-8 py-6 space-y-8 animate-fade-in">
      <div className="relative rounded-2xl overflow-hidden p-8 bg-gradient-to-br from-accent-gold/10 via-bg-surface to-accent-primary/10 border border-border-subtle">
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Disc3 className="w-6 h-6 text-accent-gold" />
            <span className="text-xs font-mono text-accent-gold uppercase tracking-wider">NFT Marketplace</span>
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold mb-2">
            Own Music. <span className="text-gradient-gold">Earn Royalties.</span>
          </h1>
          <p className="text-text-secondary max-w-lg">Buy fractional shares of trending tracks. As streams grow, so does your return.</p>
        </div>
        <Disc3 className="absolute -right-8 -bottom-8 w-40 h-40 text-accent-gold/5 animate-spin-slow" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Volume', value: '128.5 ETH', icon: TrendingUp, color: 'text-accent-secondary' },
          { label: 'Listed NFTs', value: nfts.length.toString(), icon: Disc3, color: 'text-accent-gold' },
          { label: 'Floor Price', value: '0.02 ETH', icon: Filter, color: 'text-accent-primary' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="p-4 rounded-xl bg-surface-container-low border border-border-subtle">
            <div className="flex items-center gap-2 mb-1"><Icon className={`w-4 h-4 ${color}`} /><span className="text-xs text-text-muted uppercase">{label}</span></div>
            <p className="font-display font-bold text-lg">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
        {loading ? Array.from({ length: 10 }).map((_, i) => <SongCardSkeleton key={i} />) :
          nfts.length > 0 ? nfts.map(nft => <NFTCard key={nft._id} song={nft} />) : (
            <div className="col-span-full text-center py-20">
              <Disc3 className="w-16 h-16 text-text-muted mx-auto mb-4 animate-spin-slow" />
              <p className="text-text-muted text-lg">No NFTs listed yet</p>
            </div>
          )}
      </div>
    </div>
  )
}
