import { motion } from 'framer-motion'

export function SectionHeading({ title, note }: { title: string; note?: string }) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="mb-8"
    >
      <h2 className="font-serif text-[2.25rem] leading-[1.05] font-medium text-cream">{title}</h2>
      {note && <p className="mt-3 max-w-[34ch] text-[0.95rem] leading-relaxed text-cream/60">{note}</p>}
    </motion.header>
  )
}
