import { useState, useEffect, useCallback } from 'react'
import { terminalCommands, commandList } from '../data/terminal-commands'

export function useTerminal() {
  const [isOpen, setIsOpen] = useState(false)
  const [history, setHistory] = useState([
    { type: 'output', text: 'Terminal initialized. Type "help" for available commands.' },
  ])
  const [commandHistory, setCommandHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)

  const openTerminal = useCallback(() => setIsOpen(true), [])
  const closeTerminal = useCallback(() => setIsOpen(false), [])

  const triggerDownload = () => {
    const a = document.createElement('a')
    a.href = '/resume.pdf'
    a.download = 'Gangavarapu_Sai_Sugeet_Resume.pdf'
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
  }

  const submitCommand = useCallback((input) => {
    const trimmed = input.trim().toLowerCase()
    if (!trimmed) return

    setHistory((prev) => [...prev, { type: 'input', text: trimmed }])
    setCommandHistory((prev) => [trimmed, ...prev])
    setHistoryIndex(-1)

    const response = terminalCommands[trimmed]

    if (response === '__CLEAR__') {
      setHistory([])
      return
    }
    if (response === '__EXIT__') {
      setIsOpen(false)
      return
    }
    if (response === '__DOWNLOAD_RESUME__') {
      setHistory((prev) => [
        ...prev,
        { type: 'output', text: 'Initiating download: Gangavarapu_Sai_Sugeet_Resume.pdf' },
      ])
      triggerDownload()
      return
    }
    if (response) {
      setHistory((prev) => [...prev, { type: 'output', text: response }])
    } else {
      setHistory((prev) => [
        ...prev,
        {
          type: 'output',
          text: `command not found: ${trimmed}. Type 'help' for available commands.`,
          isError: true,
        },
      ])
    }
  }, [])

  const navigateHistory = useCallback(
    (direction) => {
      setHistoryIndex((prev) => {
        const next =
          direction === 'up'
            ? Math.min(prev + 1, commandHistory.length - 1)
            : Math.max(prev - 1, -1)
        return next
      })
    },
    [commandHistory.length]
  )

  const getHistoryValue = useCallback(() => {
    if (historyIndex === -1) return ''
    return commandHistory[historyIndex] || ''
  }, [historyIndex, commandHistory])

  const autocomplete = useCallback((partial) => {
    if (!partial) return partial
    const match = commandList.find((cmd) => cmd.startsWith(partial.toLowerCase()))
    return match || partial
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = document.activeElement?.tagName?.toLowerCase()
      const isInput = tag === 'input' || tag === 'textarea'

      if (e.key === '/' && !isInput && !isOpen) {
        e.preventDefault()
        setIsOpen(true)
      }
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return {
    isOpen,
    history,
    openTerminal,
    closeTerminal,
    submitCommand,
    navigateHistory,
    getHistoryValue,
    historyIndex,
    autocomplete,
  }
}
