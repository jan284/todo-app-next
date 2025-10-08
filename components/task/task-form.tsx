"use client"
import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { CalendarDays, Plus, Tag, Flag } from 'lucide-react'
import { Priority } from '@/types'

export interface TaskFormValues {
  title: string
  notes?: string
  categoryId?: string | null
  priority: Priority
  dueDate?: Date | null
}

export function TaskForm({ onSubmit }: { onSubmit: (v: TaskFormValues) => void }) {
  const [openCalendar, setOpenCalendar] = useState(false)
  const [values, setValues] = useState<TaskFormValues>({ title: '', priority: 'none' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(values)
    setValues({ title: '', priority: 'none', notes: '', categoryId: null, dueDate: undefined })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div className="grid grid-cols-12 gap-3">
        <div className="col-span-12">
          <label className="text-sm font-medium">Title</label>
          <Input placeholder="Task title" value={values.title} onChange={(e) => setValues(v => ({ ...v, title: e.target.value }))} required />
        </div>
        <div className="col-span-12 md:col-span-6">
          <label className="text-sm font-medium flex items-center gap-2"><CalendarDays className="h-4 w-4" />Due Date</label>
          <div className="relative">
            <Button type="button" variant="outline" className="w-full justify-start" onClick={() => setOpenCalendar(s => !s)}>
              {values.dueDate ? values.dueDate.toDateString() : 'Select a date'}
            </Button>
            {openCalendar && (
              <div className="absolute z-10 mt-2 rounded-md border bg-background p-2 shadow-soft">
                <Calendar mode="single" selected={values.dueDate} onSelect={(d) => { setValues(v => ({ ...v, dueDate: d ?? undefined })); setOpenCalendar(false) }} />
              </div>
            )}
          </div>
        </div>
        <div className="col-span-6 md:col-span-3">
          <label className="text-sm font-medium flex items-center gap-2"><Tag className="h-4 w-4" />Category</label>
          <Select value={values.categoryId ?? 'none'} onChange={(e) => setValues(v => ({ ...v, categoryId: e.target.value === 'none' ? null : e.target.value }))}>
            <option value="none">None</option>
          </Select>
        </div>
        <div className="col-span-6 md:col-span-3">
          <label className="text-sm font-medium flex items-center gap-2"><Flag className="h-4 w-4" />Priority</label>
          <Select value={values.priority} onChange={(e) => setValues(v => ({ ...v, priority: e.target.value as Priority }))}>
            <option value="none">None</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </Select>
        </div>
        <div className="col-span-12 md:col-span-6">
          <label className="text-sm font-medium">Notes</label>
          <Textarea placeholder="Optional notes" value={values.notes ?? ''} onChange={(e) => setValues(v => ({ ...v, notes: e.target.value }))} />
        </div>
        <div className="col-span-12 flex justify-end">
          <Button type="submit" className="gap-2"><Plus className="h-4 w-4" />Add Task</Button>
        </div>
      </div>
    </form>
  )
}
