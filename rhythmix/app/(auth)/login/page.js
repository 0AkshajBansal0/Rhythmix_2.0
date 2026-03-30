'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Disc3, Mail, Lock, Eye, EyeOff } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const data = await login({ email, password })
      window.location.href = data.user.role === 'artist' ? '/artist/dashboard' : '/dashboard'
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-bg-base flex relative overflow-hidden">
      {/* Background ambient */}
      <div className="absolute inset-0 gradient-radial-purple pointer-events-none" />

      {/* Left pane — branding */}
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
            Welcome back, curator. Your decentralized soundscape awaits. 
            Resume exploring the underground.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-accent-secondary animate-pulse" />
          <span className="text-xs font-mono text-text-muted uppercase tracking-wider">
            ECC-384 Encrypted Connection
          </span>
        </div>
      </div>

      {/* Right pane — form */}
      <div className="flex-1 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-md">
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <Disc3 className="w-5 h-5 text-white" />
            </div>
            <span className="font-display font-bold text-xl">RHYTHMIX</span>
          </div>

          <h2 className="font-display text-2xl font-bold mb-1">Welcome back</h2>
          <p className="text-text-muted text-sm mb-8">Sign in to continue to your dashboard</p>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-error/10 border border-error/20 text-sm text-error">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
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
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-text-secondary">Password</label>
                <Link href="#" className="text-xs text-accent-primary hover:underline">Forgot?</Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted 
                  group-focus-within:text-accent-primary transition-colors" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" required
                  className="w-full h-12 pl-11 pr-11 rounded-xl bg-surface-container-lowest text-sm
                    border border-border-subtle placeholder:text-text-muted
                    focus:outline-none focus:border-accent-primary/40 
                    focus:shadow-[0_0_0_3px_rgba(155,93,229,0.1)] transition-all"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-primary">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className="w-full h-12 rounded-xl gradient-primary text-white font-semibold text-sm
                hover:shadow-lg hover:shadow-accent-primary/30 transition-all active:scale-[0.98]
                disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2">
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                'Enter the Underground'
              )}
            </button>
          </form>

          <p className="text-center text-sm text-text-muted mt-8">
            New to the underground?{' '}
            <Link href="/signup" className="text-accent-primary hover:underline font-medium">
              Create your identity
            </Link>
          </p>

          <div className="mt-8 flex items-center justify-center gap-4 text-[10px] text-text-muted">
            <a href="#" className="hover:text-text-secondary">Digital Pact</a>
            <span>•</span>
            <a href="#" className="hover:text-text-secondary">Data Privacy Protocol</a>
          </div>
        </div>
      </div>
    </div>
  )
}
