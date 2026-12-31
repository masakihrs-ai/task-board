import { useEffect, useState } from 'react'
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import TaskItem from './TaskItem.jsx'

const STORAGE_KEY = 'task-board.tasks'

function isTask(value) {
  return (
    Number.isInteger(value?.id) &&
    typeof value.title === 'string' &&
    typeof value.done === 'boolean'
  )
}

function loadTasks() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    return Array.isArray(saved) ? saved.filter(isTask) : []
  } catch {
    // 保存データが壊れている、または保存領域を使えない場合は空で始める
    return []
  }
}

const restrictToVertical = ({ transform }) => ({ ...transform, x: 0 })

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [text, setText] = useState('')

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
    } catch (error) {
      console.error('タスクを保存できませんでした', error)
    }
  }, [tasks])

  function addTask(event) {
    event.preventDefault()
    const title = text.trim()
    if (!title) return

    setTasks((current) => {
      const id = Math.max(0, ...current.map((task) => task.id)) + 1
      return [...current, { id, title, done: false }]
    })
    setText('')
  }

  function toggleTask(id) {
    setTasks((current) =>
      current.map((task) =>
        task.id === id ? { ...task, done: !task.done } : task,
      ),
    )
  }

  function deleteTask(id) {
    setTasks((current) => current.filter((task) => task.id !== id))
  }

  function moveTask({ active, over }) {
    if (!over || active.id === over.id) return
    setTasks((current) => {
      const from = current.findIndex((task) => task.id === active.id)
      const to = current.findIndex((task) => task.id === over.id)
      return from < 0 || to < 0 ? current : arrayMove(current, from, to)
    })
  }

  // 画面読み上げソフト向けの案内
  const titleOf = (id) => tasks.find((task) => task.id === id)?.title
  const positionOf = (id) => tasks.findIndex((task) => task.id === id) + 1
  const accessibility = {
    screenReaderInstructions: {
      draggable:
        'スペースキーで持ち上げ、上下の矢印キーで移動し、もう一度スペースキーで確定します。エスケープキーで取り消します。',
    },
    announcements: {
      onDragStart: ({ active }) => `「${titleOf(active.id)}」を持ち上げました。`,
      onDragOver: ({ over }) =>
        over ? `${positionOf(over.id)}番目に移動します。` : undefined,
      onDragEnd: ({ active, over }) =>
        over
          ? `「${titleOf(active.id)}」を${positionOf(over.id)}番目に置きました。`
          : '並べ替えを終了しました。',
      onDragCancel: () => '並べ替えを取り消しました。',
    },
  }

  return (
    <main className="board">
      <h1>タスクボード</h1>

      <form className="add-form" onSubmit={addTask}>
        <input
          type="text"
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="タスクを入力"
          aria-label="新しいタスク"
        />
        <button type="submit" disabled={!text.trim()}>
          追加
        </button>
      </form>

      {tasks.length === 0 ? (
        <p className="empty">タスクはまだありません</p>
      ) : (
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          modifiers={[restrictToVertical]}
          onDragEnd={moveTask}
          accessibility={accessibility}
        >
          <SortableContext
            items={tasks.map((task) => task.id)}
            strategy={verticalListSortingStrategy}
          >
            <ul className="task-list">
              {tasks.map((task) => (
                <TaskItem
                  key={task.id}
                  task={task}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                />
              ))}
            </ul>
          </SortableContext>
        </DndContext>
      )}
    </main>
  )
}
