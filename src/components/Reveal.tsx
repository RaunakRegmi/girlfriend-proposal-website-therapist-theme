import confetti from 'canvas-confetti'
import { AnimatePresence, motion, useInView } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { fill, keepsakeConfig as cfg, proposal } from '../config/keepsakeConfig'
import { isToday, parseLocalDate } from '../lib/dates'
import { Certificate } from './Certificate'
import { WaxSeal } from './illustrations'
import { SectionHeading } from './SectionHeading'

interface Props {
  acceptedAt: string | null
  onAccept: () => void
}

export function Reveal({ acceptedAt, onAccept }: Props) {
  const returning = acceptedAt !== null
  const [opened, setOpened] = useState(returning)
  const [showLetter, setShowLetter] = useState(returning)

  const open = () => {
    if (opened) return
    setOpened(true)
    navigator.vibrate?.(15)
    window.setTimeout(() => setShowLetter(true), 1500)
  }

  return (
    <section id="reveal" className="scroll-mt-6 py-16">
      <SectionHeading title="One last page" />

      <Envelope opened={opened} onOpen={open} />

      <AnimatePresence>
        {showLetter && (
          <motion.div
            key="rest"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ type: 'spring', stiffness: 60, damping: 16 }}
          >
            <Letter />
            <DateReveal />
            <Question acceptedAt={acceptedAt} onAccept={onAccept} />
            {acceptedAt && <Certificate acceptedAt={acceptedAt} />}
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

/* ─── Envelope ─────────────────────────────────────────────────────────────── */

function Envelope({ opened, onOpen }: { opened: boolean; onOpen: () => void }) {
  return (
    <motion.div
      initial={false}
      // make room above for the flap when it flips open (padding % is relative to width)
      animate={{ paddingTop: opened ? '42%' : '2%' }}
      transition={{ type: 'spring', stiffness: 70, damping: 16 }}
      className="mx-auto flex w-full max-w-[21rem] flex-col items-center"
    >
      <motion.button
        onClick={onOpen}
        aria-label="Break the seal"
        whileTap={opened ? undefined : { scale: 0.97 }}
        className="relative aspect-[4/3] w-full max-w-[21rem] [perspective:1000px]"
      >
        {/* back of envelope */}
        <div className="absolute inset-0 rounded-xl bg-[#E9CFC4] shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]" />

        {/* the letter peeking out */}
        <motion.div
          initial={false}
          animate={opened ? { y: '-38%' } : { y: '0%' }}
          transition={{ type: 'spring', stiffness: 60, damping: 14, delay: opened ? 0.75 : 0 }}
          className="paper absolute inset-x-[7%] top-[6%] bottom-[8%] z-[1] rounded-md px-5 pt-4 shadow-md"
        >
          <p className="font-hand text-2xl text-wine">For Dr. {cfg.herName}</p>
          <div className="mt-2 space-y-2">
            <div className="h-1.5 w-11/12 rounded bg-cocoa/10" />
            <div className="h-1.5 w-4/5 rounded bg-cocoa/10" />
            <div className="h-1.5 w-2/3 rounded bg-cocoa/10" />
          </div>
        </motion.div>

        {/* front pocket */}
        <svg viewBox="0 0 400 300" preserveAspectRatio="none" className="absolute inset-0 z-[2] h-full w-full" aria-hidden>
          <path d="M0 300V40l200 150L400 40v260z" fill="#F1DDD3" />
          <path d="M0 300l170-140M400 300L230 160" stroke="#D9B5A8" strokeWidth="2" />
          <path d="M0 40l200 150L400 40" fill="none" stroke="#E2C2B6" strokeWidth="1.5" />
        </svg>

        {/* flap */}
        <motion.div
          initial={false}
          animate={opened ? { rotateX: 180, zIndex: 0 } : { rotateX: 0, zIndex: 3 }}
          transition={{
            rotateX: { duration: 0.7, ease: [0.4, 0, 0.2, 1], delay: opened ? 0.2 : 0 },
            zIndex: { delay: opened ? 0.55 : 0 },
          }}
          style={{ transformOrigin: 'top center', clipPath: 'polygon(0 0, 100% 0, 50% 100%)' }}
          className="absolute inset-x-0 top-0 h-[58%] bg-linear-to-b from-[#E4BFB2] to-[#DDB2A4]"
        />

        {/* wax seal */}
        <AnimatePresence>
          {!opened && (
            <motion.div
              key="seal"
              exit={{ scale: 1.4, opacity: 0, rotate: 25 }}
              transition={{ duration: 0.35 }}
              className="absolute top-[58%] left-1/2 z-[4] -translate-x-1/2 -translate-y-1/2"
            >
              <WaxSeal size={74} label={proposal.dayLabel} />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {!opened && (
          <motion.p key="hint" exit={{ opacity: 0 }} className="mt-5 text-sm text-cream/45">
            Tap the seal
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

/* ─── Letter ───────────────────────────────────────────────────────────────── */

function Letter() {
  const { letter } = cfg
  return (
    <motion.article
      initial={{ opacity: 0, y: 30, rotate: -1 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={{ type: 'spring', stiffness: 60, damping: 15 }}
      className="paper relative mt-8 rounded-lg px-6 pt-8 pb-10 text-cocoa shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]"
    >

      <p className="font-hand text-[2rem] leading-none text-wine">{fill(letter.salutation)}</p>
      <div className="mt-5 space-y-4">
        {letter.paragraphs.map((p, i) => {
          const placeholder = p.startsWith('[PLACEHOLDER')
          return (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-30px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
              className={`font-serif text-[1.18rem] leading-[1.6] ${placeholder ? 'rounded-md border border-dashed border-wine/40 bg-wine/5 p-3 text-cocoa/70' : ''}`}
            >
              {placeholder && (
                <span className="mb-1 block font-mono text-[0.6rem] tracking-wider text-wine uppercase">
                  placeholder: edit letter.paragraphs in keepsakeConfig.ts
                </span>
              )}
              {fill(p)}
            </motion.p>
          )
        })}
      </div>
      <div className="mt-8 text-right">
        <p className="font-serif text-lg text-cocoa/70 italic">{fill(letter.signoff)}</p>
        <p className="mt-1 font-hand text-[2.2rem] leading-none text-wine">{fill(letter.signature)}</p>
      </div>
    </motion.article>
  )
}

/* ─── The date ─────────────────────────────────────────────────────────────── */

function DateReveal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-120px' })
  const [cursor, setCursor] = useState<number | null>(null)
  const [landed, setLanded] = useState(false)

  const lucky = proposal.day
  const date = parseLocalDate(proposal.iso)
  const year = date.getFullYear()
  const month = date.getMonth()
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const lo = cfg.luckyRange[0]
  const hi = Math.min(cfg.luckyRange[1], daysInMonth)
  const leading = new Date(year, month, 1).getDay()
  const today = proposal.isSet && isToday(proposal.iso)

  // A little "picker" hops around the calendar, then lands on her number.
  useEffect(() => {
    if (!inView) return
    const hops: number[] = []
    for (let i = 0; i < 11; i++) {
      let n: number
      do n = lo + Math.floor(Math.random() * (hi - lo + 1))
      while (n === lucky || n === hops[hops.length - 1])
      hops.push(n)
    }
    hops.push(lucky)
    let i = 0
    let t: number
    const step = () => {
      setCursor(hops[i])
      if (i === hops.length - 1) {
        t = window.setTimeout(() => setLanded(true), 250)
        return
      }
      i++
      t = window.setTimeout(step, 90 + i * i * 4)
    }
    t = window.setTimeout(step, 500)
    return () => window.clearTimeout(t)
  }, [inView, lo, hi, lucky])

  return (
    <div ref={ref} className="glass mt-12 rounded-3xl px-5 pt-8 pb-8 text-center">
      <p className="mx-auto max-w-[26ch] font-serif text-[1.45rem] leading-snug text-cream italic">{fill(cfg.dateReveal.setup)}</p>

      {/* calendar */}
      <div className="mx-auto mt-6 max-w-[19rem] rounded-2xl border border-blush/15 bg-ink/50 p-3.5">
        <p className="mb-2 px-1 text-left font-serif text-lg text-cream">{proposal.month}</p>
        <div className="grid grid-cols-7 gap-1 text-[0.6rem] text-cream/35">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <span key={i} className="py-1">
              {d}
            </span>
          ))}
          {Array.from({ length: leading }, (_, i) => (
            <span key={`b${i}`} />
          ))}
          {Array.from({ length: daysInMonth }, (_, i) => {
            const n = i + 1
            const inRange = n >= lo && n <= hi
            const active = cursor === n
            const isLucky = n === lucky && landed
            return (
              <span key={n} className="relative flex aspect-square items-center justify-center">
                {(active || isLucky) && (
                  <motion.span
                    layoutId="picker"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                    className={`absolute inset-0 rounded-full ${isLucky ? 'bg-blush' : 'border border-blush/60'}`}
                  />
                )}
                <span
                  className={`relative text-[0.8rem] ${isLucky ? 'font-bold text-ink' : inRange ? 'text-cream/80' : 'text-cream/20'}`}
                >
                  {isLucky ? proposal.dayLabel : n}
                </span>
              </span>
            )
          })}
        </div>
      </div>

      <AnimatePresence>
        {landed && (
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ type: 'spring', stiffness: 80, damping: 16, delay: 0.2 }}>
            <p className="mt-6 font-hand text-[2rem] leading-none text-blush">{fill(cfg.dateReveal.answer)}</p>
            <p className="mx-auto mt-3 max-w-[30ch] text-[0.95rem] leading-relaxed text-cream/65">{fill(cfg.dateReveal.explanation)}</p>
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 120, damping: 12, delay: 0.9 }}
              className="mt-6"
            >
              <p className="font-serif text-[2.4rem] leading-none font-medium text-cream">{proposal.long}</p>
              {today && <p className="mt-2 inline-block rounded-full bg-blush/15 px-3 py-1 text-xs text-blush">that’s today.</p>}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* ─── The question ─────────────────────────────────────────────────────────── */

function fireConfetti() {
  const colors = ['#F4A2B8', '#E87A90', '#FAF3F0', '#FBD3DE', '#F6C453']
  let shapes: confetti.Shape[] = ['circle', 'square']
  try {
    shapes = [
      confetti.shapeFromText({ text: '🌸', scalar: 2 }),
      confetti.shapeFromText({ text: '💗', scalar: 2 }),
      'circle',
    ]
  } catch {
    /* older browsers: plain confetti is fine */
  }
  const base = { colors, shapes, disableForReducedMotion: true, zIndex: 60 }
  confetti({ ...base, particleCount: 120, spread: 90, startVelocity: 45, origin: { y: 0.7 }, scalar: 1.4 })
  const end = Date.now() + 2200
  const frame = () => {
    confetti({ ...base, particleCount: 3, angle: 60, spread: 60, origin: { x: 0, y: 0.75 }, scalar: 1.3 })
    confetti({ ...base, particleCount: 3, angle: 120, spread: 60, origin: { x: 1, y: 0.75 }, scalar: 1.3 })
    if (Date.now() < end) requestAnimationFrame(frame)
  }
  requestAnimationFrame(frame)
}

function Question({ acceptedAt, onAccept }: { acceptedAt: string | null; onAccept: () => void }) {
  const q = cfg.question
  const boxRef = useRef<HTMLDivElement>(null)
  const yesRef = useRef<HTMLButtonElement>(null)
  const maybeRef = useRef<HTMLButtonElement>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })
  const [dodges, setDodges] = useState(0)
  const [excuse, setExcuse] = useState<string | null>(null)
  const lastDodge = useRef(0)
  const armed = useRef(false)
  const canHover = typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const surrendered = dodges >= q.dodgesBeforeSurrender

  const accept = () => {
    fireConfetti()
    navigator.vibrate?.([30, 60, 30])
    onAccept()
  }

  const dodge = () => {
    const box = boxRef.current
    const btn = maybeRef.current
    const yes = yesRef.current
    if (!box || !btn || !yes) return
    // one tap can fire several pointer events; count it once
    const now = performance.now()
    if (now - lastDodge.current < 300) return
    lastDodge.current = now
    const bw = btn.offsetWidth
    const bh = btn.offsetHeight
    // the button's untransformed home position inside the box
    const homeX = btn.offsetLeft
    const homeY = btn.offsetTop
    const yesBox = { l: yes.offsetLeft - 8, t: yes.offsetTop - 8, r: yes.offsetLeft + yes.offsetWidth + 8, b: yes.offsetTop + yes.offsetHeight + 8 }

    let best = { x: 0, y: 0 }
    for (let i = 0; i < 24; i++) {
      const nx = Math.random() * (box.clientWidth - bw)
      const ny = Math.random() * (box.clientHeight - bh)
      const overlapsYes = nx < yesBox.r && nx + bw > yesBox.l && ny < yesBox.b && ny + bh > yesBox.t
      const farEnough = Math.hypot(nx - (homeX + offset.x), ny - (homeY + offset.y)) > 70
      best = { x: nx - homeX, y: ny - homeY }
      if (!overlapsYes && farEnough) break
    }
    setOffset(best)
    setExcuse(q.excuses[dodges % q.excuses.length])
    setDodges((d) => d + 1)
    navigator.vibrate?.(6)
  }

  return (
    <div className="glass relative mt-12 overflow-hidden rounded-3xl px-5 pt-9 pb-6 text-center">
      <h3 className="relative font-serif text-[2.35rem] leading-[1.08] font-medium text-cream">{fill(q.text)}</h3>

      <AnimatePresence mode="wait">
        {acceptedAt ? (
          <motion.div
            key="accepted"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 14 }}
            className="relative mt-7 pb-2"
          >
            <p className="font-serif text-[1.6rem] leading-none text-blush italic">{q.acceptedTitle}</p>
          </motion.div>
        ) : (
          <motion.div key="ask" exit={{ opacity: 0 }} className="relative">
            <div className="flex h-16 items-center justify-center pt-2">
              <AnimatePresence mode="wait">
                {excuse && (
                  <motion.p
                    key={excuse}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    className="font-hand text-[1.2rem] leading-tight text-blush/90"
                  >
                    {excuse}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
            <div ref={boxRef} className="relative mt-2 flex h-56 flex-col items-center pt-4">
              <motion.button
                ref={yesRef}
                onClick={accept}
                whileTap={{ scale: 0.94 }}
                className="rounded-full bg-blush px-12 py-4 text-lg font-semibold text-ink"
              >
                {q.yes}
              </motion.button>
              <motion.button
                ref={maybeRef}
                onPointerDown={(e) => {
                  if (surrendered) {
                    armed.current = true
                    return
                  }
                  e.preventDefault()
                  dodge()
                }}
                onPointerEnter={(e) => {
                  if (e.pointerType === 'mouse' && canHover && !surrendered) dodge()
                }}
                onClick={() => {
                  // only accept if the tap *started* on the surrendered button
                  if (armed.current) accept()
                }}
                animate={{ x: offset.x, y: offset.y }}
                transition={{ type: 'spring', stiffness: 380, damping: 22 }}
                className={`mt-6 rounded-full px-6 py-3 text-sm ${
                  surrendered ? 'bg-blush font-semibold text-ink' : 'border border-cream/15 bg-cream/5 text-cream/70'
                }`}
              >
                {surrendered ? q.surrender : q.maybe}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
