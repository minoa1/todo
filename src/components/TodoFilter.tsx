import { memo, useCallback } from 'react'
import { useTodos } from '../context/TodoContext'
import type { FilterType, SortType } from '../types/todo'
import { SORT_OPTIONS } from '../constants'
import styles from './TodoFilter.module.css'

const filters: { type: FilterType; label: string }[] = [
  { type: 'all', label: '전체' },
  { type: 'active', label: '미완료' },
  { type: 'completed', label: '완료' }
]

function TodoFilter() {
  const {
    filter,
    setFilter,
    searchQuery,
    setSearchQuery,
    todos,
    tags,
    selectedTags,
    setSelectedTags,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    deleteTag
  } = useTodos()

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  const handleSortChange = useCallback((value: string) => {
    setSortBy(value as SortType)
  }, [setSortBy])

  const handleSortOrderToggle = useCallback(() => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')
  }, [sortOrder, setSortOrder])

  const toggleTagFilter = useCallback((tagId: string) => {
    setSelectedTags(
      selectedTags.includes(tagId)
        ? selectedTags.filter(id => id !== tagId)
        : [...selectedTags, tagId]
    )
  }, [selectedTags, setSelectedTags])

  const handleDeleteTag = useCallback((e: React.MouseEvent, tagId: string) => {
    e.stopPropagation()
    if (confirm('이 태그를 삭제하시겠습니까? 모든 할일에서 제거됩니다.')) {
      deleteTag(tagId)
    }
  }, [deleteTag])

  return (
    <div className={styles.container} role="search" aria-label="할일 필터">
      <div className={styles.searchRow}>
        <input
          type="text"
          placeholder="검색..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className={styles.searchInput}
          aria-label="할일 검색"
        />
      </div>
      <div className={styles.filterRow}>
        <div className={styles.filters} role="group" aria-label="상태 필터">
          {filters.map(f => (
            <button
              key={f.type}
              onClick={() => setFilter(f.type)}
              className={`${styles.filterButton} ${filter === f.type ? styles.active : ''}`}
              aria-pressed={filter === f.type}
            >
              {f.label}
            </button>
          ))}
        </div>
        <div className={styles.stats} aria-live="polite">
          <span>미완료: {activeCount}</span>
          <span>완료: {completedCount}</span>
        </div>
      </div>

      {/* Sort Options */}
      <div className={styles.sortRow}>
        <label htmlFor="sort-select" className={styles.sortLabel}>정렬</label>
        <select
          id="sort-select"
          value={sortBy}
          onChange={(e) => handleSortChange(e.target.value)}
          className={styles.sortSelect}
          aria-label="정렬 기준"
        >
          {SORT_OPTIONS.map(option => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <button
          onClick={handleSortOrderToggle}
          className={styles.sortOrderButton}
          title={sortOrder === 'asc' ? '오름차순' : '내림차순'}
          aria-label={sortOrder === 'asc' ? '오름차순, 내림차순으로 변경' : '내림차순, 오름차순으로 변경'}
        >
          {sortOrder === 'asc' ? '↑' : '↓'}
        </button>
      </div>

      {/* Tag Filters */}
      {tags.length > 0 && (
        <div className={styles.tagFilters}>
          <span className={styles.tagFiltersLabel}>태그 필터</span>
          <div className={styles.tagList} role="group" aria-label="태그 필터">
            {tags.map(tag => (
              <button
                key={tag.id}
                onClick={() => toggleTagFilter(tag.id)}
                className={`${styles.tagChip} ${selectedTags.includes(tag.id) ? styles.selected : ''}`}
                style={{
                  '--tag-color': tag.color,
                  borderColor: selectedTags.includes(tag.id) ? tag.color : 'transparent'
                } as React.CSSProperties}
                aria-pressed={selectedTags.includes(tag.id)}
              >
                <span className={styles.tagDot} style={{ background: tag.color }} />
                {tag.name}
                <span
                  className={styles.tagDelete}
                  onClick={(e) => handleDeleteTag(e, tag.id)}
                  role="button"
                  aria-label={`${tag.name} 태그 삭제`}
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && handleDeleteTag(e as unknown as React.MouseEvent, tag.id)}
                >
                  ×
                </span>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default memo(TodoFilter)
