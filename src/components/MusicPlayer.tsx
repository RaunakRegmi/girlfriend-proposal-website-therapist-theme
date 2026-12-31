import { AnimatePresence, motion } from 'framer-motion'
import { Loader2, Music2, Pause, Play } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useAudio } from '../audio/AudioProvider'
import { keepsakeConfig as cfg } from '../config/keepsakeConfig'

/** Floating vinyl mini-player. Tap the record to expand / collapse. */
export function MusicPlayer() {
  const { status, toggle } = useAudio()
  const [expanded, setExpanded] = useState(true)
  const playing = status === 'playing'
  const missing = status === 'missing'

  // Show the track info briefly, then tuck away to a small record.
  useEffect(() => {
    const t = window.setTimeout(() => setExpanded(false), 6000)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.6 }}
      className="fixed right-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40"
    >
      <motion.div
        layout
        transition={{ type: 'spring', stiffness: 260, damping: 26 }}
        className="glass flex items-center gap-3 rounded-full p-1.5"
        style={{ borderRadius: 999 }}
      >
        <motion.button
          layout="position"
          aria-label={expanded ? 'Collapse player' : 'Show player'}
          onClick={() => setExpanded((e) => !e)}
          className="relative h-11 w-11 shrink-0"
        >
          <Vinyl spinning={playing} />
        </motion.button>

        <AnimatePresence initial={false}>
          {expanded && (
            <motion.div
              key="info"
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: 'auto' }}
              exit={{ opacity: 0, width: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              className="flex items-center gap-3 overflow-hidden"
            >
              <div className="w-[8.5rem] min-w-0">
                <p className="truncate font-serif text-[0.95rem] leading-tight text-cream">{cfg.music.title}</p>
                <p className="truncate text-[0.68rem] text-cream/50">
                  {missing ? 'Track not added yet' : status === 'blocked' ? 'Tap play for sound' : cfg.music.artist}
                </p>
              </div>
              <button
                onClick={toggle}
                disabled={missing}
                aria-label={playing ? 'Pause' : 'Play'}
                className="mr-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blush text-ink disabled:bg-cream/10 disabled:text-cream/40"
              >
                {status === 'loading' ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : missing ? (
                  <Music2 className="h-4 w-4" />
                ) : playing ? (
                  <Pause className="h-4 w-4" fill="currentColor" />
                ) : (
                  <Play className="ml-0.5 h-4 w-4" fill="currentColor" />
                )}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  )
}

export function Vinyl({ spinning, size = 44 }: { spinning: boolean; size?: number }) {
  return (
    <div
      className="animate-spin-slow relative rounded-full"
      style={{
        width: size,
        height: size,
        animationPlayState: spinning ? 'running' : 'paused',
        background:
          'repeating-radial-gradient(circle at center, #1a1416 0px, #1a1416 2px, #241b1e 2.5px, #1a1416 3.5px), #1a1416',
        boxShadow: 'inset 0 0 0 1px rgb(244 162 184 / 0.15), 0 4px 14px -4px rgb(0 0 0 / 0.8)',
      }}
    >
      <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_45deg,transparent_0deg,rgb(250_243_240/0.12)_40deg,transparent_80deg,transparent_180deg,rgb(250_243_240/0.08)_220deg,transparent_260deg)]" />
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-br from-blush to-rosy"
        style={{ width: size * 0.38, height: size * 0.38 }}
      >
        <div className="absolute top-1/2 left-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink" />
      </div>
    </div>
  )
}
