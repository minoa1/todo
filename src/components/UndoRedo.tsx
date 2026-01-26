import { useTodos } from '../context/TodoContext'
import styles from './UndoRedo.module.css'

export default function UndoRedo() {
  const { canUndo, canRedo, undo, redo } = useTodos()

  return (
    <div className={styles.container} role="group" aria-label="실행취소/다시실행">
      <button
        onClick={undo}
        disabled={!canUndo}
        className={styles.button}
        title="실행취소 (Ctrl+Z)"
        aria-label="실행취소"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 7v6h6" />
          <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
        </svg>
      </button>
      <button
        onClick={redo}
        disabled={!canRedo}
        className={styles.button}
        title="다시실행 (Ctrl+Y)"
        aria-label="다시실행"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 7v6h-6" />
          <path d="M3 17a9 9 0 0 1 9-9 9 9 0 0 1 6 2.3l3 2.7" />
        </svg>
      </button>
    </div>
  )
}
