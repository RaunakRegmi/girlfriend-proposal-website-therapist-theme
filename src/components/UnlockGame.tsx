import { AnimatePresence, motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { fill, keepsakeConfig as cfg, proposal, type FlowerKind } from '../config/keepsakeConfig'
import { FavouriteDrink, FlowerHead } from './illustrations'
import { SectionHeading } from './SectionHeading'

type ItemKind = { type: 'flower'; flower: FlowerKind } | { type: 'drink' } | { type: 'heart' } | { type: 'date' }

interface Floater {
  id: number
  kind: ItemKind
  x: number // % from left
  size: number
  dur: number // seconds
  delay: number // seconds (negative = already partway up)
  sway: number // px
  r0: number // deg
  rise: number // px (negative)
}

interface Burst {
  id: number
  x: number
  y: number
}

const MAX_ON_SCREEN = 9

function randomKind(): ItemKind {
  const r = Math.random()
  if (r < 0.55) {
    const flowers = cfg.prescription.flowers
    return { type: 'flower', flower: flowers[Math.floor(Math.random() * flowers.length)] }
  }
  if (r < 0.75) return { type: 'drink' }
  if (r < 0.93) return { type: 'heart' }
  return { type: 'date' }
}

interface Props {
  unlocked: boolean
  onUnlock: () => void
}

export function UnlockGame({ unlocked, onUnlock }: Props) {
  const target = cfg.game.target
  const arenaRef = useRef<HTMLDivElement>(null)
  const nextId = useRef(0)
  const [phase, setPhase] = useState<'intro' | 'playing' | 'won'>(unlocked ? 'won' : 'intro')
  const [items, setItems] = useState<Floater[]>([])
  const [bursts, setBursts] = useState<Burst[]>([])
  const [caught, setCaught] = useState(unlocked ? target : 0)
  const caughtRef = useRef(caught)
  caughtRef.current = caught

  useEffect(() => {
    if (unlocked) {
      setPhase('won')
      setCaught(target)
    }
  }, [unlocked, target])

  const spawn = useCallback((delay = 0): Floater => {
    const h = arenaRef.current?.clientHeight ?? 420
    const size = 54 + Math.random() * 12
    return {
      id: nextId.current++,
      kind: randomKind(),
      x: 4 + Math.random() * 74,
      size,
      dur: 4.2 + Math.random() * 1.6,
      delay,
      sway: (Math.random() - 0.5) * 70,
      r0: (Math.random() - 0.5) * 30,
      rise: -(h + size + 24),
    }
  }, [])

  // Spawner loop
  useEffect(() => {
    if (phase !== 'playing') return
    const t = window.setInterval(() => {
      setItems((prev) => (prev.length >= MAX_ON_SCREEN ? prev : [...prev, spawn()]))
    }, 430)
    return () => window.clearInterval(t)
  }, [phase, spawn])

  const start = () => {
    setCaught(0)
    // Pre-fill a few items already partway up so there is something to tap instantly.
    setItems([spawn(-2.6), spawn(-1.7), spawn(-0.9), spawn(-0.2)])
    setPhase('playing')
  }

  const remove = (id: number) => setItems((prev) => prev.filter((f) => f.id !== id))

  const catchItem = (f: Floater, e: PointerEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (phase !== 'playing' || caughtRef.current >= target) return
    const rect = arenaRef.current?.getBoundingClientRect()
    const x = rect ? e.clientX - rect.left : 0
    const y = rect ? e.clientY - rect.top : 0
    remove(f.id)
    navigator.vibrate?.(10)

    const next = caughtRef.current + 1
    caughtRef.current = next
    setCaught(next)
    const bid = Date.now() + Math.random()
    setBursts((b) => [...b, { id: bid, x, y }])
    window.setTimeout(() => setBursts((b) => b.filter((p) => p.id !== bid)), 800)

    if (next >= target) {
      setPhase('won')
      window.setTimeout(() => setItems([]), 400)
      navigator.vibrate?.([20, 40, 30])
    }
  }

  return (
    <section id="unlock" className="scroll-mt-8 py-16">
      <SectionHeading title={cfg.game.title} note={fill(cfg.game.instructions)} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="overflow-hidden rounded-3xl border border-blush/15"
      >
        <div className="flex items-center gap-3 bg-ink-2 px-4 py-3">
          <PetalMeter value={caught} total={target} />
          <p className="font-serif text-xl leading-none text-cream">
            {caught}
            <span className="text-cream/35"> of {target}</span>
          </p>
        </div>

        <div
          ref={arenaRef}
          className="relative h-[26rem] touch-manipulation overflow-hidden bg-[linear-gradient(180deg,#170c10_0%,#2a1219_60%,#3a1722_100%)] select-none"
        >
          {items.map((f) => (
            <button
              key={f.id}
              aria-label="Catch"
              onPointerDown={(e) => catchItem(f, e)}
              onAnimationEnd={() => remove(f.id)}
              className="drift absolute top-full flex items-center justify-center"
              style={
                {
                  left: `${f.x}%`,
                  width: f.size,
                  height: f.size,
                  '--dur': `${f.dur}s`,
                  '--sway': `${f.sway}px`,
                  '--r0': `${f.r0}deg`,
                  '--rise': `${f.rise}px`,
                  animationDelay: `${f.delay}s`,
                } as CSSProperties
              }
            >
              <FloaterArt kind={f.kind} size={f.size} />
            </button>
          ))}

          {bursts.map((b) => (
            <BurstFx key={b.id} x={b.x} y={b.y} />
          ))}

          <AnimatePresence mode="wait">
            {phase === 'intro' && (
              <motion.div
                key="intro"
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <motion.button
                  whileTap={{ scale: 0.96 }}
                  onClick={start}
                  className="rounded-full bg-blush px-9 py-3.5 font-semibold text-ink"
                >
                  {cfg.game.startButton}
                </motion.button>
              </motion.div>
            )}
            {phase === 'won' && (
              <motion.div
                key="won"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute inset-0 flex flex-col items-center justify-center px-8 text-center"
              >
                <p className="font-serif text-[2rem] leading-tight text-cream">{fill(cfg.game.winTitle)}</p>
                {!unlocked && (
                  <motion.button
                    whileTap={{ scale: 0.96 }}
                    onClick={onUnlock}
                    className="mt-6 rounded-full bg-blush px-7 py-3.5 font-semibold text-ink"
                  >
                    Open the envelope
                  </motion.button>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      {!unlocked && (
        <div className="mt-4 text-center">
          <button onClick={onUnlock} className="text-xs text-cream/35 underline decoration-cream/20 underline-offset-4">
            {cfg.game.skipLabel}
          </button>
        </div>
      )}
    </section>
  )
}

function FloaterArt({ kind, size }: { kind: ItemKind; size: number }) {
  const s = size * 0.78
  switch (kind.type) {
    case 'flower':
      return <FlowerHead kind={kind.flower} size={s} />
    case 'drink':
      return <FavouriteDrink size={s * 0.85} />
    case 'heart':
      return <Heart className="text-rosy" fill="currentColor" style={{ width: s * 0.8, height: s * 0.8 }} />
    case 'date':
      return (
        <span
          className="flex items-center justify-center rounded-full border border-blush/60 font-serif font-bold text-blush"
          style={{ width: s * 0.85, height: s * 0.85, fontSize: s * 0.42 }}
        >
          {proposal.dayLabel}
        </span>
      )
  }
}

/** A flower with one petal per point: each catch fills one. */
function PetalMeter({ value, total }: { value: number; total: number }) {
  return (
    <svg viewBox="0 0 40 40" width={34} height={34} aria-hidden>
      {Array.from({ length: total }, (_, i) => (
        <motion.ellipse
          key={i}
          cx="20"
          cy="9"
          rx="2.6"
          ry="7"
          transform={`rotate(${(i * 360) / total} 20 20)`}
          initial={false}
          animate={{ fill: i < value ? '#F4A2B8' : 'rgba(250,243,240,0.06)' }}
          stroke="rgba(244,162,184,0.35)"
          strokeWidth=".6"
          transition={{ duration: 0.3 }}
        />
      ))}
      <circle cx="20" cy="20" r="4.6" fill={value >= total ? '#F6C453' : '#3b2a2e'} />
    </svg>
  )
}

function BurstFx({ x, y }: { x: number; y: number }) {
  return (
    <div className="pointer-events-none absolute" style={{ left: x, top: y }}>
      {Array.from({ length: 6 }, (_, i) => {
        const a = (i / 6) * Math.PI * 2
        return (
          <motion.span
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-blush"
            style={{ marginLeft: -3, marginTop: -3 }}
            initial={{ x: 0, y: 0, opacity: 1 }}
            animate={{ x: Math.cos(a) * 28, y: Math.sin(a) * 28, opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          />
        )
      })}
    </div>
  )
}
