import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import TerminalOutput from './TerminalOutput'

export default function TerminalBar({
  isOpen,
  history,
  onClose,
  onSubmit,
  onNavigateHistory,
  getHistoryValue,
  historyIndex,
  onAutocomplete,
}) {
  const [input, setInput] = useState('')
  const inputRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  useEffect(() => {
    if (historyIndex >= 0) {
      setInput(getHistoryValue())
    } else if (historyIndex === -1) {
      // only clear if user pressed down past earliest history
    }
  }, [historyIndex, getHistoryValue])

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      if (input.trim()) {
        onSubmit(input)
        setInput('')
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      onNavigateHistory('up')
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      onNavigateHistory('down')
      if (historyIndex < 1) setInput('')
    } else if (e.key === 'Tab') {
      e.preventDefault()
      const completed = onAutocomplete(input)
      setInput(completed)
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-40 bg-black/30"
            initial={shouldReduceMotion ? {} : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={shouldReduceMotion ? {} : { opacity: 0 }}
            onClick={onClose}
          />

          {/* Terminal panel */}
          <motion.div
            className="fixed bottom-7 left-0 right-0 z-50 flex flex-col bg-[var(--color-surface)] border-t-2 border-[var(--color-primary)]"
            style={{ height: 'min(320px, 60vh)' }}
            initial={shouldReduceMotion ? {} : { y: '100%' }}
            animate={{ y: 0 }}
            exit={shouldReduceMotion ? {} : { y: '100%' }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-2 border-b border-[var(--color-border)] flex-shrink-0">
              <span className="font-pixel text-[10px] text-[var(--color-dim)] tracking-wider">
                /// TERMINAL — saisugeet@portfolio:~$ ///
              </span>
              <button
                onClick={onClose}
                className="text-[var(--color-text-muted)] hover:text-[var(--color-primary)] transition-colors duration-200 ml-4"
                aria-label="Close terminal"
              >
                <X size={16} />
              </button>
            </div>

            {/* Output */}
            <TerminalOutput history={history} />

            {/* Input line */}
            <div className="flex items-center px-4 py-2 border-t border-[var(--color-border)] flex-shrink-0">
              <span className="font-mono text-[13px] text-[var(--color-dim)] mr-2 whitespace-nowrap select-none">
                saisugeet@portfolio:~$
              </span>
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="terminal-input flex-1"
                aria-label="Terminal command input"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
              />
              <span className="cursor text-[var(--color-primary)] text-[13px] ml-0.5">▮</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
