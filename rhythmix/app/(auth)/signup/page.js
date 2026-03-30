'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Disc3, Mail, Lock, User, Music, Headphones, Check } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function SignupPage() {
  const router = useRouter()
  const { register } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('user')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const strengthLabel = password.length === 0 ? '' :
    password.length < 8 ? 'Weak' :
    password.length < 12 ? 'Moderate' : 'Resonant'
  const strengthColor = password.length < 8 ? 'bg-error' :
    password.length < 12 ? 'bg-accent-gold' : 'bg-accent-secondary'
  const strengthWidth = password.length === 0 ? '0%' :
    password.length < 8 ? '33%' :
    password.length < 12 ? '66%' : '100%'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await register({ name, email, password, role })
      window.location.href = data.user.role === 'artist' ? '/artist/dashboard' : '/dashboard'
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg-base flex relative overflow-hidden">
      <div className="absolute inset-0 gradient-radial-purple pointer-events-none" />

      {/* Left pane */}
      <div className="hidden lg:flex flex-1 flex-col justify-between p-12 relative">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
            <Disc3 className="w-5 h-5 text-white" />
          </div>
          <span className="font-display font-bold text-xl">RHYTHMIX</span>
        </div>

        <div className="max-w-md">
          <h1 className="font-display text-5xl font-bold leading-tight mb-4">
            Enter the
            <br />
            <span className="text-gradient-primary">Frequency</span>
          </h1>
          <p className="text-text-secondary text-lg leading-relaxed">
            New to the underground? Create your identity. 
            Choose your role and begin your journey into decentralized music.
          </p>
        </div>

        <p className="text-xs font-mono text-text-muted uppercase tracking-wider">
          Neon Curator Series 0.1 • © 2024 Rhythmix
        </p>
      </div>

      {/* Right pane */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Disc3 className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl">RHYTHMIX</span>
          </div>

          <h2 className="font-display text-2xl font-bold mb-1">Create your identity</h2>
          <p className="text-text-muted text-sm mb-8">Join the decentralized music revolution</p>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-error/10 border border-error/20 text-sm text-error">
              {error}
            </div>
          )}

          {/* Role Selection */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            <button type="button" onClick={() => setRole('artist')}
              className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                role === 'artist' 
                  ? 'border-accent-gold/50 bg-accent-gold/5 shadow-[0_0_20px_rgba(255,183,3,0.1)]' 
                  : 'border-border-subtle bg-surface-container-lowest hover:border-border-strong'
              }`}>
              <div className="flex items-center justify-between mb-2">
                <Music className={`w-5 h-5 ${role === 'artist' ? 'text-accent-gold' : 'text-text-muted'}`} />
                {role === 'artist' && <Check className="w-4 h-4 text-accent-gold" />}
              </div>
              <p className={`text-sm font-semibold ${role === 'artist' ? 'text-accent-gold' : 'text-text-primary'}`}>
                Artist
              </p>
              <p className="text-[11px] text-text-muted mt-0.5 leading-relaxed">
                Mint NFTs, track analytics, & grow your fanbase.
              </p>
            </button>

            <button type="button" onClick={() => setRole('user')}
              className={`p-4 rounded-xl border transition-all duration-300 text-left ${
                role === 'user' 
                  ? 'border-accent-primary/50 bg-accent-primary/5 shadow-[0_0_20px_rgba(155,93,229,0.1)]' 
                  : 'border-border-subtle bg-surface-container-lowest hover:border-border-strong'
              }`}>
              <div className="flex items-center justify-between mb-2">
                <Headphones className={`w-5 h-5 ${role === 'user' ? 'text-accent-primary' : 'text-text-muted'}`} />
                {role === 'user' && <Check className="w-4 h-4 text-accent-primary" />}
              </div>
              <p className={`text-sm font-semibold ${role === 'user' ? 'text-accent-primary' : 'text-text-primary'}`}>
                Listener
              </p>
              <p className="text-[11px] text-text-muted mt-0.5 leading-relaxed">
                Discover tracks, curate playlists & own music.
              </p>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm font-medium text-text-secondary">Name</label>
              <div className="relative group">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted 
                  group-focus-within:text-accent-primary transition-colors" />
                <input
                  type="text" value={name} onChange={(e) => setName(e.target.value)}
                  placeholder="Your curator alias" required
                  className="w-full h-12 pl-11 pr-4 rounded-xl bg-surface-container-lowest text-sm
                    border border-border-subtle placeholder:text-text-muted
                    focus:outline-none focus:border-accent-primary/40 
                    focus:shadow-[0_0_0_3px_rgba(155,93,229,0.1)] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-text-secondary">Email</label>
              <div className="relative group">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted 
                  group-focus-within:text-accent-primary transition-colors" />
                <input
                  type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                  placeholder="curator@rhythmix.io" required
                  className="w-full h-12 pl-11 pr-4 rounded-xl bg-surface-container-lowest text-sm
                    border border-border-subtle placeholder:text-text-muted
                    focus:outline-none focus:border-accent-primary/40 
                    focus:shadow-[0_0_0_3px_rgba(155,93,229,0.1)] transition-all"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-text-secondary">Password</label>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted 
                  group-focus-within:text-accent-primary transition-colors" />
                <input
                  type="password" value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters" required minLength={8}
                  className="w-full h-12 pl-11 pr-4 rounded-xl bg-surface-container-lowest text-sm
                    border border-border-subtle placeholder:text-text-muted
                    focus:outline-none focus:border-accent-primary/40 
                    focus:shadow-[0_0_0_3px_rgba(155,93,229,0.1)] transition-all"
                />
              </div>
              {password.length > 0 && (
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex-1 h-1 rounded-full bg-bg-elevated overflow-hidden">
                    <div className={`h-full ${strengthColor} transition-all duration-300 rounded-full`}
                      style={{ width: strengthWidth }} />
                  </div>
                  <span className="text-[10px] text-text-muted font-mono">Strength: {strengthLabel}</span>
                </div>
              )}
            </div>

            <button type="submit" disabled={loading}
              className="w-full h-12 rounded-xl gradient-primary text-white font-semibold text-sm
                hover:shadow-lg hover:shadow-accent-primary/30 transition-all active:scale-[0.98]
                disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-6">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Create Identity'
              )}
            </button>
          </form>

          <p className="text-center text-sm text-text-muted mt-6">
            Already synchronized?{' '}
            <Link href="/login" className="text-accent-primary hover:underline font-medium">
              Jump back in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
