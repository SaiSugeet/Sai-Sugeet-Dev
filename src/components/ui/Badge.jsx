export default function Badge({ text, size = 'md', active = false, className = '' }) {
  const sizeClasses = size === 'sm' ? 'text-[10px] px-1.5 py-0.5' : 'text-xs px-2 py-1'

  return (
    <span
      className={`
        inline-block font-mono uppercase tracking-wide border transition-colors duration-200
        ${active
          ? 'border-[var(--color-primary)] text-[var(--color-primary)] bg-[var(--color-glow)]'
          : 'border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-glow)]'
        }
        ${sizeClasses}
        ${className}
      `}
    >
      [ {text} ]
    </span>
  )
}
