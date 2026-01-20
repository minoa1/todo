import { TodoProvider } from './context/TodoContext'
import TodoForm from './components/TodoForm'
import TodoFilter from './components/TodoFilter'
import TodoList from './components/TodoList'
import KanbanBoard from './components/KanbanBoard'
import Calendar from './components/Calendar'
import ThemeToggle from './components/ThemeToggle'
import './App.css'

function AppContent() {
  return (
    <div className="app">
      <header className="header">
        <h1>My TodoList</h1>
        <ThemeToggle />
      </header>
      <main className="main">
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
    </div>
  )
}

function App() {
  return (
    <TodoProvider>
      <AppContent />
    </TodoProvider>
  )
}

export default App
