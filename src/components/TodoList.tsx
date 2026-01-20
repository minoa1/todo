import { useTodos } from '../context/TodoContext'
import TodoItem from './TodoItem'
import styles from './TodoList.module.css'

export default function TodoList() {
  const { todos, filter, searchQuery, selectedDate, dateGroupBy } = useTodos()

  const filteredTodos = todos.filter(todo => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'active' && !todo.completed) ||
      (filter === 'completed' && todo.completed)

    const matchesSearch = todo.text
      .toLowerCase()
      .includes(searchQuery.toLowerCase())

    const matchesDate = !selectedDate || (() => {
      if (dateGroupBy === 'dueDate') {
        return todo.dueDate?.split('T')[0] === selectedDate
      }
      return todo.createdAt.split('T')[0] === selectedDate
    })()

    return matchesFilter && matchesSearch && matchesDate
  })

  if (filteredTodos.length === 0) {
    return (
      <div className={styles.empty}>
        {todos.length === 0
          ? '할 일을 추가해보세요!'
          : '검색 결과가 없습니다.'}
      </div>
    )
  }

  return (
    <div className={styles.list}>
      {filteredTodos.map(todo => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}
