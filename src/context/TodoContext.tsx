import { createContext, useContext, useState, useEffect, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { Todo, TodoContextType, FilterType, Priority, TodoStatus, DateGroupBy, Tag, SortType, SortOrder } from '../types/todo'
import { STORAGE_KEYS } from '../constants'
import { toLocalDateString } from '../utils/dateUtils'

const TodoContext = createContext<TodoContextType | undefined>(undefined)

const MAX_HISTORY_SIZE = 50

interface HistoryState {
  todos: Todo[]
  tags: Tag[]
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTodos() {
  const context = useContext(TodoContext)
  if (!context) {
    throw new Error('useTodos must be used within a TodoProvider')
  }
  return context
}

export function TodoProvider({ children }: { children: ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TODOS)
    if (saved) {
      const parsed = JSON.parse(saved)
      return parsed.map((todo: Todo) => ({
        ...todo,
        status: todo.status || (todo.completed ? 'done' : 'todo'),
        tags: todo.tags || []
      }))
    }
    return []
  })

  const [tags, setTags] = useState<Tag[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TAGS)
    return saved ? JSON.parse(saved) : []
  })

  const [filter, setFilter] = useState<FilterType>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [dateGroupBy, setDateGroupBy] = useState<DateGroupBy>('dueDate')
  const [selectedDate, setSelectedDate] = useState<string | null>(null)
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [sortBy, setSortBy] = useState<SortType>('createdAt')
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc')

  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.DARK_MODE)
    return saved ? JSON.parse(saved) : false
  })

  // Undo/Redo history using state
  const [history, setHistory] = useState<HistoryState[]>([])
  const [future, setFuture] = useState<HistoryState[]>([])

  // Computed values for canUndo/canRedo
  const canUndo = history.length > 0
  const canRedo = future.length > 0

  // Save current state to history before making changes
  const saveToHistory = useCallback(() => {
    setHistory(prev => {
      const currentState: HistoryState = {
        todos: JSON.parse(JSON.stringify(todos)),
        tags: JSON.parse(JSON.stringify(tags))
      }
      return [...prev, currentState].slice(-MAX_HISTORY_SIZE)
    })
    setFuture([])
  }, [todos, tags])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TODOS, JSON.stringify(todos))
  }, [todos])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.TAGS, JSON.stringify(tags))
  }, [tags])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.DARK_MODE, JSON.stringify(darkMode))
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light')
  }, [darkMode])

  const addTodo = useCallback((text: string, priority: Priority, dueDate: string | null, todoTags: string[] = []) => {
    saveToHistory()
    const newTodo: Todo = {
      id: crypto.randomUUID(),
      text,
      completed: false,
      priority,
      dueDate,
      createdAt: toLocalDateString(new Date()),
      status: 'todo',
      tags: todoTags
    }
    setTodos(prev => [newTodo, ...prev])
  }, [saveToHistory])

  const toggleTodo = useCallback((id: string) => {
    saveToHistory()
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
  }, [saveToHistory])

  const updateTodoStatus = useCallback((id: string, status: TodoStatus) => {
    saveToHistory()
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, status, completed: status === 'done' } : todo
      )
    )
  }, [saveToHistory])

  const updateTodo = useCallback((id: string, text: string, priority: Priority, dueDate: string | null, todoTags?: string[]) => {
    saveToHistory()
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? {
              ...todo,
              text,
              priority,
              dueDate,
              tags: todoTags !== undefined ? todoTags : todo.tags
            }
          : todo
      )
    )
  }, [saveToHistory])

  const deleteTodo = useCallback((id: string) => {
    saveToHistory()
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }, [saveToHistory])

  const toggleDarkMode = useCallback(() => {
    setDarkMode((prev: boolean) => !prev)
  }, [])

  // Tag management
  const addTag = useCallback((name: string, color: string): Tag => {
    saveToHistory()
    const newTag: Tag = {
      id: crypto.randomUUID(),
      name,
      color
    }
    setTags(prev => [...prev, newTag])
    return newTag
  }, [saveToHistory])

  const deleteTag = useCallback((id: string) => {
    saveToHistory()
    setTags(prev => prev.filter(tag => tag.id !== id))
    setTodos(prev =>
      prev.map(todo => ({
        ...todo,
        tags: todo.tags.filter(tagId => tagId !== id)
      }))
    )
    setSelectedTags(prev => prev.filter(tagId => tagId !== id))
  }, [saveToHistory])

  // Undo/Redo
  const undo = useCallback(() => {
    if (history.length === 0) return

    const currentState: HistoryState = {
      todos: JSON.parse(JSON.stringify(todos)),
      tags: JSON.parse(JSON.stringify(tags))
    }

    const previousState = history[history.length - 1]
    setHistory(prev => prev.slice(0, -1))
    setFuture(prev => [currentState, ...prev])

    setTodos(previousState.todos)
    setTags(previousState.tags)
  }, [history, todos, tags])

  const redo = useCallback(() => {
    if (future.length === 0) return

    const currentState: HistoryState = {
      todos: JSON.parse(JSON.stringify(todos)),
      tags: JSON.parse(JSON.stringify(tags))
    }

    const nextState = future[0]
    setFuture(prev => prev.slice(1))
    setHistory(prev => [...prev, currentState])

    setTodos(nextState.todos)
    setTags(nextState.tags)
  }, [future, todos, tags])

  // Export/Import
  const exportData = useCallback((): string => {
    const data = {
      version: 1,
      exportedAt: new Date().toISOString(),
      todos,
      tags
    }
    return JSON.stringify(data, null, 2)
  }, [todos, tags])

  const importData = useCallback((jsonString: string): boolean => {
    try {
      const data = JSON.parse(jsonString)

      if (!data.todos || !Array.isArray(data.todos)) {
        return false
      }

      saveToHistory()

      const validatedTodos: Todo[] = data.todos.map((todo: Partial<Todo>) => ({
        id: todo.id || crypto.randomUUID(),
        text: todo.text || '',
        completed: Boolean(todo.completed),
        priority: ['low', 'medium', 'high'].includes(todo.priority as string)
          ? todo.priority as Priority
          : 'medium',
        dueDate: todo.dueDate || null,
        createdAt: todo.createdAt || toLocalDateString(new Date()),
        status: ['todo', 'in-progress', 'done'].includes(todo.status as string)
          ? todo.status as TodoStatus
          : (todo.completed ? 'done' : 'todo'),
        tags: Array.isArray(todo.tags) ? todo.tags : []
      }))

      const validatedTags: Tag[] = Array.isArray(data.tags)
        ? data.tags.filter((tag: Partial<Tag>) => tag.id && tag.name && tag.color)
        : []

      setTodos(validatedTodos)
      setTags(validatedTags)
      return true
    } catch {
      return false
    }
  }, [saveToHistory])

  return (
    <TodoContext.Provider
      value={{
        todos,
        filter,
        searchQuery,
        darkMode,
        dateGroupBy,
        selectedDate,
        tags,
        selectedTags,
        sortBy,
        sortOrder,
        canUndo,
        canRedo,
        addTodo,
        toggleTodo,
        updateTodo,
        updateTodoStatus,
        deleteTodo,
        setFilter,
        setSearchQuery,
        setDateGroupBy,
        setSelectedDate,
        toggleDarkMode,
        addTag,
        deleteTag,
        setSelectedTags,
        setSortBy,
        setSortOrder,
        undo,
        redo,
        exportData,
        importData
      }}
    >
      {children}
    </TodoContext.Provider>
  )
}
