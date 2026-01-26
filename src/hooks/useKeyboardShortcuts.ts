import { useEffect, useCallback } from 'react'
import { useTodos } from '../context/TodoContext'

export function useKeyboardShortcuts() {
  const { undo, redo, canUndo, canRedo } = useTodos()

  const handleKeyDown = useCallback(
    (event: KeyboardEvent) => {
      // Check if user is typing in an input field
      const target = event.target as HTMLElement
      const isInputField =
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable

      // Ctrl+Z: Undo
      if (event.ctrlKey && event.key === 'z' && !event.shiftKey) {
        if (!isInputField && canUndo) {
          event.preventDefault()
          undo()
        }
      }

      // Ctrl+Y or Ctrl+Shift+Z: Redo
      if (
        (event.ctrlKey && event.key === 'y') ||
        (event.ctrlKey && event.shiftKey && event.key === 'z')
      ) {
        if (!isInputField && canRedo) {
          event.preventDefault()
          redo()
        }
      }

      // Escape: Blur current input (handled by individual components)
      if (event.key === 'Escape') {
        if (isInputField) {
          (target as HTMLInputElement).blur()
        }
      }
    },
    [undo, redo, canUndo, canRedo]
  )

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [handleKeyDown])
}
