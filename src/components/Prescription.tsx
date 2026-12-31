import { motion } from 'framer-motion'
import { Pause, Play } from 'lucide-react'
import { useCallback, useRef, useState } from 'react'
import { useAudio } from '../audio/AudioProvider'
import { keepsakeConfig as cfg, type FlowerKind } from '../config/keepsakeConfig'
import { FavouriteDrink, FavouriteFood, FlowerHead } from './illustrations'
import { Vinyl } from './MusicPlayer'
import { SectionHeading } from './SectionHeading'

export function Prescription() {
  return (
    <section id="prescription" className="scroll-mt-8 py-16">
      <SectionHeading title="The Doctor’s Prescription" />
      <div className="grid grid-cols-2 gap-3">
        <BouquetBuilder />
        <ComfortCard id="drink" />
        <ComfortCard id="food" />
        <SoundtrackCard />
      </div>
    </section>
  )
}

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.6, ease: 'easeOut' as const },
}

/* ─── Bouquet builder ──────────────────────────────────────────────────────── */

interface Bloom {
  id: number
  kind: FlowerKind
  angle: number
  length: number
  size: number
}

const MAX_BLOOMS = 15

function BouquetBuilder() {
  const kinds = cfg.prescription.flowers
  const nextId = useRef(0)
  const order = useRef<FlowerKind[]>([])

  const makeBloom = useCallback(
    (existing: Bloom[]): Bloom => {
      if (order.current.length === 0) order.current = [...kinds].sort(() => Math.random() - 0.5)
      const kind = order.current.pop()!
      // Lean new stems toward the emptier side of the bouquet.
      const avg = existing.length ? existing.reduce((s, b) => s + b.angle, 0) / existing.length : 0
      const bias = avg > 0 ? -1 : 1
      const angle = bias * Math.random() * 36 + (Math.random() - 0.5) * 12
      return {
        id: nextId.current++,
        kind,
        angle: Math.max(-40, Math.min(40, angle)),
        length: 92 + Math.random() * 70,
        size: kind === 'lavender' ? 40 : 34 + Math.random() * 12,
      }
    },
    [kinds],
  )

  const [blooms, setBlooms] = useState<Bloom[]>(() => {
    const seed: Bloom[] = []
    for (let i = 0; i < 3; i++) seed.push(makeBloom(seed))
    return seed
  })
  const full = blooms.length >= MAX_BLOOMS

  const add = () => {
    if (full) {
      setBlooms([])
      return
    }
    setBlooms((prev) => [...prev, makeBloom(prev)])
    navigator.vibrate?.(8)
  }

  return (
    <motion.div {...reveal} className="glass col-span-2 overflow-hidden rounded-3xl">
      <div className="px-5 pt-5">
        <h3 className="font-serif text-[1.5rem] leading-tight text-cream">Every flower is your favourite</h3>
        <p className="mt-1 text-xs text-cream/40">{full ? 'Tap to start over' : 'Tap to add one'}</p>
      </div>

      <button onClick={add} aria-label="Add a flower to the bouquet" className="relative block h-[17rem] w-full touch-manipulation select-none">
        {blooms.map((b) => (
          <motion.div
            key={b.id}
            className="absolute bottom-[64px] left-1/2 w-0.5"
            style={{ height: b.length, marginLeft: -1, originX: 0.5, originY: 1, rotate: b.angle }}
          >
            <motion.div
              initial={{ scaleY: 0 }}
              animate={{ scaleY: 1 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="absolute inset-0 origin-bottom rounded-full bg-[#6B8F5A]"
            />
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1, rotate: -b.angle }}
              transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.3 }}
              className="absolute"
              style={{ top: -b.size / 2, left: 1 - b.size / 2, width: b.size, height: b.size }}
            >
              <FlowerHead kind={b.kind} size={b.size} />
            </motion.div>
          </motion.div>
        ))}

        {/* wrapping paper */}
        <svg viewBox="0 0 140 96" className="absolute bottom-0 left-1/2 w-[8.75rem] -translate-x-1/2" aria-hidden>
          <path d="M8 6l62 88L132 6c-20 10-42 14-62 14S28 16 8 6z" fill="#F4A2B8" />
          <path d="M8 6l62 88L52 18C36 16 20 12 8 6z" fill="#E87A90" opacity=".55" />
          <path d="M52 58c8-6 28-6 36 0M54 58c-8-8-20-6-18 2 2 6 12 2 18-2zM86 58c8-8 20-6 18 2-2 6-12 2-18-2z" fill="#B8475F" />
          <path d="M66 60l-6 16M74 60l6 16" stroke="#B8475F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </button>
    </motion.div>
  )
}

/* ─── Comfort food: flip cards ─────────────────────────────────────────────── */

function ComfortCard({ id }: { id: 'drink' | 'food' }) {
  const item = cfg.prescription.comfort.find((c) => c.id === id)!
  const [flipped, setFlipped] = useState(false)

  return (
    <motion.div {...reveal} className="col-span-1 [perspective:900px]">
      <motion.button
        onClick={() => setFlipped((f) => !f)}
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        className="relative block h-[15rem] w-full text-left [transform-style:preserve-3d]"
        aria-label={`${item.name}: tap to ${flipped ? 'see the front' : 'read the dosage'}`}
      >
        {/* front */}
        <div className="glass absolute inset-0 flex flex-col items-center rounded-3xl p-4 [backface-visibility:hidden]">
          <div className="flex h-32 items-end justify-center">
            {id === 'drink' ? <FavouriteDrink size={78} /> : <FavouriteFood size={118} />}
          </div>
          <h3 className="mt-4 text-center font-serif text-[1.3rem] leading-tight text-cream">{item.name}</h3>
          <p className="mt-auto text-[0.68rem] text-cream/35">tap</p>
        </div>
        {/* back */}
        <div className="paper absolute inset-0 flex flex-col rounded-3xl p-4 text-cocoa [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <span className="font-serif text-3xl font-semibold text-wine italic">℞</span>
          <p className="mt-2 font-serif text-[1.02rem] leading-snug">{item.dosage}</p>
          <p className="mt-auto text-[0.75rem] leading-snug text-cocoa/60">Side effects: {item.sideEffects.toLowerCase()}</p>
        </div>
      </motion.button>
    </motion.div>
  )
}

/* ─── Soundtrack ───────────────────────────────────────────────────────────── */

function SoundtrackCard() {
  const { status, toggle } = useAudio()
  const playing = status === 'playing'
  const missing = status === 'missing'

  return (
    <motion.div {...reveal} className="glass col-span-2 flex items-center gap-4 rounded-3xl p-4">
      <Vinyl spinning={playing} size={56} />
      <div className="min-w-0 flex-1">
        <h3 className="font-serif text-[1.3rem] leading-tight text-cream">{cfg.music.title}</h3>
        <p className="text-xs text-cream/50">{missing ? 'Add the mp3 to /public/music' : cfg.music.artist}</p>
      </div>
      <button
        onClick={toggle}
        disabled={missing}
        aria-label={playing ? 'Pause song' : 'Play song'}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blush text-ink disabled:bg-cream/10 disabled:text-cream/30"
      >
        {playing ? <Pause className="h-4 w-4" fill="currentColor" /> : <Play className="ml-0.5 h-4 w-4" fill="currentColor" />}
      </button>
    </motion.div>
  )
}
