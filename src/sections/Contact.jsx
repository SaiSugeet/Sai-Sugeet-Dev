import { useRef, useState } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import { Github, Linkedin, Mail, Phone, MapPin, Download } from 'lucide-react'
import Panel from '../components/ui/Panel'

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID

function downloadResume() {
  const a = document.createElement('a')
  a.href = '/resume.pdf'
  a.download = 'Gangavarapu_Sai_Sugeet_Resume.pdf'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
}

const CONNECT_LINKS = [
  {
    icon: Github,
    label: 'GitHub',
    display: 'github.com/SaiSugeet',
    href: 'https://github.com/SaiSugeet',
    external: true,
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    display: 'linkedin.com/in/saisugeet/',
    href: 'https://linkedin.com/in/saisugeet/',
    external: true,
  },
  {
    icon: Mail,
    label: 'Email',
    display: 'saisugeet20044@gmail.com',
    href: 'mailto:saisugeet20044@gmail.com',
    external: false,
  },
  {
    icon: Phone,
    label: 'Phone',
    display: '+91 9108753694',
    href: 'tel:+919108753694',
    external: false,
  },
  {
    icon: MapPin,
    label: 'Location',
    display: 'Bengaluru, Karnataka, India',
    href: null,
    external: false,
  },
]

export default function Contact() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const shouldReduceMotion = useReducedMotion()

  const [formState, setFormState] = useState('idle') // idle | sending | success | error
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!FORMSPREE_ID) {
      setFormState('error')
      return
    }
    setFormState('sending')
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(formData),
      })
      if (res.ok) {
        setFormState('success')
        setFormData({ name: '', email: '', message: '' })
      } else {
        setFormState('error')
      }
    } catch {
      setFormState('error')
    }
  }

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 30 },
          animate: inView ? { opacity: 1, y: 0 } : {},
          transition: { duration: 0.5, delay },
        }

  const inputClass = `
    w-full bg-transparent border-b border-[var(--color-border)] py-2 font-mono text-[14px]
    text-[var(--color-text)] placeholder-[var(--color-text-muted)]
    focus:border-[var(--color-primary)] focus:outline-none transition-colors duration-200
  `

  return (
    <section id="contact" className="section-padding px-6 md:px-12 lg:px-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div {...fadeUp(0)} className="font-pixel text-[18px] text-[var(--color-primary)] mb-12">
          /// CONTACT ///
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left — Contact form */}
          <motion.div {...fadeUp(0.1)} className="lg:w-1/2">
            <Panel title="SEND MESSAGE" titleStyle="slash">
              {formState === 'success' ? (
                <div className="font-mono text-[14px] text-[var(--color-success)] py-8 text-center leading-relaxed">
                  <div className="font-pixel text-[10px] mb-4">{'> MESSAGE TRANSMITTED'}</div>
                  I&apos;ll respond within 24 hours.
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block font-pixel text-[9px] text-[var(--color-dim)] mb-2 tracking-wider">
                      *** NAME ***
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      required
                      className={inputClass}
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block font-pixel text-[9px] text-[var(--color-dim)] mb-2 tracking-wider">
                      *** EMAIL ***
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      required
                      className={inputClass}
                      aria-required="true"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block font-pixel text-[9px] text-[var(--color-dim)] mb-2 tracking-wider">
                      *** MESSAGE ***
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message..."
                      required
                      rows={5}
                      className={`${inputClass} resize-none`}
                      aria-required="true"
                    />
                  </div>

                  {formState === 'error' && (
                    <p className="font-mono text-[12px] text-[var(--color-error)]">
                      TRANSMISSION FAILED. Try direct email: saisugeet20044@gmail.com
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={formState === 'sending'}
                    className="w-full font-pixel text-[10px] border border-[var(--color-primary)] text-[var(--color-primary)] py-3 hover:bg-[var(--color-glow)] transition-colors duration-200 tracking-wider disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {formState === 'sending' ? '... TRANSMITTING ...' : '+++ TRANSMIT MESSAGE +++'}
                  </button>
                </form>
              )}
            </Panel>
          </motion.div>

          {/* Right — Connect links */}
          <motion.div {...fadeUp(0.2)} className="lg:w-1/2 flex flex-col gap-6">
            <Panel title="CONNECT" titleStyle="arrow">
              <div className="space-y-4">
                {CONNECT_LINKS.map((link) => {
                  const Icon = link.icon
                  const content = (
                    <div className="flex items-center gap-3 font-mono text-[13px] group">
                      <span className="text-[var(--color-primary)] text-sm">{'>'}</span>
                      <Icon
                        size={14}
                        className="text-[var(--color-dim)] group-hover:text-[var(--color-primary)] transition-colors flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span className="text-[var(--color-text-muted)] group-hover:text-[var(--color-primary)] transition-colors break-all">
                        {link.display}
                      </span>
                    </div>
                  )

                  if (link.href) {
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        aria-label={link.label}
                        className="block"
                      >
                        {content}
                      </a>
                    )
                  }
                  return (
                    <div key={link.label} aria-label={link.label}>
                      {content}
                    </div>
                  )
                })}
              </div>
            </Panel>

            {/* Resume download */}
            <button
              onClick={downloadResume}
              className="w-full font-pixel text-[10px] border border-[var(--color-primary)] text-[var(--color-primary)] py-4 hover:bg-[var(--color-glow)] transition-colors duration-200 tracking-wider flex items-center justify-center gap-3"
              aria-label="Download resume PDF"
            >
              <Download size={14} aria-hidden="true" />
              +++ DOWNLOAD RESUME +++
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
