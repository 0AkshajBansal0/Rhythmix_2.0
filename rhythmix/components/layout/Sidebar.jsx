'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, Library, Disc3, Heart, PlusSquare, TrendingUp, Settings, LogOut } from 'lucide-react'
import { useAuth } from '@/context/AuthContext'
import { cn } from '@/lib/utils'

const navItems = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/search', icon: Search, label: 'Search' },
  { href: '/library', icon: Library, label: 'Library' },
  { href: '/marketplace', icon: Disc3, label: 'NFT Marketplace' },
]

const libraryItems = [
  { href: '/library?filter=liked', icon: Heart, label: 'Liked Songs' },
  { href: '/library?filter=playlists', icon: PlusSquare, label: 'Create Playlist' },
]

export default function Sidebar() {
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

      {/* Main Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        <p className="hidden xl:block px-3 mb-2 text-xs font-semibold uppercase tracking-widest text-text-muted">
          Discover
        </p>
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = pathname === href || pathname.startsWith(href + '/')
          return (
            <Link
              key={href}
              href={href}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group',
                isActive
                  ? 'bg-accent-primary/15 text-accent-primary'
                  : 'text-text-secondary hover:text-text-primary hover:bg-bg-elevated'
              )}
            >
              <Icon className={cn('w-5 h-5 flex-shrink-0', isActive && 'drop-shadow-[0_0_8px_rgba(155,93,229,0.5)]')} />
              <span className="hidden xl:block text-sm font-medium">{label}</span>
              {isActive && (
                <div className="hidden xl:block ml-auto w-1.5 h-1.5 rounded-full bg-accent-primary animate-pulse" />
              )}
            </Link>
          )
        })}

        <div className="my-4 mx-3 border-t border-border-subtle" />

        <p className="hidden xl:block px-3 mb-2 text-xs font-semibold uppercase tracking-widest text-text-muted">
          Your Library
        </p>
        {libraryItems.map(({ href, icon: Icon, label }) => (
          <Link
            key={label}
            href={href}
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-text-secondary 
              hover:text-text-primary hover:bg-bg-elevated transition-all duration-200"
          >
            <Icon className="w-5 h-5 flex-shrink-0" />
            <span className="hidden xl:block text-sm font-medium">{label}</span>
          </Link>
        ))}
      </nav>

      {/* User Section */}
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
