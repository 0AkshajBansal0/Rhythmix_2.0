'use client'

import { useState, useEffect, useCallback } from 'react'
import { Search as SearchIcon, X, Filter } from 'lucide-react'
import SongCard from '@/components/cards/SongCard'
import ArtistCard from '@/components/cards/ArtistCard'
import { SongCardSkeleton } from '@/components/ui/Skeleton'

const genres = ['All', 'Electronic', 'Hip-Hop', 'Lo-Fi', 'Jazz', 'Ambient', 'Rock', 'Pop', 'R&B']

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState({ songs: [], artists: [] })
  const [loading, setLoading] = useState(false)
  const [activeGenre, setActiveGenre] = useState('All')
  const [trending, setTrending] = useState([])

  useEffect(() => {
    fetch('/api/songs?sort=trending&limit=12')
      .then(r => r.json())
      .then(d => setTrending(d.songs || []))
      .catch(() => {})
  }, [])

  const search = useCallback(async (q) => {
    if (!q.trim()) { setResults({ songs: [], artists: [] }); return }
    setLoading(true)
    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`)
      const data = await res.json()
      setResults(data)
    } catch { setResults({ songs: [], artists: [] }) }
    finally { setLoading(false) }
  }, [])

  useEffect(() => {
    const timer = setTimeout(() => search(query), 300)
    return () => clearTimeout(timer)
  }, [query, search])

  const hasResults = results.songs.length > 0 || results.artists.length > 0

  return (
    <div className="px-4 xl:px-8 py-6 space-y-8 animate-fade-in">
      {/* Search Input */}
      <div className="relative max-w-2xl">
        <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted" />
        <input type="text" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="Search tracks, artists, genres..."
          className="w-full h-14 pl-12 pr-12 rounded-2xl bg-surface-container-low text-base
            border border-border-subtle placeholder:text-text-muted
            focus:outline-none focus:border-accent-primary/40 focus:shadow-[0_0_0_4px_rgba(155,93,229,0.08)]
            transition-all duration-200" />
        {query && (
          <button onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-lg 
              text-text-muted hover:text-text-primary hover:bg-bg-elevated transition-all">
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Genre Chips */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {genres.map(genre => (
          <button key={genre} onClick={() => setActiveGenre(genre)}
            className={`flex-shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-all duration-200 ${
              activeGenre === genre
                ? 'gradient-primary text-white shadow-lg shadow-accent-primary/20'
                : 'bg-surface-container-low text-text-secondary border border-border-subtle hover:border-border-strong'
            }`}>
            {genre}
          </button>
        ))}
      </div>

      {/* Results */}
      {query && (
        <div className="space-y-8">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
              {Array.from({ length: 6 }).map((_, i) => <SongCardSkeleton key={i} />)}
            </div>
          ) : hasResults ? (
            <>
              {results.artists.length > 0 && (
                <section>
                  <h2 className="font-display text-lg font-semibold mb-4">Artists</h2>
                  <div className="flex gap-6 overflow-x-auto pb-4">
                    {results.artists.map(a => (
                      <div key={a._id} className="flex-shrink-0"><ArtistCard artist={a} /></div>
                    ))}
                  </div>
                </section>
              )}
              {results.songs.length > 0 && (
                <section>
                  <h2 className="font-display text-lg font-semibold mb-4">Songs</h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
                    {results.songs.map(s => <SongCard key={s._id} song={s} songs={results.songs} />)}
                  </div>
                </section>
              )}
            </>
          ) : (
            <div className="text-center py-20">
              <p className="text-text-muted text-lg">No results for &ldquo;{query}&rdquo;</p>
              <p className="text-text-muted text-sm mt-1">Try a different search term</p>
            </div>
          )}
        </div>
      )}

      {/* Trending (when no search) */}
      {!query && (
        <section>
          <h2 className="font-display text-lg font-semibold mb-4">Trending Now</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-4">
            {trending.map(s => <SongCard key={s._id} song={s} songs={trending} />)}
          </div>
        </section>
      )}
    </div>
  )
}
