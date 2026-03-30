'use client'

import { Bell, Search, Wallet } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'

export default function Navbar() {
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-30 h-16 flex items-center justify-between px-4 xl:px-8 
      bg-bg-base/80 backdrop-blur-xl border-b border-border-subtle">

      {/* Search bar */}
      <div className="flex-1 max-w-md">
        <div className="relative group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted 
            group-focus-within:text-accent-primary transition-colors" />
          <input
            type="text"
            placeholder="Search tracks, artists, playlists..."
            className="w-full h-10 pl-10 pr-4 rounded-xl bg-surface-container-low 
              border border-border-subtle text-sm text-text-primary placeholder:text-text-muted
              focus:outline-none focus:border-accent-primary/30 focus:bg-bg-elevated
              transition-all duration-200"
          />
        </div>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 ml-4">
        {/* Wallet Status */}
        {user?.walletAddress && (
          <div className="hidden lg:flex items-center gap-2 px-3 py-1.5 rounded-xl 
            bg-surface-container-low border border-border-subtle">
            <Wallet className="w-4 h-4 text-accent-secondary" />
            <span className="text-xs font-mono text-text-secondary">
              {user.walletAddress.slice(0, 6)}...{user.walletAddress.slice(-4)}
            </span>
          </div>
        )}

        {/* Notifications */}
        <button className="relative p-2 rounded-xl text-text-secondary hover:text-text-primary 
          hover:bg-bg-elevated transition-all duration-200">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-accent-primary animate-pulse" />
        </button>

        {/* Avatar */}
        {user && (
          <div className="w-9 h-9 rounded-xl overflow-hidden border border-border-subtle 
            hover:border-accent-primary/50 transition-all cursor-pointer">
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full bg-accent-primary/20 flex items-center justify-center">
                <span className="text-sm font-display font-bold text-accent-primary">
                  {user.name?.charAt(0).toUpperCase()}
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </header>
  )
}
