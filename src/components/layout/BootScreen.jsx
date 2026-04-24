import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const BOOT_LINES = [
  { text: 'Establishing connection...', delay: 300 },
  { text: 'Connection secured. [AES-256-GCM]', delay: 800 },
  { text: 'Authenticating user...', delay: 1300 },
]

const CHAR_SPEED = 40

function BootLine({ text, startDelay, onComplete }) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true)
      if (shouldReduceMotion) {
        setDisplayed(text)
        onComplete?.()
        return
      }
      let i = 0
      const interval = setInterval(() => {
        i += 1
        setDisplayed(text.slice(0, i))
        if (i >= text.length) {
          clearInterval(interval)
          onComplete?.()
        }
      }, CHAR_SPEED)
      return () => clearInterval(interval)
    }, startDelay)
    return () => clearTimeout(startTimer)
  }, [text, startDelay, onComplete, shouldReduceMotion])

  if (!started) return null
  return (
    <div className="font-mono text-sm text-[var(--color-text)] leading-relaxed">
      <span className="text-[var(--color-dim)] mr-2">{'>'}</span>
      {displayed}
      {displayed.length < text.length && (
        <span className="cursor text-[var(--color-primary)]">▮</span>
      )}
    </div>
  )
}

export default function BootScreen({ onComplete }) {
  const [linesDone, setLinesDone] = useState(0)
  const [showGranted, setShowGranted] = useState(false)
  const [grantFlash, setGrantFlash] = useState(0)
  const [exiting, setExiting] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const flashRef = useRef(null)

  const handleSkip = () => {
    localStorage.setItem('boot_complete', '1')
    onComplete()
  }

  const handleLineDone = (idx) => {
    setLinesDone((prev) => Math.max(prev, idx + 1))
  }

  useEffect(() => {
    if (linesDone < BOOT_LINES.length) return

    const t = setTimeout(() => {
      setShowGranted(true)
      if (shouldReduceMotion) {
        setTimeout(() => {
          setExiting(true)
          setTimeout(() => {
            localStorage.setItem('boot_complete', '1')
            onComplete()
          }, 300)
        }, 500)
        return
      }
      let count = 0
      flashRef.current = setInterval(() => {
        count += 1
        setGrantFlash(count)
        if (count >= 6) {
          clearInterval(flashRef.current)
          setTimeout(() => {
            setExiting(true)
            setTimeout(() => {
              localStorage.setItem('boot_complete', '1')
              onComplete()
            }, 600)
          }, 300)
        }
      }, 150)
    }, 400)

    return () => {
      clearTimeout(t)
      clearInterval(flashRef.current)
    }
  }, [linesDone, onComplete, shouldReduceMotion])

  return (
    <AnimatePresence>
      {!exiting && (
        <motion.div
          key="boot"
          className="fixed inset-0 z-[9998] flex flex-col justify-center items-center bg-[var(--color-bg)] px-8"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.5 }}
        >
          {/* Skip button */}
          <button
            onClick={handleSkip}
            className="fixed top-4 right-4 font-mono text-xs text-[var(--color-dim)] border border-[var(--color-border)] px-3 py-1.5 hover:text-[var(--color-primary)] hover:border-[var(--color-primary)] transition-colors duration-200"
            aria-label="Skip boot sequence"
          >
            [ SKIP BOOT ]
          </button>

          <div className="w-full max-w-2xl space-y-3">
            {/* ASCII header */}
            <div className="font-pixel text-[10px] text-[var(--color-dim)] mb-8 tracking-widest text-center">
              /// SAISUGEET@PORTFOLIO ///
            </div>

            {BOOT_LINES.map((line, idx) => (
              <BootLine
                key={idx}
                text={line.text}
                startDelay={shouldReduceMotion ? 0 : line.delay}
                onComplete={() => handleLineDone(idx)}
              />
            ))}

            {showGranted && (
              <motion.div
                className="mt-6 text-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: grantFlash % 2 === 0 ? 1 : 0 }}
                transition={{ duration: 0 }}
              >
                <span className="font-pixel text-[var(--color-primary)]" style={{ fontSize: '18px' }}>
                  ACCESS GRANTED
                </span>
              </motion.div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
