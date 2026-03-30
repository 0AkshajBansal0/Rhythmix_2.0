'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Home, Search, Library, Disc3, User } from 'lucide-react'
import { cn } from '@/lib/utils'

const items = [
  { href: '/dashboard', icon: Home, label: 'Home' },
  { href: '/search', icon: Search, label: 'Search' },
  { href: '/library', icon: Library, label: 'Library' },
  { href: '/marketplace', icon: Disc3, label: 'NFTs' },
  { href: '/settings', icon: User, label: 'Profile' },
]

export default function BottomNav() {
  const pathname = usePathname()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 h-16 
      bg-surface-container-lowest/95 backdrop-blur-xl border-t border-border-subtle
      flex items-center justify-around px-2 safe-area-bottom">
      {items.map(({ href, icon: Icon, label }) => {
        const isActive = pathname === href || pathname.startsWith(href + '/')
        return (
          <Link
            key={href}
            href={href}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 py-1 px-3 rounded-xl transition-all duration-200',
              isActive ? 'text-accent-primary' : 'text-text-muted'
            )}
          >
            <Icon className={cn(
              'w-5 h-5 transition-transform',
              isActive && 'scale-110 drop-shadow-[0_0_6px_rgba(155,93,229,0.5)]'
            )} />
            <span className="text-[10px] font-medium">{label}</span>
          </Link>
        )
      })}
    </nav>
  )
}
