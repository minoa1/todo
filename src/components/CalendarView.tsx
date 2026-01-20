import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import type { Todo } from '../types/todo'
import styles from './CalendarView.module.css'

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

function CalendarView() {
  const { todos, dateGroupBy, setDateGroupBy, toggleTodo, deleteTodo } = useTodos()
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<string | null>(null)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const firstDayWeekday = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const prevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1))
  }

  const nextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1))
  }

  const goToToday = () => {
    setCurrentDate(new Date())
    const today = new Date().toISOString().split('T')[0]
    setSelectedDate(today)
  }

  const formatDateKey = (date: Date) => {
    return date.toISOString().split('T')[0]
  }

  const getTodosForDate = (dateStr: string): Todo[] => {
    return todos.filter(todo => {
      if (dateGroupBy === 'dueDate') {
        return todo.dueDate?.split('T')[0] === dateStr
      } else {
        return todo.createdAt.split('T')[0] === dateStr
      }
    })
  }

  const getTodoCountForDate = (dateStr: string): number => {
    return getTodosForDate(dateStr).length
  }

  const selectedTodos = selectedDate ? getTodosForDate(selectedDate) : []

  const weekdays = ['일', '월', '화', '수', '목', '금', '토']

  const renderCalendarDays = () => {
    const days = []
    const today = formatDateKey(new Date())

    // Empty cells before first day
    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(<div key={`empty-${i}`} className={styles.emptyDay}></div>)
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(year, month, day)
      const dateStr = formatDateKey(date)
      const todoCount = getTodoCountForDate(dateStr)
      const isToday = dateStr === today
      const isSelected = dateStr === selectedDate

      days.push(
        <div
          key={day}
          className={`${styles.day} ${isToday ? styles.today : ''} ${isSelected ? styles.selected : ''} ${todoCount > 0 ? styles.hasTodos : ''}`}
          onClick={() => setSelectedDate(dateStr)}
        >
          <span className={styles.dayNumber}>{day}</span>
          {todoCount > 0 && (
            <span className={styles.todoCount}>{todoCount}</span>
          )}
        </div>
      )
    }

    return days
  }

  const formatSelectedDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('ko-KR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      weekday: 'long'
    })
  }

  return (
    <div className={styles.calendarView}>
      <div className={styles.calendarSection}>
        <div className={styles.calendarHeader}>
          <button onClick={prevMonth} className={styles.navBtn}>&lt;</button>
          <h2 className={styles.monthTitle}>
            {year}년 {month + 1}월
          </h2>
          <button onClick={nextMonth} className={styles.navBtn}>&gt;</button>
          <button onClick={goToToday} className={styles.todayBtn}>오늘</button>
        </div>

        <div className={styles.groupByToggle}>
          <span className={styles.label}>기준:</span>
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

        <div className={styles.weekdays}>
          {weekdays.map(day => (
            <div key={day} className={styles.weekday}>{day}</div>
          ))}
        </div>

        <div className={styles.calendarGrid}>
          {renderCalendarDays()}
        </div>
      </div>

      <div className={styles.todoSection}>
        {selectedDate ? (
          <>
            <h3 className={styles.selectedDateTitle}>
              {formatSelectedDate(selectedDate)}
            </h3>
            {selectedTodos.length === 0 ? (
              <p className={styles.empty}>이 날짜에 할 일이 없습니다</p>
            ) : (
              <div className={styles.todoList}>
                {selectedTodos.map(todo => (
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
            )}
          </>
        ) : (
          <p className={styles.empty}>날짜를 선택하세요</p>
        )}
      </div>
    </div>
  )
}

export default CalendarView
