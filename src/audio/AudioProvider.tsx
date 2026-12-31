import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { keepsakeConfig } from '../config/keepsakeConfig'

/**
 * idle     – nothing attempted yet
 * loading  – play() requested, waiting for the browser
 * playing / paused
 * missing  – the mp3 isn't there (or can't be decoded)
 * blocked  – the browser refused autoplay; a tap on the player will retry
 */
export type AudioStatus = 'idle' | 'loading' | 'playing' | 'paused' | 'missing' | 'blocked'

interface AudioApi {
  status: AudioStatus
  play: () => void
  pause: () => void
  toggle: () => void
}

const AudioCtx = createContext<AudioApi | null>(null)

export function AudioProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const fadeRef = useRef<number | null>(null)
  const [status, setStatus] = useState<AudioStatus>('idle')

  useEffect(() => {
    const audio = new Audio()
    audio.src = keepsakeConfig.music.src
    audio.loop = true
    audio.preload = 'metadata'
    audio.setAttribute('playsinline', '')
    audioRef.current = audio

    const onPlaying = () => setStatus('playing')
    const onPause = () => setStatus((s) => (s === 'missing' ? s : 'paused'))
    const onError = () => setStatus('missing')
    audio.addEventListener('playing', onPlaying)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)

    return () => {
      audio.pause()
      audio.removeEventListener('playing', onPlaying)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audioRef.current = null
    }
  }, [])

  const fadeTo = useCallback((target: number, ms: number) => {
    const audio = audioRef.current
    if (!audio) return
    if (fadeRef.current) cancelAnimationFrame(fadeRef.current)
    const start = audio.volume
    const t0 = performance.now()
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / ms)
      try {
        audio.volume = start + (target - start) * p // ignored on iOS, harmless
      } catch {
        /* ignore */
      }
      if (p < 1) fadeRef.current = requestAnimationFrame(step)
    }
    fadeRef.current = requestAnimationFrame(step)
  }, [])

  // Must be called synchronously inside a user gesture (tap) for mobile browsers.
  const play = useCallback(() => {
    const audio = audioRef.current
    if (!audio || audio.error) {
      setStatus('missing')
      return
    }
    setStatus('loading')
    try {
      audio.volume = 0
    } catch {
      /* ignore */
    }
    const p = audio.play()
    if (p && typeof p.then === 'function') {
      p.then(() => fadeTo(keepsakeConfig.music.volume, 1800)).catch((err: unknown) => {
        const name = err instanceof DOMException ? err.name : ''
        setStatus(name === 'NotAllowedError' ? 'blocked' : 'missing')
      })
    }
  }, [fadeTo])

  const pause = useCallback(() => {
    audioRef.current?.pause()
  }, [])

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) play()
    else pause()
  }, [play, pause])

  const value = useMemo(() => ({ status, play, pause, toggle }), [status, play, pause, toggle])
  return <AudioCtx.Provider value={value}>{children}</AudioCtx.Provider>
}

export function useAudio(): AudioApi {
  const ctx = useContext(AudioCtx)
  if (!ctx) throw new Error('useAudio must be used inside <AudioProvider>')
  return ctx
}
