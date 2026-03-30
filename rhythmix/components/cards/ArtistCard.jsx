'use client'

import Link from 'next/link'

export default function ArtistCard({ artist }) {
  return (
    <Link href={`/artist/${artist._id || artist.id}`}
      className="group flex flex-col items-center gap-3 card-hover">
      <div className="relative w-28 h-28 md:w-32 md:h-32 rounded-full overflow-hidden 
        border-2 border-border-subtle group-hover:border-accent-primary/50
        transition-all duration-300">
        {artist.avatar ? (
          <img src={artist.avatar} alt={artist.name} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full gradient-primary flex items-center justify-center">
            <span className="text-2xl font-display font-bold text-white">
              {artist.name?.charAt(0)}
            </span>
          </div>
        )}
        <div className="absolute inset-0 bg-accent-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
      <div className="text-center">
        <p className="text-sm font-display font-semibold group-hover:text-accent-primary transition-colors">
          {artist.name}
        </p>
        <p className="text-xs text-text-muted mt-0.5">
          {artist.followers?.length || 0} followers
        </p>
      </div>
    </Link>
  )
}
