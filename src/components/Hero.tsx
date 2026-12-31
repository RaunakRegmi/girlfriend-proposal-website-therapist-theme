import { motion, type Variants } from 'framer-motion'
import { fill, keepsakeConfig as cfg, proposal } from '../config/keepsakeConfig'
import { calendarDiff, formatShort } from '../lib/dates'

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}
const item: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export function Hero() {
  const gap = calendarDiff(cfg.herBirthday, cfg.hisBirthday)

  return (
    <motion.section
      id="intake"
      variants={container}
      initial="hidden"
      animate="show"
      className="flex min-h-[100dvh] flex-col justify-center pt-16 pb-14"
    >
      <motion.h1 variants={item} className="font-serif text-[3.2rem] leading-[0.95] font-medium text-cream">
        Dr. <span className="text-blush italic">{cfg.herName}</span>
      </motion.h1>
      <motion.p variants={item} className="mt-3 font-serif text-[1.4rem] leading-snug text-cream/70 italic">
        {cfg.intake.title}
      </motion.p>

      {/* intake form */}
      <motion.div variants={item} className="mt-10 rounded-2xl border border-blush/15 bg-ink-2 px-5 py-4">
        <p className="font-mono text-[0.7rem] text-cream/35">{cfg.fileNumber}</p>
        <dl className="mt-2 divide-y divide-blush/10">
          {cfg.intake.fields.map((f) => (
            <div key={f.label} className="flex items-baseline justify-between gap-4 py-2.5">
              <dt className="shrink-0 text-xs text-cream/45">{f.label}</dt>
              <dd className="text-right font-serif text-[1.05rem] text-cream">{fill(f.value)}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      {/* stats */}
      <motion.dl variants={item} className="mt-5 grid grid-cols-3 divide-x divide-blush/10 text-center">
        <Stat label="Born" value={formatShort(cfg.herBirthday)} />
        <Stat label="Older by" value={`${gap.years}y ${gap.months}m ${gap.days}d`} />
        <div className="px-2 py-1">
          <dt className="text-[0.7rem] text-cream/40">Lucky number</dt>
          <dd className="animate-glow-pulse mt-1 font-serif text-[1.5rem] leading-none font-semibold text-blush">{proposal.dayLabel}</dd>
        </div>
      </motion.dl>
    </motion.section>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="px-2 py-1">
      <dt className="text-[0.7rem] text-cream/40">{label}</dt>
      <dd className="mt-1.5 font-serif text-[1.05rem] leading-tight text-cream">{value}</dd>
    </div>
  )
}
