export type Priority = 'low' | 'medium' | 'high'

export type FilterType = 'all' | 'active' | 'completed'

export type TodoStatus = 'todo' | 'in-progress' | 'done'

export type DateGroupBy = 'dueDate' | 'createdAt'

export type SortType = 'createdAt' | 'dueDate' | 'priority' | 'name'

export type SortOrder = 'asc' | 'desc'

export interface Tag {
  id: string
  name: string
  color: string
}

export interface Todo {
  id: string
  text: string
  completed: boolean
  priority: Priority
  dueDate: string | null
  createdAt: string
  status: TodoStatus
  tags: string[]
}

export interface TodoContextType {
  todos: Todo[]
  filter: FilterType
  searchQuery: string
  darkMode: boolean
  dateGroupBy: DateGroupBy
  selectedDate: string | null
  tags: Tag[]
  selectedTags: string[]
  sortBy: SortType
  sortOrder: SortOrder
  canUndo: boolean
  canRedo: boolean
  addTodo: (text: string, priority: Priority, dueDate: string | null, tags?: string[]) => void
  toggleTodo: (id: string) => void
  updateTodo: (id: string, text: string, priority: Priority, dueDate: string | null, tags?: string[]) => void
  updateTodoStatus: (id: string, status: TodoStatus) => void
  deleteTodo: (id: string) => void
  setFilter: (filter: FilterType) => void
  setSearchQuery: (query: string) => void
  setDateGroupBy: (groupBy: DateGroupBy) => void
  setSelectedDate: (date: string | null) => void
  toggleDarkMode: () => void
  addTag: (name: string, color: string) => Tag
  deleteTag: (id: string) => void
  setSelectedTags: (tags: string[]) => void
  setSortBy: (sortBy: SortType) => void
  setSortOrder: (sortOrder: SortOrder) => void
  undo: () => void
  redo: () => void
  exportData: () => string
  importData: (jsonString: string) => boolean
}
