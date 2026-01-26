import { TodoProvider } from './context/TodoContext'
import { useKeyboardShortcuts } from './hooks/useKeyboardShortcuts'
import ErrorBoundary from './components/ErrorBoundary'
import TodoForm from './components/TodoForm'
import TodoFilter from './components/TodoFilter'
import TodoList from './components/TodoList'
import KanbanBoard from './components/KanbanBoard'
import Calendar from './components/Calendar'
import ThemeToggle from './components/ThemeToggle'
import UndoRedo from './components/UndoRedo'
import DataManager from './components/DataManager'
import './App.css'

function AppContent() {
  useKeyboardShortcuts()

  return (
    <div className="app">
      <header className="header">
        <h1>My TodoList</h1>
        <div className="header-actions">
          <DataManager />
          <UndoRedo />
          <ThemeToggle />
        </div>
      </header>
      <main className="main" role="main">
        <div className="top-row">
          <div className="form-section">
            <h2 className="section-title">할 일 추가</h2>
            <TodoForm />
          </div>
          <div className="panel panel-calendar">
            <h2 className="section-title">달력</h2>
            <Calendar />
          </div>
        </div>
        <div className="bottom-row">
          <div className="panel panel-list">
            <h2 className="section-title">리스트</h2>
            <TodoFilter />
            <TodoList />
          </div>
          <div className="panel panel-kanban">
            <h2 className="section-title">칸반보드</h2>
            <KanbanBoard />
          </div>
        </div>
      </main>
      <footer className="footer">
        <p className="shortcuts-hint">
          단축키: Ctrl+Z (실행취소), Ctrl+Y (다시실행), Esc (입력 취소)
        </p>
      </footer>
    </div>
  )
}

function App() {
  return (
    <ErrorBoundary>
      <TodoProvider>
        <AppContent />
      </TodoProvider>
    </ErrorBoundary>
  )
}

export default App
