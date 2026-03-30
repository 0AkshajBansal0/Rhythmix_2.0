'use client'

import { useState, useEffect } from 'react'
import { Play, ChevronRight, Flame, Star, Clock } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { usePlayer } from '@/context/PlayerContext'
import SongCard from '@/components/cards/SongCard'
import ArtistCard from '@/components/cards/ArtistCard'
import { SongCardSkeleton } from '@/components/ui/Skeleton'

const moods = [
  { name: 'Chill 🌙', tracks: 24, color: 'from-indigo-500/20 to-purple-600/20' },
  { name: 'Hype ⚡', tracks: 18, color: 'from-amber-500/20 to-red-500/20' },
  { name: 'Focus 💻', tracks: 42, color: 'from-cyan-500/20 to-blue-500/20' },
  { name: 'Vibe 🌌', tracks: 31, color: 'from-violet-500/20 to-fuchsia-500/20' },
  { name: 'Flow 🌊', tracks: 15, color: 'from-teal-500/20 to-emerald-500/20' },
]

export default function UserDashboard() {
  const { user } = useAuth()
  const { play } = usePlayer()
  const [trending, setTrending] = useState([])
  const [recent, setRecent] = useState([])
  const [artists, setArtists] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchData() {
      try {
        const [songsRes, artistsRes] = await Promise.all([
          fetch('/api/songs?sort=trending&limit=12'),
          fetch('/api/artists'),
        ])
        const songsData = await songsRes.json()
        const artistsData = await artistsRes.json()

        setTrending(songsData.songs || [])
        setRecent((songsData.songs || []).slice(0, 5))
        setArtists(artistsData.artists || [])
      } catch (err) {
        console.error('Dashboard fetch error:', err)
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  const greeting = (() => {
    const h = new Date().getHours()
    if (h < 12) return 'GOOD MORNING'
    if (h < 18) return 'GOOD AFTERNOON'
    return 'GOOD EVENING'
  })()

  return (
    <div className="px-4 xl:px-8 py-6 space-y-10 animate-fade-in">
      {/* Hero Greeting */}
      <section className="relative rounded-2xl overflow-hidden p-6 md:p-8 gradient-hero border border-border-subtle">
        <div className="relative z-10">
          <h1 className="font-display text-2xl md:text-3xl font-bold tracking-tight mb-2">
            {greeting}, <span className="text-gradient-primary">{user?.name?.toUpperCase() || 'CURATOR'}.</span>
          </h1>
          <p className="text-text-secondary text-sm md:text-base max-w-xl leading-relaxed">
            Your decentralized soundscape is evolving. Explore new mints from your followed artists 
            and trending tracks in the underground.
          </p>
        </div>

        {/* Live Drop badge */}
        <div className="absolute top-6 right-6 hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl 
          bg-accent-gold/10 border border-accent-gold/20">
          <div className="w-2 h-2 rounded-full bg-accent-gold animate-pulse" />
          <span className="text-xs font-mono text-accent-gold uppercase">Live Drop</span>
        </div>
      </section>

      {/* Recently Played */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold flex items-center gap-2">
            <Clock className="w-5 h-5 text-text-muted" />
            Recently Played
          </h2>
          <button className="text-xs text-text-muted hover:text-accent-primary flex items-center gap-1 transition-colors">
            View All <ChevronRight className="w-3 h-3" />
          </button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-4">
          {loading ? (
            Array.from({ length: 5 }).map((_, i) => <SongCardSkeleton key={i} />)
          ) : recent.length > 0 ? (
            recent.map(song => <SongCard key={song._id} song={song} songs={recent} />)
          ) : (
            <p className="text-sm text-text-muted col-span-full">No recent plays yet. Start exploring!</p>
          )}
        </div>
      </section>

      {/* Trending Underground */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold flex items-center gap-2">
            <Flame className="w-5 h-5 text-accent-gold" />
            Trending Underground
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
          {loading ? (
            Array.from({ length: 6 }).map((_, i) => <SongCardSkeleton key={i} />)
          ) : trending.length > 0 ? (
            trending.slice(0, 6).map(song => <SongCard key={song._id} song={song} songs={trending} />)
          ) : (
            <p className="text-sm text-text-muted col-span-full">No trending tracks yet.</p>
          )}
        </div>
      </section>

      {/* Featured Artists */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold flex items-center gap-2">
            <Star className="w-5 h-5 text-accent-secondary" />
            Featured Artists
          </h2>
        </div>
        <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
          {artists.length > 0 ? (
            artists.slice(0, 6).map(artist => (
              <div key={artist._id} className="flex-shrink-0">
                <ArtistCard artist={artist} />
              </div>
            ))
          ) : (
            <p className="text-sm text-text-muted">No artists to show yet.</p>
          )}
        </div>
      </section>

      {/* Mood Filters */}
      <section>
        <h2 className="font-display text-lg font-semibold mb-4">Mood Filters</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {moods.map(({ name, tracks, color }) => (
            <button key={name}
              className={`p-4 rounded-xl bg-gradient-to-br ${color} border border-border-subtle
                hover:border-border-strong transition-all duration-300 text-left card-hover`}>
              <p className="font-display font-semibold text-sm">{name}</p>
              <p className="text-[10px] text-text-muted uppercase tracking-wider mt-1">{tracks} tracks</p>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}
