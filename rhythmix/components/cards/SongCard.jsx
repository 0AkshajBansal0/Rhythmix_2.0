'use client'

import { Play, Heart } from 'lucide-react'
import { usePlayer } from '@/context/PlayerContext'
import { cn } from '@/lib/utils'

export default function SongCard({ song, songs = [], variant = 'default' }) {
  const { play, currentSong, isPlaying, togglePlay } = usePlayer()
  const isCurrentSong = currentSong?._id === song._id || currentSong?.id === song.id
  const isList = variant === 'list'

  const handlePlay = () => {
    if (isCurrentSong) {
      togglePlay()
    } else {
      play(song, songs)
    }
  }

  if (isList) {
    return (
      <div className={cn(
        'flex items-center gap-3 px-3 py-2 rounded-xl group cursor-pointer transition-all duration-200',
        isCurrentSong ? 'bg-accent-primary/10' : 'hover:bg-bg-elevated'
      )}>
        <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
          {song.coverUrl ? (
            <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full gradient-primary" />
          )}
          <button onClick={handlePlay}
            className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 
              flex items-center justify-center transition-opacity">
            {isCurrentSong && isPlaying ? (
              <div className="flex items-center gap-0.5">
                {[1,2,3].map(i => (
                  <div key={i} className="w-0.5 h-3 bg-accent-primary rounded-full animate-equalizer" 
                    style={{ animationDelay: `${i * 0.15}s` }} />
                ))}
              </div>
            ) : (
              <Play className="w-4 h-4 text-white" />
            )}
          </button>
        </div>
        <div className="flex-1 min-w-0">
          <p className={cn('text-sm font-medium truncate', isCurrentSong && 'text-accent-primary')}>
            {song.title}
          </p>
          <p className="text-xs text-text-muted truncate">{song.artist?.name || 'Unknown'}</p>
        </div>
        <span className="text-xs text-text-muted font-mono">{song.genre}</span>
      </div>
    )
  }

  return (
    <div className="group card-hover">
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
        {song.coverUrl ? (
          <img src={song.coverUrl} alt={song.title} className="w-full h-full object-cover" />
        ) : (
          <div className="w-full h-full gradient-primary" />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent 
          opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <button onClick={handlePlay}
          className="absolute bottom-3 right-3 w-10 h-10 rounded-full gradient-primary 
            flex items-center justify-center shadow-lg shadow-accent-primary/30
            opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0
            transition-all duration-300 active:scale-95">
          {isCurrentSong && isPlaying ? (
            <div className="flex items-center gap-0.5">
              {[1,2,3].map(i => (
                <div key={i} className="w-0.5 h-3 bg-white rounded-full animate-equalizer" 
                  style={{ animationDelay: `${i * 0.15}s` }} />
              ))}
            </div>
          ) : (
            <Play className="w-4 h-4 text-white ml-0.5" />
          )}
        </button>
        {song.nft?.isAvailable && (
          <div className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-accent-gold/90 
            text-[10px] font-bold font-mono text-bg-base uppercase">
            NFT
          </div>
        )}
      </div>
      <h3 className="text-sm font-display font-semibold truncate">{song.title}</h3>
      <p className="text-xs text-text-muted mt-0.5 truncate">{song.artist?.name || 'Unknown'}</p>
    </div>
  )
}
