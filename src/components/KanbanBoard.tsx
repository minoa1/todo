import { useTodos } from '../context/TodoContext'
import type { TodoStatus } from '../types/todo'
import styles from './KanbanBoard.module.css'

const columns: { status: TodoStatus; title: string }[] = [
  { status: 'todo', title: '할 일' },
  { status: 'in-progress', title: '진행중' },
  { status: 'done', title: '완료' }
]

const priorityLabels = {
  low: '낮음',
  medium: '보통',
  high: '높음'
}

function KanbanBoard() {
  const { todos, updateTodoStatus, deleteTodo, searchQuery, selectedDate, dateGroupBy } = useTodos()

  const filteredTodos = todos.filter(todo => {
    const matchesSearch = todo.text.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesDate = !selectedDate || (() => {
      if (dateGroupBy === 'dueDate') {
        return todo.dueDate?.split('T')[0] === selectedDate
      }
      return todo.createdAt.split('T')[0] === selectedDate
    })()

    return matchesSearch && matchesDate
  })

  const handleDragStart = (e: React.DragEvent, todoId: string) => {
    e.dataTransfer.setData('todoId', todoId)
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent, status: TodoStatus) => {
    e.preventDefault()
    const todoId = e.dataTransfer.getData('todoId')
    updateTodoStatus(todoId, status)
  }

  const formatDate = (dateString: string | null) => {
    if (!dateString) return null
    const date = new Date(dateString)
    return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' })
  }

  return (
    <div className={styles.kanbanBoard}>
      {columns.map(column => (
        <div
          key={column.status}
          className={styles.column}
          onDragOver={handleDragOver}
          onDrop={e => handleDrop(e, column.status)}
        >
          <div className={styles.columnHeader}>
            <h3>{column.title}</h3>
            <span className={styles.count}>
              {filteredTodos.filter(t => t.status === column.status).length}
            </span>
          </div>
          <div className={styles.columnContent}>
            {filteredTodos
              .filter(todo => todo.status === column.status)
              .map(todo => (
                <div
                  key={todo.id}
                  className={styles.card}
                  draggable
                  onDragStart={e => handleDragStart(e, todo.id)}
                >
                  <div className={styles.cardHeader}>
                    <span className={`${styles.priority} ${styles[todo.priority]}`}>
                      {priorityLabels[todo.priority]}
                    </span>
                    <button
                      className={styles.deleteBtn}
                      onClick={() => deleteTodo(todo.id)}
                      aria-label="삭제"
                    >
                      ×
                    </button>
                  </div>
                  <p className={styles.cardText}>{todo.text}</p>
                  {todo.dueDate && (
                    <div className={styles.dueDate}>
                      📅 {formatDate(todo.dueDate)}
                    </div>
                  )}
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default KanbanBoard
