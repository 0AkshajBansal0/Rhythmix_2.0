'use client'

import { useState, useEffect } from 'react'
import { Music, Trash2 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function ArtistSongsPage() {
  const { user } = useAuth()
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    fetch(`/api/artists/${user.id}`)
      .then(r => r.json())
      .then(d => setSongs(d.songs || []))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  const handleDelete = async (id) => {
    if (!confirm('Are you sure?')) return
    await fetch(`/api/songs/${id}`, { method: 'DELETE' })
    setSongs(prev => prev.filter(s => s._id !== id))
  }

  return (
    <div className="px-4 xl:px-8 py-6 space-y-6 animate-fade-in">
      <h1 className="font-display text-2xl font-bold flex items-center gap-3">
        <Music className="w-7 h-7 text-accent-secondary" /> My Songs
      </h1>
      <div className="rounded-2xl bg-surface-container-low border border-border-subtle overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-text-muted">Loading...</div>
        ) : songs.length > 0 ? (
          <table className="w-full">
            <thead>
              <tr className="text-xs text-text-muted uppercase tracking-wider border-b border-border-subtle">
                <th className="text-left px-6 py-3">Track</th>
                <th className="text-left px-4 py-3 hidden md:table-cell">Genre</th>
                <th className="text-right px-4 py-3">Streams</th>
                <th className="text-center px-4 py-3 hidden md:table-cell">NFT</th>
                <th className="text-right px-6 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {songs.map(song => (
                <tr key={song._id} className="border-b border-border-subtle last:border-0 hover:bg-bg-elevated transition-colors">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                        {song.coverUrl ? <img src={song.coverUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full gradient-primary" />}
                      </div>
                      <span className="text-sm font-medium truncate max-w-[200px]">{song.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-text-muted hidden md:table-cell">{song.genre}</td>
                  <td className="px-4 py-3 text-sm text-right font-mono">{song.streamCount?.toLocaleString()}</td>
                  <td className="px-4 py-3 text-center hidden md:table-cell">
                    {song.nft?.isAvailable ? <span className="text-xs font-mono text-accent-gold">{song.nft.pricePerShare} ETH</span> : <span className="text-xs text-text-muted">—</span>}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button onClick={() => handleDelete(song._id)} className="p-1.5 rounded-lg text-text-muted hover:text-error hover:bg-error/10 transition-all">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="text-center py-16"><Music className="w-12 h-12 text-text-muted mx-auto mb-3" /><p className="text-text-muted">No songs uploaded yet</p></div>
        )}
      </div>
    </div>
  )
}
