import { createContext, useContext, useState, useEffect } from 'react'
import type { ReactNode } from 'react'
import type { Todo, TodoContextType, FilterType, Priority, TodoStatus, DateGroupBy } from '../types/todo'

const TodoContext = createContext<TodoContextType | undefined>(undefined)

const STORAGE_KEY = 'react-todolist'
const DARK_MODE_KEY = 'react-todolist-darkmode'

const toLocalDateString = (date: Date) => {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      const parsed = JSON.parse(saved)
      return parsed.map((todo: Todo) => ({
        ...todo,
        status: todo.status || (todo.completed ? 'done' : 'todo')
      }))
    }
    return []
  })

  const [filter, setFilter] = useState<FilterType>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateGroupBy, setDateGroupBy] = useState<DateGroupBy>('dueDate')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(DARK_MODE_KEY)
    return saved ? JSON.parse(saved) : false
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem(DARK_MODE_KEY, JSON.stringify(darkMode))
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const addTodo = (text: string, priority: Priority, dueDate: string | null) => {
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority,
      dueDate,
      createdAt: toLocalDateString(new Date()),
      status: 'todo'
    }
    setTodos(prev => [newTodo, ...prev])
  }

  const toggleTodo = (id: string) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
              status: !todo.completed ? 'done' : 'todo'
            }
          : todo
      )
    )
  }

  const updateTodoStatus = (id: string, status: TodoStatus) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, status, completed: status === 'done' } : todo
      )
    )
  }

  const updateTodo = (id: string, text: string, priority: Priority, dueDate: string | null) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, text, priority, dueDate } : todo
      )
    )
  }

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }

  const toggleDarkMode = () => {
    setDarkMode((prev: boolean) => !prev)
  }

  return (
    <TodoContext.Provider
      value={{
        todos,
        filter,
        searchQuery,
        darkMode,
        dateGroupBy,
        selectedDate,
        addTodo,
        toggleTodo,
        updateTodo,
        updateTodoStatus,
        deleteTodo,
        setFilter,
        setSearchQuery,
        setDateGroupBy,
        setSelectedDate,
        toggleDarkMode
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}

export function useTodos() {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider')
  }
  return context
}
