import { useState, useEffect } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import BlinkingCursor from '../components/ui/BlinkingCursor'
import TypingText from '../components/ui/TypingText'

const SUBTITLE = 'B.E. EEE @ NHCE Bengaluru | Edge AI Systems Engineer'

function downloadResume() {
  const a = document.createElement('a')
  a.href = '/resume.pdf'
  a.download = 'Gangavarapu_Sai_Sugeet_Resume.pdf'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

export default function Hero() {
  const [subtitleStarted, setSubtitleStarted] = useState(false)
  const [ctaVisible, setCtaVisible] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const t1 = setTimeout(() => setSubtitleStarted(true), shouldReduceMotion ? 0 : 400)
    const t2 = setTimeout(() => setCtaVisible(true), shouldReduceMotion ? 0 : 2200)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [shouldReduceMotion])

  const fadeUp = shouldReduceMotion
    ? {}
    : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 } }

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-20 pt-14 pb-28"
    >
      <div className="max-w-5xl mx-auto w-full">
        {/* System prompt header */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="font-mono text-[var(--color-dim)] text-sm mb-6"
        >
          <span className="text-[var(--color-primary)]">{'>'}</span> ssh saisugeet@portfolio — authenticated session
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-pixel text-[var(--color-primary)] leading-snug mb-6"
          style={{ fontSize: 'clamp(16px, 4vw, 32px)' }}
        >
          GANGAVARAPU<br />SAI SUGEET
        </motion.h1>

        {/* Subtitle */}
        <div className="font-mono text-[var(--color-text)] text-base md:text-lg mb-10 min-h-[1.7rem]">
          {subtitleStarted && (
            <TypingText
              text={SUBTITLE}
              speed={shouldReduceMotion ? 0 : 42}
              startTyping
              showCursorWhenDone
            />
          )}
        </div>

        {/* CTAs */}
        {ctaVisible && (
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mb-14"
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
          >
            <motion.button
              onClick={downloadResume}
              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              className="font-pixel text-[10px] border border-[var(--color-primary)] text-[var(--color-primary)] px-6 py-3 hover:bg-[var(--color-glow)] transition-colors duration-200 tracking-wider"
            >
              +++ DOWNLOAD RESUME +++
            </motion.button>

            <motion.button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              whileHover={shouldReduceMotion ? {} : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.97 }}
              className="font-pixel text-[10px] border border-[var(--color-dim)] text-[var(--color-dim)] px-6 py-3 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-glow)] transition-colors duration-200 tracking-wider"
            >
              {'>>> VIEW PROJECTS <<<'}
            </motion.button>
          </motion.div>
        )}

        {/* Status lines */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="font-mono text-sm text-[var(--color-text-muted)] space-y-1 border-l-2 border-[var(--color-border)] pl-4"
        >
          <div>
            <span className="text-[var(--color-primary)]">{'>'}</span>{' '}
            STATUS: <span className="text-[var(--color-success)]">ACTIVE</span>
          </div>
          <div>
            <span className="text-[var(--color-primary)]">{'>'}</span>{' '}
            Currently building:{' '}
            <span className="text-[var(--color-text)]">Self-Hosted Edge AI Infrastructure Ecosystem</span>{' '}
            <span className="text-[var(--color-warning)]">[PHASE 3/8]</span>
          </div>
          <div>
            <span className="text-[var(--color-primary)]">{'>'}</span>{' '}
            Last active: <span className="text-[var(--color-text)]">April 2026</span>{' '}
            <BlinkingCursor />
          </div>
        </motion.div>

        {/* Quick stats */}
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5, delay: 1.0 }}
          className="mt-12 grid grid-cols-3 gap-3 w-full max-w-lg"
        >
          {[
            { label: 'INTERNSHIPS', value: '5' },
            { label: 'PROJECTS', value: '13' },
            { label: 'CERTIFICATIONS', value: '24' },
          ].map((stat) => (
            <div key={stat.label} className="text-center border border-[var(--color-border)] px-2 py-4 min-w-0">
              <div className="font-pixel text-[var(--color-primary)] text-lg mb-2">{stat.value}</div>
              <div className="font-pixel text-[var(--color-dim)] text-[7px] leading-relaxed tracking-normal break-words">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
