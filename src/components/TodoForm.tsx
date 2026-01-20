import { useState } from 'react'
import type { FormEvent } from 'react'
import { useTodos } from '../context/TodoContext'
import type { Priority } from '../types/todo'
import styles from './TodoForm.module.css'

export default function TodoForm() {
  const { addTodo } = useTodos()
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    if (!dueDate) {
      alert('마감일을 입력해주세요.')
      return
    }

    addTodo(text.trim(), priority, dueDate)
    setText('')
    setPriority('medium')
    setDueDate('')
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.inputRow}>
        <textarea
          className={styles.textInput}
          placeholder="할 일을 입력하세요..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit" className={styles.addButton}>
          추가
        </button>
      </div>
      <div className={styles.optionsRow}>
        <div className={styles.option}>
          <label>우선순위</label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className={styles.select}
          >
            <option value="low">낮음</option>
            <option value="medium">중간</option>
            <option value="high">높음</option>
          </select>
        </div>
        <div className={styles.option}>
          <label>마감일</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className={styles.dateInput}
          />
        </div>
      </div>
    </form>
  )
}
