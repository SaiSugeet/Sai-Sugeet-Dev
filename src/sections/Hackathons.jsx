import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import Panel from '../components/ui/Panel'
import { hackathons } from '../data/hackathons'

const RESULT_STYLES = {
  success: 'text-[var(--color-success)] border-[var(--color-success)]',
  warning: 'text-[var(--color-warning)] border-[var(--color-warning)]',
  error: 'text-[var(--color-error)] border-[var(--color-error)]',
}

function ResultBadge({ item }) {
  return (
    <span
      className={`font-pixel text-[8px] border px-1.5 py-0.5 whitespace-nowrap ${
        RESULT_STYLES[item.resultColor] || RESULT_STYLES.success
      }`}
    >
      {item.result}
    </span>
  )
}

function ProjectLink({ item }) {
  return (
    <a
      href={item.projectLink}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-2 font-mono text-[12px] text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors duration-200"
      aria-label={`View ${item.project} on GitHub`}
    >
      <ExternalLink size={12} aria-hidden="true" />
      {item.project}
    </a>
  )
}

export default function Hackathons() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="hackathons" className="section-padding px-6 md:px-12 lg:px-20 bg-[var(--color-surface)]/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-pixel text-[18px] text-[var(--color-primary)] mb-12"
        >
          /// HACKATHONS ///
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <Panel title={null}>

            {/* ── Desktop table (md+) ── */}
            <div className="hidden md:block">
              <div className="grid grid-cols-12 gap-4 font-pixel text-[9px] text-[var(--color-dim)] tracking-wider pb-3 border-b border-[var(--color-border)] mb-4">
                <div className="col-span-4">EVENT</div>
                <div className="col-span-1">YEAR</div>
                <div className="col-span-2">RESULT</div>
                <div className="col-span-5">THEME</div>
              </div>

              {hackathons.map((item) => (
                <div key={item.id} className="mb-6 last:mb-0">
                  <div className="grid grid-cols-12 gap-4 items-start">
                    <div className="col-span-4 font-mono text-[13px] text-[var(--color-text)] leading-relaxed">
                      {item.event}
                    </div>
                    <div className="col-span-1 font-mono text-[13px] text-[var(--color-text-muted)]">
                      {item.year}
                    </div>
                    <div className="col-span-2">
                      <ResultBadge item={item} />
                    </div>
                    <div className="col-span-5 font-mono text-[13px] text-[var(--color-text-muted)]">
                      {item.theme}
                    </div>
                  </div>
                  <div className="mt-3">
                    <ProjectLink item={item} />
                  </div>
                </div>
              ))}
            </div>

            {/* ── Mobile cards (below md) ── */}
            <div className="md:hidden space-y-6">
              {hackathons.map((item) => (
                <div
                  key={item.id}
                  className="border border-[var(--color-border)] p-4 space-y-3"
                >
                  {/* Event name */}
                  <p className="font-mono text-[13px] text-[var(--color-text)] leading-relaxed font-semibold">
                    {item.event}
                  </p>

                  {/* Year + Result badge on one line */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="font-pixel text-[9px] text-[var(--color-dim)] tracking-wider">
                      YEAR
                    </span>
                    <span className="font-mono text-[13px] text-[var(--color-text-muted)]">
                      {item.year}
                    </span>
                    <ResultBadge item={item} />
                  </div>

                  {/* Theme */}
                  <div className="space-y-1">
                    <span className="font-pixel text-[9px] text-[var(--color-dim)] tracking-wider block">
                      THEME
                    </span>
                    <p className="font-mono text-[12px] text-[var(--color-text-muted)] leading-relaxed">
                      {item.theme}
                    </p>
                  </div>

                  {/* Project link */}
                  <div className="pt-1 border-t border-[var(--color-border)]">
                    <ProjectLink item={item} />
                  </div>
                </div>
              ))}
            </div>

          </Panel>
        </motion.div>
      </div>
    </section>
  )
}
