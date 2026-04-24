import { useState, useEffect, useRef } from 'react'

export function useTypingEffect(text, speed = 40, startTyping = true) {
  const [displayedText, setDisplayedText] = useState('')
  const [isComplete, setIsComplete] = useState(false)
  const indexRef = useRef(0)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (!startTyping) return
    setDisplayedText('')
    setIsComplete(false)
    indexRef.current = 0

    intervalRef.current = setInterval(() => {
      if (indexRef.current < text.length) {
        setDisplayedText(text.slice(0, indexRef.current + 1))
        indexRef.current += 1
      } else {
        clearInterval(intervalRef.current)
        setIsComplete(true)
      }
    }, speed)

    return () => clearInterval(intervalRef.current)
  }, [text, speed, startTyping])

  return { displayedText, isComplete }
}
