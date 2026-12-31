import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { fill, keepsakeConfig as cfg } from '../config/keepsakeConfig'
import { SectionHeading } from './SectionHeading'

/**
 * The patient's own notes about his therapist. Notes open one at a time, in
 * order: she taps to read the next one, so each line gets its own moment.
 */
export function Notes() {
  const { title, items } = cfg.notes
  const [shown, setShown] = useState(0)
  if (items.length === 0) return null

  const next = () => {
    setShown((n) => Math.min(items.length, n + 1))
    navigator.vibrate?.(8)
  }

  return (
    <section id="notes" className="scroll-mt-8 py-16">
      <SectionHeading title={title} />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="paper rounded-lg px-6 py-3 text-cocoa shadow-[0_30px_60px_-25px_rgba(0,0,0,0.9)]"
      >
        <ol>
          <AnimatePresence initial={false}>
            {items.slice(0, shown).map((note, i) => {
              const placeholder = note.startsWith('[PLACEHOLDER')
              return (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  transition={{ height: { duration: 0.45, ease: 'easeOut' }, opacity: { duration: 0.9, delay: 0.2 } }}
                  className="overflow-hidden border-b border-cocoa/10"
                >
                  <div className="flex gap-4 py-5">
                    <span className="w-5 shrink-0 pt-0.5 font-serif text-lg text-wine italic">{i + 1}.</span>
                    <p
                      className={`font-serif text-[1.15rem] leading-[1.55] ${
                        placeholder ? 'w-full rounded-md border border-dashed border-wine/40 bg-wine/5 px-2.5 py-1.5 text-cocoa/60' : ''
                      }`}
                    >
                      {fill(note)}
                    </p>
                  </div>
                </motion.li>
              )
            })}
          </AnimatePresence>
        </ol>

        {shown < items.length ? (
          <button onClick={next} className="flex w-full items-center gap-4 py-5 text-left">
            <span className="w-5 shrink-0 font-serif text-lg text-wine/50 italic">{shown + 1}.</span>
            <span className="text-sm text-cocoa/50">{shown === 0 ? 'Tap to read the first note' : 'Tap for the next one'}</span>
          </button>
        ) : (
          <div className="h-2" />
        )}
      </motion.div>
    </section>
  )
}
