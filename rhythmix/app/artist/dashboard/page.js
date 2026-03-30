'use client'

import { useState, useEffect } from 'react'
import { BarChart3, Music, TrendingUp, Users, DollarSign, Upload, Eye } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import Link from 'next/link'

export default function ArtistDashboardPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ totalSongs: 0, totalStreams: 0, followers: 0 })
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    fetch(`/api/artists/${user.id}`)
      .then(r => r.json())
      .then(d => {
        setStats(d.stats || {})
        setSongs(d.songs || [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  return (
    <div className="px-4 xl:px-8 py-6 space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 rounded-md bg-accent-gold/10 text-[10px] font-mono text-accent-gold uppercase tracking-wider">
              Artist Studio
            </span>
          </div>
          <h1 className="font-display text-2xl font-bold">
            Welcome back, <span className="text-gradient-gold">{user?.name || 'Artist'}</span>
          </h1>
          <p className="text-sm text-text-muted mt-1">Here&apos;s your studio overview</p>
        </div>
        <Link href="/artist/upload"
          className="h-10 px-5 rounded-xl gradient-primary text-white text-sm font-medium
            flex items-center gap-2 hover:shadow-lg hover:shadow-accent-primary/25 transition-all">
          <Upload className="w-4 h-4" /> Upload Track
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total Streams', value: stats.totalStreams?.toLocaleString() || '0', icon: Eye, color: 'text-accent-primary', bg: 'bg-accent-primary/10' },
          { label: 'Total Songs', value: stats.totalSongs || '0', icon: Music, color: 'text-accent-secondary', bg: 'bg-accent-secondary/10' },
          { label: 'Followers', value: stats.followers || '0', icon: Users, color: 'text-accent-gold', bg: 'bg-accent-gold/10' },
          { label: 'Revenue', value: '0.00 ETH', icon: DollarSign, color: 'text-accent-secondary', bg: 'bg-accent-secondary/10' },
        ].map(({ label, value, icon: Icon, color, bg }) => (
          <div key={label} className="p-5 rounded-2xl bg-surface-container-low border border-border-subtle card-hover">
            <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon className={`w-5 h-5 ${color}`} />
            </div>
            <p className="text-2xl font-display font-bold">{value}</p>
            <p className="text-xs text-text-muted uppercase tracking-wider mt-1">{label}</p>
          </div>
        ))}
      </div>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-lg font-semibold">Recent Tracks</h2>
          <Link href="/artist/songs" className="text-xs text-accent-primary hover:underline">View All</Link>
        </div>
        <div className="rounded-2xl bg-surface-container-low border border-border-subtle overflow-hidden">
          {loading ? (
            <div className="p-6">{Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="flex items-center gap-3 py-3">
                <div className="w-10 h-10 rounded-lg bg-surface-container-high animate-pulse" />
                <div className="flex-1 space-y-2"><div className="h-3 w-1/3 rounded bg-surface-container-high animate-pulse" /></div>
              </div>
            ))}</div>
          ) : songs.length > 0 ? (
            <table className="w-full">
              <thead>
                <tr className="text-xs text-text-muted uppercase tracking-wider border-b border-border-subtle">
                  <th className="text-left px-6 py-3">Track</th>
                  <th className="text-left px-4 py-3 hidden md:table-cell">Genre</th>
                  <th className="text-right px-4 py-3">Streams</th>
                  <th className="text-right px-6 py-3 hidden md:table-cell">Status</th>
                </tr>
              </thead>
              <tbody>
                {songs.slice(0, 5).map(song => (
                  <tr key={song._id} className="border-b border-border-subtle last:border-0 hover:bg-bg-elevated transition-colors">
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                          {song.coverUrl ? <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" /> : <div className="w-full h-full gradient-primary" />}
                        </div>
                        <span className="text-sm font-medium truncate">{song.title}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-text-muted hidden md:table-cell">{song.genre}</td>
                    <td className="px-4 py-3 text-sm text-right font-mono">{song.streamCount?.toLocaleString()}</td>
                    <td className="px-6 py-3 text-right hidden md:table-cell">
                      <span className={`inline-flex px-2 py-0.5 rounded-md text-[10px] font-mono uppercase ${
                        song.status === 'published' ? 'bg-accent-secondary/10 text-accent-secondary' : 'bg-accent-gold/10 text-accent-gold'
                      }`}>{song.status || 'published'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-12">
              <Music className="w-10 h-10 text-text-muted mx-auto mb-3" />
              <p className="text-text-muted">No tracks yet. Upload your first track!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
