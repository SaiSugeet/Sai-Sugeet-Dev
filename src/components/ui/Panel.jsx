const decorators = {
  slash: (title) => `/// ${title} ///`,
  arrow: (title) => `>>> ${title} <<<`,
  star:  (title) => `*** ${title} ***`,
  plus:  (title) => `+++ ${title} +++`,
  none:  (title) => title,
}

export default function Panel({
  title,
  titleStyle = 'slash',
  children,
  className = '',
  highlight = false,
}) {
  const decorated = title ? decorators[titleStyle]?.(title) ?? title : null

  return (
    <div
      className={`
        border panel-glow rounded-sm p-5
        bg-[var(--color-surface)]
        ${highlight
          ? 'border-[var(--color-primary)]'
          : 'border-[var(--color-border)]'
        }
        ${className}
      `}
    >
      {decorated && (
        <div
          className="font-pixel text-[10px] text-[var(--color-dim)] mb-4 tracking-wider"
          aria-label={title}
        >
          {decorated}
        </div>
      )}
      {children}
    </div>
  )
}
