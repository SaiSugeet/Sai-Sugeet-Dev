import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import Panel from '../components/ui/Panel'
import GlitchText from '../components/ui/GlitchText'
import Badge from '../components/ui/Badge'
import { projects } from '../data/projects'

const STATUS_STYLES = {
  warning: 'text-[var(--color-warning)] border-[var(--color-warning)]',
  success: 'text-[var(--color-dim)] border-[var(--color-dim)]',
}

function ProjectCard({ project, delay, shouldReduceMotion }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <motion.div
      ref={ref}
      initial={shouldReduceMotion ? {} : { opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay }}
      className="h-full"
    >
      <Panel className="h-full flex flex-col group">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <GlitchText
            text={project.name}
            as="h3"
            className="font-pixel text-[10px] text-[var(--color-primary)] leading-relaxed flex-1"
          />
          <span
            className={`
              font-pixel text-[8px] border px-1.5 py-0.5 flex-shrink-0 whitespace-nowrap
              ${STATUS_STYLES[project.statusColor] || STATUS_STYLES.success}
            `}
          >
            {project.status}
          </span>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-3 font-mono text-[13px] leading-relaxed">
          <div>
            <span className="text-[var(--color-dim)] font-pixel text-[9px]">{'> PROBLEM:'}</span>
            <p className="text-[var(--color-text-muted)] mt-1 pl-2">{project.problem}</p>
          </div>
          <div>
            <span className="text-[var(--color-dim)] font-pixel text-[9px]">{'> SOLUTION:'}</span>
            <p className="text-[var(--color-text)] mt-1 pl-2">{project.solution}</p>
          </div>
          <div>
            <span className="text-[var(--color-dim)] font-pixel text-[9px]">{'> STACK:'}</span>
            <div className="flex flex-wrap gap-1.5 mt-2 pl-2">
              {project.stack.map((tech) => (
                <Badge key={tech} text={tech} size="sm" />
              ))}
            </div>
          </div>
          <div>
            <span className="text-[var(--color-dim)] font-pixel text-[9px]">{'> OUTCOME:'}</span>
            <p className="text-[var(--color-success)] mt-1 pl-2 text-[12px]">{project.outcome}</p>
          </div>
        </div>

        {/* Links */}
        {(project.github || project.live) && (
          <div className="flex gap-3 mt-5 pt-4 border-t border-[var(--color-border)]">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-pixel text-[9px] border border-[var(--color-border)] px-3 py-2 text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-glow)] transition-colors duration-200"
              >
                <Github size={12} aria-hidden="true" />
                GITHUB
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 font-pixel text-[9px] border border-[var(--color-dim)] px-3 py-2 text-[var(--color-dim)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-glow)] transition-colors duration-200"
              >
                <ExternalLink size={12} aria-hidden="true" />
                LIVE DEMO
              </a>
            )}
          </div>
        )}
      </Panel>
    </motion.div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  return (
    <section id="projects" className="section-padding px-6 md:px-12 lg:px-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={shouldReduceMotion ? {} : { opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="font-pixel text-[18px] text-[var(--color-primary)] mb-12"
        >
          /// PROJECTS ///
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={idx * 0.08}
              shouldReduceMotion={shouldReduceMotion}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
