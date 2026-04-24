import { useTypingEffect } from '../../hooks/useTypingEffect'
import BlinkingCursor from './BlinkingCursor'

export default function TypingText({
  text,
  speed = 40,
  startTyping = true,
  showCursorWhenDone = false,
  className = '',
}) {
  const { displayedText, isComplete } = useTypingEffect(text, speed, startTyping)

  return (
    <span className={`typing-line ${className}`}>
      {displayedText}
      {(!isComplete || showCursorWhenDone) && <BlinkingCursor />}
    </span>
  )
}
