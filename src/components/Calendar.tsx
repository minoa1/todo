import { useState } from 'react'
import { useTodos } from '../context/TodoContext'
import styles from './Calendar.module.css'

function Calendar() {
  const { todos, dateGroupBy, setDateGroupBy, selectedDate, setSelectedDate } = useTodos()
  const [currentDate, setCurrentDate] = useState(new Date())

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  const firstDayOfMonth = new Date(year, month, 1)
  const lastDayOfMonth = new Date(year, month + 1, 0)
  const firstDayWeekday = firstDayOfMonth.getDay()
  const daysInMonth = lastDayOfMonth.getDate()

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1))
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1))
  const goToToday = () => {
    setCurrentDate(new Date())
    setSelectedDate(new Date().toISOString().split('T')[0])
  }
  const clearSelection = () => setSelectedDate(null)

  const formatDateKey = (date: Date) => {
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    return `${year}-${month}-${day}`
  }

  const getTodoCountForDate = (dateStr: string): number => {
    return todos.filter(todo => {
      if (dateGroupBy === 'dueDate') {
        return todo.dueDate?.split('T')[0] === dateStr
      }
      return todo.createdAt.split('T')[0] === dateStr
    }).length
  }

  const weekdays = ['일', '월', '화', '수', '목', '금', '토']

  const renderCalendarDays = () => {
    const days = []
    const today = formatDateKey(new Date())

    for (let i = 0; i < firstDayWeekday; i++) {
      days.push(<div key={`empty-${i}`} className={styles.emptyDay}></div>)
    }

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
          {todoCount > 0 && <span className={styles.todoCount}>{todoCount}</span>}
        </div>
      )
    }
    return days
  }

  const formatSelectedDate = (dateStr: string) => {
    const date = new Date(dateStr)
    return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric', weekday: 'short' })
  }

  return (
    <div className={styles.calendar}>
      <div className={styles.calendarHeader}>
        <button onClick={prevMonth} className={styles.navBtn}>&lt;</button>
        <span className={styles.monthTitle}>{year}년 {month + 1}월</span>
        <button onClick={nextMonth} className={styles.navBtn}>&gt;</button>
        <button onClick={goToToday} className={styles.todayBtn}>오늘</button>
      </div>

      <div className={styles.groupToggle}>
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

      {selectedDate && (
        <div className={styles.selectedInfo}>
          <span className={styles.selectedDateText}>
            {formatSelectedDate(selectedDate)} 선택됨
          </span>
          <button onClick={clearSelection} className={styles.clearBtn}>
            전체 보기
          </button>
        </div>
      )}
    </div>
  )
}

export default Calendar
