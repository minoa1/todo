import { useRef, useState } from 'react'
import { useTodos } from '../context/TodoContext'
import styles from './DataManager.module.css'

export default function DataManager() {
  const { exportData, importData, todos, tags } = useTodos()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null)

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text })
    setTimeout(() => setMessage(null), 3000)
  }

  const handleExport = () => {
    const data = exportData()
    const blob = new Blob([data], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `todolist-backup-${new Date().toISOString().split('T')[0]}.json`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    showMessage('success', `${todos.length}개의 할일과 ${tags.length}개의 태그를 내보냈습니다.`)
  }

  const handleImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const content = e.target?.result as string
      const success = importData(content)
      if (success) {
        showMessage('success', '데이터를 성공적으로 가져왔습니다.')
      } else {
        showMessage('error', '잘못된 파일 형식입니다.')
      }
    }
    reader.onerror = () => {
      showMessage('error', '파일을 읽는 중 오류가 발생했습니다.')
    }
    reader.readAsText(file)

    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const handleImportClick = () => {
    fileInputRef.current?.click()
  }

  return (
    <div className={styles.container}>
      <button
        onClick={handleExport}
        className={styles.button}
        title="데이터 내보내기"
        aria-label="데이터를 JSON 파일로 내보내기"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="7 10 12 15 17 10" />
          <line x1="12" y1="15" x2="12" y2="3" />
        </svg>
        <span>내보내기</span>
      </button>
      <button
        onClick={handleImportClick}
        className={styles.button}
        title="데이터 가져오기"
        aria-label="JSON 파일에서 데이터 가져오기"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
          <polyline points="17 8 12 3 7 8" />
          <line x1="12" y1="3" x2="12" y2="15" />
        </svg>
        <span>가져오기</span>
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleImport}
        style={{ display: 'none' }}
        aria-hidden="true"
      />
      {message && (
        <div
          className={`${styles.message} ${styles[message.type]}`}
          role="alert"
          aria-live="polite"
        >
          {message.text}
        </div>
      )}
    </div>
  )
}
