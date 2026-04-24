export default function BlinkingCursor({ className = '' }) {
  return (
    <span className={`cursor inline-block text-[var(--color-primary)] ${className}`} aria-hidden="true">
      ▮
    </span>
  )
}
