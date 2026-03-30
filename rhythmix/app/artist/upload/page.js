'use client'

import { useState } from 'react'
import { Upload, Music, Tag, Disc3, FileAudio } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Button from '@/components/ui/Button'

const genres = ['Electronic', 'Hip-Hop', 'Lo-Fi', 'Jazz', 'Ambient', 'Rock', 'Pop', 'R&B', 'Classical', 'Indie']

export default function UploadPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    title: '', genre: '', description: '', audioUrl: '', coverUrl: '',
    duration: 0, tags: '', nftEnabled: false, totalShares: 100, pricePerShare: 0.05,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await fetch('/api/songs', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
        }),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error)
      router.push('/artist/songs')
    } catch (err) {
      setError(err.message)
    } finally { setLoading(false) }
  }

  const update = (key, val) => setForm(prev => ({ ...prev, [key]: val }))

  return (
    <div className="px-4 xl:px-8 py-6 max-w-3xl space-y-8 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold flex items-center gap-3">
          <Upload className="w-7 h-7 text-accent-primary" /> Upload Track
        </h1>
        <p className="text-sm text-text-muted mt-1">Share your music with the underground</p>
      </div>

      {error && <div className="p-3 rounded-xl bg-error/10 border border-error/20 text-sm text-error">{error}</div>}

      <form onSubmit={handleSubmit} className="space-y-8">
        <section className="p-6 rounded-2xl bg-surface-container-low border border-border-subtle space-y-5">
          <h2 className="font-display font-semibold flex items-center gap-2"><Music className="w-5 h-5 text-text-muted" /> Track Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-text-secondary">Title *</label>
              <input type="text" value={form.title} onChange={(e) => update('title', e.target.value)} required placeholder="Track title"
                className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all" />
            </div>
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-text-secondary">Genre *</label>
              <select value={form.genre} onChange={(e) => update('genre', e.target.value)} required
                className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all">
                <option value="">Select genre</option>
                {genres.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-secondary">Description</label>
            <textarea value={form.description} onChange={(e) => update('description', e.target.value)} rows={3} placeholder="Tell the story..."
              className="w-full px-4 py-3 rounded-xl bg-surface-container-lowest text-sm border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all resize-none" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-secondary flex items-center gap-2"><Tag className="w-3 h-3" /> Tags</label>
            <input type="text" value={form.tags} onChange={(e) => update('tags', e.target.value)} placeholder="cyberpunk, ambient (comma separated)"
              className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all" />
          </div>
        </section>

        <section className="p-6 rounded-2xl bg-surface-container-low border border-border-subtle space-y-5">
          <h2 className="font-display font-semibold flex items-center gap-2"><FileAudio className="w-5 h-5 text-text-muted" /> Media Files</h2>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-secondary">Audio URL *</label>
            <input type="url" value={form.audioUrl} onChange={(e) => update('audioUrl', e.target.value)} required placeholder="https://res.cloudinary.com/..."
              className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm font-mono border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-secondary">Cover Art URL *</label>
            <input type="url" value={form.coverUrl} onChange={(e) => update('coverUrl', e.target.value)} required placeholder="https://res.cloudinary.com/..."
              className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm font-mono border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all" />
          </div>
          <div className="space-y-1.5">
            <label className="text-sm font-medium text-text-secondary">Duration (seconds)</label>
            <input type="number" value={form.duration} onChange={(e) => update('duration', parseInt(e.target.value) || 0)} min={0}
              className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm border border-border-subtle focus:outline-none focus:border-accent-primary/40 transition-all" />
          </div>
        </section>

        <section className="p-6 rounded-2xl bg-surface-container-low border border-border-subtle space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="font-display font-semibold flex items-center gap-2"><Disc3 className="w-5 h-5 text-accent-gold" /> NFT Minting</h2>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={form.nftEnabled} onChange={(e) => update('nftEnabled', e.target.checked)} className="sr-only peer" />
              <div className="w-11 h-6 rounded-full bg-surface-container-high peer-checked:bg-accent-gold transition-colors
                after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-full" />
            </label>
          </div>
          {form.nftEnabled && (
            <div className="grid md:grid-cols-2 gap-4 animate-fade-in">
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-text-secondary">Total Shares</label>
                <input type="number" value={form.totalShares} onChange={(e) => update('totalShares', parseInt(e.target.value) || 100)} min={1} max={10000}
                  className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm border border-border-subtle focus:outline-none focus:border-accent-gold/40 transition-all" />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-text-secondary">Price (ETH/share)</label>
                <input type="number" value={form.pricePerShare} onChange={(e) => update('pricePerShare', parseFloat(e.target.value) || 0)} min={0} step={0.001}
                  className="w-full h-11 px-4 rounded-xl bg-surface-container-lowest text-sm border border-border-subtle focus:outline-none focus:border-accent-gold/40 transition-all" />
              </div>
            </div>
          )}
        </section>

        <Button type="submit" loading={loading} size="lg" className="w-full">Publish Track</Button>
      </form>
    </div>
  )
}
