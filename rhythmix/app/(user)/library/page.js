'use client'

import { useState, useEffect } from 'react'
import { Library as LibraryIcon, Heart, Plus, Music, MoreHorizontal } from 'lucide-react'
import SongCard from '@/components/cards/SongCard'
import { ListSkeleton } from '@/components/ui/Skeleton'
import Link from 'next/link'

export default function LibraryPage() {
  const [activeTab, setActiveTab] = useState('playlists')
  const [playlists, setPlaylists] = useState([])
  const [likedSongs, setLikedSongs] = useState([])
  const [loading, setLoading] = useState(true)
  const [showCreate, setShowCreate] = useState(false)
  const [newName, setNewName] = useState('')

  useEffect(() => {
    async function fetchLibrary() {
      try {
        const [playlistRes, likedRes] = await Promise.all([
          fetch('/api/playlists'),
          fetch('/api/user/liked'),
        ])
        const playlistData = await playlistRes.json()
        const likedData = await likedRes.json()
        setPlaylists(playlistData.playlists || [])
        setLikedSongs(likedData.songs || [])
      } catch {}
      finally { setLoading(false) }
    }
    fetchLibrary()
  }, [])

  const createPlaylist = async () => {
    if (!newName.trim()) return
    try {
      const res = await fetch('/api/playlists', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: newName }),
      })
      const data = await res.json()
      setPlaylists(prev => [data.playlist, ...prev])
      setNewName('')
      setShowCreate(false)
    } catch {}
  }

  return (
    <div className="px-4 xl:px-8 py-6 space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-bold flex items-center gap-3">
          <LibraryIcon className="w-7 h-7 text-accent-primary" />
          Your Library
        </h1>
        <button onClick={() => setShowCreate(true)}
          className="h-9 px-4 rounded-xl gradient-primary text-white text-sm font-medium
            flex items-center gap-1.5 hover:shadow-lg hover:shadow-accent-primary/25 transition-all">
          <Plus className="w-4 h-4" /> New Playlist
        </button>
      </div>

      {/* Create modal inline */}
      {showCreate && (
        <div className="p-4 rounded-xl bg-surface-container-low border border-border-subtle flex gap-3">
          <input type="text" value={newName} onChange={(e) => setNewName(e.target.value)}
            placeholder="Playlist name..." autoFocus
            className="flex-1 h-10 px-4 rounded-xl bg-surface-container-lowest text-sm
              border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all" />
          <button onClick={createPlaylist}
            className="h-10 px-5 rounded-xl gradient-primary text-white text-sm font-medium">Create</button>
          <button onClick={() => setShowCreate(false)}
            className="h-10 px-4 rounded-xl bg-bg-elevated text-sm text-text-secondary">Cancel</button>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 p-1 rounded-xl bg-surface-container-low w-fit">
        {['playlists', 'liked'].map(tab => (
          <button key={tab} onClick={() => setActiveTab(tab)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab
                ? 'bg-bg-elevated text-text-primary shadow-sm'
                : 'text-text-muted hover:text-text-secondary'
            }`}>
            {tab === 'playlists' ? 'Playlists' : 'Liked Songs'}
          </button>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <ListSkeleton rows={6} />
      ) : activeTab === 'playlists' ? (
        <div className="space-y-2">
          {/* Liked Songs as first item */}
          <Link href="/library?filter=liked" onClick={() => setActiveTab('liked')}
            className="flex items-center gap-4 p-3 rounded-xl hover:bg-bg-elevated transition-all group">
            <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
              <Heart className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm">Liked Songs</p>
              <p className="text-xs text-text-muted">{likedSongs.length} songs</p>
            </div>
          </Link>

          {playlists.map(pl => (
            <Link key={pl._id} href={`/playlist/${pl._id}`}
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-bg-elevated transition-all group">
              <div className="w-14 h-14 rounded-xl bg-surface-container-high flex items-center justify-center flex-shrink-0 overflow-hidden">
                {pl.coverUrl ? (
                  <img src={pl.coverUrl} alt={pl.name} className="w-full h-full object-cover" />
                ) : (
                  <Music className="w-6 h-6 text-text-muted" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-sm truncate">{pl.name}</p>
                <p className="text-xs text-text-muted">{pl.songs?.length || 0} songs</p>
              </div>
              <button className="opacity-0 group-hover:opacity-100 p-1.5 rounded-lg 
                hover:bg-bg-overlay transition-all">
                <MoreHorizontal className="w-4 h-4 text-text-muted" />
              </button>
            </Link>
          ))}

          {playlists.length === 0 && (
            <div className="text-center py-16">
              <Music className="w-12 h-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No playlists yet</p>
              <p className="text-sm text-text-muted mt-1">Create your first playlist to get started</p>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-1">
          {likedSongs.length > 0 ? (
            likedSongs.map(song => <SongCard key={song._id} song={song} songs={likedSongs} variant="list" />)
          ) : (
            <div className="text-center py-16">
              <Heart className="w-12 h-12 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No liked songs yet</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
