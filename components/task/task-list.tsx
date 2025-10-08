"use client"
import { Task } from '@/types'
import { TaskItem } from './task-item'

export function TaskList({ tasks, onToggle, onEdit, onDelete }: {
  tasks: Task[]
  onToggle: (id: string, done: boolean) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}) {
  return (
    <div className="space-y-3">
      {tasks.map(t => (
        <TaskItem key={t.id} task={t} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </div>
  )
}
