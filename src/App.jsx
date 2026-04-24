import { useState, lazy, Suspense } from 'react'
import { HelmetProvider, Helmet } from 'react-helmet-async'
import { HashRouter } from 'react-router-dom'

import NavBar from './components/layout/NavBar'
import StatusBar from './components/layout/StatusBar'
import BootScreen from './components/layout/BootScreen'
import TerminalBar from './components/terminal/TerminalBar'
import { useTerminal } from './hooks/useTerminal'

// Eager load Hero (above the fold)
import Hero from './sections/Hero'

// Lazy load below-fold sections
const About = lazy(() => import('./sections/About'))
const Skills = lazy(() => import('./sections/Skills'))
const Projects = lazy(() => import('./sections/Projects'))
const Experience = lazy(() => import('./sections/Experience'))
const Certifications = lazy(() => import('./sections/Certifications'))
const Hackathons = lazy(() => import('./sections/Hackathons'))
const Contact = lazy(() => import('./sections/Contact'))

function SectionFallback() {
  return (
    <div className="flex items-center justify-center py-20">
      <span className="font-mono text-[var(--color-dim)] text-sm animate-pulse">Loading...</span>
    </div>
  )
}

export default function App() {
  const [bootComplete, setBootComplete] = useState(() => {
    return localStorage.getItem('boot_complete') === '1'
  })

  const {
    isOpen,
    history,
    openTerminal,
    closeTerminal,
    submitCommand,
    navigateHistory,
    getHistoryValue,
    historyIndex,
    autocomplete,
  } = useTerminal()

  const handleBootComplete = () => setBootComplete(true)

  return (
    <HelmetProvider>
      <HashRouter>
        <Helmet>
          <title>Sai Sugeet — Edge AI Systems Engineer | Cybersecurity</title>
          <meta name="description" content="Gangavarapu Sai Sugeet — B.E. EEE at NHCE Bengaluru. Building in Edge AI, Cybersecurity, and IoT. 5 internships, 6 projects including Azure Risk Intelligence, UPI Fraud Detection, PMVC." />
        </Helmet>

        {!bootComplete && (
          <BootScreen onComplete={handleBootComplete} />
        )}

        {bootComplete && (
          <>
            <NavBar onOpenTerminal={openTerminal} />

            <main className="pb-7">
              <Hero />

              <Suspense fallback={<SectionFallback />}>
                <About />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <Skills />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <Projects />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <Experience />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <Certifications />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <Hackathons />
              </Suspense>

              <Suspense fallback={<SectionFallback />}>
                <Contact />
              </Suspense>
            </main>

            <StatusBar onOpenTerminal={openTerminal} />

            <TerminalBar
              isOpen={isOpen}
              history={history}
              onClose={closeTerminal}
              onSubmit={submitCommand}
              onNavigateHistory={navigateHistory}
              getHistoryValue={getHistoryValue}
              historyIndex={historyIndex}
              onAutocomplete={autocomplete}
            />
          </>
        )}
      </HashRouter>
    </HelmetProvider>
  )
}
