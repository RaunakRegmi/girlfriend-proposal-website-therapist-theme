import { motion, useScroll, useTransform } from 'framer-motion'

/** Fixed background: warm charcoal, with a rose glow that slowly grows as she scrolls. */
export function Ambient() {
  const { scrollYProgress } = useScroll()
  const warmth = useTransform(scrollYProgress, [0, 1], [0.15, 0.7])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink">
      <motion.div
        style={{ opacity: warmth }}
        className="absolute -bottom-48 left-1/2 h-[34rem] w-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(232_122_144/0.22),transparent_65%)]"
      />
      <div className="grain absolute inset-0" />
    </div>
  )
}
