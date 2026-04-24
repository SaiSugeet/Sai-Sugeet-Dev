import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'
import Panel from '../components/ui/Panel'
import TypingText from '../components/ui/TypingText'

const ABOUT_TEXT = `Electrical & Electronics Engineering student specializing in Edge AI Systems Engineering — building end-to-end intelligent systems that span resource-constrained edge devices, self-hosted backend infrastructure, and cloud-native automation layers.

Hands-on across deploying machine learning models on Raspberry Pi and embedded platforms, architecting distributed IoT pipelines, and integrating Microsoft Azure services for real-time data flow and decision automation.

Ready to contribute low-latency, offline-capable AI systems in real-world production environments.

Philosophy: Human engineers own the system. AI only assists.`

const PROFILE_ITEMS = [
  { label: 'OPERATOR', value: 'Gangavarapu Sai Sugeet' },
  { label: 'AFFILIATION', value: 'New Horizon College of Engineering\nB.E. — Electrical & Electronics Eng.\nBatch: 2023–2027' },
  { label: 'LOCATION', value: 'Bengaluru, Karnataka, IN' },
  { label: 'DOMAIN', value: 'Edge AI | Cybersecurity | IoT' },
  { label: 'STATUS', value: '> Available for internships\n> Open to full-time [2027]' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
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
    <section id="about" className="section-padding px-6 md:px-12 lg:px-20" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div {...fadeUp(0)} className="font-pixel text-[18px] text-[var(--color-primary)] mb-12">
          /// ABOUT ///
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Left panel — System Profile */}
          <motion.div {...fadeUp(0.1)} className="lg:w-2/5">
            <Panel title="SYSTEM PROFILE" titleStyle="slash">
              <div className="space-y-5">
                {PROFILE_ITEMS.map((item) => (
                  <div key={item.label}>
                    <div className="font-pixel text-[10px] text-[var(--color-dim)] mb-1 tracking-wider">
                      *** {item.label} ***
                    </div>
                    <div className="font-mono text-[13px] text-[var(--color-text)] whitespace-pre-line leading-relaxed pl-2">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </motion.div>

          {/* Right panel — About text */}
          <motion.div {...fadeUp(0.2)} className="lg:w-3/5">
            <Panel title="ABOUT.TXT" titleStyle="arrow">
              <div className="font-mono text-[14px] text-[var(--color-text)] leading-relaxed">
                {inView && (
                  <TypingText
                    text={ABOUT_TEXT}
                    speed={shouldReduceMotion ? 0 : 18}
                    startTyping
                    showCursorWhenDone={false}
                  />
                )}
              </div>
            </Panel>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
