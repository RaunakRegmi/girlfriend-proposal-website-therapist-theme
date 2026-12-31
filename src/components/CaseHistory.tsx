import { motion, useScroll, useSpring } from 'framer-motion'
import { Camera } from 'lucide-react'
import { useRef, useState } from 'react'
import { keepsakeConfig as cfg, type Milestone } from '../config/keepsakeConfig'
import { SectionHeading } from './SectionHeading'

export function CaseHistory() {
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 70%', 'end 60%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })

  return (
    <section id="case-history" className="scroll-mt-8 py-16">
      <SectionHeading title="Case History" />

      <ol ref={listRef} className="relative">
        <div className="absolute top-2 bottom-2 left-[5px] w-px bg-blush/10" />
        <motion.div style={{ scaleY: progress }} className="absolute top-2 bottom-2 left-[5px] w-px origin-top bg-blush/60" />

        {cfg.milestones.map((m, i) => (
          <TimelineEntry key={m.photo} milestone={m} index={i} />
        ))}
      </ol>

      {cfg.evidence.length > 0 && (
        <div className="mt-4 flex justify-center gap-3">
          {cfg.evidence.map((e, i) => (
            <motion.div
              key={e.photo}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 3 : -3 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, ease: 'easeOut', delay: i * 0.1 }}
              className="w-[46%] max-w-[11rem]"
            >
              <Polaroid src={e.photo} alt={e.photoAlt} caption={e.caption} />
            </motion.div>
          ))}
        </div>
      )}
    </section>
  )
}

function TimelineEntry({ milestone: m, index }: { milestone: Milestone; index: number }) {
  const tilt = index % 2 ? 2 : -2
  return (
    <li className="relative pb-14 pl-8 last:pb-6">
      <span className="absolute top-2.5 left-0 h-[11px] w-[11px] rounded-full border border-blush/50 bg-ink" />

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <p className="text-sm text-blush/80">
          {m.chapter}
          {m.date && <span className="text-cream/35"> · {m.date}</span>}
        </p>
        <h3 className="mt-1 font-serif text-[1.75rem] leading-[1.1] text-cream">{m.title}</h3>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0, rotate: tilt }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
          className="mx-auto mt-5 w-[85%] max-w-[17rem]"
        >
          <Polaroid src={m.photo} alt={m.photoAlt} caption={m.polaroidCaption} />
        </motion.div>

        <p className="mt-6 text-[0.95rem] leading-[1.7] text-cream/70">{m.story}</p>
      </motion.div>
    </li>
  )
}

export function Polaroid({ src, alt, caption }: { src: string; alt: string; caption: string }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const fileName = src.split('/').pop()

  return (
    <figure className={`relative rounded-[3px] bg-[#FBF6F2] p-2.5 shadow-[0_16px_32px_-16px_rgba(0,0,0,0.9)] ${caption ? 'pb-1' : 'pb-8'}`}>
      <div className="relative aspect-[4/5] overflow-hidden bg-[#2a2023]">
        {!failed ? (
          <img
            src={src}
            alt={alt}
            loading="lazy"
            decoding="async"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-3 text-center">
            <Camera className="h-6 w-6 text-cream/30" strokeWidth={1.5} />
            <p className="font-mono text-[0.65rem] leading-relaxed text-cream/40">
              public/photos/
              <br />
              {fileName}
            </p>
          </div>
        )}
      </div>
      {caption && <figcaption className="py-2 text-center font-hand text-[1.25rem] leading-tight text-cocoa">{caption}</figcaption>}
    </figure>
  )
}
