'use client'

import { useState, useEffect } from 'react'
import { BarChart3, Eye, Music, TrendingUp } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function AnalyticsPage() {
  const { user } = useAuth()
  const [stats, setStats] = useState({ totalSongs: 0, totalStreams: 0, followers: 0 })
  const [songs, setSongs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return
    fetch(`/api/artists/${user.id}`)
      .then(r => r.json())
      .then(d => { setStats(d.stats || {}); setSongs(d.songs || []) })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [user])

  const topSongs = [...songs].sort((a, b) => (b.streamCount || 0) - (a.streamCount || 0)).slice(0, 5)
  const maxStreams = topSongs[0]?.streamCount || 1

  return (
    <div className="px-4 xl:px-8 py-6 space-y-8 animate-fade-in">
      <h1 className="font-display text-2xl font-bold flex items-center gap-3"><BarChart3 className="w-7 h-7 text-accent-primary" /> Analytics</h1>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: 'Total Streams', value: stats.totalStreams?.toLocaleString() || '0', icon: Eye, trend: '+12.5%' },
          { label: 'Total Tracks', value: stats.totalSongs || '0', icon: Music, trend: '+2' },
          { label: 'Followers', value: stats.followers || '0', icon: TrendingUp, trend: '+8.3%' },
        ].map(({ label, value, icon: Icon, trend }) => (
          <div key={label} className="p-5 rounded-2xl bg-surface-container-low border border-border-subtle">
            <div className="flex items-center justify-between mb-3"><Icon className="w-5 h-5 text-text-muted" /><span className="text-xs font-mono text-accent-secondary">{trend}</span></div>
            <p className="text-2xl font-display font-bold">{value}</p>
            <p className="text-xs text-text-muted mt-1">{label}</p>
          </div>
        ))}
      </div>
      <section className="p-6 rounded-2xl bg-surface-container-low border border-border-subtle">
        <h2 className="font-display font-semibold mb-6">Top Performing Tracks</h2>
        <div className="space-y-4">
          {topSongs.map((song, i) => (
            <div key={song._id} className="flex items-center gap-4">
              <span className="text-sm font-mono text-text-muted w-6">{i + 1}</span>
              <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                {song.coverUrl ? <img src={song.coverUrl} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full gradient-primary" />}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{song.title}</p>
                <div className="mt-1.5 h-2 rounded-full bg-bg-elevated overflow-hidden">
                  <div className="h-full gradient-primary rounded-full transition-all duration-500" style={{ width: `${((song.streamCount || 0) / maxStreams) * 100}%` }} />
                </div>
              </div>
              <span className="text-sm font-mono text-text-secondary min-w-[60px] text-right">{song.streamCount?.toLocaleString()}</span>
            </div>
          ))}
          {topSongs.length === 0 && <p className="text-center text-text-muted py-8">No track data yet</p>}
        </div>
      </section>
    </div>
  )
}
