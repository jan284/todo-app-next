"use client"
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Pencil, Trash2 } from 'lucide-react'
import { Task, Priority } from '@/types'

const priorityColor: Record<Priority, string> = {
  none: 'bg-muted text-muted-foreground',
  low: 'bg-green-100 text-green-800 dark:bg-green-800 dark:text-green-100',
  medium: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-800 dark:text-yellow-100',
  high: 'bg-red-100 text-red-800 dark:bg-red-800 dark:text-red-100'
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: {
  task: Task
  onToggle: (id: string, done: boolean) => void
  onEdit: (task: Task) => void
  onDelete: (id: string) => void
}) {
  return (
    <div className="flex items-start gap-3 rounded-lg border bg-card p-4">
      <Checkbox checked={task.status === 'completed'} onChange={(e) => onToggle(task.id, e.currentTarget.checked)} />
      <div className="flex-1">
        <div className="flex items-center justify-between">
          <div className="font-medium">{task.title}</div>
          <div className="flex items-center gap-2">
            <Button size="icon" variant="ghost" onClick={() => onEdit(task)} aria-label="Edit"><Pencil className="h-4 w-4" /></Button>
            <Button size="icon" variant="ghost" onClick={() => onDelete(task.id)} aria-label="Delete"><Trash2 className="h-4 w-4" /></Button>
          </div>
        </div>
        {task.notes && <div className="text-sm text-muted-foreground mt-1">{task.notes}</div>}
        <div className="mt-2 flex flex-wrap items-center gap-2 text-xs">
          {task.due_date && <Badge>Due {new Date(task.due_date).toISOString().slice(0,10)}</Badge>}
          <Badge className={priorityColor[task.priority]}> {task.priority === 'none' ? 'No priority' : task.priority}</Badge>
        </div>
      </div>
    </div>
  )
}
