import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { useAudio } from './audio/AudioProvider'
import { Ambient } from './components/Ambient'
import { CaseHistory } from './components/CaseHistory'
import { EntryGate } from './components/EntryGate'
import { Hero } from './components/Hero'
import { MusicPlayer } from './components/MusicPlayer'
import { Notes } from './components/Notes'
import { Prescription } from './components/Prescription'
import { Reveal } from './components/Reveal'
import { UnlockGame } from './components/UnlockGame'
import { fill, keepsakeConfig as cfg } from './config/keepsakeConfig'
import { storage } from './lib/storage'

export default function App() {
  const { play } = useAudio()
  const [opened, setOpened] = useState(false)
  const [unlocked, setUnlocked] = useState(() => storage.get('unlocked') === '1')
  const [acceptedAt, setAcceptedAt] = useState<string | null>(() => storage.get('acceptedAt'))

  useEffect(() => {
    document.title = `Dr. ${cfg.herName} · ${cfg.intake.title}`
  }, [])

  const open = () => {
    play() // called inside the tap, so mobile browsers allow the audio
    setOpened(true)
    window.scrollTo({ top: 0 })
  }

  const unlock = () => {
    setUnlocked(true)
    storage.set('unlocked', '1')
    window.setTimeout(() => document.getElementById('reveal')?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350)
  }

  const accept = () => {
    const now = new Date().toISOString()
    setAcceptedAt(now)
    storage.set('acceptedAt', now)
  }

  return (
    <>
      <Ambient />
      <AnimatePresence>{!opened && <EntryGate onOpen={open} />}</AnimatePresence>

      {opened && (
        <>
          <motion.main
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto w-full max-w-md px-5 pb-28"
          >
            <Hero />
            <Prescription />
            <CaseHistory />
            <Notes />
            <UnlockGame unlocked={unlocked} onUnlock={unlock} />
            {unlocked && <Reveal acceptedAt={acceptedAt} onAccept={accept} />}

            <footer className="mt-16 border-t border-blush/10 pt-6 text-center text-[0.7rem] leading-relaxed text-cream/30">
              {fill(cfg.footer)}
            </footer>
          </motion.main>
          <MusicPlayer />
        </>
      )}
    </>
  )
}
