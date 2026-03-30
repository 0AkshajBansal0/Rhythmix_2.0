'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, Upload, Music, BarChart3, Wallet, Settings, LogOut, Disc3 } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const artistNavItems = [
  { href: '/artist/dashboard', icon: LayoutDashboard, label: 'Overview' },
  { href: '/artist/upload', icon: Upload, label: 'Upload' },
  { href: '/artist/songs', icon: Music, label: 'My Songs' },
  { href: '/artist/analytics', icon: BarChart3, label: 'Analytics' },
  { href: '/artist/earnings', icon: Wallet, label: 'Earnings' },
]

export default function ArtistSidebar() {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <aside className="hidden md:flex flex-col fixed top-0 left-0 bottom-0 z-40
      w-16 xl:w-60 bg-surface-container-low border-r border-border-subtle
      transition-all duration-300">

      {/* Logo */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-border-subtle">
        <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
          <Disc3 className="w-5 h-5 text-white" />
        </div>
        <span className="hidden xl:block font-display font-bold text-lg tracking-tight">
          RHYTHMIX
        </span>
      </div>

      {/* Artist Badge */}
      <div className="hidden xl:flex items-center gap-2 px-4 py-3 mx-2 mt-3 rounded-xl bg-accent-gold/10 border border-accent-gold/20">
        <span className="text-xs font-mono text-accent-gold uppercase tracking-wider">Artist Studio</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        <p className="hidden xl:block px-3 mb-2 text-xs font-semibold uppercase tracking-widest text-text-muted">
          Studio
        </p>
        {artistNavItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
                isActive
                  ? 'bg-accent-gold/15 text-accent-gold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              )}
            >
              <Icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'drop-shadow-[0_0_8px_rgba(255,183,3,0.5)]')} />
              <span className="hidden xl:block text-sm font-medium">{label}</span>
            </Link>
          )
        })}

        <div className="my-4 mx-3 border-t border-border-subtle" />

        <Link
          href="/dashboard"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-text-secondary 
            hover:text-accent-secondary hover:bg-accent-secondary/10 transition-all duration-200"
        >
          <Music className="w-5 h-5 flex-shrink-0" />
          <span className="hidden xl:block text-sm font-medium">Switch to Listener</span>
        </Link>
      </nav>

      {/* Bottom */}
      <div className="border-t border-border-subtle p-2 space-y-1">
        <Link
          href="/settings"
          className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-text-secondary 
            hover:text-text-primary hover:bg-bg-elevated transition-all duration-200"
        >
          <Settings className="w-5 h-5 flex-shrink-0" />
          <span className="hidden xl:block text-sm font-medium">Settings</span>
        </Link>
        {user && (
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-text-secondary 
              hover:text-error hover:bg-error/10 transition-all duration-200"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            <span className="hidden xl:block text-sm font-medium">Logout</span>
          </button>
        )}
      </div>
    </aside>
  )
}
