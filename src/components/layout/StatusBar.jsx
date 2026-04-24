import { useState, useEffect } from 'react'

function liveTime() {
  const now = new Date()
  return now.toTimeString().slice(0, 8)
}

export default function StatusBar({ onOpenTerminal }) {
  const [time, setTime] = useState(liveTime())

  useEffect(() => {
    const id = setInterval(() => setTime(liveTime()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-40 border-t border-[var(--color-border)] bg-[var(--color-surface)] h-7"
      role="status"
      aria-label="System status bar"
    >
      <div className="flex items-center h-full px-4 gap-4 overflow-x-auto whitespace-nowrap">
        <span className="font-mono text-[11px] text-[var(--color-text-muted)] select-none">
          <span className="text-[var(--color-success)]">[SYSTEM ONLINE]</span>
          {' /// '}
          <span>saisugeet@portfolio</span>
          {' /// '}
          <span>UPTIME: 99.9%</span>
          {' /// '}
          <span className="text-[var(--color-text)]">{time}</span>
          {' /// '}
          <button
            onClick={onOpenTerminal}
            className="text-[var(--color-dim)] hover:text-[var(--color-primary)] transition-colors duration-200"
            aria-label="Open terminal"
          >
            [ press / for terminal ]
          </button>
        </span>
      </div>
    </div>
  )
}
