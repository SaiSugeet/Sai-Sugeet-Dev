import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { experience } from '../data/experience'

function TimelineNode({ item, index, shouldReduceMotion }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-6"
      initial={shouldReduceMotion ? {} : { opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      {/* Timeline line + dot */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div
          className="w-4 h-4 rounded-full border-2 border-[var(--color-primary)] bg-[var(--color-bg)] flex items-center justify-center flex-shrink-0 mt-1 z-10"
          aria-hidden="true"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--color-primary)]" />
        </div>
        {/* vertical line */}
        <div className="w-px flex-1 bg-[var(--color-border)] mt-2" />
      </div>

      {/* Content */}
      <div className="flex-1 pb-10">
        <div className="border border-[var(--color-border)] bg-[var(--color-surface)] p-5 panel-glow">
          {/* Company */}
          <div className="font-pixel text-[10px] text-[var(--color-dim)] tracking-wider mb-2">
            /// {item.company} ///
          </div>

          {/* Role + Period */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-4">
            <span className="font-mono text-[14px] text-[var(--color-primary)] font-medium">
              {item.role}
            </span>
            <span className="font-mono text-[12px] text-[var(--color-text-muted)] whitespace-nowrap">
              {item.period}
            </span>
          </div>

          {/* Details */}
          <ul className="space-y-2">
            {item.details.map((detail, i) => (
              <li key={i} className="flex gap-2 font-mono text-[13px] text-[var(--color-text)] leading-relaxed">
                <span className="text-[var(--color-primary)] flex-shrink-0 mt-0.5">{'>'}</span>
                {detail}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </motion.div>
  )
}

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="experience" className="section-padding px-6 md:px-12 lg:px-20 bg-[var(--color-surface)]/30" ref={ref}>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-pixel text-[18px] text-[var(--color-primary)] mb-12"
        >
          /// EXPERIENCE ///
        </motion.div>

        <div>
          {experience.map((item, idx) => (
            <TimelineNode
              key={item.id}
              item={item}
              index={idx}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
