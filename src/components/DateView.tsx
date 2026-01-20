import { useTodos } from '../context/TodoContext'
import type { Todo } from '../types/todo'
import styles from './DateView.module.css'

const statusLabels = {
  'todo': '할 일',
  'in-progress': '진행중',
  'done': '완료'
}

const priorityLabels = {
  low: '낮음',
  medium: '보통',
  high: '높음'
}

function DateView() {
  const { todos, dateGroupBy, setDateGroupBy, toggleTodo, deleteTodo, searchQuery } = useTodos()

  const filteredTodos = todos.filter(todo =>
    todo.text.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const groupTodosByDate = (todos: Todo[]) => {
    const groups: { [key: string]: Todo[] } = {}

    todos.forEach(todo => {
      let dateKey: string

      if (dateGroupBy === 'dueDate') {
        dateKey = todo.dueDate ? todo.dueDate.split('T')[0] : '날짜 없음'
      } else {
        dateKey = todo.createdAt.split('T')[0]
      }

      if (!groups[dateKey]) {
        groups[dateKey] = []
      }
      groups[dateKey].push(todo)
    })

    const sortedKeys = Object.keys(groups).sort((a, b) => {
      if (a === '날짜 없음') return 1
      if (b === '날짜 없음') return -1
      return new Date(b).getTime() - new Date(a).getTime()
    })

    return sortedKeys.map(key => ({
      date: key,
      todos: groups[key]
    }))
  }

  const formatDateHeader = (dateStr: string) => {
    if (dateStr === '날짜 없음') return dateStr

    const date = new Date(dateStr)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)
    const tomorrow = new Date(today)
    tomorrow.setDate(tomorrow.getDate() + 1)

    const isToday = date.toDateString() === today.toDateString()
    const isYesterday = date.toDateString() === yesterday.toDateString()
    const isTomorrow = date.toDateString() === tomorrow.toDateString()

    const formatted = date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'short'
    })

    if (isToday) return `오늘 - ${formatted}`
    if (isYesterday) return `어제 - ${formatted}`
    if (isTomorrow) return `내일 - ${formatted}`
    return formatted
  }

  const groupedTodos = groupTodosByDate(filteredTodos)

  return (
    <div className={styles.dateView}>
      <div className={styles.groupByToggle}>
        <span className={styles.label}>그룹 기준:</span>
        <button
          className={`${styles.toggleBtn} ${dateGroupBy === 'dueDate' ? styles.active : ''}`}
          onClick={() => setDateGroupBy('dueDate')}
        >
          마감일
        </button>
        <button
          className={`${styles.toggleBtn} ${dateGroupBy === 'createdAt' ? styles.active : ''}`}
          onClick={() => setDateGroupBy('createdAt')}
        >
          생성일
        </button>
      </div>

      {groupedTodos.length === 0 ? (
        <p className={styles.empty}>할 일이 없습니다</p>
      ) : (
        groupedTodos.map(group => (
          <div key={group.date} className={styles.dateGroup}>
            <h3 className={styles.dateHeader}>{formatDateHeader(group.date)}</h3>
            <div className={styles.todoList}>
              {group.todos.map(todo => (
                <div
                  key={todo.id}
                  className={`${styles.todoItem} ${todo.completed ? styles.completed : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className={styles.checkbox}
                  />
                  <div className={styles.todoContent}>
                    <span className={styles.todoText}>{todo.text}</span>
                    <div className={styles.todoMeta}>
                      <span className={`${styles.priority} ${styles[todo.priority]}`}>
                        {priorityLabels[todo.priority]}
                      </span>
                      <span className={`${styles.status} ${styles[todo.status]}`}>
                        {statusLabels[todo.status]}
                      </span>
                    </div>
                  </div>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => deleteTodo(todo.id)}
                    aria-label="삭제"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  )
}

export default DateView
