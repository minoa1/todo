import { useTodos } from '../context/TodoContext'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
  const { darkMode, toggleDarkMode } = useTodos()

  return (
    <button onClick={toggleDarkMode} className={styles.toggle}>
      {darkMode ? '☀️ 라이트 모드' : '🌙 다크 모드'}
    </button>
  )
}
