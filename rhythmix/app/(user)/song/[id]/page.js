'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Disc3, Play, ShoppingCart, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { usePlayer } from '@/context/PlayerContext'
import Button from '@/components/ui/Button'

export default function SongDetailPage() {
  const { id } = useParams()
  const { play } = usePlayer()
  const [song, setSong] = useState(null)
  const [loading, setLoading] = useState(true)
  const [shares, setShares] = useState(1)
  const [buying, setBuying] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    fetch(`/api/nft/${id}`)
      .then(r => r.json())
      .then(d => setSong(d.nft))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  const handleBuy = async () => {
    setBuying(true); setMessage('')
    try {
      const res = await fetch(`/api/nft/${id}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ shares }) })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      setMessage(`Purchased ${shares} shares for ${data.totalPrice} ETH!`)
      setSong(prev => ({ ...prev, nft: { ...prev.nft, availableShares: data.remainingShares } }))
    } catch (err) { setMessage(err.message) }
    finally { setBuying(false) }
  }

  if (loading) return <div className="flex items-center justify-center min-h-[60vh]"><Disc3 className="w-12 h-12 text-accent-primary animate-spin" /></div>
  if (!song) return <div className="text-center py-20 text-text-muted">Song not found</div>

  return (
    <div className="px-4 xl:px-8 py-6 animate-fade-in">
      <Link href="/marketplace" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-text-primary transition-colors mb-6">
        <ArrowLeft className="w-4 h-4" /> Back to Marketplace
      </Link>
      <div className="grid lg:grid-cols-2 gap-8">
        <div className="aspect-square rounded-2xl overflow-hidden glow-primary relative">
          {song.coverUrl ? <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" /> :
            <div className="w-full h-full gradient-primary flex items-center justify-center"><Disc3 className="w-32 h-32 text-white/20 animate-spin-slow" /></div>}
          <button onClick={() => play(song)} className="absolute bottom-4 right-4 w-14 h-14 rounded-full gradient-primary flex items-center justify-center shadow-lg shadow-accent-primary/30 hover:scale-110 transition-transform">
            <Play className="w-6 h-6 text-white ml-0.5" />
          </button>
        </div>
        <div className="space-y-6">
          <div><span className="text-xs font-mono text-accent-gold uppercase tracking-wider">NFT Track</span>
            <h1 className="font-display text-3xl md:text-4xl font-bold mt-1">{song.title}</h1>
            <p className="text-text-secondary mt-1">{song.artist?.name}</p></div>
          <p className="text-sm text-text-secondary leading-relaxed">{song.description || 'No description available.'}</p>
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: 'Price/Share', value: `${song.nft?.pricePerShare || 0} ETH`, cls: 'text-accent-gold' },
              { label: 'Available', value: `${song.nft?.availableShares}/${song.nft?.totalShares}` },
              { label: 'Streams', value: song.streamCount?.toLocaleString(), cls: 'text-accent-secondary' },
              { label: 'Owners', value: song.nft?.owners?.length || 0 },
            ].map(({ label, value, cls }) => (
              <div key={label} className="p-4 rounded-xl bg-surface-container-low border border-border-subtle">
                <p className="text-xs text-text-muted uppercase">{label}</p>
                <p className={`font-display font-bold text-lg mt-1 ${cls || ''}`}>{value}</p>
              </div>
            ))}
          </div>
          <div className="p-6 rounded-2xl bg-surface-container-low border border-accent-gold/20 space-y-4">
            <h3 className="font-display font-semibold flex items-center gap-2"><ShoppingCart className="w-5 h-5 text-accent-gold" /> Buy Shares</h3>
            <div className="flex gap-3">
              <input type="number" min={1} max={song.nft?.availableShares || 1} value={shares} onChange={(e) => setShares(parseInt(e.target.value) || 1)}
                className="flex-1 h-12 px-4 rounded-xl bg-surface-container-lowest text-sm font-mono border border-border-subtle focus:outline-none focus:border-accent-gold/40 transition-all" />
              <Button onClick={handleBuy} loading={buying} variant="gold" size="lg">Buy for {(shares * (song.nft?.pricePerShare || 0)).toFixed(4)} ETH</Button>
            </div>
            {message && <p className={`text-sm ${message.includes('Purchased') ? 'text-accent-secondary' : 'text-error'}`}>{message}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
