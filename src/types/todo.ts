export type Priority = 'low' | 'medium' | 'high'

export type FilterType = 'all' | 'active' | 'completed'

export type TodoStatus = 'todo' | 'in-progress' | 'done'

export type DateGroupBy = 'dueDate' | 'createdAt'

export interface Todo {
  id: string
  text: string
  completed: boolean
  priority: Priority
  dueDate: string | null
  createdAt: string
  status: TodoStatus
}

export interface TodoContextType {
  todos: Todo[]
  filter: FilterType
  searchQuery: string
  darkMode: boolean
  dateGroupBy: DateGroupBy
  selectedDate: string | null
  addTodo: (text: string, priority: Priority, dueDate: string | null) => void
  toggleTodo: (id: string) => void
  updateTodo: (id: string, text: string, priority: Priority, dueDate: string | null) => void
  updateTodoStatus: (id: string, status: TodoStatus) => void
  deleteTodo: (id: string) => void
  setFilter: (filter: FilterType) => void
  setSearchQuery: (query: string) => void
  setDateGroupBy: (groupBy: DateGroupBy) => void
  setSelectedDate: (date: string | null) => void
  toggleDarkMode: () => void
}
