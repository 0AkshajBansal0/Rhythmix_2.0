'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import { Play, Shuffle, Clock, MoreHorizontal, Music } from 'lucide-react'
import { usePlayer } from '@/context/PlayerContext'
import SongCard from '@/components/cards/SongCard'
import { ListSkeleton } from '@/components/ui/Skeleton'

export default function PlaylistPage() {
  const { id } = useParams()
  const { play } = usePlayer()
  const [playlist, setPlaylist] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/playlists/${id}`)
      .then(r => r.json())
      .then(d => setPlaylist(d.playlist))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return (
    <div className="px-4 xl:px-8 py-6">
      <ListSkeleton rows={8} />
    </div>
  )

  if (!playlist) return (
    <div className="px-4 xl:px-8 py-6 text-center py-20">
      <p className="text-text-muted text-lg">Playlist not found</p>
    </div>
  )

  const totalDuration = (playlist.songs || []).reduce((sum, s) => sum + (s.duration || 0), 0)
  const formatDuration = (sec) => {
    const h = Math.floor(sec / 3600)
    const m = Math.floor((sec % 3600) / 60)
    return h > 0 ? `${h} hr ${m} min` : `${m} min`
  }

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="px-4 xl:px-8 py-8 gradient-hero border-b border-border-subtle">
        <div className="flex items-end gap-6">
          <div className="w-40 h-40 md:w-52 md:h-52 rounded-2xl overflow-hidden flex-shrink-0 glow-primary">
            {playlist.coverUrl ? (
              <img src={playlist.coverUrl} alt={playlist.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full gradient-primary flex items-center justify-center">
                <Music className="w-16 h-16 text-white/50" />
              </div>
            )}
          </div>
          <div className="pb-2">
            <span className="text-xs font-mono text-text-muted uppercase tracking-wider">Playlist</span>
            <h1 className="font-display text-3xl md:text-5xl font-bold mt-1 mb-2">{playlist.name}</h1>
            <div className="flex items-center gap-3 text-sm text-text-secondary">
              <span>{playlist.owner?.name}</span>
              <span className="w-1 h-1 rounded-full bg-text-muted" />
              <span>{playlist.songs?.length || 0} songs</span>
              <span className="w-1 h-1 rounded-full bg-text-muted" />
              <span>{formatDuration(totalDuration)}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-6">
          <button onClick={() => play(playlist.songs[0], playlist.songs)}
            className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center
              hover:shadow-lg hover:shadow-accent-primary/30 transition-all active:scale-95">
            <Play className="w-5 h-5 text-white ml-0.5" />
          </button>
          <button className="p-3 rounded-xl text-text-secondary hover:text-accent-secondary transition-all">
            <Shuffle className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Songs */}
      <div className="px-4 xl:px-8 py-4 space-y-1">
        {playlist.songs?.length > 0 ? (
          playlist.songs.map((song, i) => (
            <SongCard key={song._id} song={song} songs={playlist.songs} variant="list" />
          ))
        ) : (
          <div className="text-center py-16">
            <Music className="w-12 h-12 text-text-muted mx-auto mb-3" />
            <p className="text-text-muted">This playlist is empty</p>
          </div>
        )}
      </div>
    </div>
  )
}
