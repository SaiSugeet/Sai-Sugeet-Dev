import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { certifications } from '../data/certifications'

// Fixed card height — tall enough for the longest issuer string across all certs
const CARD_HEIGHT = '240px'

function CertCard({ cert, delay, shouldReduceMotion }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay }}
      className="flip-card w-full"
      style={{ height: CARD_HEIGHT }}
    >
      <div className="flip-card-inner" style={{ height: CARD_HEIGHT }}>

        {/* ── Front ─────────────────────────────────────────── */}
        <div
          className={`
            flip-card-front border p-5 bg-[var(--color-surface)]
            flex flex-col overflow-hidden
            ${cert.highlight ? 'border-[var(--color-primary)]' : 'border-[var(--color-border)]'}
          `}
          style={{ height: CARD_HEIGHT }}
        >
          {/* Label */}
          <div className="font-pixel text-[9px] text-[var(--color-dim)] mb-3 tracking-wider flex-shrink-0">
            /// CERTIFICATION ///
          </div>

          {/* Name — clamp to 3 lines */}
          <h3
            className="font-mono text-[13px] text-[var(--color-primary)] font-medium mb-2 flex-shrink-0"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: '1.5',
            }}
          >
            {cert.name}
          </h3>

          {/* Issuer — clamp to 2 lines, sits in flex-grow area */}
          <p
            className="font-mono text-[11px] text-[var(--color-text-muted)] flex-1 min-h-0"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: '1.6',
            }}
          >
            {cert.issuer}
          </p>

          {/* Footer row — pinned to bottom */}
          <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--color-border)] flex-shrink-0">
            <span className="font-pixel text-[9px] text-[var(--color-dim)]">{cert.date}</span>
            {cert.highlight && (
              <span className="font-pixel text-[8px] text-[var(--color-primary)] border border-[var(--color-primary)] px-1.5 py-0.5">
                FEATURED
              </span>
            )}
          </div>
        </div>

        {/* ── Back ──────────────────────────────────────────── */}
        <div
          className="flip-card-back border border-[var(--color-border)] p-5 bg-[var(--color-surface)] flex flex-col overflow-hidden"
          style={{ height: CARD_HEIGHT }}
        >
          {/* Label */}
          <div className="font-pixel text-[9px] text-[var(--color-dim)] mb-3 tracking-wider flex-shrink-0">
            {'>>> DETAILS <<<'}
          </div>

          {/* Category */}
          <div className="font-mono text-[12px] text-[var(--color-text)] mb-3 flex-shrink-0">
            <span className="text-[var(--color-dim)]">CATEGORY</span>
            <br />
            <span className="text-[var(--color-primary)]">{cert.category}</span>
          </div>

          {/* Note */}
          <div
            className="font-mono text-[11px] text-[var(--color-text-muted)] flex-1 min-h-0"
            style={{
              display: '-webkit-box',
              WebkitLineClamp: 3,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              lineHeight: '1.6',
            }}
          >
            {cert.note || 'Industry-recognized credential'}
          </div>

          {/* Footer */}
          <div className="mt-3 pt-3 border-t border-[var(--color-border)] flex-shrink-0">
            <span className="font-pixel text-[9px] text-[var(--color-dim)]">
              Issued: {cert.date}
            </span>
          </div>
        </div>

      </div>
    </motion.div>
  )
}

export default function Certifications() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="certifications" className="section-padding px-6 md:px-12 lg:px-20" ref={ref}>
      <div className="max-w-6xl mx-auto">

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-pixel text-[18px] text-[var(--color-primary)] mb-4"
        >
          /// CERTIFICATIONS ///
        </motion.div>

        <motion.p
          initial={shouldReduceMotion ? {} : { opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="font-mono text-[13px] text-[var(--color-text-muted)] mb-10"
        >
          Hover over a card to flip and see details.
        </motion.p>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <CertCard
              key={cert.id}
              cert={cert}
              delay={idx * 0.07}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>

      </div>
    </section>
  )
}
