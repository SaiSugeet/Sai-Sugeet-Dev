import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../../hooks/useScrollSpy'

const NAV_LINKS = [
  { label: 'ABOUT', id: 'about' },
  { label: 'SKILLS', id: 'skills' },
  { label: 'PROJECTS', id: 'projects' },
  { label: 'EXPERIENCE', id: 'experience' },
  { label: 'CERTS', id: 'certifications' },
  { label: 'HACKATHONS', id: 'hackathons' },
  { label: 'CONTACT', id: 'contact' },
]

const SECTION_IDS = NAV_LINKS.map((l) => l.id)

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

export default function NavBar({ onOpenTerminal }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [flashHint, setFlashHint] = useState(true)
  const activeSection = useScrollSpy(SECTION_IDS)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const t = setTimeout(() => setFlashHint(false), 4000)
    return () => clearTimeout(t)
  }, [])

  const handleNavClick = (id) => {
    scrollTo(id)
    setMobileOpen(false)
  }

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-bg)]/90 backdrop-blur-sm"
        role="navigation"
        aria-label="Main navigation"
      >
        <div className="flex items-center justify-between px-6 h-14 max-w-7xl mx-auto">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-pixel text-[12px] text-[var(--color-primary)] hover:text-[var(--color-secondary)] transition-colors duration-200"
            aria-label="Scroll to top"
          >
            SAI SUGEET
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`
                  font-mono text-[13px] tracking-wider pb-0.5 border-b-2 transition-colors duration-200
                  ${activeSection === link.id
                    ? 'text-[var(--color-primary)] border-[var(--color-primary)]'
                    : 'text-[var(--color-text-muted)] border-transparent hover:text-[var(--color-text)]'
                  }
                `}
                aria-current={activeSection === link.id ? 'page' : undefined}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Terminal hint + hamburger */}
          <div className="flex items-center gap-4">
            <button
              onClick={onOpenTerminal}
              className={`
                font-mono text-[11px] border border-[var(--color-border)] px-2 py-1 transition-colors duration-200
                ${flashHint
                  ? 'text-[var(--color-primary)] border-[var(--color-primary)] animate-pulse'
                  : 'text-[var(--color-dim)] hover:text-[var(--color-primary)] hover:border-[var(--color-primary)]'
                }
              `}
              aria-label="Open terminal (press /)"
            >
              [ press / ]
            </button>

            <button
              className="lg:hidden text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-[var(--color-bg)] flex flex-col justify-center items-center gap-8 lg:hidden"
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? {} : { opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="font-pixel text-[10px] text-[var(--color-dim)] tracking-widest mb-4">
              /// NAVIGATION ///
            </div>
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`
                  font-mono text-lg tracking-widest transition-colors duration-200
                  ${activeSection === link.id
                    ? 'text-[var(--color-primary)]'
                    : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)]'
                  }
                `}
              >
                {link.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
