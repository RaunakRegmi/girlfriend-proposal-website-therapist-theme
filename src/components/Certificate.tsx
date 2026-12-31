import { AnimatePresence, motion } from 'framer-motion'
import { Download, Loader2, Share2, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { fill, keepsakeConfig as cfg, proposal } from '../config/keepsakeConfig'
import { formatShort } from '../lib/dates'
import { WaxSeal } from './illustrations'

/**
 * The permanent keepsake. Styled with inline colours and no backdrop-filter so
 * it renders identically when captured to an image.
 */
export function Certificate({ acceptedAt }: { acceptedAt: string }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef<HTMLDivElement>(null)
  const [busy, setBusy] = useState(false)
  const [image, setImage] = useState<{ url: string; blob: Blob } | null>(null)
  const [error, setError] = useState<string | null>(null)

  const filed = new Date(acceptedAt)

  // Bring the certificate into view right after she says yes.
  useEffect(() => {
    const fresh = Date.now() - filed.getTime() < 10_000
    if (!fresh) return
    const t = window.setTimeout(() => sectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 1400)
    return () => window.clearTimeout(t)
  }, [])

  const save = async () => {
    if (!cardRef.current || busy) return
    setBusy(true)
    setError(null)
    try {
      await document.fonts?.ready
      const { default: html2canvas } = await import('html2canvas-pro')
      const canvas = await html2canvas(cardRef.current, {
        scale: Math.min(3, Math.max(2, window.devicePixelRatio || 2)),
        backgroundColor: '#0D0A0B',
        useCORS: true,
        logging: false,
      })
      const blob = await new Promise<Blob | null>((res) => canvas.toBlob(res, 'image/png'))
      if (!blob) throw new Error('empty image')
      setImage({ url: URL.createObjectURL(blob), blob })
    } catch (e) {
      console.error(e)
      setError('Couldn’t create the image here. A screenshot works just as well!')
    } finally {
      setBusy(false)
    }
  }

  const file = image ? new File([image.blob], cfg.certificate.fileName, { type: 'image/png' }) : null
  const canShare = !!file && typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })

  const share = async () => {
    if (!file) return
    try {
      await navigator.share({ files: [file], title: cfg.certificate.heading })
    } catch {
      /* user cancelled */
    }
  }

  const closePreview = () => {
    if (image) URL.revokeObjectURL(image.url)
    setImage(null)
  }

  const milestones = [
    { k: 'Her birthday', v: formatShort(cfg.herBirthday) },
    ...cfg.milestones.map((m) => ({ k: m.chapter.split('·')[0].trim(), v: m.title })),
    { k: 'Her lucky number', v: proposal.dayLabel },
    { k: 'The question', v: proposal.short },
  ]

  return (
    <div ref={sectionRef} className="scroll-mt-6 pt-14">

      <motion.div
        initial={{ opacity: 0, y: 40, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ type: 'spring', stiffness: 60, damping: 14 }}
      >
        {/* ── capture area ── */}
        <div ref={cardRef} style={{ padding: 10, background: '#0D0A0B', borderRadius: 26 }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 18,
              padding: '26px 22px 24px',
              color: '#3B2A2E',
              background: 'linear-gradient(180deg, #FBF4EE 0%, #F4E5DC 100%)',
              border: '1px solid #E8C5BC',
              boxShadow: 'inset 0 0 0 5px #FBF4EE, inset 0 0 0 6px #EBC0C7',
              overflow: 'hidden',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
              <span style={{ fontFamily: 'ui-monospace, Menlo, monospace', fontSize: 10, letterSpacing: 1, color: '#9B6B74' }}>
                FILE {cfg.fileNumber}
              </span>
            </div>

            <h3
              style={{
                position: 'relative',
                marginTop: 16,
                fontFamily: 'Cormorant Garamond, Georgia, serif',
                fontSize: 30,
                lineHeight: 1.05,
                fontWeight: 600,
                color: '#3B2A2E',
                textAlign: 'center',
              }}
            >
              {cfg.certificate.heading}
            </h3>
            <p
              style={{
                position: 'relative',
                marginTop: 12,
                fontFamily: 'Cormorant Garamond, Georgia, serif',
                fontStyle: 'italic',
                fontSize: 17,
                lineHeight: 1.45,
                textAlign: 'center',
                color: '#5A4247',
              }}
            >
              {fill(cfg.certificate.body)}
            </p>

            {/* date + seal */}
            <div style={{ position: 'relative', marginTop: 18, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14 }}>
              <WaxSeal size={64} label={proposal.dayLabel} />
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 34, lineHeight: 1, fontWeight: 600, color: '#B8475F' }}>
                  {proposal.dotted}
                </p>
                <p style={{ marginTop: 4, fontSize: 11, letterSpacing: 1.5, textTransform: 'uppercase', color: '#9B6B74' }}>
                  {proposal.long}
                </p>
              </div>
            </div>

            {/* milestones */}
            <div style={{ position: 'relative', marginTop: 20, borderTop: '1px dashed #E0B9B4', paddingTop: 12 }}>
              {milestones.map((m) => (
                <div
                  key={m.k}
                  style={{ display: 'flex', justifyContent: 'space-between', gap: 12, padding: '4px 0', fontSize: 12, lineHeight: 1.35 }}
                >
                  <span style={{ color: '#9B6B74', flexShrink: 0 }}>{m.k}</span>
                  <span style={{ fontFamily: 'Cormorant Garamond, Georgia, serif', fontSize: 15, fontWeight: 600, textAlign: 'right', color: '#3B2A2E' }}>
                    {m.v}
                  </span>
                </div>
              ))}
            </div>

            {/* stamp */}
            <div style={{ position: 'relative', marginTop: 18, display: 'flex', justifyContent: 'center' }}>
              <div
                style={{
                  transform: 'rotate(-6deg)',
                  border: '3px double #C2546D',
                  borderRadius: 8,
                  padding: '5px 12px',
                  color: '#C2546D',
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: 2.2,
                  textTransform: 'uppercase',
                }}
              >
                {cfg.certificate.status}
              </div>
            </div>

            {/* signatures */}
            <div style={{ position: 'relative', marginTop: 22, display: 'flex', gap: 16 }}>
              {[
                { name: `Dr. ${cfg.herName}`, role: cfg.certificate.herRole },
                { name: cfg.hisName, role: cfg.certificate.hisRole },
              ].map((s) => (
                <div key={s.role} style={{ flex: 1, textAlign: 'center' }}>
                  <p style={{ fontFamily: 'Caveat, cursive', fontSize: 26, lineHeight: 1, color: '#B8475F' }}>{s.name}</p>
                  <div style={{ marginTop: 4, height: 1, background: '#D9AFA9' }} />
                  <p style={{ marginTop: 5, fontSize: 9, letterSpacing: 1.5, textTransform: 'uppercase', color: '#9B6B74' }}>{s.role}</p>
                </div>
              ))}
            </div>

            <p style={{ position: 'relative', marginTop: 16, textAlign: 'center', fontSize: 9.5, color: '#A98088' }}>
              Answer recorded {filed.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })} at{' '}
              {filed.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })} · valid forever
            </p>
          </div>
        </div>
      </motion.div>

      <div className="mt-5 flex flex-col items-center gap-2">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={save}
          disabled={busy}
          className="flex items-center gap-2 rounded-full bg-blush px-7 py-3.5 font-semibold text-ink disabled:opacity-70"
        >
          {busy ? <Loader2 className="h-5 w-5 animate-spin" /> : <Download className="h-5 w-5" />}
          {busy ? 'Preparing…' : 'Save as image'}
        </motion.button>
        {error && <p className="max-w-[30ch] text-center text-xs text-blush/80">{error}</p>}
      </div>

      <AnimatePresence>
        {image && (
          <motion.div
            key="preview"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex flex-col items-center justify-center bg-ink/90 px-5 py-8 backdrop-blur-md"
            onClick={closePreview}
          >
            <button aria-label="Close" onClick={closePreview} className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4 rounded-full bg-cream/10 p-2.5 text-cream">
              <X className="h-5 w-5" />
            </button>
            <motion.img
              initial={{ scale: 0.92, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 120, damping: 16 }}
              src={image.url}
              alt="Keepsake certificate"
              onClick={(e) => e.stopPropagation()}
              className="max-h-[70dvh] w-auto max-w-full rounded-2xl shadow-2xl"
            />
            <p className="mt-4 text-center text-xs text-cream/55">Long-press the image to save it to your photos.</p>
            <div className="mt-4 flex gap-3" onClick={(e) => e.stopPropagation()}>
              {canShare && (
                <button onClick={share} className="flex items-center gap-2 rounded-full bg-blush px-5 py-3 text-sm font-semibold text-ink">
                  <Share2 className="h-4 w-4" /> Share / Save
                </button>
              )}
              <a
                href={image.url}
                download={cfg.certificate.fileName}
                className="flex items-center gap-2 rounded-full border border-blush/30 px-5 py-3 text-sm font-semibold text-cream"
              >
                <Download className="h-4 w-4" /> Download
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
