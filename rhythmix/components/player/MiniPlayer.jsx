'use client'

import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Maximize2, Shuffle, Repeat, Repeat1 } from 'lucide-react'
import { usePlayer } from '@/context/PlayerContext'
import { cn } from '@/lib/utils'

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function MiniPlayer() {
  const {
    currentSong, isPlaying, volume, progress, duration,
    shuffle, repeat, togglePlay, next, prev, seek,
    setVolume, toggleShuffle, toggleRepeat, setIsExpanded
  } = usePlayer()

  if (!currentSong) return null

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0

  return (
    <div className="fixed bottom-0 md:bottom-0 left-0 md:left-16 xl:left-60 right-0 z-40
      h-20 md:h-20 mb-16 md:mb-0
      glass-strong border-t border-border-subtle
      transition-all duration-300">

      {/* Progress bar at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-bg-elevated cursor-pointer group"
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect()
          const pct = (e.clientX - rect.left) / rect.width
          seek(pct * duration)
        }}
      >
        <div
          className="h-full gradient-primary transition-all duration-100 relative"
          style={{ width: `${progressPercent}%` }}
        >
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-accent-primary 
            opacity-0 group-hover:opacity-100 transition-opacity shadow-lg shadow-accent-primary/30" />
        </div>
      </div>

      <div className="flex items-center justify-between h-full px-4 pt-1">
        {/* Song info */}
        <div className="flex items-center gap-3 flex-1 min-w-0 cursor-pointer"
          onClick={() => setIsExpanded(true)}>
          <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 glow-primary">
            {currentSong.coverUrl ? (
              <img src={currentSong.coverUrl} alt={currentSong.title}
                className={cn('w-full h-full object-cover', isPlaying && 'animate-spin-slow')} />
            ) : (
              <div className="w-full h-full gradient-primary" />
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-display font-semibold truncate">{currentSong.title}</p>
            <p className="text-xs text-text-secondary truncate">
              {currentSong.artist?.name || 'Unknown Artist'}
            </p>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-2 md:gap-3">
          <button onClick={toggleShuffle} className={cn(
            'hidden md:block p-1.5 rounded-lg transition-all',
            shuffle ? 'text-accent-secondary' : 'text-text-muted hover:text-text-primary'
          )}>
            <Shuffle className="w-4 h-4" />
          </button>

          <button onClick={prev} className="p-1.5 rounded-lg text-text-secondary 
            hover:text-text-primary transition-all">
            <SkipBack className="w-5 h-5" />
          </button>

          <button onClick={togglePlay}
            className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center 
              hover:shadow-lg hover:shadow-accent-primary/30 transition-all active:scale-95">
            {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white ml-0.5" />}
          </button>

          <button onClick={next} className="p-1.5 rounded-lg text-text-secondary 
            hover:text-text-primary transition-all">
            <SkipForward className="w-5 h-5" />
          </button>

          <button onClick={toggleRepeat} className={cn(
            'hidden md:block p-1.5 rounded-lg transition-all',
            repeat !== 'off' ? 'text-accent-secondary' : 'text-text-muted hover:text-text-primary'
          )}>
            {repeat === 'one' ? <Repeat1 className="w-4 h-4" /> : <Repeat className="w-4 h-4" />}
          </button>
        </div>

        {/* Time + Volume */}
        <div className="hidden md:flex items-center gap-4 flex-1 justify-end">
          <span className="text-xs font-mono text-text-muted min-w-[72px] text-right">
            {formatTime(progress)} / {formatTime(duration)}
          </span>

          <div className="flex items-center gap-2">
            <button onClick={() => setVolume(volume > 0 ? 0 : 0.8)}
              className="p-1 text-text-muted hover:text-text-primary transition-all">
              {volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <input
              type="range" min="0" max="1" step="0.01" value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-20 h-1 accent-accent-primary cursor-pointer"
            />
          </div>

          <button onClick={() => setIsExpanded(true)}
            className="p-1.5 rounded-lg text-text-muted hover:text-text-primary transition-all">
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
