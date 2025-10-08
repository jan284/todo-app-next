"use client"
import { useEffect, useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { TaskForm, TaskFormValues } from '@/components/task/task-form'
import { TaskList } from '@/components/task/task-list'
import { Task } from '@/types'
import { supabase } from '@/lib/supabase'

export default function Page() {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    ;(async () => {
      const { data } = await supabase.from('tasks').select('*').order('created_at', { ascending: false })
      setTasks(data as Task[] ?? [])
    })()
  }, [])

  async function addTask(v: TaskFormValues) {
    const { data } = await supabase.from('tasks').insert({
      title: v.title,
      notes: v.notes ?? null,
      due_date: v.dueDate ? v.dueDate.toISOString() : null,
      priority: v.priority,
      status: 'open',
      category_id: v.categoryId ?? null
    }).select().single()
    if (data) setTasks(prev => [data as Task, ...prev])
  }

  async function toggleTask(id: string, done: boolean) {
    const { data } = await supabase.from('tasks').update({ status: done ? 'completed' : 'open' }).eq('id', id).select().single()
    if (data) setTasks(prev => prev.map(t => t.id === id ? (data as Task) : t))
  }

  async function deleteTask(id: string) {
    const { error } = await supabase.from('tasks').delete().eq('id', id)
    if (!error) setTasks(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar>
        {/* Filters and category manager will be added here */}
      </Sidebar>
      <main className="flex-1 p-6 md:p-10 space-y-6">
        <div className="flex items-center gap-2 text-2xl font-semibold">✨ ToDo</div>
        <TaskForm onSubmit={addTask} />
        <TaskList tasks={tasks} onToggle={toggleTask} onEdit={() => {}} onDelete={deleteTask} />
      </main>
    </div>
  )
}
