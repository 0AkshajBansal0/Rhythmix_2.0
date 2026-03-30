'use client'

import { createContext, useContext, useState, useRef, useCallback, useEffect } from 'react'

const PlayerContext = createContext(null)

export function PlayerProvider({ children }) {
  const audioRef = useRef(null)
  const [currentSong, setCurrentSong] = useState(null)
  const [queue, setQueue] = useState([])
  const [queueIndex, setQueueIndex] = useState(-1)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolumeState] = useState(0.8)
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState('off') // off, one, all
  const [isExpanded, setIsExpanded] = useState(false)

  // Initialize audio element
  useEffect(() => {
    if (typeof window !== 'undefined' && !audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.volume = 0.8
    }
  }, [])

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const handleTimeUpdate = () => setProgress(audio.currentTime)
    const handleLoadedMetadata = () => setDuration(audio.duration)
    const handleEnded = () => {
      if (repeat === 'one') {
        audio.currentTime = 0
        audio.play()
      } else {
        handleNext()
      }
    }
    const handleError = () => {
      setIsPlaying(false)
    }

    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('ended', handleEnded)
    audio.addEventListener('error', handleError)

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('ended', handleEnded)
      audio.removeEventListener('error', handleError)
    }
  }, [repeat, queue, queueIndex])

  const play = useCallback((song, songList = []) => {
    if (!audioRef.current) return

    if (songList.length > 0) {
      setQueue(songList)
      const idx = songList.findIndex(s => s._id === song._id || s.id === song.id)
      setQueueIndex(idx >= 0 ? idx : 0)
    }

    setCurrentSong(song)
    audioRef.current.src = song.audioUrl
    audioRef.current.play().catch(() => {})
    setIsPlaying(true)
  }, [])

  const pause = useCallback(() => {
    audioRef.current?.pause()
    setIsPlaying(false)
  }, [])

  const resume = useCallback(() => {
    audioRef.current?.play().catch(() => {})
    setIsPlaying(true)
  }, [])

  const togglePlay = useCallback(() => {
    if (isPlaying) pause()
    else resume()
  }, [isPlaying, pause, resume])

  const handleNext = useCallback(() => {
    if (queue.length === 0) return

    let nextIdx
    if (shuffle) {
      nextIdx = Math.floor(Math.random() * queue.length)
    } else {
      nextIdx = queueIndex + 1
      if (nextIdx >= queue.length) {
        if (repeat === 'all') nextIdx = 0
        else return
      }
    }

    setQueueIndex(nextIdx)
    const nextSong = queue[nextIdx]
    if (nextSong) {
      setCurrentSong(nextSong)
      if (audioRef.current) {
        audioRef.current.src = nextSong.audioUrl
        audioRef.current.play().catch(() => {})
        setIsPlaying(true)
      }
    }
  }, [queue, queueIndex, shuffle, repeat])

  const handlePrev = useCallback(() => {
    if (!audioRef.current) return
    if (audioRef.current.currentTime > 3) {
      audioRef.current.currentTime = 0
      return
    }

    if (queue.length === 0) return
    let prevIdx = queueIndex - 1
    if (prevIdx < 0) {
      if (repeat === 'all') prevIdx = queue.length - 1
      else return
    }

    setQueueIndex(prevIdx)
    const prevSong = queue[prevIdx]
    if (prevSong) {
      setCurrentSong(prevSong)
      audioRef.current.src = prevSong.audioUrl
      audioRef.current.play().catch(() => {})
      setIsPlaying(true)
    }
  }, [queue, queueIndex, repeat])

  const seek = useCallback((time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setProgress(time)
    }
  }, [])

  const setVolume = useCallback((val) => {
    if (audioRef.current) audioRef.current.volume = val
    setVolumeState(val)
  }, [])

  const addToQueue = useCallback((song) => {
    setQueue(prev => [...prev, song])
  }, [])

  const toggleShuffle = useCallback(() => setShuffle(p => !p), [])
  const toggleRepeat = useCallback(() => {
    setRepeat(p => p === 'off' ? 'all' : p === 'all' ? 'one' : 'off')
  }, [])

  return (
    <PlayerContext.Provider value={{
      currentSong,
      queue,
      isPlaying,
      volume,
      progress,
      duration,
      shuffle,
      repeat,
      isExpanded,
      play,
      pause,
      resume,
      togglePlay,
      next: handleNext,
      prev: handlePrev,
      seek,
      setVolume,
      addToQueue,
      toggleShuffle,
      toggleRepeat,
      setIsExpanded,
    }}>
      {children}
    </PlayerContext.Provider>
  )
}

export function usePlayer() {
  const context = useContext(PlayerContext)
  if (!context) throw new Error('usePlayer must be used within PlayerProvider')
  return context
}
