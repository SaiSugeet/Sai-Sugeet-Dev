import { useEffect, useRef } from 'react'

export default function TerminalOutput({ history }) {
  const bottomRef = useRef(null)

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  return (
    <div
      className="flex-1 overflow-y-auto px-4 py-2 font-mono text-[13px] leading-relaxed"
      role="log"
      aria-live="polite"
      aria-label="Terminal output"
    >
      {history.map((entry, i) => (
        <div key={i} className="mb-1">
          {entry.type === 'input' ? (
            <div className="text-[var(--color-primary)]">
              <span className="text-[var(--color-dim)] mr-2">saisugeet@portfolio:~$</span>
              {entry.text}
            </div>
          ) : (
            <pre
              className={`whitespace-pre-wrap font-mono text-[13px] leading-relaxed pl-2 ${
                entry.isError
                  ? 'text-[var(--color-error)]'
                  : 'text-[var(--color-text)]'
              }`}
            >
              {entry.text}
            </pre>
          )}
        </div>
      ))}
      <div ref={bottomRef} />
    </div>
  )
}
