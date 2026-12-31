import { motion } from 'framer-motion'
import { fill, keepsakeConfig as cfg } from '../config/keepsakeConfig'

export function EntryGate({ onOpen }: { onOpen: () => void }) {
  return (
    <motion.div
      key="gate"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed inset-0 z-50 flex items-center justify-center px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
        className="w-full max-w-sm text-center"
      >
        <p className="font-mono text-[0.7rem] text-blush/70">{cfg.fileNumber}</p>
        <h1 className="mt-4 font-serif text-[2.3rem] leading-[1.1] font-medium text-cream">{fill(cfg.gate.heading)}</h1>
        <p className="mt-4 text-[0.95rem] leading-relaxed text-cream/60">{fill(cfg.gate.body)}</p>

        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={onOpen}
          className="mt-10 w-full rounded-full bg-blush px-6 py-4 font-semibold text-ink"
        >
          {cfg.gate.button}
        </motion.button>
        <p className="mt-4 text-xs text-cream/35">{cfg.gate.footnote}</p>
      </motion.div>
    </motion.div>
  )
}
