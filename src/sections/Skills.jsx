import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import Panel from '../components/ui/Panel'
import { skills } from '../data/skills'

function buildBar(level) {
  const filled = Math.round(level / 10)
  const empty = 10 - filled
  return '█'.repeat(filled) + '░'.repeat(empty)
}

function SkillItem({ name, level, inView, delay, shouldReduceMotion }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1.5 border-b border-[var(--color-border)]/40 last:border-0">
      <span className="font-mono text-[13px] text-[var(--color-text)] flex-shrink-0">{name}</span>
      <motion.span
        className="font-mono text-[12px] text-[var(--color-primary)] tracking-tighter whitespace-nowrap"
        initial={shouldReduceMotion ? {} : { opacity: 0, x: -10 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.4, delay }}
        aria-label={`${name}: ${level}%`}
      >
        [{buildBar(level)}]
      </motion.span>
    </div>
  )
}

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: inView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.5, delay },
        }

  return (
    <section id="skills" className="section-padding px-6 md:px-12 lg:px-20 bg-[var(--color-surface)]/30" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp(0)} className="font-pixel text-[18px] text-[var(--color-primary)] mb-12">
          /// SKILLS ///
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {skills.map((category, catIdx) => (
            <motion.div
              key={category.category}
              {...fadeUp(catIdx * 0.08)}
            >
              <Panel title={null} className="h-full">
                <div className="font-pixel text-[10px] text-[var(--color-dim)] mb-4 tracking-wider">
                  {category.category}
                </div>
                <div>
                  {category.items.map((skill, skillIdx) => (
                    <SkillItem
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      inView={inView}
                      delay={catIdx * 0.08 + skillIdx * 0.05}
                      shouldReduceMotion={shouldReduceMotion}
                    />
                  ))}
                </div>
              </Panel>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
