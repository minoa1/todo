import { useTodos } from '../context/TodoContext'
import type { FilterType } from '../types/todo'
import styles from './TodoFilter.module.css'

const filters: { type: FilterType; label: string }[] = [
  { type: 'all', label: '전체' },
  { type: 'active', label: '미완료' },
  { type: 'completed', label: '완료' }
]

export default function TodoFilter() {
  const { filter, setFilter, searchQuery, setSearchQuery, todos } = useTodos()

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className={styles.container}>
      <div className={styles.searchRow}>
        <input
          type="text"
          placeholder="검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
        />
      </div>
      <div className={styles.filterRow}>
        <div className={styles.filters}>
          {filters.map(f => (
            <button
              key={f.type}
              onClick={() => setFilter(f.type)}
              className={`${styles.filterButton} ${filter === f.type ? styles.active : ''}`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className={styles.stats}>
          <span>미완료: {activeCount}</span>
          <span>완료: {completedCount}</span>
        </div>
      </div>
    </div>
  )
}
