import { useState, useCallback, memo } from 'react'
import type { FormEvent } from 'react'
import { useTodos } from '../context/TodoContext'
import type { Priority } from '../types/todo'
import { DEFAULT_TAG_COLORS } from '../constants'
import styles from './TodoForm.module.css'

function TodoForm() {
  const { addTodo, tags, addTag } = useTodos()
  const [text, setText] = useState('')
  const [priority, setPriority] = useState<Priority>('medium')
  const [dueDate, setDueDate] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [showTagInput, setShowTagInput] = useState(false)
  const [newTagName, setNewTagName] = useState('')
  const [newTagColor, setNewTagColor] = useState(DEFAULT_TAG_COLORS[0])

  const handleSubmit = useCallback((e: FormEvent) => {
    e.preventDefault()
    if (!text.trim()) return

    if (!dueDate) {
      alert('마감일을 입력해주세요.')
      return
    }

    addTodo(text.trim(), priority, dueDate, selectedTags)
    setText('')
    setPriority('medium')
    setDueDate('')
    setSelectedTags([])
  }, [text, priority, dueDate, selectedTags, addTodo])

  const handleAddTag = useCallback(() => {
    if (!newTagName.trim()) return
    const newTag = addTag(newTagName.trim(), newTagColor)
    setSelectedTags(prev => [...prev, newTag.id])
    setNewTagName('')
    setNewTagColor(DEFAULT_TAG_COLORS[Math.floor(Math.random() * DEFAULT_TAG_COLORS.length)])
    setShowTagInput(false)
  }, [newTagName, newTagColor, addTag])

  const toggleTag = useCallback((tagId: string) => {
    setSelectedTags(prev =>
      prev.includes(tagId)
        ? prev.filter(id => id !== tagId)
        : [...prev, tagId]
    )
  }, [])

  return (
    <form className={styles.form} onSubmit={handleSubmit} role="form" aria-label="할 일 추가 폼">
      <div className={styles.inputRow}>
        <textarea
          className={styles.textInput}
          placeholder="할 일을 입력하세요..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          aria-label="할 일 내용"
        />
        <button type="submit" className={styles.addButton} aria-label="할 일 추가">
          추가
        </button>
      </div>
      <div className={styles.optionsRow}>
        <div className={styles.option}>
          <label htmlFor="priority-select">우선순위</label>
          <select
            id="priority-select"
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className={styles.select}
          >
            <option value="low">낮음</option>
            <option value="medium">중간</option>
            <option value="high">높음</option>
          </select>
        </div>
        <div className={styles.option}>
          <label htmlFor="due-date-input">마감일</label>
          <input
            id="due-date-input"
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className={styles.dateInput}
          />
        </div>
      </div>

      {/* Tags Section */}
      <div className={styles.tagsSection}>
        <div className={styles.tagsHeader}>
          <span className={styles.tagsLabel}>태그</span>
          <button
            type="button"
            onClick={() => setShowTagInput(!showTagInput)}
            className={styles.addTagButton}
            aria-label={showTagInput ? '태그 입력 닫기' : '새 태그 추가'}
          >
            {showTagInput ? '취소' : '+ 새 태그'}
          </button>
        </div>

        {showTagInput && (
          <div className={styles.newTagForm}>
            <input
              type="text"
              value={newTagName}
              onChange={(e) => setNewTagName(e.target.value)}
              placeholder="태그 이름"
              className={styles.tagNameInput}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  handleAddTag()
                }
              }}
              aria-label="새 태그 이름"
            />
            <div className={styles.colorPicker}>
              {DEFAULT_TAG_COLORS.map(color => (
                <button
                  key={color}
                  type="button"
                  className={`${styles.colorOption} ${newTagColor === color ? styles.selected : ''}`}
                  style={{ background: color }}
                  onClick={() => setNewTagColor(color)}
                  aria-label={`색상 선택: ${color}`}
                  aria-pressed={newTagColor === color}
                />
              ))}
            </div>
            <button type="button" onClick={handleAddTag} className={styles.createTagBtn}>
              생성
            </button>
          </div>
        )}

        {tags.length > 0 && (
          <div className={styles.tagsList} role="group" aria-label="태그 선택">
            {tags.map(tag => (
              <button
                key={tag.id}
                type="button"
                onClick={() => toggleTag(tag.id)}
                className={`${styles.tagChip} ${selectedTags.includes(tag.id) ? styles.selected : ''}`}
                style={{
                  '--tag-color': tag.color,
                  borderColor: selectedTags.includes(tag.id) ? tag.color : 'transparent'
                } as React.CSSProperties}
                aria-pressed={selectedTags.includes(tag.id)}
              >
                <span className={styles.tagDot} style={{ background: tag.color }} />
                {tag.name}
              </button>
            ))}
          </div>
        )}
      </div>
    </form>
  )
}

export default memo(TodoForm)
